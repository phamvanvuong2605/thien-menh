# Quy trình phát triển Thiên Mệnh

## Trước khi thay đổi

Chọn tài liệu theo [AGENTS.md](AGENTS.md), ghi commit đối chiếu rồi tạo nhánh riêng từ `develop`. Đối chiếu bản phát hành ổn định ở `main`. Mở Pull Request vào `develop` với lệnh kiểm thử, bằng chứng và giới hạn xác minh.

Codex đọc Skill của repository trong `.agents/skills/<tên>/SKILL.md`. Cả ba Skill cung cấp mô tả điều kiện sử dụng và dẫn đến tài liệu của dự án. Mở phiên Codex tại checkout chứa các tệp này. Có thể gọi đích danh `$thien-menh-development`, `$thien-menh-art` hoặc `$thien-menh-qa` trong yêu cầu. Trong CLI tương thích, kiểm tra danh sách bằng `/skills`. App Server có thể xác minh bằng `skills/list` với `cwds` trỏ tới thư mục gốc.

## Kiểm tra bản dựng

Chạy các lệnh sau từ một checkout sạch. CI dùng Node.js 22 trên Ubuntu 24.04.

```sh
npm ci
npm test
npm run build
```

Khi cần kiểm tra đường dẫn, chạy thêm `npm run check:build` trên máy cục bộ. Lệnh kiểm tra đường dẫn cục bộ trong HTML, CSS, import tĩnh của JavaScript, đường dẫn tài sản viết trực tiếp và ba atlas GR được ghép tên lúc chạy. Mỗi tệp phải có ở cả nguồn và `dist/`. Các đường dẫn tạo từ dữ liệu khi chạy được kiểm tra thêm qua smoke test ở những màn hình đi qua. `npm run build` sinh `dist/`. Hãy rà soát diff bản dựng và chỉ commit đầu ra khi phạm vi yêu cầu.

CI chạy khi mở hoặc cập nhật Pull Request vào `develop` hoặc `main`. Pull Request chỉ đổi Markdown hoặc Skill được bỏ qua. Có thể kích hoạt từ thẻ Actions bằng `workflow_dispatch` khi workflow đã có trên nhánh mặc định. CI dùng cache npm theo lockfile, hủy lượt cũ của cùng PR và có thời hạn 10 phút. Workflow chạy trên GitHub Actions Linux của kho riêng tư, có thể dùng hết số phút đi kèm gói GitHub. Mức vượt hạn phụ thuộc vào cấu hình thanh toán của chủ kho.

## Kiểm thử Chromium tùy chọn

Dùng Chromium đã cài trên máy và Playwright đã khóa phiên bản trong [Xưởng hoạt ảnh](toolchain/README.md). Sau khi dựng game, chạy:

```sh
npm --prefix toolchain ci
CHROMIUM_PATH=/đường/dẫn/đến/chromium npm run test:smoke
```

Trên Linux có `/usr/bin/chromium`, chỉ cần `npm run test:smoke`. Script mở `dist/` tại một cổng loopback ngẫu nhiên bằng hồ sơ Chromium tạm. Luồng thử tạo lữ khách, ghi mục tiêu trong Sổ hành trình, di chuyển trong làng, né tránh trong Thử Kiếm đạo, quay lại rồi tải lại để kiểm tra mục tiêu. Kết quả đại diện cho Chromium desktop trong môi trường chạy.

Với thay đổi chiến đấu hoặc di chuyển, xem thêm [quy tắc dự án](AGENTS.md) và chạy `node tools/grove-benchmark.js` khi phù hợp. Báo riêng kết quả Node, DOM/Canvas mô phỏng, trình duyệt thực tế và kiểm tra thiết bị thật.

## Phạm vi kiểm toán

Bản dựng Web dùng tài sản được lưu trong repository. Đầu vào bên ngoài của Xưởng G1b và G1c có quy trình riêng. Cần bản Fab gốc cho công việc G1b và đầu vào riêng Oedo cho `build:g1c`. Xem [G1b](toolchain/THANH_VAN_G1B.md) và [G1c](toolchain/THANH_VAN_G1C.md) trước khi tái tạo các nguyên mẫu đó.
