# START HERE — Thiên Mệnh
**Hồ sơ bàn giao 27/12/2026 · nhánh `handover/thien-menh-2026-12-27`**

Mục đích: một AI mới (Claude, Codex, Gemini, ChatGPT hoặc AI khác) có thể tiếp nhận dự án dựa trên nguồn, tệp và trạng thái có chứng cứ, không cần kể lại lịch sử. Đây là **hồ sơ bàn giao chỉ đọc**, không phải ủy quyền sáng tác, sửa, merge, mua tài nguyên hay dừng công trình riêng. Mã chính thức ở `main` (mốc khóa [8b89d6596cdd94d33f518175a865b2411b92a057](https://github.com/phamvanvuong2605/thien-menh/commit/8b89d6596cdd94d33f518175a865b2411b92a057)); hồ sơ này tạo từ SHA ấy và chỉ bổ sung tài liệu.

## 1. Đọc theo lộ trình
| Thứ tự | Tệp | Việc cần hiểu |
|---|---|---|
| 1 | [PROJECT_VISION.md](PROJECT_VISION.md) · [GAME_VISION.md](GAME_VISION.md) · [Chuẩn Nghệ Nhân](https://github.com/phamvanvuong2605/thien-menh/blob/62fe3526a8c2cfe808f254e1a33ea90e87eaca16/CREATIVE_STANDARD.md) | La bàn và giới hạn quyền sáng tạo; không tự chuyển canon. |
| 2 | [CURRENT_STATE.md](CURRENT_STATE.md) · [GIT_INVENTORY.md](GIT_INVENTORY.md) | Mốc main, các phiên bản, PR và nhánh. |
| 3 | [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md) · [VERIFICATION.md](VERIFICATION.md) | Cấu trúc, dữ liệu, cách khởi chạy main và kiểm đúng môi trường. |
| 4 | [RESEARCH_INDEX.md](RESEARCH_INDEX.md) · [ASSET_INDEX.md](ASSET_INDEX.md) | Chọn đúng công trình, quyết định nghiệm thu và nguồn tài sản. |
| 5 | [UNFINISHED_WORK.md](UNFINISHED_WORK.md) · [LESSONS_LEARNED.md](LESSONS_LEARNED.md) | Công việc chưa giải quyết và các sai lầm cần tránh. |

Ngoài bộ tài liệu mới, dùng [AGENTS.md](AGENTS.md), [PROJECT_RULES.md](PROJECT_RULES.md), [ART_DIRECTION.md](ART_DIRECTION.md), [PROJECT_STATE.md](PROJECT_STATE.md), [README.md](README.md), [SYSTEMS.md](SYSTEMS.md), [CHANGELOG.md](CHANGELOG.md) trong chính repo. Bàn giao Cốt đạo cũ [THIEN_MENH_HANDOVER.md ngày 03/12](https://github.com/phamvanvuong2605/thien-menh/blob/docs/thien-menh-research-handover/design/research/THIEN_MENH_HANDOVER.md) giúp truy tìm di sản trước mốc này.

## 2. Bắt đầu với main, không phải một ZIP thử nghiệm
Nếu có quyền GitHub riêng do Vương cấp (không yêu cầu người dùng tiết lộ password/token trong chat):
```bash
git clone https://github.com/phamvanvuong2605/thien-menh.git thien-menh-readonly
cd thien-menh-readonly
git fetch origin main
git checkout --detach 8b89d6596cdd94d33f518175a865b2411b92a057
git rev-parse HEAD
node --version
npm run dev
```
Node >=22 theo README; dùng Node 24 nếu có. Mở URL cục bộ được in ra (thường http://127.0.0.1:4173). **Hồ sơ trình duyệt mới, không dùng bản lưu thật, tách origin**, không deploy. Xem VERIFICATION để chạy build/test/smoke và bản offline dist khi git clone không có credential. Đừng chạy một tập lệnh bên ngoài phạm vi kiểm định.

Mục tiêu tiếp nhận tối thiểu: chọn/tạo người chơi giả, thao tác Sổ Ngọn Đèn/M1.5 Ghi giờ đúng phạm vi, vào làng hoặc bãi thử, kiểm tra màn hình hoạt động; không cần tự tạo tài sản mới. Ghi Node/browser/OS, SHA, đường dẫn bản thực sự chạy, các lỗi và giới hạn. Khi dùng ZIP candidate, giải nén mới, xác nhận SHA/manifest và đọc README của nó, không mặc định tương thích bản lưu hoặc là main.

## 3. Nếu AI không đọc được ChatGPT Library
GitHub riêng tư và Library là **hai quyền khác nhau**. Tài sản nằm ở repo có thể lấy từ đúng nhánh/SHA với quyền được cấp. Mục chỉ có trong Library: dùng ASSET_INDEX/CSV để nhận biết tên chính xác, phiên bản, dung lượng, mã SHA nếu có và vị trí. Link Library chỉ mở cho chủ file/có quyền, không đảm bảo Claude/Gemini/Codex ngoài kết nối truy cập.
- Vương có thể tải đúng tệp ở Library của mình, rồi upload tệp vào phiên AI đích hoặc chuyển qua kho riêng được mình cấp quyền. AI đích xác minh kích thước, SHA/CRC và nội dung, đọc manifest. Không gửi mật khẩu, token, 2FA hoặc bản lưu cá nhân. Nếu cần source repo khi không clone: Vương cấp quyền repo hoặc tải ZIP archive theo SHA/nhánh từ GitHub bằng quyền hợp lệ.
- Không dùng URL download ký tạm thời như đường dẫn vĩnh viễn, không mặc định có cloud cũ. Không lấy lại nhạc/hình bên ngoài thay cho bản gốc. Với asset thiếu hash, tính khi nhận và đánh dấu xác minh mới; không bịa hash.
- Không có quyền hoặc thiếu file: báo tên và lý do, xin đúng file/quyền tối thiểu, không dựng lại một công trình rồi gọi đó là bản gốc. Source lớn và archive vẫn được bảo lưu; hồ sơ không chép mọi binary vào Git.

## 4. Quy tắc quyết định nghiệm thu
Sáu trạng thái trong CURRENT_STATE phải giữ nguyên ngữ nghĩa. Một file chạy được, Git merge, kiểm thử pass, nhận xét AI, đánh giá người thật và Vương nghiệm thu là các bằng chứng khác nhau. Nghiệm thu định hướng **không** phải nghiệm thu cả nhân vật; bản giữ lại sau phản hồi không tự là bản được chọn. Nếu có quyết định mới, ghi ngày, phạm vi, nguồn và SHA; không tự nâng cấp trạng thái.

## 5. Bàn giao lại sau tiếp nhận
- Báo rõ từng điều đã đọc, phiên bản xác định, đã khởi chạy hay chỉ đọc, cách lấy ít nhất một asset repo và một archive ngoài repo. Mô tả phần còn thiếu hoặc không có quyền. 
- Khi chủ dự án giao việc mới: dùng nhánh riêng từ mốc được chỉ định, giữ code/tài sản gốc, không chạm main; xác lập đầu ra có thể kiểm định trước. Nếu đang có Claude/Codex/AI làm riêng, không dừng hoặc giao trùng.
- Trước bất kỳ triển khai, đọc PROJECT_RULES/AGENTS, Chuẩn Nghệ Nhân và hồ sơ công trình. Đừng vận hành công cụ chỉ để tạo thành tích. Đích là Thiên Mệnh hữu ích, thú vị, có chiều sâu và đáng chiêm nghiệm.

## 6. Minh chứng tiếp nhận độc lập
Đọc [INDEPENDENT_ONBOARDING.md](INDEPENDENT_ONBOARDING.md) để biết kết quả thử bằng AI ngữ cảnh mới và nút thắt thực tế. AI mới đã dùng hồ sơ thay vì lịch sử hội thoại. Việc AI có quyền đọc Library ở phiên thử không chứng minh Claude/Gemini độc lập có quyền; luôn dùng phương thức chuyển file của chủ dự án ở mục 3.
