import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import type { SqlLabDataset } from '../data/sqlLabData.ts';

export type SqlEngineKind = 'sqlite-tsql' | 'mssql';

export interface SqlExecutionResult {
  engine: SqlEngineKind;
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | boolean | null>>;
  rowCount: number;
  truncated: boolean;
  messages: string[];
  executionMs: number;
  error?: string;
}

export interface MssqlStatus {
  available: boolean;
  server: string;
  database: string;
  sqlcmdFound: boolean;
  reason?: string;
  checkedAt: string;
}

const MAX_SQL_LENGTH = 20000;
const MAX_RETURN_ROWS = 200;
const MSSQL_TIMEOUT_MS = 8000;
const MSSQL_PROBE_TTL_MS = 30000;

const BLOCKED_PATTERNS: Array<{ re: RegExp; label: string }> = [
  { re: /\bxp_cmdshell\b/i, label: 'xp_cmdshell' },
  { re: /\bsp_configure\b/i, label: 'sp_configure' },
  { re: /\bopenrowset\b/i, label: 'OPENROWSET' },
  { re: /\bopendatasource\b/i, label: 'OPENDATASOURCE' },
  { re: /\bbulk\s+insert\b/i, label: 'BULK INSERT' },
  { re: /\bshutdown\b/i, label: 'SHUTDOWN' },
  { re: /\bkill\s+\d+/i, label: 'KILL' },
  { re: /\bbackup\s+(database|log)\b/i, label: 'BACKUP' },
  { re: /\brestore\s+(database|log)\b/i, label: 'RESTORE' },
  { re: /\b(create|drop|alter)\s+database\b/i, label: 'CREATE/DROP/ALTER DATABASE' },
  { re: /\b(attach|detach)\s+database\b/i, label: 'ATTACH/DETACH DATABASE' },
  { re: /\bpragma\b/i, label: 'PRAGMA' },
  { re: /\bload_extension\b/i, label: 'load_extension' },
  { re: /\bwaitfor\s+(delay|time)\b/i, label: 'WAITFOR' },
  { re: /\b(create|drop|alter)\s+(login|user)\b/i, label: 'CREATE/DROP/ALTER LOGIN' },
  { re: /\bsp_addsrvrolemember\b/i, label: 'sp_addsrvrolemember' },
  { re: /\buse\s+(master|msdb|model|tempdb)\b/i, label: 'USE hệ thống' },
];

interface SqlSegment {
  type: 'code' | 'string' | 'comment' | 'bracket';
  text: string;
}

/**
 * Tách SQL thành các đoạn code / chuỗi / comment / định danh ngoặc vuông
 * để biến đổi cú pháp an toàn mà không chạm vào nội dung chuỗi ký tự.
 */
function segmentSql(sql: string): SqlSegment[] {
  const segments: SqlSegment[] = [];
  let i = 0;
  let codeBuf = '';

  const flushCode = () => {
    if (codeBuf) {
      segments.push({ type: 'code', text: codeBuf });
      codeBuf = '';
    }
  };

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    // Line comment --
    if (ch === '-' && next === '-') {
      flushCode();
      const end = sql.indexOf('\n', i);
      if (end === -1) {
        segments.push({ type: 'comment', text: sql.slice(i) });
        break;
      }
      segments.push({ type: 'comment', text: sql.slice(i, end + 1) });
      i = end + 1;
      continue;
    }

    // Block comment /* ... */
    if (ch === '/' && next === '*') {
      flushCode();
      const end = sql.indexOf('*/', i + 2);
      if (end === -1) {
        segments.push({ type: 'comment', text: sql.slice(i) });
        break;
      }
      segments.push({ type: 'comment', text: sql.slice(i, end + 2) });
      i = end + 2;
      continue;
    }

    // Unicode string literal N'...' or '...'
    if ((ch === 'N' || ch === 'n') && next === "'") {
      flushCode();
      let j = i + 2;
      while (j < sql.length) {
        if (sql[j] === "'" && sql[j + 1] === "'") {
          j += 2;
          continue;
        }
        if (sql[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      segments.push({ type: 'string', text: sql.slice(i, j) });
      i = j;
      continue;
    }

    if (ch === "'") {
      flushCode();
      let j = i + 1;
      while (j < sql.length) {
        if (sql[j] === "'" && sql[j + 1] === "'") {
          j += 2;
          continue;
        }
        if (sql[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      segments.push({ type: 'string', text: sql.slice(i, j) });
      i = j;
      continue;
    }

    // Bracket identifier [Col] -> keep intact
    if (ch === '[') {
      flushCode();
      const end = sql.indexOf(']', i + 1);
      if (end === -1) {
        segments.push({ type: 'bracket', text: sql.slice(i) });
        break;
      }
      segments.push({ type: 'bracket', text: sql.slice(i, end + 1) });
      i = end + 1;
      continue;
    }

    codeBuf += ch;
    i++;
  }

  flushCode();
  return segments;
}

export function validateSqlSafety(rawSql: string): { ok: true } | { ok: false; error: string } {
  const trimmed = (rawSql || '').trim();
  if (!trimmed) {
    return { ok: false, error: 'Vui lòng nhập câu lệnh SQL trước khi chạy.' };
  }
  if (trimmed.length > MAX_SQL_LENGTH) {
    return {
      ok: false,
      error: `Câu lệnh SQL vượt quá giới hạn ${MAX_SQL_LENGTH} ký tự.`,
    };
  }

  const codeOnly = segmentSql(trimmed)
    .filter((s) => s.type === 'code' || s.type === 'bracket')
    .map((s) => s.text)
    .join(' ');

  for (const rule of BLOCKED_PATTERNS) {
    if (rule.re.test(codeOnly)) {
      return {
        ok: false,
        error: `Lệnh "${rule.label}" bị chặn vì lý do an toàn trong môi trường thực hành.`,
      };
    }
  }

  return { ok: true };
}

function splitBatchesByGo(sql: string): string[] {
  const lines = sql.replace(/\r\n/g, '\n').split('\n');
  const batches: string[] = [];
  let buf: string[] = [];

  for (const line of lines) {
    if (/^\s*GO\s*;?\s*(--.*)?$/i.test(line)) {
      const joined = buf.join('\n').trim();
      if (joined) batches.push(joined);
      buf = [];
    } else {
      buf.push(line);
    }
  }
  const rest = buf.join('\n').trim();
  if (rest) batches.push(rest);
  return batches;
}

function splitStatements(sql: string): string[] {
  const stmts: string[] = [];
  let cur = '';
  let i = 0;

  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];

    if (ch === '-' && next === '-') {
      const end = sql.indexOf('\n', i);
      if (end === -1) {
        cur += sql.slice(i);
        break;
      }
      cur += sql.slice(i, end + 1);
      i = end + 1;
      continue;
    }

    if (ch === '/' && next === '*') {
      const end = sql.indexOf('*/', i + 2);
      if (end === -1) {
        cur += sql.slice(i);
        break;
      }
      cur += sql.slice(i, end + 2);
      i = end + 2;
      continue;
    }

    if (ch === "'") {
      let j = i + 1;
      while (j < sql.length) {
        if (sql[j] === "'" && sql[j + 1] === "'") {
          j += 2;
          continue;
        }
        if (sql[j] === "'") {
          j++;
          break;
        }
        j++;
      }
      cur += sql.slice(i, j);
      i = j;
      continue;
    }

    if (ch === ';') {
      const trimmed = cur.trim();
      if (trimmed) stmts.push(trimmed);
      cur = '';
      i++;
      continue;
    }

    cur += ch;
    i++;
  }

  const tail = cur.trim();
  if (tail) stmts.push(tail);
  return stmts;
}

function convertTopSelectInStatement(stmt: string): string {
  // Rewrite TOP N on the statement's top-level SELECT if no LIMIT is already present at depth 0
  const segments = segmentSql(stmt);
  const masked = segments
    .map((seg) => {
      if (seg.type === 'code') return seg.text;
      return ' '.repeat(seg.text.length);
    })
    .join('');

  // Check for top-level SELECT [ALL|DISTINCT] TOP [(] N [)] [PERCENT]
  let depth = 0;
  for (let i = 0; i < masked.length; i++) {
    const ch = masked[i];
    if (ch === '(') {
      depth++;
      continue;
    }
    if (ch === ')') {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0) continue;

    if (/^SELECT\b/i.test(masked.slice(i))) {
      const afterSelect = masked.slice(i);
      const topMatch = afterSelect.match(
        /^SELECT(?:\s+(?:DISTINCT|ALL))?\s+(TOP\s*(?:\(\s*(\d+)\s*\)|(\d+)))(?:\s+PERCENT)?\b/i
      );
      if (topMatch) {
        const limitNum = topMatch[2] || topMatch[3];
        const fullTopPhrase = topMatch[1];
        const topStart = i + topMatch[0].toUpperCase().indexOf(fullTopPhrase.toUpperCase());
        const topEnd = topStart + fullTopPhrase.length;
        const withoutTop = stmt.slice(0, topStart) + stmt.slice(topEnd);
        if (!/\bLIMIT\s+\d+\b/i.test(masked.slice(topEnd))) {
          return `${withoutTop.trim()} LIMIT ${limitNum}`;
        }
        return withoutTop;
      }
    }
  }

  return stmt;
}

export function transpileTsqlToSqlite(rawSql: string): string[] {
  const batches = splitBatchesByGo(rawSql);
  const outStmts: string[] = [];

  for (const batch of batches) {
    const segments = segmentSql(batch);
    const rewritten = segments
      .map((seg) => {
        if (seg.type === 'comment') return ' ';
        if (seg.type === 'string') {
          return /^[Nn]'/.test(seg.text) ? seg.text.slice(1) : seg.text;
        }
        if (seg.type === 'bracket') {
          return `"${seg.text.slice(1, -1).replace(/"/g, '""')}"`;
        }
        let code = seg.text;
        // Rewrite T-SQL specific constructs outside strings/comments
        code = code.replace(/\bdbo\./gi, '');
        code = code.replace(/\bISNULL\s*\(/gi, 'COALESCE(');
        code = code.replace(
          /\bDATEDIFF\s*\(\s*(YEAR|YY|YYYY|MONTH|MM|M|DAY|DD|D)\s*,/gi,
          (_, unit: string) => `DATEDIFF('${unit.toUpperCase()}',`
        );
        code = code.replace(
          /\bDATEADD\s*\(\s*(YEAR|YY|YYYY|MONTH|MM|M|DAY|DD|D)\s*,/gi,
          (_, unit: string) => `DATEADD('${unit.toUpperCase()}',`
        );
        code = code.replace(
          /\bINT\s+IDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)\s+PRIMARY\s+KEY\b/gi,
          'INTEGER PRIMARY KEY AUTOINCREMENT'
        );
        code = code.replace(/\bIDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)/gi, '');
        code = code.replace(/\b(N?VARCHAR|N?CHAR)\s*\(\s*(?:MAX|\d+)\s*\)/gi, 'TEXT');
        code = code.replace(/\b(DECIMAL|NUMERIC)\s*\(\s*\d+\s*(?:,\s*\d+\s*)?\)/gi, 'REAL');
        code = code.replace(/\b(MONEY|SMALLMONEY|FLOAT)\b/gi, 'REAL');
        code = code.replace(/\b(DATETIME2?|SMALLDATETIME|DATE)\b/gi, 'TEXT');
        code = code.replace(/\bBIT\b/gi, 'INTEGER');
        code = code.replace(/\bGETDATE\s*\(\s*\)/gi, 'GETDATE()');
        return code;
      })
      .join('');

    for (const stmt of splitStatements(rewritten)) {
      outStmts.push(convertTopSelectInStatement(stmt));
    }
  }

  return outStmts;
}

function registerTsqlFunctions(db: DatabaseSync): void {
  const pad2 = (n: number) => String(n).padStart(2, '0');
  const parseDate = (v: unknown): Date | null => {
    if (v === null || v === undefined) return null;
    const d = new Date(String(v).trim());
    return Number.isNaN(d.getTime()) ? null : d;
  };

  db.function('GETDATE', () => {
    const now = new Date();
    return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())} ${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
  });
  db.function('YEAR', (v: unknown) => {
    const m = String(v ?? '').match(/^(\d{4})/);
    if (m) return Number(m[1]);
    const d = parseDate(v);
    return d ? d.getFullYear() : null;
  });
  db.function('MONTH', (v: unknown) => {
    const m = String(v ?? '').match(/^\d{4}-(\d{1,2})/);
    if (m) return Number(m[1]);
    const d = parseDate(v);
    return d ? d.getMonth() + 1 : null;
  });
  db.function('DAY', (v: unknown) => {
    const m = String(v ?? '').match(/^\d{4}-\d{1,2}-(\d{1,2})/);
    if (m) return Number(m[1]);
    const d = parseDate(v);
    return d ? d.getDate() : null;
  });
  db.function('LEN', (v: unknown) => (v === null || v === undefined ? null : String(v).trimEnd().length));
  db.function('LEFT', (v: unknown, n: unknown) =>
    v === null || v === undefined ? null : String(v).slice(0, Math.max(0, Number(n) || 0))
  );
  db.function('RIGHT', (v: unknown, n: unknown) => {
    if (v === null || v === undefined) return null;
    const s = String(v);
    const len = Math.max(0, Number(n) || 0);
    return len === 0 ? '' : s.slice(-len);
  });
  db.function('SUBSTRING', (v: unknown, start: unknown, len: unknown) => {
    if (v === null || v === undefined) return null;
    const s = String(v);
    const st = Math.max(1, Number(start) || 1) - 1;
    const ln = Math.max(0, Number(len) || 0);
    return s.slice(st, st + ln);
  });
  db.function('CHARINDEX', { varargs: true }, (...args: unknown[]) => {
    const sub = String(args[0] ?? '').toLowerCase();
    const str = String(args[1] ?? '').toLowerCase();
    const startPos = Math.max(1, Number(args[2] ?? 1)) - 1;
    const idx = str.indexOf(sub, startPos);
    return idx === -1 ? 0 : idx + 1;
  });
  db.function('CONCAT', { varargs: true }, (...args: unknown[]) =>
    args.map((a) => (a === null || a === undefined ? '' : String(a))).join('')
  );
  db.function('DATEDIFF', (part: unknown, d1Raw: unknown, d2Raw: unknown) => {
    const d1 = parseDate(d1Raw);
    const d2 = parseDate(d2Raw);
    if (!d1 || !d2) return null;
    const p = String(part || '').toUpperCase();
    if (p.startsWith('Y')) return d2.getFullYear() - d1.getFullYear();
    if (p.startsWith('M')) {
      return (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
    }
    return Math.round((d2.getTime() - d1.getTime()) / 86400000);
  });
  db.function('DATEADD', (part: unknown, numRaw: unknown, dRaw: unknown) => {
    const d = parseDate(dRaw);
    if (!d) return null;
    const n = Number(numRaw) || 0;
    const p = String(part || '').toUpperCase();
    const copy = new Date(d.getTime());
    if (p.startsWith('Y')) copy.setFullYear(copy.getFullYear() + n);
    else if (p.startsWith('M')) copy.setMonth(copy.getMonth() + n);
    else copy.setDate(copy.getDate() + n);
    return `${copy.getFullYear()}-${pad2(copy.getMonth() + 1)}-${pad2(copy.getDate())}`;
  });
  db.function('REVERSE', (v: unknown) =>
    v === null || v === undefined ? null : Array.from(String(v)).reverse().join('')
  );
}

function normalizeCellValue(val: unknown): string | number | boolean | null {
  if (val === null || val === undefined) return null;
  if (typeof val === 'bigint') return Number(val);
  if (typeof val === 'number' || typeof val === 'boolean' || typeof val === 'string') {
    return val;
  }
  return String(val);
}

export function executeOnSqliteTsql(
  dataset: SqlLabDataset,
  userSql: string,
  verifySql?: string
): SqlExecutionResult {
  const startMs = Date.now();
  const safety = validateSqlSafety(userSql);
  if (!safety.ok) {
    return {
      engine: 'sqlite-tsql',
      ok: false,
      columns: [],
      rows: [],
      rowCount: 0,
      truncated: false,
      messages: [],
      executionMs: Date.now() - startMs,
      error: safety.error,
    };
  }

  const memDb = new DatabaseSync(':memory:');
  try {
    memDb.exec('PRAGMA foreign_keys = ON;');
    registerTsqlFunctions(memDb);

    // Seed dataset
    const setupStmts = [
      ...transpileTsqlToSqlite(dataset.schemaSql),
      ...transpileTsqlToSqlite(dataset.seedSql),
    ];
    for (const st of setupStmts) {
      memDb.exec(st);
    }

    const runStmts = transpileTsqlToSqlite(userSql);
    if (runStmts.length === 0) {
      return {
        engine: 'sqlite-tsql',
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: Date.now() - startMs,
        error: 'Không tìm thấy câu lệnh SQL hợp lệ để thực thi.',
      };
    }

    const userCodeCheck = segmentSql(userSql)
      .filter((s) => s.type === 'code')
      .map((s) => s.text)
      .join(' ');
    if (/\bCREATE\s+(PROC|PROCEDURE|FUNCTION|TRIGGER)\b/i.test(userCodeCheck)) {
      return {
        engine: 'sqlite-tsql',
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: Date.now() - startMs,
        error:
          'Engine SQLite T-SQL không hỗ trợ Stored Procedure / Function / Trigger. Hãy chuyển sang "SQL Server thật" ở thanh công cụ phía trên.',
      };
    }

    let lastColumns: string[] = [];
    let lastRows: Array<Array<string | number | boolean | null>> = [];
    let truncated = false;
    const messages: string[] = [];

    const executeBatch = (stmts: string[]) => {
      for (const st of stmts) {
        const stmt = memDb.prepare(st);
        const colMeta = typeof stmt.columns === 'function' ? stmt.columns() : [];
        if (colMeta.length > 0) {
          const allRecords = stmt.all() as Array<Record<string, unknown>>;
          const colNames = colMeta.map((c) => c.name);
          lastColumns = colNames;
          truncated = allRecords.length > MAX_RETURN_ROWS;
          lastRows = allRecords
            .slice(0, MAX_RETURN_ROWS)
            .map((rec) => colNames.map((name) => normalizeCellValue(rec[name])));
        } else {
          const res = stmt.run();
          const changes = Number(res.changes ?? 0);
          if (/^\s*(INSERT|UPDATE|DELETE)\b/i.test(st)) {
            messages.push(`(${changes} dòng bị ảnh hưởng)`);
          } else {
            messages.push('Thực thi câu lệnh thành công.');
          }
        }
      }
    };

    executeBatch(runStmts);
    if (verifySql && verifySql.trim()) {
      executeBatch(transpileTsqlToSqlite(verifySql));
    }

    return {
      engine: 'sqlite-tsql',
      ok: true,
      columns: lastColumns,
      rows: lastRows,
      rowCount: lastRows.length,
      truncated,
      messages,
      executionMs: Date.now() - startMs,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      engine: 'sqlite-tsql',
      ok: false,
      columns: [],
      rows: [],
      rowCount: 0,
      truncated: false,
      messages: [],
      executionMs: Date.now() - startMs,
      error: `Lỗi SQL: ${msg}`,
    };
  } finally {
    memDb.close();
  }
}

// =====================================================================
// Engine 2: SQL Server thật qua sqlcmd.exe (Phương án B trong Hybrid C)
// =====================================================================

const DEFAULT_SQLCMD_CANDIDATES = [
  'C:\\Program Files\\Microsoft SQL Server\\Client SDK\\ODBC\\180\\Tools\\Binn\\SQLCMD.EXE',
  'C:\\Program Files\\Microsoft SQL Server\\Client SDK\\ODBC\\170\\Tools\\Binn\\SQLCMD.EXE',
  'sqlcmd',
];

let cachedMssqlStatus: { value: MssqlStatus; expiresAt: number } | null = null;
let mssqlQueue: Promise<unknown> = Promise.resolve();

function resolveSqlcmdPath(): string | null {
  const custom = process.env.SQL_LAB_SQLCMD_PATH?.trim();
  if (custom && fs.existsSync(custom)) return custom;

  for (const candidate of DEFAULT_SQLCMD_CANDIDATES) {
    if (candidate === 'sqlcmd') {
      const check = spawnSync('where', ['sqlcmd'], {
        encoding: 'utf8',
        timeout: 2000,
        windowsHide: true,
      });
      if (check.status === 0 && check.stdout.trim()) {
        return check.stdout.trim().split(/\r?\n/)[0].trim();
      }
    } else if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function getMssqlConfig(): {
  server: string;
  database: string;
  user?: string;
  password?: string;
} {
  return {
    server: process.env.SQL_LAB_MSSQL_SERVER?.trim() || '(localdb)\\MSSQLLocalDB',
    database: process.env.SQL_LAB_MSSQL_DB?.trim() || 'QuizHost_SqlLab_Sandbox',
    user: process.env.SQL_LAB_MSSQL_USER?.trim() || undefined,
    password: process.env.SQL_LAB_MSSQL_PASSWORD?.trim() || undefined,
  };
}

function buildSqlcmdAuthArgs(cfg: ReturnType<typeof getMssqlConfig>, dbOverride?: string): string[] {
  const args = ['-S', cfg.server, '-d', dbOverride ?? cfg.database];
  if (cfg.user && cfg.password) {
    args.push('-U', cfg.user, '-P', cfg.password);
  } else {
    args.push('-E');
  }
  return args;
}

export function probeMssqlAvailability(force = false): MssqlStatus {
  const now = Date.now();
  if (!force && cachedMssqlStatus && cachedMssqlStatus.expiresAt > now) {
    return cachedMssqlStatus.value;
  }

  const cfg = getMssqlConfig();
  const sqlcmdPath = resolveSqlcmdPath();
  if (!sqlcmdPath) {
    const status: MssqlStatus = {
      available: false,
      server: cfg.server,
      database: cfg.database,
      sqlcmdFound: false,
      reason: 'Không tìm thấy sqlcmd.exe trên máy chủ.',
      checkedAt: new Date().toISOString(),
    };
    cachedMssqlStatus = { value: status, expiresAt: now + MSSQL_PROBE_TTL_MS };
    return status;
  }

  // Try starting LocalDB softly if using (localdb)\...
  if (/^\(localdb\)\\/i.test(cfg.server)) {
    const inst = cfg.server.split('\\')[1] || 'MSSQLLocalDB';
    try {
      spawnSync('sqllocaldb', ['start', inst], {
        encoding: 'utf8',
        timeout: 4000,
        windowsHide: true,
      });
    } catch {
      // Ignore LocalDB start errors in restricted environments
    }
  }

  const probe = spawnSync(
    sqlcmdPath,
    [...buildSqlcmdAuthArgs(cfg, 'master'), '-C', '-l', '2', '-t', '3', '-Q', 'SET NOCOUNT ON; SELECT 1 AS ok;'],
    {
      encoding: 'utf8',
      timeout: 4000,
      windowsHide: true,
    }
  );

  const available = probe.status === 0 && !probe.error;
  const errDetail = (probe.stderr || probe.stdout || probe.error?.message || '').trim();
  const status: MssqlStatus = {
    available,
    server: cfg.server,
    database: cfg.database,
    sqlcmdFound: true,
    reason: available
      ? undefined
      : errDetail
        ? errDetail.split(/\r?\n/).slice(0, 2).join(' ')
        : 'Không kết nối được tới SQL Server.',
    checkedAt: new Date().toISOString(),
  };
  cachedMssqlStatus = { value: status, expiresAt: now + MSSQL_PROBE_TTL_MS };
  return status;
}

const MSSQL_CLEANUP_SCHEMA_SQL = `
DECLARE @sql NVARCHAR(MAX) = N'';
SELECT @sql += N'DROP TRIGGER dbo.' + QUOTENAME(name) + N';' FROM sys.triggers WHERE parent_class = 1 AND OBJECT_SCHEMA_NAME(parent_id) = 'dbo';
EXEC sp_executesql @sql;
SET @sql = N'';
SELECT @sql += N'DROP PROCEDURE dbo.' + QUOTENAME(name) + N';' FROM sys.procedures WHERE SCHEMA_NAME(schema_id) = 'dbo';
EXEC sp_executesql @sql;
SET @sql = N'';
SELECT @sql += N'DROP FUNCTION dbo.' + QUOTENAME(name) + N';' FROM sys.objects WHERE type IN ('FN','IF','TF') AND SCHEMA_NAME(schema_id) = 'dbo';
EXEC sp_executesql @sql;
SET @sql = N'';
SELECT @sql += N'DROP VIEW dbo.' + QUOTENAME(name) + N';' FROM sys.views WHERE SCHEMA_NAME(schema_id) = 'dbo';
EXEC sp_executesql @sql;
SET @sql = N'';
SELECT @sql += N'ALTER TABLE dbo.' + QUOTENAME(OBJECT_NAME(parent_object_id)) + N' DROP CONSTRAINT ' + QUOTENAME(name) + N';' FROM sys.foreign_keys WHERE SCHEMA_NAME(schema_id) = 'dbo';
EXEC sp_executesql @sql;
SET @sql = N'';
SELECT @sql += N'DROP TABLE dbo.' + QUOTENAME(name) + N';' FROM sys.tables WHERE SCHEMA_NAME(schema_id) = 'dbo';
EXEC sp_executesql @sql;
GO
`;

function parseSqlcmdResultBlock(blockText: string): {
  columns: string[];
  rows: Array<Array<string | number | boolean | null>>;
  truncated: boolean;
  messages: string[];
  error?: string;
} {
  const rawLines = blockText.replace(/\r\n/g, '\n').split('\n');
  const messages: string[] = [];
  const errors: string[] = [];
  const dataLines: string[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (/^Msg\s+\d+,\s+Level\s+\d+/i.test(trimmed)) {
      errors.push(trimmed);
      if (i + 1 < rawLines.length && rawLines[i + 1].trim()) {
        errors.push(rawLines[i + 1].trim());
        i++;
      }
      continue;
    }

    if (/^\(\d+\s+rows?\s+affected\)$/i.test(trimmed)) {
      messages.push(trimmed);
      continue;
    }

    dataLines.push(line);
  }

  if (errors.length > 0) {
    return {
      columns: [],
      rows: [],
      truncated: false,
      messages,
      error: errors.join('\n'),
    };
  }

  // Find separator line consisting of dashes and field separator \u001F
  let sepIdx = -1;
  for (let i = dataLines.length - 1; i >= 1; i--) {
    if (/^[-\u001F\s]+$/.test(dataLines[i]) && dataLines[i].includes('-')) {
      // Take the first separator after any preceding non-table message? Usually only last result set matters
      // Let's take the LAST header+separator result set in the block
      sepIdx = i;
      break;
    }
  }

  if (sepIdx === -1) {
    return { columns: [], rows: [], truncated: false, messages };
  }

  // Walk backwards from sepIdx to check if there are earlier result sets; we want the result set starting at sepIdx - 1
  const headerLine = dataLines[sepIdx - 1];
  const columns = headerLine.split('\u001F').map((c) => c.trim());
  const rowLines = dataLines.slice(sepIdx + 1).filter((l) => l.trim().length > 0);
  const truncated = rowLines.length > MAX_RETURN_ROWS;
  const rows = rowLines.slice(0, MAX_RETURN_ROWS).map((line) => {
    const cells = line.split('\u001F');
    return columns.map((_, idx) => {
      const raw = (cells[idx] ?? '').trim();
      if (raw === 'NULL') return null;
      if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
      return raw;
    });
  });

  return { columns, rows, truncated, messages };
}

export function executeOnMssql(
  dataset: SqlLabDataset,
  userSql: string,
  verifySql?: string
): Promise<SqlExecutionResult> {
  const run = async (): Promise<SqlExecutionResult> => {
    const startMs = Date.now();
    const safety = validateSqlSafety(userSql);
    if (!safety.ok) {
      return {
        engine: 'mssql',
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: Date.now() - startMs,
        error: safety.error,
      };
    }

    const sqlcmdPath = resolveSqlcmdPath();
    const status = probeMssqlAvailability();
    if (!sqlcmdPath || !status.available) {
      return {
        engine: 'mssql',
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: Date.now() - startMs,
        error:
          status.reason ||
          'SQL Server thật hiện chưa sẵn sàng. Bạn có thể chuyển sang engine "SQLite T-SQL (Nhanh)" để thực hành ngay.',
      };
    }

    const cfg = getMssqlConfig();
    const safeDbName = cfg.database.replace(/[^A-Za-z0-9_]/g, '');

    // Ensure sandbox DB exists
    const ensureDb = spawnSync(
      sqlcmdPath,
      [
        ...buildSqlcmdAuthArgs(cfg, 'master'),
        '-C',
        '-t',
        '5',
        '-Q',
        `IF DB_ID(N'${safeDbName}') IS NULL CREATE DATABASE [${safeDbName}];`,
      ],
      { encoding: 'utf8', timeout: MSSQL_TIMEOUT_MS, windowsHide: true }
    );
    if (ensureDb.status !== 0) {
      return {
        engine: 'mssql',
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: Date.now() - startMs,
        error: `Không khởi tạo được CSDL sandbox "${safeDbName}": ${(ensureDb.stderr || ensureDb.stdout).trim()}`,
      };
    }

    const tempFile = path.join(os.tmpdir(), `qh_sqllab_${crypto.randomUUID()}.sql`);
    const markerUser = '__QH_USER_OUT__';
    const markerVerify = '__QH_VERIFY_OUT__';

    const scriptParts = [
      MSSQL_CLEANUP_SCHEMA_SQL,
      dataset.schemaSql,
      'GO',
      dataset.seedSql,
      'GO',
      `PRINT '${markerUser}';`,
      'GO',
      userSql,
      'GO',
    ];
    if (verifySql && verifySql.trim()) {
      scriptParts.push(`PRINT '${markerVerify}';`, 'GO', verifySql, 'GO');
    }

    try {
      // UTF-8 with BOM helps sqlcmd on Windows read Vietnamese N'...' reliably with -f 65001
      fs.writeFileSync(tempFile, '\uFEFF' + scriptParts.join('\n'), 'utf8');

      const execRes = spawnSync(
        sqlcmdPath,
        [
          ...buildSqlcmdAuthArgs(cfg, safeDbName),
          '-C',
          '-I',
          '-W',
          '-w',
          '65535',
          '-s',
          '\u001F',
          '-f',
          '65001',
          '-t',
          '5',
          '-i',
          tempFile,
        ],
        {
          encoding: 'utf8',
          timeout: MSSQL_TIMEOUT_MS,
          windowsHide: true,
        }
      );

      if (execRes.error) {
        return {
          engine: 'mssql',
          ok: false,
          columns: [],
          rows: [],
          rowCount: 0,
          truncated: false,
          messages: [],
          executionMs: Date.now() - startMs,
          error: `Lỗi thực thi sqlcmd: ${execRes.error.message}`,
        };
      }

      const combinedOut = `${execRes.stdout || ''}\n${execRes.stderr || ''}`;
      const userIdx = combinedOut.indexOf(markerUser);
      const afterUser = userIdx === -1 ? combinedOut : combinedOut.slice(userIdx + markerUser.length);

      let targetBlock = afterUser;
      if (verifySql && verifySql.trim()) {
        const vIdx = afterUser.indexOf(markerVerify);
        if (vIdx !== -1) {
          const userPart = afterUser.slice(0, vIdx);
          const userParsed = parseSqlcmdResultBlock(userPart);
          if (userParsed.error) {
            return {
              engine: 'mssql',
              ok: false,
              columns: [],
              rows: [],
              rowCount: 0,
              truncated: false,
              messages: userParsed.messages,
              executionMs: Date.now() - startMs,
              error: userParsed.error,
            };
          }
          targetBlock = afterUser.slice(vIdx + markerVerify.length);
        }
      }

      const parsed = parseSqlcmdResultBlock(targetBlock);
      if (parsed.error) {
        return {
          engine: 'mssql',
          ok: false,
          columns: [],
          rows: [],
          rowCount: 0,
          truncated: false,
          messages: parsed.messages,
          executionMs: Date.now() - startMs,
          error: parsed.error,
        };
      }

      return {
        engine: 'mssql',
        ok: true,
        columns: parsed.columns,
        rows: parsed.rows,
        rowCount: parsed.rows.length,
        truncated: parsed.truncated,
        messages: parsed.messages,
        executionMs: Date.now() - startMs,
      };
    } finally {
      try {
        if (fs.existsSync(tempFile)) fs.rmSync(tempFile, { force: true });
      } catch {
        // Ignore cleanup failure
      }
    }
  };

  const chained = mssqlQueue.then(run, run);
  mssqlQueue = chained.catch(() => undefined);
  return chained;
}

export async function executeSqlWithEngine(
  engine: SqlEngineKind,
  dataset: SqlLabDataset,
  userSql: string,
  verifySql?: string
): Promise<SqlExecutionResult> {
  if (engine === 'mssql') {
    return executeOnMssql(dataset, userSql, verifySql);
  }
  return executeOnSqliteTsql(dataset, userSql, verifySql);
}
