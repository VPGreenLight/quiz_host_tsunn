(function () {
  const SPEED_STORAGE_KEY = 'qh_audio_speed';
  const SPEED_PRESETS = [0.75, 1, 1.25, 1.5, 2];

  const uiState = {
    container: null,
    overview: null,
    callbacks: null,
    activeCategory: 'all', // 'all' | 'part1' | 'part2' | 'topic' | 'mix'
    onlyUnmastered: false,
    searchQuery: '',
    currentId: null,
    autoNext: true,
    loopOne: false,
    shuffle: false,
    speed: loadSavedSpeed(),
    shouldAutoPlayNext: false,
    lastRecordedPlayKey: '',
  };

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
        const hay = `${foldVi(item.code)} ${foldVi(item.prompt)} ${foldVi(item.note)}`;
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

  function renderPlayerInnerHtml(item) {
    if (!item) {
      return '<p class="muted" style="margin:0;">Không có bài audio nào trong danh sách.</p>';
    }
    const speedBtns = SPEED_PRESETS.map(
      (spd) => `
      <button type="button" class="btn btn-xs ${
        uiState.speed === spd ? 'btn-primary' : 'btn-outline'
      }" data-ar-speed="${spd}">${spd}x</button>
    `
    ).join('');

    return `
      <div class="ar-player-meta">
        <div class="badges">
          <span class="badge badge-blue">${esc(item.code)}</span>
          <span class="badge">${esc(getCategoryLabel(item.categoryId))}</span>
          <span class="badge">${formatDuration(item.durationSec)}</span>
          ${item.playCount > 0 ? `<span class="badge badge-green">Đã nghe ${item.playCount} lượt</span>` : ''}
          ${item.note ? `<span class="badge badge-amber">${esc(item.note)}</span>` : ''}
        </div>
        <button type="button" class="btn btn-sm ${
          item.mastered ? 'btn-success' : 'btn-outline'
        }" id="arToggleMasteredBtn">
          ${item.mastered ? 'Đã thuộc câu này' : 'Đánh dấu đã thuộc'}
        </button>
      </div>

      <div class="ar-prompt-box">
        <div class="ar-prompt-kicker">Yêu cầu đề bài (tự nhẩm ý chính rồi bấm nghe để đối chiếu)</div>
        <h3 class="ar-prompt-text">${esc(item.prompt)}</h3>
      </div>

      <audio id="arAudioPlayer" class="ar-audio-el" controls preload="metadata" src="${esc(
        item.audioUrl
      )}"></audio>

      <div class="ar-controls-bar">
        <div class="ar-nav-btns">
          <button type="button" class="btn btn-outline btn-sm" id="arPrevBtn">Câu trước</button>
          <button type="button" class="btn btn-outline btn-sm" id="arSeekBackBtn">-10s</button>
          <button type="button" class="btn btn-outline btn-sm" id="arSeekFwdBtn">+10s</button>
          <button type="button" class="btn btn-primary btn-sm" id="arNextBtn">Câu tiếp</button>
        </div>

        <div class="ar-speed-group" role="group" aria-label="Tốc độ phát">
          <span class="muted ar-speed-label">Tốc độ:</span>
          ${speedBtns}
        </div>

        <div class="ar-mode-toggles">
          <button type="button" class="btn btn-xs ${
            uiState.autoNext ? 'btn-primary' : 'btn-outline'
          }" id="arAutoNextBtn" aria-pressed="${uiState.autoNext ? 'true' : 'false'}">Tự chuyển bài</button>
          <button type="button" class="btn btn-xs ${
            uiState.loopOne ? 'btn-primary' : 'btn-outline'
          }" id="arLoopOneBtn" aria-pressed="${uiState.loopOne ? 'true' : 'false'}">Lặp 1 câu</button>
          <button type="button" class="btn btn-xs ${
            uiState.shuffle ? 'btn-primary' : 'btn-outline'
          }" id="arShuffleBtn" aria-pressed="${uiState.shuffle ? 'true' : 'false'}">Ngẫu nhiên</button>
        </div>
      </div>

      ${
        item.transcript
          ? `
            <details class="ar-transcript-details">
              <summary>Xem văn bản gợi ý trả lời</summary>
              <div class="ar-transcript-body">${esc(item.transcript)}</div>
            </details>
          `
          : ''
      }
    `;
  }

  function renderFilterHtml() {
    const ov = uiState.overview;
    if (!ov) return '';
    const items = ov.items || [];
    const filteredCount = getFilteredItems().length;
    const counts = {
      all: items.length,
      part1: items.filter((x) => x.categoryId === 'part1').length,
      part2: items.filter((x) => x.categoryId === 'part2').length,
      topic: items.filter((x) => x.categoryId === 'topic').length,
      mix: items.filter((x) => x.categoryId === 'mix').length,
    };

    const catBtns = [
      { id: 'all', label: `Tất cả (${counts.all})` },
      ...(ov.categories || []).map((c) => ({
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
        <input
          type="search"
          id="arSearchInput"
          placeholder="Tìm theo số câu (VD: 1.9, 2.15) hoặc từ khóa (bế tắc, đổi trang, PCB)..."
          value="${esc(uiState.searchQuery)}"
        />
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
          message: 'Bạn có chắc muốn xóa toàn bộ trạng thái Đã thuộc và số lượt nghe của 46 bài?',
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
      toggleBtn.textContent = item.mastered ? 'Đã thuộc câu này' : 'Đánh dấu đã thuộc';
    }
    const metaBadges = document.querySelector('#arPlayerSlot .ar-player-meta .badges');
    if (metaBadges && item) {
      metaBadges.innerHTML = `
        <span class="badge badge-blue">${esc(item.code)}</span>
        <span class="badge">${esc(getCategoryLabel(item.categoryId))}</span>
        <span class="badge">${formatDuration(item.durationSec)}</span>
        ${item.playCount > 0 ? `<span class="badge badge-green">Đã nghe ${item.playCount} lượt</span>` : ''}
        ${item.note ? `<span class="badge badge-amber">${esc(item.note)}</span>` : ''}
      `;
    }
  }

  function bindPlayerEvents() {
    const cb = uiState.callbacks || {};
    const audioEl = document.getElementById('arAudioPlayer');
    const item = getCurrentItem();

    if (audioEl) {
      audioEl.playbackRate = uiState.speed;
      audioEl.loop = uiState.loopOne;

      audioEl.onplay = () => {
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
        if (audioEl) audioEl.currentTime = Math.max(0, audioEl.currentTime - 10);
      };
    }

    const fwd10Btn = document.getElementById('arSeekFwdBtn');
    if (fwd10Btn) {
      fwd10Btn.onclick = () => {
        if (audioEl) {
          const maxT = Number.isFinite(audioEl.duration) ? audioEl.duration : audioEl.currentTime + 10;
          audioEl.currentTime = Math.min(maxT, audioEl.currentTime + 10);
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
          b.classList.toggle('btn-primary', active);
          b.classList.toggle('btn-outline', !active);
        });
      };
    });

    const autoBtn = document.getElementById('arAutoNextBtn');
    if (autoBtn) {
      autoBtn.onclick = () => {
        uiState.autoNext = !uiState.autoNext;
        autoBtn.classList.toggle('btn-primary', uiState.autoNext);
        autoBtn.classList.toggle('btn-outline', !uiState.autoNext);
        autoBtn.setAttribute('aria-pressed', uiState.autoNext ? 'true' : 'false');
      };
    }

    const loopBtn = document.getElementById('arLoopOneBtn');
    if (loopBtn) {
      loopBtn.onclick = () => {
        uiState.loopOne = !uiState.loopOne;
        if (audioEl) audioEl.loop = uiState.loopOne;
        loopBtn.classList.toggle('btn-primary', uiState.loopOne);
        loopBtn.classList.toggle('btn-outline', !uiState.loopOne);
        loopBtn.setAttribute('aria-pressed', uiState.loopOne ? 'true' : 'false');
      };
    }

    const shuffleBtn = document.getElementById('arShuffleBtn');
    if (shuffleBtn) {
      shuffleBtn.onclick = () => {
        uiState.shuffle = !uiState.shuffle;
        shuffleBtn.classList.toggle('btn-primary', uiState.shuffle);
        shuffleBtn.classList.toggle('btn-outline', !uiState.shuffle);
        shuffleBtn.setAttribute('aria-pressed', uiState.shuffle ? 'true' : 'false');
      };
    }

    const masterBtn = document.getElementById('arToggleMasteredBtn');
    if (masterBtn && item) {
      masterBtn.onclick = () => handleToggleMastered(item.id);
    }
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
    const audioEl = document.getElementById('arAudioPlayer');
    if (audioEl) {
      try {
        audioEl.pause();
      } catch {
        // Ignore
      }
    }
    uiState.container = null;
  }

  function renderAudioReviewView(container, overview, callbacks) {
    uiState.container = container;
    uiState.overview = overview;
    uiState.callbacks = callbacks || {};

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
