import type { DatabaseSync } from 'node:sqlite';
import {
  SQL_LAB_DATASETS,
  SQL_LAB_EXERCISES,
  SQL_LAB_TOPICS,
  type SqlLabDataset,
  type SqlLabExercise,
} from '../data/sqlLabData.ts';
import { HttpError } from './sessionService.ts';
import {
  executeOnSqliteTsql,
  executeSqlWithEngine,
  probeMssqlAvailability,
  type SqlEngineKind,
  type SqlExecutionResult,
} from './sqlEngine.ts';

export const SQL_LAB_SUBJECT_SLUG = 'co-so-du-lieu';

interface CachedPreviewMap {
  [tableName: string]: {
    columns: string[];
    rows: Array<Array<string | number | boolean | null>>;
  };
}

const datasetPreviewCache = new Map<string, CachedPreviewMap>();

function getDatasetById(datasetId: string): SqlLabDataset {
  const ds = SQL_LAB_DATASETS.find((d) => d.id === datasetId);
  if (!ds) {
    throw new HttpError(400, `Không tìm thấy bộ CSDL mẫu "${datasetId}".`);
  }
  return ds;
}

function getExerciseById(exerciseId: string): SqlLabExercise {
  const ex = SQL_LAB_EXERCISES.find((e) => e.id === exerciseId);
  if (!ex) {
    throw new HttpError(404, `Không tìm thấy bài tập SQL "${exerciseId}".`);
  }
  return ex;
}

function getDatasetPreviews(dataset: SqlLabDataset): CachedPreviewMap {
  const cached = datasetPreviewCache.get(dataset.id);
  if (cached) return cached;

  const previews: CachedPreviewMap = {};
  for (const table of dataset.tables) {
    const res = executeOnSqliteTsql(dataset, `SELECT TOP 15 * FROM ${table.name};`);
    previews[table.name] = {
      columns: res.ok ? res.columns : table.columns.map((c) => c.name),
      rows: res.ok ? res.rows : [],
    };
  }
  datasetPreviewCache.set(dataset.id, previews);
  return previews;
}

function normalizeEngine(raw: unknown): SqlEngineKind {
  return raw === 'mssql' ? 'mssql' : 'sqlite-tsql';
}

function isMssqlAllowed(isLocal: boolean): boolean {
  return isLocal || process.env.SQL_LAB_ALLOW_REMOTE_MSSQL === 'true';
}

function assertEnginePermitted(engine: SqlEngineKind, isLocal: boolean): void {
  if (engine === 'mssql' && !isMssqlAllowed(isLocal)) {
    throw new HttpError(
      403,
      'Engine SQL Server thật mặc định chỉ cho phép chạy từ localhost để đảm bảo an toàn khi chia sẻ mạng. Vui lòng sử dụng engine "SQLite T-SQL (Nhanh)".'
    );
  }
}

function normalizeCellForCompare(val: string | number | boolean | null): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return String(val);
    return String(Math.round(val * 10000) / 10000);
  }
  if (typeof val === 'boolean') return val ? '1' : '0';
  const trimmed = String(val).trim();
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return String(Math.round(Number(trimmed) * 10000) / 10000);
  }
  return trimmed;
}

export function compareSqlResults(
  actual: SqlExecutionResult,
  expected: SqlExecutionResult,
  orderMatters: boolean
): { passed: boolean; feedback: string } {
  if (!actual.ok) {
    return {
      passed: false,
      feedback: actual.error || 'Câu lệnh SQL gặp lỗi khi thực thi.',
    };
  }

  if (!expected.ok) {
    return {
      passed: false,
      feedback: `Lỗi nội bộ khi chạy đáp án chuẩn: ${expected.error || 'Unknown error'}`,
    };
  }

  if (actual.columns.length === 0) {
    return {
      passed: false,
      feedback:
        'Câu lệnh chạy thành công nhưng không trả về bảng kết quả để đối chiếu. Hãy kiểm tra lại SELECT cuối câu hoặc đề bài.',
    };
  }

  if (actual.columns.length !== expected.columns.length) {
    return {
      passed: false,
      feedback: `Số cột chưa khớp (của bạn: ${actual.columns.length} cột [${actual.columns.join(', ')}], kỳ vọng: ${expected.columns.length} cột [${expected.columns.join(', ')}]).`,
    };
  }

  const actualColsLower = actual.columns.map((c) => c.trim().toLowerCase());
  const expectedColsLower = expected.columns.map((c) => c.trim().toLowerCase());
  for (let i = 0; i < expectedColsLower.length; i++) {
    if (actualColsLower[i] !== expectedColsLower[i]) {
      return {
        passed: false,
        feedback: `Tên cột thứ ${i + 1} chưa khớp (của bạn: "${actual.columns[i]}", kỳ vọng: "${expected.columns[i]}"). Hãy kiểm tra lại bí danh AS hoặc thứ tự cột.`,
      };
    }
  }

  if (actual.rowCount !== expected.rowCount) {
    return {
      passed: false,
      feedback: `Số dòng chưa khớp (của bạn: ${actual.rowCount} dòng, kỳ vọng: ${expected.rowCount} dòng).`,
    };
  }

  const actualNormRows = actual.rows.map((r) => r.map(normalizeCellForCompare));
  const expectedNormRows = expected.rows.map((r) => r.map(normalizeCellForCompare));

  const rowKey = (r: string[]) => r.join('\u001F');

  if (orderMatters) {
    for (let i = 0; i < expectedNormRows.length; i++) {
      if (rowKey(actualNormRows[i]) !== rowKey(expectedNormRows[i])) {
        const sortedActual = [...actualNormRows].map(rowKey).sort();
        const sortedExpected = [...expectedNormRows].map(rowKey).sort();
        const sameBag = sortedActual.every((k, idx) => k === sortedExpected[idx]);
        return {
          passed: false,
          feedback: sameBag
            ? 'Tập dữ liệu đã đúng nhưng thứ tự dòng chưa khớp với yêu cầu ORDER BY của đề bài.'
            : `Giá trị tại dòng ${i + 1} chưa khớp với đáp án chuẩn.`,
        };
      }
    }
    return {
      passed: true,
      feedback: `Chính xác! Kết quả khớp hoàn toàn (${actual.rowCount} dòng, ${actual.columns.length} cột).`,
    };
  }

  const sortedActual = [...actualNormRows].map(rowKey).sort();
  const sortedExpected = [...expectedNormRows].map(rowKey).sort();
  for (let i = 0; i < sortedExpected.length; i++) {
    if (sortedActual[i] !== sortedExpected[i]) {
      return {
        passed: false,
        feedback: 'Nội dung các dòng trả về chưa khớp với đáp án chuẩn.',
      };
    }
  }

  return {
    passed: true,
    feedback: `Chính xác! Kết quả khớp hoàn toàn (${actual.rowCount} dòng, ${actual.columns.length} cột).`,
  };
}

export function getSqlLabOverview(
  db: DatabaseSync,
  subjectSlug: string,
  userId: number,
  isLocal: boolean
) {
  const subject = db
    .prepare('SELECT id, slug, name, description FROM subjects WHERE slug = ?')
    .get(subjectSlug) as
    | { id: number; slug: string; name: string; description: string }
    | undefined;

  if (!subject || subject.slug !== SQL_LAB_SUBJECT_SLUG) {
    throw new HttpError(
      404,
      'Tính năng Thực hành SQL Server hiện chỉ hỗ trợ môn Cơ sở dữ liệu.'
    );
  }

  const progressRows = db
    .prepare(
      `SELECT exercise_id AS exerciseId, passed, attempts, last_sql AS lastSql,
              last_engine AS lastEngine, solved_at AS solvedAt
       FROM sql_lab_progress
       WHERE user_id = ?`
    )
    .all(userId) as Array<{
    exerciseId: string;
    passed: number;
    attempts: number;
    lastSql: string;
    lastEngine: string;
    solvedAt: string | null;
  }>;

  const progressMap = new Map(progressRows.map((p) => [p.exerciseId, p]));

  const datasets = SQL_LAB_DATASETS.map((ds) => {
    const previews = getDatasetPreviews(ds);
    return {
      id: ds.id,
      name: ds.name,
      shortName: ds.shortName,
      description: ds.description,
      schemaSql: ds.schemaSql.trim(),
      tables: ds.tables.map((t) => ({
        ...t,
        preview: previews[t.name] || { columns: [], rows: [] },
      })),
    };
  });

  const exercises = SQL_LAB_EXERCISES.map((ex) => {
    const p = progressMap.get(ex.id);
    return {
      id: ex.id,
      order: ex.order,
      datasetId: ex.datasetId,
      topicId: ex.topicId,
      difficulty: ex.difficulty,
      title: ex.title,
      prompt: ex.prompt,
      expectedColumns: ex.expectedColumns,
      starterSql: ex.starterSql,
      hints: ex.hints,
      solutionSql: ex.solutionSql,
      ddlTargetTables: ex.ddlTargetTables || [],
      orderMatters: ex.orderMatters,
      requiresMssql: Boolean(ex.requiresMssql),
      progress: p
        ? {
            passed: Boolean(p.passed),
            attempts: p.attempts,
            lastSql: p.lastSql,
            lastEngine: p.lastEngine,
            solvedAt: p.solvedAt,
          }
        : {
            passed: false,
            attempts: 0,
            lastSql: '',
            lastEngine: 'sqlite-tsql',
            solvedAt: null,
          },
    };
  });

  const solvedCount = exercises.filter((e) => e.progress.passed).length;

  return {
    subject,
    engineStatus: {
      defaultEngine: 'sqlite-tsql' as SqlEngineKind,
      mssqlAllowedHere: isMssqlAllowed(isLocal),
      mssql: probeMssqlAvailability(false),
    },
    datasets,
    topics: SQL_LAB_TOPICS,
    exercises,
    summary: {
      total: exercises.length,
      solved: solvedCount,
    },
  };
}

function prepareExerciseDataset(
  dataset: SqlLabDataset,
  exercise?: SqlLabExercise
): SqlLabDataset {
  if (!exercise?.ddlTargetTables || exercise.ddlTargetTables.length === 0) {
    return dataset;
  }
  const dropStmts = exercise.ddlTargetTables
    .map((table) => `DROP TABLE IF EXISTS ${table};`)
    .join('\n');
  return {
    ...dataset,
    seedSql: `${dataset.seedSql}\n\n${dropStmts}`,
  };
}

export async function runSqlLab(
  input: { datasetId?: string; exerciseId?: string; sql?: string; engine?: unknown },
  isLocal: boolean
): Promise<SqlExecutionResult> {
  const exId = (input.exerciseId || '').trim();
  const exercise = exId
    ? SQL_LAB_EXERCISES.find((e) => e.id === exId)
    : undefined;
  const dataset = getDatasetById(
    (input.datasetId || exercise?.datasetId || 'qlsv').trim()
  );
  const effectiveDataset =
    exercise && exercise.datasetId === dataset.id
      ? prepareExerciseDataset(dataset, exercise)
      : dataset;
  const engine = normalizeEngine(input.engine);
  assertEnginePermitted(engine, isLocal);

  return executeSqlWithEngine(engine, effectiveDataset, input.sql || '');
}

export async function submitSqlLab(
  db: DatabaseSync,
  userId: number,
  input: { exerciseId?: string; sql?: string; engine?: unknown },
  isLocal: boolean
) {
  const exercise = getExerciseById((input.exerciseId || '').trim());
  const dataset = prepareExerciseDataset(
    getDatasetById(exercise.datasetId),
    exercise
  );
  const engine = normalizeEngine(input.engine);
  assertEnginePermitted(engine, isLocal);

  const userSql = input.sql || '';

  if (exercise.requiresMssql && engine !== 'mssql') {
    const actual: SqlExecutionResult = {
      engine,
      ok: false,
      columns: [],
      rows: [],
      rowCount: 0,
      truncated: false,
      messages: [],
      executionMs: 0,
      error:
        'Bài tập T-SQL nâng cao này (Procedure / Function / Trigger / DECLARE) yêu cầu chọn engine "SQL Server thật".',
    };
    return {
      ok: true,
      exerciseId: exercise.id,
      engine,
      passed: false,
      feedback: actual.error!,
      actual,
      expected: null,
    };
  }

  const actual = await executeSqlWithEngine(
    engine,
    dataset,
    userSql,
    exercise.verifySql
  );
  const expected = await executeSqlWithEngine(
    engine,
    dataset,
    exercise.solutionSql,
    exercise.verifySql
  );

  let comparison = compareSqlResults(actual, expected, exercise.orderMatters);
  if (comparison.passed && exercise.constraintChecks && exercise.constraintChecks.length > 0) {
    for (const check of exercise.constraintChecks) {
      const probe = await executeSqlWithEngine(
        engine,
        dataset,
        userSql,
        check.sql
      );
      if (probe.ok) {
        comparison = {
          passed: false,
          feedback: check.errorMessage,
        };
        break;
      }
    }
  }
  const nowIso = new Date().toISOString();

  db.prepare(
    `INSERT INTO sql_lab_progress (
       user_id, exercise_id, passed, attempts, last_sql, last_engine, solved_at, updated_at
     ) VALUES (?, ?, ?, 1, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, exercise_id) DO UPDATE SET
       passed = CASE WHEN excluded.passed = 1 OR sql_lab_progress.passed = 1 THEN 1 ELSE 0 END,
       attempts = sql_lab_progress.attempts + 1,
       last_sql = excluded.last_sql,
       last_engine = excluded.last_engine,
       solved_at = COALESCE(sql_lab_progress.solved_at, excluded.solved_at),
       updated_at = datetime('now')`
  ).run(
    userId,
    exercise.id,
    comparison.passed ? 1 : 0,
    userSql,
    engine,
    comparison.passed ? nowIso : null
  );

  const summaryRow = db
    .prepare(
      'SELECT COUNT(*) AS solved FROM sql_lab_progress WHERE user_id = ? AND passed = 1'
    )
    .get(userId) as { solved: number };

  const progressRow = db
    .prepare(
      'SELECT passed, attempts, last_sql AS lastSql, last_engine AS lastEngine, solved_at AS solvedAt FROM sql_lab_progress WHERE user_id = ? AND exercise_id = ?'
    )
    .get(userId, exercise.id) as {
    passed: number;
    attempts: number;
    lastSql: string;
    lastEngine: string;
    solvedAt: string | null;
  };

  return {
    ok: true,
    exerciseId: exercise.id,
    engine,
    passed: comparison.passed,
    feedback: comparison.feedback,
    actual,
    expected,
    exerciseProgress: {
      passed: Boolean(progressRow.passed),
      attempts: progressRow.attempts,
      lastSql: progressRow.lastSql,
      lastEngine: progressRow.lastEngine,
      solvedAt: progressRow.solvedAt,
    },
    summary: {
      total: SQL_LAB_EXERCISES.length,
      solved: summaryRow.solved,
    },
  };
}

export function resetSqlLabProgress(
  db: DatabaseSync,
  userId: number
): { ok: true; deleted: number } {
  const res = db
    .prepare('DELETE FROM sql_lab_progress WHERE user_id = ?')
    .run(userId);
  return { ok: true, deleted: Number(res.changes ?? 0) };
}
