# Lab Thế Cơ III

Một khúc suối cạn để tập kiến cơ, và một thế giới tự chạy lại để biết việc nào thật sự làm nên khác biệt. Không đụng `game/`, `ui/`, bản lưu hay nhật ký. Hồ sơ ở `design/research/the-co-iii/`, bắt đầu từ `00_KET_LUAN.md`.

- `khuc-suoi-hac-bo.html`: nguyên mẫu. Mở thẳng bằng trình duyệt, không cần mạng. Thêm `?mam=10` để vào một thung lũng định trước.
- `engine/the.js`: lõi so hai nhánh, không biết gì về thung lũng. `tay-linh.js`, `nguoi.js`: thung lũng và ba người thôn.
- `engine/khuc-quanh.js`: khúc suối, luật và lời giải. `kien-co.js`: tính việc nên dọn trước. `loi-nguoi.js`: lời ba người thôn. `chi.js`: Thôn Chí. `thung.js`: ghép tất cả thành một thung lũng sống nhiều năm.
- `trang/`: mã trang. `dung.mjs` ghép, `kiem.mjs` đi thử bằng Chromium.
- `tests/`: bài kiểm. Mỗi câu Thôn Chí nói được thử lại bằng cách gọi thẳng thế giới.
- `do-luong/`: phép đo trên 74 mô hình đã công bố (dữ liệu tải riêng bằng `lay-du-lieu.sh`, không nằm trong kho).
- `eval/`: phép đo thung lũng, đề và bài làm của AI, `the-gioi-la.mjs` là 40 đề do phiên khác viết, `do-kien-co.mjs` là phép đo khúc suối, `phan-bien/` là mã của phiên phản biện.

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

```bash
node lab/the-co-iii/eval/do-kien-co.mjs 60000 63
```

Ghép lại rồi đi thử trang:

```bash
node lab/the-co-iii/trang/dung.mjs
```

```bash
NODE_PATH=$(npm root -g) node lab/the-co-iii/trang/kiem.mjs
```
