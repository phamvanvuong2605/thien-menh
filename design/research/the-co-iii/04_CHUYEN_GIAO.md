# Chuyển giao

Không nhánh nào của công trình khác bị sửa. Mọi điều dưới đây là đề nghị.

## Cho công trình dựng thế giới (Hóa Đạo và các bản kế tiếp)

**Nhận gì.** `lab/the-co-iii/engine/the.js`, chừng 90 dòng, không phụ thuộc gì. Nó chỉ cần hai hàm từ thế giới của bạn:

```js
chay(viec, mam, rung = 0) // → { cuoi }: chạy trọn một quãng với danh sách việc đã xảy ra
xep(cuoi)                 // → { tênMặt: 'hạng' }: gọi tên kết cục
khac(cuoiA, cuoiB)        // tùy chọn → những mặt khác nhau *rõ*, để khỏi kể chuyện suýt soát
```

**Điều kiện.** Cùng đầu vào thì cùng kết quả. May rủi rút theo *mầm, thời điểm, loại việc* (xem hàm `so` trong `tay-linh.js`), không rút tuần tự từ một dòng số chung. `rung` là số thứ tự của một phiên bản mà hoàn cảnh xê dịch chút ít.

**Muốn có Kiến Cơ thì dựng bốn thứ.** Xem `khuc-quanh.js`, chừng 65 dòng.
1. *Một cái cửa*: điều đáng mong chỉ tới khi đủ điều kiện, không cộng dồn dần.
2. *Điều kiện cần thời gian*: tới lúc cần mới làm thì đã muộn.
3. *Vài lời giải đều hợp lý, chỉ một cái đúng, và mỗi thung lũng mỗi khác*: để không ai thuộc lòng được cách làm, và lần hỏng nào cũng cho biết thêm.
4. *Một ngả không ai trong thế giới nhắc tới*, chỉ có dấu hiệu cho người để ý. Nhân vật tính hộ người chơi thì người chơi chỉ còn việc chọn tin ai.

**Bốn nguyên tắc khi kể.**
1. Đừng để nhân vật biết luật thật. Cho họ điều mình tin và quyền đổi ý.
2. Khi kể việc của người chơi đã đổi thế giới, hãy chạy lại mà thiếu việc ấy. Chưa kiểm thì chỉ kể việc, đừng kể công.
3. Điều kiện nào thế giới tính tới thì hình phải cho thấy, và hết tác dụng thì phải báo.
4. Chỉ kể khi khác nhau rõ. Lệch một hai điểm qua vạch mà gọi là bước ngoặt thì người chơi mở nhánh kia ra sẽ thấy y hệt.

**Chi phí.** Khúc suối không tác động ngược lên thung lũng nên chạy lại rất rẻ. Với một thế giới dính nhau chặt như thung lũng ban đầu, tìm bước ngoặt trong bốn việc mất 0,3 giây, xét rộng hơn thì tới vài giây.

## Cho Thiên Cơ

- Thiên Cơ có thể dùng năng lực này khi nói về **thế giới**, như kể lại một năm trong thung lũng. Không cần AI.
- Khi nói về **đời người chơi**, giữ quy tắc: không câu nào có dạng "nhờ bạn làm A nên được B".
- Phần AI đọc sổ của vòng II **chưa được duyệt** và không nằm trong chuyển giao này.

## Cho Kiến Mệnh

- Kiến Mệnh không nên tính "điểm đòn bẩy" của đời người chơi. Thiên Mệnh không biết luật của đời một người và không chạy lại được để kiểm. Chỗ đòn bẩy lại hiếm, nên lúc nào cũng chỉ ra một chỗ là bịa.
- Điều đáng nghiên cứu: khi người chơi nghĩ mình hết lối, có khi chỉ là lời giải đang tin đã che mất lối. Câu hỏi có ích lúc ấy là "còn cách hiểu nào khác không", không phải lời khuyên phải làm gì. Đây là gợi ý, chưa thử trên người thật.
- Nếu cần chỗ tập Kiến Cơ, hãy để người chơi tập trong thế giới, nơi có câu trả lời thật. Trò chơi không suy từ đó ra người chơi đã trưởng thành (GAME_VISION mục 4).

## Phiếu riêng cho Dòng ngày

Theo quyết định của chủ dự án, đây là **cải tiến riêng biệt**, không thuộc công trình III.

- **Nơi:** mục "Còn từ hôm trước", nhánh `claude/pensive-brown-4mxjs7`, tệp `ui/dong-ngay.js`.
- **Việc:** hàng việc sót hiện ghi định làm hôm nào mà không ghi hạn. Nếu hạn là hôm nay hoặc mai thì ghi thêm *Hôm nay là hạn* hoặc *Mai là hạn*, và đưa hàng ấy lên đầu.
- **Không làm:** không thêm câu nhắc, nút, thông báo; không đổi bản lưu.
- **Nghiệm thu:** việc hạn mai nằm trên việc không hạn; việc hạn tuần sau không ghi gì thêm; việc đã quá hạn giữ cách hiển thị hiện có; trước bốn giờ sáng vẫn tính là ngày hôm trước.
- **Căn cứ:** `design/research/the-co-ii/03_KHUNG_VA_KIEN_TRUC.md` và `06_BAN_GIAO.md`.

## Vấn đề đáng nghiên cứu dài hạn

1. **Người chơi có thấy mình đã kiến tạo không?** Hay chỉ thấy mình làm theo lời nhờ? Cần người thật, khi chủ dự án cho phép.
2. **Khi lời giải đúng chưa ai nghĩ ra.** Ở khúc suối, lời giải thật luôn nằm trong ba lẽ của người thôn. Nhận ra "cả ba đều sai" và nghĩ ra lẽ thứ tư là bước khó hơn hẳn, và gần đời thật hơn.
3. **Để ngỏ tới bao giờ.** Để ngỏ mãi thì không ai làm được gì trọn vẹn. Lúc nào nên thôi ngờ mà dốc sức?
4. **Kiến Cơ cho người khác.** Khúc suối chỉ có một điều mong chung. Khi ba người mong ba điều, dọn đường cho người này có thể đóng cửa của người kia.
5. **Khi các bên nhìn trước lẫn nhau.** Thế lực biết mình bị nhìn thì đổi nước. Chưa thử.
6. **Nhân quả trong nhóm lớn.** Bỏ từng việc rồi từng cặp là đủ cho vài việc. Với hàng trăm việc cùng đỡ cho nhau thì chưa có cách rẻ.
