# Hội Thẩm · Claude · 27/12/2026

Nhãn: **[Trực tiếp]** tôi tự chạy hoặc đọc mã; **[Lịch sử]** báo cáo cũ, chưa tự kiểm lại; **[Giả thuyết]** chưa ai chứng minh; **[Ý kiến]** nhận định của tôi.
Tôi không đọc nhánh hay kết quả của Codex.

## 1. Đánh giá độc lập

**Đã đạt được thật**
- Một trò chơi web chạy ổn định: 216/216 kiểm thử, bản dựng khớp nguồn từng byte, kiểm thử trình duyệt không lỗi trên main. [Trực tiếp]
- Bản lưu cẩn trọng hiếm thấy: kiểm tra chặt, có bản sao trước mỗi lần nâng cấp, nhiều tab không giẫm nhau. [Trực tiếp]
- Ngọn Đèn, Thiên Mệnh truyện và Tàng Kinh Các là phần có linh hồn nhất: việc ngoài đời đổi thành ánh sáng, không chấm điểm người chơi. [Ý kiến, sau khi chơi]

**Khoảng cách lớn nhất**
"Hữu ích là nền móng" nhưng nền móng là phần yếu nhất. Tôi ghi sáu việc của một ngày bình thường vào main: cả sáu thành thói quen lặp hằng ngày, 0 phút, không giờ, không hạn; "Mai đi khám răng 8h" nằm trong hôm nay và lặp lại mãi. Trò chơi không trả lời được "bây giờ làm gì". [Trực tiếp]

**Thành quả đang bị lãng phí**
- Ngôi làng và phần xếp lịch của gói 26/12 không vào main. Gói đó không bị nén: `ui/app.js` 2.705 dòng và khoảng 44 tệp ảnh thêm đều là mã nguồn đọc được, nên khôi phục được, khác với ấn tượng "mất nguồn" trong hồ sơ. [Trực tiếp]
- Hai câu Thợ rèn Đào anh đã duyệt (PR 33) chưa vào main. [Trực tiếp]
- Main không đổi từ 10/12, trong khi có khoảng 70 nhánh và 7 PR nháp còn mở. [Trực tiếp]

**Nên dừng**
- Dòng gói sửa lịch 23–26/12 (Quay lại, Nối tiếp, Giữ khung, Bù giờ…). Phần lớn xử lý việc *lịch đã lưu bị cũ*. Không lưu lịch nữa thì cả nhóm vấn đề đó biến mất. [Trực tiếp về mã, ý kiến về nguyên nhân]
- Mô phỏng TN1/TN2 (PR 48) cho tới khi có dữ liệu dùng thật. Kết quả hiện chỉ nói về người chơi giả lập. [Trực tiếp]

**Quyết định cản tiến độ**
- Lưu kế hoạch thành dữ liệu, rồi phải hòa giải nó với thực tế.
- Đóng gói bản thử ngoài git thay vì gộp dần vào main.
- Kiểm định bằng tài liệu và mô phỏng. Chưa có bằng chứng nào về một người thật dùng trong nhiều ngày. [Lịch sử, chính các báo cáo thừa nhận]

**Nếu toàn quyền**: một nhánh chính sống, mỗi tuần một thay đổi người chơi cảm nhận được, và chính anh dùng thật mỗi ngày làm thước đo. Lý do: dự án thiếu phản hồi thật chứ không thiếu ý tưởng.

## 2. Vì sao chọn vấn đề này
Anh từng viết ở issue 49: người chơi mở Bàn hôm nay phải "biết nên làm gì trước, thấy cái giá nếu đổi ý và bắt đầu được ngay". Main chưa có phần nào. Bản 26/12 có, nhưng nằm sau 11 thẻ, khoảng 50 nút và bước khai báo giờ rảnh. Mọi thứ khác (đèn, truyện, Thiên Cơ) đều sống nhờ việc người chơi quay lại để ghi việc thật, nên đây là nút thắt.

## 3. Thành quả: Dòng ngày
- **Ghi bằng câu thường.** "Nộp báo cáo trước 17h thứ 6", "Tập gym 18h mỗi T2, T4, T6", dán cả danh sách. Hiện ngay cách hiểu; chỗ mơ hồ ("họp 2h") đổi bằng một chạm.
- **Lịch không được lưu.** Chỉ lưu điều người chơi nói; cả ngày được tính lại từ giờ hiện tại. Trễ, họp chen ngang, máy ngủ: mở ra là đã đúng.
- **Bây giờ.** Một việc, lý do bằng sự thật ("Muộn nhất 14:00 phải bắt tay vào"), nút Bắt đầu. Xong việc là một chạm, thời gian thật được ghi và đèn sáng.
- **Thấy cái giá trước khi nhận thêm việc**, và khi quá tải thì có cách gỡ cụ thể: dời ít việc nhất sang ngày còn chỗ, hoặc thức thêm bao nhiêu phút. Đều hoàn tác được.
- **Sang ngày mới** việc sót chờ quyết định, không tự dồn, không trách.
- **Gắn với thôn.** Việc đang chờ là những ngọn đèn chưa thắp ven đường (tối đa 12 ô); Người giữ đèn nói việc gần nhất.

## 4. Bằng chứng
| | main | nhánh này |
|---|---|---|
| Sáu dòng mẫu hiểu đúng lịch | 0/6 | 6/6 |
| Biết việc nên làm bây giờ | Không | Có, kèm lý do |
| Kiểm thử | 216 | 244, đều đạt |

- 1.000 ngày ngẫu nhiên: không chồng giờ, không mất việc, không trễ hạn mà không báo.
- Câu tiếng Việt: lượt 47 câu mới đầu tiên lộ khoảng một phần tư câu hiểu sai hoặc sót chữ; sau khi sửa, 40 câu khác đạt 39 ngay lần đầu. Cả hai bộ do tôi viết, nên con số này lạc quan hơn đời thật.
- Chạy một ngày rưỡi giả lập trong trình duyệt ở 1366, 1920 và 390: không lỗi, không tràn ngang. Vòng này tìm ra và sửa các lỗi: hạn đã qua làm việc bị kẹt, phiên hôm qua lẫn vào hôm nay, gợi ý vô nghĩa lúc quá giờ khép ngày.
- Bản lưu mới vẫn mở, dùng và lưu được bằng mã main hiện tại.

## 5. Giới hạn còn lại
- Chưa có người thật dùng qua nhiều ngày. Giá trị "Hữu ích" vẫn là **[Giả thuyết]**.
- Chưa chạy trên máy Windows thật. Máy chủ nhỏ trong gói đã chạy với PowerShell 7 trên Linux; tệp `.cmd` chưa được bấm thử.
- Không nhắc hẹn khi trang đã đóng. Một dòng có hai khoảng giờ chỉ hiểu khoảng đầu. Chưa hiểu "hằng tháng".
- Việc không ghi thời lượng được đoán 30 phút và có chữ "chừng".
- Khi 12 ô đèn đã sáng hết, việc đang chờ không còn hiện thành đèn tắt.
- Chưa đưa ngôi làng 26/12 và hai câu PR 33 vào, để không chạm việc đang giao riêng.

## 6. Chiến lược dài hạn [Ý kiến]
1. **Nền móng (2 tuần).** Anh dùng Dòng ngày thật bảy ngày. Đo: số ngày quay lại, số việc bắt đầu từ nút Bắt đầu, số câu phải sửa. Dưới 4/7 ngày thì sửa trải nghiệm, không thêm tính năng.
2. **Thế giới (tiếp theo).** Đưa làng Tân Sinh 26/12 vào nguồn theo từng cảnh, có kiểm thử, thay vì ghép cả gói.
3. **Văn Đạo.** Chương truyện và Hồi Âm dùng dữ kiện thật của ngày (việc đã giữ, việc đã để ngỏ), không suy diễn cảm xúc.
4. **Thiên Cơ.** Bắt đầu từ nhịp thật đã có trong bản này (tỷ lệ ước tính và thực tế, chỉ dùng khi người chơi bật). AI bên ngoài chỉ đến sau, luôn là đề nghị.

## 7. Điều hành và liên tục giữa các phiên
- Một sổ trạng thái trong git (`docs/TIEP-QUAN.md`), ghi đè chứ không nối dài. Issue chỉ dành cho quyết định của anh.
- Mỗi nhánh sống tối đa một tuần: gộp hoặc đóng. Không giao thành quả bằng gói không có commit.
- Mỗi phiên trả lời ba câu: người chơi làm được gì mới, bằng chứng nào, còn gì chưa chắc.
