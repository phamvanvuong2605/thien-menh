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
| Hỏi *ai hay điều gì phán quyết* | `engine/khung.js` `PHAN` | Sáu loại, không tên ngành. Mỗi loại có điều kiện và ảo giác hay gặp riêng |
| Mở nhiều đường khác lôgic | `PHEP`, `khaiLo()` | Tám phép. Hai đường cùng bộ điều kiện là một đường |
| Sổ sự kiện | `engine/ban.js` | Chỉ thêm, không sửa. Một sự kiện trái luật thì cả lượt không vào. Dấu được/chưa bắt buộc có trước và khóa |
| Đọc trạng thái | `engine/trang-thai.js` | Đèn chỉ sáng từ mức "Thực tại đáp lại". Chưa làm đủ thì không sinh bằng chứng chống lại phương pháp. Không có phần trăm |
| Chọn bước kế | `engine/buoc.js` | Hỏi ý muốn trước; rồi giá trên khả năng hỏng; nền đủ thì thôi, dồn cho mũi nhọn |
| Phân định năm tầng | `engine/phan-dinh.js` | Không nghi tầng trên khi tầng dưới chưa được xét. Nghi con đường chỉ khi mượn không được và ba nguyên lý đều hỏng |
| Cầu AI | `engine/cau-ai.js` | Lời AI vào bản đồ trong sương. Lời hứa chắc chắn, đường trùng, điều không đo được bị loại kèm lý do. Người dùng thấy trước những gì sẽ gửi |
| Giao diện | `app.js`, `ve.js`, `style.css` | Không chứa luật. Một lúc một bước |

Engine thuần: không DOM, không mạng, không đọc đồng hồ, không đụng nhật ký. Có kiểm thử giữ điều này.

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
