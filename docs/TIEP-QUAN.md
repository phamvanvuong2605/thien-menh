# Tiếp quản · trạng thái nhánh assessment/claude-01

Ghi đè tệp này ở cuối mỗi phiên. Không nối thêm lịch sử.

**Trạng thái (27/12/2026):** Dòng ngày chạy được, tách từ main `8b89d65`. Chờ chủ dự án dùng thử. Chưa gộp vào main.

**Bản đồ mã**
- `game/doc-viec.js`: câu → việc (`parseLine`, `parseLines`), việc → câu (`writeLine`). Thêm cách nói mới: thêm một dòng vào `cases` trong `tests/doc-viec.test.js` trước, rồi sửa.
- `game/dong-ngay.js`: `planDay` tính lịch, `nextStep` chọn việc bây giờ, `reliefs` gỡ quá tải, `preview` cho biết cái giá, `applyDay` là các thao tác `day*`.
- `ui/dong-ngay.js`, `ui/dong-ngay.css`: phần hiển thị. Nối vào `ui/app.js` (sự kiện, làm mới mỗi phút, nhắc trước 5 phút), `ui/views.js`, `ui/journey.js`, `ui/world/panels.js`.
- Bản lưu: trường tùy chọn `dongNgay {v,end,late?,pace?,items{id:{day,at,by,from,rank}}}`. **Không bao giờ lưu lịch đã xếp.**

**Bất biến cần giữ:** việc hẹn giờ không bị dời tự động; thứ tự người chơi chỉ đổi khi có hạn sắp trễ; đi qua `apply()` để thưởng và đèn có một luật; không trách, không suy diễn.

**Kiểm tra:** `npm ci && npm test && npm run build && npm run check:build && npm run test:smoke`.
**Gói Windows:** chép `tools/windows/*` và `dist/` vào một thư mục rồi nén. Cổng 4427, tách khỏi bản lưu ở cổng 4173.

**Việc tiếp theo, theo thứ tự**
1. Phản hồi dùng thật của chủ dự án; câu nào hiểu sai thì thêm vào `cases`.
2. Bấm thử `Mo-Thien-Menh.cmd` trên Windows.
3. Hai câu Thợ rèn Đào ở PR 33 (chủ dự án quyết gộp).
4. Đưa làng 26/12 (`review/cho-duyet-2026-12-26`, `pc/dist`) vào nguồn theo từng cảnh.
