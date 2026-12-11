# Grand Research 01 · Bản đồ nghiên cứu Thiên Mệnh

**11/12/2026 · Claude · chỉ đọc.** Nguồn: `main` @ `8b89d65`, 46 PR, 56 nhánh, bàn giao PR #27. Mọi nhận định dưới đây là đề xuất nghiên cứu, không phải quyết định.

## 0. Kết luận một trang

1. **Bản chính đã đi một bước lớn sau khi GAME_VISION được nghiệm thu.** M0 (#43), M1 Vòng Ngọn Đèn (#45) và M1.5 ghi giờ (#46) đã vào `main` ngày 10/12. Cây cầu đời thực giờ có Đường đèn, Thiên Mệnh truyện (Quyển I–II), Tàng Kinh Các (12 công pháp có thật), Ngắm đèn và Hồi Âm. Tài liệu trạng thái (`PROJECT_STATE.md`, `ROADMAP.md`) vẫn ghi 0.4.1 và chưa phản ánh M1.
2. **Nghiên cứu đang chạy song song ít nhất bốn "vòng lõi" khác nhau** cho cùng một câu hỏi (đời thực nuôi hành trình thế nào): Ngọn Đèn (đã vào main), Cốt Đài/Giáp Cốt/Lab01 (tuyến Cốt đạo), NS1 với ba hướng, và TL1/TL2 (Tây Lĩnh). Chưa có tài liệu nào nói chúng ghép với nhau ra sao. Đây là rủi ro lớn nhất về chiều sâu: mỗi tuyến hay, nhưng người chơi sẽ chỉ sống trong một vòng.
3. **Ba khoảng trống đáng nghiên cứu sâu nhất** (chi tiết ở mục 3):
   - A. Bài kiểm tra 1 vẫn trượt: không ghi gì thì game cạn sau 10–15 phút. Nội dung thế giới tốt nhất đang nằm trong nguyên mẫu tách rời.
   - B. Cây cầu mới phản ánh *việc có làm*, chưa phản ánh *làm việc gì*. Mục tiêu dài hạn vẫn quy về EXP/thuộc tính; tiến cảnh giới Hậu kỳ còn phụ thuộc chiến đấu.
   - C. Đồng hành và ký ức thế giới còn mỏng: NPC nhớ ít, ba nhân vật trọng tâm chưa có quan hệ, Quy Lão và lời dẫn bị chấm Chưa đạt.

## 1. Đã nghiệm thu (giữ nguyên, không làm lại)

| Hạng mục | Trạng thái | Nguồn |
|---|---|---|
| GAME_VISION.md, quyền sáng tạo AI, Kim chỉ nam sáng tạo | Đã nghiệm thu 09/12 | #31, #37 |
| Nền 0.4.1: Nhân sinh, Thôn Khởi Nguyên, Thanh Trúc Lâm, Kiếm/Pháp/Thể, trận theo lượt | Trên main | PROJECT_STATE.md |
| M0 ổn định nền, cổng QA trình duyệt thật | Merge 10/12 | #43 |
| M1 Vòng Ngọn Đèn (ghi nhanh, 12 đèn, truyện I–II, Tàng Kinh Các, Ngắm đèn, Hồi Âm) | Merge 10/12 | #45 |
| M1.5 ghi giờ hoàn thành 0–23, tạm dừng/xóa | Merge 10/12 | #46 |
| MD3a.2 Linh Cảnh Hóa Hình (7 Tốt, 5 Khá) | Nghiệm thu mỹ thuật, **chưa ở main** | #24, chắt lọc ở #36 (nháp) |
| MD1 F1 Cốt Binh, MD2c.1 nền chiến đấu Cốt đạo | Đủ tốt, bảo lưu | #20 |
| Quy Lão QL-MASTER-01 | Duyệt ở cấp nghiên cứu | nhánh `claude/art-lab01-hien-hinh` |

## 2. Nguyên mẫu và nghiên cứu đang treo

**PR nháp đang mở**
- **#44 NC2 Thiên Cơ** (Tinh Bàn 7 quẻ, tự đối chiếu 28 ngày). Câu hỏi 1 về trường `hour` thực tế đã được trả lời bằng #46. Còn 3 câu: vị trí/nhịp xuất hiện, mức nối Tàng Kinh Các, hiển thị cho người mới.
- **#41 NS1** ba hướng Nhân sinh & Cốt truyện; khuyên Hướng 3 "Hồi Âm Dấu Xưa". M1 đã hấp thụ một phần (Hồi Âm). Phần rà soát hiện trạng (lỗi, đánh giá hai bài kiểm tra) là tư liệu giá trị nhất. Bốn câu hỏi chưa trả lời.
- **#38 TL1 / #39 TL2** Tây Lĩnh và đường lên Huyền Độ Đàn: vùng chơi được 5 cảnh, chờ tranh ngang của chủ dự án.
- **#36** chắt lọc MD3a.2 vào `?khac=3` từ main; có ghi chú cần gộp điểm vào với Tiểu Duyên (`?td=1`).

**Đã đóng để bảo lưu (nhánh còn nguyên)**
- **#26 MD3a.3 Cốt Đài Ngộ Đạo**: người chơi ưa, nhưng 8 hạng mục Chưa đạt (Gieo/Luyện/Khai, Quy Lão, lời dẫn, nhạc, giá trị quản lý thời gian, sức hút dài hạn). Làm đối chứng.
- **#27 Bàn giao nghiên cứu**, **#28 Chiêm Cốt**: bộ nhớ thiết kế tuyến Cốt đạo.
- **#30 Tiểu Duyên** (Vô Danh Lão Nhân): chờ tranh gốc Thính Vũ Đình.
- **Ma đạo #10–#20**, **Kiếm GR2–GR3 #2–#9**: chiến đấu, đang xếp sau Nhân sinh và cốt truyện theo GAME_VISION §3.

**Nhánh không có PR**
- `claude/lab01-ba-muoi-ngay`: nguyên mẫu `?khac=5`, quy hoạch v3 "mỗi lời một mảnh". Lưu ý: GAME_VISION §4 đã loại hướng "Nghiệm → Nhãn quan" của Lab01; phần còn lại (dự liệu bằng lời mình, thang tuần, Quy Lão sống bằng nhịp) vẫn hợp tầm nhìn.
- `docs/md3-nhat-niem-thanh-tuu` (Lab02): năm cửa hẹp, Lục Bộ Vấn Cốt; ba câu hỏi chờ người chơi.
- `exp/quy-lao-animation-lab01`: Quy Lão thở, chớp mắt, giữ giờ.
- `exp/android-home-widget`: thử widget Android cho Tập trung; kiểm tra trên máy thật còn mở.

## 3. Ba khoảng trống lớn nhất

### A. Thế giới đáng chơi khi không ghi gì (Bài kiểm tra 1)
**Hiện trạng.** NS1 chấm khoảng 4/10: mọi ải và khu giao chiến khóa sau Mộc Kiếm từ mục tiêu đầu; không ghi thì không có linh thạch, không lên cấp. Khám phá cạn sau 10–15 phút. M1 thêm truyện nhưng truyện cũng mở bằng ngọn đèn, nên không giúp bài này.
**Vì sao đáng nghiên cứu.** Nội dung hay nhất về Khám phá và Đồng hành đã tồn tại nhưng rời rạc: Tây Lĩnh (TL1/TL2), Tiểu Duyên, Cốt Đài MD3a.2. Câu hỏi đúng không phải "thêm nội dung" mà là: *thế giới vận hành theo nhịp riêng nào* (giờ, mùa, thời tiết, đời sống NPC) để người chơi quay lại vì tò mò, và đời thực *làm phong phú thêm* chứ không *mở khóa* nó.
**Hướng thử.** Phân loại toàn bộ cổng khóa hiện có thành "cần đời thực" và "chỉ cần có mặt"; thiết kế một tuần chơi không ghi gì và kiểm chứng bằng mô phỏng.

### B. Cây cầu phản ánh "làm việc gì", không chỉ "có làm"
**Hiện trạng.** Ngọn Đèn đã chữa cảm giác "mỗi bước mở ra điều gì đó", nhưng mọi việc đều thắp cùng một ngọn đèn, mở cùng một chương. Mục tiêu dài hạn ba tháng chỉ nhận một câu chào chung. Câu hỏi mở §3 (Hậu kỳ/Viên mãn cần võ học Tiểu thành từ chiến đấu) vẫn còn. Tuyến Cốt đạo có tư duy sâu nhất về cầu (khắc lời, dự liệu, vết nứt, Giáp Cốt Lục) nhưng sống trong `?khac=` tách khỏi Nhân sinh, và có nguy cơ thành vòng lõi thứ hai.
**Vì sao đáng nghiên cứu.** Đây là chỗ Hữu ích và Trưởng thành gặp nhau. Không giải thì Thiên Mệnh trượt về "ứng dụng năng suất có phần thưởng số" mà tầm nhìn cảnh báo.
**Hướng thử.** Một mô hình hợp nhất: Ngọn Đèn là sàn chung cho mọi người chơi; Giáp Cốt/Cốt Đài là trần cho người chọn Cốt đạo; Thiên Cơ là tầng nhìn lại 28 ngày. Đi kèm đề xuất trả lời câu hỏi mở về nối thành quả đời thực với cảnh giới mà không biến thành công thức.

### C. Đồng hành và ký ức thế giới
**Hiện trạng.** NPC phần lớn nói câu lặp; An còn có câu nhắc việc trái tinh thần §7 (NS1 lỗi 8). Tạ Vân, Vô Danh Lão Nhân, Quy Lão chưa có quan hệ với nhau (câu hỏi mở §6). Quy Lão và lời dẫn MD3a.3 Chưa đạt. Thiên Địa Ký ghi sự kiện nhưng ít khi được thế giới nhắc lại.
**Vì sao đáng nghiên cứu.** Theo §5, ký ức là thứ làm hành trình liền mạch; đây là giá trị ít phụ thuộc mỹ thuật mới nhất, nên làm được ngay.
**Hướng thử.** Một "kinh thánh nhân vật" cho ba nhân vật trọng tâm và năm cư dân, kèm luật giọng nói và mô hình ký ức sự kiện (nhớ gì, nhắc khi nào, phai ra sao), thử bằng hội thoại mẫu trên 30 ngày giả lập.

## 4. Câu hỏi còn bỏ ngỏ (chỉ chủ dự án quyết)

- GAME_VISION: nối thành quả đời thực với cảnh giới; vai trò lượt và thời gian thực; hình thức tu luyện tâm và vai trò Tâm cảnh; không gian chiêm nghiệm, thời điểm thế giới mở lời, nơi lưu sự kiện chiêm nghiệm; độ sâu ký ức NPC; quan hệ ba nhân vật; nghĩa của "Tiểu Duyên"; có thêm câu hỏi "Hữu ích" vào bốn câu suy xét không.
- #44 Thiên Cơ: 3 câu còn lại. #41 NS1: 4 câu. Lab02: 3 câu. Lab01: 10 quyết định ở §6.

## 5. Giả định và giới hạn của bản đồ này
- Chưa chạy game hay nguyên mẫu; đánh giá "4/10" là của NS1, không phải nghiệm thu của chủ dự án.
- Chỉ đọc tiêu đề, mô tả, bình luận PR và các tài liệu chính; chưa đọc toàn văn Lab01/Lab02/Chiêm Cốt.
- Chưa có thông tin chủ dự án đã quyết gì về #41, #44 ngoài việc #46 đã thực hiện phần ghi giờ.
