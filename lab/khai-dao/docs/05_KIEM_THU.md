# 05 · Kết quả kiểm thử và phản biện

Bốn loại bằng chứng, không thay được cho nhau: **luật** (chạy lõi, không màn hình), **trình duyệt** (Chromium thật, vẽ bằng CPU), **ảnh** (người xem ảnh chụp), **người thật** (chưa có).

## 1. Kiểm thử tự động

| Phép kiểm | Kết quả |
|---|---|
| Bài kiểm luật của Khai Đạo | 87/87 |
| Toàn kho, gồm trò chơi chính và Kính Đầm | @TOANKHO@ |
| `npm run check:build`, `npm run test:smoke` của trò chơi chính | @CHINH@ |
| Trình duyệt, bản mã nguồn: chơi bằng phím thật, lưu và mở lại, đổi ý, màn chạm, khép ngày, các ca mất hành trình | @E2E@ |
| Trình duyệt, bản một tệp mở từ `file://` | @GOI@ |

## 2. Người máy đi trọn hành trình

Chỉ bấm phím, chậm mắt 0,2 giây, lệch tay 0,05 giây. Ba hạt giống đều tới Ngự Kiếm trong 5 phút, không ngã. Đi hết mọi ngả mất 6 phút 57 giây. Người máy biết trước mọi thứ, nên con số này **không** phải độ dài của trò chơi với người thật.

## 3. Chơi đúng thì thắng, làm bừa thì không

16 hạt giống mỗi ô. "Không chém sau khi giao chiến" và "không chém suốt trận" được tách riêng theo góp ý của phản biện cũ.

| Thử thách | Chơi đúng | Khơi trận rồi thôi chém | Không chém | Dồn chém | Khác |
|---|---|---|---|---|---|
| Thanh Lang Vương | 100% (23,6 s, mất 0,6 máu) | 0% | 0% | 25% | Dồn thủ 0% |
| Người Ngồi Câu, từ đầu | 100% | 0% | 0% | 0% | |
| Người Ngồi Câu, khi ông đứng dậy | 100% | 0% | 0% | 0% | |
| Cô Ảnh | 100% (10,9 s) | 0% | 0% | 0% | Chỉ nhìn hình 0%; vừa nhìn hình vừa thủ sẵn 38% |

| Việc thở | Đúng nhịp | Không làm | Giữ mãi | Buông mãi | Gõ loạn |
|---|---|---|---|---|---|
| Dưới lòng thác | 100% | 0% | 0% | 0% | 0% |
| Trong gió rồng | 100% | 0% | 0% | 0% | 0% |
| Lưng rồng tới Ngự Kiếm | 100% | 0% | | | 0% |

**Dồn phím với sói**, 24 hạt giống. Trước khi sửa, các lối này thắng từ 53% tới 93%.

| Lối | Thắng | Máu mất |
|---|---|---|
| Phàm nhân dồn chém | 8% | 3,0/5 |
| Phàm nhân dồn chém nặng | 4% | 4,0 |
| Phàm nhân nhảy rồi chém | 0% | |
| Phàm nhân lao vào chém | 42% | 3,2 |
| Luyện Khí đứng xa bắn (Thủy, Phong) | 33%, 42% | 2,5 |
| Luyện Khí thả bóng rồi chạy | 58% | 2,9 |
| Luyện Khí dồn chém với Phong và Thủy | 63% | 2,0 |

Hai dòng cuối là cố ý: người đã mạnh lên thì được phép thô bạo với kẻ từng làm mình sợ.

**Chỗ còn dễ dãi, chấp nhận:** nhắm mắt thở đều 3 giây một nhịp vẫn qua được lòng thác khoảng một nửa số lần, qua gió rồng khoảng một phần ba. Nhịp ấy đúng là nhịp thở, nên không chặn.

## 4. Âm thanh

Đo bằng máy: không mẫu nào vỡ tiếng, đỉnh 0,29 tới 0,63. Tai người **chưa** nghe.

## 5. Phản biện độc lập

### Vòng một: năm người, cả năm kết luận chưa đạt

| Mặt | Điều nghiêm trọng họ tìm ra | Đã xử lý |
|---|---|---|
| Trải nghiệm, động lực | Trở lại Mỏm Vọng thì rồng không tới (P0). Bảng hỏi việc ngoài đời tự bật. Việc để dành biến mất. Lời giải thích nhịp thở sai. Vọng chỉ thấy chấm tròn | Rồng tới ngay ở mỗi cảnh giới mới. Bỏ bảng tự bật. Việc để dành ở lại tới khi xong. Viết lại chỉ dẫn. Vọng thấy bóng rồng nằm giữa trời |
| Chiều sâu lối chơi | Dồn phím thắng sói 53–93%. Một chiêu khóa cứng nó. Gõ bừa vẫn "thở" được khi bật Nhẹ tay. Ngự Kiếm không mở ra nơi nào mới | Sói xuống tấn, đớp lên, vồ kẻ bắn xa. Đổi phím quá nhanh là lạc nhịp. Thêm Vân Đài |
| Mỹ thuật, chuyển động, âm thanh | Chân trượt trên đất (P0). Bậc đá đối xứng giả. Lưng rồng cháy trắng, cổ rồng đứt vảy. Dáng nhảy và rơi cứng. Tiếng chim giả | Dáng chạy dựng lại theo quãng đường. Đá dựng thành khối. Sửa ánh sáng, cổ, khúc cua, lông khuỷu. Thêm dáng bật, đỉnh, rơi, tiếp đất. Bỏ tiếng chim |
| Mã, lưu, hiệu năng | Ghi hỏng mà không báo. Bản lưu hỏng hay mới hơn bị đè. Hai thẻ đè nhau. Dán mã rỗng xóa hành trình. Tay cầm kẹt trong bảng | Viết lại phần lưu (hồ sơ 02, mục Lưu). Tay cầm mở, đóng, chọn được trong mọi bảng. Mỗi ca có bài kiểm |
| Nhất quán, kế thừa | Tài liệu nói quá về việc cắm thêm thử thách. Chưa có đường về trò chơi chính. Chưa nói rõ nguồn đầu rồng. Có câu nghe như phán người chơi "hiểu ra" | Khát vọng và chuyện kể dời vào mô-đun, có bài kiểm bằng thử thách giả. Viết hồ sơ 09. Ghi nguồn ở README, 02 và ASSET_LICENSES. Bỏ câu ấy |

@VONGHAI@

## 6. Chưa kiểm chứng được

- **Người chơi thật**: khao khát sau lần quỳ đầu tiên, có quay lại hôm sau không, câu "Khi…, tôi sẽ…" có ích hay phiền, độ khó.
- **Tai người** nghe âm thanh.
- **Tốc độ khung hình** trên máy có card đồ họa. Máy ở đây vẽ bằng CPU nên không nói được gì. Tranh chiếm khoảng 227 MB bộ nhớ đồ họa, máy yếu có thể nặng.
- Firefox, Safari, điện thoại thật, tay cầm thật.
- Bộ gõ tiếng Việt khi chơi bằng W A S D, và Sticky Keys của Windows khi bấm Shift năm lần liền. Dùng phím mũi tên và K, L thì tránh được phần lớn.
