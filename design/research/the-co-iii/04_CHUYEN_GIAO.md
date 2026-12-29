# Chuyển giao

Không nhánh nào của công trình khác bị sửa. Mọi điều dưới đây là đề nghị.

## Cho công trình dựng thế giới (Hóa Đạo và các bản kế tiếp)

**Nhận gì.** `lab/the-co-iii/engine/the.js`, chừng 90 dòng, không phụ thuộc gì. Nó chỉ cần hai hàm từ thế giới của bạn:

```js
chay(viec, mam, rung = 0) // → { cuoi }: chạy trọn một quãng với danh sách việc đã xảy ra
xep(cuoi)                 // → { tênMặt: 'hạng' }: gọi tên kết cục
```

**Điều kiện.** Cùng đầu vào thì cùng kết quả. May rủi rút theo *mầm, thời điểm, loại việc* (xem hàm `so` trong `tay-linh.js`), không rút tuần tự từ một dòng số chung. `rung` là số thứ tự của một phiên bản mà hoàn cảnh xê dịch chút ít.

**Ba nguyên tắc nên giữ, dù có dùng mã hay không.**
1. Đừng để nhân vật biết luật thật. Cho họ điều mình tin và quyền sửa điều đó. Nhân vật hiểu sai mà tính kỹ sẽ gây họa rất "người", và đó là nguồn chuyện.
2. Khi kể việc của người chơi đã đổi thế giới, hãy chạy lại mà thiếu việc ấy. Chưa kiểm thì chỉ kể việc, đừng kể công.
3. Cho phép thế giới nói "năm nay không có bước ngoặt".

**Chi phí.** Một năm ba nhân vật: khoảng 12 ms. Bước ngoặt trong bốn việc: 0,3 giây. Xét thêm trời và mọi việc trái lệ của nhân vật: tới 3,5 giây, nên tính ở luồng riêng. Chi phí tăng theo số việc xét nhân số lần xê dịch.

## Cho Thiên Cơ

- Thiên Cơ có thể dùng năng lực này khi nói về **thế giới**, như kể lại một năm trong thung. Không cần AI.
- Khi nói về **đời người chơi**, giữ quy tắc: không câu nào có dạng "nhờ bạn làm A nên được B".
- Phần AI đọc sổ của vòng II **chưa được duyệt** và không nằm trong chuyển giao này.

## Cho Kiến Mệnh

- Kiến Mệnh không nên tính "điểm đòn bẩy" của đời người chơi. Phép đo cho thấy hiểu sai 30% đã tệ hơn chạm bừa, mà với đời người ta còn hiểu ít hơn thế.
- Điều làm được: giúp người chơi giữ *điều mình đang tin* thành câu, và nhìn lại câu ấy khi đời trả lời khác. Đây là gợi ý, chưa thử.
- Nếu cần một phép tập Kiến Cơ, hãy để người chơi tập trong thế giới, nơi có câu trả lời thật.

## Phiếu riêng cho Dòng ngày

Theo quyết định của chủ dự án, đây là **cải tiến riêng biệt**, không thuộc công trình III.

- **Nơi:** mục "Còn từ hôm trước", nhánh `claude/pensive-brown-4mxjs7`, tệp `ui/dong-ngay.js`.
- **Việc:** hàng việc sót hiện ghi định làm hôm nào mà không ghi hạn. Nếu hạn là hôm nay hoặc mai thì ghi thêm *Hôm nay là hạn* hoặc *Mai là hạn*, và đưa hàng ấy lên đầu.
- **Không làm:** không thêm câu nhắc, nút, thông báo; không đổi bản lưu.
- **Nghiệm thu:** việc hạn mai nằm trên việc không hạn; việc hạn tuần sau không ghi gì thêm; việc đã quá hạn giữ cách hiển thị hiện có; trước bốn giờ sáng vẫn tính là ngày hôm trước.
- **Căn cứ:** `design/research/the-co-ii/03_KHUNG_VA_KIEN_TRUC.md` và `06_BAN_GIAO.md`.

## Vấn đề đáng nghiên cứu dài hạn

1. **Người chơi có thấy khác không?** Tài liệu cho biết người chơi khó nhận ra nhân vật biết nhìn trước. Có thể họ chỉ cảm được qua lời kể và nhánh kia. Cần người thật, khi chủ dự án cho phép.
2. **Nói "không đổi gì" thế nào cho đúng mực.** Câu trung thực này gặp thường xuyên. Nó là lời giải phóng hay lời phủ nhận?
3. **Nhân quả trong nhóm lớn.** Bỏ từng việc rồi từng cặp là đủ cho vài việc. Với hàng trăm việc cùng đỡ cho nhau thì chưa có cách rẻ.
4. **Khi các bên nhìn trước lẫn nhau.** Thế lực biết mình bị nhìn thì đổi nước. Chưa thử.
5. **Dạy cách hiểu đúng.** Nếu hiểu đúng luật là gốc của Kiến Cơ, thì trò chơi giúp người ta sửa điều mình tin nhanh và nhẹ nhàng bằng cách nào? Đây là câu hỏi lớn nhất vòng này để lại.
