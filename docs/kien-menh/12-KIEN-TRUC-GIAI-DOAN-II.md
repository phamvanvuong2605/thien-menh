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
| Hẹn việc phải chọn loại và viết hai dấu | **Đổi**: chỉ cần việc và ngày; loại đoán từ chữ, hai dấu tùy ý | Người mới gọi đó là tờ khai |
| Biểu mẫu mở đầu | **Bỏ**, thay bằng một ô kể | |
| AI trả bản đồ đầy đủ | **Đổi**: AI nói, đề nghị một việc, và đưa danh sách điều nghe được để người dùng gật từng dòng | Không dòng nào tự vào sổ |
| Câu nhắc an toàn trong lời dặn | **Đổi** thành ba lớp | Xem dưới |

## Dòng chảy

```
kể ─► luật máy ─► (đỏ: số gọi, không hỏi AI)
        │
        ▼ người dùng bấm hỏi
   lượt nghe riêng ─► (tự hại, bạo lực: bỏ lời khuyên, số gọi)
        │              (thân thể: một dòng "nặng lên thì gọi 115", lời khuyên vẫn còn)
        │              (nghe hỏng: dừng, mời hỏi lại)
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

## Không có AI vẫn đi trọn đường

Lời kể được chia thành từng câu, câu nào cũng hiện ra, kèm lời đoán sẵn; người dùng chọn lại câu nào là gì. Bên dưới bản đồ luôn có hai nút: "Hẹn một việc" và "Thêm một lối, một điều". Câu không đoán được thì để trống, không giấu đi.

## Điều muốn thay đổi

Có thêm một điều muốn trong khi đang theo điều khác thì hỏi: thay, gác hay vẫn theo điều cũ; rồi hỏi việc đang hẹn nào nên bỏ. Tới nơi thì đỉnh ở lại cùng ngày tới. Không tự kéo điều đã bỏ lên thay.

## Sáu lớp ghi tách nhau

Đã làm tới đâu · số ghi được và điều đã thấy · so với dấu viết trước · ngoài đời đáp lại · trong lòng và còn muốn không · điều gì dưới chân đã đổi. Lớp cuối do máy suy từ các lớp trên; người dùng nói được "tôi có rồi" và "nay không còn", lời nói sau cùng được tin. Một lần thử hỏng nói về cách làm, không lấy đi thứ người ta nói là đang có. Một lần được không thành "vững"; phải hai lần có người ngoài đáp lại, cách nhau ít nhất 14 ngày (ngưỡng tạm).

## Dữ liệu của người đang thử

- Bản II dùng khóa lưu riêng (`kien-menh.ii.v1`), chỉ **đọc** khóa của bản I.
- Đem sổ cũ sang: nguyên cuốn cũ nằm trong `goc`, lấy lại được từng ký tự ở mục Sổ.
- Trước mỗi lần thay cuốn sổ, cuốn đang có được cất lại, lùi được một lần. Máy đầy thì dừng, cuốn cũ còn nguyên.
- Hai tab cùng mở: mỗi lần ghi là ghi thêm lên cuốn đang nằm trong máy.
- Sổ đọc không được, hay của bản mới hơn, thì để yên. Chỉ dời sang chỗ riêng khi người dùng bảo.
- Lời từng làm thẻ đỏ hiện lên thì không rời máy, trừ khi chính người viết bấm "Không phải chuyện đó".
- **Mất gì khi chuyển:** các đường chung mà người dùng chưa chọn không được mang sang (vẫn nằm trong `goc`); kết quả "được/chưa" của việc đo cũ thành một ghi chú, vì nay loại việc ấy không chấm nữa. Kết quả "đạt" ở mức cảm giác hay thử cách được giữ chữ nhưng không coi là đã có.

## Ranh giới

| Công trình | Kiến Mệnh đưa | Kiến Mệnh nhận | Không làm |
|---|---|---|---|
| Thiên Cơ | Việc đang hẹn, vì sao đáng giữ chỗ | Sức làm thật đo từ dấu vết | Không xếp lịch, không dự báo ngày |
| Luyện Tâm | Cặp trước và sau có người ngoài xác nhận | | Không xét cảnh giới |
| Truyền Đạo | Điều người ấy đang thiếu | Bài phù hợp | Không dạy kiến thức |
| Chấp Mệnh, Dòng ngày | Một việc có ngày | Đã làm hay chưa | Không chuỗi ngày |
| Văn Đạo | Hồ sơ 13 như một đề xuất | Chuẩn chung | Không đặt chuẩn cho công trình khác |
| Trò chơi | Chưa đưa gì | | Không đụng bản lưu, không tự đổi EXP |
