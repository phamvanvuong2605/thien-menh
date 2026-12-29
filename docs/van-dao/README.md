# Văn Đạo · 文道

Hồ sơ sáng tác độc lập cho Thiên Mệnh. Mọi truyện, tên người, tên đất ở đây là **đề xuất**. Chưa có gì là chính sử cho tới khi chủ dự án duyệt.

## Đọc từ đâu

- **Đọc và chơi:** mở `lab/van-dao/index.html` bằng trình duyệt. Một tệp, không cần mạng, không cần máy chủ.
- **Phần thứ nhất:** [Những khám phá](PHAN-MOT-NHUNG-KHAM-PHA.md).
- **Phần thứ hai:** chín tác phẩm dưới đây.
- **Quá trình:** [Tiến độ, quyết định, những lần tự bác bỏ](TIEN-DO.md).

Nếu chỉ có hai mươi phút: đọc *Bay*, rồi đi *Độ* một chuyến.

## Phần thứ hai: Những tác phẩm

| Tác phẩm | Là gì | Tệp |
|---|---|---|
| Mười chín vết | Truyện ngắn. Kiếm phổ duy nhất còn lại nằm trên mình kẻ thua | [01](tac-pham/01-MUOI-CHIN-VET.md) |
| Cháo lươn | Độc thoại của ông hàng cháo có vợ là kiếm tiên | [02](tac-pham/02-CHAO-LUON.md) |
| Dấu chấm | Truyện bằng công văn giữa Thổ Địa và Ty Sổ Bộ | [03](tac-pham/03-DAU-CHAM.md) |
| Mười hai chuyện nghe lỏm | Chuyện lạ rất ngắn, mỗi chuyện chừng một phút | [04](tac-pham/04-DI-VAN.md) |
| Nhát kiếm chưa tới | Truyện dài. Trấn nhỏ sống dưới nhát chém rơi ba trăm bốn mươi năm | [05](tac-pham/05-NHAT-KIEM-CHUA-TOI.md) |
| Bay | Truyện ngắn, lạnh. Hai chị em, một suất học bay | [06](tac-pham/06-BAY.md) |
| Người ở lại | Truyện ngắn, lạnh. Người đàn ông tưởng mình đã chọn vợ con | [07](tac-pham/07-NGUOI-O-LAI.md) |
| Độ | Truyện tương tác. Chuyến đò đêm có một người sắp bị trời đánh | `lab/van-dao/nguon/do.js` |
| Tức Kinh | Kinh chín tiết, bốn người viết lề, còn chỗ cho người đọc | `lab/van-dao/nguon/tuc-kinh.js` |

## Phòng trải nghiệm

```
node lab/van-dao/xay.mjs          dựng lại index.html từ nguồn
node lab/van-dao/kiem-tra.cjs     kiểm tra bằng Chromium, chừng 15 giây
```

- Không đọc, không ghi bản lưu của game. *Tức Kinh* dùng một khóa `localStorage` riêng (`van-dao:tuc-kinh:le`), chỉ chứa lời người đọc tự viết. *Độ* dùng `sessionStorage`, đóng thẻ là hết.
- Lời viết vào lề không được phân tích, không chấm, không gửi đi đâu. Sửa, xóa, chép ra được. Theo đúng quyền im lặng, quyền xóa và quyền mang đi trong GAME_VISION.
- *Độ* không báo điểm và không gọi kết nào là xấu.
- Hình vẽ là SVG viết tay cho dự án. Phông là Noto Serif đã có sẵn trong `assets/fonts` (giấy phép OFL đi kèm). Không dùng tài sản ngoài, không có âm thanh.

## Nếu muốn đưa vào game

Chưa việc nào dưới đây được làm. Đây là gợi ý để người phụ trách từng phần cân nhắc.

| Tác phẩm | Chỗ hợp | Cần gì |
|---|---|---|
| Tức Kinh | Tàng Kinh Các. Mỗi tiết mở theo kỳ, lề của người chơi là của họ | Đưa khóa lưu vào `game/storage.js`, có chuyển đổi bản lưu cũ, có xuất và xóa |
| Mười hai chuyện nghe lỏm | Lời người qua đường, mỗi lần một chuyện, đã nghe thì không lặp ngay | Chỉ cần danh sách và dấu “đã nghe” |
| Độ | Một kỳ ngộ hiếm, đi được một lần mỗi quãng dài, không thưởng chỉ số | `do.js` độc lập với DOM, nhúng được ngay. Đề nghị không gắn phần thưởng: có thưởng thì người chơi sẽ tra cách cứu bà Tám |
| Bay | Đọc lúc lên đại cảnh giới, khi người chơi vừa được bay | Không cần tương tác |
| Nhát kiếm chưa tới | Một vùng đất. Vệt trắng nhìn thấy được từ xa, nhiều tháng trước khi tới nơi | Quyết định chính sử lớn, xin chủ dự án |
| Mười chín vết, Cháo lươn, Người ở lại, Dấu chấm | Sách đọc trong game | Không |

**Chỗ có thể đụng chính sử:** các bậc tu hành trong từng truyện (*Nặng, Nhẹ, Lặng, Không*; kết anh; độ kiếp ba tiếng sét) không khớp với nhau và chưa khớp với cảnh giới của game. Tôi để nguyên vì mỗi truyện cần luật riêng. Nếu truyện nào được nhận, phải quy về một hệ.

## Gửi các phiên làm việc khác

- Phiên viết truyện hoặc đối thoại: đọc mục 1, 2 và 6 của Phần thứ nhất trước khi thêm nhân vật mới. Đề nghị cụ thể là đừng thêm “người giữ…” nào nữa.
- Phiên làm Nhất Niệm hoặc Ngộ Đạo: *Tức Kinh* tiết bốn (giận thì hơi ngắn) và tiết sáu (bỏ mười năm, hôm sau ngồi lại) có thể dùng làm lời kinh cho buổi tập, nếu chủ dự án đồng ý.
- Nhánh này chỉ thêm tệp trong `docs/van-dao/` và `lab/van-dao/`. Gộp vào sẽ không xung đột với nhánh nào.

## Những điều chưa biết

- **Chưa có người thật nào đọc.** Mọi nhận xét “đọc lạnh” là của tác nhân máy không được xem lời giải thích. Chúng bắt được lỗi, nhưng không cảm động thay người được.
- Chưa thử trên điện thoại thật, chưa thử trình đọc màn hình. Chỉ thử Chromium ở khổ 1200 và 390 điểm ảnh, nền sáng và tối, chuột và bàn phím.
- Chưa mở được trang gốc của phần lớn nguồn tham khảo; xem mục 9 của Phần thứ nhất.

## Câu hỏi cho chủ dự án

1. Truyện nào nên có thật trong thế giới Thiên Mệnh, truyện nào chỉ nên là sách người ta kể nhau trong đó?
2. *Bay* và *Người ở lại* không tha thứ cho ai. Thiên Mệnh có chỗ cho loại truyện ấy không?
