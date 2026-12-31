# Lời trong luồng Khế Ước Tuần

Người nói: **Trưởng làng An** — "người gìn giữ văn khế của thôn" (`game/encounter-data.js:28` trên `main`), đứng ở điểm `elder`. Xưng *ta – ngươi* như thoại NPC hiện có. Ba câu đánh dấu `[mã]` là chuỗi `khe-uoc.js` trả về nguyên văn (có test kiểm khớp); ba câu còn lại do giao diện hiển thị.

Nguyên tắc chung cho cả sáu câu: nói về **việc và cách làm**, không nói về con người; không dùng thuật ngữ học thuật; câu nào có lựa chọn đều kết bằng quyền tự quyết của người chơi.

| # | Lúc | Lời |
|---|---|---|
| 1 | **Lập** khế ước | "Văn khế này do chính tay ngươi viết, ta chỉ giữ hộ. Bảy ngày tới, hễ gặp dấu hẹn thì nhấc tay một nhịp là đủ — muốn sửa lúc nào, cứ ghé ta." |
| 2 | **Đổi** cách / đổi lịch | "Sửa văn khế cho vừa với đường đi là việc của người định đi xa. Ta chép lại rồi — từ giờ cứ theo câu mới." |
| 3 | **Xin bỏ** hẳn | "Được. Văn khế tạm cất lên kệ, từ giờ không ai nhắc ngươi nữa. Ta chỉ giữ nó thêm {gio} giờ rồi mới gạch — khi ấy vẫn muốn bỏ thì cứ bỏ, công sức đã làm vẫn còn nguyên. Còn nếu chỉ muốn đổi cách, ngươi đổi được ngay bây giờ." |
| 4 | **Trượt lần đầu** `[mã]` | "Một nhịp lỡ không làm mất con đường. Lời hẹn vẫn còn nguyên; lần tới gặp dấu hẹn, cứ nhấc tay một nhịp nhỏ là đủ." |
| 5 | **Trượt lần ba** `[mã]` | "Ba lần dấu hẹn qua mà tay chưa kịp nhấc — có lẽ cách làm chưa vừa với ngươi, chứ không phải ngươi chưa đủ. Muốn thu bước đầu nhỏ lại, hay đổi sang một dấu hẹn khác? Giữ hay đổi, quyền vẫn ở ngươi." |
| 6 | **Quay lại sau một tuần vắng** `[mã]` | "Bảy ngày vắng, lời hẹn vẫn nằm đây chờ, không hề hao. Coi như hôm nay là một tuần mới — giữ câu cũ, hay viết lại cho vừa với lúc này?" |

Câu phụ (không thuộc sáu câu bắt buộc), `[mã]` — khi dấu hẹn mơ hồ lúc lập, chỉ gợi chứ không chặn:
"Chữ "lúc rảnh" dễ trôi qua lắm. Thử gắn vào một việc chắc chắn có trong ngày — vừa ăn tối xong, vừa ngồi vào bàn — dấu hẹn sẽ tự gọi ngươi."

Ghi chú: `{gio}` = Khoảng Lắng người chơi đã chọn lúc lập (6–18, mặc định 6). Câu 3 cố ý không nhắc lại lý do cũ của người chơi (mô-đun không lưu lý do) và không hỏi "vì sao" — chỉ mở hai lối, cả hai đều thật.
