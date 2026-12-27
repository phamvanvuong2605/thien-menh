# Phương pháp tiếp nhận, khởi chạy và kiểm định độc lập

## A. Chọn đúng phiên bản

**Khoá phiên tổng kiểm (27/12/2026):** repo [phamvanvuong2605/thien-menh](https://github.com/phamvanvuong2605/thien-menh), main **`8b89d6596cdd94d33f518175a865b2411b92a057`**, package **0.4.1**. [GitHub compare mốc này ↔ main](https://github.com/phamvanvuong2605/thien-menh/compare/8b89d6596cdd94d33f518175a865b2411b92a057...main) được connector xác nhận identical, ahead/behind 0. Khi nhận hồ sơ sau này, nếu main đổi, báo mốc mới riêng và giữ SHA cũ làm đối chứng, không dùng kết quả cũ để nghiệm thu nội dung mới.

### Có quyền clone GitHub (ưu tiên cho phát triển)
Dùng Git, Node.js >=22 (khuyến nghị 24), Chrome/Chromium hoặc Edge hiện đại. Repo có thể yêu cầu quyền đọc; dùng quyền được chủ dự án cấp qua connector, SSH hoặc credential manager sẵn có. Không yêu cầu mật khẩu/token qua chat, không lưu credential trong repo.

```sh
git clone https://github.com/phamvanvuong2605/thien-menh.git thien-menh-review
cd thien-menh-review
git switch --detach 8b89d6596cdd94d33f518175a865b2411b92a057
git rev-parse HEAD
git status --porcelain
node --version
npm run dev
```

Mở http://127.0.0.1:4173 bằng **hồ sơ trình duyệt mới dành riêng cho test**; nếu cổng bận, `npm run dev -- --port 4189`; server bind loopback. Không dùng hồ sơ chơi thật và không nhập JSON của chủ dự án. Trong bản sao review, có thể test source không làm thay đổi nhánh. Nếu được giao phát triển chức năng mới, tạo nhánh riêng đúng base: `git switch -c research/<ten-rieng> <sha-base-da-duyet>`. Không tự merge main, phát hành hoặc ghi vào nhánh handover.

### Không có quyền clone / môi trường offline
Mở đúng tên [**Thien-Menh-Main-8b89d65-Dist-Offline.zip**](https://chatgpt.com/library?file_id=libfile_fde3_f-c6c47e1994688191a3bbe5aab9438ded_729ed21f5c488191bbd1ee9f53903623&account_id=personal) theo ASSET_INDEX.md (Library ID: `libfile_fde3_f-c6c47e1994688191a3bbe5aab9438ded_729ed21f5c488191bbd1ee9f53903623`; upload thành công 27/12, chỉ mở nếu có quyền). Gói mới tạo cho bàn giao, size **24.758.011 byte**, SHA256 **`1171485b2a810dbf21590b4feeb0aa7c0f23a8e62a5ecc7041df0d3a8c2b1660`**, 403 file. Đây là 335 file dist main đã xác minh kèm wrapper và script smoke, không phải repo nguồn đầy đủ. Nếu AI không có quyền Library, chủ dự án tải ZIP từ thư mục của mình rồi tải lên phiên Claude/Codex hoặc chia sẻ qua kênh lưu trữ được chủ sở hữu cho phép; đối chiếu size/SHA. **Không giả định một AI khác có quyền Thư viện ChatGPT**. Không tự công khai gói.

1. Giải nén vào folder mới. `sha256sum -c SHA256SUMS.txt` (Linux) hoặc dùng PowerShell Get-FileHash/ Python để đối chiếu các file; manifest `DIST_BLOBS.tsv` và `main-tree-2026-12-23.json` có 335 path/blob/size.
2. Windows chạy `Bat-dau-Windows.cmd`; Linux/macOS `sh Bat-dau-Linux.sh`; mọi hệ điều hành có Node >=22: `node serve-dist.mjs`. Không cài npm. Terminal in `OPEN_URL=http://127.0.0.1:<cổng-ngẫu-nhiên>/`; mở đúng URL trong browser mới, không server Sites, không dùng bản lưu thật. Tắt terminal khi xong. Cổng ngẫu nhiên cách ly origin; không coi là môi trường lưu dữ liệu hằng ngày.
3. `npm run test:smoke` chạy script chính từ commit đã khoá, bao gồm tạo hồ sơ synthetic. Browser executable phải cài sẵn. Có thể đặt CHROMIUM_PATH hoặc CHROME_PATH, cổng 4176 phải trống (M1.5 dùng cố định). Không kèm Node hay browser trong ZIP.
4. **Không chạy npm run build hoặc check:build/npm test toàn repo trong gói dist-only**. Muốn chỉnh source hợp lệ hoặc CI, cần GitHub full clone/ZIP nguồn đúng SHA. `game/` ở gốc gói chỉ sao y `dist/game/` để smoke import SAVE_KEY; package.json là wrapper khác package.json nguồn.

### Xử lý thiếu Chromium executable trong cloud Linux
Lượt tiếp nhận AI mới phát hiện `/usr/bin/chromium` có wrapper nhưng binary bên dưới bị thiếu; Playwright CDN trả 403 trong môi trường ấy. Không coi đây là lỗi game. Kiểm `chromium --version`, `command -v chromium`, hoặc browser được cài sẵn. Nếu binary thật hoạt động, đặt CHROMIUM_PATH trỏ trực tiếp tới nó. Nếu không, có thể dùng trình duyệt hợp lệ khác hoặc cài phần phụ thuộc qua kho hệ điều hành được phép.

Remediation đã kiểm ngay ngày 27/12 trên Debian 13 amd64: tải từ kho Debian chính thức hai package **chromium-headless-shell** và **chromium-common** cùng phiên bản `156.0.8078.159-1~deb13u1`, giải nén cục bộ vào cùng thư mục, không thay hệ thống, không dùng sudo. Trên môi trường tương ứng có mạng được phép:
```sh
mkdir -p browser-local/extracted
cd browser-local
BASE=https://deb.debian.org/debian/pool/main/c/chromium
curl -fL "$BASE/chromium-common_156.0.8078.159-1~deb13u1_amd64.deb" -o chromium-common.deb
curl -fL "$BASE/chromium-headless-shell_156.0.8078.159-1~deb13u1_amd64.deb" -o chromium-headless-shell.deb
dpkg-deb -x chromium-common.deb extracted
dpkg-deb -x chromium-headless-shell.deb extracted
./extracted/usr/lib/chromium/chromium-headless-shell --version
cd ..
CHROMIUM_PATH="$PWD/browser-local/extracted/usr/lib/chromium/chromium-headless-shell" npm run test:smoke
```
Lệnh cuối chạy từ **gốc gói offline hoặc checkout đúng SHA**. Kho gói có thể thay phiên bản theo thời gian; nếu đường dẫn cũ không còn, tra [kho Debian chính thức](https://deb.debian.org/debian/pool/main/c/chromium/), chọn cả hai gói cùng phiên bản/kiến trúc phù hợp, không dùng mirror không xác minh; nếu thiếu thư viện hệ thống hoặc môi trường khác, dùng browser hỗ trợ đã được cấp quyền và ghi rõ blocker. Không đóng gói/giả định binary cloud này có thể chạy trên Windows. Chỉ báo PASS khi script thực sự chạy.

## B. Cổng kỹ thuật chính thức trên full checkout

```sh
npm ci
TZ=UTC npm test
TZ=Asia/Bangkok npm test
npm run check:build
npm run build
npm run check:build
git status --porcelain -- dist/
npm run test:smoke
```

PowerShell: `$env:TZ='UTC'; npm test`, `$env:TZ='Asia/Bangkok'; npm test`. Đặt `$env:CHROMIUM_PATH='C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'` (điều chỉnh đúng vị trí đã cài) nếu không tự tìm thấy. Trên Linux `CHROMIUM_PATH=/usr/bin/chromium npm run test:smoke`. `SMOKE_TRACE=1` và `SMOKE_SCREENSHOT_DIR=<thư-mục-bằng-chứng>` là tuỳ chọn. Source runtime chơi không cần npm dependencies; npm ci mới cần khi full tests/build check cần `linkedom` và các phụ thuộc khóa. Nếu không có mạng npm/cached deps thì ghi blocker, không tự thay dependency để được pass.

`tools/build.js` làm sạch dist rồi copy toàn bộ, chỉ chạy trong source checkout riêng đã đối chứng; `git status --porcelain -- dist/` phải rỗng khi đối chứng. `tools/grove-benchmark.js` và `tools/path-benchmark.js --sword-tiers --json` dùng cho thay đổi chiến đấu/đường tu (xem RELEASE_0.4.1.md). Không thay thông số đòn đánh/vật cản chỉ để làm benchmark đẹp. Xác minh theo cùng điều kiện trước sau.

**Đọc log chính thức mới:**
- [tools/browser-smoke.mjs](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/tools/browser-smoke.mjs)
- [CI current workflow](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/.github/workflows/ci.yml)
- [tools/check-build.js](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/tools/check-build.js)

## C. Kịch bản trải nghiệm native tối thiểu (không tăng số test để đạt thành tích)

Dùng Chrome/Edge mới, trang local, zoom 100%, ghi viewport/browser/OS/TZ/DPR/commit/gói. Dữ liệu thử chỉ tên/việc giả lập. Không chỉnh state/clock bằng DevTools thay cho thao tác nếu đang đánh giá UX. Có thể hook chỉ-đọc để chứng minh trạng thái trước và sau. Đối chứng screenshot, log hoặc native capture không phải video dựng.

| Cổng | Thao tác và kết quả phải quan sát |
|---|---|
| M0 | Tạo hồ sơ giả lập → Thôn Khởi Nguyên. WASD/mũi tên, giữ Shift, click đất, thả phím và Esc dừng; tương tác E. Không tràn HUD/hộp thoại, không mất điều khiển khi chuyển tab; kiểm desktop 1366×768/1920×1080 và nếu phạm vi mobile: 390×844/375×667/320×720. |
| Nhân sinh/M1 | Ghi một mục tiêu giả lập ngắn, hoàn thành. Ngọn đèn thắp và chương đầu **Ngọn đèn thứ ba mươi bảy** mở; nhận grant đúng một lần. Đọc chương, F5, mở lại không thưởng lần 2, dữ liệu/EXP/đèn/chương giữ nguyên. Không nhầm tên chương với việc tạo 37 lamp object; số lamp hiển thị tối đa 12 trong main. |
| M1.5 quyền dữ liệu giờ | Cài đặt xem giờ hoàn thành; hoàn thành một việc có hour 0–23; tạm dừng ghi giờ, hoàn thành việc thứ 2 không có hour; bật lại và làm việc thứ 3; chọn xóa giờ, xác nhận. Chỉ xóa hour trong grant; việc đã làm, EXP, đèn/truyện phải giữ nguyên, F5 không quay lại giờ. |
| Sổ/Bế quan | Tạo task theo phút/tuần/dài hạn, liên kết đúng đơn vị; Bế quan bắt đầu/tạm dừng/tiếp tục/kết thúc/xác nhận; xem tiến độ và grant chỉ một lần. Nghỉ không nhận thưởng. Dùng backup JSON giả lập, nhập tệp lỗi từ chối trước khi đổi state, import hợp lệ và hoàn tác nếu có. Kiểm ngày/tuần/múi giờ trong phạm vi công trình. |
| Thế giới/khám phá | Bản đồ → Dạo Thanh Trúc Lâm; đi đến cầu/phiến đá/điểm tương tác, trở về. Nhặt dấu vết/hành vi và kiểm **Thiên Địa Ký** sau reload. Vị trí làng đọc/lưu riêng và hồi phục về spawn nếu tọa độ bất hợp lệ. |
| Nhập vai/đối chứng | Trang bị Mộc Kiếm, luyện tập với đồ mượn hoặc Vấn Đạo → Thử Kiếm đạo. Các thao tác tấn công/lướt/kiếm khí thật, lực/mốc hit và luật. Bộ thử mượn không đổi save nguồn. `/combat-sandbox.html` trực tiếp là sân thử riêng (link không còn trong Khám phá main). |
| R4/R5 và nghiên cứu PC | Bảo lưu đúng gói A/B; không ghi vào bản lưu thật. R4/R5 một hướng E, tắt hiệu ứng, kiểm đứng/bước/dừng/ba nhát, contact blade/pad và không thêm lock; đọc lại V6+V3 trong RESEARCH_INDEX.md. Không nhân rộng hướng hoặc ghép main trước nghiệm thu Vương. Đối với PC chọn đúng candidate + base; luồng thực ghi việc, quyết định, timer, undo, mất mạng/ngoại lệ với dữ liệu giả. |

Không cần thực hiện mọi hàng khi chỉ sửa một module nhỏ; chọn những cổng chịu ảnh hưởng và cổng bảo toàn dữ liệu liên quan. Báo cụ thể cổng nào chưa làm. Kiểm logic, browser trực tiếp, Windows vật lý/điện thoại thật, cảm nhận người dùng, triển khai chính thức là **các cấp bằng chứng khác nhau**.

## D. Kết quả tổng kiểm mới thật sự thực hiện 27/12/2026

| Mục | Kết quả / phương pháp | Mức xác minh |
|---|---|---|
| SHA main | GitHub Compare `8b89d6596cdd94d33f518175a865b2411b92a057` → main identical, ahead_by=0, behind_by=0 | Trực tiếp 27/12 |
| Snapshot dist | 335/335 đường dẫn, kích thước, SHA blob khớp main-tree.json ghi trong hồ sơ ca PC 23/12. 15 file trọng yếu mới đối chiếu GitHub **source blob = dist blob = snapshot blob** trong commit này. | Trực tiếp chạy hash hôm nay trên metadata đã lưu; 15 spot-check live; metadata 335 file xuất phát 23/12 |
| Source tooling | `tools/serve.js` blob `41dfde921394def480da12a9274b120c53d6f022`; `tools/browser-smoke.mjs` blob `9352e7ab465e8ad2fdf7bcca3e9d6fbfd4bd4db0` lấy base64 từ GitHub, tính lại blob đúng. package.json hiện 0.4.1, Node22+, linkedom dev. | Trực tiếp 27/12 |
| Smoke chính thức | Node **24.24.0**, Chromium HeadlessChrome **156.0.8078.159** cloud Linux, source script exact SHA, dist 335 file đã đối chứng, hồ sơ synthetic mới. `Browser Smoke PASS ... M0 (1366x768, 390x844, 375x667, 320x720), M1 Vòng Ngọn Đèn (1920x1080, 1366x768) & M1.5 Ghi giờ (1920x1080, cổng 4176) đều đạt (0 lỗi).` | Trực tiếp 27/12, exit 0 |
| Launcher & khôi phục gói | Wrapper Linux thực sự serve index và game/engine.js đúng byte. ZIP 403 file CRC tốt; giải nén mới, SHA256SUMS toàn bộ đạt. Gói có official smoke, tree manifest và verification log. | Trực tiếp 27/12 |
| Source clone, npm ci, unit test và check-build full | Thử `git ls-remote` HTTPS báo cần username; cloud không có credential được cấp. Không đọc/copy credential, dùng connector thay. Không chạy lại toàn source full tests/check-build; cần clone có quyền để kiểm. | Chưa xác minh mới |
| CI lịch sử | Ca PC 23/12: CI [run 49488252245 job 152348233398](https://github.com/phamvanvuong2605/thien-menh/actions/runs/49488252245/job/152348233398), 219/219 UTC/Bangkok được ghi trong hồ sơ. Bản PR47 điều hướng 6/6 so main 4/6; HUD patch chưa xác minh remote tích hợp. | Báo cáo cũ, không tự cộng vào test hôm nay |
| Sites / thiết bị / cảm nhận | Trang live yêu cầu đăng nhập trong ca trước; không xác minh live SHA. Linux Chromium không phải Windows/điện thoại vật lý. Không có người thật đánh giá trong ca tổng kiểm. | Chưa xác minh mới |

15 file spot-check: index.html, combat-sandbox.html, game/engine.js, game/storage.js, game/journey.js, game/tasks.js, game/focus.js, game/tu-hanh.js, game/grove.js, game/grove-duel.js, ui/app.js, ui/world/movement.js, ui/grove/scene.js, ui/grove/duel-paint.js, ui/audio.js. `CORE_BLOBS_LIVE.tsv` chứa đủ SHA trong gói offline. Log `VERIFICATION-2026-12-27.log` trong gói chỉ bỏ đường dẫn tuyệt đối môi trường và cảnh báo npm không liên quan; giữ nguyên PASS.

**R5 PLAY và FULL:** AI tiếp nhận độc lập tải lại PLAY đúng SHA và xác nhận manifest 357/357, nhưng tìm thấy README-KIEM-VAN dẫn `evidence/verify-r5.py --edges` trong khi PLAY không có evidence. Để chạy script này phải nhận gói FULL R5, vào `r5/PLAY`, dùng Python/Playwright/Chromium phù hợp, `python evidence/verify-r5.py --edges`. PLAY chỉ dành cho chơi trực tiếp với launcher. Không sửa lại ZIP lịch sử; đây là đính chính hướng dẫn tiếp nhận.

**Bài tập AI tiếp nhận mới:** Chỉ đọc hồ sơ bàn giao, tự xác định main, phân biệt main/ứng viên, tìm ít nhất một tài sản nguồn và một gói nghiên cứu theo ASSET_INDEX; thử clone có quyền hoặc nhận ZIP qua chủ dự án rồi xác minh SHA. Khởi chạy sản phẩm và làm một việc thật bằng hồ sơ giả lập. Báo có chạy được hay chặn ở đâu, nêu đúng folder/hash/phiên bản/điều kiện. Không trả lời chỉ dựa lời Max; nếu AI chỉ có quyền metadata mà chưa có bytes, nói rõ chưa mở được. Không dùng tài liệu để suy ra đã nghiệm thu thêm hạng mục nào. Không mở công trình mới.

**Kết quả mới:** [INDEPENDENT_ONBOARDING.md](INDEPENDENT_ONBOARDING.md) ghi ca AI ngữ cảnh mới đã nhận đúng ZIP main qua tài liệu, kiểm lại 335/335 file dist, mở launcher và thực sự chạy smoke M0/M1/M1.5 PASS sau khắc phục Chromium. Cũng đã đọc byte thật asset repo và gói R5 PLAY. Không có quyền Git clone trong shell, không thử R5 tương tác/Windows vật lý; không xác nhận quyền Library của AI ngoài.
