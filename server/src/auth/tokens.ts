import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { DatabaseSync } from 'node:sqlite';

const tokenSecretCache = new WeakMap<DatabaseSync, string>();

const ACTIVE_SESSION_COOKIE = 'qh_active_session';
const ACTIVE_SESSION_PREFIX = 'active_session:';
const ACTIVE_SESSION_MAX_AGE_SEC = 30 * 24 * 60 * 60;

export interface AuthUser {
  id: number;
  username: string | null;
  role: 'admin' | 'student' | 'guest';
  guestToken: string | null;
}

export interface CookieOptions {
  maxAge?: number;
  path?: string;
  sameSite?: 'Lax' | 'Strict';
  httpOnly?: boolean;
  secure?: boolean;
}

export function getTokenSecret(db: DatabaseSync): string {
  const envSecret = process.env.ADMIN_SECRET?.trim();
  if (envSecret) {
    return envSecret;
  }

  const cached = tokenSecretCache.get(db);
  if (cached) {
    return cached;
  }

  const existing = db
    .prepare('SELECT value FROM app_settings WHERE key = ?')
    .get('token_secret') as { value: string } | undefined;

  if (existing?.value) {
    tokenSecretCache.set(db, existing.value);
    return existing.value;
  }

  const generated = crypto.randomBytes(32).toString('hex');
  db.prepare(
    'INSERT OR IGNORE INTO app_settings (key, value) VALUES (?, ?)'
  ).run('token_secret', generated);

  const row = db
    .prepare('SELECT value FROM app_settings WHERE key = ?')
    .get('token_secret') as { value: string } | undefined;

  const secret = row?.value || generated;
  tokenSecretCache.set(db, secret);
  return secret;
}

export function isHttpsRequest(req: IncomingMessage): boolean {
  const rawProto = req.headers['x-forwarded-proto'];
  if (typeof rawProto === 'string') {
    const first = rawProto.split(',')[0]?.trim().toLowerCase();
    if (first === 'https') return true;
  } else if (Array.isArray(rawProto) && rawProto.length > 0) {
    const first = rawProto[0]?.split(',')[0]?.trim().toLowerCase();
    if (first === 'https') return true;
  }
  return Boolean((req.socket as { encrypted?: boolean } | undefined)?.encrypted);
}

export function buildCookieString(
  name: string,
  value: string,
  opts: CookieOptions = {}
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${opts.path ?? '/'}`,
  ];
  if (opts.httpOnly !== false) {
    parts.push('HttpOnly');
  }
  parts.push(`SameSite=${opts.sameSite ?? 'Lax'}`);
  if (opts.secure) {
    parts.push('Secure');
  }
  if (typeof opts.maxAge === 'number') {
    parts.push(`Max-Age=${Math.max(0, Math.floor(opts.maxAge))}`);
  }
  return parts.join('; ');
}

export function appendSetCookie(res: ServerResponse, cookie: string): void {
  const existing = res.getHeader('Set-Cookie');
  if (!existing) {
    res.setHeader('Set-Cookie', [cookie]);
    return;
  }
  if (Array.isArray(existing)) {
    res.setHeader('Set-Cookie', [...existing.map(String), cookie]);
    return;
  }
  res.setHeader('Set-Cookie', [String(existing), cookie]);
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const k = part.slice(0, eqIdx).trim();
    const v = part.slice(eqIdx + 1).trim();
    if (k) {
      try {
        result[k] = decodeURIComponent(v);
      } catch {
        result[k] = v;
      }
    }
  }
  return result;
}

export function resolveGuestUser(
  db: DatabaseSync,
  req: IncomingMessage,
  res: ServerResponse
): AuthUser {
  const cookies = parseCookies(req.headers.cookie);
  const token = (cookies.qh_guest || '').trim();

  if (token) {
    const row = db
      .prepare(
        'SELECT id, username, role, guest_token FROM users WHERE guest_token = ?'
      )
      .get(token) as
      | {
          id: number;
          username: string | null;
          role: 'admin' | 'student' | 'guest';
          guest_token: string | null;
        }
      | undefined;

    if (row) {
      return {
        id: row.id,
        username: row.username,
        role: row.role,
        guestToken: row.guest_token,
      };
    }
  }

  const newToken = crypto.randomUUID();
  const ins = db
    .prepare('INSERT INTO users (role, guest_token) VALUES (?, ?)')
    .run('guest', newToken);

  appendSetCookie(
    res,
    buildCookieString('qh_guest', newToken, {
      maxAge: 31536000,
      secure: isHttpsRequest(req),
    })
  );

  return {
    id: Number(ins.lastInsertRowid),
    username: null,
    role: 'guest',
    guestToken: newToken,
  };
}

export function signAdminToken(
  db: DatabaseSync,
  userId: number,
  username: string
): string {
  const secret = getTokenSecret(db);
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      username,
      role: 'admin',
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminToken(
  db: DatabaseSync,
  req: IncomingMessage
): { userId: number; username: string } | null {
  const secret = getTokenSecret(db);
  const authHeader = req.headers.authorization;
  const cookies = parseCookies(req.headers.cookie);
  let token = '';
  if (cookies.qh_admin) {
    token = cookies.qh_admin;
  } else if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  }

  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { sub: number; username: string; role: string; exp: number };
    if (data.role !== 'admin' || !data.exp || Date.now() > data.exp) {
      return null;
    }
    return { userId: data.sub, username: data.username };
  } catch {
    return null;
  }
}

export function setActiveSessionCookie(
  db: DatabaseSync,
  req: IncomingMessage,
  res: ServerResponse,
  sessionId: string,
  userId: number
): void {
  const secret = getTokenSecret(db);
  const payload = Buffer.from(
    JSON.stringify({
      sid: sessionId,
      uid: userId,
      exp: Date.now() + ACTIVE_SESSION_MAX_AGE_SEC * 1000,
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', secret)
    .update(`${ACTIVE_SESSION_PREFIX}${payload}`)
    .digest('base64url');

  appendSetCookie(
    res,
    buildCookieString(ACTIVE_SESSION_COOKIE, `${payload}.${sig}`, {
      maxAge: ACTIVE_SESSION_MAX_AGE_SEC,
      secure: isHttpsRequest(req),
    })
  );
}

export function clearActiveSessionCookie(
  req: IncomingMessage,
  res: ServerResponse
): void {
  appendSetCookie(
    res,
    buildCookieString(ACTIVE_SESSION_COOKIE, '', {
      maxAge: 0,
      secure: isHttpsRequest(req),
    })
  );
}

export function readActiveSessionCookie(
  db: DatabaseSync,
  req: IncomingMessage,
  userId: number
): string | null {
  const cookies = parseCookies(req.headers.cookie);
  const token = (cookies[ACTIVE_SESSION_COOKIE] || '').trim();
  if (!token) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const secret = getTokenSecret(db);
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(`${ACTIVE_SESSION_PREFIX}${payload}`)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { sid?: string; uid?: number; exp?: number };
    if (
      typeof data.sid !== 'string' ||
      !data.sid.trim() ||
      data.uid !== userId ||
      !data.exp ||
      Date.now() > data.exp
    ) {
      return null;
    }
    return data.sid;
  } catch {
    return null;
  }
}
