import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { DatabaseSync } from 'node:sqlite';

const TOKEN_SECRET =
  process.env.ADMIN_SECRET || 'quiz_host_tsunn_default_secret_key_change_me';

export interface AuthUser {
  id: number;
  username: string | null;
  role: 'admin' | 'student' | 'guest';
  guestToken: string | null;
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const k = part.slice(0, eqIdx).trim();
    const v = part.slice(eqIdx + 1).trim();
    if (k) result[k] = decodeURIComponent(v);
  }
  return result;
}

export function resolveGuestUser(
  db: DatabaseSync,
  req: IncomingMessage,
  res: ServerResponse
): AuthUser {
  const cookies = parseCookies(req.headers.cookie);
  const headerToken =
    typeof req.headers['x-guest-token'] === 'string'
      ? req.headers['x-guest-token'].trim()
      : '';
  const token = headerToken || cookies.qh_guest || '';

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
      res.setHeader('x-guest-token', token);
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

  res.setHeader('x-guest-token', newToken);
  res.setHeader(
    'Set-Cookie',
    `qh_guest=${encodeURIComponent(newToken)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000`
  );

  return {
    id: Number(ins.lastInsertRowid),
    username: null,
    role: 'guest',
    guestToken: newToken,
  };
}

export function signAdminToken(userId: number, username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      username,
      role: 'admin',
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAdminToken(
  req: IncomingMessage
): { userId: number; username: string } | null {
  const authHeader = req.headers.authorization;
  const cookies = parseCookies(req.headers.cookie);
  let token = '';
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7).trim();
  } else if (cookies.qh_admin) {
    token = cookies.qh_admin;
  }

  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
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
