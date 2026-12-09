(function () {
  const SPEED_STORAGE_KEY = 'qh_audio_speed';
  const VOLUME_STORAGE_KEY = 'qh_audio_volume';
  const SPEED_PRESETS = [0.75, 1, 1.25, 1.5, 2];

  const ICONS = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a.6.6 0 0 0 .92.51l10.6-6.86a.6.6 0 0 0 0-1.02L8.92 4.63A.6.6 0 0 0 8 5.14z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h2.2v12H6V6zm3.6 6 8.4 6V6l-8.4 6z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 18l8.4-6L6 6v12zm10-12v12h2.2V6H16z"/></svg>',
    replay10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.65 9.18"/><path d="M12 5H8.5"/><polyline points="10.5 2.5 8 5 10.5 7.5"/><text x="12" y="15.3" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.4" font-weight="700" font-family="inherit">10</text></svg>',
    forward10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a7 7 0 1 0 6.65 9.18"/><path d="M12 5h3.5"/><polyline points="13.5 2.5 16 5 13.5 7.5"/><text x="12" y="15.3" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.4" font-weight="700" font-family="inherit">10</text></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>',
    repeatOne: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z"/></svg>',
    volHigh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',
    volLow: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></svg>',
    volMute: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg>',
  };

  function loadSavedVolume() {
    try {
      const raw = Number(localStorage.getItem(VOLUME_STORAGE_KEY));
      if (Number.isFinite(raw) && raw >= 0 && raw <= 1) return raw;
    } catch {
      // Ignore storage error
    }
    return 1;
  }

  function saveVolume(val) {
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(val));
    } catch {
      // Ignore storage error
    }
  }

  function getVolumeIcon(vol, muted) {
    if (muted || vol <= 0.001) return ICONS.volMute;
    if (vol < 0.5) return ICONS.volLow;
    return ICONS.volHigh;
  }

  const uiState = {
    container: null,
    overview: null,
    callbacks: null,
    activeCategory: 'all', // 'all' | 'part1' | 'part2' | 'part3'
    onlyUnmastered: false,
    searchQuery: '',
    currentId: null,
    autoNext: true,
    loopOne: false,
    shuffle: false,
    speed: loadSavedSpeed(),
    volume: loadSavedVolume(),
    muted: false,
    shouldAutoPlayNext: false,
    lastRecordedPlayKey: '',
    openStudyPanel: 'none', // 'none' | 'diagrams' | 'transcript'
    sleepMode: 'off', // 'off' | 'countdown' | 'end_of_track'
    sleepEndsAt: null,
    sleepIntervalId: null,
    sleepMenuOpen: false,
  };

  function getSleepTimerLabel() {
    if (uiState.sleepMode === 'end_of_track') return 'Hết bài';
    if (uiState.sleepMode === 'countdown' && uiState.sleepEndsAt) {
      const remSec = Math.max(0, Math.ceil((uiState.sleepEndsAt - Date.now()) / 1000));
      return formatDuration(remSec);
    }
    return '';
  }

  function clearSleepTimerInterval() {
    if (uiState.sleepIntervalId) {
      clearInterval(uiState.sleepIntervalId);
      uiState.sleepIntervalId = null;
    }
  }

  function syncSleepTimerUi() {
    const btn = document.getElementById('arSleepTimerBtn');
    const lbl = document.getElementById('arSleepTimerLabel');
    const menu = document.getElementById('arSleepMenu');
    const isActive = uiState.sleepMode !== 'off';
    if (btn) {
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-expanded', uiState.sleepMenuOpen ? 'true' : 'false');
      btn.title = isActive
        ? `Hẹn giờ tắt: ${getSleepTimerLabel()}`
        : 'Hẹn giờ tắt audio (Sleep Timer)';
    }
    if (lbl) {
      const txt = getSleepTimerLabel();
      lbl.textContent = txt;
      lbl.hidden = !txt;
    }
    if (menu) {
      menu.hidden = !uiState.sleepMenuOpen;
    }
  }

  function syncAudioLoopFlag() {
    const audioEl = document.getElementById('arAudioPlayer');
    if (audioEl) {
      audioEl.loop = Boolean(uiState.loopOne && uiState.sleepMode !== 'end_of_track');
    }
  }

  function stopSleepTimer() {
    clearSleepTimerInterval();
    uiState.sleepMode = 'off';
    uiState.sleepEndsAt = null;
    uiState.sleepMenuOpen = false;
    syncAudioLoopFlag();
    syncSleepTimerUi();
  }

  function triggerSleepPause() {
    stopSleepTimer();
    uiState.shouldAutoPlayNext = false;
    const audioEl = document.getElementById('arAudioPlayer');
    if (audioEl && !audioEl.paused) {
      try {
        audioEl.pause();
      } catch {
        // Ignore
      }
    }
    if (window.QuizDialog && typeof window.QuizDialog.toast === 'function') {
      window.QuizDialog.toast('Đã hết giờ hẹn — tạm dừng phát audio.', { type: 'info' });
    }
  }

  function startSleepCountdown(minutes) {
    clearSleepTimerInterval();
    uiState.sleepMode = 'countdown';
    uiState.sleepEndsAt = Date.now() + minutes * 60 * 1000;
    uiState.sleepMenuOpen = false;
    syncAudioLoopFlag();
    syncSleepTimerUi();
    uiState.sleepIntervalId = setInterval(() => {
      if (uiState.sleepMode !== 'countdown' || !uiState.sleepEndsAt) {
        clearSleepTimerInterval();
        return;
      }
      if (Date.now() >= uiState.sleepEndsAt) {
        triggerSleepPause();
        return;
      }
      syncSleepTimerUi();
    }, 1000);
  }

  let sleepOutsideClickHandler = null;

  function bindSleepOutsideClose() {
    if (sleepOutsideClickHandler) {
      document.removeEventListener('click', sleepOutsideClickHandler);
    }
    sleepOutsideClickHandler = (e) => {
      if (!uiState.sleepMenuOpen) return;
      const wrap = document.getElementById('arSleepWrap');
      if (wrap && !wrap.contains(e.target)) {
        uiState.sleepMenuOpen = false;
        syncSleepTimerUi();
      }
    };
    document.addEventListener('click', sleepOutsideClickHandler);
  }

  function startSleepEndOfTrack() {
    clearSleepTimerInterval();
    uiState.sleepMode = 'end_of_track';
    uiState.sleepEndsAt = null;
    uiState.sleepMenuOpen = false;
    syncAudioLoopFlag();
    syncSleepTimerUi();
  }

  function loadSavedSpeed() {
    try {
      const raw = Number(localStorage.getItem(SPEED_STORAGE_KEY));
      if (SPEED_PRESETS.includes(raw)) return raw;
    } catch {
      // Ignore storage error
    }
    return 1;
  }

  function saveSpeed(val) {
    try {
      localStorage.setItem(SPEED_STORAGE_KEY, String(val));
    } catch {
      // Ignore storage error
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function foldVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .trim();
  }

  function formatDuration(sec) {
    const total = Math.max(0, Math.round(Number(sec || 0)));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getCategoryLabel(catId) {
    const cats = (uiState.overview && uiState.overview.categories) || [];
    const found = cats.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function getFilteredItems() {
    const items = (uiState.overview && uiState.overview.items) || [];
    const q = foldVi(uiState.searchQuery);
    return items.filter((item) => {
      if (uiState.activeCategory !== 'all' && item.categoryId !== uiState.activeCategory) {
        return false;
      }
      if (uiState.onlyUnmastered && item.mastered) {
        return false;
      }
      if (q) {
        const diagrams = Array.isArray(item.diagrams) ? item.diagrams : [];
        const diagramHay = diagrams.length
          ? `so do ${diagrams.map((d) => `${foldVi(d.title)} ${foldVi(d.caption)}`).join(' ')}`
          : '';
        const hay = `${foldVi(item.code)} ${foldVi(item.prompt)} ${foldVi(item.note)} ${diagramHay}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getCurrentItem() {
    const items = (uiState.overview && uiState.overview.items) || [];
    if (!items.length) return null;
    const exact = uiState.currentId && items.find((x) => x.id === uiState.currentId);
    return exact || items[0];
  }

  function pickAdjacentItem(delta) {
    const list = getFilteredItems();
    const pool = list.length > 0 ? list : (uiState.overview && uiState.overview.items) || [];
    if (!pool.length) return null;

    if (uiState.shuffle && pool.length > 1) {
      const others = pool.filter((x) => x.id !== uiState.currentId);
      const idx = Math.floor(Math.random() * others.length);
      return others[idx] || pool[0];
    }

    const curIdx = pool.findIndex((x) => x.id === uiState.currentId);
    if (curIdx < 0) return pool[0];
    const nextIdx = (curIdx + delta + pool.length) % pool.length;
    return pool[nextIdx];
  }

  function selectItem(itemId, autoPlay) {
    if (!itemId) return;
    const isSame = uiState.currentId === itemId;
    uiState.currentId = itemId;
    uiState.shouldAutoPlayNext = Boolean(autoPlay);
    uiState.lastRecordedPlayKey = '';
    if (!isSame) {
      uiState.openStudyPanel = 'none';
    }
    if (isSame && autoPlay) {
      const audioEl = document.getElementById('arAudioPlayer');
      if (audioEl) {
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
        return;
      }
    }
    updatePlayerSlot(true);
    updateListHighlights();
  }

  function renderHeaderHtml() {
    const ov = uiState.overview;
    if (!ov) return '';
    const s = ov.summary || { total: 0, masteredCount: 0, totalDurationSec: 0, totalPlays: 0 };
    const pct = s.total > 0 ? Math.round((s.masteredCount / s.total) * 100) : 0;

    return `
      <div class="card ar-topbar">
        <div class="ar-topbar-left">
          <button type="button" class="btn btn-outline btn-sm" id="arBackSubjectBtn">Quay lại môn học</button>
          <div>
            <h2 class="ar-title">${esc(ov.title)}</h2>
            <p class="muted ar-subtitle">${esc(ov.subtitle)}</p>
          </div>
        </div>
        <div class="ar-topbar-right">
          <div class="ar-stat-pill">
            <span>Đã thuộc: <strong>${s.masteredCount}/${s.total}</strong> (${pct}%)</span>
            <div class="ar-stat-bar"><div style="width:${pct}%;"></div></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="arResetProgressBtn" ${
            s.masteredCount === 0 && s.totalPlays === 0 ? 'disabled' : ''
          }>Đặt lại tiến độ</button>
        </div>
      </div>
    `;
  }

  function renderMetaBadgesHtml(item) {
    const diagrams = Array.isArray(item.diagrams) ? item.diagrams : [];
    return `
      <span class="badge badge-blue">${esc(item.code)}</span>
      <span class="badge ar-badge-cat">${esc(getCategoryLabel(item.categoryId))}</span>
      <span class="badge">${formatDuration(item.durationSec)}</span>
      ${diagrams.length > 0 ? `<span class="badge badge-purple">${diagrams.length} sơ đồ</span>` : ''}
      ${item.playCount > 0 ? `<span class="badge badge-green">Nghe ${item.playCount}x</span>` : ''}
      ${item.note ? `<span class="badge badge-amber">${esc(item.note)}</span>` : ''}
    `;
  }

  function renderStudySectionHtml(item) {
    const diagrams = Array.isArray(item.diagrams) ? item.diagrams : [];
    const hasDiagrams = diagrams.length > 0;
    const hasTranscript = Boolean(item.transcript);
    if (!hasDiagrams && !hasTranscript) return '';

    let activePanel = uiState.openStudyPanel;
    if (activePanel === 'diagrams' && !hasDiagrams) activePanel = 'none';
    if (activePanel === 'transcript' && !hasTranscript) activePanel = 'none';

    const diagBtn = hasDiagrams
      ? `
        <button
          type="button"
          class="ar-study-toggle is-diagram${activePanel === 'diagrams' ? ' is-open' : ''}"
          data-ar-study-tab="diagrams"
          aria-expanded="${activePanel === 'diagrams' ? 'true' : 'false'}"
        >
          <span>Sơ đồ minh họa (${diagrams.length})</span>
          <span class="ar-toggle-state">${activePanel === 'diagrams' ? 'Ẩn' : 'Xem'}</span>
        </button>
      `
      : '';

    const transcriptBtn = hasTranscript
      ? `
        <button
          type="button"
          class="ar-study-toggle${activePanel === 'transcript' ? ' is-open' : ''}"
          data-ar-study-tab="transcript"
          aria-expanded="${activePanel === 'transcript' ? 'true' : 'false'}"
        >
          <span>${hasDiagrams ? 'Transcript' : 'Văn bản gợi ý (Transcript)'}</span>
          <span class="ar-toggle-state">${activePanel === 'transcript' ? 'Ẩn' : 'Xem'}</span>
        </button>
      `
      : '';

    let panelHtml = '';
    if (activePanel === 'diagrams') {
      const cards = diagrams
        .map(
          (diag) => `
            <figure class="ar-diagram-card">
              <figcaption class="ar-diagram-title">${esc(diag.title)}</figcaption>
              <button
                type="button"
                class="ar-diagram-img-btn"
                data-ar-zoom-src="${esc(diag.imageUrl)}"
                data-ar-zoom-alt="${esc(diag.title)}"
                title="Bấm để phóng to sơ đồ"
              >
                <img src="${esc(diag.imageUrl)}" alt="${esc(diag.title)}" loading="lazy" />
                <span class="ar-diagram-zoom-hint">Bấm ảnh để phóng to</span>
              </button>
              ${diag.caption ? `<p class="ar-diagram-caption">${esc(diag.caption)}</p>` : ''}
            </figure>
          `
        )
        .join('');
      panelHtml = `<div class="ar-study-panel ar-diagram-panel"><div class="ar-diagram-list">${cards}</div></div>`;
    } else if (activePanel === 'transcript') {
      panelHtml = `<div class="ar-study-panel ar-transcript-panel"><div class="ar-transcript-body">${esc(
        item.transcript
      )}</div></div>`;
    }

    return `
      <div class="ar-study-wrap" id="arStudySlot">
        <div class="ar-study-bar">${diagBtn}${transcriptBtn}</div>
        ${panelHtml}
      </div>
    `;
  }

  function renderPlayerInnerHtml(item) {
    if (!item) {
      return '<p class="muted" style="margin:0;">Không có bài audio nào trong danh sách.</p>';
    }
    const speedBtns = SPEED_PRESETS.map(
      (spd) => `
      <button type="button" class="ar-speed-pill${
        uiState.speed === spd ? ' is-active' : ''
      }" data-ar-speed="${spd}">${spd}x</button>
    `
    ).join('');
    const volPct = Math.round((uiState.muted ? 0 : uiState.volume) * 100);

    return `
      <div class="ar-player-meta">
        <div class="badges">${renderMetaBadgesHtml(item)}</div>
        <button type="button" class="btn btn-sm ${
          item.mastered ? 'btn-success' : 'btn-outline'
        }" id="arToggleMasteredBtn">
          ${item.mastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}
        </button>
      </div>

      <div class="ar-prompt-box">
        <div class="ar-prompt-kicker">Yêu cầu đề bài (tự nhẩm ý chính rồi bấm nghe để đối chiếu)</div>
        <h3 class="ar-prompt-text">${esc(item.prompt)}</h3>
      </div>

      <audio id="arAudioPlayer" class="ar-audio-native" preload="metadata" src="${esc(
        item.audioUrl
      )}"></audio>

      <div class="ar-audio-deck">
        <div class="ar-progress-row">
          <span class="ar-time" id="arCurTime">00:00</span>
          <div class="ar-seek-wrap" id="arSeekWrap" style="--ar-pct: 0%; --ar-buf: 0%;">
            <div class="ar-seek-track">
              <div class="ar-seek-buf"></div>
              <div class="ar-seek-fill"></div>
            </div>
            <input
              type="range"
              id="arSeekRange"
              class="ar-seek-input"
              min="0"
              max="1000"
              step="1"
              value="0"
              aria-label="Tua tiến độ phát"
            />
          </div>
          <span class="ar-time" id="arDurTime">${formatDuration(item.durationSec)}</span>
        </div>

        <div class="ar-transport-row">
          <button
            type="button"
            class="ar-icon-btn ar-mode-icon${uiState.shuffle ? ' is-active' : ''}"
            id="arShuffleBtn"
            aria-pressed="${uiState.shuffle ? 'true' : 'false'}"
            title="Ngẫu nhiên (${uiState.shuffle ? 'Bật' : 'Tắt'})"
            aria-label="Ngẫu nhiên"
          >${ICONS.shuffle}</button>
          <button
            type="button"
            class="ar-icon-btn"
            id="arPrevBtn"
            title="Câu trước"
            aria-label="Câu trước"
          >${ICONS.prev}</button>
          <button
            type="button"
            class="ar-icon-btn ar-seek-ico"
            id="arSeekBackBtn"
            title="Lùi 10 giây"
            aria-label="Lùi 10 giây"
          >${ICONS.replay10}</button>
          <button
            type="button"
            class="ar-play-main-btn"
            id="arPlayPauseBtn"
            title="Phát"
            aria-label="Phát"
          >${ICONS.play}</button>
          <button
            type="button"
            class="ar-icon-btn ar-seek-ico"
            id="arSeekFwdBtn"
            title="Tua tới 10 giây"
            aria-label="Tua tới 10 giây"
          >${ICONS.forward10}</button>
          <button
            type="button"
            class="ar-icon-btn"
            id="arNextBtn"
            title="Câu sau"
            aria-label="Câu sau"
          >${ICONS.next}</button>
          <button
            type="button"
            class="ar-icon-btn ar-mode-icon${uiState.loopOne ? ' is-active' : ''}"
            id="arLoopOneBtn"
            aria-pressed="${uiState.loopOne ? 'true' : 'false'}"
            title="Lặp 1 câu (${uiState.loopOne ? 'Bật' : 'Tắt'})"
            aria-label="Lặp 1 câu"
          >${ICONS.repeatOne}</button>
        </div>

        <div class="ar-utility-row">
          <div class="ar-speed-group" role="group" aria-label="Tốc độ phát">
            ${speedBtns}
          </div>

          <div class="ar-utility-right">
            <div class="ar-sleep-wrap" id="arSleepWrap">
              <button
                type="button"
                class="ar-icon-btn ar-sleep-btn${uiState.sleepMode !== 'off' ? ' is-active' : ''}"
                id="arSleepTimerBtn"
                aria-haspopup="true"
                aria-expanded="${uiState.sleepMenuOpen ? 'true' : 'false'}"
                aria-label="Hẹn giờ tắt audio"
                title="${uiState.sleepMode !== 'off' ? `Hẹn giờ tắt: ${getSleepTimerLabel()}` : 'Hẹn giờ tắt audio (Sleep Timer)'}"
              >
                ${ICONS.timer}
                <span class="ar-sleep-label" id="arSleepTimerLabel"${uiState.sleepMode === 'off' ? ' hidden' : ''}>${getSleepTimerLabel()}</span>
              </button>
              <div class="ar-sleep-menu" id="arSleepMenu"${uiState.sleepMenuOpen ? '' : ' hidden'}>
                <div class="ar-sleep-menu-title">Hẹn giờ tắt audio</div>
                <button type="button" class="ar-sleep-opt" data-ar-sleep="15">15 phút</button>
                <button type="button" class="ar-sleep-opt" data-ar-sleep="30">30 phút</button>
                <button type="button" class="ar-sleep-opt" data-ar-sleep="45">45 phút</button>
                <button type="button" class="ar-sleep-opt" data-ar-sleep="60">60 phút</button>
                <button type="button" class="ar-sleep-opt${uiState.sleepMode === 'end_of_track' ? ' is-active' : ''}" data-ar-sleep="end_of_track">Hết bài hiện tại</button>
                ${uiState.sleepMode !== 'off' ? '<button type="button" class="ar-sleep-opt ar-sleep-off" data-ar-sleep="off">Tắt hẹn giờ</button>' : ''}
              </div>
            </div>

            <button
              type="button"
              class="ar-autoplay-btn${uiState.autoNext ? ' is-active' : ''}"
              id="arAutoNextBtn"
              aria-pressed="${uiState.autoNext ? 'true' : 'false'}"
              title="Tự chuyển bài (${uiState.autoNext ? 'Đang bật' : 'Đang tắt'})"
              aria-label="Tự chuyển bài"
            >
              <span class="ar-autoplay-track">
                <span class="ar-autoplay-knob">${uiState.autoNext ? ICONS.play : ICONS.pause}</span>
              </span>
            </button>

            <div class="ar-volume-group">
              <button
                type="button"
                class="ar-icon-btn ar-vol-btn"
                id="arMuteBtn"
                title="Âm lượng / Tắt tiếng"
                aria-label="Âm lượng"
              >${getVolumeIcon(uiState.volume, uiState.muted)}</button>
              <input
                type="range"
                id="arVolumeRange"
                class="ar-vol-range"
                min="0"
                max="100"
                step="1"
                value="${volPct}"
                style="--ar-vol: ${volPct}%;"
                aria-label="Mức âm lượng"
              />
            </div>
          </div>
        </div>
      </div>

      ${renderStudySectionHtml(item)}
    `;
  }

  function renderFilterHtml() {
    const ov = uiState.overview;
    if (!ov) return '';
    const items = ov.items || [];
    const categories = ov.categories || [];
    if (
      uiState.activeCategory !== 'all' &&
      !categories.some((c) => c.id === uiState.activeCategory)
    ) {
      uiState.activeCategory = 'all';
    }
    const filteredCount = getFilteredItems().length;
    const counts = { all: items.length };
    for (const c of categories) {
      counts[c.id] = items.filter((x) => x.categoryId === c.id).length;
    }

    const catBtns = [
      { id: 'all', label: `Tất cả (${counts.all})` },
      ...categories.map((c) => ({
        id: c.id,
        label: `${c.label} (${counts[c.id] || 0})`,
      })),
    ]
      .map(
        (c) => `
        <button type="button" class="ar-cat-btn${
          uiState.activeCategory === c.id ? ' is-active' : ''
        }" data-ar-cat="${esc(c.id)}">${esc(c.label)}</button>
      `
      )
      .join('');

    return `
      <div class="ar-cat-row">${catBtns}</div>
      <div class="ar-search-row">
        <div class="ar-search-field">
          <span class="ar-search-ico">${ICONS.search}</span>
          <input
            type="search"
            id="arSearchInput"
            placeholder="Tìm theo số câu (VD: 1.9, 2.15) hoặc từ khóa (bế tắc, đổi trang, PCB)..."
            value="${esc(uiState.searchQuery)}"
          />
        </div>
        <div class="ar-search-meta">
          <label class="cal-inline-check ar-unmastered-toggle">
            <input type="checkbox" id="arOnlyUnmasteredCheck" ${
              uiState.onlyUnmastered ? 'checked' : ''
            } />
            <span>Chỉ hiện câu chưa thuộc</span>
          </label>
          <span class="badge" id="arFilteredCount">Hiển thị ${filteredCount}/${items.length}</span>
        </div>
      </div>
    `;
  }

  function renderListInnerHtml() {
    const list = getFilteredItems();
    if (!list.length) {
      return `
        <div class="ar-list-empty">
          <p class="muted" style="margin:0;">Không tìm thấy bài audio nào khớp bộ lọc hiện tại.</p>
        </div>
      `;
    }

    const rows = list
      .map((item) => {
        const isCurrent = item.id === uiState.currentId;
        return `
          <div class="ar-item-row${isCurrent ? ' is-current' : ''}${
          item.mastered ? ' is-mastered' : ''
        }" data-ar-item="${esc(item.id)}">
            <button type="button" class="ar-item-main" data-ar-play-item="${esc(item.id)}">
              <span class="ar-item-play-ico" aria-hidden="true">
                ${
                  isCurrent
                    ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>'
                    : '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7,5 19,12 7,19"></polygon></svg>'
                }
              </span>
              <span class="ar-item-code">${esc(item.code)}</span>
              <span class="ar-item-text">
                <span class="ar-item-prompt">${esc(item.prompt)}</span>
                ${item.note ? `<span class="ar-item-note">${esc(item.note)}</span>` : ''}
              </span>
            </button>
            <div class="ar-item-right">
              ${
                Array.isArray(item.diagrams) && item.diagrams.length > 0
                  ? `<span class="badge badge-purple ar-diag-badge">${item.diagrams.length} sơ đồ</span>`
                  : ''
              }
              <span class="ar-item-dur">${formatDuration(item.durationSec)}</span>
              ${
                item.playCount > 0
                  ? `<span class="badge ar-play-badge">${item.playCount}x</span>`
                  : ''
              }
              <button
                type="button"
                class="ar-check-pill${item.mastered ? ' is-checked' : ''}"
                data-ar-quick-master="${esc(item.id)}"
                title="${item.mastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}"
                aria-label="${item.mastered ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${item.mastered ? 'Đã thuộc' : 'Chưa thuộc'}</span>
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    return rows;
  }

  function bindHeaderEvents() {
    const cb = uiState.callbacks || {};
    const backBtn = document.getElementById('arBackSubjectBtn');
    if (backBtn) {
      backBtn.onclick = () => {
        destroy();
        if (cb.onBackToSubject) cb.onBackToSubject();
      };
    }

    const resetBtn = document.getElementById('arResetProgressBtn');
    if (resetBtn) {
      resetBtn.onclick = async () => {
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Nghe ôn Audio',
          title: 'Đặt lại tiến độ nghe ôn',
          message: `Bạn có chắc muốn xóa toàn bộ trạng thái Đã thuộc và số lượt nghe của ${
            (uiState.overview && uiState.overview.summary && uiState.overview.summary.total) || 43
          } bài?`,
          confirmText: 'Đặt lại',
          cancelText: 'Hủy',
        });
        if (!confirmed || !cb.onResetProgress) return;
        try {
          const nextOv = await cb.onResetProgress();
          uiState.overview = nextOv;
          updateHeaderSlot();
          updatePlayerStatusOnly();
          updateListSlot();
          if (cb.onToast) cb.onToast('info', 'Đã đặt lại toàn bộ tiến độ nghe ôn.');
        } catch (err) {
          if (cb.onToast) cb.onToast('error', err.message);
        }
      };
    }
  }

  function updateHeaderSlot() {
    const slot = document.getElementById('arHeaderSlot');
    if (!slot) return;
    slot.innerHTML = renderHeaderHtml();
    bindHeaderEvents();
  }

  function updatePlayerStatusOnly() {
    const item = getCurrentItem();
    const toggleBtn = document.getElementById('arToggleMasteredBtn');
    if (toggleBtn && item) {
      toggleBtn.className = `btn btn-sm ${item.mastered ? 'btn-success' : 'btn-outline'}`;
      toggleBtn.textContent = item.mastered ? 'Đã thuộc' : 'Đánh dấu thuộc';
    }
    const metaBadges = document.querySelector('#arPlayerSlot .ar-player-meta .badges');
    if (metaBadges && item) {
      metaBadges.innerHTML = renderMetaBadgesHtml(item);
    }
  }

  function bindPlayerEvents() {
    const cb = uiState.callbacks || {};
    const audioEl = document.getElementById('arAudioPlayer');
    const item = getCurrentItem();
    const playPauseBtn = document.getElementById('arPlayPauseBtn');
    const seekWrap = document.getElementById('arSeekWrap');
    const seekRange = document.getElementById('arSeekRange');
    const curTimeEl = document.getElementById('arCurTime');
    const durTimeEl = document.getElementById('arDurTime');
    const muteBtn = document.getElementById('arMuteBtn');
    const volRange = document.getElementById('arVolumeRange');
    let isSeeking = false;

    function getEffectiveDuration() {
      if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        return audioEl.duration;
      }
      return item && Number.isFinite(item.durationSec) ? item.durationSec : 0;
    }

    function syncPlayButton() {
      if (!playPauseBtn || !audioEl) return;
      const playing = !audioEl.paused && !audioEl.ended;
      playPauseBtn.innerHTML = playing ? ICONS.pause : ICONS.play;
      playPauseBtn.classList.toggle('is-playing', playing);
      const label = playing ? 'Tạm dừng' : 'Phát';
      playPauseBtn.title = label;
      playPauseBtn.setAttribute('aria-label', label);
    }

    function syncTimeline(overrideSec) {
      if (!audioEl) return;
      const dur = getEffectiveDuration();
      const cur = typeof overrideSec === 'number' ? overrideSec : Number(audioEl.currentTime || 0);
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      if (curTimeEl) curTimeEl.textContent = formatDuration(cur);
      if (durTimeEl && dur > 0) durTimeEl.textContent = formatDuration(dur);
      if (seekWrap) seekWrap.style.setProperty('--ar-pct', `${pct.toFixed(2)}%`);
      if (seekRange && (!isSeeking || typeof overrideSec === 'number')) {
        seekRange.value = String(Math.round((pct / 100) * 1000));
      }
    }

    function syncBuffered() {
      if (!audioEl || !seekWrap) return;
      const dur = getEffectiveDuration();
      if (dur <= 0 || !audioEl.buffered || audioEl.buffered.length === 0) {
        seekWrap.style.setProperty('--ar-buf', '0%');
        return;
      }
      const cur = Number(audioEl.currentTime || 0);
      let bufEnd = audioEl.buffered.end(audioEl.buffered.length - 1);
      for (let i = 0; i < audioEl.buffered.length; i += 1) {
        if (audioEl.buffered.start(i) <= cur && cur <= audioEl.buffered.end(i)) {
          bufEnd = audioEl.buffered.end(i);
          break;
        }
      }
      const bufPct = Math.min(100, Math.max(0, (bufEnd / dur) * 100));
      seekWrap.style.setProperty('--ar-buf', `${bufPct.toFixed(2)}%`);
    }

    function syncVolumeUi() {
      const effectivePct = Math.round((uiState.muted ? 0 : uiState.volume) * 100);
      if (muteBtn) {
        muteBtn.innerHTML = getVolumeIcon(uiState.volume, uiState.muted);
      }
      if (volRange) {
        volRange.value = String(effectivePct);
        volRange.style.setProperty('--ar-vol', `${effectivePct}%`);
      }
    }

    if (audioEl) {
      audioEl.playbackRate = uiState.speed;
      audioEl.loop = Boolean(uiState.loopOne && uiState.sleepMode !== 'end_of_track');
      audioEl.volume = uiState.volume;
      audioEl.muted = uiState.muted;

      syncPlayButton();
      syncTimeline();
      syncBuffered();
      syncVolumeUi();

      audioEl.onloadedmetadata = () => {
        syncTimeline();
        syncBuffered();
      };
      audioEl.ondurationchange = () => syncTimeline();
      audioEl.ontimeupdate = () => syncTimeline();
      audioEl.onprogress = () => syncBuffered();
      audioEl.onpause = () => syncPlayButton();
      audioEl.onvolumechange = () => {
        uiState.volume = Number(audioEl.volume);
        uiState.muted = Boolean(audioEl.muted);
        syncVolumeUi();
      };

      audioEl.onplay = () => {
        syncPlayButton();
        if (!item || !cb.onRecordPlay) return;
        const playKey = `${item.id}:${audioEl.currentTime < 1 ? 'start' : 'resume'}`;
        if (uiState.lastRecordedPlayKey) return;
        uiState.lastRecordedPlayKey = playKey;
        cb.onRecordPlay(item.id)
          .then((res) => {
            if (res && res.item && uiState.overview) {
              const idx = uiState.overview.items.findIndex((x) => x.id === res.item.id);
              if (idx >= 0) uiState.overview.items[idx] = res.item;
              if (res.summary) uiState.overview.summary = res.summary;
              updateHeaderSlot();
              updatePlayerStatusOnly();
              updateListSlot();
            }
          })
          .catch(() => {});
      };

      audioEl.onended = () => {
        syncPlayButton();
        syncTimeline();
        if (uiState.sleepMode === 'end_of_track') {
          stopSleepTimer();
          if (window.QuizDialog && typeof window.QuizDialog.toast === 'function') {
            window.QuizDialog.toast('Đã hết bài hiện tại — tạm dừng phát audio.', { type: 'info' });
          }
          return;
        }
        if (uiState.loopOne) {
          uiState.lastRecordedPlayKey = '';
          audioEl.currentTime = 0;
          audioEl.play().catch(() => {});
          return;
        }
        if (uiState.autoNext) {
          const next = pickAdjacentItem(1);
          if (next) {
            selectItem(next.id, true);
          }
        }
      };

      if (uiState.shouldAutoPlayNext) {
        uiState.shouldAutoPlayNext = false;
        audioEl.play().catch(() => {});
      }
    }

    if (playPauseBtn && audioEl) {
      playPauseBtn.onclick = () => {
        if (audioEl.paused || audioEl.ended) {
          audioEl.play().catch(() => {});
        } else {
          audioEl.pause();
        }
      };
    }

    if (seekRange && audioEl) {
      seekRange.onpointerdown = () => {
        isSeeking = true;
      };
      seekRange.ontouchstart = () => {
        isSeeking = true;
      };
      seekRange.oninput = () => {
        const dur = getEffectiveDuration();
        const targetSec = (Number(seekRange.value || 0) / 1000) * dur;
        syncTimeline(targetSec);
        if (!isSeeking && Number.isFinite(targetSec)) {
          audioEl.currentTime = targetSec;
        }
      };
      const commitSeek = () => {
        const dur = getEffectiveDuration();
        const targetSec = (Number(seekRange.value || 0) / 1000) * dur;
        if (Number.isFinite(targetSec)) {
          audioEl.currentTime = targetSec;
        }
        isSeeking = false;
        syncTimeline();
      };
      seekRange.onchange = commitSeek;
      seekRange.onpointerup = commitSeek;
      seekRange.ontouchend = commitSeek;
    }

    if (muteBtn && audioEl) {
      muteBtn.onclick = () => {
        uiState.muted = !uiState.muted;
        if (!uiState.muted && uiState.volume <= 0.001) {
          uiState.volume = 0.7;
          saveVolume(uiState.volume);
        }
        audioEl.volume = uiState.volume;
        audioEl.muted = uiState.muted;
        syncVolumeUi();
      };
    }

    if (volRange && audioEl) {
      volRange.oninput = () => {
        const nextVol = Math.min(1, Math.max(0, Number(volRange.value || 0) / 100));
        uiState.volume = nextVol;
        uiState.muted = nextVol <= 0.001;
        saveVolume(nextVol);
        audioEl.volume = nextVol;
        audioEl.muted = uiState.muted;
        syncVolumeUi();
      };
    }

    const prevBtn = document.getElementById('arPrevBtn');
    if (prevBtn) {
      prevBtn.onclick = () => {
        const prev = pickAdjacentItem(-1);
        if (prev) selectItem(prev.id, true);
      };
    }

    const nextBtn = document.getElementById('arNextBtn');
    if (nextBtn) {
      nextBtn.onclick = () => {
        const next = pickAdjacentItem(1);
        if (next) selectItem(next.id, true);
      };
    }

    const back10Btn = document.getElementById('arSeekBackBtn');
    if (back10Btn) {
      back10Btn.onclick = () => {
        if (audioEl) {
          audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
          syncTimeline();
        }
      };
    }

    const fwd10Btn = document.getElementById('arSeekFwdBtn');
    if (fwd10Btn) {
      fwd10Btn.onclick = () => {
        if (audioEl) {
          const maxT = Number.isFinite(audioEl.duration) ? audioEl.duration : audioEl.currentTime + 10;
          audioEl.currentTime = Math.min(maxT, audioEl.currentTime + 10);
          syncTimeline();
        }
      };
    }

    document.querySelectorAll('[data-ar-speed]').forEach((btn) => {
      btn.onclick = () => {
        const spd = Number(btn.getAttribute('data-ar-speed') || 1);
        uiState.speed = SPEED_PRESETS.includes(spd) ? spd : 1;
        saveSpeed(uiState.speed);
        if (audioEl) audioEl.playbackRate = uiState.speed;
        document.querySelectorAll('[data-ar-speed]').forEach((b) => {
          const active = Number(b.getAttribute('data-ar-speed')) === uiState.speed;
          b.classList.toggle('is-active', active);
        });
      };
    });

    const autoBtn = document.getElementById('arAutoNextBtn');
    if (autoBtn) {
      autoBtn.onclick = () => {
        uiState.autoNext = !uiState.autoNext;
        autoBtn.classList.toggle('is-active', uiState.autoNext);
        autoBtn.setAttribute('aria-pressed', uiState.autoNext ? 'true' : 'false');
        autoBtn.title = `Tự chuyển bài (${uiState.autoNext ? 'Đang bật' : 'Đang tắt'})`;
        const knob = autoBtn.querySelector('.ar-autoplay-knob');
        if (knob) {
          knob.innerHTML = uiState.autoNext ? ICONS.play : ICONS.pause;
        }
      };
    }

    const loopBtn = document.getElementById('arLoopOneBtn');
    if (loopBtn) {
      loopBtn.onclick = () => {
        uiState.loopOne = !uiState.loopOne;
        syncAudioLoopFlag();
        loopBtn.classList.toggle('is-active', uiState.loopOne);
        loopBtn.setAttribute('aria-pressed', uiState.loopOne ? 'true' : 'false');
        loopBtn.title = `Lặp 1 câu (${uiState.loopOne ? 'Bật' : 'Tắt'})`;
      };
    }

    const shuffleBtn = document.getElementById('arShuffleBtn');
    if (shuffleBtn) {
      shuffleBtn.onclick = () => {
        uiState.shuffle = !uiState.shuffle;
        shuffleBtn.classList.toggle('is-active', uiState.shuffle);
        shuffleBtn.setAttribute('aria-pressed', uiState.shuffle ? 'true' : 'false');
        shuffleBtn.title = `Ngẫu nhiên (${uiState.shuffle ? 'Bật' : 'Tắt'})`;
      };
    }

    const masterBtn = document.getElementById('arToggleMasteredBtn');
    if (masterBtn && item) {
      masterBtn.onclick = () => handleToggleMastered(item.id);
    }

    const sleepBtn = document.getElementById('arSleepTimerBtn');
    if (sleepBtn) {
      sleepBtn.onclick = (e) => {
        e.stopPropagation();
        uiState.sleepMenuOpen = !uiState.sleepMenuOpen;
        syncSleepTimerUi();
      };
    }

    document.querySelectorAll('[data-ar-sleep]').forEach((optBtn) => {
      optBtn.onclick = (e) => {
        e.stopPropagation();
        const mode = optBtn.getAttribute('data-ar-sleep');
        if (mode === 'off') {
          stopSleepTimer();
        } else if (mode === 'end_of_track') {
          startSleepEndOfTrack();
        } else {
          const mins = Number(mode);
          if (Number.isFinite(mins) && mins > 0) {
            startSleepCountdown(mins);
          }
        }
        const menu = document.getElementById('arSleepMenu');
        if (menu) {
          const offBtn = menu.querySelector('[data-ar-sleep="off"]');
          if (uiState.sleepMode !== 'off' && !offBtn) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ar-sleep-opt ar-sleep-off';
            b.setAttribute('data-ar-sleep', 'off');
            b.textContent = 'Tắt hẹn giờ';
            b.onclick = (ev) => {
              ev.stopPropagation();
              stopSleepTimer();
            };
            menu.appendChild(b);
          } else if (uiState.sleepMode === 'off' && offBtn) {
            offBtn.remove();
          }
          const eotBtn = menu.querySelector('[data-ar-sleep="end_of_track"]');
          if (eotBtn) {
            eotBtn.classList.toggle('is-active', uiState.sleepMode === 'end_of_track');
          }
        }
      };
    });

    bindSleepOutsideClose();
    bindStudyEvents();
  }

  function bindStudyEvents() {
    const cb = uiState.callbacks || {};
    const item = getCurrentItem();

    document.querySelectorAll('[data-ar-study-tab]').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.getAttribute('data-ar-study-tab') || 'none';
        uiState.openStudyPanel = uiState.openStudyPanel === tab ? 'none' : tab;
        const slot = document.getElementById('arStudySlot');
        if (slot && item) {
          slot.outerHTML = renderStudySectionHtml(item);
          bindSleepOutsideClose();
    bindStudyEvents();
        }
      };
    });

    document.querySelectorAll('[data-ar-zoom-src]').forEach((btn) => {
      btn.onclick = () => {
        const src = btn.getAttribute('data-ar-zoom-src');
        const alt = btn.getAttribute('data-ar-zoom-alt') || 'Sơ đồ minh họa';
        if (!src) return;
        if (typeof cb.onPreviewImage === 'function') {
          cb.onPreviewImage(src, alt);
        } else {
          window.open(src, '_blank', 'noopener,noreferrer');
        }
      };
    });
  }

  async function handleToggleMastered(itemId) {
    const cb = uiState.callbacks || {};
    if (!cb.onToggleMastered || !uiState.overview) return;
    try {
      const res = await cb.onToggleMastered(itemId);
      if (res && res.item) {
        const idx = uiState.overview.items.findIndex((x) => x.id === res.item.id);
        if (idx >= 0) uiState.overview.items[idx] = res.item;
        if (res.summary) uiState.overview.summary = res.summary;
        updateHeaderSlot();
        updatePlayerStatusOnly();
        updateListSlot();
      }
    } catch (err) {
      if (cb.onToast) cb.onToast('error', err.message);
    }
  }

  function updatePlayerSlot(forceReloadAudio) {
    const slot = document.getElementById('arPlayerSlot');
    if (!slot) return;
    const currentAudio = document.getElementById('arAudioPlayer');
    const item = getCurrentItem();
    if (!forceReloadAudio && currentAudio && item && currentAudio.getAttribute('src') === item.audioUrl) {
      updatePlayerStatusOnly();
      return;
    }
    slot.innerHTML = renderPlayerInnerHtml(item);
    bindPlayerEvents();
  }

  function updateListHighlights() {
    const scrollBox = document.getElementById('arListSlot');
    let activeRow = null;
    document.querySelectorAll('[data-ar-item]').forEach((row) => {
      const id = row.getAttribute('data-ar-item');
      const active = id === uiState.currentId;
      if (active) activeRow = row;
      row.classList.toggle('is-current', active);
      const ico = row.querySelector('.ar-item-play-ico');
      if (ico) {
        ico.innerHTML = active
          ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>'
          : '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7,5 19,12 7,19"></polygon></svg>';
      }
    });

    if (scrollBox && activeRow) {
      const rowTop = activeRow.offsetTop;
      const rowBottom = rowTop + activeRow.offsetHeight;
      const viewTop = scrollBox.scrollTop;
      const viewBottom = viewTop + scrollBox.clientHeight;
      if (rowTop < viewTop) {
        scrollBox.scrollTop = Math.max(0, rowTop - 8);
      } else if (rowBottom > viewBottom) {
        scrollBox.scrollTop = rowBottom - scrollBox.clientHeight + 8;
      }
    }
  }

  function bindListEvents() {
    document.querySelectorAll('[data-ar-play-item]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-ar-play-item');
        if (id) selectItem(id, true);
      };
    });
    document.querySelectorAll('[data-ar-quick-master]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-ar-quick-master');
        if (id) handleToggleMastered(id);
      };
    });
  }

  function updateListSlot() {
    const slot = document.getElementById('arListSlot');
    if (!slot) return;
    slot.innerHTML = renderListInnerHtml();
    bindListEvents();
    const countEl = document.getElementById('arFilteredCount');
    if (countEl && uiState.overview && Array.isArray(uiState.overview.items)) {
      countEl.textContent = `Hiển thị ${getFilteredItems().length}/${uiState.overview.items.length}`;
    }
  }

  function bindFilterEvents() {
    document.querySelectorAll('[data-ar-cat]').forEach((btn) => {
      btn.onclick = () => {
        uiState.activeCategory = btn.getAttribute('data-ar-cat') || 'all';
        document.querySelectorAll('[data-ar-cat]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        updateListSlot();
      };
    });

    const searchInput = document.getElementById('arSearchInput');
    if (searchInput) {
      searchInput.oninput = () => {
        uiState.searchQuery = searchInput.value;
        updateListSlot();
      };
    }

    const unmasteredCheck = document.getElementById('arOnlyUnmasteredCheck');
    if (unmasteredCheck) {
      unmasteredCheck.onchange = () => {
        uiState.onlyUnmastered = unmasteredCheck.checked;
        updateListSlot();
      };
    }
  }

  function destroy() {
    clearSleepTimerInterval();
    if (sleepOutsideClickHandler) {
      document.removeEventListener('click', sleepOutsideClickHandler);
      sleepOutsideClickHandler = null;
    }
    uiState.sleepMode = 'off';
    uiState.sleepEndsAt = null;
    uiState.sleepMenuOpen = false;
    const audioEl = document.getElementById('arAudioPlayer');
    if (audioEl) {
      try {
        audioEl.pause();
      } catch {
        // Ignore
      }
    }
    if (document.body) {
      document.body.classList.remove('ar-view-active');
    }
    uiState.container = null;
  }

  function renderAudioReviewView(container, overview, callbacks) {
    uiState.container = container;
    uiState.overview = overview;
    uiState.callbacks = callbacks || {};
    if (document.body) {
      document.body.classList.add('ar-view-active');
    }

    const items = (overview && overview.items) || [];
    if (!uiState.currentId || !items.some((x) => x.id === uiState.currentId)) {
      uiState.currentId = items[0] ? items[0].id : null;
    }

    container.innerHTML = `
      <div class="ar-page">
        <div id="arHeaderSlot">${renderHeaderHtml()}</div>
        <div class="ar-workspace">
          <div class="card ar-player-card" id="arPlayerSlot">${renderPlayerInnerHtml(
            getCurrentItem()
          )}</div>
          <div class="card ar-playlist-card">
            <div class="ar-playlist-head" id="arFilterSlot">${renderFilterHtml()}</div>
            <div class="ar-list-scroll" id="arListSlot">${renderListInnerHtml()}</div>
          </div>
        </div>
      </div>
    `;

    bindHeaderEvents();
    bindPlayerEvents();
    bindFilterEvents();
    bindListEvents();
  }

  window.QuizAudioReview = {
    renderAudioReviewView,
    destroy,
  };
})();
