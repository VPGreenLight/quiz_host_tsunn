(function () {
  const HOUR_HEIGHT = 42;
  const DAY_SHORT_NAMES = ['CN', 'THỨ 2', 'THỨ 3', 'THỨ 4', 'THỨ 5', 'THỨ 6', 'THỨ 7'];
  const MINI_DAY_NAMES = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const COLOR_OPTIONS = [
    { id: 'blue', label: 'Xanh dương', hex: '#2563eb' },
    { id: 'green', label: 'Xanh lá', hex: '#16a34a' },
    { id: 'amber', label: 'Hổ phách', hex: '#d97706' },
    { id: 'red', label: 'Đỏ', hex: '#dc2626' },
    { id: 'purple', label: 'Tím', hex: '#7c3aed' },
    { id: 'teal', label: 'Ngọc lam', hex: '#0d9488' },
  ];

  const uiState = {
    viewMode: 'week', // 'week' | 'month' | 'list'
    anchorDate: '',
    miniMonth: '',
    layers: {
      study: true,
      review: true,
      sessions: true,
    },
    didAutoScrollWeek: false,
    lastScrollTop: null,
    modalOpen: false,
    modalDraft: null,
    saving: false,
    payload: null,
    callbacks: null,
    container: null,
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseDateUTC(dateStr) {
    const parts = String(dateStr || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      return new Date();
    }
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
  }

  function formatDateUTC(dt) {
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(dateStr, delta) {
    const dt = parseDateUTC(dateStr);
    dt.setUTCDate(dt.getUTCDate() + delta);
    return formatDateUTC(dt);
  }

  function addMonths(ymStr, delta) {
    const parts = ymStr.split('-').map(Number);
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1 + delta, 1, 12, 0, 0));
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    return `${y}-${m}`;
  }

  function getWeekDates(anchorDate) {
    const dt = parseDateUTC(anchorDate);
    const dow = dt.getUTCDay(); // 0 = Sunday
    const sunday = addDays(anchorDate, -dow);
    const days = [];
    for (let i = 0; i < 7; i++) {
      days.push(addDays(sunday, i));
    }
    return days;
  }

  function getMonthGrid(ymStr) {
    const parts = ymStr.split('-').map(Number);
    const firstStr = `${parts[0]}-${String(parts[1]).padStart(2, '0')}-01`;
    const firstDt = parseDateUTC(firstStr);
    const startDow = firstDt.getUTCDay();
    const startDate = addDays(firstStr, -startDow);

    const nextMonthDt = new Date(Date.UTC(parts[0], parts[1], 1, 12, 0, 0));
    const lastOfMonth = addDays(formatDateUTC(nextMonthDt), -1);
    const lastDt = parseDateUTC(lastOfMonth);
    const totalDaysNeeded = startDow + lastDt.getUTCDate();
    const rowCount = totalDaysNeeded > 35 ? 6 : 5;

    const cells = [];
    for (let i = 0; i < rowCount * 7; i++) {
      const dateStr = addDays(startDate, i);
      cells.push({
        date: dateStr,
        inMonth: dateStr.slice(0, 7) === ymStr,
      });
    }
    return cells;
  }

  function formatMonthLabel(ymStr) {
    const parts = ymStr.split('-').map(Number);
    return `Tháng ${parts[1]}, ${parts[0]}`;
  }

  function formatWeekLabel(weekDates) {
    const first = parseDateUTC(weekDates[0]);
    const last = parseDateUTC(weekDates[6]);
    const y1 = first.getUTCFullYear();
    const m1 = first.getUTCMonth() + 1;
    const d1 = first.getUTCDate();
    const y2 = last.getUTCFullYear();
    const m2 = last.getUTCMonth() + 1;
    const d2 = last.getUTCDate();

    if (y1 === y2 && m1 === m2) {
      return `${d1} – ${d2} Thg ${m1}, ${y1}`;
    }
    if (y1 === y2) {
      return `${d1} Thg ${m1} – ${d2} Thg ${m2}, ${y1}`;
    }
    return `${d1}/${m1}/${y1} – ${d2}/${m2}/${y2}`;
  }

  function formatShortViDate(dateStr) {
    const parts = dateStr.split('-');
    return `${parts[2]}/${parts[1]}`;
  }

  function timeToMinutes(hhmm) {
    if (!hhmm || !/^\d{2}:\d{2}/.test(hhmm)) return 9 * 60;
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  }

  function addHourStr(hhmm) {
    const mins = Math.min(23 * 60 + 59, timeToMinutes(hhmm) + 60);
    const h = String(Math.floor(mins / 60)).padStart(2, '0');
    const m = String(mins % 60).padStart(2, '0');
    return `${h}:${m}`;
  }

  function isTaskVisible(task) {
    if (task.taskType === 'review_yesterday' || task.taskType === 'wrong_review') {
      return uiState.layers.review;
    }
    return uiState.layers.study;
  }

  function getVisibleRange() {
    if (uiState.viewMode === 'month') {
      const cells = getMonthGrid(uiState.anchorDate.slice(0, 7));
      return { from: cells[0].date, to: cells[cells.length - 1].date };
    }
    const weekDates = getWeekDates(uiState.anchorDate);
    return { from: weekDates[0], to: weekDates[6] };
  }

  function ensureRangeLoadedIfNeeded() {
    if (!uiState.payload || !uiState.callbacks || !uiState.callbacks.onChangeRange) return;
    const needed = getVisibleRange();
    const loaded = uiState.payload.range;
    if (!loaded || needed.from < loaded.from || needed.to > loaded.to) {
      const expandedFrom = addDays(needed.from, -14);
      const expandedTo = addDays(needed.to, 21);
      uiState.callbacks.onChangeRange(expandedFrom, expandedTo);
    }
  }

  function layoutTimedEvents(items) {
    const sorted = items
      .map((item) => {
        const startMin = timeToMinutes(item.startTime);
        const rawEnd = item.endTime ? timeToMinutes(item.endTime) : startMin + 45;
        const endMin = Math.max(startMin + 30, rawEnd);
        return { item, startMin, endMin };
      })
      .sort((a, b) => a.startMin - b.startMin || b.endMin - a.endMin);

    const clusters = [];
    let currentCluster = [];
    let clusterEnd = -1;

    for (const ev of sorted) {
      if (currentCluster.length === 0 || ev.startMin < clusterEnd) {
        currentCluster.push(ev);
        clusterEnd = Math.max(clusterEnd, ev.endMin);
      } else {
        clusters.push(currentCluster);
        currentCluster = [ev];
        clusterEnd = ev.endMin;
      }
    }
    if (currentCluster.length > 0) clusters.push(currentCluster);

    const positioned = [];
    for (const cluster of clusters) {
      const colEnds = [];
      for (const ev of cluster) {
        let colIdx = colEnds.findIndex((end) => end <= ev.startMin);
        if (colIdx === -1) {
          colIdx = colEnds.length;
          colEnds.push(ev.endMin);
        } else {
          colEnds[colIdx] = ev.endMin;
        }
        ev.colIdx = colIdx;
      }
      const colCount = Math.max(1, colEnds.length);
      for (const ev of cluster) {
        positioned.push({
          ...ev,
          colCount,
        });
      }
    }
    return positioned;
  }

  function getTaskTypeLabel(t) {
    if (t === 'review_yesterday') return 'Ôn lại hôm qua';
    if (t === 'wrong_review') return 'Ôn câu sai';
    if (t === 'exam') return 'Thi thử';
    if (t === 'custom') return 'Tùy chỉnh';
    return 'Làm đề / Học';
  }

  function renderCheckIconSvg(checked) {
    if (checked) {
      return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"></polyline></svg>';
    }
    return '';
  }

  function openTaskModal(opts) {
    const payload = uiState.payload;
    const today = (payload && payload.todayDate) || uiState.anchorDate;
    const existing = opts && opts.task ? opts.task : null;

    if (existing) {
      uiState.modalDraft = {
        mode: 'edit',
        id: existing.id,
        title: existing.title || '',
        description: existing.description || '',
        taskDate: existing.taskDate || today,
        startTime: existing.startTime || '09:00',
        endTime: existing.endTime || '10:00',
        allDay: Boolean(existing.allDay),
        color: existing.color || 'blue',
        taskType: existing.taskType || 'study',
        repeatRule: existing.repeatRule || 'none',
        subjectSlug: existing.subjectSlug || '',
        quizId: existing.quizId || '',
        targetQuestions: existing.targetQuestions ? String(existing.targetQuestions) : '',
        remindTomorrow: Boolean(existing.remindTomorrow),
        isCompleted: Boolean(existing.isCompleted),
      };
    } else {
      const startTime = (opts && opts.startTime) || '09:00';
      uiState.modalDraft = {
        mode: 'create',
        id: null,
        title: (opts && opts.title) || '',
        description: (opts && opts.description) || '',
        taskDate: (opts && opts.taskDate) || uiState.anchorDate || today,
        startTime,
        endTime: (opts && opts.endTime) || addHourStr(startTime),
        allDay: opts && opts.allDay !== undefined ? Boolean(opts.allDay) : false,
        color: (opts && opts.color) || 'blue',
        taskType: (opts && opts.taskType) || 'study',
        repeatRule: (opts && opts.repeatRule) || 'none',
        subjectSlug: (opts && opts.subjectSlug) || '',
        quizId: (opts && opts.quizId) || '',
        targetQuestions: '',
        remindTomorrow: true,
        isCompleted: false,
      };
    }

    uiState.modalOpen = true;
    renderCurrent();
    window.setTimeout(() => {
      const inp = document.getElementById('calModalTitleInput');
      if (inp) inp.focus();
    }, 20);
  }

  function closeTaskModal() {
    if (!uiState.modalOpen) return;
    uiState.modalOpen = false;
    uiState.modalDraft = null;
    uiState.saving = false;
    renderCurrent();
  }

  function renderMiniCalendar(payload) {
    const ym = uiState.miniMonth || uiState.anchorDate.slice(0, 7);
    const cells = getMonthGrid(ym);

    const taskDates = new Set();
    const reviewDates = new Set();
    for (const t of payload.tasks) {
      if (t.taskType === 'review_yesterday' || t.taskType === 'wrong_review') {
        reviewDates.add(t.taskDate);
      } else {
        taskDates.add(t.taskDate);
      }
    }
    const sessDates = new Set(payload.dailySessions.map((s) => s.date));

    const cellsHtml = cells
      .map((cell) => {
        const isToday = cell.date === payload.todayDate;
        const isSelected = cell.date === uiState.anchorDate;
        const hasTask = taskDates.has(cell.date);
        const hasReview = reviewDates.has(cell.date);
        const hasSess = sessDates.has(cell.date);
        const dayNum = Number(cell.date.slice(8, 10));

        const dotsHtml =
          hasTask || hasReview || hasSess
            ? `<span class="cal-mini-dots">${
                hasTask ? '<i class="dot-study"></i>' : ''
              }${hasReview ? '<i class="dot-review"></i>' : ''}${
                hasSess ? '<i class="dot-session"></i>' : ''
              }</span>`
            : '';

        return `
          <button type="button" class="cal-mini-day${cell.inMonth ? '' : ' is-out'}${
          isToday ? ' is-today' : ''
        }${isSelected ? ' is-selected' : ''}" data-mini-date="${cell.date}">
            <span>${dayNum}</span>
            ${dotsHtml}
          </button>
        `;
      })
      .join('');

    return `
      <div class="card cal-side-card cal-mini-card">
        <div class="cal-mini-head">
          <strong>${esc(formatMonthLabel(ym))}</strong>
          <div class="cal-mini-nav">
            <button type="button" class="cal-icon-btn" id="calMiniPrevBtn" aria-label="Tháng trước"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
            <button type="button" class="cal-icon-btn" id="calMiniNextBtn" aria-label="Tháng sau"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
          </div>
        </div>
        <div class="cal-mini-weekdays">
          ${MINI_DAY_NAMES.map((d) => `<span>${d}</span>`).join('')}
        </div>
        <div class="cal-mini-grid">
          ${cellsHtml}
        </div>
      </div>
    `;
  }

  function renderYesterdayCard(payload) {
    const items = payload.yesterdayReminders || [];
    const pendingCount = items.filter((i) => !i.reviewedToday).length;

    const listHtml =
      items.length === 0
        ? `<p class="muted" style="margin:0; font-size:0.82rem;">Hôm qua (${esc(
            formatShortViDate(payload.yesterdayDate)
          )}) chưa có bài làm hay task cần nhắc ôn lại.</p>`
        : items
            .map((item, idx) => {
              const statusTag = item.reviewedToday
                ? '<span class="badge badge-green">Đã ôn hôm nay</span>'
                : item.alreadyScheduledToday
                  ? '<span class="badge badge-blue">Đã lên lịch hôm nay</span>'
                  : item.wrongCount > 0
                    ? `<span class="badge badge-red">${item.wrongCount} câu sai</span>`
                    : '<span class="badge badge-amber">Cần ôn hôm nay</span>';

              const scheduleBtn =
                !item.alreadyScheduledToday && !item.reviewedToday
                  ? `<button type="button" class="btn btn-outline btn-xs" data-sched-review="${idx}">+ Hôm nay</button>`
                  : '';

              let actionBtn = '';
              if (item.wrongCount > 0 && item.subjectSlug) {
                actionBtn = `<button type="button" class="btn btn-primary btn-xs" data-start-wrong-review="${idx}">Ôn câu sai</button>`;
              } else if (item.subjectSlug) {
                actionBtn = `<button type="button" class="btn btn-outline btn-xs" data-open-review-subject="${idx}">Vào môn</button>`;
              }

              return `
                <div class="cal-reminder-item${item.reviewedToday ? ' is-done' : ''}">
                  <div class="cal-reminder-top">
                    <div class="cal-reminder-title">${esc(item.title)}</div>
                    ${statusTag}
                  </div>
                  <div class="cal-reminder-sub">${esc(item.subtitle)}</div>
                  <div class="cal-reminder-actions">
                    ${scheduleBtn}
                    ${actionBtn}
                  </div>
                </div>
              `;
            })
            .join('');

    return `
      <div class="card cal-side-card cal-yesterday-card">
        <div class="cal-side-title-row">
          <div class="cal-side-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            <span>Nhắc ôn tập hôm qua</span>
          </div>
          ${
            pendingCount > 0
              ? `<span class="badge badge-amber">${pendingCount}</span>`
              : '<span class="badge badge-green">Xong</span>'
          }
        </div>
        <div class="cal-reminder-list">
          ${listHtml}
        </div>
      </div>
    `;
  }

  function renderLayersCard(payload) {
    const weekDates = getWeekDates(uiState.anchorDate);
    const weekSet = new Set(weekDates);
    const weekTasks = payload.tasks.filter((t) => weekSet.has(t.taskDate));
    const weekDone = weekTasks.filter((t) => t.isCompleted).length;
    const pct = weekTasks.length > 0 ? Math.round((weekDone / weekTasks.length) * 100) : 0;

    return `
      <div class="card cal-side-card cal-layers-card">
        <div class="cal-side-title-row" style="margin-bottom:8px;">
          <strong style="font-size:0.86rem;">Lịch của tôi</strong>
          <span class="muted" style="font-size:0.78rem;">Tuần: ${weekDone}/${weekTasks.length}</span>
        </div>
        <div class="cal-layer-checks">
          <label class="cal-layer-row">
            <input type="checkbox" data-layer-toggle="study" ${uiState.layers.study ? 'checked' : ''} />
            <span class="cal-layer-swatch swatch-study"></span>
            <span>Task làm bài</span>
          </label>
          <label class="cal-layer-row">
            <input type="checkbox" data-layer-toggle="review" ${uiState.layers.review ? 'checked' : ''} />
            <span class="cal-layer-swatch swatch-review"></span>
            <span>Nhắc ôn tập hôm qua</span>
          </label>
          <label class="cal-layer-row">
            <input type="checkbox" data-layer-toggle="sessions" ${uiState.layers.sessions ? 'checked' : ''} />
            <span class="cal-layer-swatch swatch-session"></span>
            <span>Phiên làm bài đã thực hiện</span>
          </label>
        </div>
        <div class="cal-week-progress">
          <div class="cal-week-progress-bar"><div style="width:${pct}%;"></div></div>
          <span class="muted" style="font-size:0.76rem;">Tiến độ tuần hiện tại: ${pct}%</span>
        </div>
      </div>
    `;
  }

  function renderTaskChipHtml(task, isCompact) {
    const timePrefix = !task.allDay && task.startTime ? `<span class="cal-chip-time">${esc(task.startTime)}</span> ` : '';
    return `
      <div class="cal-chip cal-color-${esc(task.color)}${task.isCompleted ? ' is-done' : ''}${
      isCompact ? ' is-compact' : ''
    }" data-edit-task="${task.id}">
        <button type="button" class="cal-check-btn${task.isCompleted ? ' is-checked' : ''}" data-toggle-task="${
      task.id
    }" aria-label="Đánh dấu hoàn thành">${renderCheckIconSvg(task.isCompleted)}</button>
        <span class="cal-chip-text">${timePrefix}${esc(task.title)}</span>
      </div>
    `;
  }

  function renderWeekView(payload) {
    const weekDates = getWeekDates(uiState.anchorDate);
    const weekSet = new Set(weekDates);

    const visibleTasks = payload.tasks.filter((t) => weekSet.has(t.taskDate) && isTaskVisible(t));
    const visibleSessions = uiState.layers.sessions
      ? payload.dailySessions.filter((s) => weekSet.has(s.date))
      : [];

    const tasksByDateAllDay = new Map();
    const timedItemsByDate = new Map();

    for (const d of weekDates) {
      tasksByDateAllDay.set(d, []);
      timedItemsByDate.set(d, []);
    }

    for (const t of visibleTasks) {
      if (t.allDay || !t.startTime) {
        tasksByDateAllDay.get(t.taskDate).push(t);
      } else {
        timedItemsByDate.get(t.taskDate).push({
          kind: 'task',
          id: t.id,
          startTime: t.startTime,
          endTime: t.endTime,
          task: t,
        });
      }
    }

    for (const s of visibleSessions) {
      timedItemsByDate.get(s.date).push({
        kind: 'session',
        id: s.id,
        startTime: s.startTime,
        endTime: addHourStr(s.startTime),
        session: s,
      });
    }

    const headCellsHtml = weekDates
      .map((dateStr, idx) => {
        const isToday = dateStr === payload.todayDate;
        const dayNum = Number(dateStr.slice(8, 10));
        return `
          <div class="cal-day-head${isToday ? ' is-today' : ''}">
            <span class="cal-day-dow">${DAY_SHORT_NAMES[idx]}</span>
            <button type="button" class="cal-day-num-btn" data-select-day="${dateStr}" title="Chọn ngày ${formatShortViDate(dateStr)}">${dayNum}</button>
          </div>
        `;
      })
      .join('');

    const allDayCellsHtml = weekDates
      .map((dateStr) => {
        const list = tasksByDateAllDay.get(dateStr) || [];
        return `
          <div class="cal-allday-cell${dateStr === payload.todayDate ? ' is-today' : ''}" data-create-allday="${dateStr}">
            ${list.map((t) => renderTaskChipHtml(t, true)).join('')}
          </div>
        `;
      })
      .join('');

    const hoursHtml = [];
    for (let h = 0; h < 24; h++) {
      const label = `${String(h).padStart(2, '0')}:00`;
      hoursHtml.push(`<div class="cal-hour-label">${h === 0 ? '' : label}</div>`);
    }

    const nowMinutes = timeToMinutes(payload.nowLocalTime);
    const nowTopPx = (nowMinutes / 60) * HOUR_HEIGHT;

    const dayColumnsHtml = weekDates
      .map((dateStr) => {
        const isToday = dateStr === payload.todayDate;
        const slots = [];
        for (let h = 0; h < 24; h++) {
          const hhmm = `${String(h).padStart(2, '0')}:00`;
          slots.push(
            `<div class="cal-hour-slot" data-slot-date="${dateStr}" data-slot-time="${hhmm}" title="Tạo task ngày ${formatShortViDate(
              dateStr
            )} lúc ${hhmm}"></div>`
          );
        }

        const positioned = layoutTimedEvents(timedItemsByDate.get(dateStr) || []);
        const blocksHtml = positioned
          .map(({ item, startMin, endMin, colIdx, colCount }) => {
            const topPx = (startMin / 60) * HOUR_HEIGHT;
            const heightPx = Math.max(22, ((endMin - startMin) / 60) * HOUR_HEIGHT - 2);
            const widthPct = 100 / colCount;
            const leftPct = colIdx * widthPct;
            const posStyle = `top:${topPx.toFixed(1)}px; height:${heightPx.toFixed(
              1
            )}px; left:calc(${leftPct.toFixed(2)}% + 2px); width:calc(${widthPct.toFixed(2)}% - 4px);`;

            if (item.kind === 'session') {
              const sess = item.session;
              const scoreLabel = sess.score !== null ? ` • ${sess.score}đ` : '';
              return `
                <div class="cal-event-block cal-session-block" style="${posStyle}" data-open-cal-session="${esc(
                sess.id
              )}" title="Mở lại phiên: ${esc(sess.quizTitle)}">
                  <div class="cal-event-title">${esc(sess.subjectName)}: ${esc(sess.quizTitle)}</div>
                  <div class="cal-event-meta">${esc(sess.startTime)} • ${sess.answeredCount}/${
                sess.totalQuestions
              } câu${scoreLabel}</div>
                </div>
              `;
            }

            const t = item.task;
            return `
              <div class="cal-event-block cal-color-${esc(t.color)}${t.isCompleted ? ' is-done' : ''}" style="${posStyle}" data-edit-task="${
              t.id
            }">
                <div class="cal-event-head">
                  <button type="button" class="cal-check-btn cal-check-sm${
                    t.isCompleted ? ' is-checked' : ''
                  }" data-toggle-task="${t.id}" aria-label="Đánh dấu hoàn thành">${renderCheckIconSvg(
              t.isCompleted
            )}</button>
                  <span class="cal-event-title">${esc(t.title)}</span>
                </div>
                ${
                  heightPx >= 36
                    ? `<div class="cal-event-meta">${esc(t.startTime)} – ${esc(t.endTime)}${
                        t.subjectName ? ` • ${esc(t.subjectName)}` : ''
                      }</div>`
                    : ''
                }
              </div>
            `;
          })
          .join('');

        const nowLineHtml = isToday
          ? `<div class="cal-now-line" style="top:${nowTopPx.toFixed(1)}px;"><span></span></div>`
          : '';

        return `
          <div class="cal-day-col${isToday ? ' is-today' : ''}">
            ${slots.join('')}
            ${blocksHtml}
            ${nowLineHtml}
          </div>
        `;
      })
      .join('');

    return `
      <div class="cal-week-wrap">
        <div class="cal-week-scroll" id="calWeekScroll">
          <div class="cal-week-sticky-top">
            <div class="cal-week-head-row">
              <div class="cal-gutter-head">GMT+7</div>
              ${headCellsHtml}
            </div>
            <div class="cal-allday-row">
              <div class="cal-gutter-allday">Cả ngày</div>
              ${allDayCellsHtml}
            </div>
          </div>
          <div class="cal-week-body" style="height:${24 * HOUR_HEIGHT}px;">
            <div class="cal-time-gutter">${hoursHtml.join('')}</div>
            ${dayColumnsHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderMonthView(payload) {
    const ym = uiState.anchorDate.slice(0, 7);
    const cells = getMonthGrid(ym);

    const tasksByDate = new Map();
    const sessionsByDate = new Map();
    for (const t of payload.tasks) {
      if (!isTaskVisible(t)) continue;
      if (!tasksByDate.has(t.taskDate)) tasksByDate.set(t.taskDate, []);
      tasksByDate.get(t.taskDate).push(t);
    }
    if (uiState.layers.sessions) {
      for (const s of payload.dailySessions) {
        if (!sessionsByDate.has(s.date)) sessionsByDate.set(s.date, []);
        sessionsByDate.get(s.date).push(s);
      }
    }

    const headRow = DAY_SHORT_NAMES.map((d) => `<div class="cal-month-head-cell">${d}</div>`).join('');
    const bodyCells = cells
      .map((cell) => {
        const isToday = cell.date === payload.todayDate;
        const isSelected = cell.date === uiState.anchorDate;
        const list = tasksByDate.get(cell.date) || [];
        const sessList = sessionsByDate.get(cell.date) || [];
        const dayNum = Number(cell.date.slice(8, 10));
        const shown = list.slice(0, 3);
        const hiddenCount = Math.max(0, list.length - shown.length);

        return `
          <div class="cal-month-cell${cell.inMonth ? '' : ' is-out'}${
          isToday ? ' is-today' : ''
        }${isSelected ? ' is-selected' : ''}" data-month-create="${cell.date}">
            <div class="cal-month-cell-top">
              <button type="button" class="cal-month-num" data-jump-week-date="${cell.date}" title="Xem tuần chứa ngày này">${dayNum}</button>
              ${
                sessList.length > 0
                  ? `<span class="cal-month-sess-pill" title="${sessList.length} phiên đã làm">${sessList.length} bài</span>`
                  : ''
              }
            </div>
            <div class="cal-month-items">
              ${shown.map((t) => renderTaskChipHtml(t, true)).join('')}
              ${hiddenCount > 0 ? `<div class="cal-month-more">+${hiddenCount} task nữa</div>` : ''}
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="cal-month-wrap">
        <div class="cal-month-head">${headRow}</div>
        <div class="cal-month-grid">${bodyCells}</div>
      </div>
    `;
  }

  function renderChecklistSection(title, tasks, emptyMsg, badgeCls) {
    const itemsHtml =
      tasks.length === 0
        ? `<p class="muted" style="margin:0; font-size:0.84rem;">${esc(emptyMsg)}</p>`
        : tasks
            .map((t) => {
              const timeStr = t.allDay ? 'Cả ngày' : `${t.startTime || '09:00'}${t.endTime ? ` – ${t.endTime}` : ''}`;
              const subjPart = t.subjectName ? ` • ${t.subjectName}` : '';
              const targetPart = t.targetQuestions ? ` • Mục tiêu ${t.targetQuestions} câu` : '';
              return `
                <div class="cal-list-row${t.isCompleted ? ' is-done' : ''}" data-edit-task="${t.id}">
                  <button type="button" class="cal-check-btn${
                    t.isCompleted ? ' is-checked' : ''
                  }" data-toggle-task="${t.id}" aria-label="Đánh dấu hoàn thành">${renderCheckIconSvg(
                t.isCompleted
              )}</button>
                  <span class="cal-list-color cal-color-dot-${esc(t.color)}"></span>
                  <div class="cal-list-main">
                    <div class="cal-list-title">${esc(t.title)}</div>
                    <div class="cal-list-meta">${esc(formatShortViDate(t.taskDate))} • ${esc(
                timeStr
              )} • ${esc(getTaskTypeLabel(t.taskType))}${esc(subjPart)}${esc(targetPart)}</div>
                  </div>
                  ${
                    t.subjectSlug
                      ? `<button type="button" class="btn btn-outline btn-xs" data-list-open-subject="${esc(
                          t.subjectSlug
                        )}">Mở môn</button>`
                      : ''
                  }
                </div>
              `;
            })
            .join('');

    return `
      <div class="cal-list-section">
        <div class="cal-list-sec-head">
          <strong>${esc(title)}</strong>
          <span class="badge ${badgeCls || ''}">${tasks.length}</span>
        </div>
        <div class="cal-list-items">${itemsHtml}</div>
      </div>
    `;
  }

  function renderChecklistView(payload) {
    const visible = payload.tasks.filter(isTaskVisible);
    const today = payload.todayDate;

    const overdue = visible.filter((t) => !t.isCompleted && t.taskDate < today);
    const todayList = visible.filter((t) => !t.isCompleted && t.taskDate === today);
    const upcoming = visible.filter((t) => !t.isCompleted && t.taskDate > today);
    const completed = visible.filter((t) => t.isCompleted).slice().reverse();

    return `
      <div class="cal-list-wrap">
        <form class="cal-quick-add" id="calQuickAddForm">
          <input type="text" id="calQuickTitleInput" placeholder="Thêm nhanh task hôm nay (ví dụ: Làm 40 câu Lịch sử Đảng Chương 2)..." maxlength="160" />
          <select id="calQuickSubjectSelect" aria-label="Môn học liên kết">
            <option value="">Tất cả / Tự do</option>
            ${((uiState.callbacks && uiState.callbacks.subjects) || [])
              .map((s) => `<option value="${esc(s.slug)}">${esc(s.name)}</option>`)
              .join('')}
          </select>
          <button type="submit" class="btn btn-primary btn-sm">+ Thêm hôm nay</button>
        </form>
        ${renderChecklistSection('Hôm nay', todayList, 'Không có task nào còn dở cho hôm nay.', 'badge-blue')}
        ${
          overdue.length > 0
            ? renderChecklistSection('Quá hạn chưa xong', overdue, '', 'badge-red')
            : ''
        }
        ${renderChecklistSection('Sắp tới', upcoming, 'Chưa có task nào được lên lịch cho các ngày tới.', 'badge-amber')}
        ${renderChecklistSection('Đã hoàn thành', completed, 'Chưa đánh dấu hoàn thành task nào.', 'badge-green')}
      </div>
    `;
  }

  function renderModalHtml() {
    if (!uiState.modalOpen || !uiState.modalDraft) return '';
    const d = uiState.modalDraft;
    const subjects = (uiState.callbacks && uiState.callbacks.subjects) || [];
    const isEdit = d.mode === 'edit';

    const colorSwatches = COLOR_OPTIONS.map(
      (c) => `
      <button type="button" class="cal-swatch-btn${
        d.color === c.id ? ' is-active' : ''
      }" style="--swatch:${c.hex};" data-modal-color="${c.id}" title="${esc(
        c.label
      )}" aria-label="${esc(c.label)}"></button>
    `
    ).join('');

    return `
      <div class="cal-modal-backdrop" id="calModalBackdrop">
        <div class="cal-modal" role="dialog" aria-modal="true" aria-labelledby="calModalTitleInput">
          <form id="calModalForm">
            <div class="cal-modal-top">
              <button type="button" class="cal-icon-btn" id="calModalCloseBtn" aria-label="Đóng">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              <input type="text" id="calModalTitleInput" class="cal-modal-title-input" placeholder="Thêm tiêu đề task ôn tập..." value="${esc(
                d.title
              )}" maxlength="160" required />
              <button type="submit" class="btn btn-primary btn-sm cal-modal-save-btn" ${
                uiState.saving ? 'disabled' : ''
              }>${uiState.saving ? 'Đang lưu...' : 'Lưu'}</button>
            </div>

            <div class="cal-modal-body">
              <div class="cal-modal-row">
                <span class="cal-modal-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </span>
                <div class="cal-modal-fields">
                  <div class="cal-modal-datetime">
                    <input type="date" id="calModalDateInput" class="cal-modal-date-input" value="${esc(d.taskDate)}" required aria-label="Ngày thực hiện" />
                    <div class="cal-modal-time-range">
                      <input type="time" id="calModalStartInput" value="${esc(d.startTime)}" ${
                        d.allDay ? 'disabled' : ''
                      } aria-label="Giờ bắt đầu" />
                      <span class="cal-time-sep">đến</span>
                      <input type="time" id="calModalEndInput" value="${esc(d.endTime)}" ${
                        d.allDay ? 'disabled' : ''
                      } aria-label="Giờ kết thúc" />
                    </div>
                  </div>
                  <div class="cal-modal-subrow">
                    <label class="cal-inline-check">
                      <input type="checkbox" id="calModalAllDayCheck" ${d.allDay ? 'checked' : ''} />
                      <span>Cả ngày</span>
                    </label>
                    <select id="calModalRepeatSelect" class="cal-modal-repeat-select" aria-label="Tùy chọn lặp lại">
                      <option value="none" ${d.repeatRule === 'none' ? 'selected' : ''}>Không lặp lại</option>
                      <option value="next_day_review" ${
                        d.repeatRule === 'next_day_review' ? 'selected' : ''
                      }>Tự tạo lịch ôn lại ngày mai</option>
                      <option value="daily" ${d.repeatRule === 'daily' ? 'selected' : ''}>Lặp hàng ngày (7 ngày)</option>
                      <option value="weekly" ${d.repeatRule === 'weekly' ? 'selected' : ''}>Lặp hàng tuần (4 tuần)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="cal-modal-row">
                <span class="cal-modal-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                </span>
                <div class="cal-modal-fields cal-modal-two">
                  <select id="calModalTypeSelect" aria-label="Loại task">
                    <option value="study" ${d.taskType === 'study' ? 'selected' : ''}>Làm đề / Học bài</option>
                    <option value="review_yesterday" ${
                      d.taskType === 'review_yesterday' ? 'selected' : ''
                    }>Ôn tập bài hôm qua</option>
                    <option value="wrong_review" ${
                      d.taskType === 'wrong_review' ? 'selected' : ''
                    }>Ôn tập câu sai</option>
                    <option value="exam" ${d.taskType === 'exam' ? 'selected' : ''}>Thi thử tính giờ</option>
                    <option value="custom" ${d.taskType === 'custom' ? 'selected' : ''}>Việc tự do</option>
                  </select>
                  <select id="calModalSubjectSelect" aria-label="Môn học liên kết">
                    <option value="">-- Không gắn môn học --</option>
                    ${subjects
                      .map(
                        (s) =>
                          `<option value="${esc(s.slug)}" ${
                            d.subjectSlug === s.slug ? 'selected' : ''
                          }>${esc(s.name)}</option>`
                      )
                      .join('')}
                  </select>
                </div>
              </div>

              <div class="cal-modal-row">
                <span class="cal-modal-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9 12l2 2 4-4"></path></svg>
                </span>
                <div class="cal-modal-fields cal-modal-meta-row">
                  <div class="cal-modal-target-group">
                    <label class="cal-modal-field-label" for="calModalTargetInput">Mục tiêu số câu</label>
                    <input type="number" id="calModalTargetInput" min="1" max="2000" placeholder="VD: 40" value="${esc(
                      d.targetQuestions
                    )}" />
                  </div>
                  <div class="cal-modal-color-group">
                    <span class="cal-modal-field-label">Màu thẻ</span>
                    <div class="cal-swatches" role="group" aria-label="Màu thẻ">${colorSwatches}</div>
                  </div>
                </div>
              </div>

              <div class="cal-modal-row">
                <span class="cal-modal-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                </span>
                <label class="cal-inline-check cal-modal-remind-check">
                  <input type="checkbox" id="calModalRemindCheck" ${d.remindTomorrow ? 'checked' : ''} />
                  <span>Nhắc ôn tập lại vào ngày mai sau khi hoàn thành task này</span>
                </label>
              </div>

              <div class="cal-modal-row">
                <span class="cal-modal-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="17" y1="18" x2="3" y2="18"></line></svg>
                </span>
                <textarea id="calModalDescInput" rows="3" placeholder="Thêm ghi chú, chương cần ôn hoặc mục tiêu điểm...">${esc(
                  d.description
                )}</textarea>
              </div>
            </div>

            ${
              isEdit
                ? `
              <div class="cal-modal-footer">
                <div class="cal-modal-footer-left">
                  <button type="button" class="btn btn-outline btn-sm" id="calModalToggleDoneBtn">${
                    d.isCompleted ? 'Mở lại task' : 'Đánh dấu hoàn thành'
                  }</button>
                  ${
                    d.subjectSlug
                      ? `<button type="button" class="btn btn-outline btn-sm" id="calModalOpenSubjectBtn">Vào học môn này</button>`
                      : ''
                  }
                </div>
                <button type="button" class="btn btn-danger btn-sm" id="calModalDeleteBtn">Xóa task</button>
              </div>
            `
                : ''
            }
          </form>
        </div>
      </div>
    `;
  }

  function renderCurrent() {
    const container = uiState.container;
    const payload = uiState.payload;
    if (!container || !payload) return;

    const weekScrollEl = document.getElementById('calWeekScroll');
    if (weekScrollEl) {
      uiState.lastScrollTop = weekScrollEl.scrollTop;
    }

    const weekDates = getWeekDates(uiState.anchorDate);
    const periodLabel =
      uiState.viewMode === 'month'
        ? formatMonthLabel(uiState.anchorDate.slice(0, 7))
        : uiState.viewMode === 'week'
          ? formatWeekLabel(weekDates)
          : `Checklist • ${formatShortViDate(payload.todayDate)}`;

    const mainContentHtml =
      uiState.viewMode === 'month'
        ? renderMonthView(payload)
        : uiState.viewMode === 'list'
          ? renderChecklistView(payload)
          : renderWeekView(payload);

    container.innerHTML = `
      <div class="cal-page">
        <div class="card cal-toolbar">
          <div class="cal-toolbar-left">
            <button type="button" class="btn btn-primary btn-sm cal-create-btn" id="calCreateBtn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              <span>Tạo task</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="calTodayBtn">Hôm nay</button>
            <div class="cal-nav-arrows">
              <button type="button" class="cal-icon-btn" id="calPrevPeriodBtn" aria-label="Khoảng trước"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg></button>
              <button type="button" class="cal-icon-btn" id="calNextPeriodBtn" aria-label="Khoảng sau"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg></button>
            </div>
            <h2 class="cal-period-title">${esc(periodLabel)}</h2>
          </div>
          <div class="cal-toolbar-right">
            <div class="cal-summary-badges">
              <span class="badge badge-blue">Hôm nay: ${payload.summary.todayCompleted}/${payload.summary.todayTotal}</span>
              ${
                payload.summary.yesterdayReminderCount > 0
                  ? `<span class="badge badge-amber">Nhắc hôm qua: ${payload.summary.yesterdayReminderCount}</span>`
                  : ''
              }
            </div>
            <div class="cal-view-switch" role="tablist" aria-label="Chế độ xem lịch">
              <button type="button" class="cal-view-btn${
                uiState.viewMode === 'week' ? ' is-active' : ''
              }" data-cal-view="week">Tuần</button>
              <button type="button" class="cal-view-btn${
                uiState.viewMode === 'month' ? ' is-active' : ''
              }" data-cal-view="month">Tháng</button>
              <button type="button" class="cal-view-btn${
                uiState.viewMode === 'list' ? ' is-active' : ''
              }" data-cal-view="list">Checklist</button>
            </div>
          </div>
        </div>

        <div class="cal-shell">
          <aside class="cal-sidebar">
            ${renderMiniCalendar(payload)}
            ${renderYesterdayCard(payload)}
            ${renderLayersCard(payload)}
          </aside>
          <section class="card cal-main-card">
            ${mainContentHtml}
          </section>
        </div>
      </div>
      ${renderModalHtml()}
    `;

    bindEvents();

    const nextScrollEl = document.getElementById('calWeekScroll');
    if (nextScrollEl) {
      if (uiState.lastScrollTop !== null) {
        nextScrollEl.scrollTop = uiState.lastScrollTop;
      } else if (!uiState.didAutoScrollWeek) {
        const nowHr = Number((payload.nowLocalTime || '08:00').slice(0, 2));
        const targetHour = Math.max(6, Math.min(14, nowHr - 3));
        nextScrollEl.scrollTop = targetHour * HOUR_HEIGHT;
        uiState.didAutoScrollWeek = true;
      }
    }
  }

  function bindEvents() {
    const container = uiState.container;
    const payload = uiState.payload;
    const cb = uiState.callbacks || {};
    if (!container || !payload) return;

    const createBtn = document.getElementById('calCreateBtn');
    if (createBtn) {
      createBtn.onclick = () =>
        openTaskModal({ taskDate: uiState.anchorDate, startTime: '09:00', endTime: '10:00' });
    }

    const todayBtn = document.getElementById('calTodayBtn');
    if (todayBtn) {
      todayBtn.onclick = () => {
        uiState.anchorDate = payload.todayDate;
        uiState.miniMonth = payload.todayDate.slice(0, 7);
        uiState.lastScrollTop = null;
        uiState.didAutoScrollWeek = false;
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    }

    const prevBtn = document.getElementById('calPrevPeriodBtn');
    if (prevBtn) {
      prevBtn.onclick = () => {
        if (uiState.viewMode === 'month') {
          const nextYm = addMonths(uiState.anchorDate.slice(0, 7), -1);
          uiState.anchorDate = `${nextYm}-01`;
          uiState.miniMonth = nextYm;
        } else {
          uiState.anchorDate = addDays(uiState.anchorDate, -7);
          uiState.miniMonth = uiState.anchorDate.slice(0, 7);
        }
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    }

    const nextBtn = document.getElementById('calNextPeriodBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (uiState.viewMode === 'month') {
          const nextYm = addMonths(uiState.anchorDate.slice(0, 7), 1);
          uiState.anchorDate = `${nextYm}-01`;
          uiState.miniMonth = nextYm;
        } else {
          uiState.anchorDate = addDays(uiState.anchorDate, 7);
          uiState.miniMonth = uiState.anchorDate.slice(0, 7);
        }
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    }

    container.querySelectorAll('[data-cal-view]').forEach((btn) => {
      btn.onclick = () => {
        uiState.viewMode = btn.getAttribute('data-cal-view') || 'week';
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    });

    const miniPrev = document.getElementById('calMiniPrevBtn');
    if (miniPrev) {
      miniPrev.onclick = () => {
        uiState.miniMonth = addMonths(uiState.miniMonth || uiState.anchorDate.slice(0, 7), -1);
        renderCurrent();
      };
    }
    const miniNext = document.getElementById('calMiniNextBtn');
    if (miniNext) {
      miniNext.onclick = () => {
        uiState.miniMonth = addMonths(uiState.miniMonth || uiState.anchorDate.slice(0, 7), 1);
        renderCurrent();
      };
    }

    container.querySelectorAll('[data-mini-date]').forEach((btn) => {
      btn.onclick = () => {
        const picked = btn.getAttribute('data-mini-date');
        uiState.anchorDate = picked;
        uiState.miniMonth = picked.slice(0, 7);
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    });

    container.querySelectorAll('[data-select-day]').forEach((btn) => {
      btn.onclick = () => {
        const picked = btn.getAttribute('data-select-day');
        openTaskModal({ taskDate: picked, allDay: true });
      };
    });

    container.querySelectorAll('[data-jump-week-date]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        uiState.anchorDate = btn.getAttribute('data-jump-week-date');
        uiState.miniMonth = uiState.anchorDate.slice(0, 7);
        uiState.viewMode = 'week';
        renderCurrent();
        ensureRangeLoadedIfNeeded();
      };
    });

    container.querySelectorAll('[data-layer-toggle]').forEach((chk) => {
      chk.onchange = () => {
        const key = chk.getAttribute('data-layer-toggle');
        if (key in uiState.layers) {
          uiState.layers[key] = chk.checked;
          renderCurrent();
        }
      };
    });

    // Toggle task completion (prevent parent edit click)
    container.querySelectorAll('[data-toggle-task]').forEach((btn) => {
      btn.onclick = async (e) => {
        e.stopPropagation();
        const taskId = Number(btn.getAttribute('data-toggle-task'));
        if (cb.onToggleTask) {
          await cb.onToggleTask(taskId);
        }
      };
    });

    // Edit existing task
    container.querySelectorAll('[data-edit-task]').forEach((el) => {
      el.onclick = (e) => {
        if (e.target.closest('[data-toggle-task]') || e.target.closest('[data-list-open-subject]')) {
          return;
        }
        e.stopPropagation();
        const taskId = Number(el.getAttribute('data-edit-task'));
        const target = payload.tasks.find((t) => t.id === taskId);
        if (target) openTaskModal({ task: target });
      };
    });

    // Click empty hour slot in week view -> open modal pre-filled
    container.querySelectorAll('[data-slot-date]').forEach((slot) => {
      slot.onclick = () => {
        const date = slot.getAttribute('data-slot-date');
        const startTime = slot.getAttribute('data-slot-time') || '09:00';
        openTaskModal({
          taskDate: date,
          startTime,
          endTime: addHourStr(startTime),
          allDay: false,
        });
      };
    });

    // Click all-day cell -> open modal pre-filled allDay
    container.querySelectorAll('[data-create-allday]').forEach((cell) => {
      cell.onclick = (e) => {
        if (e.target.closest('[data-edit-task]')) return;
        openTaskModal({
          taskDate: cell.getAttribute('data-create-allday'),
          allDay: true,
        });
      };
    });

    // Click month cell -> open modal on that date
    container.querySelectorAll('[data-month-create]').forEach((cell) => {
      cell.onclick = (e) => {
        if (e.target.closest('[data-edit-task]') || e.target.closest('[data-jump-week-date]')) return;
        openTaskModal({
          taskDate: cell.getAttribute('data-month-create'),
          allDay: false,
          startTime: '09:00',
          endTime: '10:00',
        });
      };
    });

    // Open session from calendar history block
    container.querySelectorAll('[data-open-cal-session]').forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        const sid = el.getAttribute('data-open-cal-session');
        if (cb.onOpenSession && sid) cb.onOpenSession(sid);
      };
    });

    // Yesterday reminder actions
    container.querySelectorAll('[data-sched-review]').forEach((btn) => {
      btn.onclick = async () => {
        const idx = Number(btn.getAttribute('data-sched-review'));
        const item = payload.yesterdayReminders[idx];
        if (item && cb.onScheduleReview) {
          btn.disabled = true;
          await cb.onScheduleReview(item);
        }
      };
    });
    container.querySelectorAll('[data-start-wrong-review]').forEach((btn) => {
      btn.onclick = async () => {
        const idx = Number(btn.getAttribute('data-start-wrong-review'));
        const item = payload.yesterdayReminders[idx];
        if (item && cb.onStartWrongReview) {
          await cb.onStartWrongReview(item.subjectSlug, item.quizId);
        }
      };
    });
    container.querySelectorAll('[data-open-review-subject]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute('data-open-review-subject'));
        const item = payload.yesterdayReminders[idx];
        if (item && item.subjectSlug && cb.onOpenSubject) {
          cb.onOpenSubject(item.subjectSlug);
        }
      };
    });

    container.querySelectorAll('[data-list-open-subject]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const slug = btn.getAttribute('data-list-open-subject');
        if (slug && cb.onOpenSubject) cb.onOpenSubject(slug);
      };
    });

    // Checklist quick add
    const quickForm = document.getElementById('calQuickAddForm');
    if (quickForm) {
      quickForm.onsubmit = async (e) => {
        e.preventDefault();
        const titleEl = document.getElementById('calQuickTitleInput');
        const subjEl = document.getElementById('calQuickSubjectSelect');
        const title = titleEl ? titleEl.value.trim() : '';
        if (!title) return;
        if (cb.onCreateTask) {
          await cb.onCreateTask({
            title,
            taskDate: payload.todayDate,
            allDay: true,
            color: 'blue',
            taskType: 'study',
            subjectSlug: subjEl ? subjEl.value || null : null,
            remindTomorrow: true,
          });
        }
      };
    }

    // Modal bindings
    if (uiState.modalOpen && uiState.modalDraft) {
      const backdrop = document.getElementById('calModalBackdrop');
      const closeBtn = document.getElementById('calModalCloseBtn');
      const form = document.getElementById('calModalForm');
      const allDayChk = document.getElementById('calModalAllDayCheck');
      const startInp = document.getElementById('calModalStartInput');
      const endInp = document.getElementById('calModalEndInput');

      if (closeBtn) closeBtn.onclick = closeTaskModal;
      if (backdrop) {
        backdrop.onclick = (e) => {
          if (e.target === backdrop) closeTaskModal();
        };
      }

      if (allDayChk && startInp && endInp) {
        allDayChk.onchange = () => {
          uiState.modalDraft.allDay = allDayChk.checked;
          startInp.disabled = allDayChk.checked;
          endInp.disabled = allDayChk.checked;
        };
      }

      container.querySelectorAll('[data-modal-color]').forEach((btn) => {
        btn.onclick = () => {
          uiState.modalDraft.color = btn.getAttribute('data-modal-color') || 'blue';
          container.querySelectorAll('[data-modal-color]').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
        };
      });

      const toggleDoneBtn = document.getElementById('calModalToggleDoneBtn');
      if (toggleDoneBtn) {
        toggleDoneBtn.onclick = async () => {
          const id = uiState.modalDraft.id;
          closeTaskModal();
          if (id && cb.onToggleTask) await cb.onToggleTask(id);
        };
      }

      const openSubjBtn = document.getElementById('calModalOpenSubjectBtn');
      if (openSubjBtn) {
        openSubjBtn.onclick = () => {
          const slug = uiState.modalDraft.subjectSlug;
          closeTaskModal();
          if (slug && cb.onOpenSubject) cb.onOpenSubject(slug);
        };
      }

      const deleteBtn = document.getElementById('calModalDeleteBtn');
      if (deleteBtn) {
        deleteBtn.onclick = async () => {
          const id = uiState.modalDraft.id;
          const title = uiState.modalDraft.title;
          const confirmed = await window.QuizDialog.confirm({
            tone: 'danger',
            badge: 'Xóa task',
            title: 'Xóa công việc khỏi lịch',
            message: `Bạn có chắc muốn xóa "${title}"?`,
            confirmText: 'Xóa task',
            cancelText: 'Hủy',
          });
          if (!confirmed) return;
          closeTaskModal();
          if (id && cb.onDeleteTask) await cb.onDeleteTask(id);
        };
      }

      if (form) {
        form.onsubmit = async (e) => {
          e.preventDefault();
          if (uiState.saving) return;

          const body = {
            title: document.getElementById('calModalTitleInput').value.trim(),
            taskDate: document.getElementById('calModalDateInput').value,
            allDay: document.getElementById('calModalAllDayCheck').checked,
            startTime: document.getElementById('calModalStartInput').value || null,
            endTime: document.getElementById('calModalEndInput').value || null,
            repeatRule: document.getElementById('calModalRepeatSelect').value,
            taskType: document.getElementById('calModalTypeSelect').value,
            subjectSlug: document.getElementById('calModalSubjectSelect').value || null,
            targetQuestions: document.getElementById('calModalTargetInput').value
              ? Number(document.getElementById('calModalTargetInput').value)
              : null,
            color: uiState.modalDraft.color || 'blue',
            remindTomorrow: document.getElementById('calModalRemindCheck').checked,
            description: document.getElementById('calModalDescInput').value.trim(),
          };

          if (!body.title) {
            if (cb.onToast) cb.onToast('error', 'Vui lòng nhập tiêu đề task.');
            return;
          }

          uiState.saving = true;
          try {
            if (uiState.modalDraft.mode === 'edit' && uiState.modalDraft.id) {
              body.id = uiState.modalDraft.id;
              closeTaskModal();
              if (cb.onUpdateTask) await cb.onUpdateTask(body);
            } else {
              closeTaskModal();
              if (cb.onCreateTask) await cb.onCreateTask(body);
            }
          } catch (err) {
            uiState.saving = false;
            if (cb.onToast) cb.onToast('error', err.message || 'Không thể lưu task.');
          }
        };
      }
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && uiState.modalOpen) {
      if (window.QuizDialog && window.QuizDialog.isOpen()) return;
      e.preventDefault();
      closeTaskModal();
    }
  });

  function renderTasksView(container, payload, callbacks) {
    uiState.container = container;
    uiState.payload = payload;
    uiState.callbacks = callbacks || {};

    if (!uiState.anchorDate && payload && payload.todayDate) {
      uiState.anchorDate = payload.todayDate;
    }
    if (!uiState.miniMonth && uiState.anchorDate) {
      uiState.miniMonth = uiState.anchorDate.slice(0, 7);
    }

    renderCurrent();
  }

  window.QuizTasks = {
    renderTasksView,
  };
})();
