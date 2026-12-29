# Kiến Mệnh

> Làm thế nào để một con người từng bước kiến tạo được những thành tựu lớn lao trong đời mình?

**Câu trả lời của công trình này.** Con đường tới một điều chưa từng làm không phải danh sách việc. Nó là một *phỏng đoán về những điều phải đúng*, và phỏng đoán ấy có thể sai. Người đi xa được là người thấy nhiều hơn một con đường, thử chỗ dễ gãy nhất khi còn rẻ, viết trước thế nào là được và chưa được, rồi để thực tại trả lời. Khi kẹt, họ biết điều cần đổi nằm ở đâu: cách thực hành, phương pháp, điều kiện, con đường, hay chính khát vọng.

**Phần riêng của Kiến Mệnh là cuốn sổ trung thực của hành trình ấy.** AI cho lời khuyên hay ngay lần đầu, nhưng nhiều tuần sau nó chỉ thấy câu người ta nhắn lúc nản. Cuốn sổ nhớ điều đã hẹn và điều đã thật sự xảy ra.

## Đọc gì

| Hồ sơ | Trả lời câu hỏi |
|---|---|
| [01 Hợp đồng kiểm định](01-HOP-DONG-KIEM-DINH.md) | Thế nào thì tính là đạt? Khóa trước khi làm, mọi thay đổi có ghi |
| [02 Nền tảng nghiên cứu](02-NEN-TANG-NGHIEN-CUU.md) | Khoa học biết gì, và chỗ nào chỉ là diễn giải hay sáng tạo? |
| [03 Kiến trúc năng lực](03-KIEN-TRUC-NANG-LUC.md) | Nó gồm gì, luật nào không được phá, nối với Thiên Cơ và Luyện Tâm ra sao? |
| [04 Kiểm định và bằng chứng](04-KIEM-DINH-VA-BANG-CHUNG.md) | Nó có hơn trò chuyện với AI không? Hơn ở đâu, thua ở đâu? |
| [05 Giới hạn và tiếp tục](05-GIOI-HAN-VA-TIEP-TUC.md) | Điều gì chưa biết, và phải làm gì trước khi nối vào trò chơi? |

## Chạy thử

```bash
npm run dev
```

rồi mở `http://localhost:4173/lab/kien-menh/index.html`. Dữ liệu nằm ở khóa lưu riêng `kien-menh.lab.v1`, không đụng bản lưu trò chơi.

```bash
node --test lab/kien-menh/tests/*.test.js
```

```bash
node lab/kien-menh/tests/trinh-duyet.mjs
```

## Trạng thái

Nguyên mẫu nghiên cứu, đứng riêng, chưa nối vào trò chơi. Chưa có người thật nào thử.
