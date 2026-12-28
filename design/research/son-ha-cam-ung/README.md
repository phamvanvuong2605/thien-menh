# Thiên Uy 02 · Sơn Hà Cảm Ứng — phục hồi bản chơi độc lập

Nhánh riêng nghiên cứu dựa trên R2 Khuyết Mạch, [PR #69](https://github.com/phamvanvuong2605/thien-menh/pull/69) head `a0b7b1db101481ff4affd2a86f630ae2f7e6bdd5`. Không đổi main hoặc phiên Claude/Codex. Chưa phải phiên phát hành/đại kiếp chính thức.

1. Tái tạo đúng R2 trước: lấy `dist/` 345 tệp từ gói PLAY R2 SHA `dcb37d14753f4db515598e816c27227f374f0a983a5bf28c34d4a033c41a78f9` hoặc dùng `design/research/thien-uy-kiep-thu/restore.mjs` và 335 tệp dist main 8b89d65 tại commit nền. Không lấy dữ liệu người chơi, không đổi phiên thử hiện có.
2. Lấy đầy đủ thư mục này từ branch. `node restore.mjs /path/to/R2/dist /path/to/new-folder` (Node ≥22; thư mục đích chưa tồn tại, cha đã tồn tại). Công cụ kiểm SHA của 345 tệp R2 và toàn bộ payload trước khi ghi bản sao. Không sửa đầu vào.
3. Dùng launcher trong PLAY hoặc phục vụ HTTP loopback 4482 trong hồ sơ browser thử riêng. Bản diễn cảnh `?sonha=demo` minh họa một chu kỳ từ sinh hoạt thường đến dấu vết hậu quả, không đổi clock tự nhiên; bản không có query lấy UTC local. `?sonha-test=...` là ca kiểm chứng thời điểm cố định, không dành cho người chơi chính thức. Không nhập JSON thật.

Tài sản Khuyết Mạch/Thôn Khởi Nguyên giữ nguyên, các thay đổi là mô-đun clocks, motion cục bộ, thiên tượng, cư dân, chướng ngại và âm thanh môi trường. Nguồn bản chơi và test đi cùng báo cáo. Claude/Codex xem có căn cứ mới tích hợp đúng lát cắt; không merge capsule thay engine chính.
