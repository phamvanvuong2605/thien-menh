# 07 · Mốc lưu và khôi phục phiên

Nhánh: `claude/nghich-thien-ii-khai-dao`. Kính Đầm giữ nguyên ở `claude/cool-cerf-0v58lo` (`26b7d21`). Không nhánh nào được gộp vào `main`.

## Chạy

```bash
node lab/khai-dao/tools/may-chu.mjs 4180
```

Mở `http://127.0.0.1:4180/lab/khai-dao/`. Hoặc nhấp đúp vào `phat-hanh/KhaiDao.html`.

## Kiểm tra

```bash
node --test lab/khai-dao/tests/*.test.js
```

```bash
node lab/khai-dao/tools/e2e.mjs
```

```bash
node lab/khai-dao/tools/do-thu-thach.mjs
```

```bash
node lab/khai-dao/tools/do-nhoi.mjs 24
```

```bash
node lab/khai-dao/tools/hanh-trinh-may.mjs 7 23 11
```

Đóng gói bản một tệp:

```bash
node lab/khai-dao/tools/goi.mjs
```

`node --test lab/khai-dao/tests/` (không có dấu sao) sẽ báo lỗi ở Node 22, đừng dùng.

## Khi tiếp tục ở phiên mới

1. Đọc hồ sơ 04 (đang ở đâu), 05 (điều gì đã kiểm chứng) và 06 (đừng thử lại điều đã loại).
2. Xem hình nhanh: `node lab/khai-dao/tools/chup.mjs "index.html?tay" <tiền tố ảnh> 1280 720 "<js>"`. Trong trang có `khaiDao.w` (thế giới), `khaiDao.tien(giây)` và `khaiDao.dungGiaiDoan(id)`.
3. Dữ liệu người chơi nằm ở các khóa `thien-menh.lab.khai-dao.*` trong trình duyệt. Phòng thử dùng khóa riêng.
