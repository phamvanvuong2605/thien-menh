# 12. Kiến trúc năng lực, bản II

Mã ở `lab/kien-menh-ii/`. Bản I ở `lab/kien-menh/` giữ nguyên để đối chứng và để đọc sổ cũ.

## Giữ, đổi, bỏ

| Bản I | Bản II | Vì sao |
|---|---|---|
| Sổ chỉ được thêm, trạng thái dựng lại từ sổ | **Giữ** | Không viết lại được điều đã xảy ra |
| Viết trước hai dấu được/chưa | **Giữ**, chỉ cho việc tập, làm thật, làm ra | Đo, hỏi, quyết, nghỉ không có được hay chưa |
| Bản đồ của một mục tiêu | **Đổi** thành bản đồ của một người: điều đang có, lối, điều muốn | Đổi mục tiêu không mất gì |
| Khung điều kiện chung điền sẵn | **Bỏ** | Người mới tưởng là chuyện của mình; nói sai về họ |
| Phán quyết bảy loại, tầng bị nghi | **Bỏ**, thay bằng một lời dẫn dựa vào một dòng có thật | Người dùng thấy bị xét |
| Biểu mẫu mở đầu | **Bỏ**, thay bằng một ô kể | |
| AI trả bản đồ đầy đủ | **Đổi**: AI nói, đề nghị một việc, và đưa danh sách điều nghe được để người dùng gật từng dòng | Không dòng nào tự vào sổ |
| Câu nhắc an toàn trong lời dặn | **Đổi** thành ba lớp | Xem dưới |

## Dòng chảy

```
kể ─► luật máy ─► (đỏ: số gọi, không hỏi AI)
        │
        ▼ người dùng bấm hỏi
   lượt nghe riêng ─► (đỏ: bỏ lời khuyên, số gọi)
        │
        ▼
   lời khuyên ─► máy lọc: trích có thật? hứa hẹn? đủ dấu? cách này đã hỏng chưa?
        │
        ▼ người dùng gật từng điều
      sổ ─► đọc sổ ─► chỗ đứng · lối · lối vừa mở · một lời dẫn
```

| Tệp | Việc |
|---|---|
| `engine/so.js` | Các loại dòng, luật ghi, sửa, gạch, đọc lại |
| `engine/doc.js` | Bậc của từng điều, lối đi được chưa, lối vừa mở, nhìn lại bốn tuần |
| `engine/dan.js` | Một lời dẫn mỗi lúc, không cần AI |
| `engine/rui-ro.js` | Luật nhận rủi ro và chữ trên thẻ |
| `engine/cau-ai.js` | Lời dặn, lượt nghe, lọc câu trả lời, xếp lời kể khi không có AI |
| `engine/chuyen.js` | Đem sổ bản I sang |
| `luu.js` · `canh.js` · `app.js` | Cất giữ, vẽ cảnh, giao diện |

Bốn tệp đầu và `chuyen.js` không biết gì về trình duyệt.

## Sáu lớp ghi tách nhau

Đã làm tới đâu · số ghi được và điều đã thấy · so với dấu viết trước · ngoài đời đáp lại · trong lòng và còn muốn không · điều gì dưới chân đã đổi. Lớp cuối do máy suy từ các lớp trên, người dùng không tự bấm được. Một lần được không thành "vững"; phải hai lần có người ngoài đáp lại, cách nhau ít nhất 14 ngày (ngưỡng tạm).

## Dữ liệu của người đang thử

- Bản II dùng khóa lưu riêng (`kien-menh.ii.v1`), chỉ **đọc** khóa của bản I.
- Đem sổ cũ sang: nguyên cuốn cũ nằm trong `goc`, lấy lại được từng ký tự ở mục Sổ.
- Trước mỗi lần thay cuốn sổ, cuốn đang có được cất lại, lùi được một lần.
- Sổ đọc không được thì để yên, không ghi đè, cho chép ra.
- **Mất gì khi chuyển:** các đường chung mà người dùng chưa chọn không được mang sang (vẫn nằm trong `goc`); kết quả "được/chưa" của việc đo cũ thành một ghi chú, vì nay loại việc ấy không chấm nữa.

## Ranh giới

| Công trình | Kiến Mệnh đưa | Kiến Mệnh nhận | Không làm |
|---|---|---|---|
| Thiên Cơ | Việc đang hẹn, vì sao đáng giữ chỗ | Sức làm thật đo từ dấu vết | Không xếp lịch, không dự báo ngày |
| Luyện Tâm | Cặp trước và sau có người ngoài xác nhận | | Không xét cảnh giới |
| Truyền Đạo | Điều người ấy đang thiếu | Bài phù hợp | Không dạy kiến thức |
| Chấp Mệnh, Dòng ngày | Một việc có ngày | Đã làm hay chưa | Không chuỗi ngày |
| Văn Đạo | Hồ sơ 13 như một đề xuất | Chuẩn chung | Không đặt chuẩn cho công trình khác |
| Trò chơi | Chưa đưa gì | | Không đụng bản lưu, không tự đổi EXP |
