# Cân bằng ban đầu

- EXP gốc của năm mức khó lần lượt là 10, 25, 50, 100 và 200. Ưu tiên nhân EXP với 0,9 / 1 / 1,2. Mục tiêu rất dễ hoặc dễ sau bốn mục tiêu nhỏ cùng ngày nhận 40% phần thưởng.
- Linh thạch theo công thức `3 + 3 × bậc khó`, linh lực theo `6 + 2 × bậc khó` với bậc khó từ 0. Áp dụng hệ số giảm dần và làm tròn, tối thiểu 1 mỗi tài nguyên. Mỗi mục tiêu tăng một điểm thuộc tính lĩnh vực.
- Cấp độ bằng `1 + floor(EXP / 75)`, tối đa 100. Cảnh giới Phiên 1 là Phàm Nhân.
- Cấp 1 có 26 sinh mệnh, 5 công kích, 2 phòng ngự và 6 tốc độ. Mỗi cấp tăng 5 sinh mệnh, 3 công kích, 1 phòng ngự và 1 tốc độ. Thể chất tăng sinh mệnh và phòng ngự. Ý chí và Năng lực có thể tăng công kích. Tốc độ là thuộc tính hiển thị trong Phiên 1, lượt người chơi luôn đi trước.
- Mộc Kiếm tăng 6 công kích. Đòn đánh lấy công kích trừ phòng ngự, tối thiểu 1. Kiếm Khí thêm 6 sát thương thô và tiêu 2 linh lực. Thủ thế giảm 3 sát thương thô gây ra và giảm 5 sát thương phản đòn.
- Chi phí mở bốn trận lần lượt là 3, 5, 7 và 10 linh lực. Chi phí giữ nguyên khi rút lui. Chiến thắng đầu tiên mỗi ải thưởng 20 / 35 / 55 / 100 EXP và 8 / 14 / 22 / 40 linh thạch.
- Phiên tập trung thưởng EXP bằng số phút (tối đa 30) và 1 linh lực mỗi 5 phút làm tròn lên (tối đa 10).
- Linh thạch tích lũy trong phiên này. Chức năng tiêu linh thạch và cân bằng tăng cấp dài hạn nằm trong lộ trình tiếp theo.

## Sổ hành trình 0.2.7

- Giữ EXP gốc và hệ số ưu tiên của mục tiêu. Thời lượng khai báo từ trên 20 phút thêm hệ số `1 + min(0,2, (phút − 20) / 500)`. EXP mỗi khoản tối đa 240 và linh lực tối đa 14 trước trần ngày.
- Từ lần thưởng rất dễ hoặc dễ thứ năm trong ngày, áp dụng 40% với tối thiểu một đơn vị cho mỗi phần thưởng có gốc dương. Tổng thưởng nhiệm vụ mỗi ngày tối đa 750 EXP, 130 linh thạch, 135 linh lực và 12 điểm thuộc tính. Hoàn thành và tiến độ vẫn được ghi khi chạm trần.
- Mốc dài hạn lấy hiệu giữa hai phần ngân sách tích lũy đã làm tròn xuống. Mốc cuối mới cộng một điểm thuộc tính trong giới hạn ngày. Các cuộc gặp và phiên tập trung dùng quy tắc hiện hành. Thời lượng khai báo là dữ liệu ước tính, còn thời gian trong tổng kết lấy từ phiên tập trung đã kết thúc.

## Tu luyện 0.2.8

- Giữ số giây đã xác nhận. Tính phần thưởng và tiến độ nhiệm vụ trên số phút tròn. Phiên ngắn vẫn ghi thời gian.
- Thưởng Bế quan riêng tính bằng chênh lệch của hàm tích lũy theo phút trong ngày. 25 phút đầu được 1 EXP/phút, 35 phút kế tiếp 0,5 EXP/phút, phần phút tiếp theo 0,2 EXP/phút. Linh lực là 1 mỗi 5 phút trong 60 phút đầu, rồi 1 mỗi 15 phút. Tổng ngày tối đa 54 EXP và 16 linh lực từ nguồn này.
- Phút dùng để cộng nhiệm vụ nhận thưởng theo ngân sách nhiệm vụ và cột mốc hiện có. Phần vượt chỉ tiêu còn thiếu hoặc phiên dùng làm ghi chú liên kết đi vào ngân sách Bế quan riêng. Ngày nhận thưởng Bế quan lấy theo mốc kết thúc phiên. Nhiệm vụ liên kết dùng kỳ đã chọn lúc bắt đầu.
- Tạm dừng, kỳ nghỉ và khoảng gián đoạn chưa xác nhận có mức thưởng bằng 0. Sổ nhận thưởng giữ mã phiên, giây xác nhận, phút đã góp và nguồn.

## Thanh Trúc Lâm 0.3.0

| Hành động | Tầm theo tọa độ chiến đấu | Nhịp và chi phí |
| --- | --- | --- |
| Kiếm kích | 92, trong cung trước mặt | Chuẩn bị 0,16 giây. Hồi `max(0,34; 0,68 − (tốc độ − 6) × 0,019)` giây. |
| Thanh Phong Kiếm Khí | Bay tối đa 460 ở tốc độ 610/giây | Chuẩn bị 0,20 giây. Hồi 2,25 giây. Tiêu 2 linh lực. |
| Linh Khí Hộ Thể | Bản thân | Tồn tại 1,35 giây. Hồi 5,1 giây. |
| Bộ Pháp | Di chuyển nhanh tối đa 136 | Tồn tại 0,23 giây và miễn trúng đòn trong lúc né. Hồi 2,1 giây. |

Sát thương cơ bản là `max(1, round(công kích − phòng ngự))`. Kiếm khí thêm 6 công kích trước khi trừ phòng ngự. Hộ thể nhân sát thương còn lại với 0,42 rồi làm tròn lên. Thể chất và chỉ số trang bị lấy từ nhân vật hiện có khi vào rừng. Phần thưởng ghi ngay, chỉ số cấp mới áp dụng ở lần vào kế tiếp.

| Quái | Sinh mệnh | Công kích | Phòng ngự | Chuẩn bị | Nhịp nghỉ | Thưởng lần đầu |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Thanh Lang | 37 | 8 | 2 | 0,43 giây | 0,86 giây | 35 EXP, 11 linh thạch |
| Trúc Lâm Yêu | 62 | 13 | 4 | 0,82 giây | 1,27 giây | 55 EXP, 18 linh thạch |

Một mục tiêu khó 1 cho 25 EXP. Hạ lần đầu cả hai đối thủ nâng tổng lên 115 EXP, đủ đạt cấp 2. Có thể hoàn thành bằng Kiếm kích và né khi hết linh lực. Rừng không thu phí vào.

## Thanh Trúc Lâm 0.3.1

- Liên kích chạm ở 0,16 / 0,21 / 0,29 giây, tầm 92 / 103 / 112 và cộng 0 / 2 / 5 công kích. Thu chiêu gốc 0,29 / 0,27 / 0,33 giây, giảm 0,012 giây mỗi điểm tốc độ trên 6, tối thiểu 0,20 giây. Cửa sổ nối từ lúc chạm là 1,02 giây, đệm ở 0,18 giây cuối.
- Lạc Diệp Trảm tầm 126, +4 công kích mỗi mục tiêu, chi phí 2, hồi 3,8 giây. Thiên Lôi tầm 386 và bán kính 82, +5 công kích, choáng 0,94 giây, chi phí 3, hồi 7,6 giây. Hàn Băng tầm 380 và bán kính 98, +1 công kích, giảm 46% tốc độ trong 3,1 giây, chi phí 2, hồi 6,2 giây.
- Trạng thái cùng tên giữ hạn xa hơn. Choáng dừng hành động và kéo dài nhịp nghỉ ít nhất 0,18 giây sau khi tỉnh. Chậm chỉ tác động dịch chuyển và vẫn đếm thời gian khi bị choáng.
- Thưởng quái giữ giới hạn lần đầu. Người chơi cấp 1 có thể giữ linh lực và dùng liên kích với né. Tự chiến tiết kiệm giữ tối thiểu 4 linh lực, mỗi lần bật kéo dài tối đa 24 giây.

## Cảnh giới 0.3.3

- Tu vi = EXP từ khoản thưởng mục tiêu và cột mốc đủ ghi nhận + 2 × số phút tròn tập trung đã xác nhận + min(18, 3 × số điểm Tâm cảnh tăng qua mục tiêu). Công thức dùng tổng thời gian đã lưu và cả lịch sử mục tiêu còn ghi nhận. EXP chiến đấu, linh thạch và số dư linh lực nằm ngoài công thức.
- Nhập Luyện Khí cần ít nhất 145 tu vi và một trong ba đường. Bốn khoản thưởng mục tiêu, hoặc 70 phút, hoặc hai khoản thưởng và 30 phút. Với đường chỉ tập trung, ngưỡng tu vi thực tế đạt từ 73 phút. Một khoản đóng góp chỉ ghi tiến độ mà chưa trao thưởng không được tính thêm.
- Tính mốc Sơ kỳ, Trung kỳ, Hậu kỳ và Viên mãn tại 145, 240, 390 và 560 tu vi. Mốc tu vi lúc nhập đạo là giá trị tối thiểu để hiển thị giai đoạn Luyện Khí. Hoàn tác sửa lại căn cơ hiện tại. Cảnh giới và lựa chọn đã xác nhận được giữ.
- Thưởng lần đầu +4 sinh mệnh và +1 phòng ngự. Công kích, EXP, linh lực, đồ đeo và cơ hội thưởng quái giữ theo công thức cũ. Ở cấp 2 với phòng ngự cơ bản 3, đòn công kích 13 của Trúc Lâm Yêu gây 10 sát thương trước nhập đạo và 9 sau nhập đạo khi không dùng Hộ Thể.
- Tâm cảnh phản ánh điểm của nhân vật. Dữ liệu này chỉ dùng trong game.

Mô phỏng dùng giao dịch thêm và hoàn thành mục tiêu, đồng hồ tích lũy mỗi phút rồi xác nhận. Giả định ưu tiên Vừa, lĩnh vực Học tập, chưa có thưởng chiến đấu và chưa tiêu linh lực.

| Nhịp thử | Mỗi ngày có hoạt động | Lần đầu đủ căn cơ | Tu vi | Cấp | Linh lực |
| --- | --- | ---: | ---: | ---: | ---: |
| Ít thời gian | 1 việc rất dễ và 5 phút | Ngày hoạt động thứ 8 | 160 | 2 | 56 |
| Đều đặn | 1 việc dễ và 10 phút | Ngày hoạt động thứ 4 | 180 | 2 | 40 |
| Nhiều hoạt động | 2 việc độ khó 2 và 20 phút | Ngày hoạt động thứ 2 | 280 | 4 | 48 |

Đây là kết quả của các kịch bản kiểm thử. Ngày hoạt động có thể cách nhau. Căn cơ đủ là điều kiện mở đột phá bất kể lịch đăng nhập.

## Kế hoạch tuần và dài hạn 0.3.3b

- Phiên bản lưu vẫn là v2. Tiến độ đo giờ được ghi bằng phút nguyên. Một lần ghi có nguồn và kỳ cố định, cùng danh sách các cấp đã nhận. Bế quan chỉ chuyển số phút đã xác nhận và còn thiếu trong công việc được liên kết.
- Với tuyến liên kết mới, việc chuyển tiếp được ghi giữa Ngày, Tuần và Dài hạn. Một kỳ nguồn hoặc tuần trung gian đã chuyển công sức lên đích khác dùng mốc hoàn thành có giá trị tài nguyên bằng 0. Thưởng dựa vào đích cuối và cột mốc của đích. Tuần độc lập nhận ngân sách nhiệm vụ cũ khi đủ chỉ tiêu.
- Thưởng cột mốc là chênh lệch giữa các phần ngân sách đã làm tròn xuống. Trần thưởng ngày và giảm dần mục tiêu nhỏ giữ nguyên. Những mốc rất nhỏ có thể làm tròn về 0 ở một hoặc nhiều tài nguyên. Sổ hiển thị dự kiến và phần đã nhận.
- Hoàn tác thu hồi đóng góp và mốc rơi xuống dưới chỉ tiêu. Thời lượng Bế quan đã xác nhận và linh lực đã sử dụng vẫn được ghi. Với một khoản cố định chỉ góp khi hoàn thành, thu hồi bất kỳ phần nào làm công việc chưa hoàn thành sẽ hủy lượng góp đã chốt. Sổ giữ lịch sử hoàn tác.
- Chuyển phần còn lại sang tuần sau tạo kế hoạch mới với tiến độ ban đầu bằng 0. Tuần đã kết thúc giữ số đã làm và khoản thưởng hiện có. Phần còn lại của chỉ tiêu phần trăm được lập lại theo điểm phần trăm.

## 0.3.5 · Bãi trúc và Thủy Tức

| Lượt | Phần thưởng lần đầu | Đặc điểm |
| --- | --- | --- |
| Tinh Anh | 18 EXP, 8 linh thạch, Ngọc Trúc | Đòn lao theo đường, hở thế 1,08 giây sau đòn. |
| Thanh Lang Vương | 30 EXP, 13 linh thạch, Áo Huyền Lâm | Đổi giai đoạn ở 50%, hở thế 1,45 giây sau Vòng Chấn Sơn. |
| Người giữ nước | Thủy Tức qua một trong hai nhánh | +0,45 giây Hộ Thể. Mỗi nhánh có lời kể và nhân duyên riêng. |

Né đúng báo đòn cho 1,15 giây phản công. Cú Kiếm kích hoặc Lạc Diệp Trảm trúng đầu tiên cộng 4 sát thương vào một đối thủ. Hở thế của Tinh Anh và thủ lĩnh cộng thêm 2 sát thương vào đòn trúng. Tự chiến dừng ở 23% sinh mệnh hoặc thấp hơn. Liên kích và đạn kiếm khí vẫn dùng công thức công kích trừ phòng ngự. Phần thưởng giao chiến lặp lại không cấp thêm tài nguyên.

## 0.3.5c · Tập và thử bộ chiêu

Sát thương, hồi chiêu đã thiết kế, nguồn thu từ mục tiêu và thưởng lần đầu ở bãi giữ số cũ. Một nhân vật mở bãi từ mục tiêu đầu tiên có thể đánh thường, né và dùng Hộ Thể kể cả đã tiêu hết linh lực. Lượt tập cho 10 linh lực mượn, đủ năm lần Thanh Phong Kiếm Khí. Có thể phối hợp cả bộ chiêu đang sở hữu. Tập lại làm mới tài nguyên mượn và giữ tài nguyên thật.

## 0.3.5d · Bốn đối thủ của Thanh Trúc Lâm

Nhân vật trang bị Mộc Kiếm, tăng cấp qua mục tiêu Học tập. Hàng Luyện Khí dùng hành động đột phá thực tế. Cấp 3 Luyện Khí mặc đủ Ngọc Trúc và Áo Huyền Lâm có 11 phòng ngự, tương ứng +2 và +4 từ hai món. Mỗi điểm tốc độ trên 6 giảm 12 ms thu kiếm, với giới hạn 200 ms. Hộ Thể và Bộ Pháp miễn linh lực. Thủy Tức tăng 0,45 giây Hộ Thể; sinh mệnh phục hồi khi rời bãi và bắt đầu lượt khác.

| Nhân vật | HP | Công kích | Phòng ngự | Tốc độ | DPS chuỗi kiếm trên Thanh Lang¹ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Phàm Nhân 1 | 26 | 11 | 2 | 6 | 21,9 |
| Phàm Nhân 2 | 31 | 14 | 3 | 7 | 28,4 |
| Phàm Nhân 3 | 36 | 17 | 4 | 8 | 35,2 |
| Luyện Khí 3 | 40 | 17 | 5 | 8 | 35,2 |

¹ DPS lý thuyết của ba thế trong tầm theo thời gian ra đòn và thu kiếm. Chạy `node tools/grove-balance.js` để thấy cả DPS mô phỏng, thời lượng và tiêu hao ở từng đối thủ.

| Đối thủ | HP | Công kích thô | Phòng ngự | Tốc độ | Phát hiện | Đòn trúng Phàm Nhân 3 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Thanh Lang | 25 | 6 | 2 | 151 | 298 | 2–3 |
| Trúc Lâm Yêu | 40 | 8 | 4 | 72 | 301 | 4–6 |
| Thanh Lang Tinh Anh | 70 | 10 | 4 | 170 | 340 | 5–8 mỗi nhịp |
| Thanh Lang Vương | 140 | 12 | 6 | 124 | 384 | 6–9 mỗi nhịp thường, 12 với Vòng Chấn Sơn |

Sát thương quái lấy `max(1, round(công kích + hệ số đòn − phòng ngự nhân vật))`. Hộ Thể nhân tiếp 0,42 và làm tròn lên. Kháng choáng và kháng làm chậm giảm thời lượng lần lượt bằng hệ số 1/1, 0,90/0,91, 0,82/0,80 và 0,68/0,70 theo thứ tự bảng. Hệ số sát thương trực diện khi thủ thế là 0,48 với Tinh Anh, 0,18 với Vương. HP cố định theo loại quái.

| Kịch bản mô phỏng | Sói | Yêu | Tinh Anh | Vương | Cả lượt tuần |
| --- | ---: | ---: | ---: | ---: | ---: |
| Phàm Nhân 1, Mộc Kiếm, 0 linh lực, ra đòn sớm | 2,5 s | 4,3 s | 7,6 s | 17,7 s | 5,3 s |
| Phàm Nhân 1, chờ khe phản công | 3,3 s | 6,1 s | 11,6 s | 19,8 s | 7,6 s |
| Phàm Nhân 3, chờ khe phản công | 1,9 s | 4,1 s | 7,5 s | 11,8 s | 4,9 s |

Mô phỏng tự chiến thường cấp 1 thắng lượt tuần với 16/26 HP và 0 linh lực, cấp 2 thua Vương khi đứng trong nhiều đòn. Luyện Khí cấp 3 phối hợp Kiếm Khí và kiếm thường thắng lượt tuần với 40/40 HP và dùng 4 linh lực. Thời lượng đo được vẫn ngắn hơn các dải tham chiếu 5–10 / 8–15 / 15–30 / 30–60 giây. Dữ liệu này đo kịch bản định sẵn trên vòng lặp 60 Hz. Khả năng đọc hình báo, tỷ lệ trúng và thời lượng của người chơi thật chưa có số đo.

## 0.3.5e · Cân bằng ở nguyên mẫu

Bãi thử dùng Phàm Nhân cấp 1 với 26 HP, 11 công kích, 2 phòng ngự và 0 linh lực. Hai chế độ dùng cùng 25 HP của Thanh Lang và 40 HP của Trúc Lâm Yêu trong phép thử hai đối thủ. Giảm tầm ba thế kiếm nguyên mẫu xuống 66 / 72 / 79 đơn vị trước khi tính bán kính thân đích. Tư thế đánh có bước tiến ngắn. Đòn thứ ba hoặc phản công đúng lúc có thể cắt pha chuẩn bị của Thanh Lang.

Chạy `node tools/grove-benchmark.js` để đối chiếu cùng kịch bản. Lượt một đối thủ kết thúc sau 3,23 giây ở đối chứng và 3,41 giây ở nguyên mẫu, cả hai còn 21/26 HP. Lượt hai đối thủ kết thúc sau 6,65 và 6,88 giây, cả hai còn 15/26 HP. Đây là thời lượng của kịch bản thử cố định, chưa phải phân bố thời lượng người chơi.

## 0.3.5f · Điều chỉnh riêng cho bãi thử

| Đối thủ | HP | Công kích | Phòng ngự | Tốc độ đi/chạy | Đòn và mốc chạm |
| --- | ---: | ---: | ---: | ---: | --- |
| Thanh Lang | 28 | 7 | 2 | 82 / 169 | Vồ 700 ms, cắn 470 ms |
| Trúc Lâm Yêu | 43 | 10 | 4 | 71 / 91 | Quét 810 ms, đập 1.030 ms |

Thanh Vân giữ 26 HP, 11 công kích và 2 phòng ngự. Thanh Lang gây 5 khi cắn và 6 khi vồ. Trúc Lâm Yêu gây 8 khi quét và 10 khi đập. Hộp nhận đòn và đĩa chân tách riêng, thời điểm va chạm vẫn do máy mô phỏng quyết định. Chạy `node tools/grove-duel-benchmark.js` để lặp lại các tình huống.

| Kịch bản mẫu | 0.3.5e | 0.3.5f |
| --- | --- | --- |
| Thanh Lang | 3,41 s · 21 HP còn lại | 3,23 s · 26 HP còn lại |
| Trúc Lâm Yêu | 5,49 s · 26 HP còn lại | 5,34 s · 26 HP còn lại |
| Hai đối thủ | 6,88 s · 15 HP còn lại | 5,93 s · 8 HP còn lại |

Lượt hai đối thủ gây áp lực cao hơn trong chuỗi mẫu, còn thời lượng ngắn hơn do khoảng cách giao chiến và nhịp đòn khác. Chỉ số trên dành cho các kịch bản trong bộ nhớ. Cần quan sát người chơi thật trước khi quyết định nhịp nào phù hợp.

## 0.3.5h · Nhịp và khoảng phản công trong bãi thử

Giữ chỉ số từ 0.3.5g cho HP, công kích, phòng ngự, tốc độ, vùng chạm, khoảng lấy đà và thu thế. Thanh Lang cắn nhanh và lùi chéo sau khi ra đòn. Trúc Lâm Yêu lấy đà lâu hơn, có vùng quét rộng và hở thế lâu hơn. Thanh Vân Bộ giữ 1,95 giây hồi và 191 ms miễn sát thương. Bãi thử thử hai hành động vật lý ở 0 linh lực.

Khi hai đối thủ cùng còn sống, mốc tiếp xúc cách nhau tối thiểu 600 ms giữa hai nguồn. Trong phép thử đứng giữa hai quái 20 giây với HP tăng riêng cho dụng cụ đo, khe nhỏ nhất từ 37 ms ở 0.3.5g lên 602 ms ở 0.3.5h, với số mốc tiếp xúc từ 20 xuống 18. Cả hai quái vẫn tham gia. Mẫu đánh trả tiêu chuẩn đến đích sau 3,01 / 5,28 / 5,96 giây ở trận sói, yêu và hai quái, tương ứng còn 26 / 26 / 18 HP ở hai phiên bản. Số đo lấy ở mô phỏng 120 Hz.

## 0.3.6 · Lượt chính thức

Tuần rừng giữ chỉ số cơ bản của Thanh Lang và Trúc Lâm Yêu từ 0.3.5d, với vùng chạm và nhịp chuẩn bị của 0.3.5h. Thanh Vân Bộ đi tối đa 103 đơn vị trong 245 ms, hồi 1,95 giây và tránh sát thương trong 191 ms giữa động tác. Quái cùng sống giữ khoảng tiếp xúc tối thiểu 600 ms giữa hai nguồn. Kiếm kích dùng cùng vùng lưỡi kiếm với bãi thử và thời gian thu kiếm theo Tốc độ. Bước né đúng vùng mở thêm 2 sát thương cho cú đánh đầu trong lúc hở thế. Né thành công bằng Bộ Pháp mở thêm 4 trên đối thủ vừa né.

Nhân vật cấp 1 với Mộc Kiếm và 0 linh lực thắng lượt tuần rừng trong mô phỏng có kịch bản. Tự chiến hoàn thành sau khoảng 6,16 giây và còn 20/26 HP. Điều khiển mô phỏng né hoặc hộ thể hoàn thành sau khoảng 6,97 giây và còn 26/26 HP. Các thời lượng trên lấy từ bước 120 Hz.

Thưởng EXP và linh thạch theo mốc thắng đầu của từng đối thủ. Mỗi loại nguyên liệu chỉ được ghi một lần trong ngày theo giờ địa phương. Hai nguyên liệu pha một thang hồi tối đa 12 HP. Dưỡng thương tại làng hồi đầy HP. Linh lực tích lũy qua mục tiêu, Bế quan và các nguồn đã có.

## 0.3.7 · Kỳ ngộ và nhịp thu kiếm

Lá Ngưng Lộ hồi tối đa sáu HP và thu hoạch một lá mỗi ngày địa phương. Thuốc dưỡng thương tiếp tục hồi tối đa 12 HP từ nanh và Mộc tinh. Hồi phục bằng lá cần còn sinh mệnh và đang mang vết thương. Dưỡng thương bằng lá và giúp Thanh Lang dùng chung số lượng Lá Ngưng Lộ.

Kiếm Sắt Thanh Khê cần cấp 2 và phí sửa sáu linh thạch. Thanh Khê có 5 công kích và giảm tối đa 55 ms thu Kiếm kích ở bãi trúc. Mộc Kiếm có 6 công kích. Giới hạn thu thế là 200 ms. EXP và linh thạch từ lần thắng đầu và giới hạn nguyên liệu chiến đấu theo ngày tiếp tục dùng dữ liệu 0.3.6.

## 0.3.8 · Lực đòn, thân pháp và phòng hộ

Hắc Thiết cần cấp 2 và giá 14 linh thạch, +9 công kích và thu Kiếm kích chậm hơn tối đa 80 ms so với kiếm không đổi thu thế. Trong phép thử cố định cấp 2, thu thế đòn đầu Thanh Khê 217 ms và Hắc Thiết 352 ms. Sát thương lên Thanh Lang lần lượt 11 và 15. Thanh Y giá 7, +4 HP tối đa. Mặc hoặc tháo giữ HP hiện tại trong giới hạn mới. Thanh Trúc Ngoa giá 7 và một nguyên liệu mỗi loại, tăng 12 đơn vị/giây cho bước đi và chạy tự do ở bãi trúc. Tĩnh Vân Ngọc có +0,25 giây Hộ Thể ở Luyện Khí. Hai món giày và ngọc lấy hiệu ứng từ cùng chỉ số mà giao diện so sánh đọc.

## 0.3.9 · Tu vi, công pháp và Khai Mạch

Dẫn Khí cộng `min(6, floor(phút Dẫn Khí / 5))` cho từng ngày xác nhận. Thanh Mộc nâng Lá Ngưng Lộ từ 6 lên 8–9 HP và thuốc từ 12 lên 14–15 HP. Thiết Cốt cộng 1–2 phòng ngự. Mốc thứ hai của Thanh Mộc và Thiết Cốt cần 20 phút Bế quan với công pháp tương ứng.

Mỗi bậc thuần thục giảm 25 ms thu Lạc Diệp, cộng 120 ms Hộ Thể hoặc giảm 100 ms hồi Thanh Vân Bộ. Thanh Khê giảm thêm 40 ms thu Lạc Diệp. Dấu tính theo lượt thắng và ngày, số dấu cần cho bốn mốc tiếp theo là 1, 2, 4, 6. Khai Mạch tăng 1 phòng ngự mỗi bậc từ Trung kỳ. Hậu kỳ và Viên mãn mỗi bậc cộng thêm 1 công kích. Tác dụng trên bãi thử riêng tiếp tục dùng các kịch bản đối chứng đã có.

## Đường tu 0.4.0

Thước đo chính là số lần thiết lập và tận dụng cửa sổ chiến thuật. Kiếm Thế chỉ cộng vào một điểm chạm. Băng Lôi dựa vào cùng đối thủ và tính kháng sau khi cộng thời lượng, đổi phần làm chậm còn lại lấy một lần choáng dài hơn. Hộ Thể Phản Kích chỉ mở khi hấp thụ sát thương đúng nhịp và chỉ trả lên đối thủ đó. Cả ba dùng chi phí võ học sẵn có. [Quy tắc và số đo 18 lượt](CULTIVATION_PATHS.md)

## Kiếm đạo 0.4.1

Kiếm Thế tích từ chạm kiếm hoặc phản công sau né, giữ tối đa ba nhịp. Kinh Hồng dùng hết thế khi bắt đầu, chạm sau 390 ms, có 540 ms thu đòn và hồi tối thiểu 2,8 giây. Đòn hẹp ưu tiên đúng hướng và thưởng thêm khi đối thủ hở thế. Cấu hình Phàm Nhân và Luyện Khí cùng dùng Mộc Kiếm, kiểm tra ở cả mức 0 linh lực. [Số đo từng trận](RELEASE_0.4.1.md#mô-phỏng-và-cách-xác-minh)
