# Hồ Sơ Nghiên Cứu G-07 & Công Trình Thiên Mệnh — Luyện Tâm · 煉心

- **Phiếu thực thi:** [#62 `[Việc G-07]`](https://github.com/phamvanvuong2605/thien-menh/issues/62) · **Điều phối tổng:** [#60 `[Lập Đạo]`](https://github.com/phamvanvuong2605/thien-menh/issues/60)
- **Phụ trách:** Gemini · **Nhánh:** `gemini/g-07-mot-ngay` · **SHA nền khóa đối chứng:** `600efca04b87fa0a54a056e530694b57f4dd1617`
- **Phạm vi kỷ luật:** Chỉ nghiên cứu & đối chứng tái lập được trong `docs/lap-dao/g-07/`. **Không sửa** `game/`, `ui/`, `dist/`, `tests/`, `main`, `integration/*`, bản thử 7 ngày `49f1ba3`, không can thiệp G-02/G-03/G-04 hay phần của Claude/Codex/Max, không dùng dữ liệu cá nhân thật và không phát sinh chi phí.

## Danh mục tài sản bàn giao

| Tệp | Nội dung chính |
|---|---|
| [`01-doi-chung-mot-ngay.md`](01-doi-chung-mot-ngay.md) | **#62 Phần 1 + Mục III.E:** Bằng chứng khoa học quản lý thời gian, đối chiếu tài liệu chính thức 4 công cụ (Todoist, Sunsama, TickTick, Reclaim.ai), bảng đối chứng 6 tình huống chạy thật trên `600efca`, bàn giao nóng 4 lỗi bộ đọc cho #63 (`C-02`), 3 góp ý cho bản vá Ngày mai #64 (`C-03`), và **tối đa 3 cải tiến ưu tiên có đối chứng**. |
| [`02-luyen-tam-khoa-hoc.md`](02-luyen-tam-khoa-hoc.md) | **Luyện Tâm (Lĩnh vực A, B, C, D + Phản biện độc lập):** Phản biện 5 giả định cốt lõi; tổng quan phân tích tổng hợp (meta-analysis) & nghiên cứu gốc cho Động lực/Hành động, Khai phá tiềm năng, Trí tuệ/Học tập/Hiệu chuẩn/Chuyển giao, và Tâm tính/Khí chất/Thần vận (tách biệt khái niệm văn hóa & biến quan sát được, thanh lọc giả khoa học). |
| [`03-canh-gioi-va-nghich-thien.md`](03-canh-gioi-va-nghich-thien.md) | **#62 Phần 2 + Mục IV, V, VII:** Phản biện `game/realms.js` & hệ số `×2/×10/×50` + Chỉ số Thực Năng 4 Trục; bản thiết kế 10 câu hỏi cho `Phàm Nhân → Luyện Thể → Luyện Khí`; đặc tả **Phép Thử Luyện Khí 4 Cửa**; kiến trúc 8 bước **Nghịch Thiên Chi Mệnh**; 4 phiếu đề xuất sản phẩm cho Claude; đề xuất dòng cập nhật `SO_PHAT_TRIEN.md`; và câu trả lời cho câu hỏi 1 năm. |
| [`6-tinh-huong-khoa.json`](6-tinh-huong-khoa.json) | Bộ 6 tình huống khóa trước kèm dữ liệu giả, đáp án kỳ vọng và 4 tiêu chí chấm. |
| [`doi-chung-6-tinh-huong.mjs`](doi-chung-6-tinh-huong.mjs) | Kịch bản Node chạy trực tiếp `game/engine.js`, `game/dong-ngay.js`, `game/doc-viec.js`, `ui/dong-ngay.js` trên `600efca` (gồm cả 3 ca đối chứng tách bộ đọc `TH-2c`, `TH-4c`, `TH-5c`). |
| [`ket-qua-6-tinh-huong.json`](ket-qua-6-tinh-huong.json) | Đầu ra nguyên bản từ `doi-chung-6-tinh-huong.mjs`. |
| [`kiem-trinh-duyet-6-tinh-huong.mjs`](kiem-trinh-duyet-6-tinh-huong.mjs) | Kịch bản Playwright chạy trên Google Chrome thật (`1366×768` & `390×844`) kiểm chứng live DOM và reload persistence cho `TH-1`, `TH-3b`, `TH-5a`, `TH-6`. |
| [`ket-qua-trinh-duyet.json`](ket-qua-trinh-duyet.json) | Đầu ra nguyên bản từ trình duyệt Chromium thật (0 lỗi JS, 0 tràn ngang). |

## Lệnh tái lập toàn bộ bằng chứng

```bash
# 1. Tái lập đối chứng logic + DOM (6 tình huống + 3 ca đối chứng tách bộ đọc)
TZ=Asia/Ho_Chi_Minh node docs/lap-dao/g-07/doi-chung-6-tinh-huong.mjs

# 2. Tái lập kiểm chứng trực tiếp trên Chromium thật (Desktop 1366x768 & Mobile 390x844)
node docs/lap-dao/g-07/kiem-trinh-duyet-6-tinh-huong.mjs

# 3. Xác minh nhánh không làm hỏng bất kỳ kiểm thử nào của nền 600efca
npm run verify
```

## Bảo lưu thành quả nghiên cứu cũ của Gemini

Toàn bộ bằng chứng và thành quả cũ đã được kiểm kê và bảo lưu nguyên vẹn tại các nhánh/PR tương ứng, không ghi đè:
- **G-01 (PR #54, đã hợp nhất vào `integration/02-3` @ `b722f4c`):** Bộ 120 câu ghi việc độc lập (`tests/cau-gemini.json`), nâng tỷ lệ đúng sau sửa từ 87/108 lên 105/108.
- **G-05 (PR #59, đang mở trên `gemini/g-05-cau-mu-hai` @ `f12734d`):** Bộ 100 câu mù thứ hai đánh giá độc lập sau G-01 (56/100 đạt, 44 sai im lặng) — được nối tiếp trực tiếp bởi 4 lỗi đọc mới phát hiện tại `01-doi-chung-mot-ngay.md` cho #63 (`C-02`).
- **G-06 (PR #58, đang mở trên `gemini/g-06-mat-tien-trinh` @ `8397291`):** Mô hình độc lập 2.000 chuỗi & ca tái hiện 3 lỗi bảo toàn dữ liệu (`game/storage.js`) — giữ nguyên cho #61 (`C-01`) & #65 (`K-01`).
- **Công trình Nhân Tâm (`assessment/gemini-01` @ `61facf1`):** Giữ nguyên *Khởi thế 2 phút*, *Hồi đầu 1 chạm*, *Thấu kính Nhịp ngày M1.5*, 9 ảnh chụp & video demo; được kế thừa có phản biện vào Cải tiến #2 (`Khởi thế ngắn` cho khe 15–20p và việc nặng ≥60p).
