(function () {
  const uiState = {
    container: null,
    config: null,
    jobs: [],
    selectedJobId: null,
    selectedJobDetail: null,
    activeTab: 'text', // 'text' | 'segments'
    configOpen: false,
    selectedFile: null,
    uploadMode: 'audio_and_text',
    uploadLanguage: 'vi',
    uploadModel: '',
    uploading: false,
    uploadPercent: 0,
    pollTimer: null,
    callbacks: null,
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBytes(bytes) {
    const n = Number(bytes || 0);
    if (!Number.isFinite(n) || n <= 0) return '0 B';
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatSec(sec) {
    const n = Math.max(0, Math.floor(Number(sec || 0)));
    const h = Math.floor(n / 3600);
    const m = Math.floor((n % 3600) / 60);
    const s = n % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getStatusMeta(status) {
    if (status === 'queued') return { label: 'Trong hàng đợi', cls: 'badge-amber' };
    if (status === 'extracting') return { label: 'Đang tách Audio', cls: 'badge-blue' };
    if (status === 'transcribing') return { label: 'Gemini chép lời', cls: 'badge-blue' };
    if (status === 'done') return { label: 'Hoàn tất', cls: 'badge-green' };
    if (status === 'failed') return { label: 'Chưa xong', cls: 'badge-red' };
    return { label: status || 'Không rõ', cls: '' };
  }

  function stopPolling() {
    if (uiState.pollTimer) {
      clearInterval(uiState.pollTimer);
      uiState.pollTimer = null;
    }
  }

  function destroy() {
    stopPolling();
    uiState.container = null;
  }

  function hasActiveJobs() {
    return (uiState.jobs || []).some(
      (j) => j.status === 'queued' || j.status === 'extracting' || j.status === 'transcribing'
    );
  }

  async function apiJson(url, opts = {}) {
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

  async function refreshJobsAndSelected() {
    const listData = await apiJson('/api/media/jobs');
    uiState.jobs = listData.jobs || [];

    if (uiState.callbacks && typeof uiState.callbacks.onActiveCountChange === 'function') {
      uiState.callbacks.onActiveCountChange(listData.activeCount || 0);
    }

    if (
      uiState.selectedJobId &&
      !uiState.jobs.some((j) => j.id === uiState.selectedJobId)
    ) {
      uiState.selectedJobId = uiState.jobs[0] ? uiState.jobs[0].id : null;
      uiState.selectedJobDetail = null;
    } else if (!uiState.selectedJobId && uiState.jobs.length > 0) {
      uiState.selectedJobId = uiState.jobs[0].id;
    }

    if (uiState.selectedJobId) {
      const detailData = await apiJson(
        `/api/media/jobs/${encodeURIComponent(uiState.selectedJobId)}`
      );
      uiState.selectedJobDetail = detailData.job || null;
    } else {
      uiState.selectedJobDetail = null;
    }
  }

  function ensurePolling() {
    if (hasActiveJobs()) {
      if (!uiState.pollTimer) {
        uiState.pollTimer = setInterval(async () => {
          if (!uiState.container) {
            stopPolling();
            return;
          }
          try {
            await refreshJobsAndSelected();
            renderCurrent();
            if (!hasActiveJobs()) {
              stopPolling();
            }
          } catch {
            // Keep silent on transient poll hiccup
          }
        }, 1500);
      }
    } else {
      stopPolling();
    }
  }

  function renderConfigSection(cfg) {
    const models = (cfg && cfg.availableModels) || [];
    const currentModel = (cfg && cfg.model) || 'gemini-2.5-flash';
    const keyStatusHtml =
      cfg && cfg.hasApiKey
        ? `<span class="badge badge-green">Đã lưu key: ${esc(cfg.maskedKey)} (${
            cfg.keySource === 'env' ? '.env' : 'SQLite'
          })</span>`
        : '<span class="badge badge-amber">Chưa cấu hình Gemini API Key</span>';

    if (!uiState.configOpen) {
      return '';
    }

    return `
      <div class="card media-config-card">
        <div class="media-config-head">
          <div>
            <h3 style="margin:0;">Cấu hình Gemini API (Audio sang Văn bản)</h3>
            <p class="muted" style="margin:4px 0 0;font-size:0.84rem;">
              Key được lưu an toàn trên server và chỉ dùng để gửi Audio lên Google Gemini API.
            </p>
          </div>
          <div class="badges">${keyStatusHtml}</div>
        </div>
        <div class="media-config-grid">
          <div class="media-field">
            <label for="mediaApiKeyInput">Gemini API Key</label>
            <input
              type="password"
              id="mediaApiKeyInput"
              autocomplete="off"
              placeholder="${
                cfg && cfg.hasApiKey
                  ? 'Để trống nếu giữ key hiện tại, hoặc dán key mới (AIza...)'
                  : 'Dán Gemini API Key (AIza...) từ Google AI Studio'
              }"
            />
          </div>
          <div class="media-field">
            <label for="mediaModelSelect">Model Gemini</label>
            <select id="mediaModelSelect">
              ${models
                .map(
                  (m) =>
                    `<option value="${esc(m.id)}" ${
                      m.id === currentModel ? 'selected' : ''
                    }>${esc(m.label)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>
        <div class="media-config-actions">
          <button type="button" class="btn btn-primary btn-sm" id="mediaSaveConfigBtn">Lưu cấu hình</button>
          <button type="button" class="btn btn-outline btn-sm" id="mediaTestConfigBtn">Kiểm tra kết nối</button>
          ${
            cfg && cfg.keySource === 'db'
              ? '<button type="button" class="btn btn-outline btn-sm" id="mediaClearKeyBtn">Xóa key đã lưu</button>'
              : ''
          }
          <a class="muted media-key-link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">Lấy Gemini API Key miễn phí</a>
        </div>
      </div>
    `;
  }

  function renderJobDetailPanel() {
    const job = uiState.selectedJobDetail;
    const cfg = uiState.config || {};

    if (!job) {
      return `
        <div class="card media-detail-empty">
          <h3>Chưa chọn tác vụ nào</h3>
          <p class="muted" style="margin:6px 0 0;">
            Hãy chọn hoặc kéo-thả tệp Video/Audio ở khung tải lên bên cạnh để hệ thống tách Audio (.mp3) và chép lời thành văn bản.
          </p>
        </div>
      `;
    }

    const st = getStatusMeta(job.status);
    const isWorking =
      job.status === 'queued' ||
      job.status === 'extracting' ||
      job.status === 'transcribing';

    const audioHtml = job.hasAudio
      ? `
        <div class="media-audio-box">
          <div class="media-audio-top">
            <div>
              <strong>File Audio đã tách (.mp3)</strong>
              <span class="muted media-audio-meta">
                ${formatBytes(job.audioSizeBytes)}${
                  job.durationSec ? ` • ${formatSec(job.durationSec)}` : ''
                }
              </span>
            </div>
            <div class="media-audio-btns">
              <a class="btn btn-outline btn-xs" href="/api/media/download/${encodeURIComponent(
                job.id
              )}?format=mp3" download>Tải Audio (.mp3)</a>
              ${
                !isWorking && (!job.hasTranscript || job.status === 'failed')
                  ? `<button type="button" class="btn btn-primary btn-xs" id="mediaRetryTranscribeBtn">${
                      job.hasTranscript ? 'Chép lời lại (Gemini)' : 'Chuyển thành văn bản (Gemini AI)'
                    }</button>`
                  : ''
              }
            </div>
          </div>
          <audio id="mediaResultAudio" class="media-audio-player" controls preload="metadata" src="/api/media/audio/${encodeURIComponent(
            job.id
          )}"></audio>
        </div>
      `
      : '';

    const segments = Array.isArray(job.segments) ? job.segments : [];
    const wordCount = job.transcriptText
      ? job.transcriptText.trim().split(/\s+/).filter(Boolean).length
      : 0;

    let transcriptBodyHtml = '';
    if (job.hasTranscript) {
      if (uiState.activeTab === 'segments' && segments.length > 0) {
        transcriptBodyHtml = `
          <div class="media-segments-list">
            ${segments
              .map(
                (seg) => `
                <button type="button" class="media-seg-row" data-seek-sec="${Number(
                  seg.startSec || 0
                )}" title="Nhấn để phát audio tại mốc này">
                  <span class="media-seg-time">${formatSec(seg.startSec)} - ${formatSec(
                  seg.endSec
                )}</span>
                  <span class="media-seg-text">${esc(seg.text)}</span>
                </button>
              `
              )
              .join('')}
          </div>
        `;
      } else {
        transcriptBodyHtml = `
          <textarea id="mediaTranscriptTextarea" class="media-transcript-text" readonly rows="12">${esc(
            job.transcriptText
          )}</textarea>
        `;
      }
    } else if (isWorking) {
      transcriptBodyHtml = `<p class="muted" style="margin:10px 0 0;">${esc(
        job.stageLabel
      )}</p>`;
    } else if (job.mode === 'audio_only') {
      transcriptBodyHtml = `
        <p class="muted" style="margin:10px 0 0;">
          Tác vụ này chỉ tách Audio (.mp3). ${
            cfg.hasApiKey
              ? 'Bạn có thể nhấn "Chuyển thành văn bản (Gemini AI)" ở phía trên bất cứ lúc nào.'
              : 'Hãy nhập Gemini API Key rồi nhấn "Chuyển thành văn bản" để tạo văn bản.'
          }
        </p>
      `;
    } else if (job.errorMessage) {
      transcriptBodyHtml = '';
    } else {
      transcriptBodyHtml =
        '<p class="muted" style="margin:10px 0 0;">Chưa có nội dung văn bản.</p>';
    }

    const transcriptSectionHtml = `
      <div class="media-transcript-box">
        <div class="media-transcript-head">
          <div class="media-tabs" role="tablist">
            <button type="button" class="cal-view-btn${
              uiState.activeTab === 'text' ? ' is-active' : ''
            }" data-media-tab="text">Văn bản đầy đủ${
              wordCount > 0 ? ` (${wordCount} từ)` : ''
            }</button>
            <button type="button" class="cal-view-btn${
              uiState.activeTab === 'segments' ? ' is-active' : ''
            }" data-media-tab="segments">Theo mốc thời gian${
              segments.length > 0 ? ` (${segments.length})` : ''
            }</button>
          </div>
          ${
            job.hasTranscript
              ? `
                <div class="media-transcript-actions">
                  <button type="button" class="btn btn-outline btn-xs" id="mediaCopyTextBtn">Sao chép text</button>
                  <a class="btn btn-outline btn-xs" href="/api/media/download/${encodeURIComponent(
                    job.id
                  )}?format=txt" download>Tải .txt</a>
                  ${
                    job.transcriptSrt
                      ? `<a class="btn btn-outline btn-xs" href="/api/media/download/${encodeURIComponent(
                          job.id
                        )}?format=srt" download>Tải .srt</a>`
                      : ''
                  }
                </div>
              `
              : ''
          }
        </div>
        ${transcriptBodyHtml}
      </div>
    `;

    return `
      <div class="card media-detail-card">
        <div class="media-detail-top">
          <div style="min-width:0;">
            <h3 class="media-detail-title">${esc(job.originalName)}</h3>
            <div class="badges" style="margin-top:6px;">
              <span class="badge ${st.cls}">${esc(st.label)}</span>
              <span class="badge">${job.mediaKind === 'audio' ? 'Audio' : 'Video'} • ${formatBytes(
      job.sourceSizeBytes
    )}</span>
              ${job.durationSec ? `<span class="badge">Thời lượng: ${formatSec(job.durationSec)}</span>` : ''}
              <span class="badge">${esc(job.model)}</span>
            </div>
          </div>
          <button type="button" class="btn btn-danger btn-xs" id="mediaDeleteCurrentBtn">Xóa tác vụ</button>
        </div>

        ${
          isWorking
            ? `
              <div class="media-progress-wrap">
                <div class="media-progress-head">
                  <span>${esc(job.stageLabel)}</span>
                  <strong>${Number(job.progress || 0)}%</strong>
                </div>
                <div class="media-progress-bar">
                  <div style="width:${Math.max(5, Math.min(100, Number(job.progress || 0)))}%;"></div>
                </div>
              </div>
            `
            : ''
        }

        ${
          job.status === 'failed' && job.errorMessage
            ? `<div class="media-error-box">${esc(job.errorMessage)}</div>`
            : ''
        }

        ${audioHtml}
        ${transcriptSectionHtml}
      </div>
    `;
  }

  function renderCurrent() {
    const container = uiState.container;
    if (!container) return;

    const cfg = uiState.config || {
      hasApiKey: false,
      maskedKey: null,
      keySource: 'none',
      model: 'gemini-2.5-flash',
      availableModels: [],
      ffmpegAvailable: false,
      ffprobeAvailable: false,
      maxUploadMb: 300,
    };

    if (!uiState.uploadModel) {
      uiState.uploadModel = cfg.model || 'gemini-2.5-flash';
    }

    const jobsHtml =
      uiState.jobs.length === 0
        ? '<p class="muted" style="margin:0;font-size:0.85rem;">Chưa có video hoặc audio nào được xử lý.</p>'
        : uiState.jobs
            .map((j) => {
              const st = getStatusMeta(j.status);
              const isSelected = j.id === uiState.selectedJobId;
              return `
                <div class="media-job-item${isSelected ? ' is-selected' : ''}" data-select-job="${esc(
                j.id
              )}">
                  <div class="media-job-top">
                    <span class="media-job-name" title="${esc(j.originalName)}">${esc(
                j.originalName
              )}</span>
                    <span class="badge ${st.cls}">${esc(st.label)}</span>
                  </div>
                  <div class="media-job-sub">
                    <span>${formatBytes(j.sourceSizeBytes)}${
                j.durationSec ? ` • ${formatSec(j.durationSec)}` : ''
              }</span>
                    <span>${j.hasTranscript ? 'Có text' : j.hasAudio ? 'Có audio' : `${j.progress}%`}</span>
                  </div>
                </div>
              `;
            })
            .join('');

    container.innerHTML = `
      <div class="media-page">
        <div class="card media-header-card">
          <div>
            <h2 style="margin:0;">Video sang Audio &amp; Văn bản</h2>
            <p class="muted" style="margin:4px 0 0;font-size:0.88rem;">
              Tách file .mp3 bằng FFmpeg và chép lời có mốc thời gian bằng Google Gemini API.
            </p>
          </div>
          <div class="media-header-right">
            <div class="badges">
              <span class="badge ${cfg.ffmpegAvailable ? 'badge-green' : 'badge-red'}">FFmpeg: ${
                cfg.ffmpegAvailable ? 'Sẵn sàng' : 'Chưa cài'
              }</span>
              <span class="badge ${cfg.hasApiKey ? 'badge-green' : 'badge-amber'}">Gemini Key: ${
                cfg.hasApiKey ? esc(cfg.maskedKey || 'Đã lưu') : 'Chưa cấu hình'
              }</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="mediaToggleConfigBtn">
              ${uiState.configOpen ? 'Ẩn cấu hình API' : 'Cấu hình Gemini API'}
            </button>
          </div>
        </div>

        ${renderConfigSection(cfg)}

        <div class="media-shell">
          <div class="media-left-col">
            <form class="card media-upload-card" id="mediaUploadForm">
              <h3 style="margin:0 0 10px;">Tải lên Video / Audio</h3>
              <label class="media-dropzone" id="mediaDropzone" for="mediaFileInput">
                <input
                  type="file"
                  id="mediaFileInput"
                  accept="video/*,audio/*,.mp4,.mov,.mkv,.webm,.avi,.mp3,.wav,.m4a,.ogg,.flac,.aac"
                  hidden
                />
                <svg class="media-drop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                ${
                  uiState.selectedFile
                    ? `<strong class="media-picked-name">${esc(
                        uiState.selectedFile.name
                      )}</strong><span class="muted">${formatBytes(
                        uiState.selectedFile.size
                      )}</span>`
                    : `<strong>Chọn hoặc kéo-thả Video / Audio vào đây</strong><span class="muted">MP4, MOV, MKV, WEBM, MP3, WAV, M4A (tối đa ${cfg.maxUploadMb} MB)</span>`
                }
              </label>

              <div class="media-upload-options">
                <div class="media-field">
                  <label for="mediaModeSelect">Chế độ xử lý</label>
                  <select id="mediaModeSelect">
                    <option value="audio_and_text" ${
                      uiState.uploadMode === 'audio_and_text' ? 'selected' : ''
                    }>Video thành Audio (.mp3) + Văn bản</option>
                    <option value="audio_only" ${
                      uiState.uploadMode === 'audio_only' ? 'selected' : ''
                    }>Chỉ tách Audio (.mp3)</option>
                  </select>
                </div>
                <div class="media-field">
                  <label for="mediaLangSelect">Ngôn ngữ nói</label>
                  <select id="mediaLangSelect">
                    <option value="vi" ${
                      uiState.uploadLanguage === 'vi' ? 'selected' : ''
                    }>Tiếng Việt</option>
                    <option value="auto" ${
                      uiState.uploadLanguage === 'auto' ? 'selected' : ''
                    }>Tự động nhận diện</option>
                    <option value="en" ${
                      uiState.uploadLanguage === 'en' ? 'selected' : ''
                    }>Tiếng Anh</option>
                  </select>
                </div>
              </div>

              ${
                uiState.uploading
                  ? `
                    <div class="media-progress-wrap" style="margin-top:10px;">
                      <div class="media-progress-head">
                        <span>Đang tải tệp lên server...</span>
                        <strong>${uiState.uploadPercent}%</strong>
                      </div>
                      <div class="media-progress-bar">
                        <div style="width:${uiState.uploadPercent}%;"></div>
                      </div>
                    </div>
                  `
                  : ''
              }

              <button
                type="submit"
                class="btn btn-primary"
                id="mediaStartUploadBtn"
                style="width:100%;margin-top:12px;"
                ${uiState.uploading || !uiState.selectedFile ? 'disabled' : ''}
              >
                ${uiState.uploading ? 'Đang tải lên...' : 'Bắt đầu xử lý'}
              </button>
            </form>

            <div class="card media-jobs-card">
              <div class="media-jobs-head">
                <h3 style="margin:0;">Lịch sử tác vụ (${uiState.jobs.length})</h3>
              </div>
              <div class="media-jobs-list">
                ${jobsHtml}
              </div>
            </div>
          </div>

          <div class="media-right-col">
            ${renderJobDetailPanel()}
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    const container = uiState.container;
    const cb = uiState.callbacks || {};
    const toast = (type, msg) => {
      if (cb.onToast) cb.onToast(type, msg);
    };
    if (!container) return;

    const toggleCfgBtn = document.getElementById('mediaToggleConfigBtn');
    if (toggleCfgBtn) {
      toggleCfgBtn.onclick = () => {
        uiState.configOpen = !uiState.configOpen;
        renderCurrent();
      };
    }

    const saveCfgBtn = document.getElementById('mediaSaveConfigBtn');
    if (saveCfgBtn) {
      saveCfgBtn.onclick = async () => {
        const keyInput = document.getElementById('mediaApiKeyInput');
        const modelSel = document.getElementById('mediaModelSelect');
        const apiKey = keyInput ? keyInput.value.trim() : '';
        const model = modelSel ? modelSel.value : 'gemini-2.5-flash';
        try {
          const updated = await apiJson('/api/media/config', {
            method: 'POST',
            body: JSON.stringify({
              ...(apiKey ? { apiKey } : {}),
              model,
            }),
          });
          uiState.config = updated;
          uiState.uploadModel = updated.model;
          uiState.configOpen = !updated.hasApiKey;
          renderCurrent();
          toast('success', 'Đã lưu cấu hình Gemini API.');
        } catch (err) {
          toast('error', err.message);
        }
      };
    }

    const testCfgBtn = document.getElementById('mediaTestConfigBtn');
    if (testCfgBtn) {
      testCfgBtn.onclick = async () => {
        const keyInput = document.getElementById('mediaApiKeyInput');
        const modelSel = document.getElementById('mediaModelSelect');
        const apiKey = keyInput ? keyInput.value.trim() : '';
        const model = modelSel ? modelSel.value : undefined;
        testCfgBtn.disabled = true;
        try {
          const res = await apiJson('/api/media/config/test', {
            method: 'POST',
            body: JSON.stringify({
              ...(apiKey ? { apiKey } : {}),
              model,
            }),
          });
          toast('success', res.message || 'Kết nối Gemini API thành công.');
        } catch (err) {
          toast('error', err.message);
        } finally {
          testCfgBtn.disabled = false;
        }
      };
    }

    const clearKeyBtn = document.getElementById('mediaClearKeyBtn');
    if (clearKeyBtn) {
      clearKeyBtn.onclick = async () => {
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Gemini API',
          title: 'Xóa Gemini API Key đã lưu',
          message: 'Bạn có chắc muốn xóa API key đang lưu trong cơ sở dữ liệu?',
          confirmText: 'Xóa key',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          const updated = await apiJson('/api/media/config', {
            method: 'POST',
            body: JSON.stringify({ clearApiKey: true }),
          });
          uiState.config = updated;
          renderCurrent();
          toast('info', 'Đã xóa API key khỏi cơ sở dữ liệu.');
        } catch (err) {
          toast('error', err.message);
        }
      };
    }

    const fileInput = document.getElementById('mediaFileInput');
    if (fileInput) {
      fileInput.onchange = () => {
        const file = fileInput.files && fileInput.files[0];
        if (file) {
          uiState.selectedFile = file;
          renderCurrent();
        }
      };
    }

    const dropzone = document.getElementById('mediaDropzone');
    if (dropzone) {
      dropzone.ondragover = (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      };
      dropzone.ondragleave = () => {
        dropzone.classList.remove('is-dragover');
      };
      dropzone.ondrop = (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        const files = e.dataTransfer && e.dataTransfer.files;
        if (files && files[0]) {
          uiState.selectedFile = files[0];
          renderCurrent();
        }
      };
    }

    const modeSelect = document.getElementById('mediaModeSelect');
    if (modeSelect) {
      modeSelect.onchange = () => {
        uiState.uploadMode = modeSelect.value;
      };
    }

    const langSelect = document.getElementById('mediaLangSelect');
    if (langSelect) {
      langSelect.onchange = () => {
        uiState.uploadLanguage = langSelect.value;
      };
    }

    const uploadForm = document.getElementById('mediaUploadForm');
    if (uploadForm) {
      uploadForm.onsubmit = (e) => {
        e.preventDefault();
        if (uiState.uploading || !uiState.selectedFile) return;

        const file = uiState.selectedFile;
        const params = new URLSearchParams({
          filename: file.name,
          mode: uiState.uploadMode || 'audio_and_text',
          language: uiState.uploadLanguage || 'vi',
          model: (uiState.config && uiState.config.model) || 'gemini-2.5-flash',
        });

        uiState.uploading = true;
        uiState.uploadPercent = 0;
        renderCurrent();

        const xhr = new XMLHttpRequest();
        xhr.open('POST', `/api/media/upload?${params.toString()}`, true);
        xhr.withCredentials = true;
        xhr.setRequestHeader('Content-Type', 'application/octet-stream');

        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable && evt.total > 0) {
            const pct = Math.min(100, Math.round((evt.loaded / evt.total) * 100));
            if (pct !== uiState.uploadPercent) {
              uiState.uploadPercent = pct;
              const barWrap = document.querySelector('#mediaUploadForm .media-progress-bar > div');
              const pctLabel = document.querySelector('#mediaUploadForm .media-progress-head strong');
              if (barWrap) barWrap.style.width = `${pct}%`;
              if (pctLabel) pctLabel.textContent = `${pct}%`;
            }
          }
        };

        xhr.onload = async () => {
          uiState.uploading = false;
          uiState.uploadPercent = 0;
          let parsed = {};
          try {
            parsed = JSON.parse(xhr.responseText || '{}');
          } catch {
            parsed = {};
          }
          if (xhr.status >= 200 && xhr.status < 300 && parsed.job) {
            uiState.selectedFile = null;
            uiState.selectedJobId = parsed.job.id;
            uiState.selectedJobDetail = parsed.job;
            await refreshJobsAndSelected();
            renderCurrent();
            ensurePolling();
            toast('success', 'Đã tải tệp lên. Hệ thống đang xử lý...');
          } else {
            renderCurrent();
            toast('error', parsed.error || `Tải tệp thất bại (HTTP ${xhr.status}).`);
          }
        };

        xhr.onerror = () => {
          uiState.uploading = false;
          uiState.uploadPercent = 0;
          renderCurrent();
          toast('error', 'Không thể kết nối để tải tệp lên server.');
        };

        xhr.send(file);
      };
    }

    container.querySelectorAll('[data-select-job]').forEach((item) => {
      item.onclick = async () => {
        const id = item.getAttribute('data-select-job');
        if (!id) return;
        uiState.selectedJobId = id;
        try {
          const res = await apiJson(`/api/media/jobs/${encodeURIComponent(id)}`);
          uiState.selectedJobDetail = res.job || null;
          renderCurrent();
        } catch (err) {
          toast('error', err.message);
        }
      };
    });

    container.querySelectorAll('[data-media-tab]').forEach((btn) => {
      btn.onclick = () => {
        uiState.activeTab = btn.getAttribute('data-media-tab') || 'text';
        renderCurrent();
      };
    });

    container.querySelectorAll('[data-seek-sec]').forEach((btn) => {
      btn.onclick = () => {
        const audioEl = document.getElementById('mediaResultAudio');
        const sec = Number(btn.getAttribute('data-seek-sec') || 0);
        if (audioEl && Number.isFinite(sec)) {
          audioEl.currentTime = Math.max(0, sec);
          audioEl.play().catch(() => {});
        }
      };
    });

    const copyBtn = document.getElementById('mediaCopyTextBtn');
    if (copyBtn && uiState.selectedJobDetail) {
      copyBtn.onclick = async () => {
        const txt = uiState.selectedJobDetail.transcriptText || '';
        if (!txt) return;
        try {
          await navigator.clipboard.writeText(txt);
          toast('success', 'Đã sao chép văn bản vào clipboard.');
        } catch {
          const ta = document.getElementById('mediaTranscriptTextarea');
          if (ta) {
            ta.select();
            document.execCommand('copy');
            toast('success', 'Đã sao chép văn bản.');
          }
        }
      };
    }

    const retryBtn = document.getElementById('mediaRetryTranscribeBtn');
    if (retryBtn && uiState.selectedJobDetail) {
      retryBtn.onclick = async () => {
        try {
          const res = await apiJson('/api/media/jobs/transcribe', {
            method: 'POST',
            body: JSON.stringify({
              id: uiState.selectedJobDetail.id,
              language: uiState.uploadLanguage || 'vi',
              model: (uiState.config && uiState.config.model) || 'gemini-2.5-flash',
            }),
          });
          uiState.selectedJobDetail = res.job || uiState.selectedJobDetail;
          await refreshJobsAndSelected();
          renderCurrent();
          ensurePolling();
          toast('info', 'Đang gửi Audio lên Gemini API để chép lời...');
        } catch (err) {
          if (!uiState.configOpen) {
            uiState.configOpen = true;
            renderCurrent();
          }
          toast('error', err.message);
        }
      };
    }

    const deleteBtn = document.getElementById('mediaDeleteCurrentBtn');
    if (deleteBtn && uiState.selectedJobDetail) {
      deleteBtn.onclick = async () => {
        const job = uiState.selectedJobDetail;
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Xóa tác vụ',
          title: 'Xóa file Audio & Văn bản',
          message: `Bạn có chắc muốn xóa "${job.originalName}" khỏi lịch sử?`,
          confirmText: 'Xóa tác vụ',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          await apiJson('/api/media/jobs/delete', {
            method: 'POST',
            body: JSON.stringify({ id: job.id }),
          });
          if (uiState.selectedJobId === job.id) {
            uiState.selectedJobId = null;
            uiState.selectedJobDetail = null;
          }
          await refreshJobsAndSelected();
          renderCurrent();
          toast('success', 'Đã xóa tác vụ media.');
        } catch (err) {
          toast('error', err.message);
        }
      };
    }
  }

  function renderMediaView(container, data, callbacks) {
    uiState.container = container;
    uiState.callbacks = callbacks || {};
    uiState.config = data.config || null;
    uiState.jobs = data.jobs || [];

    if (uiState.config && !uiState.config.hasApiKey) {
      uiState.configOpen = true;
    }

    if (
      !uiState.selectedJobId ||
      !uiState.jobs.some((j) => j.id === uiState.selectedJobId)
    ) {
      uiState.selectedJobId = uiState.jobs[0] ? uiState.jobs[0].id : null;
    }

    if (data.selectedJob) {
      uiState.selectedJobDetail = data.selectedJob;
    } else if (uiState.selectedJobId) {
      uiState.selectedJobDetail = null;
      apiJson(`/api/media/jobs/${encodeURIComponent(uiState.selectedJobId)}`)
        .then((res) => {
          uiState.selectedJobDetail = res.job || null;
          renderCurrent();
        })
        .catch(() => {});
    } else {
      uiState.selectedJobDetail = null;
    }

    renderCurrent();
    ensurePolling();
  }

  window.QuizMedia = {
    renderMediaView,
    destroy,
  };
})();
