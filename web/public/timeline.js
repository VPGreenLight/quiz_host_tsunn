(function () {
  const { escapeHtml } = window.QuizMarkdown;
  const MASTERED_STORAGE_KEY = 'qh_lsd_timeline_mastered_v1';

  const ERA_PILL_LABELS = {
    'era-0': '1858–1929',
    'era-1': '1930–1945',
    'era-2': '1945–1975',
    'era-3': '1975–nay',
  };

  const PACK_SHORT_TITLES = {
    'cuong-linh': '5 Bản Cương lĩnh',
    'mat-tran': '8 Tên Mặt trận',
    'cong-nghiep-hoa': 'Đường lối CNH',
    'kttt-kttn': 'KTTT & KTTN',
    'doi-ngoai': 'Đối ngoại VII–XIII',
    'chien-luoc-my': '4 Chiến lược Mỹ',
  };

  function loadMasteredIds() {
    try {
      const raw = localStorage.getItem(MASTERED_STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveMasteredIds(set) {
    try {
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage error
    }
  }

  function normalizeVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  const tlState = {
    rootEl: null,
    data: null,
    callbacks: null,
    activeTab: 'timeline', // 'timeline' | 'congresses' | 'flashcards'
    congressSubTab: 'congresses', // 'congresses' | 'packs'
    compareExpanded: false,
    search: '',
    eraId: 'all',
    category: 'all',
    onlyUnmastered: false,
    blurMode: false,
    revealedSections: new Set(),
    selectedId: null,
    mobileDetailOpen: false,
    compareIds: ['1986-12-dh6', '1991-06-dh7', '2011-01-dh11'],
    activeComparisonPackId: 'cuong-linh',
    fcEra: 'all',
    fcCategory: 'all',
    fcOnlyUnmastered: false,
    fcDirection: 'milestone_to_policy',
    fcOrder: [],
    fcIndex: 0,
    fcFlipped: false,
    masteredIds: loadMasteredIds(),
  };

  function getCategoryMeta(catId) {
    const cats = (tlState.data && tlState.data.categories) || [];
    return (
      cats.find((c) => c.id === catId) || {
        id: catId,
        label: catId,
        icon: '📌',
        colorKey: 'blue',
      }
    );
  }

  function getEraMeta(eraId) {
    const eras = (tlState.data && tlState.data.eras) || [];
    return (
      eras.find((e) => e.id === eraId) || {
        id: eraId,
        title: eraId,
        shortTitle: eraId,
        range: '',
        description: '',
      }
    );
  }

  function getMilestoneById(id) {
    if (!tlState.data) return null;
    return tlState.data.milestones.find((m) => m.id === id) || null;
  }

  function getFilteredMilestones() {
    if (!tlState.data) return [];
    const kw = normalizeVi(tlState.search);
    return tlState.data.milestones.filter((m) => {
      if (tlState.eraId !== 'all' && m.eraId !== tlState.eraId) return false;
      if (tlState.category !== 'all' && m.category !== tlState.category) return false;
      if (tlState.onlyUnmastered && tlState.masteredIds.has(m.id)) return false;
      if (kw) {
        const haystack = normalizeVi(
          [
            m.dateDisplay,
            m.title,
            m.subtitle,
            m.location || '',
            (m.leaders || []).join(' '),
            m.context,
            m.keyDecisions.join(' '),
            m.policiesAndGoals.join(' '),
            m.significance,
            m.examTips || '',
            m.keywords.join(' '),
          ].join(' ')
        );
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }

  function getFlashcardPool() {
    if (!tlState.data) return [];
    return tlState.data.milestones.filter((m) => {
      if (tlState.fcEra !== 'all' && m.eraId !== tlState.fcEra) return false;
      if (tlState.fcCategory !== 'all' && m.category !== tlState.fcCategory) return false;
      if (tlState.fcOnlyUnmastered && tlState.masteredIds.has(m.id)) return false;
      return true;
    });
  }

  function syncFlashcardOrder(shuffle) {
    const pool = getFlashcardPool();
    const ids = pool.map((m) => m.id);
    if (shuffle) {
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
    tlState.fcOrder = ids;
    tlState.fcIndex = 0;
    tlState.fcFlipped = false;
  }

  function getOrderedFlashcards() {
    const pool = getFlashcardPool();
    const byId = new Map(pool.map((m) => [m.id, m]));
    const ordered = [];
    for (const id of tlState.fcOrder) {
      const m = byId.get(id);
      if (m) {
        ordered.push(m);
        byId.delete(id);
      }
    }
    for (const m of byId.values()) {
      ordered.push(m);
    }
    tlState.fcOrder = ordered.map((m) => m.id);
    if (tlState.fcIndex >= ordered.length) {
      tlState.fcIndex = Math.max(0, ordered.length - 1);
    }
    return ordered;
  }

  function toggleMastered(milestoneId) {
    if (tlState.masteredIds.has(milestoneId)) {
      tlState.masteredIds.delete(milestoneId);
    } else {
      tlState.masteredIds.add(milestoneId);
    }
    saveMasteredIds(tlState.masteredIds);
  }

  function updateMasteredBadge() {
    const badge = document.getElementById('tlMasteredBadge');
    if (!badge || !tlState.data) return;
    const total = tlState.data.milestones.length;
    const done = tlState.data.milestones.filter((m) =>
      tlState.masteredIds.has(m.id)
    ).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    badge.innerHTML = `
      <span class="tl-progress-text">Đã thuộc <strong>${done}/${total}</strong></span>
      <span class="tl-progress-mini" aria-hidden="true"><span class="tl-progress-mini-fill" style="width:${pct}%;"></span></span>
    `;
  }

  function jumpToMilestoneInTimeline(milestoneId) {
    const m = getMilestoneById(milestoneId);
    if (!m) return;
    tlState.activeTab = 'timeline';
    const visible = getFilteredMilestones();
    if (!visible.some((x) => x.id === milestoneId)) {
      tlState.search = '';
      tlState.eraId = 'all';
      tlState.category = 'all';
      tlState.onlyUnmastered = false;
    }
    tlState.selectedId = milestoneId;
    tlState.mobileDetailOpen = false;
    tlState.revealedSections.clear();
    renderFull();
    requestAnimationFrame(() => {
      const activeItem = document.querySelector(
        `.tl-rail-item[data-tl-id="${CSS.escape(milestoneId)}"]`
      );
      if (activeItem) {
        activeItem.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    });
  }

  function renderEditorialSection(sectionKey, heading, innerHtml, blurable, isTip) {
    const isBlurred =
      blurable && tlState.blurMode && !tlState.revealedSections.has(sectionKey);
    const cls = [
      'tl-section',
      isTip ? 'tl-tip-box' : '',
      isBlurred ? 'is-blurred' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <div
        class="${cls}"
        ${blurable ? `data-reveal-section="${escapeHtml(sectionKey)}"` : ''}
        title="${isBlurred ? 'Bấm để lật xem phần này' : ''}"
      >
        <div class="tl-section-title-row">
          <h4>${escapeHtml(heading)}</h4>
          ${isBlurred ? '<span class="tl-reveal-hint">👁 Bấm để xem</span>' : ''}
        </div>
        <div class="tl-section-body">${innerHtml}</div>
      </div>
    `;
  }

  function buildDetailInnerHtml(m, filteredList, isDrawer) {
    if (!m) {
      return `
        <div class="card tl-empty-state">
          <p style="margin:0; font-weight:600;">Không có mốc lịch sử nào khớp bộ lọc.</p>
          <p class="muted" style="margin:6px 0 12px;">Thử xóa từ khóa hoặc chuyển bộ lọc về Tất cả.</p>
          <button type="button" class="btn btn-outline btn-sm" data-tl-reset-filters="1">Đặt lại bộ lọc</button>
        </div>
      `;
    }

    const cat = getCategoryMeta(m.category);
    const era = getEraMeta(m.eraId);
    const isMastered = tlState.masteredIds.has(m.id);
    const curIdx = filteredList.findIndex((x) => x.id === m.id);
    const prevM = curIdx > 0 ? filteredList[curIdx - 1] : null;
    const nextM =
      curIdx >= 0 && curIdx < filteredList.length - 1
        ? filteredList[curIdx + 1]
        : null;

    const decisionsHtml = `<ul>${m.keyDecisions
      .map((d) => `<li>${escapeHtml(d)}</li>`)
      .join('')}</ul>`;
    const policiesHtml = `<ul>${m.policiesAndGoals
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join('')}</ul>`;

    const metaParts = [];
    if (m.location) metaParts.push(`📍 ${escapeHtml(m.location)}`);
    if (m.leaders && m.leaders.length) {
      metaParts.push(`👤 ${escapeHtml(m.leaders.join(', '))}`);
    }

    const quizActionsHtml =
      m.relatedQuestionCount > 0
        ? `
          <div class="tl-quiz-cta-group">
            <button type="button" class="btn btn-primary btn-sm" data-tl-practice="${escapeHtml(m.id)}" data-tl-mode="practice">
              📝 Luyện ${m.relatedQuestionCount > 25 ? `25/${m.relatedQuestionCount}` : m.relatedQuestionCount} câu trắc nghiệm
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-tl-practice="${escapeHtml(m.id)}" data-tl-mode="practice_reveal">
              Xem đáp án ngay
            </button>
          </div>
        `
        : `<span class="muted" style="font-size:0.82rem;">Mốc cập nhật bổ sung (ngoài ngân hàng câu hỏi 2021).</span>`;

    return `
      <div class="card tl-detail-card">
        <div class="tl-detail-top">
          <div class="tl-detail-badges">
            <span class="tl-cat-pill tl-cat-${escapeHtml(cat.colorKey)}">${cat.icon} ${escapeHtml(cat.label)}</span>
            <span class="tl-date-pill">${escapeHtml(m.dateDisplay)}</span>
            <span class="muted tl-era-inline">${escapeHtml(era.shortTitle)}</span>
          </div>
          <div class="tl-detail-top-actions">
            <button
              type="button"
              class="btn btn-sm ${isMastered ? 'btn-success' : 'btn-outline'}"
              data-tl-toggle-master="${escapeHtml(m.id)}"
            >
              ${isMastered ? '✓ Đã thuộc' : 'Đánh dấu đã thuộc'}
            </button>
            ${
              isDrawer
                ? `<button type="button" class="btn btn-outline btn-sm" data-tl-close-drawer="1" aria-label="Đóng chi tiết">✕</button>`
                : ''
            }
          </div>
        </div>

        <h3 class="tl-detail-title">${escapeHtml(m.title)}</h3>
        <p class="tl-detail-subtitle">${escapeHtml(m.subtitle)}</p>
        ${
          metaParts.length > 0
            ? `<div class="tl-meta-inline">${metaParts.join(' &nbsp;•&nbsp; ')}</div>`
            : ''
        }

        <div class="tl-detail-sections">
          ${renderEditorialSection(
            `${m.id}:context`,
            '1. Bối cảnh',
            `<p style="margin:0;">${escapeHtml(m.context)}</p>`,
            false,
            false
          )}

          ${renderEditorialSection(
            `${m.id}:decisions`,
            '2. Sự kiện & Quyết định chính',
            decisionsHtml,
            true,
            false
          )}

          ${renderEditorialSection(
            `${m.id}:policies`,
            '3. Đường lối, Chính sách & Mục tiêu',
            policiesHtml,
            true,
            false
          )}

          ${renderEditorialSection(
            `${m.id}:significance`,
            '4. Ý nghĩa lịch sử',
            `<p style="margin:0;">${escapeHtml(m.significance)}</p>`,
            true,
            false
          )}

          ${
            m.examTips
              ? renderEditorialSection(
                  `${m.id}:tips`,
                  '💡 Mẹo nhớ & Bẫy thi',
                  `<p style="margin:0;">${escapeHtml(m.examTips)}</p>`,
                  true,
                  true
                )
              : ''
          }
        </div>

        <div class="tl-source-note">Nguồn: ${escapeHtml(m.sourceNote)}</div>

        <div class="tl-detail-footer">
          <div class="tl-quiz-cta-wrap">${quizActionsHtml}</div>
          <div class="tl-prev-next">
            <button
              type="button"
              class="btn btn-outline btn-sm"
              ${prevM ? `data-tl-select="${escapeHtml(prevM.id)}"` : 'disabled'}
              title="${prevM ? escapeHtml(prevM.title) : ''}"
            >← Trước</button>
            <span class="muted" style="font-size:0.8rem; font-variant-numeric:tabular-nums;">${curIdx + 1}/${filteredList.length}</span>
            <button
              type="button"
              class="btn btn-outline btn-sm"
              ${nextM ? `data-tl-select="${escapeHtml(nextM.id)}"` : 'disabled'}
              title="${nextM ? escapeHtml(nextM.title) : ''}"
            >Sau →</button>
          </div>
        </div>
      </div>
    `;
  }

  function buildRailHtml(filteredList, selectedId) {
    if (filteredList.length === 0) {
      return `
        <div class="card tl-empty-state">
          <p style="margin:0; font-weight:600;">Không tìm thấy mốc phù hợp.</p>
          <button type="button" class="btn btn-outline btn-sm" style="margin-top:10px;" data-tl-reset-filters="1">Xem tất cả mốc</button>
        </div>
      `;
    }

    const groups = [];
    const groupMap = new Map();
    for (const m of filteredList) {
      if (!groupMap.has(m.eraId)) {
        const g = { era: getEraMeta(m.eraId), items: [] };
        groupMap.set(m.eraId, g);
        groups.push(g);
      }
      groupMap.get(m.eraId).items.push(m);
    }

    return groups
      .map(
        (g) => `
          <div class="tl-era-group">
            <div class="tl-era-sticky-head">
              <span class="tl-era-sticky-title">${escapeHtml(g.era.shortTitle)}</span>
              <span class="tl-era-count">${g.items.length} mốc</span>
            </div>
            <div class="tl-rail-items">
              ${g.items
                .map((m) => {
                  const cat = getCategoryMeta(m.category);
                  const isActive = m.id === selectedId;
                  const isMastered = tlState.masteredIds.has(m.id);
                  return `
                    <button
                      type="button"
                      class="tl-rail-item ${isActive ? 'is-active' : ''} ${isMastered ? 'is-mastered' : ''}"
                      data-tl-id="${escapeHtml(m.id)}"
                    >
                      <span class="tl-rail-marker tl-marker-${escapeHtml(cat.colorKey)} ${m.category === 'congress' ? 'is-diamond' : ''}" aria-hidden="true"></span>
                      <div class="tl-rail-body">
                        <div class="tl-rail-meta">
                          <span class="tl-rail-date">${escapeHtml(m.dateDisplay)}</span>
                          ${isMastered ? '<span class="tl-master-dot" title="Đã thuộc">✓</span>' : ''}
                        </div>
                        <div class="tl-rail-title">${escapeHtml(m.title)}</div>
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
      )
      .join('');
  }

  function refreshTimelineDynamicParts() {
    const filtered = getFilteredMilestones();
    if (!filtered.some((m) => m.id === tlState.selectedId)) {
      tlState.selectedId = filtered.length > 0 ? filtered[0].id : null;
    }
    const selected =
      filtered.find((m) => m.id === tlState.selectedId) || null;

    const summaryEl = document.getElementById('tlFilterSummary');
    if (summaryEl) {
      summaryEl.textContent = `${filtered.length}/${tlState.data.milestones.length} mốc`;
    }

    const railEl = document.getElementById('tlRailList');
    if (railEl) {
      railEl.innerHTML = buildRailHtml(filtered, selected ? selected.id : null);
      bindDynamicTimelineEvents(railEl);
    }

    const detailEl = document.getElementById('tlDetailPane');
    if (detailEl) {
      detailEl.innerHTML = buildDetailInnerHtml(selected, filtered, false);
      bindDynamicTimelineEvents(detailEl);
    }

    const drawerEl = document.getElementById('tlMobileDrawer');
    if (drawerEl) {
      if (tlState.mobileDetailOpen && selected) {
        drawerEl.classList.add('is-open');
        drawerEl.innerHTML = `
          <div class="tl-drawer-backdrop" data-tl-close-drawer="1"></div>
          <div class="tl-drawer-sheet">
            ${buildDetailInnerHtml(selected, filtered, true)}
          </div>
        `;
        bindDynamicTimelineEvents(drawerEl);
      } else {
        drawerEl.classList.remove('is-open');
        drawerEl.innerHTML = '';
      }
    }

    updateMasteredBadge();
  }

  function bindDynamicTimelineEvents(scope) {
    scope.querySelectorAll('[data-tl-id]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-tl-id');
        tlState.selectedId = id;
        tlState.revealedSections.clear();
        if (window.innerWidth <= 900) {
          tlState.mobileDetailOpen = true;
        }
        refreshTimelineDynamicParts();
      };
    });

    scope.querySelectorAll('[data-tl-select]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-tl-select');
        if (!id) return;
        tlState.selectedId = id;
        tlState.revealedSections.clear();
        refreshTimelineDynamicParts();
        requestAnimationFrame(() => {
          const item = document.querySelector(
            `.tl-rail-item[data-tl-id="${CSS.escape(id)}"]`
          );
          if (item) item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      };
    });

    scope.querySelectorAll('[data-tl-toggle-master]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-tl-toggle-master');
        toggleMastered(id);
        refreshTimelineDynamicParts();
      };
    });

    scope.querySelectorAll('[data-tl-close-drawer]').forEach((btn) => {
      btn.onclick = () => {
        tlState.mobileDetailOpen = false;
        refreshTimelineDynamicParts();
      };
    });

    scope.querySelectorAll('[data-reveal-section]').forEach((box) => {
      box.onclick = () => {
        if (!tlState.blurMode) return;
        const key = box.getAttribute('data-reveal-section');
        if (tlState.revealedSections.has(key)) {
          tlState.revealedSections.delete(key);
        } else {
          tlState.revealedSections.add(key);
        }
        box.classList.toggle('is-blurred', !tlState.revealedSections.has(key));
        const hint = box.querySelector('.tl-reveal-hint');
        if (hint) {
          hint.style.display = tlState.revealedSections.has(key)
            ? 'none'
            : 'inline-flex';
        }
      };
    });

    scope.querySelectorAll('[data-tl-practice]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-tl-practice');
        const mode = btn.getAttribute('data-tl-mode') || 'practice';
        const m = getMilestoneById(id);
        if (
          m &&
          m.relatedQuestionIds.length > 0 &&
          tlState.callbacks &&
          tlState.callbacks.onStartPractice
        ) {
          tlState.callbacks.onStartPractice(m.relatedQuestionIds, mode, m);
        }
      };
    });

    scope.querySelectorAll('[data-tl-reset-filters]').forEach((btn) => {
      btn.onclick = () => {
        tlState.search = '';
        tlState.eraId = 'all';
        tlState.category = 'all';
        tlState.onlyUnmastered = false;
        renderFull();
      };
    });
  }

  function renderTimelineTabHtml() {
    const eras = tlState.data.eras;
    const cats = tlState.data.categories;

    return `
      <div class="card tl-toolbar">
        <div class="tl-search-row">
          <div class="tl-search-input-wrap">
            <input
              type="text"
              id="tlSearchInput"
              value="${escapeHtml(tlState.search)}"
              placeholder="🔍 Tìm nhanh không dấu: Khoán 10, Pác Bó, Đổi mới, 1945..."
              autocomplete="off"
            />
            ${
              tlState.search
                ? '<button type="button" class="tl-search-clear" id="tlClearSearchBtn" title="Xóa tìm kiếm">✕</button>'
                : ''
            }
          </div>

          <select id="tlCatSelect" class="tl-cat-select" aria-label="Lọc theo phân loại">
            <option value="all" ${tlState.category === 'all' ? 'selected' : ''}>Tất cả phân loại</option>
            ${cats
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.id)}" ${tlState.category === c.id ? 'selected' : ''}>${c.icon} ${escapeHtml(c.label)}</option>`
              )
              .join('')}
          </select>

          <div class="tl-toolbar-toggles">
            <label class="cfg-toggle-chip">
              <input type="checkbox" id="tlOnlyUnmasteredCheck" ${tlState.onlyUnmastered ? 'checked' : ''} />
              <span>Chưa thuộc</span>
            </label>
            <label class="cfg-toggle-chip" title="Che phần quyết định, chính sách & mẹo thi để tự nhẩm nhớ lại">
              <input type="checkbox" id="tlBlurModeCheck" ${tlState.blurMode ? 'checked' : ''} />
              <span>👁 Tự kiểm tra</span>
            </label>
          </div>
        </div>

        <div class="tl-filter-row">
          <div class="tl-chip-group">
            <button type="button" class="tl-chip ${tlState.eraId === 'all' ? 'is-active' : ''}" data-tl-era="all">Tất cả (${tlState.data.milestones.length})</button>
            ${eras
              .map(
                (e) =>
                  `<button type="button" class="tl-chip ${tlState.eraId === e.id ? 'is-active' : ''}" data-tl-era="${escapeHtml(e.id)}">${escapeHtml(ERA_PILL_LABELS[e.id] || e.shortTitle)}</button>`
              )
              .join('')}
          </div>
          <span class="tl-filter-summary muted" id="tlFilterSummary"></span>
        </div>
      </div>

      <div class="tl-workspace">
        <div class="tl-rail-col" id="tlRailList"></div>
        <div class="tl-detail-col" id="tlDetailPane"></div>
      </div>
      <div class="tl-mobile-drawer" id="tlMobileDrawer"></div>
    `;
  }

  function renderCongressesTabHtml() {
    const congresses = tlState.data.congresses;
    const packs = tlState.data.comparisons;
    const isPacksSubTab = tlState.congressSubTab === 'packs';

    const subSwitcherHtml = `
      <div class="tl-subnav">
        <button type="button" class="tl-chip ${!isPacksSubTab ? 'is-active' : ''}" data-tl-subtab="congresses">
          🏛️ 13 kỳ Đại hội (I–XIII)
        </button>
        <button type="button" class="tl-chip ${isPacksSubTab ? 'is-active' : ''}" data-tl-subtab="packs">
          ⚖️ 6 bảng dễ nhầm khi thi
        </button>
      </div>
    `;

    if (isPacksSubTab) {
      const activePack =
        packs.find((p) => p.id === tlState.activeComparisonPackId) || packs[0];

      return `
        ${subSwitcherHtml}
        <div class="card tl-section-card">
          <div class="tl-chip-group" style="margin-bottom:14px;">
            ${packs
              .map(
                (p) => `
                  <button
                    type="button"
                    class="tl-chip ${p.id === activePack.id ? 'is-active' : ''}"
                    data-tl-pack="${escapeHtml(p.id)}"
                  >
                    ${escapeHtml(PACK_SHORT_TITLES[p.id] || p.title)}
                  </button>
                `
              )
              .join('')}
          </div>

          <h3 style="margin:0 0 4px;">${escapeHtml(activePack.title)}</h3>
          <p class="muted" style="margin:0 0 12px;">${escapeHtml(activePack.subtitle)}</p>

          <div class="table-wrap" style="margin:0;">
            <table class="tl-matrix-table">
              <thead>
                <tr>
                  ${activePack.columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${activePack.rows
                  .map(
                    (row) => `
                    <tr>
                      ${row.cells
                        .map((cell, idx) =>
                          idx === 0
                            ? `<td><strong>${escapeHtml(cell)}</strong></td>`
                            : `<td>${escapeHtml(cell)}</td>`
                        )
                        .join('')}
                    </tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="tl-trap-callout">
            <strong>⚠️ Lưu ý bẫy thi:</strong> ${escapeHtml(activePack.examTrapNote)}
          </div>
        </div>
      `;
    }

    const selectedCongresses = tlState.compareIds
      .map((id) => congresses.find((c) => c.milestoneId === id))
      .filter(Boolean);

    const comparePanelHtml = tlState.compareExpanded
      ? `
        <div class="card tl-section-card tl-compare-drawer">
          <div class="tl-section-head">
            <div>
              <h3 style="margin:0;">So sánh song song (${selectedCongresses.length} kỳ đã chọn)</h3>
              <p class="muted" style="margin:2px 0 0; font-size:0.84rem;">Chọn nhanh cặp dễ nhầm hoặc tự bấm "+ So sánh" trong bảng bên dưới (tối đa 4 kỳ).</p>
            </div>
            <div class="tl-presets">
              <button type="button" class="btn btn-outline btn-sm" data-tl-preset="cnh">III–IV–V</button>
              <button type="button" class="btn btn-outline btn-sm" data-tl-preset="doimoi">VI–VII–VIII</button>
              <button type="button" class="btn btn-outline btn-sm" data-tl-preset="hoinhap">IX–XI–XIII</button>
              <button type="button" class="btn btn-outline btn-sm" id="tlToggleComparePanelBtn">Thu gọn</button>
            </div>
          </div>

          <div class="tl-compare-grid">
            ${selectedCongresses
              .map((c) => {
                const m = getMilestoneById(c.milestoneId);
                return `
                  <div class="tl-compare-card">
                    <div class="tl-compare-card-head">
                      <strong>🏛️ Đại hội ${escapeHtml(c.numberRoman)}</strong>
                      <span class="tl-date-pill">${escapeHtml(c.dateDisplay)}</span>
                    </div>
                    <div class="tl-compare-field">
                      <div class="tl-compare-label">Địa điểm &amp; Tổng Bí thư</div>
                      <div>${escapeHtml(c.location)} • <strong>${escapeHtml(c.generalSecretary)}</strong></div>
                    </div>
                    <div class="tl-compare-field">
                      <div class="tl-compare-label">Đường lối Kinh tế &amp; CNH</div>
                      <div>${escapeHtml(c.economicAndCnhLine)}</div>
                    </div>
                    <div class="tl-compare-field">
                      <div class="tl-compare-label">Mục tiêu &amp; Kế hoạch</div>
                      <div>${escapeHtml(c.keyGoalsAndPlans)}</div>
                    </div>
                    <div class="tl-compare-field">
                      <div class="tl-compare-label">Điểm mới hay ra thi</div>
                      <div>${escapeHtml(c.breakthroughs)}</div>
                    </div>
                    <div class="tl-compare-actions">
                      <button type="button" class="btn btn-outline btn-sm" data-tl-jump="${escapeHtml(c.milestoneId)}">Xem mốc →</button>
                      ${
                        m && m.relatedQuestionCount > 0
                          ? `<button type="button" class="btn btn-primary btn-sm" data-tl-practice="${escapeHtml(m.id)}" data-tl-mode="practice">📝 ${m.relatedQuestionCount} câu</button>`
                          : ''
                      }
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

    return `
      ${subSwitcherHtml}
      ${comparePanelHtml}

      <div class="card tl-section-card">
        <div class="tl-section-head">
          <div>
            <h3 style="margin:0;">Tổng hợp 13 kỳ Đại hội toàn quốc (1935 – 2021)</h3>
            <p class="muted" style="margin:2px 0 0;">Bấm vào một dòng để đọc chi tiết trong Dòng thời gian, hoặc bấm "+ So sánh" để đặt các kỳ cạnh nhau.</p>
          </div>
          <div class="tl-presets">
            <button type="button" class="btn btn-outline btn-sm" id="tlToggleComparePanelBtn">
              ${tlState.compareExpanded ? 'Thu gọn so sánh' : `⚖️ So sánh song song (${selectedCongresses.length})`}
            </button>
          </div>
        </div>

        <div class="table-wrap" style="margin:0;">
          <table class="tl-matrix-table">
            <thead>
              <tr>
                <th>Đại hội</th>
                <th>Tổng Bí thư &amp; Địa điểm</th>
                <th>Chủ trương &amp; Mục tiêu chính</th>
                <th>Điểm mới hay ra thi</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${congresses
                .map((c) => {
                  const isCompared = tlState.compareIds.includes(c.milestoneId);
                  return `
                    <tr class="tl-matrix-row" data-tl-jump="${escapeHtml(c.milestoneId)}">
                      <td style="white-space:nowrap;">
                        <div><strong>Đại hội ${escapeHtml(c.numberRoman)}</strong></div>
                        <div class="muted" style="font-size:0.78rem;">${escapeHtml(c.dateDisplay)}</div>
                      </td>
                      <td>
                        <div><strong>${escapeHtml(c.generalSecretary)}</strong></div>
                        <div class="muted" style="font-size:0.78rem;">${escapeHtml(c.location)}</div>
                      </td>
                      <td>${escapeHtml(c.keyGoalsAndPlans)}</td>
                      <td>${escapeHtml(c.breakthroughs)}</td>
                      <td style="white-space:nowrap;">
                        <button
                          type="button"
                          class="btn btn-sm ${isCompared ? 'btn-primary' : 'btn-outline'}"
                          data-tl-toggle-compare="${escapeHtml(c.milestoneId)}"
                        >${isCompared ? '✓ So sánh' : '+ So sánh'}</button>
                      </td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderFlashcardsTabHtml() {
    const eras = tlState.data.eras;
    const cats = tlState.data.categories;
    const deck = getOrderedFlashcards();
    const current = deck[tlState.fcIndex] || null;

    let cardHtml = '';
    if (!current) {
      cardHtml = `
        <div class="card tl-empty-state">
          <p style="margin:0; font-weight:600;">Không còn thẻ nào trong bộ lọc này!</p>
          <p class="muted" style="margin:6px 0 12px;">Bỏ chọn "Chưa thuộc" hoặc đổi bộ lọc để tiếp tục ôn tập.</p>
          <button type="button" class="btn btn-outline btn-sm" id="tlFcResetFilterBtn">Hiển thị tất cả thẻ</button>
        </div>
      `;
    } else {
      const cat = getCategoryMeta(current.category);
      const era = getEraMeta(current.eraId);
      const isMastered = tlState.masteredIds.has(current.id);
      const isPolicyToMilestone = tlState.fcDirection === 'policy_to_milestone';

      const keyPoints = current.policiesAndGoals
        .concat(current.keyDecisions)
        .slice(0, 4);

      const frontPrompt = isPolicyToMilestone
        ? `
            <div class="tl-fc-badges">
              <span class="badge">${escapeHtml(era.shortTitle)}</span>
              <span class="tl-cat-pill tl-cat-${escapeHtml(cat.colorKey)}">${cat.icon} ${escapeHtml(cat.label)}</span>
            </div>
            <div class="tl-fc-question-label">Đây là sự kiện / hội nghị / văn kiện nào?</div>
            <div class="tl-fc-clue-list">
              <ul>
                ${keyPoints
                  .slice(0, 3)
                  .map((line) => `<li>${escapeHtml(line)}</li>`)
                  .join('')}
              </ul>
            </div>
            <div class="tl-fc-tap-hint">Bấm thẻ hoặc nhấn Space để xem đáp án</div>
          `
        : `
            <div class="tl-fc-badges">
              <span class="tl-cat-pill tl-cat-${escapeHtml(cat.colorKey)}">${cat.icon} ${escapeHtml(cat.label)}</span>
              <span class="tl-date-pill">${escapeHtml(current.dateDisplay)}</span>
              ${isMastered ? '<span class="badge badge-green">✓ Đã thuộc</span>' : ''}
            </div>
            <h3 class="tl-fc-front-title">${escapeHtml(current.title)}</h3>
            <p class="tl-fc-front-sub">${escapeHtml(current.subtitle)}</p>
            <div class="tl-fc-tap-hint">Tự nhớ nội dung &amp; mục tiêu chính — bấm thẻ hoặc Space để lật</div>
          `;

      const backContent = `
        <div class="tl-fc-back-head">
          <div>
            <span class="tl-date-pill">${escapeHtml(current.dateDisplay)}</span>
            <strong style="margin-left:8px;">${escapeHtml(current.title)}</strong>
          </div>
          <span class="muted" style="font-size:0.8rem;">${escapeHtml(era.shortTitle)}</span>
        </div>
        <div class="tl-fc-back-scroll">
          <div class="tl-fc-back-sec">
            <strong>Điểm chính &amp; Chính sách đề ra:</strong>
            <ul>${keyPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          </div>
          <div class="tl-fc-back-sec">
            <strong>Ý nghĩa:</strong> ${escapeHtml(current.significance)}
          </div>
          ${
            current.examTips
              ? `<div class="tl-fc-back-tip"><strong>💡 Mẹo nhớ thi:</strong> ${escapeHtml(current.examTips)}</div>`
              : ''
          }
        </div>
        <div class="tl-fc-back-links">
          <button type="button" class="btn btn-outline btn-sm" data-tl-jump="${escapeHtml(current.id)}">Xem chi tiết</button>
          ${
            current.relatedQuestionCount > 0
              ? `<button type="button" class="btn btn-primary btn-sm" data-tl-practice="${escapeHtml(current.id)}" data-tl-mode="practice">📝 Luyện ${current.relatedQuestionCount > 25 ? `25/${current.relatedQuestionCount}` : current.relatedQuestionCount} câu</button>`
              : ''
          }
        </div>
      `;

      const progressPct =
        deck.length > 0
          ? Math.round(((tlState.fcIndex + 1) / deck.length) * 100)
          : 0;

      cardHtml = `
        <div class="tl-fc-progress-row">
          <span class="muted">Thẻ <strong>${tlState.fcIndex + 1} / ${deck.length}</strong> • <code>Space</code> lật thẻ, <code>←</code>/<code>→</code> chuyển</span>
          <div class="quiz-progress-bar" style="width:160px;">
            <div class="quiz-progress-fill" style="width:${progressPct}%;"></div>
          </div>
        </div>

        <div class="tl-fc-scene">
          <div class="tl-fc-card ${tlState.fcFlipped ? 'is-flipped' : ''}" id="tlFcCard">
            <div class="tl-fc-face tl-fc-front">${frontPrompt}</div>
            <div class="tl-fc-face tl-fc-back">${backContent}</div>
          </div>
        </div>

        <div class="tl-fc-controls">
          <button type="button" class="btn btn-outline" id="tlFcPrevBtn" ${tlState.fcIndex === 0 ? 'disabled' : ''}>← Trước</button>
          <div class="tl-fc-controls-mid">
            <button type="button" class="btn btn-outline" id="tlFcForgetBtn">Chưa nhớ</button>
            <button type="button" class="btn btn-success" id="tlFcMasterBtn">✓ Đã thuộc</button>
          </div>
          <button type="button" class="btn btn-outline" id="tlFcNextBtn" ${tlState.fcIndex >= deck.length - 1 ? 'disabled' : ''}>Sau →</button>
        </div>
      `;
    }

    return `
      <div class="card tl-toolbar">
        <div class="tl-fc-filter-bar">
          <select id="tlFcEraSelect" aria-label="Giai đoạn">
            <option value="all" ${tlState.fcEra === 'all' ? 'selected' : ''}>Tất cả giai đoạn</option>
            ${eras
              .map(
                (e) =>
                  `<option value="${escapeHtml(e.id)}" ${tlState.fcEra === e.id ? 'selected' : ''}>${escapeHtml(ERA_PILL_LABELS[e.id] || e.shortTitle)}</option>`
              )
              .join('')}
          </select>

          <select id="tlFcCatSelect" aria-label="Phân loại">
            <option value="all" ${tlState.fcCategory === 'all' ? 'selected' : ''}>Tất cả phân loại</option>
            ${cats
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.id)}" ${tlState.fcCategory === c.id ? 'selected' : ''}>${c.icon} ${escapeHtml(c.label)}</option>`
              )
              .join('')}
          </select>

          <select id="tlFcDirSelect" aria-label="Chiều hỏi thẻ">
            <option value="milestone_to_policy" ${tlState.fcDirection === 'milestone_to_policy' ? 'selected' : ''}>Mốc → Nhớ Chính sách</option>
            <option value="policy_to_milestone" ${tlState.fcDirection === 'policy_to_milestone' ? 'selected' : ''}>Chính sách → Đoán Mốc</option>
          </select>

          <label class="cfg-toggle-chip">
            <input type="checkbox" id="tlFcOnlyUnmastered" ${tlState.fcOnlyUnmastered ? 'checked' : ''} />
            <span>Chưa thuộc</span>
          </label>
          <button type="button" class="btn btn-outline btn-sm" id="tlFcShuffleBtn">🔀 Trộn</button>
        </div>
      </div>

      ${cardHtml}
    `;
  }

  function renderFull() {
    const root = tlState.rootEl;
    const data = tlState.data;
    if (!root || !data) return;

    const tabBodyHtml =
      tlState.activeTab === 'timeline'
        ? renderTimelineTabHtml()
        : tlState.activeTab === 'congresses'
          ? renderCongressesTabHtml()
          : renderFlashcardsTabHtml();

    root.innerHTML = `
      <div class="tl-page-header">
        <div class="tl-page-left">
          <button type="button" class="btn btn-outline btn-sm" id="tlBackSubjectBtn">← Về ${escapeHtml(data.subject.name)}</button>
          <h2 class="tl-page-title">📜 Timeline Lịch sử Đảng</h2>
        </div>
        <div class="tl-header-right">
          <div class="tl-mastered-pill" id="tlMasteredBadge"></div>
        </div>
      </div>

      <div class="tl-tabs" role="tablist" aria-label="Chế độ học Lịch sử Đảng">
        <button type="button" role="tab" class="tl-tab-btn ${tlState.activeTab === 'timeline' ? 'is-active' : ''}" data-tl-tab="timeline">
          Dòng thời gian
        </button>
        <button type="button" role="tab" class="tl-tab-btn ${tlState.activeTab === 'congresses' ? 'is-active' : ''}" data-tl-tab="congresses">
          Đại hội I–XIII &amp; So sánh
        </button>
        <button type="button" role="tab" class="tl-tab-btn ${tlState.activeTab === 'flashcards' ? 'is-active' : ''}" data-tl-tab="flashcards">
          Flashcard ôn nhanh
        </button>
      </div>

      <div class="tl-tab-panel">${tabBodyHtml}</div>
    `;

    updateMasteredBadge();

    const backBtn = document.getElementById('tlBackSubjectBtn');
    if (backBtn && tlState.callbacks && tlState.callbacks.onBackToSubject) {
      backBtn.onclick = tlState.callbacks.onBackToSubject;
    }

    root.querySelectorAll('[data-tl-tab]').forEach((btn) => {
      btn.onclick = () => {
        const nextTab = btn.getAttribute('data-tl-tab');
        if (nextTab && nextTab !== tlState.activeTab) {
          tlState.activeTab = nextTab;
          tlState.mobileDetailOpen = false;
          if (nextTab === 'flashcards' && tlState.fcOrder.length === 0) {
            syncFlashcardOrder(false);
          }
          renderFull();
        }
      };
    });

    if (tlState.activeTab === 'timeline') {
      const searchInput = document.getElementById('tlSearchInput');
      if (searchInput) {
        searchInput.oninput = (e) => {
          tlState.search = e.target.value;
          refreshTimelineDynamicParts();
          const clearBtn = document.getElementById('tlClearSearchBtn');
          if (!clearBtn && tlState.search) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'tlClearSearchBtn';
            btn.className = 'tl-search-clear';
            btn.title = 'Xóa tìm kiếm';
            btn.textContent = '✕';
            btn.onclick = () => {
              tlState.search = '';
              renderFull();
            };
            searchInput.parentElement.appendChild(btn);
          } else if (clearBtn && !tlState.search) {
            clearBtn.remove();
          }
        };
      }

      const clearSearchBtn = document.getElementById('tlClearSearchBtn');
      if (clearSearchBtn) {
        clearSearchBtn.onclick = () => {
          tlState.search = '';
          renderFull();
        };
      }

      const catSelect = document.getElementById('tlCatSelect');
      if (catSelect) {
        catSelect.onchange = () => {
          tlState.category = catSelect.value || 'all';
          refreshTimelineDynamicParts();
        };
      }

      const onlyUnmasteredCheck = document.getElementById('tlOnlyUnmasteredCheck');
      if (onlyUnmasteredCheck) {
        onlyUnmasteredCheck.onchange = () => {
          tlState.onlyUnmastered = onlyUnmasteredCheck.checked;
          refreshTimelineDynamicParts();
        };
      }

      const blurCheck = document.getElementById('tlBlurModeCheck');
      if (blurCheck) {
        blurCheck.onchange = () => {
          tlState.blurMode = blurCheck.checked;
          tlState.revealedSections.clear();
          refreshTimelineDynamicParts();
        };
      }

      root.querySelectorAll('[data-tl-era]').forEach((btn) => {
        btn.onclick = () => {
          tlState.eraId = btn.getAttribute('data-tl-era') || 'all';
          root
            .querySelectorAll('[data-tl-era]')
            .forEach((b) =>
              b.classList.toggle(
                'is-active',
                b.getAttribute('data-tl-era') === tlState.eraId
              )
            );
          refreshTimelineDynamicParts();
        };
      });

      refreshTimelineDynamicParts();
    } else if (tlState.activeTab === 'congresses') {
      root.querySelectorAll('[data-tl-subtab]').forEach((btn) => {
        btn.onclick = () => {
          const next = btn.getAttribute('data-tl-subtab');
          if (next && next !== tlState.congressSubTab) {
            tlState.congressSubTab = next;
            renderFull();
          }
        };
      });

      const toggleCompareBtn = document.getElementById('tlToggleComparePanelBtn');
      if (toggleCompareBtn) {
        toggleCompareBtn.onclick = () => {
          tlState.compareExpanded = !tlState.compareExpanded;
          renderFull();
        };
      }

      root.querySelectorAll('[data-tl-preset]').forEach((btn) => {
        btn.onclick = () => {
          const preset = btn.getAttribute('data-tl-preset');
          if (preset === 'cnh') {
            tlState.compareIds = ['1960-09-dh3', '1976-12-dh4', '1982-03-dh5'];
          } else if (preset === 'doimoi') {
            tlState.compareIds = ['1986-12-dh6', '1991-06-dh7', '1996-06-dh8'];
          } else if (preset === 'hoinhap') {
            tlState.compareIds = [
              '2001-04-dh9',
              '2011-01-dh11',
              '2021-01-dh13',
            ];
          }
          tlState.compareExpanded = true;
          renderFull();
        };
      });

      root.querySelectorAll('[data-tl-toggle-compare]').forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-tl-toggle-compare');
          const exists = tlState.compareIds.includes(id);
          if (exists) {
            if (tlState.compareIds.length <= 2) return;
            tlState.compareIds = tlState.compareIds.filter((x) => x !== id);
          } else {
            const next = [...tlState.compareIds, id];
            if (next.length > 4) next.shift();
            const orderMap = new Map(
              tlState.data.congresses.map((c, idx) => [c.milestoneId, idx])
            );
            next.sort((a, b) => (orderMap.get(a) ?? 0) - (orderMap.get(b) ?? 0));
            tlState.compareIds = next;
            tlState.compareExpanded = true;
          }
          renderFull();
        };
      });

      root.querySelectorAll('[data-tl-pack]').forEach((btn) => {
        btn.onclick = () => {
          tlState.activeComparisonPackId = btn.getAttribute('data-tl-pack');
          renderFull();
        };
      });

      root.querySelectorAll('[data-tl-jump]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          jumpToMilestoneInTimeline(el.getAttribute('data-tl-jump'));
        };
      });

      bindDynamicTimelineEvents(root);
    } else if (tlState.activeTab === 'flashcards') {
      const eraSel = document.getElementById('tlFcEraSelect');
      if (eraSel) {
        eraSel.onchange = () => {
          tlState.fcEra = eraSel.value;
          syncFlashcardOrder(false);
          renderFull();
        };
      }
      const catSel = document.getElementById('tlFcCatSelect');
      if (catSel) {
        catSel.onchange = () => {
          tlState.fcCategory = catSel.value;
          syncFlashcardOrder(false);
          renderFull();
        };
      }
      const dirSel = document.getElementById('tlFcDirSelect');
      if (dirSel) {
        dirSel.onchange = () => {
          tlState.fcDirection = dirSel.value;
          tlState.fcFlipped = false;
          renderFull();
        };
      }
      const unmCheck = document.getElementById('tlFcOnlyUnmastered');
      if (unmCheck) {
        unmCheck.onchange = () => {
          tlState.fcOnlyUnmastered = unmCheck.checked;
          syncFlashcardOrder(false);
          renderFull();
        };
      }
      const shuffleBtn = document.getElementById('tlFcShuffleBtn');
      if (shuffleBtn) {
        shuffleBtn.onclick = () => {
          syncFlashcardOrder(true);
          renderFull();
        };
      }
      const resetFilterBtn = document.getElementById('tlFcResetFilterBtn');
      if (resetFilterBtn) {
        resetFilterBtn.onclick = () => {
          tlState.fcEra = 'all';
          tlState.fcCategory = 'all';
          tlState.fcOnlyUnmastered = false;
          syncFlashcardOrder(false);
          renderFull();
        };
      }

      const fcCard = document.getElementById('tlFcCard');
      if (fcCard) {
        fcCard.onclick = (e) => {
          if (e.target.closest('button') || e.target.closest('a')) return;
          tlState.fcFlipped = !tlState.fcFlipped;
          fcCard.classList.toggle('is-flipped', tlState.fcFlipped);
        };
      }

      root.querySelectorAll('[data-tl-jump]').forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          jumpToMilestoneInTimeline(el.getAttribute('data-tl-jump'));
        };
      });

      bindDynamicTimelineEvents(root);

      const deck = getOrderedFlashcards();
      const current = deck[tlState.fcIndex];
      const prevBtn = document.getElementById('tlFcPrevBtn');
      const nextBtn = document.getElementById('tlFcNextBtn');
      const forgetBtn = document.getElementById('tlFcForgetBtn');
      const masterBtn = document.getElementById('tlFcMasterBtn');

      if (prevBtn) {
        prevBtn.onclick = () => {
          if (tlState.fcIndex > 0) {
            tlState.fcIndex -= 1;
            tlState.fcFlipped = false;
            renderFull();
          }
        };
      }
      if (nextBtn) {
        nextBtn.onclick = () => {
          if (tlState.fcIndex < deck.length - 1) {
            tlState.fcIndex += 1;
            tlState.fcFlipped = false;
            renderFull();
          }
        };
      }
      if (forgetBtn && current) {
        forgetBtn.onclick = () => {
          tlState.masteredIds.delete(current.id);
          saveMasteredIds(tlState.masteredIds);
          if (tlState.fcIndex < deck.length - 1) {
            tlState.fcIndex += 1;
          }
          tlState.fcFlipped = false;
          renderFull();
        };
      }
      if (masterBtn && current) {
        masterBtn.onclick = () => {
          tlState.masteredIds.add(current.id);
          saveMasteredIds(tlState.masteredIds);
          if (!tlState.fcOnlyUnmastered && tlState.fcIndex < deck.length - 1) {
            tlState.fcIndex += 1;
          }
          tlState.fcFlipped = false;
          renderFull();
        };
      }
    }
  }

  function renderTimelineView(container, data, opts) {
    tlState.rootEl = container;
    tlState.data = data;
    tlState.callbacks = opts || {};
    if (
      opts &&
      (opts.initialTab === 'timeline' ||
        opts.initialTab === 'congresses' ||
        opts.initialTab === 'flashcards')
    ) {
      tlState.activeTab = opts.initialTab;
    }
    if (!tlState.selectedId && data && data.milestones.length > 0) {
      tlState.selectedId = data.milestones[0].id;
    }
    if (tlState.fcOrder.length === 0) {
      syncFlashcardOrder(false);
    }
    renderFull();
  }

  function handleKeydown(e) {
    if (!tlState.data || !tlState.rootEl) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Escape' && tlState.mobileDetailOpen) {
      tlState.mobileDetailOpen = false;
      refreshTimelineDynamicParts();
      return;
    }

    if (tlState.activeTab === 'timeline') {
      const filtered = getFilteredMilestones();
      if (filtered.length === 0) return;
      const curIdx = filtered.findIndex((m) => m.id === tlState.selectedId);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = Math.min(filtered.length - 1, Math.max(0, curIdx + 1));
        tlState.selectedId = filtered[nextIdx].id;
        tlState.revealedSections.clear();
        refreshTimelineDynamicParts();
        requestAnimationFrame(() => {
          const item = document.querySelector(
            `.tl-rail-item[data-tl-id="${CSS.escape(tlState.selectedId)}"]`
          );
          if (item) item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = Math.max(0, curIdx - 1);
        tlState.selectedId = filtered[prevIdx].id;
        tlState.revealedSections.clear();
        refreshTimelineDynamicParts();
        requestAnimationFrame(() => {
          const item = document.querySelector(
            `.tl-rail-item[data-tl-id="${CSS.escape(tlState.selectedId)}"]`
          );
          if (item) item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      }
    } else if (tlState.activeTab === 'flashcards') {
      const deck = getOrderedFlashcards();
      if (deck.length === 0) return;
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        tlState.fcFlipped = !tlState.fcFlipped;
        const fcCard = document.getElementById('tlFcCard');
        if (fcCard) fcCard.classList.toggle('is-flipped', tlState.fcFlipped);
      } else if (e.key === 'ArrowRight' && tlState.fcIndex < deck.length - 1) {
        tlState.fcIndex += 1;
        tlState.fcFlipped = false;
        renderFull();
      } else if (e.key === 'ArrowLeft' && tlState.fcIndex > 0) {
        tlState.fcIndex -= 1;
        tlState.fcFlipped = false;
        renderFull();
      }
    }
  }

  window.PartyHistoryTimeline = {
    renderTimelineView,
    handleKeydown,
  };
})();
