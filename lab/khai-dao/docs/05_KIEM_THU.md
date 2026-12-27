# 05 · Kết quả kiểm thử và phản biện

Bốn loại bằng chứng, không thay được cho nhau: **luật** (chạy lõi, không màn hình), **trình duyệt** (Chromium thật, vẽ bằng CPU), **ảnh** (người xem ảnh chụp), **người thật** (chưa có).

## 1. Kiểm thử tự động

| Phép kiểm | Kết quả |
|---|---|
| Bài kiểm luật của Khai Đạo | 104/104 |
| Toàn kho, gồm trò chơi chính và Kính Đầm | 350/350 |
| `npm run check:build`, `npm run test:smoke` của trò chơi chính | Đạt: 335 tệp khớp, 148 đường dẫn, không có `lab/` trong `dist/`; Chrome 159 |
| Trình duyệt, bản mã nguồn: chơi bằng phím thật, lưu và mở lại, đổi ý, màn chạm, khép ngày, các ca mất hành trình | Đạt cả tám nhóm |
| Lên Vân Đài khi chưa ngự kiếm | Không thể. Tầng hơi mỏng chặn đà lên, mỗi bước không vượt quá khoảng còn lại, và mép Vân Đài nằm ngoài tầm bám. Bài kiểm thử mọi cảnh giới với đà lên gấp chín lần cú nhảy. Trước đó 107.000 lượt dò ngẫu nhiên không tìm ra đường, nhưng người phản biện vẫn tìm ra một: dò ngẫu nhiên không phải chứng minh |
| Trình duyệt, bản một tệp mở từ `file://` | Đạt cả tám nhóm. Một bài kiểm so tệp này với mã nguồn, nên nó không thể cũ hơn mã mà không ai biết |

## 2. Người máy đi trọn hành trình

Chỉ bấm phím, chậm mắt 0,2 giây, lệch tay 0,05 giây. Ba hạt giống đều tới Ngự Kiếm trong 5 phút, không ngã. Đi hết mọi ngả mất 6 phút 55 giây. Người máy biết trước mọi thứ, nên con số này **không** phải độ dài của trò chơi với người thật.

## 3. Chơi đúng thì thắng, làm bừa thì không

16 hạt giống mỗi ô. "Không chém sau khi giao chiến" và "không chém suốt trận" được tách riêng theo góp ý của phản biện cũ.

| Thử thách | Chơi đúng | Khơi trận rồi thôi chém | Không chém | Dồn chém | Khác |
|---|---|---|---|---|---|
| Thanh Lang Vương | 100% (23,3 s, mất 0,6 máu) | 0% | 0% | 0% | Dồn thủ 0% |
| Người Ngồi Câu, từ đầu | 100% | 0% | 0% | 0% | |
| Người Ngồi Câu, khi ông đứng dậy | 100% | 0% | 0% | 0% | |
| Cô Ảnh | 100% (10,9 s) | 0% | 0% | 0% | Chỉ nhìn hình 0%; vừa nhìn hình vừa thủ sẵn 38% |

Cột "Dồn chém" ở đây gõ một nhịp cố định; bảng dưới gõ nhiều nhịp khác nhau nên có lúc thắng.

| Việc thở | Đúng nhịp | Không làm | Giữ mãi | Buông mãi | Gõ loạn |
|---|---|---|---|---|---|
| Dưới lòng thác | 100% | 0% | 0% | 0% | 0% |
| Trong gió rồng | 100% | 0% | 0% | 0% | 0% |
| Lưng rồng tới Ngự Kiếm | 100% | 0% | | | 0% |

**Dồn phím với sói**, 24 hạt giống. Trước khi sửa, các lối này thắng từ 53% tới 100%.

| Lối | Thắng | Máu mất khi thắng |
|---|---|---|
| Phàm nhân dồn chém | 21% | 3,2/5 |
| Phàm nhân dồn chém nặng | 21% | 4,0 |
| Phàm nhân nhảy rồi chém, nhảy rồi chém nặng, lao vào chém | 0% | |
| 48 chuỗi phím lặp mù, Phàm nhân | trung bình 7%, mạnh nhất trong số đó 50% (nhảy rồi chém nặng, đứng xa một khoảng) | 2,9 |
| Nhịp mạnh nhất người phản biện dò được có chủ đích: K, giữ L, ↑, mỗi 0,6 giây | 80%, tay run thì 73% | 2,4 |
| Luyện Khí đứng xa bắn (Thủy, Phong) | 29%, 42% | 2,4 |
| Luyện Khí thả bóng rồi chạy | 46% | 3,0 |
| Luyện Khí dồn chém với Phong và Thủy | 79% | 2,3 |

Chơi đúng nhưng chậm mắt 0,3 giây và lệch tay 0,12 giây vẫn thắng 66%. Chỉ né rồi chém, không đỡ lần nào, thắng 25 tới 45% tùy tay.

Dòng cuối là cố ý: người đã mạnh lên thì được phép thô bạo với kẻ từng làm mình sợ.

**Chỗ còn dễ dãi, chấp nhận:** một chuỗi phím dò kỹ vẫn hạ được sói bốn trên năm lần, tốn gần nửa sinh lực. Nhắm mắt thở đều 3 giây một nhịp vẫn qua được lòng thác khoảng một nửa số lần, qua gió rồng khoảng một phần ba. Nhịp ấy đúng là nhịp thở, nên không chặn.

## 4. Âm thanh

Đo bằng máy: không mẫu nào vỡ tiếng, đỉnh 0,33 tới 0,62. Tai người **chưa** nghe.

## 5. Phản biện độc lập

### Vòng một: năm người, cả năm kết luận chưa đạt

| Mặt | Điều nghiêm trọng họ tìm ra | Đã xử lý |
|---|---|---|
| Trải nghiệm, động lực | Trở lại Mỏm Vọng thì rồng không tới (P0). Bảng hỏi việc ngoài đời tự bật. Việc để dành biến mất. Lời giải thích nhịp thở sai. Vọng chỉ thấy chấm tròn | Rồng tới ngay ở mỗi cảnh giới mới. Bỏ bảng tự bật. Việc để dành ở lại tới khi xong. Viết lại chỉ dẫn. Vọng thấy bóng rồng nằm giữa trời |
| Chiều sâu lối chơi | Dồn phím thắng sói 53–93%. Một chiêu khóa cứng nó. Gõ bừa vẫn "thở" được khi bật Nhẹ tay. Ngự Kiếm không mở ra nơi nào mới | Sói xuống tấn, đớp lên, vồ kẻ bắn xa. Đổi phím quá nhanh là lạc nhịp. Thêm Vân Đài |
| Mỹ thuật, chuyển động, âm thanh | Chân trượt trên đất (P0). Bậc đá đối xứng giả. Lưng rồng cháy trắng, cổ rồng đứt vảy. Dáng nhảy và rơi cứng. Tiếng chim giả | Dáng chạy dựng lại theo quãng đường. Đá dựng thành khối. Sửa ánh sáng, cổ, khúc cua, lông khuỷu. Thêm dáng bật, đỉnh, rơi, tiếp đất. Bỏ tiếng chim |
| Mã, lưu, hiệu năng | Ghi hỏng mà không báo. Bản lưu hỏng hay mới hơn bị đè. Hai thẻ đè nhau. Dán mã rỗng xóa hành trình. Tay cầm kẹt trong bảng | Viết lại phần lưu (hồ sơ 02, mục Lưu). Tay cầm mở, đóng, chọn được trong mọi bảng. Mỗi ca có bài kiểm |
| Nhất quán, kế thừa | Tài liệu nói quá về việc cắm thêm thử thách. Chưa có đường về trò chơi chính. Chưa nói rõ nguồn đầu rồng. Có câu nghe như phán người chơi "hiểu ra" | Khát vọng và chuyện kể dời vào mô-đun, có bài kiểm bằng thử thách giả. Viết hồ sơ 09. Ghi nguồn ở README, 02 và ASSET_LICENSES. Bỏ câu ấy |

### Vòng hai: hai người mới, cả hai kết luận chưa đạt

| Mặt | Điều nghiêm trọng họ tìm ra | Đã xử lý |
|---|---|---|
| Mã, lưu, luật | Khép ngày đúng lúc máy không ghi được thì mất cả ngày chơi mà không báo (P0). Hai thẻ mở lúc chưa có bản lưu, thẻ bỏ không đè mất hành trình thật (P0). Sói thua chuỗi "nhảy rồi chém nặng" 95–100%. Vân Đài tới được khi chưa ngự kiếm. Tự hạ độ nét không chạy trên màn lớn. Nút B đóng bảng rồi thành né | Ghi hỏng thì ở lại và đưa mã sao lưu. Thẻ mở lúc kho trống cũng phải so trước khi ghi. Sói nhớ lối vừa dùng, đánh liền nhiều đòn thì hụt hơi. Vân Đài dời lên cao, dò lại 107.000 lượt không lượt nào tới. Tách riêng phần chọn độ nét và viết bài kiểm. Bảng nuốt nút vừa đóng nó |
| Hình ảnh, trải nghiệm | Tiếp đất hiện sai dáng, nón dựng ngược (P0). Vọng để chữ đè đầu rồng, chấm chỉ vào mây (P0). Chữ đè rồng ở Mỏm Vọng. Sói bị đỡ gãy trông vẫn oai. Vệt chém rời lưỡi. Thân rồng còn vết cắt. Lưng rồng chỉ thấy lướt, chân lơ lửng. Bụi nước che người lúc đột phá. Đá đối xứng giả. Cô Ảnh kém bản cũ | Dựng lại dáng rơi và tiếp đất. Vọng có khung riêng cho từng kẻ. Câu chữ đợi rồng đi hết. Sói gục đầu, khuỵu chân. Mép thân rồng không gấp chồng. Gió mạnh dần trên lưng rồng, máy quay giữ lưng rồng. Nước rẽ quanh người. Mép đá bất đối xứng. Trời tối dần, trăng chỉ có trong nước |

**Kiểm lại hình ảnh, lần thứ nhất:** 8 trên 11 mục đạt, hết P0, vẫn chưa đạt. Còn ba chỗ: bóng báo đòn của Cô Ảnh chìm trong nước đêm (tương phản đo được chỉ 1,03 tới 1,08), vết cắt trên thân rồng ở 42,5, 351,5 và 354 giây, vệt chém rời lưỡi. Thêm một lỗ hổng: mở Vọng đúng lúc rồng đang tới thì khung vẫn vỡ.

**Lần thứ hai:** ba chỗ trên đã xong, nhưng họ bác tiếp vì hai lỗi mới. Lệnh vẽ cả lớp cây tiền cảnh bị nuốt vào một chú thích giữa dòng, và bản một tệp cho Windows cũ hơn mã nguồn. Cả hai đã sửa và mỗi lỗi có một bài kiểm chặn tái diễn.

**Lần thứ ba, chấm trên đúng tệp phát hành: đạt**, không còn lỗi chặn nào về hình ảnh. Họ để lại vài điểm nhỏ:

- Quét, lướt và bổ của Cô Ảnh đều xòe cánh, phân biệt bằng vị trí và độ sâu nhiều hơn bằng dáng.
- Ở 45 giây có một chùm lông rồng lơ lửng trên tảng đá bên trái mà không thấy thân nối vào.
- Người nhảy rất cao ngay cạnh sói thì máy quay nâng theo, sói có lúc ra khỏi mép dưới khung.
- Dáng chạy còn hơi giật, vì bộ tranh chỉ có tám khung.

**Kiểm lại mã:** cả hai P0 và phần lớn P1 đã đóng, vẫn chưa đạt vì họ tìm ra hai đường mới. Card đồ họa khởi động lại đúng lúc trình duyệt không cho ghi thì trang tự mở lại và mất hành trình. Vân Đài vẫn tới được ở Trúc Cơ bằng cách xoay vòng hai chiêu Phong trong cột khí. Đã sửa cả hai, cùng năm lỗi nhỏ: rời trang khi chưa lưu được thì hỏi lại; nạp mã nhiều lần liền không làm rơi hành trình gốc; xóa rồi đi lại không bị thẻ cũ đè; bảng Vọng không nằm lại; dòng thứ 61 không đẩy dòng đầu tiên người chơi viết đi mất. Mỗi lỗi có bài kiểm, và kịch bản của chính người phản biện nay không tới Vân Đài được nữa.

**Kiểm lại mã, lần ba: đạt.** Không còn P0 hay P1. 260 lượt bấm loạn với khí vô hạn, xuất phát ngay dưới trần, cao nhất 3994. Không mép nào của Vân Đài bám được từ dưới 4082. Ba lỗi nhỏ họ nêu thêm đã sửa ngay sau đó, hai lỗi đầu có bài kiểm: dán liền nhiều mã đi xa hơn từng đẩy được hành trình gốc còn non; màn hình đen vài giây khi mất đồ họa lúc đang chọn giữa hai thẻ; một câu báo sai lý do. Ba chỗ sửa sau cùng này chưa qua mắt người phản biện.

Nguyên văn các báo cáo ở [phan-bien/](phan-bien/). Người phản biện là tác tử AI làm việc độc lập, **không phải người chơi**.

## 6. Chưa kiểm chứng được

- **Người chơi thật**: khao khát sau lần quỳ đầu tiên, có quay lại hôm sau không, câu "Khi…, tôi sẽ…" có ích hay phiền, độ khó.
- **Tai người** nghe âm thanh.
- **Tốc độ khung hình** trên máy có card đồ họa. Máy ở đây vẽ bằng CPU nên không nói được gì. Tranh chiếm khoảng 243 MB bộ nhớ đồ họa, máy yếu có thể nặng.
- Firefox, Safari, điện thoại thật, tay cầm thật.
- Bộ gõ tiếng Việt khi chơi bằng W A S D, và Sticky Keys của Windows khi bấm Shift năm lần liền. Dùng phím mũi tên và K, L thì tránh được phần lớn.
