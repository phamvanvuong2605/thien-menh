# Phòng thử TN1 · Tri Nhân · Kiến Mệnh

Nguyên mẫu nghiên cứu, **không phải tính năng của game**. Không ghi vào bản lưu thật (`thien-menh.save`); phòng thử dùng khóa riêng `thien-menh.tn1-lab`.

## Chạy

```bash
npm ci
npm run dev          # mở http://localhost:4173/lab/tn1/index.html
```

- Chọn kịch bản: **Ngày 16 giờ**, **Người mới**, **Quay lại sau gián đoạn**.
- **Nạp bản sao lưu của tôi**: chọn tệp JSON xuất từ Cài đặt của game. Tệp chỉ được đọc vào phòng thử, không ghi ngược vào game.
- Nút đổi giọng: lời thường (đời) hoặc giọng Thiên Mệnh (mệnh).

## Kiểm thử và kiểm định

```bash
node --test lab/tn1/tests/tn1.test.js          # 14 kiểm thử hành vi
node lab/tn1/eval/run.mjs all                  # mô phỏng 8 persona, ghi eval/results-all.{txt,json}
node lab/tn1/eval/run.mjs all --optimistic     # độ nhạy: lời tự báo lạc quan
node lab/tn1/eval/run.mjs dev|holdout|holdout2 # từng nhóm persona
PORT=4173 node lab/tn1/eval/browser-check.mjs  # kiểm trình duyệt (cần npm run dev đang chạy)
```

## Cấu trúc

- `engine/` lõi thuần logic: `model.js` (Lượng sức), `situation.js` (Định thế), `options.js` (Chọn lộ), `commands.js` (lệnh, áp dụng, hoàn tác), `ledger.js` (Tri Nhân Lục, quyền, phản hồi), `adapter-thienmenh.js` (đọc bản lưu v2, cổng lệnh qua `game/engine.js`), `voice.js` (lời), `baselines.js`.
- `sim/` dữ liệu giả lập: ca 16 giờ, thế giới, persona.
- `eval/` chạy đối chứng và kết quả.
- `index.html`, `app.js`, `style.css` giao diện thử.

Tài liệu: `design/research/tn1/` (00 kết luận, 01 hợp đồng, 02 kết quả, 03 hồ sơ tích hợp, 04 nhật ký).
