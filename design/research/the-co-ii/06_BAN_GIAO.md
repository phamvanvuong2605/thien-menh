# Bàn giao: tích hợp, phép thử người thật, bài học

Mọi điều dưới đây là đề xuất. Chưa đụng tới `main`, bản lưu, hay nhánh nào khác.

## 1. Ghép vào Dòng ngày

Chỗ ghép duy nhất: dưới `.day-now` trong `dayBook`, đúng như `lab/the-co-ii/trang/trang.js` đang làm.

```
mở sổ        → quan(s, d, r)                      một câu hoặc null
hiện câu     → r = ghiNoi(r, câu, hôm nay)
bấm nút      → dispatch(nút.lenh);  r = ghiKet(r, câu.khoa, 'lam' | 'thoi')
sau mỗi việc → r = theoDoi(r, trước, sau, cácDòngVừaGõ)
```

- `r` là **sổ riêng**, khóa lưu riêng, khoảng vài KB. Không nằm trong bản lưu trò chơi: không cần chuyển đổi phiên bản, xóa đi thì game vẫn nguyên. Khi tích hợp cần thêm nó vào chỗ xóa dữ liệu của trò chơi, để người chơi xóa là xóa hết.
- Chỉ Tầng 1 là có thể ghép ngay sau khi chủ dự án xem và duyệt giọng. Tầng 3 cần một quyết định riêng về quyền riêng tư và chi phí.
- **Hoàn tác:** nút "Làm hôm nay" dùng `dayMove`, nên lời mời hoàn tác sẵn có của Dòng ngày dùng được luôn.

**Điều phát hiện về Dòng ngày, xin nhánh ấy xem** (`3b68f03`, tôi không sửa):
1. "chờ 5 ngày làm việc" bị đọc thành việc lặp vào các ngày làm việc.
2. Ngày trong dòng bị cắt khỏi tên việc và không giữ dòng gốc. Ai muốn đọc lại câu người chơi gõ thì phải tự lưu.
3. `dayMove` ghi đè ngày cũ, không để dấu. Không tầng nào biết một việc đã dời mấy lần.
4. Đích của mục tiêu bị khóa sau buổi ghi đầu tiên, chỉ đổi được hạn. Lời khuyên "thu nhỏ đích" vì thế là lời khuyên không làm được.
5. Tiến độ chỉ nhận số nguyên. Người chạy bộ ghi 3,5 km sẽ bị từ chối; ba trên mười sáu người trong sổ G–J gặp đúng chỗ này.

**Lab dựa vào một nhánh khác.** Kiểm thử lấy Dòng ngày từ `claude/pensive-brown-4mxjs7` tại `3b68f03`. Trên bản tải nông như của CI, bài tự bỏ qua và báo lý do, nên CI xanh *không* có nghĩa là lab đã được kiểm. Khi Dòng ngày vào `main`, đổi SHA trong `lay-nen.mjs` rồi chạy lại hết. Nếu nhánh kia bị xóa trước đó, tệp nguyên mẫu đã ghép vẫn mở được nhưng không ghép lại được.

## 2. Các công trình khác

| Công trình | Nhận gì | Cần gì từ họ |
|---|---|---|
| **Thiên Cơ** | Khuôn "AI nói, máy soát": `loiMoiAI`, `soatAI`, trần lượt nói. Lời mời ngắn ba câu tự hỏi. Bộ đề K–L để thử mô hình mới | Nơi gọi mô hình, sự đồng ý của người chơi, trần chi phí |
| **Kiến Mệnh** | Đừng hỏi điều sổ đã biết. Nếu phải hỏi, chỉ hỏi khi hai đáp án dẫn tới hai việc khác nhau | Không |
| **Truyền Đạo** | Một câu có bằng chứng tại chỗ hơn một bài giảng. Kể kết cục, để người tự rút ý | Không |
| **Luyện Tâm** | Tạo Cơ theo nghĩa sâu thuộc về đây: năng lực, quan hệ, sự chuẩn bị kéo dài. Đừng chen lời vào lúc người ta vừa quyết định buông | LT-09 đã nói đúng rằng dự đoán đúng chưa chắc có giá trị |
| **Chiêm Cốt** | *Đà* nói đúng khuôn của họ: "cứ đà mười ngày qua thì…", không nói "sẽ" | Không |

## 3. Phép thử người thật

Đề cương vòng I vẫn khóa và vẫn tạm hoãn. Đề xuất **không chạy lại nó**, vì nó thử năm câu hỏi mà vòng II đã bỏ. Nếu chủ dự án muốn thử trên người, câu cần thử nay đã khác:

> Người dùng sổ như thường trong ba tuần. Trong những câu sổ tự nói, bao nhiêu câu họ thấy đáng, và họ có tắt nó không?

- **Ai:** 10 tới 12 người đang tự dùng một cuốn sổ việc. Đủ để biết câu nào chướng, không đủ để nói nó giúp ai.
- **Đo ngay tại chỗ:** nút của câu ("làm" hay "Thôi"), không phiếu, không khảo sát. Cuối ba tuần hỏi miệng một câu: "Có câu nào làm bạn đổi điều gì không?"
- **Giữ lại một nửa:** với mỗi lần đủ điều kiện nói, tung đồng xu để nói hoặc ghi thầm là đã im. So tỉ lệ việc xong đúng hạn giữa hai bên. Đây là cách rẻ nhất để biết câu nói có làm gì không, hay việc ấy đằng nào cũng xong.
- **Ngưỡng đề nghị:** dưới 50% câu được bấm "làm", hoặc từ 3 người trở lên tắt đi: dừng.
- **Chưa mời ai.** Cần chủ dự án duyệt trước, vì có dữ liệu cá nhân thật.

## 4. Bài học chế tác

1. **Phức tạp là việc của máy.** Hỏi người chơi để máy hiểu là đẩy việc sang họ. Ba công trình vấp cùng một biểu mẫu trước khi nhận ra.
2. **Xem người ta thật sự viết gì trước khi dựng máy đọc.** Bản 2 dựa trên giả định rằng người ta ghi khoảng chờ và ngày hẹn. 306 dòng đời thường không có dòng nào.
3. **Đề do mình cài sẽ nói mình đúng.** Cần hai bộ: cảnh có cài điều đáng nói, và sổ đời thường không biết mình đang bị thử.
4. **Luật bắt được mặt chữ, không bắt được nghĩa.** Khi mỗi luật mới chỉ cứu được cảnh đã thấy, hãy dừng thêm luật.
5. **Nhắc điều người ta đã biết là phiền.** Hạn thôi thì chưa đủ. Hạn cộng với kế hoạch đã trượt thì đủ.
6. **Coi chừng góp ý khi người ta vừa quyết định xong.** Chúng tôi tưởng đó là lúc tốt nhất; bảy câu nói lúc ấy thì không câu nào đáng.
7. **Giọng hay không cứu được nhận định rỗng.** Câu "nhắn một câu tối nay là việc ấy đã bắt đầu chạy" nghe êm mà được 0/6.
8. **Nút bấm là lời hứa.** Mỗi nút phải thử bằng bộ máy thật, vì đã có nút mời một việc game không cho làm.
9. **Khóa ngưỡng trước, giữ bản trượt lại.** Hai bản trượt là chỗ học được nhiều nhất.
10. **Đếm số lần nói trên mỗi tuần-người,** không chỉ đếm câu đúng. Một câu đúng mà mỗi ngày nói một lần thì vẫn bị tắt.
