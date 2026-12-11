# GR01 · Giai đoạn 5–6 — Nguyên mẫu "Bậc đá thứ tư" và ba vòng tự phản biện

**11/12/2026 · Claude · nguyên mẫu nghiên cứu, không phải bản phát hành.**

## 1. Nguyên mẫu

- **Tệp:** `lab/gr01/bac-da.html` trên nhánh `research/gr01-thien-menh-chi-lo` (commit ghi ở tổng kết).
- **Độc lập:** không đọc, không ghi bản lưu Thiên Mệnh. Chỉ dùng khóa riêng `gr01-bacda-v1` trong localStorage. Không sửa tệp nào của game.
- **Tài sản:** dùng lại `assets/art/tay-linh.webp`, `assets/cinematic/stele.webp`, `steps.webp`, `*-meditate.webp`, phông Noto Serif. **Người giữ bậc là hình mực tạm vẽ bằng SVG, không phải đề xuất tạo hình.** Đừng đánh giá ngoại hình nhân vật qua nguyên mẫu này.
- **Âm thanh:** chỉ có tiếng gió, mưa, tiếng đục được tổng hợp từ nhiễu. Không có giai điệu, vì bàn giao #27 ghi nhạc tổng hợp từng gây khó chịu. Mặc định tắt.

### Cách mở (Windows, theo bàn giao #27)
```
cd "$HOME\Projects\thien-menh"
git fetch origin
git switch research/gr01-thien-menh-chi-lo
npm.cmd run dev
```
Mở `http://localhost:4173/lab/gr01/bac-da.html`.

### Có gì trong nguyên mẫu
- **Trải nghiệm trọn vẹn:** lời mở → lên dốc → bệ đá → *Ngồi làm một việc* (tùy chọn ghi tên việc, chọn 10/25/45/60 phút hoặc không đặt giờ) hoặc *Chỉ ngồi* → **Trong lúc ngươi ngồi** → tùy chọn để lại mảnh giấy → quay lại bệ đá.
- **Cử chỉ:** rót trà, đưa cuộn bấc ba sợi (từ ngày 3), giúp nâng phiến đá lệch (ngày 5–32), nhìn cuốn sổ của người ấy (khi sổ để trên bệ).
- **Đời sống theo lịch:** mỗi ngày một vạch (mặt bệ dày dần), thời tiết, ngày vắng "xuống chợ", trú mưa trong hốc, mùa thu → đông → xuân, Giếng Trầm lên xuống nấc, 9 biến cố có dấu vết để lại (ngày 2, 4, 8, 10, 12, 21, 33, 36, 60), người ấy xuống núi một mùa (ngày 36–59).
- **48 vi sự kiện** có điều kiện (giờ, thời tiết, mùa, trạng thái người ấy) và **7 câu nói hiếm** (tối đa một câu mỗi lần ngồi, câu đã nói không lặp lại).
- **Trạng thái đối chứng:** Bảng thử nghiệm → *Trải nghiệm tham chiếu: Bế quan hiện hành*. Cùng đồng hồ, không có bậc đá, cuối phiên hiện "+EXP · +linh lực" như Bế quan trên main.
- **Đặt lại, kiểm thử nhiều lần:** Bảng thử nghiệm có *Sang ngày sau*, *Ngày 2/4/7/10/30/40/61*, chọn giờ (bình minh, trưa, chạng vạng, đêm), nén thời gian ×20/×60, *Đặt lại toàn bộ*.
- **Đo để nghiệm thu:** mỗi phiên ghi lại chế độ, số phút, **số giây tab bị ẩn**, **số giây dừng ở màn "Trong lúc ngươi ngồi"**, các vi sự kiện đã hiện, số ngày khác nhau đã lên bậc đá. *Xuất JSON* không xuất nội dung việc hay mảnh giấy của người chơi.

### Đã kiểm thử (Chromium tự động, không phải người chơi thật)
- Trọn luồng ở 1366×768 và 390×844: 0 lỗi console. Đã chụp các trạng thái chạng vạng, trưa, đêm, mưa, ngày vắng.
- Nhảy ngày 2, 4, 7, 10, 30, 40, 61: lời dẫn và dấu vết đúng lịch, không có câu nào nói về việc người chơi vắng mặt.
- **Chưa kiểm:** cảm nhận thật, âm thanh trên loa thật, phiên 25 phút thời gian thực, thiết bị di động thật.

## 2. Hướng dẫn nghiệm thu đề xuất (cho chủ dự án)

**Cách thử.** Bảy ngày thật, tốc độ ×1, không dùng Bảng thử nghiệm trừ lúc đầu. Mỗi khi muốn làm một việc thật cần tập trung, thử lên bậc đá thay vì mở Bế quan. Một hai lần dùng chế độ tham chiếu để so. Ít nhất một ngày chỉ lên để *Chỉ ngồi*. Ngày thứ bảy bấm *Xuất JSON*.

**Câu hỏi cảm nhận (trả lời bằng lời, không cần chấm).**
1. Lúc đứng dậy, ngươi có muốn đọc "Trong lúc ngươi ngồi" không, hay bấm qua?
2. Có lần nào ngươi lên bậc đá mà không định làm việc gì không? Vì sao?
3. Ngươi có kể được một điều về đời Người giữ bậc không, mà không cần mở lại?
4. So với chế độ tham chiếu, ngồi ở bậc đá khiến việc *bắt đầu* dễ hơn, khó hơn hay như nhau?
5. Có lúc nào ngươi thấy áy náy, bị nhắc, bị đếm không?

**Điều kiện loại bỏ F** (từ luồng phản biện, có thể quan sát):
1. Tab bị ẩn gần như suốt phần lớn các phiên **và** chủ dự án không nhớ người ấy đã làm gì. → Chuyển sang C.
2. Sau 7 ngày thật, không tự lên bậc đá ít nhất 3 ngày khác nhau. → Chuyển sang C, giữ phần vệ sinh của A.
3. Gọi Người giữ bậc là "màn hình chờ" hoặc "trang trí", không kể được chi tiết nào về đời người ấy. → Giữ nhân vật cho truyện, bỏ F làm vòng lõi.
4. Thấy áy náy, hoặc lên bậc đá "cho đủ". → Gỡ phần gây áy náy; nếu không còn gì đứng vững thì loại F.
5. Hỏi "ngồi đủ thì được gì?" ngay phiên đầu. → Tiền đề của F không khớp; thử C.

---

## 3. Ba vòng tự phản biện

### Vòng 1 · Người chơi mới: có trực quan và hấp dẫn không?
- **Điểm yếu lớn nhất:** người chưa đọc Quyển II không biết mình đang ở đâu, người kia là ai. Thêm vào đó, hình Người giữ bậc bản đầu trông như một bóng ma xám mờ, và thẻ chữ che mất cảnh.
- **Phương án sửa:** thêm một màn mở hai câu, theo lời người dưới thôn, không phải hướng dẫn; thêm một dòng nhỏ giải nghĩa hai nút, chỉ ở lần đầu; vẽ lại người ấy thành hình mực đậm, ngồi nghiêng về phía bệ, tay cầm đục; cảnh tự nâng lên trên thẻ chữ dù thẻ cao bao nhiêu.
- **Kết quả kiểm chứng:** ảnh chụp sau sửa ở cả 1366×768 và 390×844, người ấy đọc ra được là "một người đội nón đang đục đá". Chưa có người thật thử. Hình vẫn là hình tạm.

### Vòng 2 · Người chơi lâu dài: điều gì sẽ lặp và nhàm?
- **Điểm yếu lớn nhất:** lặp vi sự kiện. Mô phỏng 5 lượt × 45 ngày, mỗi ngày một phiên 25 phút ở giờ khác nhau, với **48 vi sự kiện**: tỷ lệ dòng trong "Trong lúc ngươi ngồi" đã từng thấy là **khoảng 20% ở ngày 3, 40% ở ngày 7, 65% ở ngày 10, 90% ở ngày 21, gần 100% ở ngày 30**. *Đây là mô phỏng thuật toán, không phải hành vi người chơi.*
- **Phương án sửa đã làm:** thêm 11 vi sự kiện (từ 37 lên 48), giãn nhịp sự kiện (mỗi 2–5 phút), giới hạn màn tóm tắt còn 4 dòng, ưu tiên câu nói hiếm và tiếng chuông hết giờ.
- **Kết quả:** **chưa giải quyết.** Muốn giữ tỷ lệ lặp dưới khoảng một phần ba tới ngày 30 thì cần cỡ vài trăm biến thể có điều kiện, hoặc một ngữ pháp ghép câu (chủ thể × hành động × chi tiết thời tiết/mùa). Cần thêm biến cố lịch dày hơn (khoảng hai lần mỗi tuần). Câu hỏi còn mở: lặp có chắc là nhàm không? Ở các game làng nhỏ, lặp lại thường ngày đôi khi lại tạo cảm giác quen thuộc. Chỉ dữ liệu "số giây dừng ở màn tóm tắt" qua nhiều ngày mới trả lời được. Đây là lý do nguyên mẫu đo chỉ số này.

### Vòng 3 · Giám đốc sáng tạo: có thật sự xứng đáng trở thành một phần của Thiên Mệnh?
- **Điểm yếu lớn nhất:** F không phải *bước đột phá đủ để biến Thiên Mệnh thành một trò chơi tuyệt vời*. F làm tốt một việc hẹp: Đồng hành, ngày không làm gì, và cửa vào làm việc thật. F không đụng tới Khám phá, chiến đấu, hay câu hỏi "mục tiêu dài hạn ba tháng để lại gì". Nếu trình bày F như *lời giải* thì là nói quá.
- **Phương án sửa:** định vị lại. Giá trị chính của đợt nghiên cứu là **nguyên tắc rút ra từ chẩn đoán**: đời thực là *chất liệu*, không phải *tiền tệ*; thế giới cần ít nhất một *người ngang hàng*; mỗi giá trị trải nghiệm cần một *động từ không đòi hỏi "xong"*. F là hiện thân đầu tiên của các nguyên tắc ấy, nhỏ, rẻ, thử được ngay. Đây đúng là loại "cơ chế nhỏ nhưng xuất sắc" mà chủ dự án mô tả, *nếu* nó qua được bảy ngày thật.
- **Kết quả kiểm chứng:** không thể tự kiểm. Chỉ chủ dự án thử thật mới trả lời được. **Không tự chấm đạt.**

### Những điều còn bỏ ngỏ sau ba vòng
- Ngữ pháp vi sự kiện đủ dày cho 90 ngày (rủi ro sản phẩm chính).
- Người giữ bậc xuất hiện ở chương 18. Đưa người ấy thành người đồng tu từ sớm là **thay đổi cốt truyện**, chủ dự án quyết.
- Tranh gốc cho Người giữ bậc và cảnh bệ đá.
- Âm thanh thật (tiếng đục, gió) có quyền sử dụng rõ.
- Hiệu ứng "ngồi cùng" với nhân vật không phải người thật trên tab web 2D chưa có bằng chứng trực tiếp.
