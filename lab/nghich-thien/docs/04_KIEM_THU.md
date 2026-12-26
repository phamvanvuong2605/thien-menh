# Nghịch Thiên · Kiểm thử, bằng chứng và phần còn mở

## Phân loại bàn giao

**Đã triển khai và kiểm thử**
- Luật trận, ba trạng thái, hai bài luyện, hai con đường, ký ức và xóa ký ức.
- Trọn vòng trong Chromium bằng phím thật: vào đầm, ngã, khắc lời, luyện, quay lại, đặt chân, bảng kết, tải lại.
- Bản một tệp mở bằng `file://`.
- Ứng dụng Thiên Mệnh không bị ảnh hưởng.

**Đạt kỹ thuật, chưa nghiệm thu**
- Hình ảnh, âm thanh, lời kể, độ khó, điều khiển cảm ứng.

**Còn bảo lưu**
- Khát vọng và cảm giác trưởng thành (cổng 1, 4, 6): chưa có người chơi thật.
- Tốc độ khung hình trên máy thật; Firefox, Safari, điện thoại thật.
- Âm thanh chưa ai nghe, chỉ đo mức và phổ.

**Chưa thực hiện**
- Nối với việc đời thực (mới dừng ở nghiên cứu, theo đề bài), nối vào Thiên Mệnh, tay cầm, sinh linh thứ hai.

## Kết quả

| Bằng chứng | Loại | Kết quả |
| --- | --- | --- |
| `npm test` | Logic | 246/246, trong đó 30 của Nghịch Thiên |
| `npm run check:build` | Tệp | 335 tệp khớp `dist/` |
| `npm run test:smoke` | Trình duyệt, ứng dụng chính | Đạt |
| `tools/e2e.mjs` | Trình duyệt, phím thật | 10/10 mục |
| `tools/e2e-loi.mjs` | Trình duyệt, chuột và phím thật | 8/8 mục |
| `tools/balance.mjs` | Người máy, 24 trận mỗi ô | Bảng dưới |
| `tools/audio-render.mjs` | Đo âm ngoại tuyến | Đỉnh 0,68; không mẫu nào vượt ngưỡng |

Số trận tới đích trên 24. Đây là người máy, không nói gì về người chơi thật.

| Tay chơi máy | Phàm Nhân | Luyện Khí | Viên mãn |
| --- | --- | --- | --- |
| Chỉ nhìn thân, không nhìn bóng | 0 | 0 | 0 |
| Đọc bóng, chỉ né | 0 | 0 | 24 |
| Đọc bóng, mới tập | 0 | 4 | 21 |
| Đọc bóng, tay thường | 0 | 20 | 24 |
| Đọc bóng, tay vững | 0 | 24 | 24 |
| Đọc bóng, tuyệt đỉnh | 3 | 24 | 24 |

Trung vị một trận thắng: 38 đến 56 giây, riêng "chỉ né" 89 giây.

## Ảnh

Chụp trong ứng dụng thật, độ nét gấp đôi, bằng `tools/evidence.mjs`. Một số cảnh được đặt sẵn vị trí để chụp đúng nhịp.

| | |
| --- | --- |
| ![Mở đầu](../evidence/01-man-mo-dau.webp) | ![Bờ đầm](../evidence/02-bo-dam.webp) |
| ![Bóng báo trước](../evidence/03-bong-bao-truoc.webp) | ![Hình tới sau](../evidence/04-hinh-toi-sau.webp) |
| ![Bóng cánh](../evidence/05-bong-canh.webp) | ![Phất Dực](../evidence/06-phat-duc.webp) |
| ![Vết nứt báo Thủy Tuyến](../evidence/07b-vet-nut-bao-truoc.webp) | ![Thủy Tuyến](../evidence/07-thuy-tuyen.webp) |
| ![Lặng Nước](../evidence/08-lang-nuoc.webp) | ![Dưới tán thông](../evidence/09-tan-thong.webp) |
| ![Đặt chân](../evidence/10-dat-chan.webp) | ![Bóng lớn](../evidence/11-bong-lon.webp) |
| ![Tùy chỉnh](../evidence/12-tuy-chinh.webp) | ![Điện thoại ngang](../evidence/13-dien-thoai-ngang.webp) |

[Điện thoại dọc](../evidence/14-dien-thoai-doc.webp)

## Phản biện độc lập

Hai lượt, do hai tác tử máy riêng thực hiện, tách khỏi bên làm.

- **Mã và luật:** 9 lỗi nặng, 8 vừa, 4 nhẹ. Cả 9 lỗi nặng và 8 lỗi vừa đã xử lý; phần nằm trong luật có kiểm thử giữ, phần thao tác có `e2e-loi.mjs`, trừ hai điểm chỉ sửa trong mã mà chưa có bài thử riêng: âm nền sau Lặng Nước (V3) và lần gần nhất sau cảnh kết (V7).
- **Trải nghiệm và mỹ thuật:** 15 mục. 14 mục đã sửa. Mục máy quay khi sát chân (9) và màn dọc (12) mới sửa một phần.

Sau hai lượt đó, bên làm soát lại ảnh trọn vòng và tìm ra một lỗi do chính lần sửa gây ra: cổ hạc kéo dài khỏi khung khi trận kéo dài. Đã sửa, có kiểm thử quét hình qua trọn trận.

## Giả thuyết chưa kiểm chứng và cách thử

1. *Ngã xong, người chơi muốn thử lại chứ không muốn tắt.* Để 3 tới 5 người chơi lần đầu, không giải thích gì. Ghi lại họ có tự quay xuống đầm trong hai phút sau lần ngã đầu hay không.
2. *Người mới tự hiểu "nhìn nước" trong mười phút.* Hỏi sau lượt chơi: "Làm sao biết nó sắp mổ chỗ nào?"
3. *Lên trạng thái được thấy là do mình.* Hỏi: "Lần sau khác lần trước ở chỗ nào?" Nghe xem họ nói về mắt và tay, hay chỉ nói nhân vật mạnh hơn.
4. *Không giết được nó là điều có nghĩa, không phải hụt hẫng.* Hỏi: "Bạn nghĩ chuyện gì xảy ra ở cuối?"

## Hướng tiếp

Chơi thử với người thật trước, rồi mới bàn tới nối vào Thiên Mệnh. Nếu giả thuyết 1 hỏng thì sửa cú ngã và lời sau khi ngã trước mọi thứ khác. Phần nối với đời thực nên đợi, vì [nghiên cứu](02_NGHIEN_CUU.md) cho thấy rủi ro thật khi gắn sức mạnh trong trò với việc ngoài đời.
