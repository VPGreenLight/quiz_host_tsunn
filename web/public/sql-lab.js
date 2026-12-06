(function () {
  const { escapeHtml } = window.QuizMarkdown;

  const labState = {
    container: null,
    data: null,
    callbacks: null,
    mode: 'exercise', // 'exercise' | 'sandbox'
    engine: 'sqlite-tsql', // 'sqlite-tsql' | 'mssql'
    leftTab: 'prompt', // 'prompt' | 'schema'
    selectedExerciseId: null,
    sandboxDatasetId: 'qlsv',
    activeTableByDataset: {},
    hintStepByEx: {},
    showSolutionByEx: {},
    draftsByEx: {},
    sandboxDrafts: {},
    running: false,
    probing: false,
    lastRunResult: null,
    lastSubmitResult: null,
    resultTab: 'output', // 'output' | 'expected'
  };

  function renderInlineCode(text) {
    const escaped = escapeHtml(String(text || ''));
    return escaped
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function difficultyBadge(diff) {
    if (diff === 'easy') {
      return '<span class="sql-diff sql-diff-easy">Cơ bản</span>';
    }
    if (diff === 'medium') {
      return '<span class="sql-diff sql-diff-medium">Trung bình</span>';
    }
    return '<span class="sql-diff sql-diff-hard">Nâng cao</span>';
  }

  function getExercises() {
    return (labState.data && labState.data.exercises) || [];
  }

  function getActiveExercise() {
    const list = getExercises();
    if (list.length === 0) return null;
    const found = list.find((e) => e.id === labState.selectedExerciseId);
    if (found) return found;
    labState.selectedExerciseId = list[0].id;
    return list[0];
  }

  function getActiveDatasetId() {
    if (labState.mode === 'sandbox') {
      return labState.sandboxDatasetId || 'qlsv';
    }
    const ex = getActiveExercise();
    return ex ? ex.datasetId : 'qlsv';
  }

  function getDataset(dsId) {
    const list = (labState.data && labState.data.datasets) || [];
    return list.find((d) => d.id === dsId) || list[0] || null;
  }

  function getCurrentSql() {
    if (labState.mode === 'sandbox') {
      const dsId = getActiveDatasetId();
      if (typeof labState.sandboxDrafts[dsId] === 'string') {
        return labState.sandboxDrafts[dsId];
      }
      const ds = getDataset(dsId);
      const firstTable = ds && ds.tables[0] ? ds.tables[0].name : 'SinhVien';
      return `-- Chế độ SQL Tự do (${ds ? ds.shortName : dsId})\nSELECT TOP 10 * FROM ${firstTable};`;
    }
    const ex = getActiveExercise();
    if (!ex) return '';
    if (typeof labState.draftsByEx[ex.id] === 'string') {
      return labState.draftsByEx[ex.id];
    }
    if (ex.progress && ex.progress.lastSql && ex.progress.lastSql.trim()) {
      return ex.progress.lastSql;
    }
    return ex.starterSql || '';
  }

  function setCurrentSql(val) {
    if (labState.mode === 'sandbox') {
      labState.sandboxDrafts[getActiveDatasetId()] = val;
      return;
    }
    const ex = getActiveExercise();
    if (ex) {
      labState.draftsByEx[ex.id] = val;
    }
  }

  function selectExercise(exId) {
    labState.selectedExerciseId = exId;
    const ex = getActiveExercise();
    const eng = labState.data && labState.data.engineStatus;
    if (ex && ex.requiresMssql && eng && eng.mssqlAllowedHere && eng.mssql && eng.mssql.available) {
      labState.engine = 'mssql';
    }
    labState.lastRunResult = null;
    labState.lastSubmitResult = null;
    labState.resultTab = 'output';
    render();
  }

  function renderResultTable(res) {
    if (!res) {
      return '<div class="sql-empty-state">Nhấn <strong>Chạy thử</strong> (<code>Ctrl + Enter</code>) hoặc <strong>Nộp bài</strong> để xem kết quả.</div>';
    }

    if (!res.ok) {
      return `
        <div class="sql-error-box">
          <div class="sql-error-title">Lỗi thực thi (${res.engine === 'mssql' ? 'SQL Server thật' : 'SQLite T-SQL'})</div>
          <pre class="sql-error-pre">${escapeHtml(res.error || 'Không thể chạy câu lệnh.')}</pre>
        </div>
      `;
    }

    const msgHtml =
      res.messages && res.messages.length > 0
        ? `<div class="sql-msg-list">${res.messages.map((m) => `<span>${escapeHtml(m)}</span>`).join('')}</div>`
        : '';

    if (!res.columns || res.columns.length === 0) {
      return (
        msgHtml ||
        '<div class="sql-empty-state">Câu lệnh thực thi thành công (không có bảng trả về).</div>'
      );
    }

    const headHtml = res.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
    const bodyHtml =
      res.rows.length === 0
        ? `<tr><td colspan="${res.columns.length}" class="sql-no-rows">(0 dòng thỏa điều kiện)</td></tr>`
        : res.rows
            .map((row) => {
              const cells = row
                .map((cell) => {
                  if (cell === null || cell === undefined) {
                    return '<td><span class="sql-null-pill">NULL</span></td>';
                  }
                  return `<td>${escapeHtml(String(cell))}</td>`;
                })
                .join('');
              return `<tr>${cells}</tr>`;
            })
            .join('');

    return `
      ${msgHtml}
      <div class="sql-result-meta">
        <span><strong>${res.rowCount}</strong> dòng${res.truncated ? ' (giới hạn 200 dòng)' : ''}</span>
        <span>• ${res.executionMs} ms</span>
        <span>• ${res.engine === 'mssql' ? 'SQL Server thật' : 'SQLite T-SQL'}</span>
      </div>
      <div class="sql-table-scroll">
        <table class="sql-data-table">
          <thead><tr>${headHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    `;
  }

  function renderSchemaPanel(dataset, hiddenTables) {
    if (!dataset) return '';
    const hiddenSet = new Set(Array.isArray(hiddenTables) ? hiddenTables : []);
    const visibleTables = dataset.tables.filter((t) => !hiddenSet.has(t.name));
    const storedTableName = labState.activeTableByDataset[dataset.id];
    const activeTable =
      visibleTables.find((t) => t.name === storedTableName) || visibleTables[0] || null;

    const tableTabs = visibleTables
      .map(
        (t) => `
          <button
            type="button"
            class="sql-table-tab ${activeTable && t.name === activeTable.name ? 'active' : ''}"
            data-sql-table="${escapeHtml(t.name)}"
          >${escapeHtml(t.name)}</button>
        `
      )
      .join('');

    const colBadges = activeTable
      ? activeTable.columns
          .map((col) => {
            const keyMark =
              (col.pk ? '<span class="sql-key-tag sql-key-pk">PK</span>' : '') +
              (col.fk ? '<span class="sql-key-tag sql-key-fk">FK</span>' : '');
            const fkTip = col.fk ? ` title="Tham chiếu ${escapeHtml(col.fk)}"` : '';
            return `
              <div class="sql-col-item"${fkTip}>
                <span class="sql-col-name">${keyMark}${escapeHtml(col.name)}</span>
                <span class="sql-col-type">${escapeHtml(col.type)}${col.nullable ? ' NULL' : ''}</span>
              </div>
            `;
          })
          .join('')
      : '';

    const preview = activeTable && activeTable.preview;
    const previewHtml = preview
      ? `
        <div class="sql-table-scroll sql-preview-scroll">
          <table class="sql-data-table sql-data-table-compact">
            <thead>
              <tr>${preview.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${preview.rows
                .map(
                  (r) =>
                    `<tr>${r
                      .map((cell) =>
                        cell === null || cell === undefined
                          ? '<td><span class="sql-null-pill">NULL</span></td>'
                          : `<td>${escapeHtml(String(cell))}</td>`
                      )
                      .join('')}</tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `
      : '';

    const ddlHintHtml =
      hiddenSet.size > 0
        ? `<p class="muted sql-schema-desc">Bài thực hành DDL: bảng cần tạo (${escapeHtml(Array.from(hiddenSet).join(', '))}) đang được ẩn để bạn tự viết <code>CREATE TABLE</code>.</p>`
        : '';

    return `
      <div class="sql-schema-wrap">
        <p class="muted sql-schema-desc">${escapeHtml(dataset.description)}</p>
        ${ddlHintHtml}
        ${visibleTables.length > 0 ? `<div class="sql-table-tabs">${tableTabs}</div>` : '<div class="sql-empty-state">Các bảng trong bài này đều do bạn tự tạo ở khung viết lệnh bên phải.</div>'}
        ${
          activeTable
            ? `
              <div class="sql-table-desc">
                <strong>${escapeHtml(activeTable.name)}</strong>: ${escapeHtml(activeTable.description)}
              </div>
              <div class="sql-col-list">${colBadges}</div>
              <div class="sql-preview-label">Dữ liệu mẫu:</div>
              ${previewHtml}
            `
            : ''
        }
      </div>
    `;
  }

  function renderPromptTab(activeEx) {
    if (!activeEx) {
      return '<div class="sql-empty-state">Chưa có bài tập nào.</div>';
    }
    const mssqlAllowed = labState.data.engineStatus.mssqlAllowedHere;
    const mssqlAvailable = labState.data.engineStatus.mssql.available;
    const mssqlReady = mssqlAllowed && mssqlAvailable;

    const hintCount = activeEx.hints ? activeEx.hints.length : 0;
    const shownHints = Math.min(labState.hintStepByEx[activeEx.id] || 0, hintCount);
    const hintsHtml =
      shownHints > 0
        ? `
          <div class="sql-hints-box">
            ${activeEx.hints
              .slice(0, shownHints)
              .map((h, i) => `<div class="sql-hint-item"><strong>Gợi ý ${i + 1}:</strong> ${renderInlineCode(h)}</div>`)
              .join('')}
          </div>
        `
        : '';

    const expectedColsHtml =
      activeEx.expectedColumns && activeEx.expectedColumns.length > 0
        ? `<div class="sql-expected-cols"><span>Cột kỳ vọng:</span> ${activeEx.expectedColumns
            .map((c) => `<code>${escapeHtml(c)}</code>`)
            .join(' ')}</div>`
        : '';

    const mssqlWarnHtml =
      activeEx.requiresMssql && labState.engine !== 'mssql'
        ? `<div class="sql-warn-banner">Lưu ý: Bài này dùng Procedure / Function / Trigger / T-SQL nâng cao — cần chuyển sang engine <strong>SQL Server thật</strong>${mssqlReady ? '' : ' (cài SQL Server trên localhost)'} để chạy và chấm.</div>`
        : '';

    const solvedTag =
      activeEx.progress && activeEx.progress.passed
        ? '<span class="sql-solved-badge">Đã đạt</span>'
        : '';

    return `
      <div class="sql-prompt-wrap">
        <div class="sql-prompt-meta">
          <div class="sql-prompt-badges">
            <span class="sql-ex-num">Bài ${activeEx.order}/${getExercises().length}</span>
            ${difficultyBadge(activeEx.difficulty)}
            ${solvedTag}
          </div>
          <span class="muted sql-attempts-text">Thử: ${activeEx.progress ? activeEx.progress.attempts : 0} lần</span>
        </div>
        <h3 class="sql-prompt-title">${escapeHtml(activeEx.title)}</h3>
        <div class="sql-prompt-body">${renderInlineCode(activeEx.prompt)}</div>
        ${expectedColsHtml}
        ${mssqlWarnHtml}
        ${
          hintCount > 0
            ? `<div class="sql-prompt-actions">
                <button type="button" class="btn btn-outline btn-sm" id="sqlShowHintBtn" ${shownHints >= hintCount ? 'disabled' : ''}>
                  Gợi ý (${shownHints}/${hintCount})
                </button>
              </div>`
            : ''
        }
        ${hintsHtml}
      </div>
    `;
  }

  function renderExerciseOptions(activeEx) {
    const topics = (labState.data && labState.data.topics) || [];
    const exercises = getExercises();
    return topics
      .map((t) => {
        const items = exercises.filter((ex) => ex.topicId === t.id);
        if (items.length === 0) return '';
        const optionsHtml = items
          .map((ex) => {
            const mark = ex.progress && ex.progress.passed ? '[Đạt] ' : '';
            const mssqlSuffix = ex.requiresMssql ? ' (SQL Server)' : '';
            const selected = activeEx && ex.id === activeEx.id ? 'selected' : '';
            return `<option value="${escapeHtml(ex.id)}" ${selected}>${mark}Bài ${ex.order}: ${escapeHtml(ex.title)}${mssqlSuffix}</option>`;
          })
          .join('');
        return `<optgroup label="${escapeHtml(t.label)}">${optionsHtml}</optgroup>`;
      })
      .join('');
  }

  function renderLeftCard(activeEx, activeDs) {
    if (labState.mode === 'sandbox') {
      const dsOptions = (labState.data.datasets || [])
        .map(
          (d) =>
            `<option value="${escapeHtml(d.id)}" ${d.id === labState.sandboxDatasetId ? 'selected' : ''}>${escapeHtml(d.name)}</option>`
        )
        .join('');
      return `
        <div class="card sql-left-card">
          <div class="sql-left-nav">
            <label class="sql-nav-label" for="sqlSandboxDatasetSelect">Bộ CSDL:</label>
            <select id="sqlSandboxDatasetSelect" class="form-control sql-nav-select">${dsOptions}</select>
          </div>
          <div class="sql-left-body">
            ${renderSchemaPanel(activeDs)}
          </div>
        </div>
      `;
    }

    const exercises = getExercises();
    const activeIdx = activeEx ? exercises.findIndex((e) => e.id === activeEx.id) : -1;
    const hasPrev = activeIdx > 0;
    const hasNext = activeIdx >= 0 && activeIdx < exercises.length - 1;

    return `
      <div class="card sql-left-card">
        <div class="sql-left-nav">
          <button
            type="button"
            class="btn btn-outline btn-sm sql-nav-arrow"
            id="sqlPrevExBtn"
            title="Bài trước"
            ${hasPrev ? '' : 'disabled'}
          >&lsaquo;</button>
          <select id="sqlExerciseSelect" class="form-control sql-nav-select" aria-label="Chọn bài tập">
            ${renderExerciseOptions(activeEx)}
          </select>
          <button
            type="button"
            class="btn btn-outline btn-sm sql-nav-arrow"
            id="sqlNextExBtn"
            title="Bài tiếp theo"
            ${hasNext ? '' : 'disabled'}
          >&rsaquo;</button>
        </div>

        <div class="sql-card-tabs">
          <button type="button" class="sql-card-tab ${labState.leftTab === 'prompt' ? 'active' : ''}" data-sql-lefttab="prompt">
            Đề bài
          </button>
          <button type="button" class="sql-card-tab ${labState.leftTab === 'schema' ? 'active' : ''}" data-sql-lefttab="schema">
            Bảng dữ liệu (${activeDs ? escapeHtml(activeDs.shortName) : ''})
          </button>
        </div>

        <div class="sql-left-body">
          ${labState.leftTab === 'schema' ? renderSchemaPanel(activeDs, activeEx ? activeEx.ddlTargetTables : []) : renderPromptTab(activeEx)}
        </div>
      </div>
    `;
  }

  function renderResultCard() {
    const sub = labState.mode === 'exercise' ? labState.lastSubmitResult : null;
    const gradeBannerHtml = sub
      ? `<div class="sql-grade-banner ${sub.passed ? 'sql-grade-pass' : 'sql-grade-fail'}">
          <strong>${sub.passed ? 'ĐẠT:' : 'CHƯA ĐẠT:'}</strong> ${escapeHtml(sub.feedback)}
        </div>`
      : '';

    const activeOutput =
      labState.mode === 'exercise' && labState.resultTab === 'expected' && sub
        ? sub.expected
          ? renderResultTable(sub.expected)
          : '<div class="sql-empty-state">Chưa chạy đối chiếu do bài tập cần engine SQL Server thật.</div>'
        : renderResultTable(labState.lastRunResult);

    return `
      <div class="card sql-result-card">
        ${gradeBannerHtml}
        <div class="sql-card-tabs">
          <button type="button" class="sql-card-tab ${labState.resultTab === 'output' ? 'active' : ''}" data-sql-restab="output">
            Kết quả của bạn
          </button>
          ${
            sub
              ? `<button type="button" class="sql-card-tab ${labState.resultTab === 'expected' ? 'active' : ''}" data-sql-restab="expected">
                  Kết quả kỳ vọng
                </button>`
              : ''
          }
        </div>
        <div class="sql-result-body">${activeOutput}</div>
      </div>
    `;
  }

  function render() {
    const { container, data } = labState;
    if (!container || !data) return;

    const activeEx = getActiveExercise();
    const activeDs = getDataset(getActiveDatasetId());
    const mssqlAllowed = data.engineStatus.mssqlAllowedHere;
    const mssqlAvailable = data.engineStatus.mssql.available;
    const mssqlReady = mssqlAllowed && mssqlAvailable;

    if (!mssqlReady && labState.engine === 'mssql') {
      labState.engine = 'sqlite-tsql';
    }

    const currentSql = getCurrentSql();
    const showSol = Boolean(activeEx && labState.showSolutionByEx[activeEx.id]);
    const mssqlOptionNote = !mssqlAllowed
      ? ' (chỉ localhost)'
      : !mssqlAvailable
        ? ' (chưa kết nối)'
        : '';
    const probeTitle = mssqlReady
      ? `Đã kết nối: ${data.engineStatus.mssql.server}`
      : data.engineStatus.mssql.reason || 'Kiểm tra kết nối SQL Server thật';

    container.innerHTML = `
      <div class="sql-lab-shell">
        <div class="card sql-topbar">
          <div class="sql-topbar-left">
            <button type="button" class="btn btn-outline btn-sm" id="sqlBackSubjectBtn">← Quay lại</button>
            <span class="sql-topbar-title">Thực hành SQL Server</span>
            <span class="sql-progress-pill">${data.summary.solved}/${data.summary.total}</span>
          </div>

          <div class="sql-topbar-controls">
            <div class="sql-segmented">
              <button type="button" class="sql-seg-btn ${labState.mode === 'exercise' ? 'active' : ''}" data-sql-mode="exercise">
                Bài tập
              </button>
              <button type="button" class="sql-seg-btn ${labState.mode === 'sandbox' ? 'active' : ''}" data-sql-mode="sandbox">
                Tự do
              </button>
            </div>

            <div class="sql-engine-picker">
              <select id="sqlEngineSelect" class="form-control sql-engine-select" aria-label="Chọn SQL Engine">
                <option value="sqlite-tsql" ${labState.engine === 'sqlite-tsql' ? 'selected' : ''}>SQLite T-SQL</option>
                <option value="mssql" ${labState.engine === 'mssql' ? 'selected' : ''} ${mssqlReady ? '' : 'disabled'}>
                  SQL Server thật${escapeHtml(mssqlOptionNote)}
                </option>
              </select>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                id="sqlProbeMssqlBtn"
                title="${escapeHtml(probeTitle)}"
                ${labState.probing || !mssqlAllowed ? 'disabled' : ''}
              >${labState.probing ? 'Đang kiểm tra...' : 'Kiểm tra'}</button>
            </div>

            ${
              data.summary.solved > 0
                ? `<button type="button" class="btn btn-outline btn-sm" id="sqlResetProgressBtn" title="Xóa toàn bộ tiến độ">Xóa tiến độ</button>`
                : ''
            }
          </div>
        </div>

        <div class="sql-workspace">
          <div class="sql-left-col">${renderLeftCard(activeEx, activeDs)}</div>

          <div class="sql-right-col">
            <div class="card sql-editor-card">
              <div class="sql-editor-head">
                <span class="muted sql-ds-indicator">Bộ CSDL: <strong>${activeDs ? escapeHtml(activeDs.shortName) : ''}</strong></span>
                <span class="muted sql-shortcut-hint">Ctrl+Enter: Chạy • Ctrl+Shift+Enter: Nộp</span>
              </div>

              <textarea
                id="sqlEditorTextarea"
                class="sql-editor-textarea"
                spellcheck="false"
                placeholder="Nhập câu lệnh T-SQL tại đây..."
              >${escapeHtml(currentSql)}</textarea>

              <div class="sql-editor-actions">
                <button type="button" class="btn btn-primary btn-sm" id="sqlRunBtn" ${labState.running ? 'disabled' : ''}>
                  ${labState.running ? 'Đang chạy...' : 'Chạy thử'}
                </button>
                ${
                  labState.mode === 'exercise' && activeEx
                    ? `<button type="button" class="btn btn-success btn-sm" id="sqlSubmitBtn" ${labState.running ? 'disabled' : ''}>Nộp bài</button>
                       <button type="button" class="btn btn-outline btn-sm" id="sqlToggleSolutionBtn">${showSol ? 'Ẩn đáp án' : 'Hiện đáp án'}</button>`
                    : ''
                }
                <button type="button" class="btn btn-outline btn-sm" id="sqlResetCodeBtn">Đặt lại</button>
              </div>

              ${
                labState.mode === 'exercise' && activeEx && showSol
                  ? `
                    <div class="sql-solution-box">
                      <div class="sql-solution-head">
                        <span>Đáp án chuẩn</span>
                        <button type="button" class="btn btn-outline btn-sm" id="sqlFillSolutionBtn">Chép vào Editor</button>
                      </div>
                      <pre class="sql-solution-pre">${escapeHtml(activeEx.solutionSql)}</pre>
                    </div>
                  `
                  : ''
              }
            </div>

            ${renderResultCard()}
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  async function handleRun() {
    if (labState.running) return;
    const sql = getCurrentSql();
    const datasetId = getActiveDatasetId();
    const activeEx = labState.mode === 'exercise' ? getActiveExercise() : null;
    labState.running = true;
    render();
    try {
      const res = await labState.callbacks.onRun({
        datasetId,
        exerciseId: activeEx ? activeEx.id : undefined,
        sql,
        engine: labState.engine,
      });
      labState.lastRunResult = res;
      labState.resultTab = 'output';
    } catch (err) {
      labState.lastRunResult = {
        engine: labState.engine,
        ok: false,
        columns: [],
        rows: [],
        rowCount: 0,
        truncated: false,
        messages: [],
        executionMs: 0,
        error: err.message || 'Lỗi khi gọi API chạy SQL.',
      };
      labState.resultTab = 'output';
    } finally {
      labState.running = false;
      render();
    }
  }

  async function handleSubmit() {
    const ex = getActiveExercise();
    if (!ex || labState.running) return;
    const sql = getCurrentSql();
    labState.running = true;
    render();
    try {
      const sub = await labState.callbacks.onSubmit({
        exerciseId: ex.id,
        sql,
        engine: labState.engine,
      });
      labState.lastSubmitResult = sub;
      labState.lastRunResult = sub.actual || null;
      labState.resultTab = 'output';
      if (sub.exerciseProgress) {
        ex.progress = sub.exerciseProgress;
      }
      if (sub.summary) {
        labState.data.summary = sub.summary;
      }
    } catch (err) {
      labState.callbacks.onToast('error', err.message || 'Không thể nộp bài.');
    } finally {
      labState.running = false;
      render();
    }
  }

  function bindEvents() {
    const container = labState.container;
    if (!container) return;

    const backBtn = document.getElementById('sqlBackSubjectBtn');
    if (backBtn) {
      backBtn.onclick = () => labState.callbacks.onBackToSubject();
    }

    container.querySelectorAll('[data-sql-mode]').forEach((btn) => {
      btn.onclick = () => {
        labState.mode = btn.getAttribute('data-sql-mode');
        labState.resultTab = 'output';
        render();
      };
    });

    const engineSelect = document.getElementById('sqlEngineSelect');
    if (engineSelect) {
      engineSelect.onchange = (e) => {
        labState.engine = e.target.value;
        render();
      };
    }

    const probeBtn = document.getElementById('sqlProbeMssqlBtn');
    if (probeBtn) {
      probeBtn.onclick = async () => {
        labState.probing = true;
        render();
        try {
          const res = await labState.callbacks.onProbeMssql();
          labState.data.engineStatus.mssqlAllowedHere = res.mssqlAllowedHere;
          labState.data.engineStatus.mssql = res.mssql;
          if (res.mssqlAllowedHere && res.mssql.available) {
            labState.callbacks.onToast('success', `Đã kết nối SQL Server: ${res.mssql.server}`);
          } else {
            labState.callbacks.onToast('error', res.mssql.reason || 'Chưa kết nối được SQL Server thật.');
          }
        } catch (err) {
          labState.callbacks.onToast('error', err.message);
        } finally {
          labState.probing = false;
          render();
        }
      };
    }

    const resetProgBtn = document.getElementById('sqlResetProgressBtn');
    if (resetProgBtn) {
      resetProgBtn.onclick = async () => {
        const confirmed = window.QuizDialog
          ? await window.QuizDialog.confirm({
              tone: 'danger',
              badge: 'Xóa tiến độ',
              title: 'Xóa tiến độ SQL Lab',
              message: 'Xóa toàn bộ tiến độ làm bài tập thực hành SQL Server?',
              confirmText: 'Xóa tiến độ',
              cancelText: 'Hủy',
            })
          : false;
        if (!confirmed) return;
        try {
          await labState.callbacks.onResetProgress();
          for (const ex of labState.data.exercises) {
            ex.progress = {
              passed: false,
              attempts: 0,
              lastSql: '',
              lastEngine: 'sqlite-tsql',
              solvedAt: null,
            };
          }
          labState.data.summary.solved = 0;
          labState.lastSubmitResult = null;
          render();
          labState.callbacks.onToast('success', 'Đã đặt lại tiến độ SQL Lab.');
        } catch (err) {
          labState.callbacks.onToast('error', err.message);
        }
      };
    }

    const exSelect = document.getElementById('sqlExerciseSelect');
    if (exSelect) {
      exSelect.onchange = (e) => {
        selectExercise(e.target.value);
      };
    }

    const prevBtn = document.getElementById('sqlPrevExBtn');
    if (prevBtn) {
      prevBtn.onclick = () => {
        const list = getExercises();
        const ex = getActiveExercise();
        const idx = ex ? list.findIndex((item) => item.id === ex.id) : -1;
        if (idx > 0) selectExercise(list[idx - 1].id);
      };
    }

    const nextBtn = document.getElementById('sqlNextExBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        const list = getExercises();
        const ex = getActiveExercise();
        const idx = ex ? list.findIndex((item) => item.id === ex.id) : -1;
        if (idx >= 0 && idx < list.length - 1) selectExercise(list[idx + 1].id);
      };
    }

    const sandboxDs = document.getElementById('sqlSandboxDatasetSelect');
    if (sandboxDs) {
      sandboxDs.onchange = (e) => {
        labState.sandboxDatasetId = e.target.value;
        labState.lastRunResult = null;
        render();
      };
    }

    container.querySelectorAll('[data-sql-lefttab]').forEach((btn) => {
      btn.onclick = () => {
        labState.leftTab = btn.getAttribute('data-sql-lefttab');
        render();
      };
    });

    container.querySelectorAll('[data-sql-table]').forEach((btn) => {
      btn.onclick = () => {
        labState.activeTableByDataset[getActiveDatasetId()] = btn.getAttribute('data-sql-table');
        render();
      };
    });

    const showHintBtn = document.getElementById('sqlShowHintBtn');
    if (showHintBtn) {
      showHintBtn.onclick = () => {
        const ex = getActiveExercise();
        if (!ex) return;
        labState.hintStepByEx[ex.id] = (labState.hintStepByEx[ex.id] || 0) + 1;
        render();
      };
    }

    const toggleSolBtn = document.getElementById('sqlToggleSolutionBtn');
    if (toggleSolBtn) {
      toggleSolBtn.onclick = () => {
        const ex = getActiveExercise();
        if (!ex) return;
        labState.showSolutionByEx[ex.id] = !labState.showSolutionByEx[ex.id];
        render();
      };
    }

    const fillSolBtn = document.getElementById('sqlFillSolutionBtn');
    if (fillSolBtn) {
      fillSolBtn.onclick = () => {
        const ex = getActiveExercise();
        if (!ex) return;
        labState.draftsByEx[ex.id] = ex.solutionSql;
        render();
        const ed = document.getElementById('sqlEditorTextarea');
        if (ed) ed.focus();
      };
    }

    const editor = document.getElementById('sqlEditorTextarea');
    if (editor) {
      editor.oninput = (e) => {
        setCurrentSql(e.target.value);
      };
      editor.onkeydown = (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          const val = editor.value;
          editor.value = val.slice(0, start) + '  ' + val.slice(end);
          editor.selectionStart = editor.selectionEnd = start + 2;
          setCurrentSql(editor.value);
        } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'Enter') {
          e.preventDefault();
          if (labState.mode === 'exercise') handleSubmit();
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          handleRun();
        }
      };
    }

    const runBtn = document.getElementById('sqlRunBtn');
    if (runBtn) runBtn.onclick = handleRun;

    const submitBtn = document.getElementById('sqlSubmitBtn');
    if (submitBtn) submitBtn.onclick = handleSubmit;

    const resetCodeBtn = document.getElementById('sqlResetCodeBtn');
    if (resetCodeBtn) {
      resetCodeBtn.onclick = () => {
        if (labState.mode === 'sandbox') {
          labState.sandboxDrafts[getActiveDatasetId()] = '';
        } else {
          const ex = getActiveExercise();
          if (ex) {
            labState.draftsByEx[ex.id] = ex.starterSql || '';
          }
        }
        labState.lastRunResult = null;
        labState.lastSubmitResult = null;
        labState.resultTab = 'output';
        render();
        const ed = document.getElementById('sqlEditorTextarea');
        if (ed) ed.focus();
      };
    }

    container.querySelectorAll('[data-sql-restab]').forEach((btn) => {
      btn.onclick = () => {
        labState.resultTab = btn.getAttribute('data-sql-restab');
        render();
      };
    });
  }

  window.SqlPracticeLab = {
    renderSqlLabView(container, data, callbacks) {
      const sameData =
        labState.data &&
        labState.data.subject &&
        data.subject &&
        labState.data.subject.slug === data.subject.slug;
      labState.container = container;
      labState.data = data;
      labState.callbacks = callbacks;
      if (!sameData) {
        labState.selectedExerciseId = data.exercises[0] ? data.exercises[0].id : null;
        labState.lastRunResult = null;
        labState.lastSubmitResult = null;
        labState.resultTab = 'output';
        labState.leftTab = 'prompt';
      }
      render();
    },
  };
})();
