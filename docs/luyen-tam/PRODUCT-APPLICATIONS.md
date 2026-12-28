# CHUYỂN HÓA NGHIÊN CỨU THÀNH SẢN PHẨM (PRODUCT-APPLICATIONS — BẢN SAU PHẢN BIỆN)

Mọi cơ chế dưới đây đã được **hiệu chỉnh sau Phản biện Độc lập đa vai trò** (loại bỏ đo giờ/ngủ liên tục gây phình tải, loại bỏ giọng hành chính/dạy đời, sửa mâu thuẫn toán học `ridge`, sửa lỗ hổng agency Ngày 1–7 và vòng lặp NPC 240s).
Mỗi cơ chế trình bày đủ **13 trường bắt buộc** (theo Mục VII — Luyện Tâm Giai đoạn II).

---

## PHẦN A — BỐN CƠ CHẾ CLAUDE CÓ THỂ TRIỂN KHAI NGAY / THEO LỘ TRÌNH GẦN

### PA-01 · Rải Việc Lớn Theo Số Buổi + Thẻ Trở Ngại 1 Chạm (Lấp khoảng trống lớn nhất của PR #71)
- **Vấn đề cần giải quyết:** PR #71 (`docs/DOI-CHUNG-SAN-PHAM.md`) chỉ ra *"rải việc lớn nhiều ngày"* là khoảng trống lớn nhất; nhưng nếu bắt Phàm Nhân mệt mỏi ước lượng phút (`estimatedMinutes`), kéo cả tuần và tự viết 160 ký tự tiền nghiệm sẽ gây tê liệt ngay từ bước nhập.
- **Căn cứ nghiên cứu:** LT-01 (Gollwitzer & Sheeran 2006 / Wang et al. 2021 $g = 0.336$; Oettingen MCII), LT-02 (Pencavel 2015), kế thừa `md3-chiem-cot` (*Tiền Nghiệm*).
- **Tình huống sử dụng:** Người chơi nhập một mục tiêu lớn nhiều ngày (ví dụ: *"Làm đồ án tốt nghiệp"*, *"Ôn 12 bài IELTS"*).
- **Cơ chế vận hành:** Không ép nhập số phút tổng -> cho chọn nhanh **số buổi dự kiến (`3 / 5 / 10 buổi`)**, hệ thống chỉ rải trước **1–2 buổi kế tiếp** vào khung trống (tôn trọng lịch cố định), kèm **thẻ trở ngại 1 chạm tùy chọn** (*"Mệt tối" / "Bị cắt ngang" / "Ngại mở đầu"* hoặc tự gõ 1 dòng ngắn).
- **Dữ liệu tối thiểu cần thiết:** `goalId`, `targetSessions`, `nextChunks[<=2]` (`plannedDay`, `status`), `frictionChip` (tùy chọn).
- **Hành động của người chơi:** Nhập việc 1 câu, chọn `3/5/10 buổi` (1 chạm), chọn 1 thẻ trở ngại nếu muốn (tổng `<= 20 giây`, không có ô trống gây tội lỗi).
- **Hành động của Thiên Mệnh:** Tự động gợi ý buổi tiếp theo khi xong 1 buổi; nếu trượt 1 buổi thì hỏi **1 chạm** để dời/thu nhỏ (`release` TN2), không bao giờ tự dồn cục sang ngày mai.
- **Tác động mong đợi:** Loại bỏ tê liệt ước lượng ở người mới, giảm vỡ cam kết do quá tải có ý thức (+163p/ngày trong TN2).
- **Phương pháp kiểm chứng:** Phép thử ABAB thực địa 14–28 ngày (`EXPERIMENTS.md`): đo thời gian tạo việc (`<= 25 giây`) và tỷ lệ hoàn thành buổi kế tiếp.
- **Điều kiện thất bại:** Người chơi bỏ qua nút chia buổi vì vẫn muốn ghi việc đơn, hoặc tỷ lệ trượt buổi kế tiếp `> 50%`.
- **Cách phục hồi khi hệ thống sai:** 1 nút *"Gộp thành việc đơn"* hoặc *"Hạ xuống 1 buổi nhẹ"* tức thì; không mất tiến độ cũ.
- **Chi phí triển khai:** Trung bình (2–3 ngày logic + UI gọn).
- **Khả năng kế thừa mã nguồn hiện có:** Rất cao — nối trực tiếp vào `game/dong-ngay.js`, `game/doc-viec.js` (PR #71) và `Bắt đầu một phần`.

---

### PA-02 · Bộ Lọc Thiên Luật Nhẹ Nhàng (Chỉ Cho "Bỏ Hẳn" · Không Trần Biến Cố · Không Giọng Dạy Đời)
- **Vấn đề cần giải quyết:** Người chơi dễ bỏ hẳn cam kết dài hạn ngay lúc mệt buổi tối (bào mòn tự danh theo Bénabou & Tirole, 2004); nhưng cấm cứng, khóa luôn cả việc đổi lịch hợp lý, hay đặt hạn ngạch biến cố sẽ gây phản kháng (Rains 2013) và thúc người dùng nói dối.
- **Căn cứ nghiên cứu:** LT-03 (Bénabou & Tirole 2004; Rains 2013; Carpenter 2013 BYAF; Tangney et al. 2007), mô phỏng v2 không rò rỉ oracle `sim-lt03-thien-luat.mjs` (giữ chân 60.2%, quét độ nhạy 49.4%–71.0%, uy tín người trụ 0.813 vs 0.473 của dễ dãi).
- **Tình huống sử dụng:** Chỉ bật tự nguyện (`opt-in`) cho **1–2 Cam kết Quan trọng nhất** (không bật cho việc vặt hằng ngày).
- **Cơ chế vận hành:** Khi người chơi bấm vào cam kết đang chạy, tách rạch ròi 3 cửa:
  1. **"Đổi cách / Dời lịch"** -> cho sửa **NGAY (0 giờ khóa)** qua `Release`.
  2. **"Hoàn cảnh đột xuất"** (ốm, gia đình, đổi ca) -> tạm nghỉ **NGAY, KHÔNG giới hạn số lần / không kiểm tra hành chính**.
  3. **"Bỏ hẳn cam kết này"** -> mở **Khoảng Lắng (qua đêm hoặc 6h mặc định; tùy chọn 6h–18h)** với 1 câu tĩnh lặng giữ thể diện: *"Hôm [X], bạn chọn việc này vì: [lý do bạn ghi]. Giữ nhịp hay đổi cách — quyền quyết vẫn là của bạn sau [6h / sáng mai]."*
- **Dữ liệu tối thiểu cần thiết:** `commitmentGuard: { reason, coolingHours: 6|12|18, abandonRequestedAt, pauseCount30d }`.
- **Hành động của người chơi:** Ghi 1 dòng lý do khi bật; dời lịch hay nghỉ đột xuất chỉ 1 chạm; bỏ hẳn thì chờ qua đêm/6h rồi xác nhận nếu vẫn muốn bỏ.
- **Hành động của Thiên Mệnh:** Nhắc lại đúng lời của người chơi không phán xét; nếu tạm nghỉ liên tục trong tháng thì chỉ hỏi nhẹ 1 câu gợi ý thu gọn vừa sức.
- **Tác động mong đợi:** Chặn quyết định bỏ cuộc bốc đồng buổi tối mà không gây cảm giác *dạy đời* hay hành chính.
- **Phương pháp kiểm chứng:** Phép thử ABAB (6h vs 18h qua đêm) + kiểm thử người đọc lạnh tiếng Việt (`EXPERIMENTS.md`): đo tỷ lệ *tự đổi ý giữ lại cam kết* và điểm khó chịu (`<= 2/5`).
- **Điều kiện thất bại:** `>= 25%` người dùng thấy khó chịu hoặc né tránh tính năng bằng cách bỏ qua nút bật Thiên Luật.
- **Cách phục hồi khi hệ thống sai:** Cho phép chỉnh thời lượng Khoảng Lắng (tắt / 6h / qua đêm / 18h) bất kỳ lúc nào ở lần đặt cam kết mới, và luôn giữ quyền giải phóng ngay ở lần xác nhận khẩn cấp.
- **Chi phí triển khai:** Thấp (1–2 ngày logic thuần + 1 hộp thoại tối giản).
- **Khả năng kế thừa mã nguồn hiện có:** Rất cao — mở rộng sạch trên `game/storage.js` (tương thích ngược bản lưu v2) và `release` của TN2.

---

### PA-03 · Chế Độ Lặng 14 Ngày (1 Thành Quả Ngày 15) & Gương Quay Lại Q5
- **Vấn đề cần giải quyết:** Gamification tạo nghiện nhắc nhở (`P6_AIDependent`) và sụp đổ khi đứt chuỗi (Silverman & Barasch 2023). Phiên bản nháp đầu của Chế độ Lặng còn vướng nghịch lý "không cần log hằng ngày nhưng lại đo `>= 75%` log hằng ngày".
- **Căn cứ nghiên cứu:** LT-12 (van de Pol et al. 2010 *Fading*; Koivisto & Hamari 2019; Etkin 2016), LT-05 v2, kế thừa **Q5 Lối Quay Lại Sau Quãng Lắng** của `exp/nc2-thien-co`.
- **Tình huống sử dụng:** (a) Sau mỗi khoảng nghỉ >= 2 ngày; (b) 14 ngày cuối trước đột phá Luyện Khí.
- **Cơ chế vận hành:**
  - *Gương Quay Lại Q5:* Khi quay lại sau >= 2 ngày vắng, không hiện "Đứt chuỗi 0 ngày!", mà phản chiếu tốc độ quay lại và cách khởi động lại từng hiệu quả của chính người chơi.
  - *Chế độ Lặng 14 ngày (đã xóa nghịch lý đo):* Ngày 1 người chơi ghi **1 thành quả cụ thể** sẽ hoàn thành trong 14 ngày tới; suốt 14 ngày app tắt 100% nhắc nhở/gợi ý/điểm (vẫn mở bình thường, không khóa app, **0 yêu cầu log hằng ngày**); **Ngày 15 mở ra 1 lần duy nhất** xác nhận thành quả đã hoàn thành.
- **Dữ liệu tối thiểu cần thiết:** `quietTrial: { active, startDate, endDate, targetDeliverable, completedOnDay15 }`, lịch sử ngày có sẵn (`grants` + `rest`).
- **Hành động của người chơi:** Ghi 1 dòng thành quả ngày 1, sống và tự vận hành 14 ngày không cần báo cáo, xác nhận 1 lần ở ngày 15.
- **Hành động của Thiên Mệnh:** Im lặng có chủ đích suốt 14 ngày (tùy chọn giữ duy nhất 1 lời mời tối Chủ nhật không ép buộc kiểu `nc2-thien-co`).
- **Tác động mong đợi:** Chứng minh năng lực tự vận hành thật mà tải báo cáo gần bằng 0; giảm tỷ lệ bỏ app sau khi lỡ nhịp 2–3 ngày.
- **Phương pháp kiểm chứng:** Thử nghiệm thực địa 30 ngày: so sánh tỷ lệ hoàn thành thành quả ngày 15 khi tắt nhắc nhở và tỷ lệ quay lại sau khoảng lặng.
- **Điều kiện thất bại:** Người chơi quên mở lại app ở ngày 15 (rơi retention do im lặng hoàn toàn).
- **Cách phục hồi khi hệ thống sai:** Tùy chọn bật duy nhất 1 thông báo hẹn nhẹ vào sáng Ngày 15 (do chính người chơi tự bật ngày 1).
- **Chi phí triển khai:** Thấp (1–2 ngày; tái dùng trực tiếp Q5 từ `nc2-thien-co`).
- **Khả năng kế thừa mã nguồn hiện có:** Rất cao — 0 đụng chạm vòng lặp lõi ngày của `Khai Nguyên 01`.

---

### PA-04 · Cổng Thực Chứng Luyện Khí v2 (Thẻ Trước → Nay · Trường Mạch 180 Ngày · Không Đua Sĩ Diện)
- **Vấn đề cần giải quyết:** Thay thế G-07 v1 (lọt lưới 61.8–96.8% kẻ gian lận/lệch trục và loại oan 100% người bận/chăm gia đình) đồng thời tránh *hình thức* của các ô thi tự chấm 8 phút và bỏ hoàn toàn việc bắt nhập giờ làm/ngủ hằng ngày.
- **Căn cứ nghiên cứu:** LT-05 v2, LT-02 (Pencavel 2015; Dell'Acqua 2023/2025), LT-12 (Barnett & Ceci 2002), kiểm định đối kháng v2 `sim-lt05-luyen-khi.mjs` (cứu `P2` 73.2%, `P3` 81.2%, `P9` 57.0% ở Trường Mạch 180 ngày mà không làm tăng gian lận `P10`).
- **Tình huống sử dụng:** Người chơi đã qua Luyện Thể và khởi động chặng **90 ngày tiêu chuẩn** hoặc **180 ngày Trường Mạch** (cho lĩnh vực chín chậm như thi cử, nghiên cứu, ngoại ngữ từ số 0).
- **Cơ chế vận hành:** Hoàn thành 3 trụ: (1) Gắn **2 thành quả thật ngoài đời** (hoặc 1 lớn + 1 giữa kỳ ở Trường Mạch) kèm **1 Thẻ Đối Chiếu Trước → Nay** 3 dòng khắc vào *Giáp Cốt Lục* (*Trước kia thế nào -> Nay thành quả gì -> 1 phần lõi tự làm chủ không lệ thuộc AI*); (2) Ổn định thích ứng 12 tuần (tách biến cố thật, quay lại <= 5 ngày); (3) Qua **Chế độ Lặng 14 ngày** (giao nộp 1 thành quả ngày 15) + 1 lần tự rà soát chống kiệt sức/lệch trục. **Tuyệt đối không có bảng xếp hạng hay phần thưởng khoe sĩ diện.**
- **Dữ liệu tối thiểu cần thiết:** `realmTrial: { horizonDays: 90|180, cards[<=2], quietTrial, selfBalanceCheck }`.
- **Hành động của người chơi:** Làm việc thật ngoài đời; tổng thời gian khắc thẻ & xác nhận suốt cả 90–180 ngày chỉ **~10 phút** (tải tuần `< 1 phút/tuần` cộng check-in ngày `<= 30 giây` => chắc chắn `<= 4 phút/tuần`).
- **Hành động của Thiên Mệnh:** Xác nhận đủ 3 trụ -> mở Nghi thức Đột phá tĩnh tâm (kế thừa Khai Đạo) -> khắc vĩnh viễn Thẻ Trước → Nay vào *Giáp Cốt Lục* (không suy giảm theo thời gian).
- **Tác động mong đợi:** Tạo chuẩn Luyện Khí thực chất, công bằng giữa mọi hoàn cảnh sống và giữ nguyên phẩm chất riêng tư không sĩ diện.
- **Phương pháp kiểm chứng:** Theo dõi thực địa 90 ngày (xem `EXPERIMENTS.md` Pha B) + đối chiếu trực tiếp chất lượng thành quả Trước → Nay trong *Giáp Cốt Lục* của chính người chơi (không dùng đánh giá xã hội gây áp lực sĩ diện).
- **Điều kiện thất bại:** Người dùng cảm thấy 90 ngày quá xa và mất động lực ở ngày 45, hoặc lạm dụng tự khai (`~9%` rủi ro tồn dư ở `P10`/`P5`).
- **Cách phục hồi khi hệ thống sai:** Cho phép chuyển mượt từ 90 ngày sang Trường Mạch 180 ngày không mất tiến độ; nếu tự thấy đang lệch trục/kiệt sức, cho nút *"Gia hạn thêm 30 ngày giữ nền"* thay vì báo trượt.
- **Chi phí triển khai:** Trung bình (3 ngày logic + giao diện Thẻ Giáp Cốt Lục tối giản).
- **Khả năng kế thừa mã nguồn hiện có:** Cao — nối trực tiếp từ `Khai Nguyên 01`, `storage.js` và *Giáp Cốt Lục*.

---

## PHẦN B — HAI CƠ CHẾ BÀN GIAO TRỰC TIẾP CHO MAX & ASTRA (`THIÊN UY 02 · SƠN HÀ CẢM ỨNG`)

> **Phân loại khoa học:** Cả PA-05 và PA-06 đều là **`[Đề xuất sáng tạo]` / `[Giả thuyết cần thử nghiệm]`**, đã sửa 3 điểm yếu Game Design từ phản biện độc lập (*tách thước đo địa hình khỏi `ageDays`, mở chuẩn bị sớm từ Ngày 3–7 Phàm Nhân, bỏ vòng lặp NPC 240 giây*).

### PA-05 · Thước Đo Vách Đá Bất Biến (Tách Khỏi Tốc Độ Lớn `ageDays` của Kiếp Thú)
- **Vấn đề cần giải quyết:** PR #69 Khuyết Mạch R2 chưa đạt *Thiên uy / Động lực / Chiều sâu*; nếu gắn sức gió thước đo vào `ageDays` của Kiếp Thú (như nháp đầu) sẽ gây mâu thuẫn toán học (người đi chậm quay lại ngày 60 bị đẩy lùi xa hơn ngày 1!).
- **Căn cứ nghiên cứu:** LT-11 (Khai Đạo *Unscaled-World Yardstick*; Wilson & Ross 2001 chống méo ký ức tiến bộ; Seery 2011 Challenge vs Threat) + LT-08 (Uy áp tĩnh tại).
- **Tình huống sử dụng:** Khi người chơi tự do bước ra **lối mòn vách đá rìa làng** nhìn về phía Khuyết Mạch ở các cảnh giới khác nhau (Phàm Nhân -> Luyện Thể -> Luyện Khí).
- **Cơ chế vận hành:** Đặt **3 mốc địa hình có sức cản gió/dốc CỐ ĐỊNH không đổi theo `ageDays`** ở rìa ngoài lối đi làng (không cản lối sinh hoạt 22×22 trong `layout.js`). Phàm Nhân chỉ đứng vững ở mốc 1; khi thực sự tiến sang Luyện Thể / Luyện Khí, quay lại đúng vách đá đó **bước sâu hơn tới mốc 2 / mốc 3**, mở ra góc nhìn tĩnh lặng/dấu tích Sơn Hà mới — trong khi **Kiếp Thú ở chân trời vẫn lớn độc lập 100% theo đồng hồ thế giới**.
- **Dữ liệu tối thiểu cần thiết:** `playerRealm` (đã có), 3 tọa độ mốc cố định trên rìa `ridge`, 0 khóa lưu Kiếp Thú mới.
- **Hành động của người chơi:** Chủ động đi ra rìa vách bất cứ lúc nào (tùy chọn hoàn toàn, không nhiệm vụ ép).
- **Hành động của Thiên Mệnh:** Phản hồi tinh tế qua tư thế đứng vững, tà áo, âm thanh gió và góc nhìn mở rộng — **0 thanh HP, 0 chữ thuyết giảng, 0 giật khung hình va chạm**.
- **Tác động mong đợi:** Tạo trải nghiệm *"Vách đá không hề hạ thấp, mà chính ta đã vững lên"* song song với áp lực lớn dần của Kiếp Thú.
- **Phương pháp kiểm chứng:** Kiểm thử chơi thật trên 5–10 người (Windows 1366 & 1920): đo cảm nhận *Thiên uy* & *độ tự nhiên di chuyển* trên lưới 22×22.
- **Điều kiện thất bại:** Lực cản cảm giác như kẹt tường/va chạm thô trên lưới nhỏ, hoặc không tạo khác biệt thị giác đủ rõ giữa 3 mốc.
- **Cách phục hồi khi hệ thống sai:** Dùng chuyển đổi tư thế + sương mờ/giới hạn góc nhìn êm thay vì đẩy lùi vị trí đột ngột.
- **Chi phí triển khai:** Thấp–Trung bình (cắm thẳng vào `ui/world/layout.js`, `movement.js` và `kiep-thu-ridge.js`).
- **Khả năng kế thừa mã nguồn hiện có:** Rất cao — giữ 100% bất biến `kiep-thu-world.js`.

---

### PA-06 · Sơn Hà Cảm Ứng & Chuẩn Bị Sớm Từ Ngày 3–7 (Dân Làng Phản Ứng Theo Pha, Không Lặp 240s)
- **Vấn đề cần giải quyết:** Nếu suốt 30 ngày đầu người chơi không có bất kỳ tác động vật lý nào lên Sơn Hà (khoảng trống agency Ngày 1–30), dễ rơi vào bất lực/thờ ơ (giả thuyết gợi ý từ Gordon et al. 2017 & Maier & Seligman 2016); ngược lại, nếu cho 6 NPC làng diễn phản ứng mỗi 240 giây sẽ biến thế giới thành công viên lặp vòng rẻ tiền.
- **Căn cứ nghiên cứu:** LT-11 (Gordon et al. 2017 *powerlessness* mediator; Maier & Seligman 2016 giả thuyết quyền làm chủ; Lockwood & Kunda 1997 quỹ đạo khả thi) + LT-08 (tín hiệu tĩnh tại) + kiến trúc 3 lớp S4 `GROWTH.md`.
- **Tình huống sử dụng:** Ngay từ **Ngày 3–7 (Phàm Nhân)** trước pha `Mạch động (7n)`, tiếp nối sang `Vươn sơn (30n)` và `Thiên uy (90n)`.
- **Cơ chế vận hành:**
  - **Chuẩn bị sớm Phàm Nhân (Ngày 3–7):** Hoàn thành mốc khởi đầu đầu tiên cho phép 1 chuẩn bị vi mô nhìn thấy ngay (ví dụ: thắp đèn gió bến suối / dọn đá sạt lối đi). Sang Luyện Thể / Luyện Khí mở kè đá bến đò & điểm trú lớn hơn.
  - **Bậc thang áp lực:** Chuẩn bị pha trước giữ yên bến trước pha hiện tại, nhưng **bộc lộ vết nứt/giới hạn khi Kiếp Thú bước sang pha lớn hơn** -> giữ nguyên áp lực hướng thượng mà không nerf Kiếp Thú!
  - **Dân làng phản ứng theo Pha (KHÔNG lặp mỗi 240s!):** Chỉ đổi hành vi tĩnh lặng của dân làng (thu lưới, chỉnh mái, dừng bước nhìn núi) **khi Kiếp Thú chuyển pha (`7n / 30n / 90n`) hoặc tối đa 1 lần mỗi phiên đăng nhập**, kèm **0 pop-up trách móc**, và dấu mốc pha gắn rõ với **lịch thiên văn Sơn Hà** (chống ngộ nhận nhân quả với việc cá nhân).
- **Dữ liệu tối thiểu cần thiết:** `villagePrepLevel` (0..3, chỉ tăng từ mốc thật, không suy giảm), `lastSeenKiepThuPhase` (để kích hoạt chuyển cảnh dân làng đúng 1 lần/pha).
- **Hành động của người chơi:** Tu luyện thật -> bấm 1 lần dựng/gia cố công trình ở làng; tự quan sát Sơn Hà đổi sắc thái theo thời gian.
- **Hành động của Thiên Mệnh:** Thể hiện hệ quả vật lý tĩnh lặng trên cảnh quan (đá sạt bị kè chặn, đèn gió sáng trong sương, đường chim đổi hướng) mà giữ 100% bất biến đồng hồ Kiếp Thú.
- **Tác động mong đợi:** Khắc phục khoảng trống agency tuần đầu, giữ cảm giác sống tự nhiên không lặp vòng, chống biến Kiếp Thú thành hình nền sau 30 ngày.
- **Phương pháp kiểm chứng:** Chơi thử 14–30 ngày so sánh bản R2 (chỉ núi) vs bản Thiên Uy 02 (có chuẩn bị sớm + phản ứng theo pha) trên 5–10 người thật.
- **Điều kiện thất bại:** Công trình làm mất cảm giác áp lực của Kiếp Thú, hoặc làm tụt FPS trên máy Windows 1366×768.
- **Cách phục hồi khi hệ thống sai:** Giữ mọi công trình ở lớp vẽ tĩnh nhẹ (sprite/overlay sẵn, 0 hạt nặng) và đảm bảo pha sau luôn vượt quy mô công trình pha trước.
- **Chi phí triển khai:** Trung bình (gắn trực tiếp vào lộ trình `Thiên Uy 02 · Sơn Hà Cảm Ứng`).
- **Khả năng kế thừa mã nguồn hiện có:** Rất cao — khớp trực tiếp `GROWTH.md` & capsule `PR #69`.

---

## PHẦN C — BỘ 6 BẤT BIẾN KIỂM ĐỊNH CHO CODEX (`K-01+`)

1. **INV-01 (Trần tải báo cáo `<= 4p/tuần`):** Không thêm trường nhập bắt buộc hằng ngày vượt quá 2 thao tác/ngày (`<= 30 giây/ngày`); không bắt nhập giờ làm hay giờ ngủ liên tục để tính điểm.
2. **INV-02 (Ngưỡng chắc chắn `>= 0.60`):** Không có nhánh logic nào tự đề xuất tạm dừng/bỏ mục tiêu khi độ tin cậy `< 0.60` (chặn tái diễn lỗi P11 của TN2); hiển thị mức định tính thay vì `%` giả chính xác.
3. **INV-03 (Chống xấu hổ, dạy đời & ngữ pháp Quy Lão):** Quét toàn bộ chuỗi tiếng Việt: không có lời phán xét nhân cách (*"lười", "kém", "thất bại"*), không có giọng dạy đời (*"khi tỉnh táo"*), không có thuật ngữ kỷ luật hành chính (*"bất khả kháng", "sổ tiền lệ"*), và không dùng `"ngươi sẽ"` cho kết quả đời thực.
4. **INV-04 (Bất biến đồng hồ Kiếp Thú & không lặp NPC 240s):** Mọi test Thiên Uy 02 giữ nguyên bài test đồng hồ cố định của PR #69 (`tasks/grants/realm` đổi -> 0 sai khác trên `__thienUy`); xác minh phản ứng dân làng gắn sự kiện chuyển pha/phiên, không lặp máy móc mỗi 240 giây.
5. **INV-05 (Không đọc `diary` & không chấm điểm Tâm):** Không có mô-đun phân tích, Thiên Luật hay Thiên Uy nào đọc khóa `diary` hoặc sinh điểm "giác ngộ / tâm tính".
6. **INV-06 (Tương thích ngược & Phục hồi quyền kiểm soát):** Mọi khóa mới (`nextChunks`, `commitmentGuard`, `quietTrial`, `realmTrial`, `villagePrepLevel`) nạp sạch trên bản lưu v2 cũ; không đặt trần giới hạn số lần biến cố thật; luôn có nút đổi cách/dời lịch tức thì không bị khóa.
