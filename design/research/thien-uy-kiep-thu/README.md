# Thiên Uy · Kiếp Thú — kho phục hồi bản nghiên cứu

**Không sửa main.** Đây là capsule tái lập một cảnh chơi native từ dist main `8b89d6596cdd94d33f518175a865b2411b92a057`, không phải bản phát hành hay PR hợp nhất trực tiếp engine. Không dùng hồ sơ thử bảy ngày hoặc dữ liệu người chơi thật.

## Phục hồi độc lập
1. Lấy đúng Git checkout/ZIP commit nền, dùng thư mục `dist/` gồm 335 tệp. Không lấy nhánh tích hợp Claude hoặc Site triển khai làm nền.
2. Lấy trọn thư mục nghiên cứu này từ branch. `manifest.json` ghi từng SHA-256 nền và từng thay đổi; mã JS ở `payload/ui/world/`, WebP được chia thành phần văn bản base64 (do cổng ghi GitHub chỉ hỗ trợ UTF-8). Các phần có thể nối lại đúng byte; không đổi ảnh.
3. Node.js ≥22: `node restore.mjs /path/to/pinned/dist /path/to/new-folder` (đích phải chưa tồn tại, thư mục cha đã tồn tại). Công cụ kiểm SHA của 335 tệp nền và mọi payload trước khi chép; không sửa thư mục đầu vào. Tạo bản sao riêng để kiểm/thẩm định.
4. Có thể phục vụ thư mục đích bằng HTTP loopback cổng riêng hoặc dùng launcher trong ZIP PLAY. Khi kiểm định, dùng hồ sơ trình duyệt riêng và URL chính xác; không nhập bản lưu thật.

## Tích hợp về sau
Claude/Codex đối chiếu mô-đun và các mốc source/dist, chỉ chuyển các thay đổi mỹ thuật/horizon cần thiết sang nhánh ứng viên được duyệt. Không áp toàn bộ capsule để thay thế tính năng quản lý thời gian/candidate. Dữ liệu sinh trưởng thử dùng UTC local, chưa phải đồng hồ máy chủ. Tư tưởng Lập Đạo điều khiển luật Kiếp Thú, nhưng không tự chốt ngày đại kiếp, hệ số combat, mở vùng hay diệt vong. Xem báo cáo, nguồn ảnh đầy đủ và phản biện trong gói FULL bàn giao.
