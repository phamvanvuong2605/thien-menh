# Danh mục nguồn Thiên Mệnh · Giai đoạn 0 (kiểm ngày 30/12/2026)

Ba mức: **Đọc trực tiếp** (mở và đọc nội dung trong lần này), **Chỉ được nhắc** (thấy tên ở nguồn khác hoặc chỉ thấy danh sách, chưa mở nội dung), **Chưa tiếp cận được** (thử và bị chặn, hoặc công cụ không có).
Chi tiết từng tệp đã đọc nằm ở mục 1 của bảy tệp khảo sát trong `../khao-sat/`.

## 1. Kho GitHub `phamvanvuong2605/thien-menh` (riêng tư, quyền đọc và đẩy qua kết nối GitHub)

Gắn vào phiên bằng kết nối GitHub; clone nông `main` tại `8b89d65` (Merge PR #46, M1.5 ghi giờ hoàn thành) và fetch đầu mút của cả 100 nhánh. Không ghi gì lên GitHub.

| Nguồn | Mức | Ghi chú |
| --- | --- | --- |
| `main` @ `8b89d65`: GAME_VISION, PROJECT_RULES, PROJECT_STATE, ROADMAP, GAME_DESIGN, CULTIVATION_PATHS, WORLD_LORE, PLAYER_JOURNEY, SYSTEMS, SYSTEM_CONNECTIONS, ART_DIRECTION, `game/`, `ui/` | Đọc trực tiếp | Trên main không có chữ "Thiên Đạo", "Thiên Luật", "Quan Mệnh", "Văn Đạo". |
| 67 PR, số hiệu tới #82 (số còn lại là issue); danh sách đủ; body và bình luận của #23–#28, #31, #37, #41, #44–#48, #66, #69–#82 | Đọc trực tiếp | #2–#22 chỉ đọc lướt body. 7 PR đã merge, 35 đóng không merge, 25 còn mở (phần lớn nháp). |
| 15 issue (#49–#65 xen kẽ PR, #81); body của #49, #60–#65, #81; bình luận #60 | Đọc trực tiếp | #49 có 124 bình luận, chưa đọc hết. |
| Nhánh nghiên cứu tư tưởng và điều phối: `docs/lap-dao-so-phat-trien-2026-12-28`, `handover/thien-menh-2026-12-27`, `review/cho-duyet-2026-12-26`, `docs/chuan-nghe-nhan-2026-12-27`, `docs/thien-menh-research-handover`, `claude/pensive-brown-4mxjs7`, `gemini/g-07-mot-ngay`, `integration/02-3`, `claude/exciting-dirac-3lv8gl` | Đọc trực tiếp | Cụm LAP-DAO. |
| Luyện Tâm: `research/luyen-tam-vong-4` (đủ), so khác biệt với `luyen-tam-02`, `luyen-tam-vong-2`, `luyen-tam-vong-3` | Đọc trực tiếp | Cụm LUYEN-TAM. |
| Truyền Đạo và Hóa Đạo: `research/truyen-dao-01..03`, `research/hoa-dao-01` (kể cả mã lab, chạy lại benchmark) | Đọc trực tiếp | Cụm TRUYEN-HOA. |
| Kiến Mệnh, Tri Nhân, Thiên Cơ: `claude/peaceful-cannon-g3boju` (chạy 74/74 test), `claude/project-thread-x0ya3g` (23/23 test), `exp/nc2-thien-co`, `m15/gio-hoan-thanh`, `m1/ngon-den` | Đọc trực tiếp | Phiên Kiến Mệnh đang chạy; nhánh có thể đã đổi sau `8396029`. |
| Thế và Cơ, Giáp Cốt Lục, Cốt đạo: `docs/md3-chiem-cot-research`, `claude/amazing-brown-glst8v`, `docs/giap-cot-luc-vision`, `docs/md3-nhat-niem-thanh-tuu`, `design/md3a3-ngo-dao`, `claude/md3a3-ngo-dao` | Đọc trực tiếp | Một số tệp chưa đọc, ghi ở THE-CO.md mục 1. |
| Văn Đạo và thế giới: `claude/modest-cori-9m8j5s`, `research/gr01-thien-menh-chi-lo`, `docs/quality-gates-20261215`, `exp/ns1-de-xuat`, `exp/tl1-tay-linh`, `exp/tl2-huyen-do-dan`, `content/tu-hanh-truyen`, `research/astra01-thien-canh`, `research/astra04-khai-thien` | Đọc trực tiếp | Lab chưa chạy. |
| Sinh mệnh, Thiên Uy, labs: `research/gp01-sinh-menh`, `research/gp02-thien-dia-kha-ngo`, `research/gr02-vertical-slice-quality`, `research/max-thien-uy-*` (3 nhánh), `claude/cool-cerf-0v58lo`, `claude/nghich-thien-ii-khai-dao`, `claude/funny-brown-awah53`, `develop` | Đọc trực tiếp | Lab chưa chạy, số đo là số tài liệu tự báo. |
| 25 nhánh `exp/gr*`, `exp/md*`, `feat/*`, `fix/*`, `chore/*`, `assets/*`, `recovery/*`, `exp/android-home-widget`, `research/village-navigation-quality` | Chỉ được nhắc | Thấy tên, ngày và tệp khác biệt; đọc body PR khi có. Chủ yếu là mã và giao diện, ít tri thức tư tưởng. |
| Bản sao trùng của hội thẩm: `assessment/*`, `gemini/g-01..06`, `integration/hoi-tham-02`, `review/codex-*` | Chỉ được nhắc | Cùng bộ tài liệu HỘI THẨM đã đọc ở `claude/pensive-brown-4mxjs7`. |
| Commit treo `789e1af` (bản đầu của Văn Đạo) | Chỉ được nhắc | Không nằm trên nhánh nào; còn truy được bằng SHA nhưng có thể bị dọn (TT-TT-120). |
| Lịch sử commit đầy đủ | Chưa tiếp cận được | Clone nông, tra lịch sử qua API khi cần. |

## 2. Claude Duet và claude.ai

| Nguồn | Định danh | Mức | Ghi chú |
| --- | --- | --- | --- |
| Project "THIÊN MỆNH — GRAND RESEARCH 01" | `chan_01B4ZBKLrzmSdoxbfeAijNnn` | Đọc trực tiếp danh mục tệp (9 tệp grand-research-01) | Nội dung trùng `research/gr01-thien-menh-chi-lo`, đọc bản trên nhánh. 2 phiên luồng. |
| Project "Thiên Mệnh — Tri Nhân · Kiến Mệnh." | `chan_01LpN8QkqEc6cmfFd8uvBU9M` | Đọc trực tiếp `01-BAN-DO-TU-LIEU.md`; danh mục 13 tệp | Chứa chỉ đạo 17/12 của chủ dự án (không có trên GitHub). `Thien-Menh-Claude-Ho-so-nghien-cuu.md`, `Thien-Menh-Claude-Prompt.md`, `02-KIEM-DINH-VA-HOI-TU.md` chỉ thấy tên. |
| Project "Thien Menh" | `chan_01MwJmP8Wr4T2ViT4TZ6uAWG` | Chỉ được nhắc (danh mục: ảnh, bản vá, ZIP sửa/xóa nhật ký) | Một phiên đang chờ chủ dự án. |
| Project "Thien Menh 1" | `chan_014oD5xyvtK4bKg5YNRxeEGA` | Chỉ được nhắc (danh mục HỘI THẨM 02, 02-3, ZIP bảy ngày) | Bản `.md` trùng nhánh đã đọc. ZIP chưa mở. |
| Project "High-Fidelity 2D Character Production Pipeline" | `chan_01Ya5HgrpcSZ4SWoxQ9o2y2K` | Chỉ được nhắc (không có tệp; 5 phiên luồng) | Kết quả nằm ở `research/gp01-sinh-menh`, đã đọc. |
| Bộ nhớ của các Project | | Chưa tiếp cận được | Bộ nhớ chưa bật cho tài khoản. |
| 20 phiên Claude Code (01/12 → 30/12), ví dụ "Thiên Mệnh: Thế và Cơ", "Văn Đạo creative vision", "Kiến Mệnh: Phát triển con người", "Thiên Mệnh project handover" | id `session_01Kpjj…` | Chỉ được nhắc | Đọc tiêu đề, trạng thái, tóm tắt; sản phẩm của chúng nằm trên các nhánh đã đọc. Không đọc bản ghi hội thoại. |
| Tác vụ Cowork | | Không có | Danh sách trả về rỗng. |
| 18 artifact Thiên Mệnh (Kiến Mệnh, Kiến Mệnh II, Văn Đạo, Khúc suối hạc bỏ, Dòng ngày biết lúc, Khai Đạo, Kính Đầm, Kênh Tây, Thanh Y, Quy Lão Hiện Hình, GP01 Luồng C, Chiều ở Vách Thợ; Docs "Khí — Thần — Thế: Hồ sơ khảo cứu", "Cẩm nang Thiên Mệnh · Ngọn Đèn", "Bàn giao: sửa và xóa ghi chép cũ", "Bản đồ Kênh Tây") | URL claude.ai/artifact/… | Chỉ được nhắc | Đọc danh sách. Doc "Khí — Thần — Thế" đáng đọc cho cụm khí chất, chưa mở. |
| Cuộc trò chuyện claude.ai | | Chưa tiếp cận được | Công cụ tìm phiên và trò chuyện cũ không có trong phiên làm việc này, dù cài đặt "Search and reference chats" đã bật. Phiên mới có thể có công cụ này. |
| Thư viện ChatGPT, gói ZIP "Ngã rẽ", tệp ngoài repo của TL1 (`C:\Users\PC\…`) | | Chưa tiếp cận được | Chỉ được nhắc trong tài liệu (TT-TT-120). |

## 3. Không truy cập

Không mở dữ liệu cá nhân, thư, lịch hay dự án không liên quan Thiên Mệnh.
