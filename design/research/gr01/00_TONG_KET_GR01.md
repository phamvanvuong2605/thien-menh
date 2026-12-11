# GRAND RESEARCH 01 · Tổng kết cho chủ dự án

**11–12/12/2026 · Claude · đọc trong 5 phút.** Toàn bộ là đề xuất nghiên cứu. Không có gì được merge, không sửa main, không chạm bản lưu.

## Một câu

**Thiên Mệnh không thiếu nội dung hay tính năng. Nó đang đổi đời thực lấy nội dung như đổi tiền, và trong thế giới không có ai cùng tu với người chơi.** Bước đề xuất đầu tiên nhỏ, rẻ và thử được ngay: biến **Người giữ bậc** (Quyển II), nhân vật duy nhất đang làm đúng điều người chơi làm, thành một người đồng tu, ngồi cạnh người chơi những lúc họ làm việc thật hoặc chỉ muốn ngồi.

## 1. Chẩn đoán *(01_CHAN_DOAN.md)*

- Mỗi ngày có ít nhất một việc xong thì mở đúng một chương truyện. Có 20 chương, nên **cây cầu cạn vào ngày hoạt động thứ 20**. (Sự thật, `game/tu-hanh.js`.)
- Mọi việc thắp cùng một ngọn đèn: thế giới biết người chơi làm *bao nhiêu*, không biết họ sống *thế nào*. Hai người chơi cùng cảnh giới gần như giống nhau.
- **Phát hiện mới:** bốn "vòng lõi" đang song song (Ngọn Đèn, dải lụa NS1, nét mực vén sương, mảnh xương Cốt Đài) thực ra là **bốn đồng tiền cho cùng một phép đổi**. Chúng tranh nhau vì một trò chơi chỉ cần một đồng tiền.
- **Phát hiện mới:** cả bảy nhân vật có tên đều là người lớn tuổi, người dẫn dắt, người canh giữ hoặc người bán. **Không có ai ngang hàng.** Người dẫn dắt luôn bị kéo về phía khuyên bảo, đúng điều GAME_VISION phải viết luật để chặn.
- **Giả thuyết "Thiên Mệnh Chi Lộ": đúng ở chẩn đoán, sai ở phương thuốc.** Thêm một hệ "con đường" sẽ thành đồng tiền thứ năm. Đề xuất không dùng tên này cho phương án.
- Nên giữ: mỹ thuật, văn Thiên Mệnh truyện (chuẩn giọng tốt nhất repo), Tàng Kinh Các (phần Hữu ích thật nhất), ô ghi nhanh, Hồi Âm.

## 2. Khám phá và tuyển chọn *(02_KHAM_PHA_VA_TUYEN_CHON.md)*

Có sáu phương án; ba trong số đó do một luồng sáng tạo độc lập viết mà không đọc chẩn đoán.

| | Phương án | Kết quả |
|---|---|---|
| A | Đèn Có Tên (kế thừa M1) | Loại làm hướng chính. **Giữ phần vệ sinh: tách truyện khỏi điều kiện "ngày có đèn"** |
| B1 | Vạn Vật Chí (thế giới mọc từ điều đã thấy) | Loại: lệch tiền đề, đắt mỹ thuật |
| C | Tự Sáng Công Pháp (người chơi viết công pháp của mình) | **Đối chứng**, chỉ có đặc tả |
| B2 | Phân Thân Du Ký | Loại: trùng Bế quan, đắt văn |
| B3 | Đạo Hữu Lưu Ấn (dốc chung người chơi thật) | Loại lúc này vì cần máy chủ. Bảo lưu dài hạn |
| **F** | **Đồng Tu Bên Bậc Đá** | **Chủ đạo** |

## 3. Kiểm chứng *(03_DONG_TU_V2_VA_MO_PHONG.md)*

Luồng phản biện tìm ra năm điểm chết. Ba điểm buộc phải sửa thiết kế:
- Khi người chơi làm việc thật thì tab nằm ở nền, nên trải nghiệm dồn vào lúc *ngồi xuống* và lúc *đứng dậy đọc "Trong lúc ngươi ngồi"*.
- Hai cuốn sổ đặt cạnh nhau là bảng chuỗi trá hình, nên **đã bỏ hẳn sổ của người chơi**.
- Quan hệ một chiều, nên thêm cử chỉ trong thế giới (rót trà, đưa bấc, nâng đá). Những cử chỉ này để lại dấu vết, nhưng người ấy không bao giờ *cần* người chơi.

Những điều còn đúng sau mô phỏng (suy luận, không phải dữ liệu người chơi):
- F mạnh với người quay lại sau khi bỏ dở và với ngày không làm được gì.
- F yếu với người muốn hành động hoặc muốn quản lý.
- **F không giải bài kiểm tra 1 cho người mê chiến đấu và khám phá.**

## 4. Trải nghiệm *(04_NGUYEN_MAU_VA_TU_PHAN_BIEN.md)*

**Nguyên mẫu "Bậc đá thứ tư":** `lab/gr01/bac-da.html`, nhánh `research/gr01-thien-menh-chi-lo` @ `56f3500`. Chạy `npm.cmd run dev` rồi mở `http://localhost:4173/lab/gr01/bac-da.html`.
- Trải nghiệm trọn vẹn từ lúc lên dốc tới khi đứng dậy. Đời sống người ấy chạy theo lịch thật suốt 61+ ngày: mùa, mưa, ngày vắng, xuống núi một mùa, 9 biến cố để lại dấu vết.
- Có chế độ tham chiếu "Bế quan hiện hành" để so sánh, có nhảy ngày và nén thời gian để thử, và có đặt lại.
- Đo được thời gian tab bị ẩn và thời gian dừng đọc màn tóm tắt, để kiểm 5 điều kiện loại bỏ.
- Chromium tự động chạy trọn luồng: 0 lỗi console. **Chưa có người thật thử.** Hình Người giữ bậc là hình mực tạm.

## 5. Những điều chưa đạt (không che giấu)

- **Lặp nội dung là rủi ro sản phẩm lớn nhất.** Mô phỏng 45 ngày với 48 vi sự kiện cho thấy khoảng 40% dòng tóm tắt đã thấy trước đó ở ngày 7, và khoảng 90% ở ngày 21. Muốn sống tới ngày 90 cần vài trăm biến thể hoặc một ngữ pháp ghép câu.
- Hiệu ứng "ngồi cùng giúp làm việc" có cơ sở nhưng mỏng: thử nghiệm thực tế ảo n=12, khảo sát cắt ngang về video Study With Me. **Chưa có bằng chứng cho một nhân vật trên tab web 2D.**
- F không phải lời giải cho toàn bộ Thiên Mệnh. Giá trị lớn nhất của đợt này có lẽ nằm ở **ba nguyên tắc**:
  1. Đời thực là *chất liệu*, không phải *tiền tệ*.
  2. Thế giới cần ít nhất một *người ngang hàng*.
  3. Mỗi giá trị trải nghiệm cần một *động từ không đòi "xong"*.
- **Không tìm ra một bước đột phá đủ thuyết phục để tuyên bố.** Đây là một ứng viên nhỏ, có cơ sở, và đã được chuẩn bị để bị bác bỏ nhanh nếu sai.

## 6. Đề xuất bước tiếp theo

1. **Thử nguyên mẫu bảy ngày thật** theo hướng dẫn ở tệp 04 (5 câu hỏi cảm nhận, 5 điều kiện loại bỏ). Đây là việc quyết định, rẻ nhất.
2. **Ba câu chủ dự án cần quyết:**
   - Có cho Người giữ bậc rời vai "nhân vật chương 18" để thành người đồng tu từ sớm không? Đây là thay đổi cốt truyện.
   - Có tách truyện khỏi điều kiện "ngày có đèn" không? Nên làm dù chọn hướng nào.
   - Có đặt tranh gốc cho Người giữ bậc và bệ đá không?
3. Nếu F qua: viết đời sống 90 ngày của Người giữ bậc cùng ngữ pháp vi sự kiện khoảng 200+ biến thể, rồi đặc tả F làm cửa trước của Bế quan. Nếu F trượt: làm nguyên mẫu C.

## Nguồn lực

Không theo dõi được tín dụng thực tế, nên không đưa con số chi phí. Đã dùng một luồng chính và hai luồng phụ chạy lần lượt (sáng tạo độc lập, phản biện), không bao giờ quá hai luồng cùng lúc. Một đợt khám phá, một đợt mô phỏng, một nguyên mẫu, ba vòng cải tiến. Dừng tại tiêu chuẩn bàn giao.

## Tệp
`/mnt/project-files/grand-research-01/`: `00_TONG_KET_GR01.md` (tệp này), `01_CHAN_DOAN.md`, `02_KHAM_PHA_VA_TUYEN_CHON.md`, `03_DONG_TU_V2_VA_MO_PHONG.md`, `04_NGUYEN_MAU_VA_TU_PHAN_BIEN.md`, `work/` (bản ghi các luồng; trên nhánh là `luong/`). Bản sao trên nhánh ở `design/research/gr01/`.
