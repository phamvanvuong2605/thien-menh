# Khung năng lực và kiến trúc

## Bốn năng lực, một động tác

Quan Thế, Nhận Cơ, Chuyển Thế, Tạo Cơ không phải bốn phân hệ và không có màn hình nào mang tên chúng. Chúng là bốn câu Thiên Mệnh lặng lẽ tự hỏi trước khi nói một câu. Thiếu đáp án ở câu nào thì im.

| Năng lực | Câu tự hỏi | Phần máy tự biết chắc | Phần phải hiểu nghĩa |
|---|---|---|---|
| **Quan Thế** | Cứ để y thế này thì tới đâu? | Đà của mục tiêu có số; ngày quá đầy (Dòng ngày đã có) | Hai dòng không thể cùng đúng; một dòng đã làm dòng khác thành thừa |
| **Nhận Cơ** | Có gì sắp thôi sửa được không, và người ấy đã thấy chưa? | Việc sót từ hôm trước mà hạn là hôm nay hay mai; mục tiêu đang hụt *mà vẫn trong tầm* | Cửa khép viết bằng lời; người sắp gặp; chuyện nặng dần |
| **Chuyển Thế** | Việc nhỏ nhất làm được ngay là gì? | Đưa vào hôm nay; đổi hạn; mỗi ngày cần bao nhiêu | Nhắn một câu, đổi thứ tự, bỏ một chuyến |
| **Tạo Cơ** | Việc nhỏ nào mở được việc khác? | *Không có. Nói thẳng là không có* | Việc gỡ nhiều việc cùng lúc; gộp chuyến |
| *Im lặng* | Hay là chẳng có gì phải nói? | Mặc định | Mặc định |

**Thuận Thế** không nằm trong bảng vì nó là việc của người chơi: biết chờ, biết cưỡi theo. Từ ngoài nhìn vào, máy không phân biệt được chờ có chủ đích với bỏ quên, nên máy chỉ im chứ không gọi tên.

**Một chỗ phải nói thẳng.** Chữ Cơ cổ (幾) là chỗ động còn rất nhỏ. Việc sót sát hạn thì đã trễ rồi, gần như ngược lại. Nó hữu ích, nhưng đừng gọi nó là Cơ. *Đà* gần nghĩa hơn: thấy hụt khi mỗi tuần chỉ cần thêm chút ít. Gần nghĩa nhất là điều AI nối được giữa hai dòng.

Tạo Cơ theo nghĩa sâu, tức làm mình có nhiều lối đi hơn, không thuộc về một câu nhắc. Chứng cứ cho thấy nó đến từ rèn luyện và gặp gỡ kéo dài nhiều tháng. Chỗ của nó là mục tiêu dài hạn và Luyện Tâm.

## Năm luật giữ mọi tầng

1. **Không hỏi, không thêm ô nhập.** Người chơi chỉ ghi việc như thường.
2. **Mỗi ngày nhiều nhất một câu, không nói hai ngày liền, bảy ngày nhiều nhất ba câu.** Tính chung cả câu của AI. Không nói lại. Một loại câu bị gạt ba lần liền thì im ba mươi ngày.
3. **Mỗi câu phải chỉ được bằng chứng ngay trong sổ** và một việc nhỏ làm được. Nút bấm phải là việc game thật sự cho làm.
4. **Không gọi tên tâm trạng, tính nết, không đọc nhật ký, ghi chú.**
5. **Im lặng không được diễn giải.** Không có câu "mọi thứ đang ổn".

## Bốn kiến trúc đã dựng thật và so

| | Cách làm | Kết quả | Quyết |
|---|---|---|---|
| A | Luật đoán từ tên việc, hỏi một câu (bản 1) | Trúng khoảng 1/5 | Bỏ |
| B | Mười hai luật nối những điều đã ghi (bản 2, 3) | 4/14 câu đáng nói; 3/15 cảnh nên nói | Bỏ, giữ một con mắt |
| C | Số học trên điều đã ghi (bản 4, 5) | Đúng nhưng hẹp; không nối được dòng nào bằng nghĩa | Tầng 1 |
| D | AI đọc cả sổ, máy soát | Mô hình mạnh: 27–30/30 câu đáng nói, trúng 11/12 cảnh. Mô hình nhỏ cần ba câu tự hỏi mới dùng được | Tầng 3 |

Bài học của A và B: mỗi luật mới cứu được vài cảnh trong bộ học rồi hỏng ở bộ mới, vì kiểu nối giữa hai dòng đời thường là vô hạn. Thêm luật là con đường không có đích.

## Ba tầng

### Tầng 1, tự đứng được
`engine/quan.js`, khoảng 70 dòng, không mạng, không AI.
- **Hạn trên hàng việc sót.** Mục "Còn từ hôm trước" của Dòng ngày ghi *định làm hôm nào* mà không ghi *hạn hôm nào*. Thêm "Hôm nay là hạn" hoặc "Mai là hạn" và đưa hàng ấy lên đầu. Không thêm câu, không thêm nút.
- **Đà.** Một câu, mỗi mục tiêu một lần: giữ nhịp mười ngày qua thì tới hạn được chừng bao nhiêu, muốn kịp thì cần bao nhiêu. Im khi chưa đủ một tuần số liệu, khi đang đủ nhịp, và khi mức cần đã hơn cả ngày nhiều nhất từng ghi.

Vắng AI, Thiên Mệnh mất hẳn khả năng nối hai dòng bằng nghĩa, tức phần giá trị nhất. Không có cách nào nói giảm điều ấy, và trò chơi không được giả vờ còn.

### Tầng 2, học từ người ấy
Hẹp có chủ đích: đà lấy từ chính các buổi của họ; loại câu nào họ gạt thì tự lặng; câu đã nói không nói lại. Không dựng hồ sơ tính cách. Trên người thật, nhịp riêng chỉ giảm sai số dự đoán chừng 5 tới 10% (OULAD), nên không đáng để đổi lấy cảm giác bị theo dõi.

### Tầng 3, AI tăng cường
`engine/tang-ai.js`. AI chỉ đề xuất, máy quyết có cho nói hay không.

1. **Khi nào nhờ:** mỗi ngày nhiều nhất một lần, chỉ khi sổ đã khác lần trước và có từ ba việc mở.
2. **Gửi gì:** dòng việc, ngày, tiến độ mục tiêu. Không nhật ký, ghi chú, tên người chơi, tiến trình tu hành. Người chơi phải tự bật, và thấy rõ thứ gì rời máy.
3. **Lời mời:** có hai. Mô hình mạnh nhận lời mời ngắn, để tự nhiên. Mô hình nhỏ nhận thêm ba câu tự hỏi ở bảng trên và mặc định im. [Đo thấy](05_KET_QUA.md) ba câu ấy cứu được mô hình nhỏ, còn mô hình mạnh thì không cần, và lời dặn im làm nó bỏ lỡ nhiều câu hay. Đổi mô hình thì đo lại rồi mới chọn.
4. **Máy soát:** ngày phải nằm trong khoảng cuốn sổ nói tới và đúng thứ; con số, giờ, tiền phải có trong sổ hoặc suy ra được; dòng được chỉ phải có thật; không đường dẫn lạ, không lời phán xét. Máy **không** soát được câu ấy có đúng nghĩa hay không.
5. **Trần lượt nói** chung với Tầng 1. Câu nào nói về việc vừa xong, vừa dời thì tự rút, kể cả câu AI trả lời về muộn.

**Phần thuộc về Thiên Mệnh** là lời mời, bộ soát, luật im lặng, bộ đề và cách chấm. Mô hình là phần thay được: `loiMoiAI` là chữ thường, `soatAI` nhận chữ thường, không buộc vào nhà cung cấp nào.

**Chi phí.** Một lần hỏi trung vị khoảng 2.000 ký tự tiếng Việt, lớn nhất khoảng 3.000, đáp lại dưới 300. Một người dùng hằng ngày là tối đa chừng ba mươi lần như vậy mỗi tháng. Giá tiền tùy mô hình lúc tích hợp, không ghi ở đây để khỏi thành số cũ.

**Rủi ro:** dòng việc là dữ liệu riêng tư; người ta ghi tên người khác, bệnh, tiền nợ. Đồng ý cho đọc cuốn sổ nào thì chỉ cuốn ấy; đổi sổ là hết hiệu lực. Dòng việc cũng có thể chứa chữ giống mệnh lệnh cho AI; lời mời đã dặn không làm theo và máy soát chặn được một phần, chưa thử tấn công với mô hình thật, nên câu AI chỉ được hiện thành chữ, không bao giờ tự làm thao tác. Mô hình đổi thì phải chạy lại bộ đề.

**Hướng tự chủ hơn về sau:** mô hình nhỏ chạy ngay trên máy người chơi. Chưa thử được trong vòng này. Kết quả của AI nhỏ trong [báo cáo](05_KET_QUA.md) cho biết vì sao chưa nên vội.

## Câu ấy nằm ở đâu

Ngay dưới thẻ "Bây giờ" của Dòng ngày, khi mở sổ. Một hoặc hai câu, một nút làm được ngay, một nút "Thôi". Không chuông, không số đỏ, không trang riêng. Không có gì để nói thì Dòng ngày y hệt như chưa từng có phần này.
