# Hướng dẫn Build, Chạy Local & Deploy Tunnel ngrok (`quiz_host_tsunn`)

Tài liệu này hướng dẫn quy trình kiểm tra môi trường, đồng bộ dữ liệu câu hỏi, build & kiểm thử, khởi chạy server Node.js và public hệ thống ra Internet bằng `ngrok` tunnel.

---

## 1. Yêu cầu môi trường & Kiến trúc vận hành

### 1.1. Yêu cầu phần mềm
- **Node.js `>= 24.0.0`** (đang kiểm thử ổn định trên `v26.10.0`):
  - Dự án chạy TypeScript trực tiếp bằng Node.js native TypeScript stripping và dùng module tích hợp `node:sqlite` (`DatabaseSync`), **không cần cài đặt `node_modules` bên ngoài**.
- **ngrok CLI `>= 3.30.0`** (đã kiểm thử với `ngrok v3.39.13`) và tài khoản ngrok đã có `authtoken`.

### 1.2. Kiến trúc chạy 1 Port duy nhất
- Server khởi chạy tại `HOST` (mặc định `0.0.0.0`) và `PORT` (mặc định `3000`).
- Toàn bộ hệ thống phục vụ trên cùng 1 cổng `3000`:
  - **REST API:** các đường dẫn bắt đầu bằng `/api/*` (Public/Student APIs & `/api/admin/*`).
  - **Static Web UI:** phục vụ trực tiếp từ `web/public/` (`index.html`, `app.js`, `markdown.js`, `styles.css`) kèm SPA fallback cho các route phía client.
  - **Database SQLite:** tự động khởi tạo tại `data/quiz_host.db` (chế độ `WAL` + `foreign_keys = ON`) và tự động đồng bộ thư mục `quiz_doc/` mỗi khi khởi động server.

---

## 2. Biến môi trường & Tài khoản mặc định

Các biến môi trường tùy chọn khi chạy server:

| Biến môi trường | Mặc định | Ý nghĩa |
|---|---|---|
| `PORT` | `3000` | Cổng HTTP lắng nghe của server |
| `HOST` | `0.0.0.0` | Địa chỉ bind (`0.0.0.0` để nhận cả LAN và tunnel) |
| `QUIZ_DB_PATH` | `data/quiz_host.db` | Đường dẫn file SQLite database |
| `ADMIN_PASSWORD` | `admin123` | Mật khẩu khởi tạo cho tài khoản `admin` nếu chưa có trong DB |
| `ADMIN_SECRET` | `quiz_host_tsunn_default_secret_key_change_me` | Chuỗi bí mật ký token HMAC-SHA256 cho phiên đăng nhập Admin |

> [!IMPORTANT]
> Khi mở public qua `ngrok` cho nhiều người dùng truy cập, nên đặt `ADMIN_PASSWORD` và `ADMIN_SECRET` riêng qua biến môi trường thay vì dùng giá trị mặc định.

**Ví dụ chạy server với biến môi trường tùy chỉnh trên PowerShell:**
```powershell
$env:PORT = "3000"
$env:ADMIN_PASSWORD = "mat_khau_manh_cua_ban"
$env:ADMIN_SECRET = "chuoi_bi_mat_dai_ngau_nhien"
npm start
```

---

## 3. Quy trình Build, Đồng bộ dữ liệu & Kiểm thử

### 3.1. Cấu trúc thư mục `quiz_doc/`
Engine đồng bộ (`server/src/services/syncService.ts`) quét các thư mục con cấp 1 trong `quiz_doc/` để tạo danh mục môn học (`subjects`), hiện gồm 5 thư mục:
- `quiz_doc/Cơ sở an toàn thông tin/` (có `.gitkeep`)
- `quiz_doc/Cơ sở dữ liệu/` (có `.gitkeep`)
- `quiz_doc/Hệ điều hành Win&Linux/` (có `.gitkeep`)
- `quiz_doc/Lịch sử Đảng/` (chứa 5 file `.md` với tổng `1070` câu hỏi)
- `quiz_doc/Mật mã học cơ sở/` (có `.gitkeep`)

> [!NOTE]
> Git không theo dõi thư mục rỗng. Các file `.gitkeep` giúp giữ nguyên đủ 5 thư mục môn học khi clone repository để đảm bảo bước đồng bộ và bài test `Sync Service` luôn chính xác.

### 3.2. Các lệnh `npm` chính trong `package.json`

| Lệnh | Tác dụng |
|---|---|
| `npm run sync` | Quét `quiz_doc/`, parse toàn bộ file `.md` và đồng bộ vào `data/quiz_host.db` |
| `npm test` | Chạy bộ test `server/tests/app.test.ts` (Parser, Sync, Student API, Admin API) |
| `npm run build` | Chạy tuần tự `sync` và `test` để xác nhận dữ liệu + API sẵn sàng chạy |
| `npm start` | Khởi chạy server production (`node --no-warnings server/src/index.ts`) |
| `npm run dev` | Khởi chạy server ở chế độ tự reload khi sửa code (`--watch`) |
| `npm run tunnel` | Mở tunnel ngrok cho cổng `3000` (`ngrok http 3000`) |

### 3.3. Chạy Build & Kiểm thử
Tại thư mục gốc dự án (`d:\Tsun\quiz_host_tsunn`):
```powershell
npm run build
```

**Kết quả đầu ra chuẩn:**
- `Quiz Sync Report`:
  - `Môn học: 5`
  - `Bộ đề đã quét: 5 | Lỗi: 0`
  - `Tổng số câu hỏi hoạt động trong DB: 1070`
- `node --test server/tests/app.test.ts`:
  - `tests 5`, `pass 5`, `fail 0`

---

## 4. Khởi chạy Server Local & Kiểm tra Health Check

Mở một cửa sổ terminal tại thư mục gốc dự án và chạy:
```powershell
npm start
```

Khi khởi động thành công, terminal hiển thị:
```text
[Sync] Môn học: 5 | Bộ đề: 5 (mới: 0, cập nhật: 0, lỗi: 0) | Câu hỏi: 1070
Quiz Host Server đang chạy tại http://localhost:3000
```

Kiểm tra nhanh trạng thái hoạt động bằng PowerShell:
```powershell
Invoke-RestMethod http://localhost:3000/api/health | ConvertTo-Json -Compress
```
Kết quả mong đợi:
```json
{"ok":true,"counts":{"subjects":5,"quizzes":5,"questions":1070}}
```

---

## 5. Cài đặt, Cấu hình & Deploy Tunnel với `ngrok`

### 5.1. Cài đặt và cập nhật `ngrok` trên Windows
1. Cài đặt `ngrok` qua WinGet:
   ```powershell
   winget install --id Ngrok.Ngrok -e --accept-source-agreements --accept-package-agreements
   ```
2. Cập nhật lên phiên bản mới nhất (`>= 3.30.0`, bắt buộc với tài khoản miễn phí để tránh lỗi `ERR_NGROK_121`):
   ```powershell
   ngrok update
   ngrok version
   ```
   > Nếu terminal hiện tại chưa nhận biến `PATH` mới sau khi cài qua WinGet, mở lại terminal mới hoặc gọi trực tiếp đường dẫn cài đặt tại `$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Ngrok.Ngrok_Microsoft.Winget.Source_8wekyb3d8bbwe\ngrok.exe`.

### 5.2. Nạp `authtoken`
1. Lấy authtoken tại: <https://dashboard.ngrok.com/get-started/your-authtoken>
2. Lưu cấu hình authtoken (file được ghi vào `%LOCALAPPDATA%\ngrok\ngrok.yml`):
   ```powershell
   ngrok config add-authtoken <NGROK_AUTHTOKEN>
   ```

### 5.3. Khởi chạy Tunnel
Giữ nguyên terminal đang chạy `npm start` ở cổng `3000`, mở thêm **một terminal thứ hai** tại thư mục gốc dự án và chọn một trong hai cách:

- **Cách 1 — Chạy nhanh qua script npm:**
  ```powershell
  npm run tunnel
  ```
- **Cách 2 — Chạy theo file cấu hình dự án [`scripts/ngrok.tunnels.yml`](../scripts/ngrok.tunnels.yml):**
  ```powershell
  ngrok start --all --config "$env:LOCALAPPDATA\ngrok\ngrok.yml" --config "scripts/ngrok.tunnels.yml"
  ```

### 5.4. Lấy Public URL & Xác minh qua Internet
Sau khi tunnel chạy, có thể xem URL trên giao diện terminal, trên Web Inspector `http://127.0.0.1:4040`, hoặc truy vấn tự động bằng PowerShell:

```powershell
$tunnels = Invoke-RestMethod http://127.0.0.1:4040/api/tunnels
$pubUrl = ($tunnels.tunnels | Select-Object -First 1 -ExpandProperty public_url)
Write-Host "Public URL: $pubUrl"

# Kiểm tra endpoint /api/health qua public URL (bỏ qua màn hình cảnh báo free tier của ngrok)
Invoke-RestMethod -Uri "$pubUrl/api/health" -Headers @{ "ngrok-skip-browser-warning" = "true" } | ConvertTo-Json -Compress
```

> [!TIP]
> Với gói `ngrok` miễn phí, người dùng mở link lần đầu trên trình duyệt sẽ thấy trang xác nhận **Visit Site** của ngrok. Chỉ cần bấm **Visit Site** một lần để vào trang web quiz bình thường.

---

### 5.5. Khởi chạy & Dừng nhanh bằng Script (One-Click)

Thay vì mở thủ công từng cửa sổ terminal, dự án cung cấp sẵn bộ script tự động kiểm tra Node.js, đồng bộ `quiz_doc/`, bật server Node.js và mở tunnel `ngrok` kèm in ra Public URL:

- **Khởi chạy tất cả (nhấp đúp hoặc chạy từ terminal):**
  ```powershell
  .\run_project.bat
  ```
  Hoặc chạy trực tiếp bằng PowerShell với các tùy chọn:
  ```powershell
  .\run_project.ps1                 # Sync + Server (cổng 3000) + ngrok Tunnel
  .\run_project.ps1 -NoTunnel       # Chỉ chạy local, không mở ngrok
  .\run_project.ps1 -RunTest        # Chạy kèm bộ test trước khi khởi động
  .\run_project.ps1 -Dev            # Chạy server ở chế độ --watch tự reload
  .\run_project.ps1 -Port 3001      # Đổi sang cổng tùy chọn
  ```
- **Dừng toàn bộ dịch vụ (server theo cổng + ngrok):**
  ```powershell
  .\stop_project.bat
  ```
  Hoặc bằng PowerShell:
  ```powershell
  .\stop_project.ps1                # Dừng server cổng 3000 và ngrok
  .\stop_project.ps1 -KeepTunnel    # Chỉ dừng server, giữ nguyên tunnel ngrok
  .\stop_project.ps1 -Port 3001     # Dừng server trên cổng tùy chọn
  ```

---

## 6. Xử lý sự cố thường gặp (Troubleshooting)

| Lỗi / Hiện tượng | Nguyên nhân | Cách khắc phục |
|---|---|---|
| `ERR_NGROK_4018` (`This ngrok session is not authenticated`) | Máy chưa cấu hình `authtoken` | Chạy `ngrok config add-authtoken <NGROK_AUTHTOKEN>` |
| `ERR_NGROK_121` (`Your ngrok-agent version "3.3.1" is too old`) | Gói WinGet cài bản `3.3.1` thấp hơn mức tối thiểu `3.30.0` | Chạy `ngrok update` để nâng cấp lên bản mới nhất rồi chạy lại tunnel |
| Test `Sync Service` báo `1 !== 5` | Thiếu 4 thư mục môn học rỗng trong `quiz_doc/` | Kiểm tra 5 thư mục trong `quiz_doc/` (đảm bảo giữ các file `.gitkeep`) rồi chạy lại `npm run build` |
| Cổng `3000` đã bị chiếm (`EADDRINUSE`) | Có tiến trình khác hoặc server cũ đang chạy ở cổng `3000` | Kiểm tra bằng `netstat -ano \| Select-String ":3000"` và dừng tiến trình cũ, hoặc đổi sang cổng khác (`$env:PORT=3001; npm start` kèm `ngrok http 3001`) |
| `ngrok` không nhận diện trong terminal mới cài | Biến `PATH` của phiên PowerShell hiện tại chưa được làm mới | Mở cửa sổ PowerShell mới hoặc gọi trực tiếp binary trong `$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Ngrok.Ngrok*` |
