# Kiến trúc năng lực và giao diện kết nối

## Vòng làm việc

```
khát vọng ─► ai phán quyết? ─► điều kiện ─► nhiều con đường ─► MỘT bước kế
    ▲                              ▲                              │ dấu được/chưa viết trước, rồi khóa
    │                              │                              ▼
    └──── phân định: thực hành → phương pháp → điều kiện → con đường → khát vọng ◄── điều đã xảy ra
```

| Năng lực | Nằm ở | Luật không được phá |
|---|---|---|
| Hỏi *ai hay điều gì phán quyết* | `engine/khung.js` `PHAN` | Bảy loại, không tên ngành. Mỗi loại có điều kiện và ảo giác hay gặp riêng |
| Mở nhiều đường khác lôgic | `PHEP`, `khaiLo()` | Tám phép. Hai đường cùng điều kiện và cùng lời giải thích là một đường |
| Sổ sự kiện | `engine/ban.js` | Chỉ thêm, không sửa. Một sự kiện trái luật thì cả lượt không vào. Dấu được/chưa bắt buộc có trước và khóa |
| Đọc trạng thái | `engine/trang-thai.js` | Đèn chỉ sáng từ mức "Thực tại đáp lại", và phải kể được ai đã đáp lại. Ý muốn và nhịp phải còn đúng sau hai tuần. Chưa làm đủ thì không sinh bằng chứng chống lại phương pháp. Không có phần trăm |
| Chọn bước kế | `engine/buoc.js` | Bước riêng AI đề nghị cho hoàn cảnh này đứng đầu; rồi giá trên khả năng hỏng; hỏi ý muốn trước lần dồn sức đầu tiên. Vừa hẹn mà chưa làm thì không đưa lại y nguyên |
| Phân định năm tầng | `engine/phan-dinh.js` | Không nghi tầng trên khi tầng dưới chưa được xét. Tầng chưa xét thì ghi "chưa xét tới". Nghi con đường khi mượn không được và ba nguyên lý đều hỏng, hoặc khi thứ *chỉ tìm ra được* (có người thật sự cần) đã tìm hai lần không thấy. Nghi khát vọng cần hai buổi nếm thật; chuyện chen ngang không bao giờ bị tính |
| Cầu AI, lần đầu | `loiMoiKhaiLo`, `thamDinhLo` | AI nói tự do trước, bản đồ gọn rút theo sau. Lời AI vào bản đồ trong sương. Lời hứa chắc chắn, đường trùng, điều không đo được bị loại kèm lý do. Người dùng thấy trước những gì sẽ gửi |
| Cầu AI, lần quay lại | `soViet`, `loiMoiSo`, `thamDinhSo` | Gửi kèm cuốn sổ: điều đã hẹn, dấu viết trước, điều thật xảy ra. Việc máy tự dọn không vào sổ. Lời đáp không đổi ngọn đèn nào |
| Giao diện | `app.js`, `ve.js`, `style.css` | Không chứa luật. Một lúc một bước |

Engine thuần: không DOM, không mạng, không đọc đồng hồ, không đụng nhật ký. Có kiểm thử giữ điều này.

## Vai của Kiến Mệnh cạnh AI

Ba vòng chấm mù cho thấy ở **lần gặp đầu**, một AI giỏi trò chuyện tự do hay hơn AI bị ép vào khung. Vì vậy ở lần đầu Kiến Mệnh lùi lại: để AI nói, và chỉ giữ một bản đồ gọn cùng một bước có hai dấu viết trước.

Ở **lần quay lại**, con người thường nhắn một câu theo cảm xúc hôm ấy và bỏ sót điều quan trọng. AI chỉ thấy câu đó. Cuốn sổ là thứ lấp chỗ trống. Kiến Mệnh vì thế là *trí nhớ trung thực* của một hành trình dài, và là chỗ để thực tại lên tiếng. Nó không phải một nhà tư vấn cạnh tranh với AI.

## Ranh giới

- **Thiên Cơ** hiểu người và mở tầm nhìn. Kiến Mệnh không suy đoán tính cách hay tài năng; nó chỉ nhận dấu vết mà người dùng cho phép.
- **Luyện Tâm** xét cảnh giới. Kiến Mệnh không gọi tên cảnh giới nào và không tự thăng ai.
- **Dòng ngày / Chấp Mệnh** xếp lịch. Kiến Mệnh nói *việc nào đáng giữ chỗ nhất và vì sao*, không nói mấy giờ.

## Giao diện (đã viết và kiểm ở `engine/cau-noi.js`, chưa nối vào nhánh nào)

| Hướng | Hàm | Nội dung |
|---|---|---|
| → bản lưu trò chơi | `thanhViec(buoc, s, goal)` | Bản nháp việc `once`, qua được `taskInput` hiện hành, có thể nối vào mục tiêu dài hạn bằng `goal` |
| → Thiên Cơ, kế hoạch ngày | `choThienCo(s, b)` | Bước đang mở, hạn, giờ, cờ `baoVe` khi thuộc đường đang đi |
| ← Thiên Cơ | `nhanSucLam(chi, tc)` | Quỹ giờ đo từ dấu vết, chỉ khi `tc.quyen` là đúng |
| → Luyện Tâm | `choLuyenTam(s)` | Cặp mốc trước/sau của cùng điều kiện, mốc sau từ mức 3 trở lên. Đủ tư cách *nộp*, không kèm kết luận |

## Đề nghị phối hợp (chưa làm, cần chủ dự án quyết)

1. **Tên gọi.** Nhánh TN2 (PR #48) dùng chữ "Kiến Mệnh" cho kế hoạch ngày và lượng sức. Hai nghĩa đang trùng tên. Đề nghị giữ "Kiến Mệnh" cho con đường dài hạn, phần kế hoạch ngày thuộc Dòng ngày hoặc Chấp Mệnh.
2. **Luyện Tâm (PR #76)** yêu cầu mốc T0 khóa trước. Kiến Mệnh đã khóa dấu trước khi làm nên khớp được, nhưng mức 4 của Kiến Mệnh chưa đòi quãng nghỉ 14 ngày. Luyện Tâm cần tự kiểm `cachNgay`.
3. **Khai Nguyên (PR #71)** là nơi hợp lý để đặt cửa vào. Khi nối, bản đồ nên có khóa lưu riêng cạnh bản lưu trò chơi, qua `game/storage.js`, để không phải nâng phiên bản bản lưu.
4. **Phần thưởng.** Không quy đèn sáng ra điểm. Nếu trò chơi muốn đáp lại, hãy đáp lại việc *ghi thật*, kể cả ghi thất bại.
