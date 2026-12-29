# Sơn Hà Hạo Kiếp — capsule nghiên cứu
Nền PR #72: head `4c08303bcb21b654e36959cbb307e0833f6ad0cf` Sơn Hà Cảm Ứng V3 (351 tệp dist). Không sửa hoặc merge #69, #72, main.
1. Khôi phục 351 V3 dist theo capsule PR #72 và nền R2 PR #69; mỗi capsule xác minh SHA.
2. Chạy Node 22+: `node restore.mjs /path/to/v3/dist /path/to/new/hao-play/dist` (thư mục cha phải tồn tại, đích dist mới).
3. Sao chép `serve.mjs`, `Bat-dau-Hao-Kiep.cmd`, `README-VI.md` ra thư mục cha `hao-play`. Đọc README-VI, chạy launcher. Không sử dụng bản lưu thật.
Payload text nguyên byte; asset chia base64 thành các phần để truyền Git, không phải format vận hành. Candidate manifest xác minh toàn bộ dist. Cả hai cấp mô phỏng là cùng một trường lực thiên địa; không thay đổi hệ thống tu luyện thật.
