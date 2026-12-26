# THIÊN MỆNH — HỒ SƠ PHẢN BIỆN TRƯỚC DUYỆT (26/12/2026)

**Chưa được chủ dự án nghiệm thu. Nhánh hồ sơ, không hợp nhất vào main, không phát hành.**

Mục tiêu: giúp Claude phản biện độc lập toàn bộ đề tài PC trong đợt 23–26/12, kể cả phần đã qua kiểm thử kỹ thuật hoặc đã được đồng ý tiếp tục nghiên cứu nhưng chưa có phê duyệt thành phẩm. Không dùng từ “chưa kiểm thử” thay cho “chưa được Vương duyệt”. Các phiên cũ chưa có đủ bằng chứng phê duyệt được liệt kê để truy vết, không giả định đều là tính năng mới trong bản này.

## Cách xem
1. Đọc [01-LUAN-DE-VA-CONG-BAO.md](01-LUAN-DE-VA-CONG-BAO.md) và [04-PROMPT-CLAUDE.md](04-PROMPT-CLAUDE.md) trước khi xem mã hay bản chơi.
2. Xem [03-DONG-THOI-GIAN.md](03-DONG-THOI-GIAN.md), [02-DANH-MUC-BAN-GIAO.json](02-DANH-MUC-BAN-GIAO.json) để truy bản gốc và các PR mở.
3. Bản chơi hợp nhất là thư mục `pc`, một snapshot **dist độc lập** lấy từ gói Windows ngày 26/12; không coi dist là mã nguồn đã đồng bộ với main. Từ thư mục `pc`, dùng Node.js 24 chạy `node tools/chap-menh-start.mjs` (Windows có `Bat-dau-Windows.cmd`). Truy cập http://127.0.0.1:4416/?view=today; hồ sơ trình duyệt mới, chỉ dữ liệu giả. Đọc `pc/BAT-DAU.md`.
4. `pc/BAO-CAO-TONG-HOP.md`, `pc/evidence` và `pc/SHA256SUMS` là căn cứ kèm theo. Gói nguồn: [Thien-Menh-Hop-nhat-26-12-2026-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-74ba18358b5081919800d0617ebe1a7b_729ed21f5c488191bbd1ee9f53903623&account_id=personal), SHA256 `c47f8e51e34dbdf263a8b1ccda71124058f2f59669593513721fc0f4af3c63b8`, 45.600.707 byte, 622 mục manifest nguồn khớp. Bản đối chứng khuyến nghị, **không đồng nghĩa đã được Vương duyệt**: [8d595365](https://chatgpt.com/library?file_id=libfile_fde3_f-d0a452504e508191bae36051fdb06a38_729ed21f5c488191bbd1ee9f53903623&account_id=personal).

## Phạm vi và nguyên tắc
- Main ở `8b89d6596cdd94d33f518175a865b2411b92a057`. Snapshot riêng; không đổi app gốc, bản lưu, deploy, PR cũ.
- Bản hợp nhất mới xử lý phần Quay lại phương án (98ea0bc8) còn thiếu trong a964fd23, giữ Tri Nhân/Hai cách đọc/Cam kết hôm nay/Xem thử việc chưa xếp ngày. Bài thử native và HTML sinh ra đạt trong ca hợp nhất; chưa nghiệm thu GUI Windows/người thật. Phân biệt rõ “khả năng có mã” và “giá trị nội dung được kiểm duyệt”.
- Các PR #36/#38/#39/#41/#44/#47/#48 giữ nguyên. Không merge nghiên cứu vào chơi chung; xem bằng chứng và điểm nối trước, không ép tất cả chạy cùng một engine.
- Không chấm điểm người chơi từ nhật ký, không ép kế hoạch. Không tính số giờ, số gói hoặc số test làm kết luận có ích. Claude không duyệt thay Vương; chỉ đề xuất giữ, sửa, bảo lưu hoặc loại với lý do và bằng chứng.

Nguồn chính: [Issue #49](https://github.com/phamvanvuong2605/thien-menh/issues/49), [bàn giao 25/12](https://github.com/phamvanvuong2605/thien-menh/issues/49#issuecomment-8050785808), [hướng UX 26/12](https://github.com/phamvanvuong2605/thien-menh/issues/49#issuecomment-8072349157).

