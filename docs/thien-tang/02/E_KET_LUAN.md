# E · Kết luận Thiên Tàng 02

**Tóm lại:** Thiên Tàng 02 đạt ở cấp nguyên mẫu nghiên cứu có đối chứng, **chưa chứng thực được giá trị thực tế**.
Kho đã sạch hơn và khó phá hơn. Ở cả hai thí nghiệm mù, nhánh có kho được xếp nhất, nhưng mỗi ô chỉ một lần lặp và người chấm là AI.
Không có dữ liệu người thật nào.

## 1. Từng việc
| Việc | Kết quả | Vì sao |
|---|---|---|
| 1 Khảo chứng | **Đạt** | 3 lỗi đã biết sửa bằng đơn vị thay thế; thêm 3 lỗi của chính TT01; 7 đơn vị hạ mức; 10 kết quả âm giữ lại; thử phá luật 11/11 bị chặn mà không nới luật |
| 2 Hợp nhất | **Đạt** | 16 KU vào kho, 362/362 chuỗi khứ hồi, 5 bản chính được đánh dấu, không mở kho song song. Trường có cấu trúc bị dẹt |
| 3 Truy xuất độc lập | **Đạt một phần** | Đề và đáp án do tác nhân không đọc kho viết, khóa trước; 15/20, đủ cả bốn câu khó. Nhóm nội dung yếu (3,5/6). Tất cả vai đều là Claude |
| 4 Kế thừa thực tế | **Đạt một phần** | Hai công trình đang chạy (#81 dòng A; Thiên Uy/Sinh mệnh dòng B), làm trên bản sao. Không được phối hợp với chủ dòng |
| 5 Chuyển hóa có đối chứng | **Đạt một phần** | Có đối chứng, khóa đề, thang và bộ thử, chấm mù, có nguyên mẫu chạy được. Chưa khóa ngưỡng kết luận; n = 1; che mù hở; một bộ thử hỏng |
| 6 Rà hồ sơ | **Đạt** | HSCH-01 bỏ khuôn câu cứng; HSCH-02…05 thành đầu vào cho dòng có chủ; HSCH-06 có nguyên mẫu, lỗi đã nêu, không hậu quả vĩnh viễn |
| 7 Tăng trưởng | **Đạt** | Một nạp mới (TT-LT-102), hai lần sửa thật có lịch sử, tác nhân khác hỏi lại đạt; có băm trước và sau |

## 2. Phản chứng với chính Thiên Tàng
- E-B: nhánh có kho viết văn kém hơn (R6 1/2 so với 2/2). Kho có thể làm lời nói an toàn nhưng nhạt.
- E-B: cách biệt 13 so với 12 nằm trong mức một người chấm khác có thể đảo.
- Bài kiểm định C mất điểm chủ yếu vì kho tóm tắt thiếu chi tiết. Một tác nhân đọc thẳng tệp gốc có thể làm tốt hơn; chưa đo.
- Mức 15/15 của bài kiểm TT01 là do câu hỏi tự viết; đề độc lập TT02 cho 15/20.
- Nhánh có kho tốn thêm khoảng 19–24% token so với nhánh không kho ở cả hai bài.
- Lỗi chung của cả hai nhánh (điềm báo theo cảnh giới, nhiều giá trị Khoảng Lắng) cho thấy kho chưa chặn được lỗi mà chính nó đã ghi (TT-SM-010 nói sinh linh độc lập với người chơi).

## 3. Giới hạn
- Không người thật. Mọi chấm là AI chấm AI, cùng họ mô hình.
- Một lần lặp mỗi ô. Lần chạy đầu ngày 30/12 dừng vì giới hạn sử dụng trước khi bài nào ghi được tệp; thiết kế thu gọn trước khi chạy lại, ghi trong `KHOA.txt`.
- Nguồn web đọc qua lớp tóm lược tự động, không đọc PDF từng dòng.
- Tài khoản GitHub dùng chung, nên phần lớn "Vương đã duyệt" trên GitHub chỉ là lời thuật lại.

## 4. Chờ Vương quyết
1. Có duyệt HSCH-01 dạng **ba điều cấm** (không tiên tri, không phán người, không kể công đời thực khi không kiểm được) thay cho ba khuôn câu không.
2. Có gửi gói HSCH-03 (nguyên mẫu E-A có kho, căn cứ đã sửa, danh sách các giá trị Khoảng Lắng đang mâu thuẫn) cho chủ trì #81 không, và chọn độ dài Khoảng Lắng nào.
3. Có tiếp HSCH-06 (sinh trưởng theo thời gian thế giới) làm hướng trọng tâm của Thiên Tàng không; mốc thời gian theo thế giới chung hay theo bản lưu (`GROWTH.md` hiện ghi thế giới chung).
4. Chủ các nhánh khác sửa lỗi Thiên Tàng tìm ra: E33 → E21 và "21 RCT" ở Hóa Đạo; dấu thay thế cho TDE-12 ở Truyền Đạo; 36% → 33,6% ở GP01; ghi chú đính chính cho G-07 (PR #70).
5. Có cho Thiên Tàng nạp lời Vương trong các cuộc trò chuyện claude.ai về Thiên Mệnh làm nguồn gốc mức `truc-tiep-cua-vuong` không.
6. Muốn chứng thực tiếp thì cần: nhiều lần lặp mỗi ô, một người chấm không phải Claude, và người thật đọc lời NPC.

## 5. Vận hành sau thời gian khuyến mãi
- Kho chỉ là tệp Markdown và ba công cụ Python (`kiem_kho.py`, `tra_kho.py`, `sua_don_vi.py`, kèm `thu_tan_cong.py`), không cần dịch vụ nào. Chạy kiểm và tra không tốn hạn mức AI.
- Mỗi lần dùng AI có giá: một nhánh thí nghiệm khoảng 190–245 nghìn token; một lần chấm khoảng 190 nghìn; một lần trả lời 20 câu từ kho tương tự. Nên chỉ chạy thí nghiệm khi có câu hỏi thiết kế thật.
- Nhịp đề nghị: mỗi PR nghiên cứu mới thì nạp phần đã đổi (tệp, commit) bằng `sua_don_vi.py`, chạy `kiem_kho.py`; mỗi tháng một lần hỏi lại một bộ câu của người ngoài.
- Bất kỳ phiên Claude, Codex, ChatGPT hay Gemini nào cũng đọc được kho từ nhánh; không phụ thuộc Claude Duet.
