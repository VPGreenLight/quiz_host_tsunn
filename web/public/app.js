(function () {
  const { escapeHtml, renderMarkdown } = window.QuizMarkdown;
  const root = document.getElementById('appRoot');
  const TIMELINE_SUBJECT_SLUG = 'lich-su-dang';
  const SQL_LAB_SUBJECT_SLUG = 'co-so-du-lieu';
  const AUDIO_REVIEW_SUBJECT_SLUG = 'he-dieu-hanh';
  const PAGE_SIZE_STORAGE_KEY = 'qh_quiz_page_size';
  const PAGE_SIZE_PRESETS = [5, 10, 20, 30, 50, 100];

  const state = {
    view: 'home', // 'home' | 'subject' | 'timeline' | 'sql-lab' | 'audio-review' | 'session' | 'checkins' | 'tasks' | 'media' | 'admin'
    subjects: [],
    history: [],
    checkins: null,
    tasksData: null,
    tasksBadge: null,
    tasksRange: null,
    mediaConfig: null,
    mediaJobs: [],
    mediaActiveCount: 0,
    checkinFilter: {
      firstOnly: false,
      status: 'all',
    },
    currentSubjectData: null,
    timelineData: null,
    timelineSubjectSlug: null,
    timelineInitialTab: 'timeline',
    sqlLabData: null,
    sqlLabSubjectSlug: null,
    audioReviewData: null,
    audioReviewSubjectSlug: null,
    currentSession: null,
    sessionFilter: {
      search: '',
      onlyWrong: false,
      onlyUnanswered: false,
      chapterId: 'all',
      page: 1,
      pageSize: getSavedPageSize(),
      customPageSizeOpen: false,
      focusedIndex: 1,
    },
    pendingMulti: {}, // { questionId: Set<optionId> }
    revealedQuestions: new Set(),
    mobilePaletteOpen: false,
    timerInterval: null,
    admin: {
      authenticated: false,
      username: '',
      tab: 'upload', // 'upload' | 'sync' | 'edit'
      preview: null,
      editQuizId: null,
      editQuestions: [],
      editingQuestion: null,
      syncReport: null,
    },
  };

  async function api(url, opts = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(opts.headers || {}),
      },
      ...opts,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Lỗi HTTP ${res.status}`);
    }
    return data;
  }

  function showToast(type, message) {
    if (!message) return;
    if (window.QuizToast && typeof window.QuizToast.show === 'function') {
      window.QuizToast.show(type, message);
    }
  }

  function closeImageLightbox() {
    const existing = document.getElementById('imgLightbox');
    if (existing) existing.remove();
  }

  function openImageLightbox(src, alt) {
    if (!src) return;
    closeImageLightbox();
    const overlay = document.createElement('div');
    overlay.id = 'imgLightbox';
    overlay.className = 'img-lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="img-lightbox-inner">
        <button type="button" class="img-lightbox-close" aria-label="Đóng ảnh">×</button>
        <img class="img-lightbox-img" src="${escapeHtml(src)}" alt="${escapeHtml(alt || 'Sơ đồ phóng to')}" />
      </div>
    `;
    overlay.onclick = (e) => {
      if (e.target === overlay || e.target.closest('.img-lightbox-close')) {
        closeImageLightbox();
      }
    };
    document.body.appendChild(overlay);
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    if (window.QuizMedia && typeof window.QuizMedia.destroy === 'function') {
      window.QuizMedia.destroy();
    }
    if (window.QuizAudioReview && typeof window.QuizAudioReview.destroy === 'function') {
      window.QuizAudioReview.destroy();
    }
  }

  function formatDuration(ms) {
    if (ms <= 0) return '00:00';
    const totalSec = Math.floor(ms / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function isPracticeMode(mode) {
    return (
      mode === 'practice' ||
      mode === 'practice_reveal' ||
      mode === 'wrong_review'
    );
  }

  function formatModeLabel(mode) {
    if (mode === 'practice') return 'Ôn tập';
    if (mode === 'practice_reveal') return 'Ôn tập (Xem đáp án)';
    if (mode === 'exam') return 'Thi thử';
    if (mode === 'random') return 'Đề ngẫu nhiên';
    if (mode === 'wrong_review') return 'Ôn tập câu sai';
    return mode;
  }

  function getCurrentTheme() {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    try {
      localStorage.setItem('qh_theme', normalized);
    } catch {
      // Ignore storage error
    }
    const themeBtn = document.getElementById('navThemeBtn');
    if (themeBtn) {
      const hasSwitch =
        typeof themeBtn.querySelector === 'function' &&
        themeBtn.querySelector('.nav-switch');
      if (hasSwitch) {
        themeBtn.classList.toggle('is-on', normalized === 'dark');
        themeBtn.setAttribute('aria-checked', normalized === 'dark' ? 'true' : 'false');
      } else {
        themeBtn.textContent = normalized === 'dark' ? 'Nền sáng' : 'Nền tối';
      }
      themeBtn.title =
        normalized === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối';
      themeBtn.setAttribute('aria-label', themeBtn.title);
    }
  }

  function toggleTheme() {
    applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
  }

  function getSavedPageSize() {
    try {
      const raw = localStorage.getItem(PAGE_SIZE_STORAGE_KEY);
      if (raw === 'all') return 0;
      const parsed = Number.parseInt(raw || '', 10);
      if (Number.isInteger(parsed) && parsed >= 1) {
        return Math.min(500, parsed);
      }
    } catch {
      // Ignore storage error
    }
    return 50;
  }

  function savePageSize(size) {
    try {
      localStorage.setItem(
        PAGE_SIZE_STORAGE_KEY,
        size === 0 ? 'all' : String(size)
      );
    } catch {
      // Ignore storage error
    }
  }

  function getEffectivePageSize(totalCount) {
    return state.sessionFilter.pageSize === 0
      ? Math.max(1, totalCount)
      : Math.max(1, state.sessionFilter.pageSize);
  }

  function buildPaginationWindow(currentPage, totalPages) {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, idx) => idx + 1);
    }
    const pages = new Set([1, totalPages]);
    for (
      let p = Math.max(1, currentPage - 1);
      p <= Math.min(totalPages, currentPage + 1);
      p += 1
    ) {
      pages.add(p);
    }
    const sorted = Array.from(pages).sort((a, b) => a - b);
    const out = [];
    for (let i = 0; i < sorted.length; i += 1) {
      const cur = sorted[i];
      if (i > 0) {
        const prev = sorted[i - 1];
        if (cur - prev === 2) {
          out.push(prev + 1);
        } else if (cur - prev > 2) {
          out.push('...');
        }
      }
      out.push(cur);
    }
    return out;
  }

  function syncFocusedQuestionPage(s) {
    const filtered = getFilteredSessionQuestions(s);
    const pos = filtered.findIndex(
      (q) => q.index === state.sessionFilter.focusedIndex
    );
    if (pos !== -1) {
      const effSize = getEffectivePageSize(filtered.length);
      state.sessionFilter.page = Math.floor(pos / effSize) + 1;
    }
  }

  function getSessionStickyOffset() {
    const topbar = document.querySelector('.topbar');
    const sessionBar = document.querySelector('.sticky-session-bar');
    const topbarHeight = topbar ? topbar.getBoundingClientRect().height : 0;
    let stickyBottom = topbarHeight;
    if (sessionBar) {
      const cssTop =
        Number.parseFloat(window.getComputedStyle(sessionBar).top) || 0;
      stickyBottom = Math.max(
        stickyBottom,
        cssTop + sessionBar.getBoundingClientRect().height
      );
    }
    return Math.ceil(stickyBottom + 12);
  }

  function formatCheckinDate(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return '';
    const [y, m, d] = isoDate.split('-');
    if (!y || !m || !d) return isoDate;
    return `${d}/${m}/${y}`;
  }

  function formatShortDate(isoDate) {
    if (!isoDate || typeof isoDate !== 'string') return '';
    const [y, m, d] = isoDate.split('-');
    if (!y || !m || !d) return isoDate;
    return `${d}/${m}`;
  }

  function getCheckinBadgeClass(status) {
    if (status === 'before') return 'badge-green';
    if (status === 'on_time') return 'badge-blue';
    return 'badge-amber';
  }

  function getCheckinShortLabel(status) {
    if (status === 'before') return 'Trước 8h';
    if (status === 'on_time') return 'Đúng 8h';
    return 'Sau 8h';
  }

  function buildCheckinsQuery() {
    const params = new URLSearchParams();
    params.set('limit', '30');
    if (state.checkinFilter.firstOnly) {
      params.set('firstOnly', 'true');
    }
    if (state.checkinFilter.status && state.checkinFilter.status !== 'all') {
      params.set('status', state.checkinFilter.status);
    }
    return `/api/checkins?${params.toString()}`;
  }

  async function loadCheckins() {
    state.checkins = await api(buildCheckinsQuery());
  }

  async function refreshCheckinBadge() {
    try {
      const data = await api('/api/checkins?limit=1');
      if (state.view === 'checkins') {
        await loadCheckins();
      } else {
        state.checkins = data;
      }
      updateNavbarFlame();
    } catch {
      // Ignore badge refresh error on secondary routes
    }
  }

  function updateNavbarTasks() {
    const taskBtn = document.getElementById('navTaskBtn');
    const badgeEl = document.getElementById('navTaskBadge');
    if (!taskBtn) return;
    taskBtn.classList.toggle('nav-active', state.view === 'tasks');
    const summary =
      (state.tasksData && state.tasksData.summary) || state.tasksBadge || null;
    const count = summary ? Number(summary.badgeCount || 0) : 0;
    taskBtn.title =
      count > 0
        ? `Lịch học & Task ôn tập (${count} thông báo cần chú ý)`
        : 'Lịch học & Task ôn tập hàng ngày';
    taskBtn.setAttribute(
      'aria-label',
      count > 0 ? `Task và Lịch ôn tập (${count} thông báo)` : 'Task và Lịch ôn tập'
    );
    if (!badgeEl) return;
    badgeEl.hidden = !(count > 0);
    badgeEl.textContent = '';
  }

  function updateNavbarMedia() {
    const mediaBtn = document.getElementById('navMediaBtn');
    const dotEl = document.getElementById('navMediaDot');
    if (!mediaBtn) return;
    mediaBtn.classList.toggle('nav-active', state.view === 'media');
    if (dotEl) {
      dotEl.hidden = !(state.mediaActiveCount > 0);
    }
  }

  async function refreshTaskBadge() {
    try {
      const summary = await api('/api/tasks/badge');
      state.tasksBadge = summary;
      if (state.tasksData) {
        state.tasksData.summary = summary;
      }
      updateNavbarTasks();
    } catch {
      // Ignore badge refresh error on secondary routes
    }
  }

  function updateNavbarFlame() {
    const flameBtn = document.getElementById('navCheckinBtn');
    const countEl = document.getElementById('navStreakCount');
    const homeBtn = document.getElementById('navHomeBtn');
    const adminBtn = document.getElementById('navAdminBtn');
    const settingsBtn = document.getElementById('navSettingsBtn');

    if (homeBtn) homeBtn.classList.toggle('nav-active', state.view === 'home');
    if (adminBtn) adminBtn.classList.toggle('nav-active', state.view === 'admin');
    if (settingsBtn) settingsBtn.classList.toggle('nav-has-active', state.view === 'admin');
    updateNavbarTasks();
    updateNavbarMedia();

    if (!flameBtn || !countEl) return;
    flameBtn.classList.toggle('nav-active', state.view === 'checkins');
    flameBtn.classList.remove('lit', 'late', 'pending');

    const ck = state.checkins;
    if (!ck) {
      countEl.textContent = '0';
      flameBtn.classList.add('pending');
      flameBtn.title = 'Check-in học sớm 8h sáng';
      return;
    }

    countEl.textContent = String(ck.streak.current);
    const todayCk = ck.todayCheckin;
    if (todayCk) {
      const timeShort = todayCk.localTime.slice(0, 5);
      if (todayCk.status === 'before' || todayCk.status === 'on_time') {
        flameBtn.classList.add('lit');
        flameBtn.title = `Đã check-in hôm nay lúc ${timeShort} (${todayCk.statusLabel}) • Chuỗi ${ck.streak.current} ngày`;
      } else {
        flameBtn.classList.add('late');
        flameBtn.title = `Đã check-in hôm nay lúc ${timeShort} (${todayCk.statusLabel})`;
      }
    } else {
      flameBtn.classList.add('pending');
      flameBtn.title =
        ck.streak.current > 0
          ? `Hôm nay chưa check-in • Chuỗi hiện tại: ${ck.streak.current} ngày — Bấm để điểm danh`
          : 'Hôm nay chưa check-in 8h sáng — Bấm để điểm danh ngay!';
    }
  }

  async function openCheckins() {
    clearTimer();
    state.mobilePaletteOpen = false;
    state.view = 'checkins';
    await loadCheckins();
    window.history.replaceState(null, '', '/checkins');
    render();
    refreshTaskBadge();
  }

  async function fetchTasksOverview(rangeOpts) {
    const range = rangeOpts || state.tasksRange;
    const params = new URLSearchParams();
    if (range && range.from) params.set('from', range.from);
    if (range && range.to) params.set('to', range.to);
    const qs = params.toString();
    const overview = await api(qs ? `/api/tasks?${qs}` : '/api/tasks');
    state.tasksData = overview;
    state.tasksBadge = overview.summary || null;
    if (overview.range) {
      state.tasksRange = overview.range;
    }
    return overview;
  }

  async function openTasks(rangeOpts) {
    clearTimer();
    state.mobilePaletteOpen = false;
    state.view = 'tasks';
    const tasksPromise = fetchTasksOverview(rangeOpts);
    const subjectsPromise =
      state.subjects && state.subjects.length > 0
        ? Promise.resolve(null)
        : api('/api/subjects');
    const [, subjRes] = await Promise.all([tasksPromise, subjectsPromise]);
    if (subjRes && Array.isArray(subjRes.subjects)) {
      state.subjects = subjRes.subjects;
    }
    window.history.replaceState(null, '', '/tasks');
    render();
  }

  async function openMedia() {
    clearTimer();
    state.mobilePaletteOpen = false;
    state.view = 'media';
    const [cfgRes, jobsRes] = await Promise.all([
      api('/api/media/config'),
      api('/api/media/jobs'),
    ]);
    state.mediaConfig = cfgRes || null;
    state.mediaJobs = (jobsRes && jobsRes.jobs) || [];
    state.mediaActiveCount = (jobsRes && jobsRes.activeCount) || 0;
    window.history.replaceState(null, '', '/media');
    render();
    refreshTaskBadge();
  }

  function renderMedia() {
    if (!window.QuizMedia || typeof window.QuizMedia.renderMediaView !== 'function') {
      root.innerHTML = '<div class="card">Không tải được giao diện xử lý Media.</div>';
      return;
    }
    window.QuizMedia.renderMediaView(
      root,
      {
        config: state.mediaConfig,
        jobs: state.mediaJobs,
      },
      {
        onActiveCountChange: (count) => {
          state.mediaActiveCount = count;
          updateNavbarMedia();
        },
        onToast: showToast,
        onPreviewImage: (src, alt) => openImageLightbox(src, alt),
      }
    );
  }

  async function loadHome() {
    clearTimer();
    state.mobilePaletteOpen = false;
    state.view = 'home';
    const [subjRes, histRes, checkinRes] = await Promise.all([
      api('/api/subjects'),
      api('/api/history'),
      api(buildCheckinsQuery()),
    ]);
    state.subjects = subjRes.subjects || [];
    state.history = histRes.sessions || [];
    state.checkins = checkinRes || null;
    window.history.replaceState(null, '', '/');
    render();
    refreshTaskBadge();
  }

  async function loadSubject(slug) {
    clearTimer();
    state.mobilePaletteOpen = false;
    state.view = 'subject';
    state.currentSubjectData = await api(`/api/subjects/${encodeURIComponent(slug)}/quizzes`);
    window.history.replaceState(null, '', `/subjects/${encodeURIComponent(slug)}`);
    render();
  }

  async function openTimeline(slug, initialTab) {
    clearTimer();
    state.mobilePaletteOpen = false;
    if (slug !== TIMELINE_SUBJECT_SLUG) {
      await loadSubject(slug);
      return;
    }
    state.timelineInitialTab = initialTab || 'timeline';
    if (!state.timelineData || state.timelineSubjectSlug !== slug) {
      state.timelineData = await api(`/api/subjects/${encodeURIComponent(slug)}/timeline`);
      state.timelineSubjectSlug = slug;
    }
    state.view = 'timeline';
    window.history.replaceState(null, '', `/subjects/${encodeURIComponent(slug)}/timeline`);
    render();
  }

  async function openSqlLab(slug) {
    clearTimer();
    state.mobilePaletteOpen = false;
    if (slug !== SQL_LAB_SUBJECT_SLUG) {
      await loadSubject(slug);
      return;
    }
    if (!state.sqlLabData || state.sqlLabSubjectSlug !== slug) {
      state.sqlLabData = await api(`/api/subjects/${encodeURIComponent(slug)}/sql-lab`);
      state.sqlLabSubjectSlug = slug;
    }
    state.view = 'sql-lab';
    window.history.replaceState(null, '', `/subjects/${encodeURIComponent(slug)}/sql-lab`);
    render();
  }

  async function openAudioReview(slug) {
    clearTimer();
    state.mobilePaletteOpen = false;
    if (slug !== AUDIO_REVIEW_SUBJECT_SLUG) {
      await loadSubject(slug);
      return;
    }
    state.audioReviewData = await api(
      `/api/subjects/${encodeURIComponent(slug)}/audio-review`
    );
    state.audioReviewSubjectSlug = slug;
    state.view = 'audio-review';
    window.history.replaceState(
      null,
      '',
      `/subjects/${encodeURIComponent(slug)}/audio-review`
    );
    render();
  }

  function applyOpenedSession(session, opts = {}) {
    const preserveFilter = Boolean(opts && opts.preserveFilter);
    state.currentSession = session;
    state.pendingMulti = {};
    state.revealedQuestions = new Set();
    state.mobilePaletteOpen = false;
    if (!preserveFilter) {
      state.sessionFilter = {
        search: '',
        onlyWrong: false,
        onlyUnanswered: false,
        chapterId: 'all',
        page: 1,
        pageSize: getSavedPageSize(),
        customPageSizeOpen: false,
        focusedIndex: 1,
      };
    }
    state.view = 'session';
    window.history.replaceState(null, '', '/session');
  }

  async function startSession(payload) {
    const session = await api('/api/sessions', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    applyOpenedSession(session);
    if (session.checkin) {
      const ck = session.checkin;
      const toastType = ck.status === 'after' ? 'warning' : 'success';
      const firstNote = ck.isFirstOfDay ? ' (lượt đầu trong ngày)' : '';
      const msg = `Đã check-in lúc ${ck.localTime.slice(0, 5)}${firstNote}: ${ck.statusLabel} (${ck.deltaLabel}).`;
      showToast(toastType, msg);
    }
    startSessionTimer();
    render();
    refreshCheckinBadge();
  }

  async function loadCurrentSession(opts = {}) {
    clearTimer();
    const session = await api('/api/session/current');
    applyOpenedSession(session, opts);
    startSessionTimer();
    render();
    refreshCheckinBadge();
  }

  async function loadSession(sessionId) {
    clearTimer();
    const session = await api('/api/session/open', {
      method: 'POST',
      body: JSON.stringify({ sessionId }),
    });
    applyOpenedSession(session);
    startSessionTimer();
    render();
    refreshCheckinBadge();
  }

  function startSessionTimer() {
    clearTimer();
    const s = state.currentSession;
    if (!s || !s.expiresAt || s.submittedAt) return;
    const serverOffset = Date.parse(s.serverTime) - Date.now();

    state.timerInterval = setInterval(async () => {
      const el = document.getElementById('sessionTimerBox');
      if (!el || !state.currentSession || state.currentSession.submittedAt) {
        clearTimer();
        return;
      }
      const remaining = Date.parse(state.currentSession.expiresAt) - (Date.now() + serverOffset);
      el.textContent = `Còn lại: ${formatDuration(remaining)}`;
      el.classList.toggle('urgent', remaining <= 120000);
      if (remaining <= 0) {
        clearTimer();
        try {
          state.currentSession = await api('/api/session/submit', {
            method: 'POST',
          });
          if (window.QuizDialog) window.QuizDialog.closeActive();
          render();
        } catch {
          await loadCurrentSession({ preserveFilter: true });
        }
      }
    }, 1000);
  }

  async function openAdmin() {
    clearTimer();
    state.view = 'admin';
    const [me, subjRes] = await Promise.all([
      api('/api/admin/me'),
      api('/api/subjects'),
    ]);
    state.admin.authenticated = me.authenticated;
    state.admin.username = me.username || '';
    state.subjects = subjRes.subjects || [];
    window.history.replaceState(null, '', '/admin');
    render();
  }

  function renderHome() {
    const cardsHtml = state.subjects
      .map((s) => {
        const hasQuiz = s.questionCount > 0;
        return `
          <div class="card subject-card">
            <div>
              <h3 class="subject-title">${escapeHtml(s.name)}</h3>
              <div class="badges" style="margin-bottom:8px;">
                <span class="badge badge-blue">${s.quizCount} bộ đề</span>
                <span class="badge">${s.questionCount} câu hỏi</span>
                ${s.slug === AUDIO_REVIEW_SUBJECT_SLUG ? '<span class="badge badge-purple">50 bài nghe tự luận</span>' : ''}
                ${s.attemptedQuestionCount > 0 ? `<span class="badge badge-green">Đã ôn: ${s.attemptedQuestionCount}</span>` : ''}
                ${s.wrongQuestionCount > 0 ? `<span class="badge badge-red">Đang sai: ${s.wrongQuestionCount}</span>` : ''}
              </div>
              <p class="muted" style="margin:0;">
                ${
                  hasQuiz
                    ? 'Sẵn sàng ôn tập, thi thử và tạo đề ngẫu nhiên.'
                    : s.slug === AUDIO_REVIEW_SUBJECT_SLUG
                      ? 'Sẵn sàng nghe ôn 50 bài tự luận Hệ điều hành (Audio Review).'
                      : 'Chưa có bộ đề. Bạn có thể thêm file .md vào quiz_doc hoặc upload ở trang Quản trị.'
                }
              </p>
            </div>
            <div class="form-row">
              <button class="btn btn-primary btn-sm" data-open-subject="${escapeHtml(s.slug)}">
                ${hasQuiz ? 'Vào học / Làm đề' : 'Xem môn học'}
              </button>
              ${
                s.slug === TIMELINE_SUBJECT_SLUG
                  ? `<button class="btn btn-timeline btn-sm" data-open-timeline="${escapeHtml(s.slug)}">Timeline &amp; Đại hội</button>`
                  : ''
              }
              ${
                s.slug === SQL_LAB_SUBJECT_SLUG
                  ? `<button class="btn btn-sqllab btn-sm" data-open-sqllab="${escapeHtml(s.slug)}">Thực hành SQL</button>`
                  : ''
              }
              ${
                s.slug === AUDIO_REVIEW_SUBJECT_SLUG
                  ? `<button class="btn btn-audiorev btn-sm" data-open-audiorev="${escapeHtml(s.slug)}">Nghe ôn Tự luận</button>`
                  : ''
              }
              ${
                s.wrongQuestionCount > 0
                  ? `<button class="btn btn-outline btn-sm" data-review-subject-wrong="${escapeHtml(s.slug)}">Ôn ${s.wrongQuestionCount} câu sai</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    const historyHtml =
      state.history.length === 0
        ? '<p class="muted">Bạn chưa có phiên làm bài nào.</p>'
        : `
          <div class="table-wrap">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Môn / Bộ đề</th>
                  <th class="col-nowrap">Chế độ</th>
                  <th class="col-nowrap">Bắt đầu</th>
                  <th class="col-nowrap">Tiến độ</th>
                  <th class="col-nowrap">Điểm</th>
                  <th class="col-nowrap">Trạng thái</th>
                  <th class="col-actions">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${state.history
                  .map(
                    (h) => `
                    <tr>
                      <td>
                        <strong>${escapeHtml(h.subjectName)}</strong><br />
                        <span class="muted">${escapeHtml(h.quizTitle)}</span>
                      </td>
                      <td class="col-nowrap"><span class="badge badge-blue">${formatModeLabel(h.mode)}</span></td>
                      <td class="col-nowrap">
                        ${
                          h.checkin
                            ? `
                              <div class="checkin-time">
                                <strong>${escapeHtml(h.checkin.localTime.slice(0, 5))}</strong>
                                <span class="muted">· ${escapeHtml(formatShortDate(h.checkin.checkinDate))}</span>
                              </div>
                              <span class="badge ${getCheckinBadgeClass(h.checkin.status)}" style="margin-top:4px;">
                                ${escapeHtml(getCheckinShortLabel(h.checkin.status))}
                              </span>
                            `
                            : '—'
                        }
                      </td>
                      <td class="col-nowrap">${h.answeredCount}/${h.totalQuestions} câu</td>
                      <td class="col-nowrap">${h.score !== null ? `<strong>${h.score} / 10</strong>` : '—'}</td>
                      <td class="col-nowrap">${h.submittedAt ? '<span class="badge badge-green">Hoàn thành</span>' : '<span class="badge badge-amber">Đang làm</span>'}</td>
                      <td class="col-actions">
                        <div class="history-actions">
                          ${
                            h.submittedAt
                              ? `<button class="btn btn-outline btn-sm" data-open-session="${escapeHtml(h.id)}">Xem chi tiết</button>`
                              : `
                                <button class="btn btn-success btn-sm" data-finish-session="${escapeHtml(h.id)}">Hoàn thành</button>
                                <button class="btn btn-outline btn-sm" data-open-session="${escapeHtml(h.id)}">Tiếp tục</button>
                              `
                          }
                          <button class="btn btn-danger btn-sm" data-delete-session="${escapeHtml(h.id)}">Xóa</button>
                        </div>
                      </td>
                    </tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `;

    root.innerHTML = `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Danh sách môn học</h2>
          <p class="muted" style="margin:4px 0 0;">Toàn bộ đề, đảo đáp án, tính giờ và chấm điểm được xử lý an toàn trên Server Node.js.</p>
        </div>
      </div>
      <div class="grid-subjects">${cardsHtml}</div>

      <div class="section-header">
        <h2>Lịch sử làm bài gần đây</h2>
        ${
          state.history.length > 0
            ? `
            <div class="form-row" style="gap:8px;">
              <button class="btn btn-outline btn-sm" id="clearHistoryBtn">Xóa tất cả lịch sử</button>
              <button class="btn btn-danger btn-sm" id="clearAllProgressBtn">Đặt lại toàn bộ tiến độ</button>
            </div>
          `
            : ''
        }
      </div>
      <div class="card">${historyHtml}</div>
    `;

    root.querySelectorAll('[data-open-subject]').forEach((btn) => {
      btn.onclick = () => loadSubject(btn.getAttribute('data-open-subject'));
    });
    root.querySelectorAll('[data-open-timeline]').forEach((btn) => {
      btn.onclick = () => {
        openTimeline(btn.getAttribute('data-open-timeline')).catch((err) =>
          showToast('error', err.message)
        );
      };
    });
    root.querySelectorAll('[data-open-sqllab]').forEach((btn) => {
      btn.onclick = () => {
        openSqlLab(btn.getAttribute('data-open-sqllab')).catch((err) =>
          showToast('error', err.message)
        );
      };
    });
    root.querySelectorAll('[data-open-audiorev]').forEach((btn) => {
      btn.onclick = () => {
        openAudioReview(btn.getAttribute('data-open-audiorev')).catch((err) =>
          showToast('error', err.message)
        );
      };
    });
    root.querySelectorAll('[data-review-subject-wrong]').forEach((btn) => {
      btn.onclick = () =>
        startSession({
          subjectSlug: btn.getAttribute('data-review-subject-wrong'),
          mode: 'wrong_review',
          shuffleQuestions: true,
          shuffleOptions: true,
        });
    });
    root.querySelectorAll('[data-open-session]').forEach((btn) => {
      btn.onclick = () => loadSession(btn.getAttribute('data-open-session'));
    });
    root.querySelectorAll('[data-finish-session]').forEach((btn) => {
      btn.onclick = async () => {
        const sid = btn.getAttribute('data-finish-session');
        const target = state.history.find((x) => x.id === sid);
        if (target && target.answeredCount < target.totalQuestions) {
          const confirmed = await window.QuizDialog.confirm({
            tone: 'success',
            badge: 'Hoàn thành',
            title: 'Xác nhận hoàn thành bài',
            message: `Phiên này mới làm ${target.answeredCount}/${target.totalQuestions} câu.`,
            detail: 'Nếu hoàn thành ngay, hệ thống sẽ chốt điểm dựa trên các câu bạn đã chọn.',
            confirmText: 'Hoàn thành & chốt điểm',
            cancelText: 'Làm tiếp',
          });
          if (!confirmed) return;
        }
        btn.disabled = true;
        try {
          const res = await api('/api/session/submit', {
            method: 'POST',
            body: JSON.stringify({ sessionId: sid }),
          });
          if (target) {
            target.submittedAt = res.submittedAt;
            target.score = res.score;
            target.answeredCount = res.answeredCount;
          }
          render();
          showToast('success', `Đã hoàn thành bài làm — Điểm: ${res.score} / 10`);
        } catch (err) {
          btn.disabled = false;
          showToast('error', err.message);
        }
      };
    });
    root.querySelectorAll('[data-delete-session]').forEach((btn) => {
      btn.onclick = async () => {
        const sid = btn.getAttribute('data-delete-session');
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Xóa dữ liệu',
          title: 'Xóa phiên làm bài',
          message: 'Bạn có chắc muốn xóa lần làm bài / ca thi này khỏi lịch sử?',
          confirmText: 'Xóa phiên',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          await api('/api/session/delete', {
            method: 'POST',
            body: JSON.stringify({ sessionId: sid }),
          });
          state.history = state.history.filter((x) => x.id !== sid);
          render();
          showToast('success', 'Đã xóa phiên làm bài.');
        } catch (err) {
          showToast('error', err.message);
        }
      };
    });

    const clearHistBtn = document.getElementById('clearHistoryBtn');
    if (clearHistBtn) {
      clearHistBtn.onclick = async () => {
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Xóa lịch sử',
          title: 'Xóa toàn bộ lịch sử làm bài',
          message: 'Xóa toàn bộ lịch sử các ca thi / lần làm bài gần đây?',
          detail: 'Thống kê câu hay sai để ôn tập lại vẫn được giữ nguyên.',
          confirmText: 'Xóa lịch sử',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          await api('/api/history/clear', {
            method: 'POST',
            body: JSON.stringify({ resetStats: false }),
          });
          await loadHome();
          showToast('success', 'Đã xóa toàn bộ lịch sử làm bài.');
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }

    const clearAllBtn = document.getElementById('clearAllProgressBtn');
    if (clearAllBtn) {
      clearAllBtn.onclick = async () => {
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Cảnh báo',
          title: 'Đặt lại toàn bộ tiến độ',
          message: 'Đặt lại TOÀN BỘ lịch sử làm bài và thống kê câu đã ôn / câu sai của bạn về 0?',
          detail: 'Thao tác này không thể hoàn tác.',
          confirmText: 'Đặt lại tất cả',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          await api('/api/history/clear', {
            method: 'POST',
            body: JSON.stringify({ resetStats: true }),
          });
          await loadHome();
          showToast('success', 'Đã đặt lại toàn bộ lịch sử và tiến độ ôn tập.');
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }
  }

  function renderCheckins() {
    const ck = state.checkins;
    if (!ck) {
      root.innerHTML = `<div class="card">Đang tải dữ liệu Check-in...</div>`;
      return;
    }
    const todayCk = ck.todayCheckin;

    const checkinLogsHtml =
      ck.logs.length === 0
        ? '<p class="muted" style="margin:0;">Chưa có log check-in nào khớp bộ lọc hiện tại. Hãy ấn nút Check-in ngay hoặc bắt đầu làm bài!</p>'
        : `
          <div class="table-wrap" style="margin:0;">
            <table>
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Giờ check-in</th>
                  <th>Mốc 8h sáng</th>
                  <th>Nguồn / Bộ đề</th>
                  <th>Lượt</th>
                </tr>
              </thead>
              <tbody>
                ${ck.logs
                  .map(
                    (log) => `
                    <tr>
                      <td><strong>${escapeHtml(formatCheckinDate(log.checkinDate))}</strong></td>
                      <td><span class="checkin-time"><strong>${escapeHtml(log.localTime)}</strong></span></td>
                      <td>
                        <span class="badge ${getCheckinBadgeClass(log.status)}">
                          ${escapeHtml(log.statusLabel)}
                        </span>
                        <div class="muted" style="font-size:0.78rem; margin-top:3px;">${escapeHtml(log.deltaLabel)}</div>
                      </td>
                      <td>
                        <div>
                          <span class="badge ${log.source === 'manual' ? 'badge-green' : 'badge-blue'}" style="margin-bottom:4px;">
                            ${log.source === 'manual' ? 'Ấn nút' : 'Vào bài'}
                          </span>
                        </div>
                        <strong>${escapeHtml(log.subjectName)}</strong><br />
                        <span class="muted">${escapeHtml(log.quizTitle)}</span>
                      </td>
                      <td>
                        ${log.isFirstOfDay ? '<span class="badge badge-green">Đầu ngày</span>' : '<span class="badge">Làm thêm</span>'}
                      </td>
                    </tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        `;

    root.innerHTML = `
      <div class="section-header" style="margin-top:0;">
        <div>
          <button class="btn btn-outline btn-sm" id="backFromCheckinsBtn">← Về trang chủ</button>
          <h2 style="margin-top:10px;">Check-in học sớm 8h sáng</h2>
        </div>
      </div>

      <div class="card checkin-hero">
        <div class="checkin-hero-top">
          <div class="checkin-hero-main">
            <div class="badges" style="margin-bottom:8px;">
              <span class="badge badge-blue">Mốc chuẩn ${escapeHtml(ck.targetTime)} sáng</span>
              ${
                todayCk
                  ? `<span class="badge ${getCheckinBadgeClass(todayCk.status)}">Hôm nay: ${escapeHtml(todayCk.statusLabel)} (${escapeHtml(todayCk.localTime.slice(0, 5))})</span>`
                  : `<span class="badge badge-amber">Hôm nay chưa check-in</span>`
              }
              <span class="badge">Giờ VN: <span class="checkin-time" style="margin-left:4px;">${escapeHtml(ck.serverNowLocal.slice(0, 5))}</span></span>
            </div>
            <p style="margin:0; font-weight:600;">${escapeHtml(ck.encouragement)}</p>
            <p class="muted" style="margin:6px 0 0; font-size:0.84rem;">
              Ấn nút điểm danh ngay khi bắt đầu ngồi vào bàn học (không cần đợi làm xong đề 50 câu). Quy ước UTC+7: Trước 08:00 = Trước 8h sáng • 08:00–08:05 = Đúng lúc 8h sáng • Sau 08:05 = Sau 8h sáng.
            </p>
            <div class="checkin-cta-row">
              ${
                todayCk
                  ? `<button class="btn btn-checkin-done" id="manualCheckinBtn" disabled>Đã check-in hôm nay lúc ${escapeHtml(todayCk.localTime.slice(0, 5))} (${escapeHtml(todayCk.statusLabel)})</button>`
                  : `<button class="btn btn-checkin-now" id="manualCheckinBtn">Ấn Check-in ngay (${escapeHtml(ck.serverNowLocal.slice(0, 5))})</button>`
              }
              <button class="btn btn-outline btn-sm" id="goStudyFromCheckinBtn">Vào chọn đề làm bài</button>
            </div>
          </div>

          <div class="checkin-stats">
            <div class="checkin-stat">
              <div class="checkin-stat-val">${ck.streak.current} ngày</div>
              <div class="checkin-stat-label">Chuỗi dậy sớm (kỷ lục: ${ck.streak.best})</div>
            </div>
            <div class="checkin-stat">
              <div class="checkin-stat-val" style="color:var(--success);">${ck.stats.beforeDays}</div>
              <div class="checkin-stat-label">Ngày trước 8h</div>
            </div>
            <div class="checkin-stat">
              <div class="checkin-stat-val" style="color:var(--primary);">${ck.stats.onTimeDays}</div>
              <div class="checkin-stat-label">Ngày đúng 8h</div>
            </div>
            <div class="checkin-stat">
              <div class="checkin-stat-val" style="color:var(--warning);">${ck.stats.afterDays}</div>
              <div class="checkin-stat-label">Ngày sau 8h</div>
            </div>
          </div>
        </div>
      </div>

      <div class="section-header">
        <div>
          <h2>Nhật ký Check-in 8h sáng</h2>
          <p class="muted" style="margin:2px 0 0;">Lưu giờ ấn nút điểm danh &amp; thời điểm bắt đầu vào làm bài (${ck.stats.totalLogs} lượt, ${ck.stats.totalDays} ngày).</p>
        </div>
        <div class="form-row" style="gap:10px;">
          <label class="muted">
            <input type="checkbox" id="checkinFirstOnlyCheck" ${state.checkinFilter.firstOnly ? 'checked' : ''} />
            Chỉ lượt đầu mỗi ngày
          </label>
          <select id="checkinStatusFilter">
            <option value="all" ${state.checkinFilter.status === 'all' ? 'selected' : ''}>Tất cả mốc giờ</option>
            <option value="before" ${state.checkinFilter.status === 'before' ? 'selected' : ''}>Trước 8h sáng</option>
            <option value="on_time" ${state.checkinFilter.status === 'on_time' ? 'selected' : ''}>Đúng lúc 8h sáng</option>
            <option value="after" ${state.checkinFilter.status === 'after' ? 'selected' : ''}>Sau 8h sáng</option>
          </select>
        </div>
      </div>
      <div class="card">${checkinLogsHtml}</div>
    `;

    document.getElementById('backFromCheckinsBtn').onclick = loadHome;
    document.getElementById('goStudyFromCheckinBtn').onclick = loadHome;

    const manualBtn = document.getElementById('manualCheckinBtn');
    if (manualBtn && !manualBtn.disabled) {
      manualBtn.onclick = async () => {
        manualBtn.disabled = true;
        try {
          const res = await api('/api/checkins', { method: 'POST' });
          state.checkins = res.summary;
          if (state.checkinFilter.firstOnly || state.checkinFilter.status !== 'all') {
            await loadCheckins();
          }
          const c = res.checkin;
          const toastType = c.status === 'after' ? 'warning' : 'success';
          render();
          showToast(
            toastType,
            res.alreadyCheckedIn
              ? `Hôm nay bạn đã check-in từ ${c.localTime.slice(0, 5)} (${c.statusLabel}).`
              : `Check-in thành công lúc ${c.localTime.slice(0, 5)} (${c.statusLabel} • ${c.deltaLabel})!`
          );
        } catch (err) {
          manualBtn.disabled = false;
          showToast('error', err.message);
        }
      };
    }

    const firstOnlyCheck = document.getElementById('checkinFirstOnlyCheck');
    if (firstOnlyCheck) {
      firstOnlyCheck.onchange = async () => {
        state.checkinFilter.firstOnly = firstOnlyCheck.checked;
        try {
          await loadCheckins();
          render();
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }

    const checkinStatusSel = document.getElementById('checkinStatusFilter');
    if (checkinStatusSel) {
      checkinStatusSel.onchange = async () => {
        state.checkinFilter.status = checkinStatusSel.value;
        try {
          await loadCheckins();
          render();
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }
  }

  function renderSubject() {
    const data = state.currentSubjectData;
    if (!data) return;
    const { subject, quizzes } = data;

    const totalQuestionsInSubject = quizzes.reduce(
      (sum, q) => sum + (q.totalQuestions || 0),
      0
    );
    const totalWrongInSubject = quizzes.reduce(
      (sum, q) => sum + (q.wrongCount || 0),
      0
    );

    const quizzesHtml =
      quizzes.length === 0
        ? `
          <div class="card">
            <p style="margin-top:0;">${
              subject.slug === AUDIO_REVIEW_SUBJECT_SLUG
                ? `Môn <strong>${escapeHtml(subject.name)}</strong> hiện dùng thư viện 50 bài Nghe ôn Tự luận ở khung phía trên (chưa có bộ đề trắc nghiệm .md).`
                : `Môn <strong>${escapeHtml(subject.name)}</strong> chưa có bộ đề nào.`
            }</p>
            <button class="btn btn-primary btn-sm" id="goUploadFromSubjectBtn">Mở trang Quản trị để thêm đề .md</button>
          </div>
        `
        : quizzes
            .map((qz) => {
              const chapterOptions = qz.chapters
                .map(
                  (c) =>
                    `<option value="${c.id}" data-count="${c.questionCount}">${escapeHtml(c.title)} (${c.questionCount} câu)</option>`
                )
                .join('');

              const wrongOptLabel =
                qz.wrongCount > 0
                  ? `Ôn tập các câu sai (${qz.wrongCount} đang sai)`
                  : qz.everWrongCount > 0
                    ? `Ôn tập các câu sai (${qz.everWrongCount} từng sai)`
                    : 'Ôn tập các câu sai (0 câu)';

              const defaultMins = Math.round((qz.timeLimitSec || 2700) / 60);
              const examCount = Math.min(qz.examQuestionCount || 40, qz.totalQuestions);
              const progressPct =
                qz.totalQuestions > 0
                  ? Math.min(
                      100,
                      Math.round(((qz.attemptedCount || 0) / qz.totalQuestions) * 100)
                    )
                  : 0;

              return `
                <div class="card quiz-card" data-quiz-card="${qz.id}">
                  <div class="quiz-card-header">
                    <div class="quiz-card-info">
                      <h3 class="quiz-card-title">${escapeHtml(qz.title)}</h3>
                      <div class="badges">
                        <span class="badge badge-blue">${qz.totalQuestions} câu hỏi</span>
                        <span class="badge">${qz.chapters.length} phần/chương</span>
                        <span class="badge">Đề thi: ${examCount} câu / ${defaultMins} phút</span>
                        ${qz.attemptedCount > 0 ? `<span class="badge badge-green">Đã làm: ${qz.attemptedCount}</span>` : ''}
                        ${qz.wrongCount > 0 ? `<span class="badge badge-red">Đang sai: ${qz.wrongCount}</span>` : ''}
                        ${qz.everWrongCount > qz.wrongCount ? `<span class="badge badge-amber">Từng sai: ${qz.everWrongCount}</span>` : ''}
                      </div>
                    </div>
                    ${
                      qz.attemptedCount > 0
                        ? `
                          <div class="quiz-progress-box">
                            <div class="muted" style="font-size:0.78rem; font-weight:600;">Tiến độ ${progressPct}%</div>
                            <div class="quiz-progress-bar">
                              <div class="quiz-progress-fill" style="width:${progressPct}%;"></div>
                            </div>
                          </div>
                        `
                        : ''
                    }
                  </div>

                  <div class="quiz-config-panel">
                    <div class="quiz-config-grid">
                      <div class="cfg-field">
                        <label class="cfg-label" for="cfgMode-${qz.id}">Chế độ làm bài</label>
                        <select id="cfgMode-${qz.id}" class="cfg-mode" data-qid="${qz.id}">
                          <option value="practice">Ôn tập (Chấm ngay từng câu)</option>
                          <option value="practice_reveal">Ôn tập (Có nút Hiển thị đáp án)</option>
                          <option value="wrong_review">${wrongOptLabel}</option>
                          <option value="exam">Thi thử (Nộp bài mới chấm)</option>
                          <option value="random">Đề ngẫu nhiên</option>
                        </select>
                      </div>

                      <div class="cfg-field">
                        <label class="cfg-label" for="cfgChapter-${qz.id}">Chương / Phần</label>
                        <select id="cfgChapter-${qz.id}" class="cfg-chapter" data-qid="${qz.id}">
                          <option value="all" data-count="${qz.totalQuestions}">Tất cả chương (${qz.totalQuestions} câu)</option>
                          ${chapterOptions}
                        </select>
                      </div>

                      <div class="cfg-field cfg-range-wrap" data-qid="${qz.id}">
                        <span class="cfg-label">Khoảng câu</span>
                        <div class="cfg-range-inputs">
                          <input type="number" class="cfg-from" data-qid="${qz.id}" min="1" max="${qz.totalQuestions}" value="1" aria-label="Từ câu" />
                          <span class="cfg-range-sep">–</span>
                          <input type="number" class="cfg-to" data-qid="${qz.id}" min="1" max="${qz.totalQuestions}" value="${qz.totalQuestions}" aria-label="Đến câu" />
                        </div>
                      </div>

                      <div class="cfg-field cfg-limit-wrap" data-qid="${qz.id}" style="display:none;">
                        <label class="cfg-label" for="cfgLimit-${qz.id}">Số câu ngẫu nhiên</label>
                        <input id="cfgLimit-${qz.id}" type="number" class="cfg-limit" data-qid="${qz.id}" min="1" max="${qz.totalQuestions}" value="${examCount}" />
                      </div>

                      <div class="cfg-field cfg-wrong-scope-wrap" data-qid="${qz.id}" style="display:none;">
                        <label class="cfg-label" for="cfgWrongScope-${qz.id}">Phạm vi câu sai</label>
                        <select id="cfgWrongScope-${qz.id}" class="cfg-wrong-scope" data-qid="${qz.id}" data-current-wrong="${qz.wrongCount}" data-ever-wrong="${qz.everWrongCount}">
                          <option value="current">Chỉ câu đang sai (${qz.wrongCount} câu)</option>
                          <option value="all_history">Tổng hợp tất cả câu từng sai (${qz.everWrongCount} câu)</option>
                        </select>
                      </div>

                      <div class="cfg-field">
                        <label class="cfg-label" for="cfgMins-${qz.id}"><span>Thời gian</span><span class="cfg-label-hint">phút</span></label>
                        <input id="cfgMins-${qz.id}" type="number" class="cfg-mins" data-qid="${qz.id}" data-default-mins="${defaultMins}" min="0" max="300" value="${defaultMins}" title="Nhập 0 nếu không giới hạn thời gian" />
                      </div>
                    </div>
                  </div>

                  <div class="quiz-card-footer">
                    <div class="cfg-toggles">
                      <label class="cfg-toggle-chip">
                        <input type="checkbox" class="cfg-shuffle-q" data-qid="${qz.id}" />
                        <span>Đảo câu</span>
                      </label>
                      <label class="cfg-toggle-chip">
                        <input type="checkbox" class="cfg-shuffle-o" data-qid="${qz.id}" checked />
                        <span>Đảo A/B/C/D</span>
                      </label>
                      <span class="cfg-time-note" data-qid="${qz.id}"></span>
                    </div>
                    <div class="quiz-card-actions">
                      ${
                        qz.wrongCount > 0
                          ? `<button class="btn btn-outline btn-sm" data-quick-wrong-quiz="${qz.id}">Ôn ${qz.wrongCount} câu sai</button>`
                          : ''
                      }
                      <button class="btn btn-primary quiz-start-btn" data-start-quiz="${qz.id}">Bắt đầu làm bài →</button>
                    </div>
                  </div>
                </div>
              `;
            })
            .join('');

    root.innerHTML = `
      <div class="subject-page-header">
        <div class="subject-page-left">
          <button class="btn btn-outline btn-sm" id="backHomeBtn">← Tất cả môn học</button>
          <div class="subject-page-heading">
            <h2 class="subject-page-title">${escapeHtml(subject.name)}</h2>
            <p class="subject-page-meta">
              ${quizzes.length} bộ đề • ${totalQuestionsInSubject} câu hỏi${
                totalWrongInSubject > 0
                  ? ` • <span class="text-danger">${totalWrongInSubject} câu đang sai</span>`
                  : ''
              }
            </p>
          </div>
        </div>
        ${
          totalWrongInSubject > 0
            ? `<button class="btn btn-outline btn-sm" id="reviewAllSubjectWrongBtn">Ôn ${totalWrongInSubject} câu sai toàn môn</button>`
            : ''
        }
      </div>
      ${
        subject.slug === TIMELINE_SUBJECT_SLUG
          ? `
            <div class="card tl-entry-banner">
              <div class="tl-entry-main">
                <h3 style="margin:0 0 3px;">Timeline &amp; Ôn nhanh Lịch sử Đảng</h3>
                <p class="muted" style="margin:0;">
                  67 mốc lịch sử (1858–2026) • 13 kỳ Đại hội I–XIII • 6 bảng chống nhầm &amp; Flashcard liên kết ${totalQuestionsInSubject} câu hỏi.
                </p>
              </div>
              <div class="tl-entry-actions">
                <button type="button" class="btn btn-timeline btn-sm" data-subject-timeline-tab="timeline">Mở Timeline →</button>
              </div>
            </div>
          `
          : ''
      }
      ${
        subject.slug === SQL_LAB_SUBJECT_SLUG
          ? `
            <div class="card sql-entry-banner">
              <div class="tl-entry-main">
                <h3 style="margin:0 0 3px;">Thực hành SQL Server (T-SQL Hybrid Lab)</h3>
                <p class="muted" style="margin:0;">
                  5 bộ CSDL mẫu (Sinh viên, Nhân sự, Bán hàng, Xưởng – Máy, Sự kiện) • 39 bài tập tự chấm từ SELECT, JOIN, GROUP BY, DDL ràng buộc đến Procedure/Trigger trên SQL Server.
                </p>
              </div>
              <div class="tl-entry-actions">
                <button type="button" class="btn btn-sqllab btn-sm" id="openSubjectSqlLabBtn">Mở phòng thực hành SQL →</button>
              </div>
            </div>
          `
          : ''
      }
      ${
        subject.slug === AUDIO_REVIEW_SUBJECT_SLUG
          ? `
            <div class="card ar-entry-banner">
              <div class="tl-entry-main">
                <h3 style="margin:0 0 3px;">Nghe ôn Tự luận — Hệ điều hành (Audio Review)</h3>
                <p class="muted" style="margin:0;">
                  50 bài nghe tự luận theo vở ôn tập (Loại 1 điểm 1.1–1.21, Loại 2 điểm 2.1–2.22, Loại 3 điểm 3.1–3.2 &amp; 3.4–3.8) kèm sơ đồ minh họa, văn bản gợi ý, chỉnh tốc độ phát và đánh dấu đã thuộc.
                </p>
              </div>
              <div class="tl-entry-actions">
                <button type="button" class="btn btn-audiorev btn-sm" id="openSubjectAudioRevBtn">Mở bài nghe ôn tập →</button>
              </div>
            </div>
          `
          : ''
      }
      <div class="quiz-list">${quizzesHtml}</div>
    `;

    document.getElementById('backHomeBtn').onclick = loadHome;
    root.querySelectorAll('[data-subject-timeline-tab]').forEach((btn) => {
      btn.onclick = () => {
        openTimeline(
          subject.slug,
          btn.getAttribute('data-subject-timeline-tab')
        ).catch((err) => showToast('error', err.message));
      };
    });
    const openSqlBtn = document.getElementById('openSubjectSqlLabBtn');
    if (openSqlBtn) {
      openSqlBtn.onclick = () => {
        openSqlLab(subject.slug).catch((err) => showToast('error', err.message));
      };
    }
    const openAudioRevBtn = document.getElementById('openSubjectAudioRevBtn');
    if (openAudioRevBtn) {
      openAudioRevBtn.onclick = () => {
        openAudioReview(subject.slug).catch((err) => showToast('error', err.message));
      };
    }
    const goUpBtn = document.getElementById('goUploadFromSubjectBtn');
    if (goUpBtn) goUpBtn.onclick = openAdmin;

    const reviewAllBtn = document.getElementById('reviewAllSubjectWrongBtn');
    if (reviewAllBtn) {
      reviewAllBtn.onclick = async () => {
        try {
          await startSession({
            subjectSlug: subject.slug,
            mode: 'wrong_review',
            shuffleQuestions: true,
            shuffleOptions: true,
          });
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }

    function updateTimeNote(qid) {
      const minsInput = root.querySelector(`.cfg-mins[data-qid="${qid}"]`);
      const noteEl = root.querySelector(`.cfg-time-note[data-qid="${qid}"]`);
      if (!minsInput || !noteEl) return;
      const mins = Number(minsInput.value);
      noteEl.textContent =
        !Number.isFinite(mins) || mins <= 0
          ? 'Không giới hạn thời gian'
          : `Giới hạn ${mins} phút`;
    }

    root.querySelectorAll('.cfg-mins').forEach((inp) => {
      const qid = inp.getAttribute('data-qid');
      const sync = () => updateTimeNote(qid);
      inp.addEventListener('input', sync);
      inp.addEventListener('change', sync);
    });

    root.querySelectorAll('.cfg-chapter').forEach((sel) => {
      sel.onchange = () => {
        const qid = sel.getAttribute('data-qid');
        const opt = sel.options[sel.selectedIndex];
        const count = Number(opt ? opt.getAttribute('data-count') : 1) || 1;
        const fromInput = root.querySelector(`.cfg-from[data-qid="${qid}"]`);
        const toInput = root.querySelector(`.cfg-to[data-qid="${qid}"]`);
        const limitInput = root.querySelector(`.cfg-limit[data-qid="${qid}"]`);
        if (fromInput && toInput) {
          fromInput.max = String(count);
          toInput.max = String(count);
          fromInput.value = '1';
          toInput.value = String(count);
        }
        if (limitInput) {
          limitInput.max = String(count);
          if (Number(limitInput.value) > count) {
            limitInput.value = String(count);
          }
        }
      };
    });

    root.querySelectorAll('.cfg-mode').forEach((sel) => {
      sel.onchange = () => {
        const qid = sel.getAttribute('data-qid');
        const rangeWrap = root.querySelector(`.cfg-range-wrap[data-qid="${qid}"]`);
        const limitWrap = root.querySelector(`.cfg-limit-wrap[data-qid="${qid}"]`);
        const wrongScopeWrap = root.querySelector(`.cfg-wrong-scope-wrap[data-qid="${qid}"]`);
        const wrongScopeSel = root.querySelector(`.cfg-wrong-scope[data-qid="${qid}"]`);
        const minsInput = root.querySelector(`.cfg-mins[data-qid="${qid}"]`);
        const defaultMins = minsInput.getAttribute('data-default-mins') || '45';
        if (sel.value === 'practice' || sel.value === 'practice_reveal' || sel.value === 'exam') {
          if (rangeWrap) rangeWrap.style.display = 'flex';
          if (limitWrap) limitWrap.style.display = 'none';
          if (wrongScopeWrap) wrongScopeWrap.style.display = 'none';
          if (sel.value === 'practice' || sel.value === 'practice_reveal') minsInput.value = '0';
          else if (minsInput.value === '0') minsInput.value = defaultMins;
        } else if (sel.value === 'random') {
          if (rangeWrap) rangeWrap.style.display = 'none';
          if (limitWrap) limitWrap.style.display = 'flex';
          if (wrongScopeWrap) wrongScopeWrap.style.display = 'none';
          if (minsInput.value === '0') minsInput.value = defaultMins;
        } else {
          if (rangeWrap) rangeWrap.style.display = 'none';
          if (limitWrap) limitWrap.style.display = 'none';
          if (wrongScopeWrap) wrongScopeWrap.style.display = 'flex';
          if (wrongScopeSel) {
            const curWrong = Number(wrongScopeSel.getAttribute('data-current-wrong') || '0');
            const everWrong = Number(wrongScopeSel.getAttribute('data-ever-wrong') || '0');
            if (curWrong === 0 && everWrong > 0) {
              wrongScopeSel.value = 'all_history';
            }
          }
          minsInput.value = '0';
        }
        updateTimeNote(qid);
      };
      sel.onchange();
    });

    root.querySelectorAll('[data-quick-wrong-quiz]').forEach((btn) => {
      btn.onclick = async () => {
        const qid = Number(btn.getAttribute('data-quick-wrong-quiz'));
        try {
          await startSession({
            quizId: qid,
            mode: 'wrong_review',
            wrongScope: 'current',
            shuffleQuestions: true,
            shuffleOptions: true,
          });
        } catch (err) {
          showToast('error', err.message);
        }
      };
    });

    root.querySelectorAll('[data-start-quiz]').forEach((btn) => {
      btn.onclick = async () => {
        const qid = Number(btn.getAttribute('data-start-quiz'));
        const mode = root.querySelector(`.cfg-mode[data-qid="${qid}"]`).value;
        const chVal = root.querySelector(`.cfg-chapter[data-qid="${qid}"]`).value;
        const fromVal = Number(root.querySelector(`.cfg-from[data-qid="${qid}"]`).value);
        const toVal = Number(root.querySelector(`.cfg-to[data-qid="${qid}"]`).value);
        const limitVal = Number(root.querySelector(`.cfg-limit[data-qid="${qid}"]`).value);
        const minsVal = Number(root.querySelector(`.cfg-mins[data-qid="${qid}"]`).value);
        const wrongScopeEl = root.querySelector(`.cfg-wrong-scope[data-qid="${qid}"]`);
        const wrongScopeVal = wrongScopeEl ? wrongScopeEl.value : 'current';
        const shuffleQuestions = root.querySelector(`.cfg-shuffle-q[data-qid="${qid}"]`).checked;
        const shuffleOptions = root.querySelector(`.cfg-shuffle-o[data-qid="${qid}"]`).checked;

        const isRangeMode =
          mode === 'practice' || mode === 'practice_reveal' || mode === 'exam';
        if (isRangeMode && fromVal > toVal) {
          showToast('error', 'Khoảng câu không hợp lệ: "Từ câu" phải nhỏ hơn hoặc bằng "đến".');
          return;
        }

        try {
          await startSession({
            quizId: qid,
            mode,
            wrongScope: mode === 'wrong_review' ? wrongScopeVal : undefined,
            chapterIds: chVal === 'all' ? [] : [Number(chVal)],
            fromQuestion: isRangeMode ? fromVal : undefined,
            toQuestion: isRangeMode ? toVal : undefined,
            limit: mode === 'random' ? limitVal : undefined,
            shuffleQuestions,
            shuffleOptions,
            timeLimitSec: minsVal > 0 ? minsVal * 60 : null,
          });
        } catch (err) {
          showToast('error', err.message);
        }
      };
    });
  }

  function getFilteredSessionQuestions(session) {
    const f = state.sessionFilter;
    const kw = f.search.trim().toLowerCase();
    return session.questions.filter((q) => {
      if (f.chapterId !== 'all' && String(q.chapterId) !== f.chapterId) return false;
      if (f.onlyUnanswered && q.pickedOptionIds.length > 0) return false;
      if (f.onlyWrong) {
        if (q.isCorrect !== false) return false;
      }
      if (kw) {
        const inStem = q.stemMd.toLowerCase().includes(kw);
        const inOpts = q.options.some((o) => o.textMd.toLowerCase().includes(kw));
        const inNum = `câu ${q.num}`.includes(kw) || `#${q.index}`.includes(kw);
        if (!inStem && !inOpts && !inNum) return false;
      }
      return true;
    });
  }

  function sameOptionSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const setA = new Set(a);
    return setA.size === b.length && b.every((item) => setA.has(item));
  }

  function renderSessionBadgesHtml(s) {
    const checkinBadge = s.checkin
      ? `<span class="badge ${getCheckinBadgeClass(s.checkin.status)}" title="Bắt đầu lúc ${escapeHtml(s.checkin.localTime)} (${escapeHtml(s.checkin.deltaLabel)})">${escapeHtml(s.checkin.localTime.slice(0, 5))} • ${escapeHtml(getCheckinShortLabel(s.checkin.status))}</span>`
      : '';
    return `
      <span class="badge badge-blue">${formatModeLabel(s.mode)}</span>
      ${s.submittedAt ? '<span class="badge badge-green">Hoàn thành</span>' : ''}
      ${checkinBadge}
      <span class="badge">Đã làm: ${s.answeredCount}/${s.totalQuestions}</span>
      ${s.correctCount !== null ? `<span class="badge badge-green">Đúng: ${s.correctCount}</span>` : ''}
      ${s.wrongCount !== null ? `<span class="badge badge-red">Sai: ${s.wrongCount}</span>` : ''}
    `;
  }

  function syncRevealAllBtn(s) {
    const btn = document.getElementById('toggleRevealAllBtn');
    if (!btn || !s) return;
    const unpicked = s.questions.filter((q) => q.pickedOptionIds.length === 0);
    const allRevealed =
      unpicked.length > 0 &&
      unpicked.every((q) => state.revealedQuestions.has(q.questionId));
    btn.textContent = allRevealed ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án';
  }

  function renderQuestionCardInner(q, s) {
    const isPractice = isPracticeMode(s.mode);
    const isRevealMode = s.mode === 'practice_reveal';
    const isSubmitted = Boolean(s.submittedAt);
    const isManuallyRevealed =
      isRevealMode && state.revealedQuestions.has(q.questionId);
    const reveal =
      isSubmitted || (isPractice && q.pickedOptionIds.length > 0) || isManuallyRevealed;
    const pendingSet = state.pendingMulti[q.questionId];
    const activePicked = pendingSet ? Array.from(pendingSet) : q.pickedOptionIds;

    const hasImageOptions = q.options.some((o) =>
      /!\[[^\]]*\]\([^)]+\)/.test(o.textMd)
    );

    const optsHtml = q.options
      .map((opt) => {
        const isPicked = activePicked.includes(opt.optionId);
        const isCorrectOpt =
          reveal && q.correctOptionIds && q.correctOptionIds.includes(opt.optionId);
        const imgMatch = opt.textMd.match(/!\[[^\]]*\]\(([^)\s]+)\)/);
        let cls = 'opt-btn';
        if (imgMatch) cls += ' has-img';
        if (reveal) {
          if (isCorrectOpt) cls += ' correct';
          else if (isPicked) cls += ' wrong';
        } else if (isPicked) {
          cls += ' selected';
        }

        return `
          <button
            class="${cls}"
            data-q-id="${q.questionId}"
            data-q-index="${q.index}"
            data-q-type="${q.questionType}"
            data-opt-id="${escapeHtml(opt.optionId)}"
            ${isSubmitted ? 'disabled' : ''}
          >
            <span class="opt-key">${escapeHtml(opt.displayKey)}.</span>
            <span class="opt-content">${renderMarkdown(opt.textMd)}</span>
            ${
              imgMatch
                ? `<span class="img-zoom-btn" role="button" tabindex="0" data-zoom-src="${escapeHtml(imgMatch[1])}" title="Phóng to sơ đồ">Phóng to</span>`
                : ''
            }
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (reveal) {
      const correctDisplayKeys = q.options
        .filter((o) => q.correctOptionIds && q.correctOptionIds.includes(o.optionId))
        .map((o) => o.displayKey)
        .join(', ');

      if (q.pickedOptionIds.length > 0 || isSubmitted) {
        const ok = q.isCorrect === true;
        feedbackHtml = `
          <div class="feedback ${ok ? 'ok' : 'err'}">
            <div><strong>${
              ok
                ? 'Chính xác!'
                : q.pickedOptionIds.length === 0
                  ? `Chưa chọn đáp án. Đáp án đúng: ${escapeHtml(correctDisplayKeys)}`
                  : `Chưa đúng. Đáp án đúng là: ${escapeHtml(correctDisplayKeys)}`
            }</strong></div>
            ${q.refMd ? `<div style="margin-top:6px;"><em>Căn cứ:</em> ${renderMarkdown(q.refMd)}</div>` : ''}
          </div>
        `;
      } else if (isManuallyRevealed) {
        feedbackHtml = `
          <div class="feedback info">
            <div><strong>Đáp án đúng: ${escapeHtml(correctDisplayKeys)}</strong></div>
            ${q.refMd ? `<div style="margin-top:6px;"><em>Căn cứ:</em> ${renderMarkdown(q.refMd)}</div>` : ''}
          </div>
        `;
      }
    }

    return `
      <div class="q-header">
        <span>${escapeHtml(q.chapterTitle)} • Câu gốc #${q.num}</span>
        <span>Câu ${q.index}/${s.totalQuestions}${q.questionType === 'multiple' ? ' • Chọn nhiều đáp án' : ''}</span>
      </div>
      <div class="q-stem">${renderMarkdown(q.stemMd)}</div>
      <div class="options${hasImageOptions ? ' options-grid' : ''}">${optsHtml}</div>
      ${
        q.questionType === 'multiple' && !isSubmitted
          ? `<div style="margin-top:10px;"><button class="btn btn-primary btn-sm" data-confirm-multi="${q.questionId}">Xác nhận câu này</button></div>`
          : ''
      }
      ${
        isRevealMode && !isSubmitted && q.pickedOptionIds.length === 0
          ? `<div class="q-reveal-row"><button type="button" class="btn btn-outline btn-sm" data-toggle-reveal="${q.questionId}">${isManuallyRevealed ? 'Ẩn đáp án' : 'Hiển thị đáp án'}</button></div>`
          : ''
      }
      ${feedbackHtml}
    `;
  }

  function bindCardInteractions(containerEl, s) {
    containerEl.querySelectorAll('.img-zoom-btn').forEach((zoomEl) => {
      const triggerZoom = (e) => {
        e.stopPropagation();
        e.preventDefault();
        openImageLightbox(zoomEl.getAttribute('data-zoom-src'), 'Sơ đồ phương án');
      };
      zoomEl.onclick = triggerZoom;
      zoomEl.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') triggerZoom(e);
      };
    });

    containerEl.querySelectorAll('.q-stem .md-img').forEach((img) => {
      img.onclick = (e) => {
        e.stopPropagation();
        openImageLightbox(img.getAttribute('src'), img.getAttribute('alt') || 'Sơ đồ đề bài');
      };
    });

    containerEl.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.onclick = async () => {
        const qId = Number(btn.getAttribute('data-q-id'));
        const qIdx = Number(btn.getAttribute('data-q-index'));
        const qType = btn.getAttribute('data-q-type');
        const optId = btn.getAttribute('data-opt-id');
        state.sessionFilter.focusedIndex = qIdx;

        if (qType === 'multiple') {
          const existingQ = s.questions.find((x) => x.questionId === qId);
          if (!state.pendingMulti[qId]) {
            state.pendingMulti[qId] = new Set(existingQ ? existingQ.pickedOptionIds : []);
          }
          if (state.pendingMulti[qId].has(optId)) {
            state.pendingMulti[qId].delete(optId);
          } else {
            state.pendingMulti[qId].add(optId);
          }
          if (existingQ) updateSingleQuestionDom(existingQ, s);
          return;
        }

        await handleAnswerSubmit(qId, [optId]);
      };
    });

    containerEl.querySelectorAll('[data-confirm-multi]').forEach((btn) => {
      btn.onclick = async () => {
        const qId = Number(btn.getAttribute('data-confirm-multi'));
        const set = state.pendingMulti[qId];
        if (!set || set.size === 0) {
          showToast('warning', 'Hãy chọn ít nhất 1 phương án trước khi xác nhận.');
          return;
        }
        delete state.pendingMulti[qId];
        await handleAnswerSubmit(qId, Array.from(set));
      };
    });

    containerEl.querySelectorAll('[data-toggle-reveal]').forEach((btn) => {
      btn.onclick = () => {
        const qId = Number(btn.getAttribute('data-toggle-reveal'));
        if (state.revealedQuestions.has(qId)) {
          state.revealedQuestions.delete(qId);
        } else {
          state.revealedQuestions.add(qId);
        }
        const existingQ = s.questions.find((x) => x.questionId === qId);
        if (existingQ) {
          updateSingleQuestionDom(existingQ, s);
        }
        syncRevealAllBtn(s);
      };
    });
  }

  function updateSingleQuestionDom(q, s) {
    const cardEl = document.getElementById(`question-card-${q.index}`);
    if (cardEl) {
      cardEl.innerHTML = renderQuestionCardInner(q, s);
      bindCardInteractions(cardEl, s);
    }

    const isPractice = isPracticeMode(s.mode);
    const isSubmitted = Boolean(s.submittedAt);
    const reveal = isSubmitted || (isPractice && q.pickedOptionIds.length > 0);

    root.querySelectorAll('.pal-btn.active').forEach((el) => {
      el.classList.remove('active');
    });
    const palBtn = root.querySelector(`.pal-btn[data-jump-index="${q.index}"]`);
    if (palBtn) {
      let cls = 'pal-btn';
      if (reveal && q.pickedOptionIds.length > 0) {
        cls += q.isCorrect ? ' correct' : ' wrong';
      } else if (q.pickedOptionIds.length > 0) {
        cls += ' answered';
      }
      if (state.sessionFilter.focusedIndex === q.index) cls += ' active';
      palBtn.className = cls;
    }

    const badgesEl = document.getElementById('sessionBadges');
    if (badgesEl) {
      badgesEl.innerHTML = renderSessionBadgesHtml(s);
    }

    const fabEl = document.getElementById('openMobilePaletteBtn');
    if (fabEl) {
      fabEl.textContent = `Câu ${state.sessionFilter.focusedIndex}/${s.totalQuestions} • Bảng câu hỏi`;
    }

    const submitBtnEl = document.getElementById('submitExamBtn');
    if (submitBtnEl && isPractice && !isSubmitted) {
      submitBtnEl.classList.toggle('btn-finish-ready', s.answeredCount >= s.totalQuestions);
    }
  }

  function renderSession() {
    const s = state.currentSession;
    if (!s) return;

    const isPractice = isPracticeMode(s.mode);
    const isRevealMode = s.mode === 'practice_reveal';
    const isSubmitted = Boolean(s.submittedAt);
    const filtered = getFilteredSessionQuestions(s);
    const effectivePageSize = getEffectivePageSize(filtered.length);
    const totalPages = Math.max(1, Math.ceil(filtered.length / effectivePageSize));
    if (state.sessionFilter.page > totalPages) state.sessionFilter.page = totalPages;
    if (state.sessionFilter.page < 1) state.sessionFilter.page = 1;

    const startIdx = (state.sessionFilter.page - 1) * effectivePageSize;
    const pageItems = filtered.slice(startIdx, startIdx + effectivePageSize);

    const remainingMs = s.expiresAt ? Date.parse(s.expiresAt) - Date.now() : 0;

    const summaryBanner = isSubmitted
      ? `
        <div class="card result-summary-card">
          <div class="quiz-row" style="align-items:center;">
            <div>
              <h3 style="margin:0 0 6px;">Kết quả bài làm: <span style="color:var(--primary);">${s.score} / 10 điểm</span></h3>
              <div class="badges">
                <span class="badge badge-green">Đúng: ${s.correctCount}/${s.totalQuestions}</span>
                <span class="badge badge-red">Sai: ${s.wrongCount}</span>
                <span class="badge">Chưa làm: ${s.totalQuestions - s.answeredCount}</span>
              </div>
            </div>
            <div class="form-row">
              ${
                s.wrongCount > 0
                  ? `<button class="btn btn-danger btn-sm" id="retryWrongBtn">Làm lại ${s.wrongCount} câu sai</button>`
                  : ''
              }
              <button class="btn btn-primary btn-sm" id="backSubjectAfterSubmitBtn">Về chọn đề</button>
            </div>
          </div>
          ${
            s.chapters.length > 1
              ? `
              <div class="table-wrap" style="margin-top:12px;">
                <table>
                  <thead>
                    <tr><th>Phần / Chương</th><th>Tổng</th><th>Đúng</th><th>Sai</th></tr>
                  </thead>
                  <tbody>
                    ${s.chapters
                      .map(
                        (c) => `
                        <tr>
                          <td>${escapeHtml(c.chapterTitle)}</td>
                          <td>${c.total}</td>
                          <td>${c.correct}</td>
                          <td>${c.wrong}</td>
                        </tr>
                      `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
              : ''
          }
        </div>
      `
      : '';

    const cardsHtml =
      pageItems.length === 0
        ? '<div class="card">Không có câu hỏi nào khớp với bộ lọc hiện tại.</div>'
        : pageItems
            .map(
              (q) =>
                `<div class="card q-card" id="question-card-${q.index}">${renderQuestionCardInner(q, s)}</div>`
            )
            .join('');

    const paletteHtml = s.questions
      .map((q) => {
        const reveal = isSubmitted || (isPractice && q.pickedOptionIds.length > 0);
        let cls = 'pal-btn';
        if (reveal && q.pickedOptionIds.length > 0) {
          cls += q.isCorrect ? ' correct' : ' wrong';
        } else if (q.pickedOptionIds.length > 0) {
          cls += ' answered';
        }
        if (state.sessionFilter.focusedIndex === q.index) cls += ' active';
        return `<button class="${cls}" data-jump-index="${q.index}">${q.index}</button>`;
      })
      .join('');

    function renderPaginationBar(position) {
      if (filtered.length === 0) return '';
      const page = state.sessionFilter.page;
      const fromItem = startIdx + 1;
      const toItem = Math.min(filtered.length, startIdx + pageItems.length);
      const isCustomValue =
        state.sessionFilter.pageSize > 0 &&
        !PAGE_SIZE_PRESETS.includes(state.sessionFilter.pageSize);
      const showCustomInput =
        Boolean(state.sessionFilter.customPageSizeOpen) || isCustomValue;
      const selectValue = showCustomInput
        ? 'custom'
        : state.sessionFilter.pageSize === 0
          ? 'all'
          : String(state.sessionFilter.pageSize);
      const presetOptions = PAGE_SIZE_PRESETS.map(
        (n) =>
          `<option value="${n}" ${selectValue === String(n) ? 'selected' : ''}>${n} câu</option>`
      ).join('');

      const windowPages =
        totalPages > 1 ? buildPaginationWindow(page, totalPages) : [];
      const navHtml =
        totalPages > 1
          ? `
            <div class="pagination-nav">
              <button type="button" class="page-btn page-nav-btn" data-page="${page - 1}" data-pos="${position}" ${page <= 1 ? 'disabled' : ''}>Trước</button>
              ${windowPages
                .map((item) =>
                  item === '...'
                    ? '<span class="page-ellipsis" aria-hidden="true">...</span>'
                    : `<button type="button" class="page-btn ${item === page ? 'active' : ''}" data-page="${item}" data-pos="${position}">${item}</button>`
                )
                .join('')}
              <button type="button" class="page-btn page-nav-btn" data-page="${page + 1}" data-pos="${position}" ${page >= totalPages ? 'disabled' : ''}>Sau</button>
            </div>
          `
          : '';

      return `
        <div class="pagination-bar pagination-${position}" data-pagination-pos="${position}">
          <div class="pagination-meta">
            <span class="pagination-info">Hiển thị <strong>${fromItem}–${toItem}</strong> / ${filtered.length} câu${totalPages > 1 ? ` • Trang ${page}/${totalPages}` : ''}</span>
            <div class="pagination-size-wrap">
              <label class="pagination-size-label">Mỗi trang:</label>
              <select class="page-size-select" data-page-size-select data-pos="${position}" aria-label="Số câu mỗi trang">
                ${presetOptions}
                <option value="all" ${selectValue === 'all' ? 'selected' : ''}>Tất cả</option>
                <option value="custom" ${selectValue === 'custom' ? 'selected' : ''}>Tùy chỉnh...</option>
              </select>
              ${
                showCustomInput
                  ? `<input type="number" min="1" max="500" class="page-size-input" data-page-size-custom data-pos="${position}" value="${state.sessionFilter.pageSize > 0 ? state.sessionFilter.pageSize : 20}" aria-label="Nhập số câu mỗi trang" />
                     <button type="button" class="btn btn-outline btn-sm" data-apply-page-size data-pos="${position}">Áp dụng</button>`
                  : ''
              }
            </div>
          </div>
          ${navHtml}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="card sticky-session-bar">
        <div style="min-width:0; flex:1 1 260px;">
          <div class="session-title-clamp" style="font-weight:700;">${escapeHtml(s.subjectName)} — ${escapeHtml(s.quizTitle)}</div>
          <div class="badges" id="sessionBadges" style="margin-top:5px;">
            ${renderSessionBadgesHtml(s)}
          </div>
        </div>
        <div class="form-row session-actions">
          ${s.expiresAt && !isSubmitted ? `<span class="timer-box" id="sessionTimerBox">Còn lại: ${formatDuration(remainingMs)}</span>` : ''}
          ${
            !isSubmitted
              ? isPractice
                ? `<button class="btn btn-success btn-sm${s.answeredCount >= s.totalQuestions ? ' btn-finish-ready' : ''}" id="submitExamBtn">Hoàn thành bài</button>`
                : `<button class="btn btn-gold btn-sm" id="submitExamBtn">Nộp bài &amp; Chấm điểm</button>`
              : ''
          }
          <button class="btn btn-outline btn-sm" id="resetSessionBtn">Đặt lại bài</button>
          <button class="btn btn-outline btn-sm" id="backSubjectBtn">Đổi chế độ / Bộ đề</button>
        </div>
      </div>

      ${summaryBanner}

      <div class="card" style="margin-bottom:16px;">
        <div class="form-row">
          <input type="text" id="sessionSearchInput" placeholder="Tìm từ khóa hoặc số câu..." value="${escapeHtml(state.sessionFilter.search)}" style="flex:1; min-width:200px;" />
          <select id="sessionChapterFilter">
            <option value="all">Tất cả phần (${s.totalQuestions})</option>
            ${s.chapters
              .map(
                (c) =>
                  `<option value="${c.chapterId}" ${String(c.chapterId) === state.sessionFilter.chapterId ? 'selected' : ''}>${escapeHtml(c.chapterTitle)} (${c.total})</option>`
              )
              .join('')}
          </select>
          <label class="muted"><input type="checkbox" id="filterUnanswered" ${state.sessionFilter.onlyUnanswered ? 'checked' : ''} /> Chưa làm</label>
          <label class="muted"><input type="checkbox" id="filterWrong" ${state.sessionFilter.onlyWrong ? 'checked' : ''} /> Chỉ hiện câu sai</label>
          ${
            isRevealMode && !isSubmitted
              ? `<button type="button" class="btn btn-outline btn-sm" id="toggleRevealAllBtn">Hiện tất cả đáp án</button>`
              : ''
          }
        </div>
      </div>

      <div class="session-layout">
        <div>
          <div id="sessionQuestionsTop"></div>
          ${renderPaginationBar('top')}
          ${cardsHtml}
          ${renderPaginationBar('bottom')}
        </div>
        <div class="palette-backdrop ${state.mobilePaletteOpen ? 'open' : ''}" id="paletteBackdrop"></div>
        <aside class="card palette-card ${state.mobilePaletteOpen ? 'open' : ''}">
          <div class="palette-header">
            <div style="font-weight:700;">Danh sách câu hỏi</div>
            <button class="btn btn-outline btn-sm mobile-only-close" id="closeMobilePaletteBtn">Đóng</button>
          </div>
          <div class="palette-grid">${paletteHtml}</div>
          <p class="muted" style="margin:10px 0 0; font-size:0.78rem;">Mẹo: Dùng phím 1–4 (hoặc A–D) để chọn nhanh đáp án cho câu đang chọn.</p>
        </aside>
        <button class="btn btn-primary mobile-palette-fab" id="openMobilePaletteBtn">
          Câu ${state.sessionFilter.focusedIndex}/${s.totalQuestions} • Bảng câu hỏi
        </button>
      </div>
    `;

    document.getElementById('backSubjectBtn').onclick = () => loadSubject(s.subjectSlug);

    const resetSessionBtn = document.getElementById('resetSessionBtn');
    if (resetSessionBtn) {
      resetSessionBtn.onclick = async () => {
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Làm lại',
          title: 'Đặt lại bài làm',
          message: 'Xóa toàn bộ đáp án đã chọn trong ca thi / lần làm bài này để làm lại từ đầu?',
          confirmText: 'Đặt lại bài',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          state.currentSession = await api('/api/session/reset', {
            method: 'POST',
          });
          state.pendingMulti = {};
          state.revealedQuestions = new Set();
          state.sessionFilter.focusedIndex = 1;
          state.sessionFilter.page = 1;
          state.sessionFilter.onlyWrong = false;
          state.sessionFilter.onlyUnanswered = false;
          startSessionTimer();
          render();
          showToast('success', 'Đã đặt lại bài làm từ đầu.');
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }
    const backAfterSubmit = document.getElementById('backSubjectAfterSubmitBtn');
    if (backAfterSubmit) backAfterSubmit.onclick = () => loadSubject(s.subjectSlug);

    const retryWrongBtn = document.getElementById('retryWrongBtn');
    if (retryWrongBtn) {
      retryWrongBtn.onclick = () => {
        const wrongIds = s.questions
          .filter((q) => q.isCorrect === false)
          .map((q) => q.questionId);
        startSession({
          quizId: s.quizId || undefined,
          subjectSlug: s.subjectSlug,
          questionIds: wrongIds,
          mode: 'practice',
          shuffleQuestions: true,
          shuffleOptions: s.shuffleOptions,
        });
      };
    }

    const submitBtn = document.getElementById('submitExamBtn');
    if (submitBtn) {
      submitBtn.onclick = async () => {
        const unanswered = s.totalQuestions - s.answeredCount;
        if (unanswered > 0) {
          const confirmed = await window.QuizDialog.confirm({
            tone: isPractice ? 'success' : 'warning',
            badge: isPractice ? 'Chốt phiên' : 'Nộp bài',
            title: isPractice ? 'Hoàn thành phiên ôn tập' : 'Xác nhận nộp bài thi',
            message: isPractice
              ? `Bạn còn ${unanswered} câu chưa làm. Xác nhận hoàn thành và chốt điểm phiên ôn tập này?`
              : `Bạn còn ${unanswered} câu chưa chọn đáp án. Xác nhận nộp bài ngay?`,
            confirmText: isPractice ? 'Hoàn thành bài' : 'Nộp bài',
            cancelText: 'Quay lại làm tiếp',
          });
          if (!confirmed) return;
        }
        try {
          state.currentSession = await api('/api/session/submit', {
            method: 'POST',
          });
          clearTimer();
          render();
          showToast(
            'success',
            isPractice
              ? 'Đã hoàn thành và chốt điểm phiên ôn tập.'
              : 'Đã nộp bài & chấm điểm.'
          );
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }

    document.getElementById('sessionSearchInput').oninput = (e) => {
      state.sessionFilter.search = e.target.value;
      state.sessionFilter.page = 1;
      render();
      const input = document.getElementById('sessionSearchInput');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    };
    document.getElementById('sessionChapterFilter').onchange = (e) => {
      state.sessionFilter.chapterId = e.target.value;
      state.sessionFilter.page = 1;
      render();
    };
    document.getElementById('filterUnanswered').onchange = (e) => {
      state.sessionFilter.onlyUnanswered = e.target.checked;
      state.sessionFilter.page = 1;
      render();
    };
    document.getElementById('filterWrong').onchange = (e) => {
      state.sessionFilter.onlyWrong = e.target.checked;
      state.sessionFilter.page = 1;
      render();
    };

    const toggleRevealAllBtn = document.getElementById('toggleRevealAllBtn');
    if (toggleRevealAllBtn) {
      syncRevealAllBtn(s);
      toggleRevealAllBtn.onclick = () => {
        const unpicked = s.questions.filter((q) => q.pickedOptionIds.length === 0);
        const allRevealed =
          unpicked.length > 0 &&
          unpicked.every((q) => state.revealedQuestions.has(q.questionId));
        if (allRevealed) {
          state.revealedQuestions.clear();
        } else {
          for (const q of unpicked) {
            state.revealedQuestions.add(q.questionId);
          }
        }
        render();
      };
    }

    bindCardInteractions(root, s);

    function applyPageSizeChange(newSize) {
      const oldEffSize = getEffectivePageSize(filtered.length);
      const oldStartIdx = (state.sessionFilter.page - 1) * oldEffSize;
      state.sessionFilter.pageSize = newSize;
      state.sessionFilter.customPageSizeOpen = false;
      savePageSize(newSize);
      state.sessionFilter.page =
        newSize === 0 ? 1 : Math.floor(oldStartIdx / newSize) + 1;
      render();
    }

    root.querySelectorAll('[data-page-size-select]').forEach((sel) => {
      sel.onchange = (e) => {
        const val = e.target.value;
        const pos = sel.getAttribute('data-pos') || 'top';
        if (val === 'custom') {
          state.sessionFilter.customPageSizeOpen = true;
          render();
          const input = root.querySelector(
            `[data-page-size-custom][data-pos="${pos}"]`
          );
          if (input) {
            input.focus();
            input.select();
          }
          return;
        }
        if (val === 'all') {
          applyPageSizeChange(0);
          return;
        }
        const parsed = Number.parseInt(val, 10);
        if (Number.isInteger(parsed) && parsed >= 1) {
          applyPageSizeChange(Math.min(500, parsed));
        }
      };
    });

    function commitCustomPageSize(pos) {
      const input = root.querySelector(
        `[data-page-size-custom][data-pos="${pos}"]`
      );
      if (!input) return;
      const parsed = Number.parseInt(String(input.value || '').trim(), 10);
      if (!Number.isInteger(parsed) || parsed < 1) {
        showToast('error', 'Vui lòng nhập số câu hợp lệ từ 1 đến 500.');
        return;
      }
      applyPageSizeChange(Math.min(500, Math.max(1, parsed)));
    }

    root.querySelectorAll('[data-apply-page-size]').forEach((btn) => {
      btn.onclick = () => {
        commitCustomPageSize(btn.getAttribute('data-pos') || 'top');
      };
    });

    root.querySelectorAll('[data-page-size-custom]').forEach((input) => {
      input.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitCustomPageSize(input.getAttribute('data-pos') || 'top');
        }
      };
    });

    root.querySelectorAll('[data-page]').forEach((btn) => {
      btn.onclick = () => {
        if (btn.disabled) return;
        const targetPage = Number(btn.getAttribute('data-page'));
        if (!Number.isInteger(targetPage) || targetPage < 1 || targetPage > totalPages) {
          return;
        }
        const pos = btn.getAttribute('data-pos') || 'bottom';
        state.sessionFilter.page = targetPage;
        render();
        const topEl = document.getElementById('sessionQuestionsTop');
        if (!topEl) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const stickyOffset = getSessionStickyOffset();
        const rect = topEl.getBoundingClientRect();
        if (
          pos === 'top' &&
          rect.top >= stickyOffset &&
          rect.top <= window.innerHeight * 0.75
        ) {
          return;
        }
        const rawTargetY = Math.max(
          0,
          window.scrollY + rect.top - stickyOffset
        );
        const targetY =
          pos === 'bottom' && !isSubmitted && rawTargetY <= 140
            ? 0
            : rawTargetY;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      };
    });

    const openPaletteBtn = document.getElementById('openMobilePaletteBtn');
    if (openPaletteBtn) {
      openPaletteBtn.onclick = () => {
        state.mobilePaletteOpen = true;
        render();
      };
    }

    const closePaletteBtn = document.getElementById('closeMobilePaletteBtn');
    if (closePaletteBtn) {
      closePaletteBtn.onclick = () => {
        state.mobilePaletteOpen = false;
        render();
      };
    }

    const paletteBackdrop = document.getElementById('paletteBackdrop');
    if (paletteBackdrop) {
      paletteBackdrop.onclick = () => {
        state.mobilePaletteOpen = false;
        render();
      };
    }

    root.querySelectorAll('[data-jump-index]').forEach((btn) => {
      btn.onclick = () => {
        const targetIdx = Number(btn.getAttribute('data-jump-index'));
        state.mobilePaletteOpen = false;
        state.sessionFilter.focusedIndex = targetIdx;
        state.sessionFilter.search = '';
        state.sessionFilter.onlyWrong = false;
        state.sessionFilter.onlyUnanswered = false;
        state.sessionFilter.chapterId = 'all';
        const pos = s.questions.findIndex((q) => q.index === targetIdx);
        if (pos !== -1) {
          const effSize = getEffectivePageSize(s.questions.length);
          state.sessionFilter.page = Math.floor(pos / effSize) + 1;
        }
        render();
        const card = document.getElementById(`question-card-${targetIdx}`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });
  }

  async function handleAnswerSubmit(questionId, selectedOptionIds) {
    const s = state.currentSession;
    if (!s || s.submittedAt) return;

    const q = s.questions.find((x) => x.questionId === questionId);
    const isPractice = isPracticeMode(s.mode);

    // Optimistic immediate UI update (0ms green/red highlight without full-page re-render)
    if (q) {
      const wasUnanswered = q.pickedOptionIds.length === 0;
      q.pickedOptionIds = [...selectedOptionIds];
      if (wasUnanswered) s.answeredCount += 1;

      if (isPractice && Array.isArray(q.correctOptionIds)) {
        q.isCorrect = sameOptionSet(selectedOptionIds, q.correctOptionIds);
        s.correctCount = s.questions.filter((x) => x.isCorrect === true).length;
        s.wrongCount = s.questions.filter((x) => x.isCorrect === false).length;
      }

      updateSingleQuestionDom(q, s);
    }

    try {
      const res = await api('/api/session/answer', {
        method: 'POST',
        body: JSON.stringify({ questionId, selectedOptionIds }),
      });

      if (q && sameOptionSet(q.pickedOptionIds, selectedOptionIds)) {
        q.pickedOptionIds = res.pickedOptionIds;
        if ('isCorrect' in res) {
          const prevOk = q.isCorrect;
          q.isCorrect = res.isCorrect;
          q.correctOptionIds = res.correctOptionIds;
          q.refMd = res.refMd;

          if (prevOk !== res.isCorrect) {
            s.correctCount = s.questions.filter((x) => x.isCorrect === true).length;
            s.wrongCount = s.questions.filter((x) => x.isCorrect === false).length;
            updateSingleQuestionDom(q, s);
          }
        }
      }
    } catch (err) {
      showToast('error', err.message);
      await loadCurrentSession({ preserveFilter: true });
    }
  }

  function renderAdmin() {
    if (!state.admin.authenticated) {
      root.innerHTML = `
        <div class="card" style="max-width:440px; margin:30px auto;">
          <h2 style="margin-top:0;">Đăng nhập Quản trị (Admin)</h2>
          <p class="muted">Đăng nhập để đồng bộ thư mục <code>quiz_doc/</code>, thêm môn học, upload file Markdown và chỉnh sửa câu hỏi.</p>
          <form id="adminLoginForm">
            <div class="form-group">
              <label>Tên đăng nhập</label>
              <input type="text" id="adminUsername" value="admin" style="width:100%;" required />
            </div>
            <div class="form-group">
              <label>Mật khẩu</label>
              <input type="password" id="adminPassword" placeholder="Mặc định: admin123" style="width:100%;" required />
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Đăng nhập</button>
          </form>
        </div>
      `;

      document.getElementById('adminLoginForm').onsubmit = async (e) => {
        e.preventDefault();
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        try {
          await api('/api/admin/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
          });
          showToast('success', 'Đăng nhập Admin thành công.');
          await openAdmin();
        } catch (err) {
          showToast('error', err.message);
        }
      };
      return;
    }

    const subjOptions = state.subjects
      .map((s) => `<option value="${escapeHtml(s.slug)}">${escapeHtml(s.name)} (${s.quizCount} đề)</option>`)
      .join('');

    let tabBody = '';

    if (state.admin.tab === 'upload') {
      const p = state.admin.preview;
      const previewHtml = p
        ? `
          <div class="card card-subtle" style="margin-top:16px;">
            <h3 style="margin-top:0;">Kết quả kiểm tra (Preview): ${escapeHtml(p.title)}</h3>
            <div class="badges" style="margin-bottom:10px;">
              <span class="badge badge-blue">${p.totalQuestions} câu hỏi</span>
              <span class="badge">${p.chapters.length} phần/chương</span>
              <span class="badge ${p.canPublish ? 'badge-green' : 'badge-red'}">
                ${p.canPublish ? 'Hợp lệ — Sẵn sàng Publish' : 'Còn lỗi — Chưa thể Publish'}
              </span>
            </div>
            ${
              p.issues.length > 0
                ? `<div class="alert ${p.canPublish ? 'alert-warning' : 'alert-error'}">
                    <strong>Cảnh báo / Lỗi (${p.issues.length}):</strong>
                    <ul style="margin:6px 0 0 18px;">
                      ${p.issues.slice(0, 15).map((iss) => `<li>${escapeHtml(iss.message)}</li>`).join('')}
                    </ul>
                  </div>`
                : ''
            }
            <div style="max-height:320px; overflow-y:auto; display:flex; flex-direction:column; gap:8px;">
              ${p.previewQuestions
                .slice(0, 10)
                .map(
                  (pq) => `
                  <div class="card" style="padding:10px;">
                    <div class="muted">Câu ${pq.num} • ${escapeHtml(pq.chapterTitle)} • Đáp án đúng: <strong>${escapeHtml(pq.correctOrigKeys.join(', '))}</strong></div>
                    <div style="margin-top:4px;">${renderMarkdown(pq.stemMd)}</div>
                  </div>
                `
                )
                .join('')}
            </div>
            ${
              p.canPublish
                ? `<button class="btn btn-primary" id="publishQuizBtn" style="margin-top:12px;">Publish bộ đề vào môn học</button>`
                : ''
            }
          </div>
        `
        : '';

      tabBody = `
        <div class="card">
          <h3 style="margin-top:0;">Upload / Cập nhật bộ đề Markdown theo môn</h3>
          <div class="form-row" style="margin-bottom:12px;">
            <div style="flex:1; min-width:220px;">
              <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:4px;">Chọn môn học</label>
              <select id="uploadSubjectSlug" style="width:100%;">${subjOptions}</select>
            </div>
            <div style="flex:1; min-width:220px;">
              <label style="display:block; font-weight:600; font-size:0.86rem; margin-bottom:4px;">Tên file (.md)</label>
              <input type="text" id="uploadFilename" value="bo-de-moi.md" style="width:100%;" />
            </div>
          </div>
          <div class="form-group">
            <label>Chọn file .md từ máy (hoặc dán nội dung bên dưới)</label>
            <input type="file" id="uploadFileInput" accept=".md,.markdown,.txt" />
          </div>
          <div class="form-group">
            <label>Nội dung Markdown</label>
            <textarea id="uploadMdContent" rows="12" placeholder="# Tên bộ đề&#10;&#10;### Câu 1&#10;Nội dung câu hỏi...&#10;- A. Lựa chọn A&#10;- **B. Lựa chọn B**&#10;&#10;> **Đáp án đúng:** **B.** Lựa chọn B"></textarea>
          </div>
          <div class="form-row">
            <button class="btn btn-primary" id="previewUploadBtn">Preview &amp; Kiểm tra lỗi</button>
          </div>
          ${previewHtml}
        </div>
      `;
    } else if (state.admin.tab === 'sync') {
      const rep = state.admin.syncReport;
      tabBody = `
        <div class="card">
          <h3 style="margin-top:0;">Quản lý Môn học &amp; Đồng bộ từ thư mục <code>quiz_doc/</code></h3>
          <div class="form-row" style="margin-bottom:16px;">
            <input type="text" id="newSubjectName" placeholder="Tên môn học mới (VD: Mạng máy tính)..." style="flex:1; min-width:240px;" />
            <button class="btn btn-outline" id="createSubjectBtn">+ Tạo môn học</button>
            <button class="btn btn-primary" id="runSyncBtn">Đồng bộ toàn bộ quiz_doc/</button>
          </div>
          ${
            rep
              ? `
                <div class="alert alert-success">
                  Môn học: <strong>${rep.subjectsTotal}</strong> (mới: ${rep.subjectsCreated}) |
                  Bộ đề: <strong>${rep.quizzesProcessed}</strong> (mới: ${rep.quizzesCreated}, cập nhật: ${rep.quizzesUpdated}, không đổi: ${rep.quizzesUnchanged}, lỗi: ${rep.quizzesFailed}) |
                  Tổng câu hỏi: <strong>${rep.questionsTotal}</strong>
                </div>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Môn</th><th>Bộ đề</th><th>Trạng thái</th><th>Số câu</th></tr></thead>
                    <tbody>
                      ${rep.details
                        .map(
                          (d) => `
                          <tr>
                            <td>${escapeHtml(d.subjectName)}</td>
                            <td>${escapeHtml(d.title)}</td>
                            <td><span class="badge">${escapeHtml(d.status)}</span></td>
                            <td>${d.totalQuestions}</td>
                          </tr>
                        `
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>
              `
              : '<p class="muted">Nhấn "Đồng bộ toàn bộ quiz_doc/" để quét các file Markdown mới hoặc vừa chỉnh sửa trong thư mục <code>quiz_doc/</code>.</p>'
          }
        </div>
      `;
    } else if (state.admin.tab === 'edit') {
      tabBody = `
        <div class="card">
          <h3 style="margin-top:0;">Sửa nhanh câu hỏi</h3>
          <div class="form-row" style="margin-bottom:14px;">
            <select id="editSubjectSelect">${subjOptions}</select>
            <select id="editQuizSelect"><option value="">-- Chọn bộ đề --</option></select>
            <input type="text" id="editSearchInput" placeholder="Tìm số câu hoặc từ khóa..." style="flex:1;" />
            <button class="btn btn-primary btn-sm" id="loadEditQuestionsBtn">Tải câu hỏi</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${state.admin.editQuestions
              .slice(0, 40)
              .map(
                (q) => `
                <div class="card card-subtle" style="padding:12px;">
                  <div class="quiz-row">
                    <div style="flex:1;">
                      <div class="muted">Câu ${q.num} • ${escapeHtml(q.chapterTitle)}</div>
                      <div>${renderMarkdown(q.stemMd)}</div>
                    </div>
                    <button class="btn btn-outline btn-sm" data-edit-q="${q.id}">Sửa câu này</button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    const editModalHtml = state.admin.editingQuestion
      ? (() => {
          const eq = state.admin.editingQuestion;
          return `
            <div class="modal-backdrop">
              <div class="modal-card">
                <h3 style="margin-top:0;">Chỉnh sửa Câu ${eq.num}</h3>
                <div class="form-group">
                  <label>Nội dung câu hỏi (Markdown / LaTeX / Code)</label>
                  <textarea id="modalStemMd" rows="4">${escapeHtml(eq.stemMd)}</textarea>
                </div>
                ${eq.options
                  .map(
                    (o, idx) => `
                    <div class="form-group">
                      <label>
                        <input type="checkbox" class="modal-correct-check" value="${escapeHtml(o.id)}" ${eq.correctOptionIds.includes(o.id) ? 'checked' : ''} />
                        Phương án ${escapeHtml(o.origKey)} (tick nếu là đáp án đúng)
                      </label>
                      <input type="text" class="modal-opt-input" data-opt-idx="${idx}" value="${escapeHtml(o.textMd)}" style="width:100%;" />
                    </div>
                  `
                  )
                  .join('')}
                <div class="form-group">
                  <label>Căn cứ / Giải thích</label>
                  <textarea id="modalRefMd" rows="2">${escapeHtml(eq.refMd || '')}</textarea>
                </div>
                <div class="form-row">
                  <button class="btn btn-primary" id="saveEditQuestionBtn">Lưu thay đổi</button>
                  <button class="btn btn-outline" id="closeEditModalBtn">Hủy</button>
                </div>
              </div>
            </div>
          `;
        })()
      : '';

    root.innerHTML = `
      <div class="section-header" style="margin-top:0;">
        <div>
          <h2>Trang Quản Trị (${escapeHtml(state.admin.username)})</h2>
        </div>
        <div class="form-row">
          <button class="btn btn-outline btn-sm" id="adminBackHomeBtn">← Trang chủ</button>
          <button class="btn btn-danger btn-sm" id="adminLogoutBtn">Đăng xuất</button>
        </div>
      </div>

      <div class="tabs">
        <button class="btn ${state.admin.tab === 'upload' ? 'btn-primary' : 'btn-outline'} btn-sm" data-admin-tab="upload">Upload / Preview đề .md</button>
        <button class="btn ${state.admin.tab === 'sync' ? 'btn-primary' : 'btn-outline'} btn-sm" data-admin-tab="sync">Môn học &amp; Sync quiz_doc/</button>
        <button class="btn ${state.admin.tab === 'edit' ? 'btn-primary' : 'btn-outline'} btn-sm" data-admin-tab="edit">Sửa nhanh câu hỏi</button>
      </div>

      ${tabBody}
      ${editModalHtml}
    `;

    document.getElementById('adminBackHomeBtn').onclick = loadHome;
    document.getElementById('adminLogoutBtn').onclick = async () => {
      await api('/api/admin/logout', { method: 'POST' });
      state.admin.authenticated = false;
      render();
    };

    root.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.admin.tab = btn.getAttribute('data-admin-tab');
        render();
      };
    });

    if (state.admin.tab === 'upload') {
      const fileInput = document.getElementById('uploadFileInput');
      const filenameInput = document.getElementById('uploadFilename');
      const contentArea = document.getElementById('uploadMdContent');

      fileInput.onchange = async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        filenameInput.value = file.name;
        contentArea.value = await file.text();
      };

      document.getElementById('previewUploadBtn').onclick = async () => {
        try {
          const preview = await api('/api/admin/quizzes/preview', {
            method: 'POST',
            body: JSON.stringify({
              filename: filenameInput.value,
              content: contentArea.value,
            }),
          });
          state.admin.preview = {
            ...preview,
            _filename: filenameInput.value,
            _content: contentArea.value,
            _subjectSlug: document.getElementById('uploadSubjectSlug').value,
          };
          render();
        } catch (err) {
          showToast('error', err.message);
        }
      };

      const pubBtn = document.getElementById('publishQuizBtn');
      if (pubBtn && state.admin.preview) {
        pubBtn.onclick = async () => {
          try {
            const p = state.admin.preview;
            const res = await api('/api/admin/quizzes/publish', {
              method: 'POST',
              body: JSON.stringify({
                subjectSlug: p._subjectSlug,
                filename: p._filename,
                content: p._content,
                saveToDisk: true,
              }),
            });
            showToast(
              'success',
              `Đã publish "${res.title}" (${res.totalQuestions} câu) thành công!`
            );
            state.admin.preview = null;
            const subjRes = await api('/api/subjects');
            state.subjects = subjRes.subjects || [];
            render();
          } catch (err) {
            showToast('error', err.message);
          }
        };
      }
    }

    if (state.admin.tab === 'sync') {
      document.getElementById('createSubjectBtn').onclick = async () => {
        const name = document.getElementById('newSubjectName').value.trim();
        if (!name) return;
        try {
          await api('/api/admin/subjects', {
            method: 'POST',
            body: JSON.stringify({ name }),
          });
          const subjRes = await api('/api/subjects');
          state.subjects = subjRes.subjects || [];
          render();
          showToast('success', `Đã tạo môn "${name}".`);
        } catch (err) {
          showToast('error', err.message);
        }
      };

      document.getElementById('runSyncBtn').onclick = async () => {
        try {
          const rep = await api('/api/admin/sync', { method: 'POST' });
          state.admin.syncReport = rep;
          const subjRes = await api('/api/subjects');
          state.subjects = subjRes.subjects || [];
          render();
          showToast('success', `Đồng bộ xong: ${rep.questionsTotal} câu hỏi.`);
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }

    if (state.admin.tab === 'edit') {
      const subjSel = document.getElementById('editSubjectSelect');
      const quizSel = document.getElementById('editQuizSelect');

      async function populateQuizzesForEdit(slug) {
        if (!slug) return;
        const data = await api(`/api/subjects/${encodeURIComponent(slug)}/quizzes`);
        quizSel.innerHTML = data.quizzes
          .map(
            (q) =>
              `<option value="${q.id}" ${state.admin.editQuizId === q.id ? 'selected' : ''}>${escapeHtml(q.title)} (${q.totalQuestions} câu)</option>`
          )
          .join('');
        if (data.quizzes.length > 0 && !state.admin.editQuizId) {
          state.admin.editQuizId = data.quizzes[0].id;
        }
      }

      subjSel.onchange = () => {
        state.admin.editQuizId = null;
        populateQuizzesForEdit(subjSel.value);
      };
      populateQuizzesForEdit(subjSel.value);

      document.getElementById('loadEditQuestionsBtn').onclick = async () => {
        const qid = quizSel.value;
        if (!qid) return;
        state.admin.editQuizId = Number(qid);
        const search = document.getElementById('editSearchInput').value.trim();
        const res = await api('/api/admin/questions/search', {
          method: 'POST',
          body: JSON.stringify({ quizId: Number(qid), q: search }),
        });
        state.admin.editQuestions = res.questions || [];
        render();
      };

      root.querySelectorAll('[data-edit-q]').forEach((btn) => {
        btn.onclick = () => {
          const qid = Number(btn.getAttribute('data-edit-q'));
          state.admin.editingQuestion = state.admin.editQuestions.find(
            (q) => q.id === qid
          );
          render();
        };
      });
    }

    if (state.admin.editingQuestion) {
      document.getElementById('closeEditModalBtn').onclick = () => {
        state.admin.editingQuestion = null;
        render();
      };
      document.getElementById('saveEditQuestionBtn').onclick = async () => {
        const eq = state.admin.editingQuestion;
        const stemMd = document.getElementById('modalStemMd').value;
        const refMd = document.getElementById('modalRefMd').value;
        const nextOptions = eq.options.map((o, idx) => {
          const inp = root.querySelector(`.modal-opt-input[data-opt-idx="${idx}"]`);
          return { ...o, textMd: inp ? inp.value : o.textMd };
        });
        const nextCorrectIds = Array.from(
          root.querySelectorAll('.modal-correct-check:checked')
        ).map((el) => el.value);

        try {
          const res = await api('/api/admin/questions/update', {
            method: 'POST',
            body: JSON.stringify({
              questionId: eq.id,
              stemMd,
              options: nextOptions,
              correctOptionIds: nextCorrectIds,
              refMd,
            }),
          });
          const idx = state.admin.editQuestions.findIndex((q) => q.id === eq.id);
          if (idx !== -1) {
            state.admin.editQuestions[idx] = {
              ...state.admin.editQuestions[idx],
              ...res.question,
            };
          }
          state.admin.editingQuestion = null;
          render();
          showToast(
            'success',
            res.fileSynced
              ? `Đã cập nhật Câu ${eq.num} (đồng bộ cả DB và file .md).`
              : `Đã cập nhật Câu ${eq.num} trong DB.`
          );
        } catch (err) {
          showToast('error', err.message);
        }
      };
    }
  }

  function renderTimeline() {
    if (!state.timelineData || !window.PartyHistoryTimeline) {
      root.innerHTML = `<div class="card">Đang tải Timeline Lịch sử Đảng...</div>`;
      return;
    }
    root.innerHTML = `
      <div id="timelineRoot"></div>
    `;
    const container = document.getElementById('timelineRoot');
    window.PartyHistoryTimeline.renderTimelineView(container, state.timelineData, {
      initialTab: state.timelineInitialTab,
      onBackToSubject: () => loadSubject(TIMELINE_SUBJECT_SLUG),
      onBackHome: loadHome,
      onStartPractice: async (questionIds, mode) => {
        try {
          await startSession({
            subjectSlug: TIMELINE_SUBJECT_SLUG,
            questionIds,
            limit: 25,
            mode: mode === 'practice_reveal' ? 'practice_reveal' : 'practice',
            shuffleQuestions: true,
            shuffleOptions: true,
          });
        } catch (err) {
          showToast('error', err.message);
        }
      },
    });
  }

  function renderSqlLab() {
    if (!state.sqlLabData || !window.SqlPracticeLab) {
      root.innerHTML = `<div class="card">Đang tải phòng thực hành SQL Server...</div>`;
      return;
    }
    root.innerHTML = `
      <div id="sqlLabRoot"></div>
    `;
    const container = document.getElementById('sqlLabRoot');
    window.SqlPracticeLab.renderSqlLabView(container, state.sqlLabData, {
      onBackToSubject: () => loadSubject(SQL_LAB_SUBJECT_SLUG),
      onRun: (payload) =>
        api('/api/sql-lab/run', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      onSubmit: (payload) =>
        api('/api/sql-lab/submit', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      onProbeMssql: () =>
        api('/api/sql-lab/engine/probe', {
          method: 'POST',
          body: JSON.stringify({}),
        }),
      onResetProgress: () =>
        api('/api/sql-lab/progress', {
          method: 'DELETE',
        }),
      onToast: (type, msg) => showToast(type, msg),
    });
  }

  function renderAudioReview() {
    if (!state.audioReviewData || !window.QuizAudioReview) {
      root.innerHTML = `<div class="card">Đang tải thư viện Audio ôn tập...</div>`;
      return;
    }
    root.innerHTML = `<div id="audioReviewRoot"></div>`;
    const container = document.getElementById('audioReviewRoot');
    window.QuizAudioReview.renderAudioReviewView(container, state.audioReviewData, {
      onBackToSubject: () => loadSubject(AUDIO_REVIEW_SUBJECT_SLUG),
      onToggleMastered: (itemId) =>
        api('/api/audio-review/mastered', {
          method: 'POST',
          body: JSON.stringify({
            subjectSlug: AUDIO_REVIEW_SUBJECT_SLUG,
            itemId,
          }),
        }),
      onRecordPlay: (itemId) =>
        api('/api/audio-review/played', {
          method: 'POST',
          body: JSON.stringify({
            subjectSlug: AUDIO_REVIEW_SUBJECT_SLUG,
            itemId,
          }),
        }),
      onResetProgress: () =>
        api('/api/audio-review/reset', {
          method: 'POST',
          body: JSON.stringify({ subjectSlug: AUDIO_REVIEW_SUBJECT_SLUG }),
        }),
      onPreviewImage: (src, alt) => openImageLightbox(src, alt),
      onToast: showToast,
    });
  }

  function syncSessionStickyMetrics() {
    const rootStyle = document.documentElement.style;
    const stickyBar = root ? root.querySelector('.sticky-session-bar') : null;
    if (!stickyBar) {
      rootStyle.removeProperty('--session-sticky-top');
      return;
    }
    const topbar = document.querySelector('.topbar');
    const topbarH = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 56;
    const stickyGap = window.innerWidth <= 640 ? 6 : 10;
    const barH = Math.ceil(stickyBar.offsetHeight || 96);
    rootStyle.setProperty('--session-sticky-top', `${topbarH + stickyGap + barH + 16}px`);
  }

  function renderTasks() {
    if (!state.tasksData || !window.QuizTasks) {
      root.innerHTML = `<div class="card">Đang tải Lịch học &amp; Task ôn tập...</div>`;
      return;
    }
    root.innerHTML = `<div id="tasksRoot"></div>`;
    const container = document.getElementById('tasksRoot');
    window.QuizTasks.renderTasksView(container, state.tasksData, {
      subjects: state.subjects || [],
      onChangeRange: async (from, to) => {
        try {
          await fetchTasksOverview({ from, to });
          render();
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onCreateTask: async (body) => {
        try {
          const res = await api('/api/tasks/create', {
            method: 'POST',
            body: JSON.stringify(body),
          });
          await fetchTasksOverview();
          render();
          showToast(
            'success',
            res.createdCount > 1
              ? `Đã tạo ${res.createdCount} task vào lịch ôn tập.`
              : 'Đã thêm task mới vào lịch.'
          );
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onUpdateTask: async (body) => {
        try {
          await api('/api/tasks/update', {
            method: 'POST',
            body: JSON.stringify(body),
          });
          await fetchTasksOverview();
          render();
          showToast('success', 'Đã cập nhật task.');
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onToggleTask: async (id, isCompleted) => {
        try {
          const res = await api('/api/tasks/toggle', {
            method: 'POST',
            body: JSON.stringify(
              typeof isCompleted === 'boolean' ? { id, isCompleted } : { id }
            ),
          });
          await fetchTasksOverview();
          render();
          if (res.followUpTask) {
            showToast('success', 'Đã xong! Tự động nhắc ôn tập lại vào ngày mai.');
          } else if (res.task && res.task.isCompleted) {
            showToast('success', 'Đã đánh dấu hoàn thành task.');
          } else {
            showToast('info', 'Đã mở lại task.');
          }
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onDeleteTask: async (id) => {
        try {
          await api('/api/tasks/delete', {
            method: 'POST',
            body: JSON.stringify({ id }),
          });
          await fetchTasksOverview();
          render();
          showToast('success', 'Đã xóa task khỏi lịch.');
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onScheduleReview: async (item) => {
        try {
          const res = await api('/api/tasks/schedule-review', {
            method: 'POST',
            body: JSON.stringify({
              title: item.title,
              description: item.subtitle,
              subjectSlug: item.subjectSlug,
              quizId: item.quizId,
              sourceSessionId: item.sourceSessionId,
              sourceTaskId: item.sourceTaskId,
              allDay: true,
            }),
          });
          await fetchTasksOverview();
          render();
          showToast(
            'success',
            res.alreadyExists
              ? 'Nhắc nhở ôn tập này đã có trong lịch hôm nay.'
              : 'Đã đưa bài ôn tập vào lịch hôm nay.'
          );
        } catch (err) {
          showToast('error', err.message);
        }
      },
      onOpenSubject: (slug) => loadSubject(slug),
      onOpenSession: (sessionId) => loadSession(sessionId),
      onStartWrongReview: async (subjectSlug, quizId) => {
        try {
          await startSession({
            subjectSlug,
            quizId: quizId || undefined,
            mode: 'wrong_review',
            wrongScope: 'current',
            shuffleQuestions: true,
            shuffleOptions: true,
          });
        } catch (err) {
          showToast('warning', err.message);
          if (subjectSlug) await loadSubject(subjectSlug);
        }
      },
      onToast: showToast,
    });
  }

  function render() {
    updateNavbarFlame();
    if (state.view === 'home') renderHome();
    else if (state.view === 'subject') renderSubject();
    else if (state.view === 'timeline') renderTimeline();
    else if (state.view === 'sql-lab') renderSqlLab();
    else if (state.view === 'audio-review') renderAudioReview();
    else if (state.view === 'session') renderSession();
    else if (state.view === 'checkins') renderCheckins();
    else if (state.view === 'tasks') renderTasks();
    else if (state.view === 'media') renderMedia();
    else if (state.view === 'admin') renderAdmin();
    syncSessionStickyMetrics();
    if (state.view === 'session' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(syncSessionStickyMetrics);
    }
  }

  window.addEventListener('resize', () => {
    if (state.view === 'session') {
      syncSessionStickyMetrics();
    }
  });

  // Keyboard shortcuts during quiz session & timeline
  document.addEventListener('keydown', (e) => {
    if (window.QuizDialog && window.QuizDialog.isOpen()) return;
    const lightbox = document.getElementById('imgLightbox');
    if (e.key === 'Escape' && lightbox) {
      closeImageLightbox();
      return;
    }
    if (lightbox) return;

    if (state.view === 'timeline' && window.PartyHistoryTimeline) {
      window.PartyHistoryTimeline.handleKeydown(e);
      return;
    }

    if (state.view !== 'session' || !state.currentSession || state.currentSession.submittedAt) {
      return;
    }
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const s = state.currentSession;
    const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
    const lower = e.key.toLowerCase();

    if (lower in keyMap) {
      const q = s.questions.find((x) => x.index === state.sessionFilter.focusedIndex);
      if (q && q.questionType === 'single' && q.options[keyMap[lower]]) {
        handleAnswerSubmit(q.questionId, [q.options[keyMap[lower]].optionId]);
      }
    } else if (e.key === 'ArrowRight') {
      if (state.sessionFilter.focusedIndex < s.totalQuestions) {
        state.sessionFilter.focusedIndex += 1;
        syncFocusedQuestionPage(s);
        render();
      }
    } else if (e.key === 'ArrowLeft') {
      if (state.sessionFilter.focusedIndex > 1) {
        state.sessionFilter.focusedIndex -= 1;
        syncFocusedQuestionPage(s);
        render();
      }
    }
  });

  const settingsWrap = document.getElementById('navSettingsWrap');
  const settingsBtn = document.getElementById('navSettingsBtn');
  const settingsMenu = document.getElementById('navSettingsMenu');

  function syncToastOffset() {
    const rootStyle = document.documentElement.style;
    if (settingsMenu && settingsMenu.classList.contains('is-open') && settingsBtn) {
      const vw = window.innerWidth || document.documentElement.clientWidth || 1280;
      const btnRect = settingsBtn.getBoundingClientRect();
      const menuW = settingsMenu.offsetWidth || 244;
      const menuH = settingsMenu.offsetHeight || 160;
      const menuRight = btnRect.right;
      const menuLeft = menuRight - menuW;
      const rightGap = vw - 16 - menuRight - 10;
      const leftAvail = menuLeft - 10 - 16;

      document.documentElement.classList.add('settings-menu-open');
      if (rightGap >= 220) {
        rootStyle.removeProperty('--toast-top');
        rootStyle.removeProperty('--toast-right');
        rootStyle.setProperty('--toast-max-width', `${Math.min(290, Math.floor(rightGap))}px`);
      } else if (leftAvail >= 220) {
        const shiftRight = Math.ceil(vw - menuLeft + 10);
        rootStyle.removeProperty('--toast-top');
        rootStyle.setProperty('--toast-right', `${shiftRight}px`);
        rootStyle.setProperty('--toast-max-width', `${Math.min(290, Math.floor(leftAvail))}px`);
      } else {
        const toastTop = Math.ceil(btnRect.bottom + 10 + menuH + 10);
        rootStyle.setProperty('--toast-top', `${Math.max(64, toastTop)}px`);
        rootStyle.removeProperty('--toast-right');
        rootStyle.removeProperty('--toast-max-width');
      }
    } else {
      document.documentElement.classList.remove('settings-menu-open');
      rootStyle.removeProperty('--toast-top');
      rootStyle.removeProperty('--toast-right');
      rootStyle.removeProperty('--toast-max-width');
    }
  }

  function setSettingsMenuOpen(open) {
    if (!settingsBtn || !settingsMenu) return;
    settingsMenu.classList.toggle('is-open', open);
    settingsMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    settingsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    settingsBtn.classList.toggle('nav-active', open);
    syncToastOffset();
  }

  if (settingsBtn && settingsMenu) {
    settingsBtn.onclick = (e) => {
      e.stopPropagation();
      setSettingsMenuOpen(!settingsMenu.classList.contains('is-open'));
    };
    window.addEventListener('resize', () => {
      if (settingsMenu.classList.contains('is-open')) {
        syncToastOffset();
      }
    });
    document.addEventListener('click', (e) => {
      if (settingsMenu.classList.contains('is-open') && settingsWrap && !settingsWrap.contains(e.target)) {
        setSettingsMenuOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && settingsMenu.classList.contains('is-open')) {
        setSettingsMenuOpen(false);
      }
    });
  }

  document.getElementById('brandHomeBtn').onclick = () => {
    setSettingsMenuOpen(false);
    loadHome();
  };
  document.getElementById('navCheckinBtn').onclick = () => {
    setSettingsMenuOpen(false);
    openCheckins();
  };
  const navMediaBtnEl = document.getElementById('navMediaBtn');
  if (navMediaBtnEl) {
    navMediaBtnEl.onclick = () => {
      setSettingsMenuOpen(false);
      openMedia();
    };
  }
  const navTaskBtnEl = document.getElementById('navTaskBtn');
  if (navTaskBtnEl) {
    navTaskBtnEl.onclick = () => {
      setSettingsMenuOpen(false);
      openTasks();
    };
  }
  document.getElementById('navHomeBtn').onclick = () => {
    setSettingsMenuOpen(false);
    loadHome();
  };
  document.getElementById('navAdminBtn').onclick = () => {
    setSettingsMenuOpen(false);
    openAdmin();
  };
  const navThemeBtn = document.getElementById('navThemeBtn');
  if (navThemeBtn) {
    navThemeBtn.onclick = toggleTheme;
  }
  applyTheme(getCurrentTheme());
  if (window.QuizAsciiBg && typeof window.QuizAsciiBg.init === 'function') {
    window.QuizAsciiBg.init({
      onToggle: (enabled) => {
        showToast(
          'info',
          enabled ? 'Đã bật nền phong cảnh Dots / Pixel / ASCII động.' : 'Đã tắt nền động.'
        );
      },
    });
  }

  // Initial route hydration
  (async function bootstrap() {
    const path = window.location.pathname;
    try {
      if (path === '/checkins') {
        await openCheckins();
      } else if (path === '/tasks' || path === '/tasks/') {
        await openTasks();
        refreshCheckinBadge();
      } else if (path === '/media' || path === '/media/') {
        await openMedia();
        refreshCheckinBadge();
      } else if (path === '/admin') {
        await openAdmin();
        refreshCheckinBadge();
        refreshTaskBadge();
      } else if (/^\/subjects\/([^/]+)\/timeline\/?$/.test(path)) {
        const match = path.match(/^\/subjects\/([^/]+)\/timeline\/?$/);
        const slug = decodeURIComponent(match[1]);
        if (slug === TIMELINE_SUBJECT_SLUG) {
          await openTimeline(slug);
        } else {
          await loadSubject(slug);
        }
        refreshCheckinBadge();
        refreshTaskBadge();
      } else if (/^\/subjects\/([^/]+)\/sql-lab\/?$/.test(path)) {
        const match = path.match(/^\/subjects\/([^/]+)\/sql-lab\/?$/);
        const slug = decodeURIComponent(match[1]);
        if (slug === SQL_LAB_SUBJECT_SLUG) {
          await openSqlLab(slug);
        } else {
          await loadSubject(slug);
        }
        refreshCheckinBadge();
        refreshTaskBadge();
      } else if (/^\/subjects\/([^/]+)\/audio-review\/?$/.test(path)) {
        const match = path.match(/^\/subjects\/([^/]+)\/audio-review\/?$/);
        const slug = decodeURIComponent(match[1]);
        if (slug === AUDIO_REVIEW_SUBJECT_SLUG) {
          await openAudioReview(slug);
        } else {
          await loadSubject(slug);
        }
        refreshCheckinBadge();
        refreshTaskBadge();
      } else if (path.startsWith('/subjects/')) {
        const slug = decodeURIComponent(path.replace('/subjects/', ''));
        await loadSubject(slug);
        refreshCheckinBadge();
        refreshTaskBadge();
      } else if (path === '/session' || path === '/session/') {
        await loadCurrentSession();
        refreshTaskBadge();
      } else if (path.startsWith('/sessions/')) {
        const id = decodeURIComponent(path.replace('/sessions/', ''));
        await loadSession(id);
        refreshTaskBadge();
      } else {
        await loadHome();
      }
    } catch {
      await loadHome();
    }
  })();
})();
