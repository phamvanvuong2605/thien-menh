# Hướng dẫn khảo sát cụm (Thiên Tàng 01, Giai đoạn I)

Kho mã đã clone tại /home/claude/thien-menh (chỉ đọc). Mọi nhánh đã fetch ở dạng origin/<nhánh>.
Đọc tệp: `git -C /home/claude/thien-menh show origin/<nhánh>:<đường-dẫn>`.
Liệt kê: `git -C /home/claude/thien-menh ls-tree -r --name-only origin/<nhánh> -- <thư-mục>`.
PR và issue: `gh api repos/phamvanvuong2605/thien-menh/pulls/<n>` (body), `.../issues/<n>/comments`, `.../pulls/<n>/reviews`.

Đầu ra: MỘT tệp `/mnt/project-files/thien-tang/khao-sat/<ma-cum>.md`, tiếng Việt, gồm:

## 1. Nguồn đã đọc trực tiếp
Bảng: nhánh:đường-dẫn hoặc PR/issue số · ngày/commit nếu thấy · đã đọc toàn văn / đọc lướt · ghi chú.
## 2. Nguồn chỉ được nhắc đến (không tìm thấy hoặc không mở được), kèm nơi nhắc.
## 3. Trạng thái phê duyệt
Mỗi công trình: đã merge vào main / PR mở / PR đóng không merge / nháp; có câu nào của chủ dự án (Vương) hoặc tài liệu nói "đã duyệt/nghiệm thu" không — trích nguyên văn ngắn và nguồn. Không suy ra phê duyệt.
## 4. Đơn vị tri thức (6–15 cái có giá trị nhất của cụm)
Mỗi đơn vị theo khung:
- **Mã đề xuất**: <MÃ-CỤM>-NN · **Tên**
- **Luận điểm** (1–3 câu, lời của bạn)
- **Nguồn** (nhánh:đường-dẫn#mục, PR)
- **Loại**: có căn cứ khoa học / giả thuyết cần kiểm chứng / quyết định thiết kế / tư tưởng (Thiên Đạo) / phát hiện độc đáo
- **Bằng chứng** nguồn đưa ra (tài liệu khoa học được dẫn — ghi tên công trình như nguồn ghi; thử nghiệm thật hay mô phỏng; cỡ mẫu) và **phản chứng/giới hạn**
- **Độ tin cậy** (cao/vừa/thấp) và lý do — đánh giá của BẠN, không chép lời tự đánh giá của tài liệu
- **Trạng thái phê duyệt**
- **Liên hệ** với cụm khác (tên mã/khái niệm)
- **Khả năng chuyển hóa** thành năng lực Thiên Mệnh (1–2 câu) và **cách chứng thực** khả thi
## 5. Đánh giá thực chất theo bảy câu hỏi
(1) giá trị nhất (2) độc đáo (3) có căn cứ khoa học (4) giả thuyết cần kiểm chứng (5) thành quả quan trọng chưa được kế thừa (6) mâu thuẫn, trùng lặp, diễn giải lệch — giữa các vòng/nhánh và với cụm khác (7) vấn đề đã phát hiện nhưng chưa giải quyết.
Mỗi ý gắn nguồn. Phân biệt rõ "tài liệu tự nói" và "tôi kiểm tra thấy".
## 6. Ứng viên hồ sơ chuyển hóa (1–3)
Tri thức → Nguyên lý → Năng lực Thiên Mệnh → Trải nghiệm người chơi → Giá trị thực tế → Phương pháp chứng thực. Có thể kết luận "chưa nên thực thi".

Nguyên tắc: không bịa nguồn, số liệu hay kết quả thử. Nếu tài liệu dẫn nghiên cứu khoa học, ghi như tài liệu ghi và cho biết bạn có kiểm lại hay không (không bắt buộc kiểm lại; nếu kiểm, chỉ dùng WebSearch/WebFetch). Không coi đề xuất chưa duyệt là tư tưởng chính thức. Đánh giá thẳng, ngắn, có bằng chứng; không tóm tắt từng báo cáo. Độ dài 2.500–5.000 từ.
