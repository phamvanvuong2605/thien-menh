# Thử nghiệm 3D · TẠM GÁC

Ngày 26/12/2026 chủ dự án xem ảnh thử và quyết định: hướng 3D chưa thiết thực, để thử lại sau. Thư mục này giữ nguyên hiện trạng để mở lại. Trò chơi không dùng tới nó.

**Đã chạy được:** địa hình có va chạm, trụ đá, biển mây, nét mực, một nhân vật có xương, vải và 60 clip chuyển động. Ảnh trong `anh/`.

**Còn lỗi:** vai áo hở, vạt áo xuyên chân, vải không khép ở tay, nón có vệt nhiễu. Chưa có rồng, điều khiển hay luật chơi. Mới dựng bằng CPU trong máy chủ, chưa đo tốc độ trên máy thật.

Mở lại:

```bash
node lab/khai-dao-3d/tools/may-chu.mjs 4180
```

Sau đó vào `http://127.0.0.1:4180/lab/khai-dao-3d/ui/thu-canh.html` hoặc `thu-nguoi.html` và gọi `chup(...)`, `day(...)`, `nhin(...)` trong bảng điều khiển.

Nguồn: chuyển động và lưới tay chân từ Universal Animation Library 1 và 2 của Quaternius (CC0 1.0); `vendor/three.min.js` là three.js 0.188.0 (MIT, kèm giấy phép); ba ảnh đá, rêu lấy từ `assets/cinematic`.
