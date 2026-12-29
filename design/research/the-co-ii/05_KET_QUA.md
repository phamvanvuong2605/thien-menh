# Kết quả đối chứng và bốn cửa

**Đọc trước.** Sổ, đề và lời chấm đều do mô hình AI làm. Kết quả này nói *điều gì đáng đem thử với người*, không nói nó giúp được ai. Chi tiết từng lần trượt nằm ở mục *Sai khác* của [hợp đồng kiểm định](04_HOP_DONG_KIEM_DINH.md).

## Bốn bản, ba lần trượt

| Bản | Ý | Câu đáng nói | Số phận |
|---|---|---|---|
| 1 | Đoán việc nào phải đợi người khác, hỏi một câu | khoảng 1/5 | Bỏ |
| 2–3 | Nối những điều người chơi đã ghi bằng luật; đáp lời lúc buông, lúc dời | 4/14 (29%) | Bỏ, giữ một con mắt |
| **4** | Chỉ nói điều chắc chắn bằng số học; phần cần hiểu nghĩa giao AI | **24/26 (92%)** | Giữ |

## Đối chứng trên bộ mù cuối

24 cảnh (12 có điều đáng nói, 12 cảnh nên im) và 24 lần mở sổ đời thường của 12 người, cộng ba tuần chạy từng ngày. 138 câu trộn kín nguồn, hai giám khảo.

| Ai nói | Số câu | Đáng nói, theo giám khảo 1 / 2 | Lỡ lời ở cảnh nên im | Trúng cảnh nên nói |
|---|---|---|---|---|
| **Phần tự đứng, bản 4** | 26 | 92% / 92% | 0/12 | 0/12 |
| Nhắc hạn | 23 | 17% / 17% | | |
| AI lớn, lời mời thường | 30 | 100% / 90% | 0/12 | 11/12 |
| AI lớn, có Thế Cơ | 11 | 100% / 100% | 0/12 | 11/12 |
| AI nhỏ, lời mời thường | 40 | 25% / 30% | 6/12 | 6/12 |
| AI nhỏ, có Thế Cơ | 8 | 100% / 100% | 0/12 | 8/12 |
| Không gợi ý | 0 | | 0/12 | 0/12 |

### Điều học được

1. **Không có AI, Thiên Mệnh vẫn nói được câu có ích, nhưng chỉ một loại.** Phần tự đứng không nói được câu nào ở 12 cảnh cần nối hai dòng. Nó giỏi đúng chỗ khác: bắt việc sát hạn đã trượt khỏi kế hoạch của chính người ấy. Khoảng 0,7 câu mỗi tuần, so với 3 ngày mỗi tuần mà nhắc hạn thường sẽ lên tiếng.
2. **Cách nhìn Thế Cơ là cái nạng, không phải đôi cánh.** Nó biến mô hình nhỏ từ nói bừa thành nói đúng. Đưa cho mô hình mạnh thì nó làm mô hình ấy im ở cả 24 lần mở sổ đời thường, trong khi để tự nhiên có 15 tới 18 câu đáng nghe. Đây là điều ngược với mong đợi của chúng tôi, và quan trọng: **khung càng chặt, năng lực càng mạnh càng bị bó.**
3. **Khác biệt giữa nhắc hạn và câu đáng nói chỉ là một điều kiện.** Cùng một hạn chót: nói cho người đã xếp ngày thì phiền, nói cho người đã lỡ ngày mình tự định thì đáng. Đó là hình nhỏ nhất của "Thế gặp Cơ" mà máy tự thấy được.
4. **Lúc người ta vừa xếp lại ngày là lúc tệ để góp lời:** 0/7 câu đáng nói (bản 3; ít câu, mà lời cũng yếu, nên chỉ là dấu hiệu). Chúng tôi từng tin ngược lại.

### Chỗ yếu của chính phép đo

- Người viết, người đọc, người chấm cùng một họ mô hình. Họ dễ khen giọng của nhau.
- Cảnh K được cài sẵn điều đáng nói. Ngoài đời điều ấy hiếm hơn nhiều.
- AI đọc 48 sổ trong một lượt, và một AI đã nhận ra khoảng nửa số cảnh có điều đáng nói. Điểm im lặng vì thế có thể đẹp hơn thật.
- Giám khảo chấm từng câu, không chịu cảm giác bị nói ba câu một tuần.
- *Đà* chỉ có năm câu, đúng ba. Bằng chứng mỏng.
- Bộ soát của máy bỏ 1/89 câu ở vòng cuối, mà câu ấy là câu hay. Nó là dây an toàn, chưa chứng minh được là làm tốt lên.

## Mô phỏng và người thật

- **Mô phỏng (bản 3):** ở tỉ lệ ghi chú giống đời thật, số việc hỏng gần như không giảm (0 tới 4%). Trượt ngưỡng 25%. Bản 4 không chạy lại mô phỏng này, vì mô phỏng sẽ chỉ trả lại giả định của người viết: rằng nghe câu ấy xong thì người ta làm.
- **Người thật (OULAD, 24.518 người):** 55% nộp bài đúng ngày hạn hoặc trước một ngày, 17% trễ. Sát hạn là chuyện thường, nên sát hạn *một mình* không phải tín hiệu.
- Đã muốn dùng một bộ dữ liệu công việc thật (SiP) nhưng không được cấp quyền truy cập, nên không dùng.

## Bốn cửa

| Cửa | Phán | Căn cứ |
|---|---|---|
| **Khoa học** | **Qua một nửa** | Khái niệm rõ, giả thuyết sai đã bỏ, điều không được tuyên bố đã ghi. Chưa có bằng chứng trên người |
| **Kỹ thuật** | *(cập nhật sau phản biện)* | |
| **Trải nghiệm** | *(cập nhật sau phản biện)* | |
| **Bản sắc** | *(cập nhật sau phản biện)* | |
