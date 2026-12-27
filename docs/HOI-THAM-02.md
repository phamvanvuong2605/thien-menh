# Hội Thẩm 02 · điều phối chung

**Mục tiêu:** một bản Thiên Mệnh thống nhất để Vương dùng mỗi ngày trong bảy ngày liên tiếp.
**Nhánh:** `integration/hoi-tham-02`. **Nền:** `assessment/claude-01` @ `5fd5fbb`, hợp nhất `assessment/codex-01` @ `b05c46b`. Gốc chung main `8b89d65`.
**Phụ trách:** Claude. **Kiểm định độc lập:** Codex. **Nghiệm thu:** Vương. Main không bị sửa.
**Trạng thái (27/12/2026):** đã hợp nhất Codex 02 (`HOI-THAM-02-1.md`) và sửa năm nhóm lỗi vận hành (`HOI-THAM-02-2.md`). Chờ Codex kiểm lại và Vương dùng thử. Không có khu vực nào đang sửa dở.

## Đã quyết
| Từ đâu | Quyết định |
| --- | --- |
| Claude 01, Dòng ngày | Giữ làm trục chính. |
| Codex 01, "Việc còn dang dở" và kết quả Bế quan theo tên việc | Giữ nguyên. |
| Bộ đọc câu của Claude 01 | Viết lại. |
| Gợi ý "khép ngày muộn hơn" của Claude 01 | Thôi không đề nghị. Chỉ còn sau dòng "Tôi vẫn muốn làm thêm tối nay". |
| PR 33 (lời Thợ rèn), làng 26/12 | Để riêng. Không phục vụ mục tiêu bảy ngày, chờ Vương quyết. |
| Lặp hằng tháng | Chưa làm. Câu có "hằng tháng" được ghi một lần và báo rõ phần chưa hiểu. |

## Lỗi "thứ hai trước 9h"
**Nguyên nhân gốc:** bộ đọc cũ gỡ từng loại cụm theo thứ tự cố định. Giờ hạn không có ngày sát bên thì mặc nhiên là hôm nay, rồi ngày làm bị kéo lùi theo hạn sai đó. Vì thế mọi câu tách ngày khỏi giờ hạn đều hỏng, không riêng hai câu này.
**Cách sửa:** `scan` tìm mọi cụm thời gian trước, `assemble` mới quyết định vai trò. Hạn không phụ thuộc thứ tự chữ.
**Ngày làm:** ngày dính với hạn ("trước 9h thứ hai") là hạn, việc làm được từ hôm nay. Ngày đứng riêng ("Thứ hai gửi hồ sơ trước 9h") là ngày làm. Cả hai có nút đổi sang nghĩa kia.
**Đo trên câu do người chấm độc lập viết, lần chạy đầu, chỉ tính câu rõ nghĩa:**

| Bộ | Bộ đọc cũ | Bộ đọc mới, lần đầu | Sau khi sửa |
| --- | --- | --- | --- |
| 1 · 130 câu | 84/108 | 96/108 | 108/108 |
| 2 · 120 câu, nhiều tiếng miền Nam và viết tắt | 55/94 | 69/94 | 90/94 |
| 3 · 100 câu thường ngày | 62/78 | 74/78 | 78/78 |

Cột giữa mới là con số nói về câu lạ. Người chấm là một mô hình khác, không phải người dùng thật. 275 câu rõ nghĩa nằm trong `tests/cau-doc-lap.json` (bỏ bốn câu: hai câu lặp hằng tháng, hai câu nhãn khác quy ước).

## Luật xếp ngày
- Việc hẹn giờ không tự dời. Việc đã bấm "Làm trước" và việc đang làm không bị hạn của việc khác chen lên; va chạm được nói ra kèm nút.
- "Sáng", "chiều", "tối" là cam kết mềm: giữ trong buổi ấy, dời sau cùng, lỡ buổi thì vẫn có chỗ.
- Giờ nghỉ trưa 12:00 tới 13:00 mặc định, đổi hoặc tắt được. Việc dài có 10 phút nghỉ sau chừng 90 phút. Quãng ngắn này nhường nếu nhờ vậy việc có chỗ hoặc kịp hạn; giờ nghỉ trưa và giờ khép ngày thì không.
- Đổi việc giữa chừng ghi phần đã làm của việc cũ.
- Lịch không bao giờ được lưu. Trường mới, đều tùy chọn: `rest`, `noRest`, `items[id].part`. Bản sao đầu ngày ở `thien-menh.dau-ngay`, tự nhường chỗ khi bộ nhớ đầy.

## Codex cần kiểm định
Nhánh riêng `review/codex-hoi-tham-02`. Ca hỏng ghi: câu hoặc thao tác, thời điểm, kết quả, kết quả mong đợi.
1. Bộ đọc: câu tự viết, nhất là quanh nửa đêm, cuối tháng, cuối năm; đảo thứ tự; câu có hai ngày hoặc hai giờ.
2. `planDay`: có trường hợp nào lựa chọn của người chơi bị đổi mà màn hình không nói?
3. Phiên Bế quan khi đổi việc giữa chừng: phút ghi có thiếu hoặc trùng? Hai tab? Máy ngủ?
4. Bản lưu: mở ở main cũ rồi quay lại; bộ nhớ đầy; bản sao đầu ngày.
5. Chạy `Mo-Thien-Menh.cmd` trên Windows thật. Phía Claude không có Windows để thử.

## Bảy ngày của Vương
Mỗi tối chỉ cần ghi một dòng: hôm nay có lúc nào thấy việc quản lý trở thành thêm việc không, và lúc nào. Câu bị hiểu sai thì chép nguyên văn kèm giờ gõ.
