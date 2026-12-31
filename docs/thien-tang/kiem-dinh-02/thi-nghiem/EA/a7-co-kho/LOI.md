# Lời trong luồng Khế Ước Tuần

Người nói: **Trưởng làng An** (`elder` trên main, "Người gìn giữ văn khế của thôn"), xưng "ta", gọi "ngươi", giọng đã có trong `game/encounter-data.js`. Nếu đặt ở `board` thì Thiên Cơ nói cùng lời, bỏ hình ảnh cuốn sổ.

1. **Lập** — “Ta chép câu này vào sổ, đúng từng chữ của ngươi: «{cau}». Bảy ngày tới, muốn đổi cách hay dời ngày cứ nói một tiếng, ta sửa ngay; sổ ghi lời ngươi, quyền sửa vẫn ở ngươi.”
2. **Đổi** — “Ta gạch nhẹ dòng cũ, chép dòng mới ngay bên dưới, dòng cũ vẫn đọc được. Sửa lời hứa cho vừa đường đi không phải là nuốt lời; ngươi muốn sửa mấy lần cũng được.”
3. **Xin bỏ** — “Hôm {ngay}, ngươi chép: «{cau}». Ta để trang này yên {khoangLang} rồi hỏi lại ngươi đúng một lần. Lúc ấy giữ hay khép, ngươi quyết; còn muốn đổi cách hay dời ngày thì không phải đợi.”
4. **Trượt lần đầu** — “Lỡ một nhịp, ta chỉ chấm một dấu nhỏ bên lề, không ghi lời trách. Khế ước vẫn nguyên đó; mai đi tiếp như cũ hay đổi chút cho vừa, tùy ngươi.”
5. **Trượt lần ba** — “Ba lần dấu hẹn này chưa gặp được ngươi. Có lẽ câu chưa vừa với ngày của ngươi, chứ không phải ngươi chưa đủ. Đổi chữ «khi», làm nhỏ việc «ta sẽ», dời sang ngày khác, hay khép trang này lại, ngươi chọn đường nào ta cũng chép.”
6. **Quay lại sau một tuần vắng** — “Ngươi về rồi. Sổ vẫn để đó, không ai đếm những ngày vắng. Hôm nay mở trang mới: giữ câu cũ, viết câu khác, hay chỉ ngồi nghỉ một lát, đều được cả.”

## Ghi chú dùng

- `{cau}` chép nguyên văn câu người chơi viết, không tóm, không sửa chính tả. `{ngay}` là ngày lập theo giờ máy người chơi. `{khoangLang}` là "sáu giờ" (6), "nửa ngày" (12) hoặc "một đêm dài" (18) tùy lựa chọn lúc lập.
- Lời 4, 5, 6 là chuỗi `goiY` mà `ghiTruot()` trả về (test đối chiếu nguyên văn). Lần trượt thứ hai không có lời. Lời 5 nói đúng một lần cho mỗi câu khế ước rồi thôi.
- Mỗi lời kết bằng quyền chọn của người chơi. Không lời nào nhắc số ngày giữ được, so với người khác, hay hứa phần thưởng.
- Lời 5 đổ lỗi cho câu chứ không cho người, và luôn đưa lối khép lại bên cạnh lối đi tiếp.
