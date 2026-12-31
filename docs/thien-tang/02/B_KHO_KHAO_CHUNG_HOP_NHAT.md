# B · Kho sau khảo chứng và hợp nhất

Kho: `../kho/`, 145 đơn vị, 376 liên kết; `kiem_kho.py`: ĐẠT, 0 cảnh báo (31/12/2026). Biên bản đầy đủ: `../kho/kiem-dinh/KHAO_CHUNG_02.md`, `../kho/kiem-dinh/HOP_NHAT_02.md`.

## 1. Khảo chứng
**Ba lỗi trích dẫn đã biết** (kiểm ở bài gốc, sửa bằng đơn vị thay thế, đơn vị cũ thành `loi-thoi`, không xóa):
- Wang, Wang & Gai 2021 là phân tích gộp về **MCII**, không phải Nếu–Thì đơn thuần; bài không nói gì về RCT. Câu "tác giả nói rõ không phải tất cả là RCT" do chính Thiên Tàng 01 viết sai. Thay bằng Gollwitzer & Sheeran 2006 (94 phép thử, d = 0,65) và Sheeran, Listrom & Gollwitzer 2025 (642 phép thử, 0,27 ≤ d ≤ 0,66). TT-LT-003 → **TT-LT-101**.
- Macnamara: cả hai bộ số có thật (2014 và đính chính 2018, 14% phương sai). Chữ "phần lớn biến thiên" của Thiên Tàng 01 sai. TT-TD-002 → **TT-TD-101**.
- Budzyń 2025: mã đúng E21; Hóa Đạo ghi E33 ở 5 chỗ (sửa là việc của chủ nhánh Hóa Đạo).
- Thêm: nhận định "Singh 2024: 2–5 tháng là thu hẹp" của Thiên Tàng 01 sai, tác giả viết đúng như vậy.

**Thang tin cậy chuẩn hóa** cho mọi tác nhân: `cao` chỉ khi nguồn chính của mỗi vế đã mở, chạy lại hoặc có người thật. Rà 54 đơn vị; 7 đơn vị hạ từ `cao` xuống `vua` (TT-SM-001, 005, 006, 014, TT-TCO-005, 011, TT-LD-012). Bộ kiểm nay báo lỗi khi `cao` chỉ dựa trên mô phỏng hay AI chấm AI.

**Kết quả âm giữ lại** (10 mục): khoảng tin cậy Budzyń chưa kiểm; số người tham gia của Gollwitzer & Sheeran 2006 không có trên trang tóm tắt; "88 nghiên cứu" của Macnamara chưa kiểm; README GP01 ghi 36% trong khi tệp đo 33,6%; không chạy lại được bench trình duyệt; không tìm được lời Vương tự gõ cho 12 đơn vị định hướng.

## 2. Thử thật luật "không ghi đè" (không nới luật để qua)
`cong-cu/thu_tan_cong.py` chép kho sang thư mục tạm và thử 11 cách phá luật. Lần đầu chỉ chặn 7/11: ba lỗ thật (đổi loại thành tư tưởng khi chưa duyệt; nâng phê duyệt có lịch sử nhưng không nguồn gốc; `cao` chỉ với AI chấm AI) đều chỉ là cảnh báo. Đã nâng thành lỗi, không đổi ca thử. Một ca thử tự sai (đơn vị đã ở mức cao) được sửa ca. Kết quả cuối: **11/11 bị chặn**, chạy lại ngày 31/12 sau mọi sửa đổi.

`cong-cu/sua_don_vi.py` là đường sửa duy nhất được khuyến nghị: tự thêm `lich_su`, có `--noi` để nối một mục mà lịch sử chỉ ghi phần thêm. Lỗi ban đầu của công cụ (chép nguyên danh sách cũ và mới vào lịch sử) đã sửa; phần lịch sử phình to ở TT-LT-003 (khoảng 20 KB) được giữ vì lịch sử không được xóa.

## 3. Hợp nhất kho song song Hóa Đạo
16 KU của `research/hoa-dao-01@9b80c43` thành TT-HD-101…116, giữ mã KU gốc, nguồn và nhãn; tất cả `de-xuat`, `tich_hop: nhanh`.
Kiểm khứ hồi: 362/362 chuỗi gốc có nguyên văn trong tệp mới. Không KU nào đạt `cao` (không có bằng chứng người thật).
Trùng lặp đã đánh dấu bản chính (`don_vi_chinh`), không xóa: TG-001 → LD-002, LD-010 → TT-001, TG-002 → LD-003, GCL-004 → LD-003, SM-012 → LT-011.
Không mở kho thứ hai: Hóa Đạo giữ mã của mình; Thiên Tàng giữ bản đọc được và liên kết.

**Giới hạn hợp nhất:** các trường có cấu trúc (`applicability`, `absorptionLevel`) bị dẹt thành văn bản; 4 nút `tkc.*` của Truyền Đạo không có đơn vị tương ứng.

## 4. Dễ dùng (sửa sau bài kiểm định C)
`tra_kho.py tim` không phân biệt dấu và ưu tiên cụm trong ngoặc; `xem … gon` in bản gọn (khoảng 4,5 KB thay 7 KB với TT-LT-102); dòng kết quả báo `LỖI THỜI, xem …` và bản chính. Đáp án các bài kiểm định chuyển ra ngoài thư mục kho. README cập nhật số liệu.
