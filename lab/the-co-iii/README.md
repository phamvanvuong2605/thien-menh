# Lab Thế Cơ III

Thế giới tự rẽ nhánh để biết việc nhỏ nào đã thật sự đổi một năm. Không đụng `game/`, `ui/`, bản lưu hay nhật ký. Hồ sơ ở `design/research/the-co-iii/`, bắt đầu từ `00_KET_LUAN.md`.

- `mot-nam-o-tay-linh.html`: nguyên mẫu. Mở thẳng bằng trình duyệt, không cần mạng. Thêm `?mam=10` để vào một thung lũng định trước.
- `engine/the.js`: lõi, không biết gì về thung lũng. `tay-linh.js`: thế giới và luật. `nguoi.js`: ba người thôn, thói quen, nhìn trước, tin và sửa. `chi.js`: Thôn Chí.
- `trang/`: mã trang. `dung.mjs` ghép, `kiem.mjs` đi thử bằng Chromium.
- `tests/`: bài kiểm. Mỗi câu Thôn Chí nói được thử lại bằng cách gọi thẳng thế giới.
- `do-luong/`: phép đo trên 74 mô hình đã công bố (dữ liệu tải riêng bằng `lay-du-lieu.sh`, không nằm trong kho).
- `eval/`: phép đo thung lũng, đề và bài làm của AI, `the-gioi-la.mjs` là 40 đề do phiên khác viết.

## Chạy lại

```bash
node --test lab/the-co-iii/tests/*.test.mjs
```

```bash
node lab/the-co-iii/eval/cham-la.mjs
```

```bash
node lab/the-co-iii/eval/do-thung.mjs 20000 5
```

```bash
node lab/the-co-iii/eval/de-ai.mjs cham lab/the-co-iii/eval/tra-loi-lon.json
```

Ghép lại rồi đi thử trang:

```bash
node lab/the-co-iii/trang/dung.mjs
```

```bash
NODE_PATH=$(npm root -g) node lab/the-co-iii/trang/kiem.mjs
```
