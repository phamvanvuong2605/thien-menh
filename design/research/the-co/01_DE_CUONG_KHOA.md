# Thế và Cơ · Đề cương khóa trước khi xem dữ liệu

**Khóa ngày 29/12/2026.** Nền `main` = `8b89d65`. Nhánh `claude/amazing-brown-glst8v`.
Tệp này ghi **trước** khi tải dữ liệu và trước khi viết động cơ. Sau mốc khóa chỉ được thêm mục "Sai khác so với đề cương" ở cuối, không sửa ngưỡng.

## 1. Chẩn đoán các nguyên mẫu trước

| Công trình | Tìm Cơ ở đâu | Vì sao chưa đủ |
| --- | --- | --- |
| Chiêm Cốt (MD3) | Khoảnh khắc người chơi tự chọn, gắn "khi… ta…" | Luận đề tốt, nhưng hệ thống không biết Cơ nằm ở đâu. Nó chỉ cho chỗ để ghi |
| NC2 Tinh Bàn | Quy luật trong dấu vết quá khứ | Phản chiếu, không chạm quyết định |
| Quan Mệnh, Ngã Rẽ | Con người, suy từ dấu vết | Dấu vết không đủ nghĩa, đã bị chặn đúng |
| TN1, TN2, Điểm Xoay, Giữ ngả | Lịch của một ngày | Tính đúng nhưng nhỏ. "Hạn" là thứ duy nhất đóng lại được |

**Điểm chung:** tất cả đọc *dấu vết của người* hoặc *lịch của việc*. Không công trình nào mô tả *tình thế*: kết quả cần những điều kiện nào, điều kiện nào phải khởi trước bao lâu, điều gì chưa biết và khi nào sẽ biết, cánh cửa nào sắp khép.

**Luận đề mới:** Cơ không nằm trong chuỗi dữ liệu. Cơ nằm trong cấu trúc của tình thế.

## 2. Định nghĩa thao tác

Gọi `V(t)` là khả năng đạt điều mong muốn nếu từ lúc `t` hành động tốt nhất có thể, `W(t)` là khả năng ấy nếu cứ như hiện nay.

- **Thế** = `W(t)` cùng những gì đã được định đoạt: nơi sự việc sẽ tới nếu không ai đổi gì.
- **Dư địa** = `V(t) − W(t)`: phần tương lai còn đổi được.
- **Giá của chờ** của một việc `a` = `V(t)` trừ giá trị tốt nhất nếu `a` chưa được làm trong bước này.
- **Cơ** = cặp (việc, khoảng thời gian) có giá của chờ lớn so với công bỏ ra.
- **Cửa khép** của `a` = thời điểm cuối mà khởi `a` vẫn còn làm tăng khả năng.

## 3. Giả thuyết và ngưỡng bác bỏ

| Mã | Giả thuyết | Bác bỏ khi |
| --- | --- | --- |
| **G1** Vô hình trong dấu vết | Hai tình thế có dấu vết giống hệt nhau vẫn có thể đòi hai hành động trái nhau. Phương pháp chỉ đọc dấu vết không thể hơn chọn ngẫu nhiên trên các cặp ấy | Không dựng được cặp như vậy từ những tình thế đời thường |
| **G2** Thấy muộn, với ngắn | Trong quá trình thật, khả năng đoán đúng tăng theo thời gian còn dư địa giảm. Khi đoán đã chắc thì phần lớn dư địa đã mất | Trên dữ liệu người học thật, độ phân biệt (AUC) đạt ≥ 90% mức cuối khi còn ≥ 80% dư địa |
| **G3** Cấu trúc thêm hiểu biết | Thêm thông tin cấu trúc (phần còn quyết định được) giúp nhận ra ai trong nhóm nguy cơ còn xoay chuyển được, ngoài những gì dấu vết đã nói | Trên các khóa để riêng, AUC trong nhóm nguy cơ tăng < 0,02 |
| **G4** Dáng đường không báo bước ngoặt | Dấu hiệu "sắp chuyển" từ dáng dữ liệu (phương sai, tự tương quan) không dùng được ở cỡ dữ liệu một đời người | Với ≤ 60 điểm đo, nhận đúng ≥ 70% ở mức báo nhầm 10% |
| **G5** Lợi ích của tính theo cấu trúc | Trong nhiều loại tình thế, chọn theo Thế Cơ hơn các lối nghĩ thường dùng, kể cả khi thông tin nhập vào sai | Khi ước lượng lệch cỡ 30%, thu hẹp < 25% khoảng cách giữa lối thường dùng tốt nhất và tối ưu |
| **G6** Cơ hiếm | Phần lớn thời điểm không phải Cơ. Hệ thống trung thực phải thường nói "chưa cần" hoặc "không còn đổi được" | Hơn một nửa thời điểm có giá của chờ đáng kể |
| **G7** Hơn trợ lý thường | Cùng một lời kể, quy trình Thế Cơ dẫn tới quyết định tốt hơn một trợ lý AI thông thường | Khoảng tin cậy 95% của chênh lệch chứa 0 |

G7 là phép thử khó nhất và là chỗ các công trình trước đều chưa qua. Nếu trượt, sẽ ghi là trượt.

## 4. Quy tắc trung thực

1. Tách dữ liệu dựng và dữ liệu chấm. Dữ liệu chấm chỉ mở một lần cho mỗi bản của phương pháp.
2. Mô phỏng chỉ chứng minh lập luận nhất quán, không chứng minh ích lợi trên người thật.
3. Dữ liệu quan sát không cho phép nói "nhờ hành động ấy mà". Chỉ nói "trong nhóm ấy, nhiều người hơn đã".
4. Kết quả trái ý được ghi cùng cỡ chữ với kết quả thuận ý.
5. Tư tưởng cổ dùng để đặt câu hỏi và đặt tên, không dùng làm bằng chứng.

## 5. Sai khác so với đề cương (chỉ thêm, ghi theo thứ tự thời gian)

1. **Loại môn CCC và GGG khỏi G2, G3** (trước khi xem kết quả G2/G3). GGG có trọng số bài bằng 0. CCC không theo luật "dưới 40 điểm quá trình thì trượt" mà 5 môn còn lại theo gần như tuyệt đối, và không có khóa 2013 để dựng.
2. **G3 bản 1 đã chấm** (dựng 2013, chấm 2014): chênh lệch AUC trong nhóm nguy cơ có trung vị +0,033, vượt 0,02 ở 11/15 mốc, nhưng **−0,072 ở ngày 98**. Bản 1 giữ nguyên trong hồ sơ, tính là *không ổn định*.
3. **G3 bản 2, khóa trước khi chạy.** Nghi vấn: các cột lịch (ngày tới hạn kế, trọng số kế, số bài còn lại) đóng vai căn cước của khóa. Bản 2 chỉ giữ đại lượng rút ra từ *luật* cho từng người: điểm trung bình cần có ở phần còn lại, phần đã mất, phần đã được. Vì khóa 2014 đã nhìn rồi, bản 2 chấm theo phép chia mới: bỏ hẳn từng môn, dựng trên 4 môn kia, chấm trên môn chưa từng thấy. Ngưỡng giữ nguyên 0,02. Kèm một luật không cần học: *mức vẫn làm được trừ mức cần có*.
4. **G5 bản 1 thất bại khi hiểu biết lệch** (hạt dựng 1–6). Bộ giải tính trên một cách hiểu thua lối "ít thời gian dư nhất trước" ở loại *Chờ người khác* ngay từ mức lệch 15%. Bản 2 xét qua một đám mây 12 cách hiểu. Chọn trên hạt dựng 1–20, **khóa trước khi chấm trên hạt 1001–1060**.
5. **Câu hỏi thêm, G8** (đặt sau khi thấy lợi ích của xếp thứ tự nhỏ hơn mong đợi): mở thêm *một khả năng mới* đúng chỗ đáng giá hơn xếp thứ tự khéo? Bác bỏ khi trung bình nhỏ hơn hai lần. Chấm trên hạt 1001–1030.
6. **G7 vòng 1 trượt** (30 ca, hạt 2001–2005): trợ lý thường 67,7 và 67,9; có thêm sáu nguyên lý 67,8 và 67,9; động cơ 67,9; tối ưu 68,4. Mọi khoảng tin cậy của chênh lệch đều chứa 0. Khi lời kể đã nêu đủ cấu trúc, Thế Cơ không hơn trợ lý thường.
7. **G9, đặt ra sau khi G7 trượt, khóa trước khi có câu trả lời** (hạt 3001–3008, 40 ca, bỏ loại *Rộng rãi*). Lời kể bỏ sót chừng một nửa dữ kiện mà không báo, được hỏi lại 2 câu. So sánh chính: trợ lý thường được dặn thêm **một câu** ("hỏi cửa khép trước, rồi tới chỗ phải đợi") so với trợ lý thường tự chọn câu hỏi, mỗi nhánh hai bản lặp lấy trung bình từng ca. **Bác bỏ khi khoảng tin cậy 95% (bootstrap theo ca) của chênh lệch chứa 0.** So sánh phụ, không dùng để tuyên bố thắng: động cơ với câu hỏi theo luật, theo giá trị thông tin, theo trợ lý thường. Luật được chọn trên 120 tình thế dựng (hạt 101–124), nơi nó ngang hoặc hơn cách tính giá trị thông tin.
8. **G9 bị bác bỏ, ngược chiều.** Dặn thêm luật "hỏi cửa trước" làm trợ lý kém đi 0,67 điểm [−1,33; −0,13]. Trợ lý tự chọn câu hỏi: 63,2 và 63,8 (tối ưu 64,6). Động cơ tự chọn câu và tự lập kế hoạch: 63,0.
9. **G10, khóa trước khi có câu trả lời** (cùng 40 ca của G9, trợ lý mới). Ở G9 cả hai nhánh đều được phát danh mục năm chỗ hay bị bỏ sót. Tách ra ba mức, mỗi mức hai bản lặp: (i) trả lời thẳng; (ii) được hỏi lại 2 câu tự do, không có danh mục, một trợ lý khác giữ lời kể đủ đóng vai người kể; (iii) có danh mục (hai bản đã có). So **iii − ii** (danh mục có ích không) và **ii − i** (hỏi lại có ích không). Mỗi điều bị bác bỏ khi khoảng tin cậy 95% chứa 0. Không thêm phép thử nào khác trên trợ lý sau phép này.
10. **Kết quả G10.** Có danh mục hơn hỏi tự do 2,65 điểm [1,19; 4,36], hơn 13 ca, thua 1: **đứng vững**. Hỏi tự do hơn trả lời thẳng 1,43 [−0,54; 3,95]: **chưa chứng minh được**. Lưu ý về đề: nhánh có danh mục còn được báo trước một câu "người kể có thể bỏ sót điều quan trọng mà không tự nhận ra". Lợi ích đo được là của cả gói (lời báo và danh mục).
11. **G1** dựng sáu cặp, bốn cặp cho nước đi trái nhau, hai cặp không. G1 chỉ là phép chứng tỏ tồn tại.
12. **Sau phản biện độc lập** (không ngưỡng nào bị đổi). G2 ghi lại là *không phân định được*, vì kết quả đổi theo lưới ngày. G4 tính thêm sai số đo theo tỷ lệ với dao động của hệ (`kq_g4_ty_le.json`): bị bác bỏ cả khi đo sai vừa phải, miễn hệ êm. G6 tính lại chỉ trên lúc rảnh tay và còn ngỏ (`kq_g6.json`): 25,1%, vẫn dưới ngưỡng một nửa. G10 thăm dò cơ chế (`g7/vong3/co-che.json`): lợi ích không tới từ các câu được hỏi. Các phép tính ở mục này đều làm sau khi đã biết kết quả.
