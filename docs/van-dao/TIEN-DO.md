# Văn Đạo · Tiến độ và quyết định

Nhánh `claude/modest-cori-9m8j5s`, tách từ `main` 8b89d65. Chỉ thêm tệp trong `docs/van-dao/` và `lab/van-dao/`. Không sửa mã game, không sửa `main`, không sửa nhánh khác. Mọi sáng tác là đề xuất, chưa phải chính sử.

## Giai đoạn

| | Việc | Kết quả |
|---|---|---|
| 1 | Đọc kho, tìm nguồn, đo văn hiện có | Xong. Xem Phần thứ nhất, mục 1 tới 3 |
| 2 | Bản đầu của bảy tác phẩm | Xong |
| 3 | Đọc lạnh vòng một | Ba người đọc máy, hai báo cáo đầy đủ, một bị ngắt vì hết hạn mức |
| 4 | Viết lại | *Nhát kiếm chưa tới* viết lại từ mục 5; năm chuyện trong *Mười hai chuyện* bị bỏ và thay; phần sau của *Độ* thiết kế lại; thêm *Bay* và *Người ở lại* |
| 5 | Phòng trải nghiệm | Chạy được, kiểm tra tự động |
| 6 | Đọc lạnh vòng hai, sửa lần cuối | Xem cuối tệp |
| 7 | Khám phá và bàn giao | Xong |

## Tự cấm lúc đầu

Rút từ `game/truyen-content.js`, bản Tiểu Duyên và các nhận xét S5 trong hồ sơ bàn giao.

- Không có nhân vật mà nghề là “giữ” một thứ gì đó.
- Không mượn trà, đèn, giếng, vạch đếm, trang giấy rách làm nơi chứa ý nghĩa.
- Không kết bằng một người im lặng quay lại làm việc.
- Không để “người ấy không trả lời” thay cho tính cách.
- Nhân vật phải muốn một điều gì, và phải biết cãi, thèm, ghen, khoác lác, cười.
- Yếu tố tiên hiệp phải gánh truyện.

## Thêm sau vòng một

- Không để cái vặt vãnh lúc nào cũng thắng cái siêu phàm. Đó là khuôn tôi tự tạo ra.
- Phải có truyện khiến người đọc thèm bay.
- Phải có cái ác nói có lý.
- Trong truyện tương tác, điều người chơi thấy phải đổi được kết cục.

## Những thứ đã viết rồi bỏ

*Khấn nhầm, Đôi giày đặt trước, Lấy núi, Áo lông vũ* (một câu đùa kéo dài hoặc quá ngọt). Bản vui của *Con đường ngắn*, thay bằng bản ác. Đứa bé đeo mặt nạ đẩy ghế mời Kiếm Nương ngồi (cú sau giết cú trước). Danh sách chữ dễ lẫn trong *Dấu chấm*. Bản *Độ* mà bà Tám lúc nào cũng sống. Tất cả còn trong lịch sử git, lần ghi 789e1af.

## Bằng chứng kiểm thử

- `npm test`: 216/216 đạt sau `npm ci`. `npm run check:build`: 335 tệp khớp nguồn. Game không đổi.
- `node lab/van-dao/kiem-tra.cjs`: đi hết 12.832 trạng thái khác nhau của *Độ* (nhiều hơn trước vì phần sau nay nhớ thêm người chơi đã ngồi thúng hay chưa, đã nghe gì), tới đủ 18 kết, không có chỗ cụt; tải lại giữa chừng không mất chỗ; *Tức Kinh* viết, sửa, xóa, tải lại đúng, ký tự HTML không chạy; không tràn ngang ở 390 và 1200; không gọi mạng; bàn phím tới được chỗ ngồi.
- Đã nhìn bằng mắt ảnh chụp trang đầu, *Độ* (đêm, sét, đò chìm, sáng), *Tức Kinh*, *Dấu chấm*, trang đọc.
- Mô phỏng bấm ngẫu nhiên qua cả 625 cách ngồi: bà Tám sống 44,9%, chết 37,8%, đò chìm 17,3%. 72 cách ngồi không cho câu nào để nói lúc thúng ra xa và cũng không có cách giữ bà lại đò; ở đó vẫn cứu được bà bằng cách tới đứng cạnh Lý Trường Phong.

## Vòng đọc lạnh thứ hai

Hai người đọc máy mới: một phê bình (đọc cả chín, lần theo năm chuyến *Độ*), một biên tập (soát câu, số học, tật lặp).

**Đã sửa**

- *Nhát kiếm chưa tới*: cảnh cao trào làm ngược luật thời gian của chính truyện. Viết lại chương 11: lên gần nàng, ông thấy cả trấn vụt qua thành một sợi sáng, và hai hơi thở của ông là một canh giờ cho hai vạn người chạy. Lần bay ở Hạn Hải nay mất ba mươi năm. Bớt vĩ thanh.
- *Độ*: người ngồi trong thúng cùng bà không còn bị bảo là “trong thúng không có ai”. Phong chỉ trách người đã nghe anh ta kể. Ai đã nghe chuyện ông sư thì nói được. Thêm cách cứu cho người ngồi với bà cả đêm: đòi lại một đồng tiền trầu. Chuyện ai đi lấy thúng nay được nhắc lại.
- *Người ở lại*: đốt ngón út, tuổi trẻ lại, và câu “năm đầu”; ký ức đốt người rơm nay nằm trong lời “ông nhớ”, không còn là lời kể khẳng định.
- *Bay*: cắt đoạn ông Mạc giải thích dấu son. *Mười chín vết, Cháo lươn, Mười hai chuyện*: sửa số năm, số đêm, số vết.

**Không theo**

- Đổi câu cuối *Nhát kiếm* thành “Sổ chỉ chép được…”: chỉ đổi “Máy” thành “Thước”, vì Sở có thước.
- Bỏ hẳn hai chuyện *Quan huyện họ Hồ* và *Chia nhà*: giữ, vì chuyện ngắn được phép dễ đoán nếu câu kể vui.

**Còn mở**

- Khuôn “người đàn bà biết mà không nói” còn trong bốn truyện (Phần thứ nhất, mục 6).
- Nhãn lựa chọn cứu bà Tám vẫn khá lộ. Muốn khó hơn thì phải có người thật chơi thử trước.
- Chưa có người thật đọc, chưa thử điện thoại thật và trình đọc màn hình.
