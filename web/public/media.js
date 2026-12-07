(function () {
  const MAX_DIAGRAMS_PER_JOB = 12;
  const MAX_DIAGRAM_BYTES = 15 * 1024 * 1024;
  const DIAGRAM_ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);

  const uiState = {
    container: null,
    config: null,
    jobs: [],
    selectedJobId: null,
    selectedJobDetail: null,
    activeTab: 'text', // 'text' | 'segments'
    configOpen: false,
    selectedFile: null,
    pendingDiagrams: [],
    uploadMode: 'audio_and_text',
    uploadLanguage: 'vi',
    uploadModel: '',
    uploading: false,
    uploadingDiagrams: false,
    uploadPercent: 0,
    uploadStageText: '',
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

  function clearPendingDiagrams() {
    for (const item of uiState.pendingDiagrams || []) {
      if (item && item.previewUrl) {
        try {
          URL.revokeObjectURL(item.previewUrl);
        } catch {
          // Ignore revoke error
        }
      }
    }
    uiState.pendingDiagrams = [];
  }

  function getFileExt(name) {
    const raw = String(name || '');
    const dot = raw.lastIndexOf('.');
    return dot >= 0 ? raw.slice(dot).toLowerCase() : '';
  }

  function getFileBaseName(name) {
    const raw = String(name || '');
    const dot = raw.lastIndexOf('.');
    return dot > 0 ? raw.slice(0, dot) : raw || 'Sơ đồ';
  }

  function addPendingDiagramFiles(fileList, toast) {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    let added = 0;
    for (const f of incoming) {
      if (uiState.pendingDiagrams.length >= MAX_DIAGRAMS_PER_JOB) {
        if (toast) {
          toast('error', `Mỗi tác vụ chỉ hỗ trợ tối đa ${MAX_DIAGRAMS_PER_JOB} ảnh sơ đồ.`);
        }
        break;
      }
      const ext = getFileExt(f.name);
      if (!DIAGRAM_ALLOWED_EXT.has(ext)) {
        if (toast) {
          toast('error', `Ảnh "${f.name}" chưa hỗ trợ. Chỉ chọn PNG, JPG, WEBP hoặc GIF.`);
        }
        continue;
      }
      if (!f.size || f.size > MAX_DIAGRAM_BYTES) {
        if (toast) {
          toast('error', `Ảnh "${f.name}" rỗng hoặc vượt quá giới hạn 15 MB.`);
        }
        continue;
      }
      uiState.pendingDiagrams.push({
        id: `pdiag_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        file: f,
        previewUrl: URL.createObjectURL(f),
        caption: '',
      });
      added += 1;
    }

    if (added > 0) {
      renderCurrent();
    }
  }

  async function uploadSingleDiagram(jobId, file, caption) {
    const params = new URLSearchParams({
      filename: file.name || 'diagram.png',
      caption: String(caption || '').trim(),
    });
    const res = await fetch(
      `/api/media/jobs/${encodeURIComponent(jobId)}/diagrams?${params.toString()}`,
      {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: file,
      }
    );
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Tải ảnh sơ đồ thất bại (HTTP ${res.status})`);
    }
    return data;
  }

  function destroy() {
    stopPolling();
    clearPendingDiagrams();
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
            const active = document.activeElement;
            if (active && active.id === 'mediaApiKeyInput') {
              return;
            }
            const captionId =
              active && active.getAttribute ? active.getAttribute('data-pending-caption') : null;
            const selStart = captionId ? active.selectionStart : null;
            const selEnd = captionId ? active.selectionEnd : null;

            renderCurrent();

            if (captionId) {
              const restored = uiState.container.querySelector(
                `[data-pending-caption="${captionId}"]`
              );
              if (restored) {
                restored.focus();
                if (typeof selStart === 'number' && typeof selEnd === 'number') {
                  try {
                    restored.setSelectionRange(selStart, selEnd);
                  } catch {
                    // Ignore selection errors
                  }
                }
              }
            }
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

        <div class="media-diagrams-box">
          <div class="media-diagrams-head">
            <div class="media-diagrams-title-wrap">
              <strong>Sơ đồ minh họa trình bày</strong>
              ${
                Array.isArray(job.diagrams) && job.diagrams.length > 0
                  ? `<span class="badge">${job.diagrams.length} hình</span>`
                  : ''
              }
            </div>
            <label
              class="btn btn-outline btn-xs media-add-diagram-btn${
                uiState.uploadingDiagrams ? ' is-disabled' : ''
              }"
              for="mediaDetailDiagramInput"
            >
              <input
                type="file"
                id="mediaDetailDiagramInput"
                accept="image/png,image/jpeg,image/webp,image/gif"
                multiple
                hidden
                ${uiState.uploadingDiagrams ? 'disabled' : ''}
              />
              ${uiState.uploadingDiagrams ? 'Đang tải ảnh...' : '+ Thêm ảnh sơ đồ'}
            </label>
          </div>
          ${
            Array.isArray(job.diagrams) && job.diagrams.length > 0
              ? `
                <div class="media-diagrams-grid${
                  job.diagrams.length === 1 ? ' is-single' : ''
                }">
                  ${job.diagrams
                    .map((d) => {
                      const title = d.caption || getFileBaseName(d.originalName);
                      return `
                        <div class="media-diagram-card">
                          <div class="media-diagram-card-head">
                            <span class="media-diagram-title" title="${esc(title)}">${esc(
                        title
                      )}</span>
                            <div class="media-diagram-actions">
                              <a
                                class="btn btn-outline btn-xs"
                                href="${esc(d.imageUrl)}?download=1"
                                download
                              >Tải</a>
                              <button
                                type="button"
                                class="btn btn-danger btn-xs"
                                data-delete-diagram="${esc(d.id)}"
                              >Xóa</button>
                            </div>
                          </div>
                          <div class="media-diagram-frame">
                            <img
                              class="media-diagram-img"
                              src="${esc(d.imageUrl)}"
                              alt="${esc(title)}"
                              loading="lazy"
                              data-preview-diagram-src="${esc(d.imageUrl)}"
                              data-preview-diagram-alt="${esc(title)}"
                            />
                          </div>
                          <div class="media-diagram-foot muted">
                            <span>${esc(d.originalName)} • ${formatBytes(d.sizeBytes)}</span>
                            <span>Bấm ảnh để phóng to</span>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              `
              : '<p class="muted media-diagrams-empty">Chưa có ảnh sơ đồ đính kèm. Bấm "+ Thêm ảnh sơ đồ" nếu muốn minh họa cho phần trình bày.</p>'
          }
        </div>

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
              }${j.diagramCount > 0 ? ` • ${j.diagramCount} sơ đồ` : ''}</span>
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

              <div class="media-diagram-upload-section">
                <div class="media-diagram-upload-head">
                  <span class="media-diagram-upload-label">Ảnh sơ đồ minh họa (tùy chọn)</span>
                  ${
                    uiState.pendingDiagrams.length > 0
                      ? `<span class="badge">${uiState.pendingDiagrams.length}/${MAX_DIAGRAMS_PER_JOB}</span>`
                      : ''
                  }
                </div>
                <label class="media-diagram-picker" id="mediaDiagramDropzone" for="mediaDiagramInput">
                  <input
                    type="file"
                    id="mediaDiagramInput"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    multiple
                    hidden
                    ${uiState.uploading ? 'disabled' : ''}
                  />
                  <svg class="media-diagram-pick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  <div class="media-diagram-pick-text">
                    <strong>Đính kèm ảnh sơ đồ minh họa</strong>
                    <span class="muted">PNG, JPG, WEBP, GIF (tối đa ${MAX_DIAGRAMS_PER_JOB} ảnh)</span>
                  </div>
                </label>
                ${
                  uiState.pendingDiagrams.length > 0
                    ? `
                      <div class="media-pending-diagrams">
                        ${uiState.pendingDiagrams
                          .map(
                            (item) => `
                            <div class="media-pending-diagram-item">
                              <img
                                class="media-pending-thumb"
                                src="${esc(item.previewUrl)}"
                                alt="${esc(item.file.name)}"
                                data-preview-diagram-src="${esc(item.previewUrl)}"
                                data-preview-diagram-alt="${esc(item.caption || item.file.name)}"
                              />
                              <div class="media-pending-meta">
                                <div class="media-pending-name-row">
                                  <span class="media-pending-name" title="${esc(item.file.name)}">${esc(
                              item.file.name
                            )}</span>
                                  <span class="muted">${formatBytes(item.file.size)}</span>
                                </div>
                                <input
                                  type="text"
                                  class="media-pending-caption"
                                  data-pending-caption="${esc(item.id)}"
                                  value="${esc(item.caption)}"
                                  placeholder="Chú thích sơ đồ (tùy chọn)..."
                                  maxlength="200"
                                  ${uiState.uploading ? 'disabled' : ''}
                                />
                              </div>
                              <button
                                type="button"
                                class="media-pending-remove"
                                data-remove-pending-diagram="${esc(item.id)}"
                                aria-label="Bỏ ảnh sơ đồ"
                                ${uiState.uploading ? 'disabled' : ''}
                              >×</button>
                            </div>
                          `
                          )
                          .join('')}
                      </div>
                    `
                    : ''
                }
              </div>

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
                        <span>${esc(uiState.uploadStageText || 'Đang tải tệp lên server...')}</span>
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

    const diagramInput = document.getElementById('mediaDiagramInput');
    if (diagramInput) {
      diagramInput.onchange = () => {
        if (diagramInput.files && diagramInput.files.length > 0) {
          addPendingDiagramFiles(diagramInput.files, toast);
          diagramInput.value = '';
        }
      };
    }

    const diagramDropzone = document.getElementById('mediaDiagramDropzone');
    if (diagramDropzone) {
      diagramDropzone.ondragover = (e) => {
        e.preventDefault();
        diagramDropzone.classList.add('is-dragover');
      };
      diagramDropzone.ondragleave = () => {
        diagramDropzone.classList.remove('is-dragover');
      };
      diagramDropzone.ondrop = (e) => {
        e.preventDefault();
        diagramDropzone.classList.remove('is-dragover');
        const files = e.dataTransfer && e.dataTransfer.files;
        if (files && files.length > 0) {
          addPendingDiagramFiles(files, toast);
        }
      };
    }

    container.querySelectorAll('[data-pending-caption]').forEach((inp) => {
      inp.oninput = () => {
        const pid = inp.getAttribute('data-pending-caption');
        const target = uiState.pendingDiagrams.find((x) => x.id === pid);
        if (target) {
          target.caption = inp.value;
        }
      };
    });

    container.querySelectorAll('[data-remove-pending-diagram]').forEach((btn) => {
      btn.onclick = () => {
        const pid = btn.getAttribute('data-remove-pending-diagram');
        const idx = uiState.pendingDiagrams.findIndex((x) => x.id === pid);
        if (idx >= 0) {
          const [removed] = uiState.pendingDiagrams.splice(idx, 1);
          if (removed && removed.previewUrl) {
            try {
              URL.revokeObjectURL(removed.previewUrl);
            } catch {
              // Ignore revoke error
            }
          }
          renderCurrent();
        }
      };
    });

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
        uiState.uploadStageText = 'Đang tải tệp lên server...';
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

            const queuedDiagrams = uiState.pendingDiagrams.slice();
            let diagUploaded = 0;
            let diagFailed = 0;

            if (queuedDiagrams.length > 0) {
              for (let i = 0; i < queuedDiagrams.length; i++) {
                const item = queuedDiagrams[i];
                uiState.uploadStageText = `Đang tải ảnh sơ đồ (${i + 1}/${queuedDiagrams.length})...`;
                uiState.uploadPercent = Math.round(((i + 1) / queuedDiagrams.length) * 100);
                const stageLabel = document.querySelector('#mediaUploadForm .media-progress-head span');
                const barWrap = document.querySelector('#mediaUploadForm .media-progress-bar > div');
                const pctLabel = document.querySelector('#mediaUploadForm .media-progress-head strong');
                if (stageLabel) stageLabel.textContent = uiState.uploadStageText;
                if (barWrap) barWrap.style.width = `${uiState.uploadPercent}%`;
                if (pctLabel) pctLabel.textContent = `${uiState.uploadPercent}%`;
                try {
                  const diagRes = await uploadSingleDiagram(
                    parsed.job.id,
                    item.file,
                    item.caption
                  );
                  if (diagRes && diagRes.job) {
                    uiState.selectedJobDetail = diagRes.job;
                  }
                  diagUploaded += 1;
                } catch {
                  diagFailed += 1;
                }
              }
              clearPendingDiagrams();
            }

            uiState.uploading = false;
            uiState.uploadPercent = 0;
            uiState.uploadStageText = '';
            await refreshJobsAndSelected();
            renderCurrent();
            ensurePolling();

            if (diagFailed > 0) {
              toast(
                'error',
                `Đã tải media lên, nhưng ${diagFailed} ảnh sơ đồ bị lỗi (đã lưu ${diagUploaded} ảnh).`
              );
            } else if (diagUploaded > 0) {
              toast(
                'success',
                `Đã tải tệp và ${diagUploaded} ảnh sơ đồ lên. Hệ thống đang xử lý...`
              );
            } else {
              toast('success', 'Đã tải tệp lên. Hệ thống đang xử lý...');
            }
          } else {
            uiState.uploading = false;
            uiState.uploadPercent = 0;
            uiState.uploadStageText = '';
            renderCurrent();
            toast('error', parsed.error || `Tải tệp thất bại (HTTP ${xhr.status}).`);
          }
        };

        xhr.onerror = () => {
          uiState.uploading = false;
          uiState.uploadPercent = 0;
          uiState.uploadStageText = '';
          renderCurrent();
          toast('error', 'Không thể kết nối để tải tệp lên server.');
        };

        xhr.send(file);
      };
    }

    const detailDiagInput = document.getElementById('mediaDetailDiagramInput');
    if (detailDiagInput && uiState.selectedJobDetail) {
      detailDiagInput.onchange = async () => {
        const files = Array.from(detailDiagInput.files || []);
        detailDiagInput.value = '';
        if (files.length === 0 || uiState.uploadingDiagrams) return;

        const jobId = uiState.selectedJobDetail.id;
        uiState.uploadingDiagrams = true;
        renderCurrent();

        let uploaded = 0;
        let lastErr = '';
        for (const f of files) {
          const ext = getFileExt(f.name);
          if (!DIAGRAM_ALLOWED_EXT.has(ext)) {
            lastErr = `Ảnh "${f.name}" chưa hỗ trợ định dạng.`;
            continue;
          }
          if (!f.size || f.size > MAX_DIAGRAM_BYTES) {
            lastErr = `Ảnh "${f.name}" vượt quá 15 MB hoặc rỗng.`;
            continue;
          }
          try {
            const res = await uploadSingleDiagram(jobId, f, '');
            if (res && res.job) {
              uiState.selectedJobDetail = res.job;
            }
            uploaded += 1;
          } catch (err) {
            lastErr = err.message;
          }
        }

        uiState.uploadingDiagrams = false;
        await refreshJobsAndSelected();
        renderCurrent();

        if (uploaded > 0 && lastErr) {
          toast('info', `Đã thêm ${uploaded} ảnh sơ đồ. Lỗi: ${lastErr}`);
        } else if (uploaded > 0) {
          toast('success', `Đã thêm ${uploaded} ảnh sơ đồ minh họa.`);
        } else if (lastErr) {
          toast('error', lastErr);
        }
      };
    }

    container.querySelectorAll('[data-preview-diagram-src]').forEach((img) => {
      img.onclick = () => {
        const src = img.getAttribute('data-preview-diagram-src');
        const alt = img.getAttribute('data-preview-diagram-alt') || 'Sơ đồ minh họa';
        if (src && typeof cb.onPreviewImage === 'function') {
          cb.onPreviewImage(src, alt);
        }
      };
    });

    container.querySelectorAll('[data-delete-diagram]').forEach((btn) => {
      btn.onclick = async () => {
        const diagId = btn.getAttribute('data-delete-diagram');
        if (!diagId) return;
        const confirmed = await window.QuizDialog.confirm({
          tone: 'danger',
          badge: 'Ảnh sơ đồ',
          title: 'Xóa ảnh sơ đồ minh họa',
          message: 'Bạn có chắc muốn xóa ảnh sơ đồ này khỏi tác vụ?',
          confirmText: 'Xóa ảnh',
          cancelText: 'Hủy',
        });
        if (!confirmed) return;
        try {
          const res = await apiJson('/api/media/jobs/diagrams/delete', {
            method: 'POST',
            body: JSON.stringify({ id: diagId }),
          });
          if (res && res.job) {
            uiState.selectedJobDetail = res.job;
          }
          await refreshJobsAndSelected();
          renderCurrent();
          toast('success', 'Đã xóa ảnh sơ đồ.');
        } catch (err) {
          toast('error', err.message);
        }
      };
    });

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
