# DESIGN.md — Visual Design Contract (`quiz_host_tsunn`)

> **Single Visual Source of Truth**: Tài liệu này cùng với `web/public/uxui-tokens.css` là nguồn chuẩn duy nhất cho toàn bộ hệ thống giao diện của `quiz_host_tsunn`. Không tạo các file `design-system/*/MASTER.md` song song.

---

## 1. Triết lý & Định hướng Giao diện
- **Chủ đề**: Hệ thống Luyện tập & Thi thử đa môn học (Academic Practice & Exam Runner).
- **Đặc tính cốt lõi**: Rõ ràng, tương phản cao khi đọc đề dài / công thức toán / code, chuyển đổi mượt mà giữa **Light Mode** (`:root`) và **Dark Mode** (`:root[data-theme="dark"]` với `color-scheme` tương ứng).
- **Kế thừa nhận diện**: Giữ nguyên toàn bộ hệ màu Slate + Cobalt Blue (`#1d4ed8` Light / `#3b82f6` Dark) và các semantic tokens hiện có của `quiz_host_tsunn`.

---

## 2. Hệ thống Màu sắc (Light / Dark Palette)

### 2.1. Surfaces & Neutrals
| Token | Light (`color-scheme: light`) | Dark (`color-scheme: dark`) | Mục đích |
| :--- | :--- | :--- | :--- |
| `--bg` | `#f1f5f9` | `#0b1120` | Nền trang tổng thể |
| `--card` | `#ffffff` | `#111827` | Bề mặt thẻ / panel chính |
| `--surface-subtle` | `#f8fafc` | `#1e293b` | Vùng phụ, nền header bảng, hover nhẹ |
| `--surface-input` | `#ffffff` | `#0f172a` | Nền ô nhập liệu (`input`, `select`, `textarea`) |
| `--surface-disabled` | `#f1f5f9` | `#1e293b` | Trạng thái vô hiệu hóa |
| `--text` | `#0f172a` | `#f1f5f9` | Văn bản chính |
| `--muted` | `#64748b` | `#94a3b8` | Văn bản phụ, nhãn mô tả |
| `--border` | `#e2e8f0` | `#263244` | Viền mặc định |
| `--border-strong` | `#cbd5e1` | `#3b4b63` | Viền nhấn mạnh / trạng thái hover |

### 2.2. Brand & Accent
| Token | Light | Dark | Mục đích |
| :--- | :--- | :--- | :--- |
| `--primary` | `#1d4ed8` | `#3b82f6` | Hành động chính, liên kết, focus ring |
| `--primary-hover` | `#1e40af` | `#2563eb` | Trạng thái hover của `--primary` |
| `--primary-soft` | `#eff6ff` | `rgba(59, 130, 246, 0.16)` | Nền highlight nhẹ, halo của focus ring |
| `--primary-border` | `#93c5fd` | `#3b82f6` | Viền nút / thẻ đang chọn |
| `--accent` | `#b91c1c` | `#f87171` | Điểm nhấn khẩn cấp / cảnh báo nổi bật |
| `--active-ring` | `#0f172a` | `#93c5fd` | Viền đánh dấu câu hỏi / mục đang active |

### 2.3. Semantic Status (`success`, `danger`, `warning`, `info`)
| Nhóm | Token chính | Soft / Border / Text |
| :--- | :--- | :--- |
| **Success** | `--success` (`#15803d` / `#4ade80`) | `--success-soft`, `--success-border`, `--success-text` |
| **Danger** | `--danger` (`#b91c1c` / `#f87171`) | `--danger-soft`, `--danger-border`, `--danger-text` |
| **Warning** | `--warning` (`#b45309` / `#fbbf24`) | `--warning-soft`, `--warning-border`, `--warning-text` |
| **Info** | — | `--info-soft`, `--info-border`, `--info-text` |

### 2.4. Component Tokens
- **Topbar & Check-in**: `--topbar-bg`, `--checkin-hero-bg`, `--checkin-hero-border`, `--checkin-stat-bg`
- **Timer**: `--timer-bg`, `--timer-text`, `--timer-border`, `--timer-urgent-bg`, `--timer-urgent-text`, `--timer-urgent-border`
- **Badge & Inline Code**: `--badge-bg`, `--badge-text`, `--code-inline-bg`, `--code-inline-text`

---

## 3. Typography & Công thức Toán học
- **UI Font Family (duy nhất)**:
  ```css
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  ```
  Áp dụng đồng nhất cho toàn bộ giao diện tiếng Việt (`lang="vi"`), đảm bảo hiển thị dấu tiếng Việt sắc nét và không tải font thừa.
- **Math Rendering**: Sử dụng **KaTeX** (`katex@0.16.11`) cho toàn bộ công thức toán học inline và block.
- **Monospace (strictly for code)**:
  ```css
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  ```
  Chỉ dùng cho `<code>`, `<pre>`, `.code-inline` và dữ liệu mã nguồn — **không** dùng monospace làm font chữ UI thông thường.

---

## 4. Hệ thống Khoảng cách (`4pt / 8pt` Grid) & Bo góc

### 4.1. Spacing Scale
Tuân thủ nghiêm ngặt bội số `4px` (`4pt / 8pt`):
- `--space-1`: `4px`
- `--space-2`: `8px`
- `--space-3`: `12px`
- `--space-4`: `16px`
- `--space-5`: `20px`
- `--space-6`: `24px`
- `--space-7`: `28px`
- `--space-8`: `32px`

### 4.2. Border Radius Scale
- `--radius-sm`: `8px` (nút nhỏ, badge vuông, ô nhập liệu gọn)
- `--radius`: `12px` (card, panel, nút tiêu chuẩn — mặc định)
- `--radius-lg`: `16px` (modal, hero container, drawer lớn)
- `--radius-pill`: `999px` (pill badges, switch, HUD pills)

---

## 5. Độ nổi bề mặt (Diffused Ambient Elevation)
Không dùng bóng đen gắt thuần túy (`rgba(0, 0, 0, >= 0.30)`). Sử dụng bóng khuếch tán đa tầng dựa trên tông Slate:

- **Light Mode** (`rgba(15, 23, 42, ...)`):
  - `--shadow-sm`: `0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.04)`
  - `--shadow-md`: `0 4px 12px rgba(15, 23, 42, 0.06), 0 2px 4px rgba(15, 23, 42, 0.04)`
  - `--shadow-lg`: `0 12px 28px rgba(15, 23, 42, 0.08), 0 4px 10px rgba(15, 23, 42, 0.04)`
- **Dark Mode** (`rgba(2, 6, 23, ...)` với alpha `< 0.30`):
  - `--shadow-sm`: `0 1px 2px rgba(2, 6, 23, 0.24), 0 1px 3px rgba(2, 6, 23, 0.18)`
  - `--shadow-md`: `0 6px 16px rgba(2, 6, 23, 0.26), 0 2px 6px rgba(2, 6, 23, 0.20)`
  - `--shadow-lg`: `0 14px 32px rgba(2, 6, 23, 0.28), 0 4px 12px rgba(2, 6, 23, 0.22)`

---

## 6. Khả năng tiếp cận (WCAG 2.4.7 Focus-Visible)
- Mọi phần tử tương tác (`a`, `button`, `summary`, `input`, `select`, `textarea`, `[tabindex]`, `[role="button"]`, `[role="menuitem"]`, `[role="menuitemcheckbox"]`) **bắt buộc** hiển thị focus ring rõ ràng khi điều hướng bằng bàn phím (`:focus-visible`):
  ```css
  --focus-ring: 0 0 0 3px var(--primary-soft), 0 0 0 1.5px var(--primary);
  ```
- Không tắt `outline` mà không thay thế bằng `--focus-ring`.

---

## 7. Quy tắc Mobile & Responsive
1. **Viewport Height**: Luôn sử dụng `100dvh` (hoặc `min-height: 100dvh`, `max-height: 100dvh`) cho layout/modal toàn màn hình trên mobile — **tuyệt đối không** dùng `100vh` để tránh lỗi thanh địa chỉ trình duyệt di động.
2. **Touch Targets**: Trên thiết bị cảm ứng (`@media (pointer: coarse)`), tất cả nút bấm, liên kết điều hướng và ô chọn đáp án phải đạt kích thước chạm tối thiểu `>= 44x44px` (`--touch-target-min: 44px`).
3. **Zero Horizontal Overflow**: Toàn bộ giao diện phải hiển thị gọn gàng, **không** tràn ngang (`scrollWidth <= innerWidth`) ở độ rộng tối thiểu `320px`.
