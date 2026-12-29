# PRODUCT-APPLICATIONS · Chuyển Hóa Truyền Đạo Vào Sản Phẩm Thiên Mệnh

> Tài liệu này nối trực tiếp các kết quả nghiên cứu `TD-01..TD-10` vào **đúng cấu trúc mã nguồn, tọa độ bản đồ và luồng trải nghiệm thật của Thiên Mệnh** — không viết trên giấy trắng, không phá vỡ `main` (`8b89d65`) hay `tests/world.test.js`.

---

## 1. Năm điểm nối trực tiếp vào mã nguồn hiện hành (Khi được Vương phê duyệt)

### Điểm nối 1 · Gỡ "Bức tường ô nhập trắng" ở Phút 5 (`ui/app.js`, `ui/tu-hanh.js`)
- **Hiện trạng `main`:** Sau khi tạo nhân vật, HUD chỉ có ô `"Hôm nay bạn muốn làm gì?"`.
- **Chuyển hóa Truyền Đạo:** Khi `state.tasks.length === 0`, hiển thị 1 thẻ chọn trạng thái siêu gọn (<15 giây, có nút *"Tự gõ ngay"* để không cản người đã rõ việc):
  - *Đang cạn sức (`0A`)* → Mở ngay bước cắt tải + 1 phiên *Tĩnh dưỡng* / việc nhẹ duy nhất.
  - *Chưa biết bắt đầu từ đâu (`0B`)* → Mở thẻ *Phép thử nhỏ 7 ngày* (gợi ý 3 lát cắt nhỏ an toàn để loại trừ).
  - *Đã có nền vững / Đang gặp bình cảnh (`RPL`)* → Bỏ qua bài vỡ lòng, mở ngay bài *Pre-mortem* 1 nút cổ chai + phiên Bế quan sâu.

### Điểm nối 2 · Nâng cấp `game/cong-phap-content.js` & `game/tu-hanh.js` thành Tàng Kinh Các v2 (Lớp 1–2)
- **Hiện trạng `main`:** 12 công pháp dạng mảng phẳng: 4 cuộn hành vi thiết yếu (`kinh-mong`, `song-hanh`, `lien-hoan`, `vi-bo`) bị khóa sau `RANDOM_CHANCE = .25`, 3 cuộn học tập (`on-co`, `tu-van`, `giang-dao`) sau xác suất `50%`, cùng trần `FIND_GAP = 3` và `IN_PRACTICE_LIMIT = 2` (`game/tu-hanh.js` dòng 61–85); đếm ngày tự bấm, 3 công pháp không có công cụ (`tu-van`, `giang-dao`, `hoi-dau`).
- **Chuyển hóa Truyền Đạo:**
  - Chuyển cấu trúc mỗi công pháp sang *Knowledge Node Schema v1* (`TD-03`): thêm `tier`, `domains`, `prerequisites`, `contrasts_with`, `fallback_when_failed`, `boundary_and_counterevidence`, `reviewed_at`, `status`.
  - Thay bộ chọn xác suất ngẫu nhiên 25%/50% bằng **Bộ truy xuất theo tín hiệu hoàn cảnh** (vẫn giữ nút mở tự do *Pull* trong Tàng Kinh Các để người chơi chủ động tra cứu).
  - Bổ sung **công cụ thực hành thật** cho 3 công pháp đang trống:
    - `tu-van` (*Tự Vấn Kiếm*): Đóng gợi ý → tự viết 3 ý lõi → đối chiếu bản gốc 2 cột.
    - `giang-dao` (*Giảng Đạo Thuật*): Viết *Thẻ Dẫn Đạo 150 chữ* → hệ thống gợi 2 câu hỏi kiểm tra lỗ hổng.
    - `hoi-dau` (*Hồi Đầu Pháp*): 1 chạm gác việc tồn cũ + chọn đúng 1 bước 2 phút cho hôm nay (nối `Nhân Tâm`).
  - Bảo toàn 100% tương thích bản lưu v2 (`validTuHanh` trong `game/tu-hanh.js` chỉ thêm trường tùy chọn).

### Điểm nối 3 · Đưa Tri Nhân Đồ 3 Tầng về Hiên Nhà Lữ Khách (`home`: `prop 15.2, 7.4` · `place 14.9, 9.1`)
- **Kế thừa trực tiếp:** `NC2 Thiên Cơ Tinh Bàn` (PR #44) + `Tri Nhân TN2` (PR #48) + `TD-05`.
- **Chuyển hóa:** Một bảng duy nhất trong `home` gồm 3 thẻ minh bạch:
  1. **Dữ kiện đã ghi (Cấp 1, `>=5` sự kiện trong `>=14` ngày `[Tham số tạm]`):** 7 quẻ nhịp thực từ M1.5 & lịch sử hoàn thành (không bao giờ đọc `diary`).
  2. **Giả thuyết Thiên Cơ (Cấp 2):** Tối đa 1–2 giả thuyết tại một thời điểm, trỏ rõ dữ kiện gốc, kèm 3 nút bắt buộc: **`Thử 7 ngày`** · **`Điều chỉnh`** · **`Bác bỏ`**.
  3. **Vùng chưa biết (Cấp 3) & Nguồn lực (`TD-07`):** Bảng kiểm 4 câu nguồn lực giúp hệ thống biết rõ ràng buộc thời gian/công việc/gia đình.

### Điểm nối 4 · Làm sâu 5 NPC hiện có trên bản đồ `ui/world/layout.js` (Không phá va chạm)
- Giữ nguyên toàn bộ tọa độ `props` và điểm tương tác `places` đã qua kiểm thử `tests/world.test.js`:
  - `elder` (`place 11.5, 8.7`; `prop hall 10.7, 6.6`) & `board` (`prop 8.3, 9.3`; `place 9.4, 9.7`) → **Trưởng làng An**: *Khế Ước Tuần* + *Ấn Dưỡng Thương*.
  - `shrine` (`prop 17.3, 16.0`; `place/NPC 16.1, 16.2`) → **Người giữ đèn**: *Đèn Tĩnh Thất* 3 nhịp sống + *Ngắm đèn / Hồi Đầu*.
  - `forge` (`prop 17.3, 11.8`; `place/NPC 15.7, 11.8`) → **Thợ rèn Đào**: *Thể Đạo* + *Xưởng Chùy Luyện* (1 tiểu kỹ năng yếu nhất + nhật ký lỗi 14 ngày).
  - `market` (`prop 7.3, 14.5`; `place/NPC 8.65, 14.5`) → **Thương nhân Lâm**: *Kiểm chứng Người dùng thật* + *Quản trị nguồn lực / biên an toàn* (tạo cặp đối lập tự nhiên với Đào!).
  - `hermit` (`place 13.25, 15.4`, cạnh `prop spirit-tree 14.6, 13.8`, sau Thanh Trúc Lâm) → **Tạ Vân**: *Bản đồ tiên quyết* + *Kỳ Đổi Cốt* phá bình cảnh (tạo cặp đối lập tự nhiên với An!).
- Bảng kiến trúc đầy đủ 9 công trình/NPC (gồm cả *Thính Vũ Đình*, *Hồ Cốt Đài*, *Biện Đạo Các*) xem tại **[TD-06 §3](TD-06-danh-su-npc-truyen-thua.md#3-bảng-kiến-trúc-công-trình-và-npc-sản-phẩm-bàn-giao-3)**.

### Điểm nối 5 · Nối `game/realms.js` với Gương Soi Danh Dự 4 Cổng (Giai đoạn 2)
- Chỉ thực hiện sau khi GĐ 1 hoàn tất (có đủ kho tri thức & công cụ luyện).
- Giữ nguyên đường chuyển đổi an toàn cho bản lưu cũ 0.3.8–0.4.1 đã đạt Luyện Khí theo công thức EXP cũ (`Luyện Tâm` *Lớp 1 lịch sử* vs *Lớp 2 hiện hành*).

---

## 2. Kiểm tra qua Bốn Câu Hỏi Suy Xét (`GAME_VISION.md` §8) & La bàn Sản phẩm

| Tiêu chí | Đánh giá trung thực đối với đề xuất Truyền Đạo |
| :--- | :--- |
| **1. Trưởng thành** | **Rất mạnh** — chuyển trọng tâm từ "đếm việc vặt" sang *lĩnh hội tri thức, sửa lỗi thực hành và chứng thực đầu ra ngoài đời*. |
| **2. Khám phá** | **Khá mạnh** — khám phá không chỉ là mở thêm bản đồ rừng, mà là mở *vùng tri thức chưa từng biết* (*Unknown Unknowns*) và các cuộc đối thoại đối lập giữa Danh sư. |
| **3. Đồng hành** | **Mạnh** — 5 NPC làng và Thiên Cơ không còn là biển báo tĩnh, mà trở thành những con người có tay nghề, giới hạn và góc nhìn riêng đồng hành cùng đúng nút thắt đời thực. |
| **4. Chiêm nghiệm** | **Mạnh** — giữ trọn *Ngắm đèn*, *Hồi Âm*, *Thính Vũ Đình* không phần thưởng, cộng thêm *Cốt Kinh mặt Nghiệm* giúp người chơi tự hiểu vì sao cách làm của mình chạy hay gãy. |
| **La bàn: Hữu ích ngoài đời** | **Tăng đột biến so với `main`** — nhưng chỉ được xác nhận khi vượt bài test đối chứng 4 nhánh ở `TD-09`. |
| **Cảnh báo La bàn: Thú vị** | **Cần đặc biệt canh chừng!** Nguy cơ lớn nhất là biến game thành bài tập nặng nề (*TD-10 Nguy cơ #6*). Phải kiểm thử trực tiếp cảm giác chơi ở Tầng 4 (bảo đảm Văn Đạo ngắn gọn, không giảng đạo, tiết lộ lũy tiến). |

---

## 3. Phân Loại Đề Xuất Tích Hợp Sau Đợt 2 (Chỉ Dẫn Cho Bản Ứng Viên Do Claude Điều Phối & Codex Kiểm Định)

> **Nguyên tắc:** Không tự công nhận đạt hiệu quả phát triển con người khi mới đạt kiểm thử kỹ thuật Tầng 2. Chỉ những chức năng đã kiểm định sạch bất biến dữ liệu mới được đưa vào danh sách đề xuất cho **Bản Ứng Viên Tầng 3–4**.

| Hạng mục từ Đợt 2 | Đủ điều kiện đề xuất vào Bản Ứng Viên? | Phụ thuộc dữ liệu & Kiến trúc | Tiêu chuẩn nghiệm thu bắt buộc trước khi lên `main` |
| :--- | :--- | :--- | :--- |
| **1. Cửa 4 lối Ngày Đầu (`TD-15`) + Kiểm toán nguồn lực 4 câu & Đồng bộ `0A` (`TDD-17`)** | **Đủ điều kiện đề xuất (Lát cắt 1)** | Nối sau `Khai Nguyên 01` (PR #71) + `Luyện Tâm Lát cắt 1` (*Ấn Dưỡng Thương*); lưu cờ tự khai vào hồ sơ cục bộ (KHÔNG đọc `diary`, KHÔNG chẩn đoán y khoa). | Codex duyệt `TD-INV-01/04/06` & hồi quy `TD-R02-02` (Tầng 3); 10 người thật vượt 5 phút đầu không nghẽn & không rò áp lực khi `0A` (Tầng 4). |
| **2. Tàng Kinh Các v1 (18 nút lõi chuẩn 6 chiều, gỡ khóa random `25%/50%`) (`TD-12`)** | **Đủ điều kiện đề xuất (Lát cắt 1)** | Chuyển dần `game/cong-phap-content.js` sang Schema v2; mở rộng tương thích ngược `validTuHanh()` trong `game/tu-hanh.js`. | Codex kiểm định `TD-INV-05` + kiểm tương thích bản lưu cũ `0.3.8–0.4.1`; người thật đánh giá đọc hiểu & làm được trong `<15 phút`. |
| **3. Năm Công cụ Truyền thụ Tương tác (`Tự Vấn`, `Giảng Đạo`, `Chùy Luyện`, `Phân Tích Lỗi`, `Phản Biện Giả Định`) (`TD-14`)** | **Đủ điều kiện đề xuất (Lát cắt 1–2)** | Gắn vào đúng 5 điểm chạm NPC hiện có (`hall`, `forge`, `market`, `hermit`, `shrine` — giữ nguyên tọa độ `ui/world/layout.js` của Max); lưu tùy chọn vào bản lưu cục bộ. | Không cản việc chính (có nút bỏ qua 1 chạm); luôn ghi rõ giới hạn bộ máy tất định; thử nghiệm Tầng 4 xác nhận không biến game thành LMS. |
| **4. Ba Con Đường Chuyên Môn \$0 / Zero-AI (`TD-13`)** | **Đủ điều kiện đề xuất (Lát cắt 2)** | Dữ liệu tĩnh thuần túy (0 API, 0 bản quyền vi phạm); mở từ Tàng Kinh Các khi người dùng chọn Cửa 3 hoặc tìm lộ trình ngành. | Kiểm link nguồn mở sống 100%; thử thực tế với tối thiểu 2 người thật trên mỗi con đường (gồm người không dùng AI trả phí). |
| **5. Hợp đồng `T0` bất biến có phiên bản + Tách 4 trạng thái thẩm định (`TDD-15`, `TDD-16`)** | **Đủ điều kiện vào tầng kỹ thuật Luyện Khí (chưa mở rộng chuẩn ngay)** | Cần `IndexedDB` bền vững của `Khai Nguyên 01` + *Giáp Cốt Lục* đa phiên để giữ `contractHistory[]` và `preservedAchievements[]`. | Codex kiểm định đầy đủ hồi quy `TD-R02-01..03` + kiểm đa tab/tải lại; chỉ mở cổng Luyện Khí chính thức khi đạt *System Readiness Gate* (`TD-17`). |
| **6. Bộ định tuyến ngoài kịch bản + AI suy luận động / Chế độ B & Tầng Trúc Cơ+** | **CHƯA đủ điều kiện đưa vào sản phẩm chính** | Bộ định tuyến từ khóa cục bộ hữu ích để khoanh vùng & thừa nhận chưa biết, nhưng **không thay thế suy luận ngữ nghĩa thật**; Trúc Cơ cần lưu trữ đa năm & bằng chứng Tầng 5a của Luyện Khí. | Giữ ở nhánh nghiên cứu/nguyên mẫu cho tới khi hoàn thành Lát cắt 1–2 và chốt mô hình hạ tầng/chuyên gia. |

