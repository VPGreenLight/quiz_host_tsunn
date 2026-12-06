(function () {
  let activeResolver = null;
  let activeKeydownHandler = null;
  let previouslyFocusedEl = null;

  function esc(text) {
    if (window.QuizMarkdown && typeof window.QuizMarkdown.escapeHtml === 'function') {
      return window.QuizMarkdown.escapeHtml(String(text || ''));
    }
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getToneMeta(tone) {
    if (tone === 'danger') {
      return { badge: 'Cảnh báo', btnClass: 'btn-danger', toneClass: 'tone-danger' };
    }
    if (tone === 'warning') {
      return { badge: 'Lưu ý', btnClass: 'btn-gold', toneClass: 'tone-warning' };
    }
    if (tone === 'success') {
      return { badge: 'Hoàn thành', btnClass: 'btn-success', toneClass: 'tone-success' };
    }
    return { badge: 'Thông báo', btnClass: 'btn-primary', toneClass: 'tone-primary' };
  }

  function closeActive(result) {
    const overlay = document.getElementById('quizDialogOverlay');
    if (overlay) overlay.remove();
    if (activeKeydownHandler) {
      document.removeEventListener('keydown', activeKeydownHandler, true);
      activeKeydownHandler = null;
    }
    const resolver = activeResolver;
    activeResolver = null;
    const prev = previouslyFocusedEl;
    previouslyFocusedEl = null;
    if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
      try {
        prev.focus();
      } catch {
        // Ignore focus restoration failure
      }
    }
    if (resolver) resolver(result);
  }

  function openDialog(opts, isAlertOnly) {
    const options = typeof opts === 'string' ? { message: opts } : opts || {};
    if (activeResolver) {
      closeActive(isAlertOnly ? undefined : false);
    }

    const tone = options.tone || 'primary';
    const meta = getToneMeta(tone);
    const badgeText = options.badge || meta.badge;
    const title =
      options.title || (isAlertOnly ? 'Thông báo' : 'Xác nhận thao tác');
    const message = options.message || '';
    const detail = options.detail || '';
    const confirmText =
      options.confirmText || (isAlertOnly ? 'Đã hiểu' : 'Xác nhận');
    const cancelText = options.cancelText || 'Hủy';
    const confirmBtnClass = options.confirmClass || meta.btnClass;

    previouslyFocusedEl = document.activeElement;

    return new Promise((resolve) => {
      activeResolver = resolve;

      const overlay = document.createElement('div');
      overlay.id = 'quizDialogOverlay';
      overlay.className = 'quiz-dialog-backdrop';
      overlay.setAttribute('role', 'presentation');
      overlay.innerHTML = `
        <div
          class="quiz-dialog-card ${meta.toneClass}"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="quizDialogTitle"
          aria-describedby="quizDialogMessage"
          tabindex="-1"
        >
          <div class="quiz-dialog-header">
            <div class="quiz-dialog-heading">
              <span class="quiz-dialog-badge">${esc(badgeText)}</span>
              <h3 class="quiz-dialog-title" id="quizDialogTitle">${esc(title)}</h3>
            </div>
            <button type="button" class="quiz-dialog-close" data-dialog-close aria-label="Đóng hộp thoại">×</button>
          </div>
          <div class="quiz-dialog-body">
            <p class="quiz-dialog-message" id="quizDialogMessage">${esc(message)}</p>
            ${detail ? `<p class="quiz-dialog-detail">${esc(detail)}</p>` : ''}
          </div>
          <div class="quiz-dialog-actions">
            ${
              isAlertOnly
                ? ''
                : `<button type="button" class="btn btn-outline" data-dialog-cancel>${esc(cancelText)}</button>`
            }
            <button type="button" class="btn ${confirmBtnClass}" data-dialog-confirm>${esc(confirmText)}</button>
          </div>
        </div>
      `;

      const cancelResult = isAlertOnly ? undefined : false;
      const okResult = isAlertOnly ? undefined : true;

      overlay.onclick = (e) => {
        if (e.target === overlay) {
          closeActive(cancelResult);
          return;
        }
        if (
          e.target.closest('[data-dialog-close]') ||
          e.target.closest('[data-dialog-cancel]')
        ) {
          closeActive(cancelResult);
          return;
        }
        if (e.target.closest('[data-dialog-confirm]')) {
          closeActive(okResult);
        }
      };

      activeKeydownHandler = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          closeActive(cancelResult);
          return;
        }
        if (e.key === 'Tab') {
          const focusables = Array.from(
            overlay.querySelectorAll('button:not([disabled])')
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', activeKeydownHandler, true);
      document.body.appendChild(overlay);

      const cancelBtn = overlay.querySelector('[data-dialog-cancel]');
      const confirmBtn = overlay.querySelector('[data-dialog-confirm]');
      const focusTarget =
        tone === 'danger' && cancelBtn ? cancelBtn : confirmBtn;
      if (focusTarget) focusTarget.focus();
    });
  }

  function ensureToastContainer() {
    let container = document.getElementById('quizToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'quizToastContainer';
      container.className = 'quiz-toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'false');
      document.body.appendChild(container);
    }
    return container;
  }

  function getToastMeta(type) {
    if (type === 'error') {
      return { cls: 'quiz-toast-error', label: 'Lỗi' };
    }
    if (type === 'warning') {
      return { cls: 'quiz-toast-warning', label: 'Lưu ý' };
    }
    if (type === 'info') {
      return { cls: 'quiz-toast-info', label: 'Thông báo' };
    }
    return { cls: 'quiz-toast-success', label: 'Thành công' };
  }

  function dismissToastEl(toastEl) {
    if (!toastEl || !toastEl.parentNode || toastEl.dataset.closing === '1') {
      return;
    }
    toastEl.dataset.closing = '1';
    toastEl.classList.add('is-leaving');
    setTimeout(() => {
      if (toastEl.parentNode) toastEl.remove();
    }, 180);
  }

  function showToastNotification(type, message, durationMs = 4500) {
    if (!message) return;
    const container = ensureToastContainer();
    const meta = getToastMeta(type);

    const toastEl = document.createElement('div');
    toastEl.className = `quiz-toast ${meta.cls}`;
    toastEl.setAttribute('role', type === 'error' ? 'alert' : 'status');
    toastEl.innerHTML = `
      <div class="quiz-toast-accent" aria-hidden="true"></div>
      <div class="quiz-toast-body">
        <div class="quiz-toast-head">
          <span class="quiz-toast-title">${esc(meta.label)}</span>
          <button type="button" class="quiz-toast-close" aria-label="Đóng thông báo">×</button>
        </div>
        <div class="quiz-toast-message">${esc(message)}</div>
      </div>
      <div class="quiz-toast-progress" style="animation-duration:${durationMs}ms;"></div>
    `;

    let timer = null;
    function startTimer(ms) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => dismissToastEl(toastEl), ms);
    }

    toastEl.querySelector('.quiz-toast-close').onclick = () => {
      if (timer) clearTimeout(timer);
      dismissToastEl(toastEl);
    };

    toastEl.onmouseenter = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      const prog = toastEl.querySelector('.quiz-toast-progress');
      if (prog) prog.style.animationPlayState = 'paused';
    };

    toastEl.onmouseleave = () => {
      const prog = toastEl.querySelector('.quiz-toast-progress');
      if (prog) prog.style.animationPlayState = 'running';
      startTimer(2200);
    };

    container.prepend(toastEl);
    while (container.children.length > 4) {
      container.removeChild(container.lastElementChild);
    }

    startTimer(durationMs);
  }

  window.QuizDialog = {
    confirm(options) {
      return openDialog(options, false);
    },
    alert(options) {
      return openDialog(options, true);
    },
    isOpen() {
      return Boolean(document.getElementById('quizDialogOverlay'));
    },
    closeActive() {
      if (activeResolver) closeActive(false);
    },
  };

  window.QuizToast = {
    show: showToastNotification,
    clearAll() {
      const container = document.getElementById('quizToastContainer');
      if (container) container.innerHTML = '';
    },
  };
})();
