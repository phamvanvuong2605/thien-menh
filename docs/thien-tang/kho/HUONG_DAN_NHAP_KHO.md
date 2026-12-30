# Hướng dẫn nhập kho (cho tác nhân chuyển đổi)

Đọc `KHUON_DON_VI.md` và ví dụ `don-vi/TT-TT-001.md`.

Quy tắc đặt id từ mã khảo sát (để liên kết chéo không cần chờ nhau):
LD-NN → TT-LD-0NN · LT-K-NN → TT-LT-0NN · TD-K-NN → TT-TD-0NN · HD-K-NN → TT-HD-0NN · KM-NN → TT-KM-0NN ·
TC-NN → TT-TC-0NN · TCO-NN → TT-TCO-0NN · GCL-NN → TT-GCL-0NN · VD-NN → TT-VD-0NN · TG-NN → TT-TG-0NN · SM-NN → TT-SM-0NN.
Hồ sơ mâu thuẫn liên cụm: TT-TT-101 trở đi. Ghi mã khảo sát vào `ma_goc` cùng các mã gốc của tài liệu.

Mỗi đơn vị trong mục 4 của tệp khảo sát thành đúng một tệp. Lấy nội dung từ tệp khảo sát; chỉ mở lại kho mã
(`git -C /home/claude/thien-menh show origin/<nhánh>:<đường-dẫn>`) khi cần chính xác nguồn, ngày, commit.
`lien_he` chỉ trỏ tới id theo quy tắc trên mà bạn chắc chắn tương ứng với một đơn vị có thật trong các tệp khảo sát
(xem mục 4 của tệp cụm kia). Không chắc thì bỏ.
Trích ngắn, giữ nguyên lời chủ dự án khi ghi bằng chứng phê duyệt. Không thêm nhận định không có trong khảo sát hay nguồn.
Phần thân Markdown: 3–10 dòng, gồm điều người dùng kho cần biết thêm (bối cảnh, chỗ đọc tiếp).
Sau khi ghi xong, chạy `python3 -I /mnt/project-files/thien-tang/kho/cong-cu/kiem_kho.py /mnt/project-files/thien-tang/kho`.
Lỗi "liên hệ tới ... không tồn tại" có thể do tác nhân khác chưa ghi xong: bỏ qua loại lỗi đó, sửa mọi lỗi khác của tệp bạn.
Không xóa hay sửa tệp của người khác. Không tạo chi-muc.json bằng tay.
