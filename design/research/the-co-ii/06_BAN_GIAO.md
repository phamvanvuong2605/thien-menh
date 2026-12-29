# Bàn giao: tích hợp, phép thử người thật, bài học

Mọi điều dưới đây là đề xuất. Chưa đụng tới `main`, bản lưu, hay nhánh nào khác.

## 1. Ghép vào Dòng ngày, theo thứ tự nên làm

**Bước 1, nhỏ nhất và chắc nhất: thêm hạn vào mục "Còn từ hôm trước".** Trong `dayBook`, hàng của việc sót chỉ ghi *Định làm thứ 2 4/1*. Nếu hạn là hôm nay hay mai thì ghi thêm *Hôm nay là hạn* hoặc *Mai là hạn* và đưa hàng ấy lên đầu. Chừng ba dòng mã, không cần gì khác của lab này. Phép kiểm mẫu: `satHan` trong `engine/quan.js`.

**Bước 2, nếu chủ dự án thấy đáng: câu *Đà*.** Dưới thẻ "Bây giờ", hoặc hợp hơn là ngay ở trang mục tiêu có số.

**Bước 3, cần quyết định riêng về riêng tư và chi phí: AI đọc sổ.** Đây là chỗ có giá trị nhất.

```
mở sổ        → satHan(s, d)                        {id: 'nay' | 'mai'}
             → quan(s, d, r)                       một câu hoặc null
hiện câu     → r = ghiNoi(r, câu, hôm nay)
bấm nút      → dispatch(…);  r = ghiKet(r, câu.khoa, 'lam' | 'thoi')
sau mỗi việc → r = theoDoi(r, trước, sau, cácDòngVừaGõ);  câu = conDung(s, d, câu, trước)
nhờ AI       → nenHoi → loiMoiAI → soatAI → conDung → duocNoi → daHoi
```

- `conDung` không được bỏ. Thiếu nó, sổ sẽ bảo một việc vừa đánh dấu xong là chưa xong. Bản trước của chúng tôi mắc đúng lỗi ấy.
- `r` là **sổ riêng**, khóa lưu riêng, khoảng vài KB. Không nằm trong bản lưu trò chơi: không cần chuyển đổi phiên bản, xóa đi thì game vẫn nguyên. Khi tích hợp cần thêm nó vào chỗ xóa dữ liệu của trò chơi, để người chơi xóa là xóa hết. Bước 1 không cần tới nó.

**Điều phát hiện về Dòng ngày, xin nhánh ấy xem** (`3b68f03`, tôi không sửa):
1. "chờ 5 ngày làm việc" bị đọc thành việc lặp vào các ngày làm việc.
2. Ngày trong dòng bị cắt khỏi tên việc và không giữ dòng gốc. Ai muốn đọc lại câu người chơi gõ thì phải tự lưu.
3. `dayMove` ghi đè ngày cũ, không để dấu. Không tầng nào biết một việc đã dời mấy lần.
4. Đích của mục tiêu bị khóa sau buổi ghi đầu tiên, chỉ đổi được hạn. Lời khuyên "thu nhỏ đích" vì thế là lời khuyên không làm được.
5. Bộ đọc cắt chữ "từ", "hạn" ngay cả khi nó thuộc tên việc: "Từ vựng 600 từ hạn cuối tháng" thành "Từ vựng 600", "đáo hạn" thành "đáo".
6. Tiến độ chỉ nhận số nguyên. Người chạy bộ ghi 3,5 km sẽ bị từ chối; ba trên mười sáu người trong sổ G–J gặp đúng chỗ này.

**Lab dựa vào một nhánh khác.** Kiểm thử lấy Dòng ngày từ `claude/pensive-brown-4mxjs7` tại `3b68f03`. Trên bản tải nông như của CI, bài tự bỏ qua và báo lý do, nên CI xanh *không* có nghĩa là lab đã được kiểm. Khi Dòng ngày vào `main`, đổi SHA trong `lay-nen.mjs` rồi chạy lại hết. Nếu nhánh kia bị xóa trước đó, tệp nguyên mẫu đã ghép vẫn mở được nhưng không ghép lại được.

## 2. Các công trình khác

| Công trình | Nhận gì | Cần gì từ họ |
|---|---|---|
| **Thiên Cơ** | Khuôn "AI nói, máy soát": `loiMoiAI`, `soatAI`, trần lượt nói. Ba câu tự hỏi, **chỉ khi dùng mô hình nhỏ**. Bộ đề K–L để thử mô hình mới | Nơi gọi mô hình, sự đồng ý của người chơi, trần chi phí |
| **Kiến Mệnh** | Đừng hỏi điều sổ đã biết. Nếu phải hỏi, chỉ hỏi khi hai đáp án dẫn tới hai việc khác nhau | Không |
| **Truyền Đạo** | Một câu có bằng chứng tại chỗ hơn một bài giảng. Kể kết cục, để người tự rút ý | Không |
| **Luyện Tâm** | Tạo Cơ theo nghĩa sâu thuộc về đây: năng lực, quan hệ, sự chuẩn bị kéo dài. Đừng chen lời vào lúc người ta vừa quyết định buông | LT-09 đã nói đúng rằng dự đoán đúng chưa chắc có giá trị |
| **Chiêm Cốt** | *Đà* nói đúng khuôn của họ: "giữ nhịp mười ngày qua thì…", không nói "sẽ" | Không |

## 3. Phép thử người thật

Đề cương vòng I vẫn khóa và vẫn tạm hoãn. Đề xuất **không chạy lại nó**, vì nó thử năm câu hỏi mà vòng II đã bỏ. Nếu chủ dự án muốn thử trên người, câu cần thử nay đã khác:

> Người dùng sổ như thường trong ba tuần. Trong những câu sổ tự nói, bao nhiêu câu họ thấy đáng, và họ có tắt nó không?

- **Ai:** 10 tới 12 người đang tự dùng một cuốn sổ việc. Đủ để biết câu nào chướng, không đủ để nói nó giúp ai.
- **Đo ngay tại chỗ:** nút của câu ("làm" hay "Thôi"), không phiếu, không khảo sát. Cuối ba tuần hỏi miệng một câu: "Có câu nào làm bạn đổi điều gì không?"
- **Giữ lại một nửa:** với mỗi lần đủ điều kiện nói, tung đồng xu để nói hoặc ghi thầm là đã im. So tỉ lệ việc xong đúng hạn giữa hai bên. Đây là cách rẻ nhất để biết câu nói có làm gì không, hay việc ấy đằng nào cũng xong.
- **Ngưỡng đề nghị:** dưới 50% câu được bấm "làm", hoặc từ 3 người trở lên tắt đi: dừng.
- **Chưa mời ai.** Cần chủ dự án duyệt trước, vì có dữ liệu cá nhân thật.

## 4. Bài học chế tác

Cho Kiến Mệnh, Thiên Cơ, Truyền Đạo, Luyện Tâm và ai làm tiếp.

1. **Trước khi thêm một tiếng nói, xem màn hình đang thiếu chữ gì.** Chúng tôi dựng cả một con mắt để nhắc việc sát hạn. Hóa ra hàng ấy đã có sẵn, chỉ thiếu ba chữ "mai là hạn".
2. **Phức tạp là việc của máy.** Hỏi người chơi để máy hiểu là đẩy việc sang họ. Ba công trình vấp cùng một biểu mẫu trước khi nhận ra.
3. **Xem người ta thật sự viết gì trước khi dựng máy đọc.** Bản 2 giả định người ta ghi sẵn khoảng chờ. 963 dòng đời thường không có dòng nào.
4. **Luật bắt được mặt chữ, không bắt được nghĩa.** Khi mỗi luật mới chỉ cứu được cảnh đã thấy, hãy dừng thêm luật.
5. **Lời mời hay cho AI nhỏ có thể thừa, thậm chí hại cho AI lớn.** Đổi mô hình là phải đo lại.
6. **Tách từng thứ ra mà thử.** Lời mời Thế Cơ thắng, nhưng nó vừa có ba câu hỏi vừa có lời dặn im. Chưa tách thì chưa biết cái nào có công.
7. **Giám khảo AI không soát số học.** Hai giám khảo đã khen một câu tính sai một ngày. Con số phải kiểm bằng phép tính, không bằng cảm nhận.
8. **Một quy tắc rút từ AI rồi chấm bằng AI sẽ luôn đẹp.** 21/21 không có nghĩa gì nhiều.
9. **Đã ngoài tầm thì đừng nêu con số.** Nó đúng mà chỉ làm nản. Nói lúc phần cần thêm còn nhỏ.
10. **Câu đã hiện phải biết tự rút** khi điều nó nói không còn đúng.
11. **Nút bấm là lời hứa.** Mỗi nút phải thử bằng bộ máy thật.
12. **Đồng ý phải gắn với đúng thứ được đồng ý.** Cho AI đọc sổ mẫu không phải là cho đọc sổ thật.
13. **Để người khác đánh đổ mình trước khi viết kết luận.** Ba phiên phản biện độc lập tìm ra lỗi mà 14 bài kiểm thử và hai vòng chấm mù đều bỏ qua.
