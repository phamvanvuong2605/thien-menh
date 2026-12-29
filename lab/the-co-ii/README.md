# Lab Thế Cơ II

Phần nghĩ thêm một câu cho Dòng ngày. Không đụng tới `game/`, `ui/`, bản lưu hay nhật ký. Hồ sơ đọc ở `design/research/the-co-ii/`, bắt đầu từ `00_KET_LUAN.md`.

- `dong-ngay-the-co.html`: nguyên mẫu. Mở thẳng bằng trình duyệt, không cần mạng. Chạy trên bộ máy Dòng ngày thật.
- `engine/`: hàm thuần, không DOM. `quan.js` tìm việc sót sát hạn, và nói một câu về mục tiêu đang hụt hoặc im; `so-rieng.js` giữ sổ riêng; `tang-ai.js` lời mời và bộ soát cho AI; `loi-noi.js` cách gọi ngày, số, đơn vị.
- `trang/`: mã nguồn nguyên mẫu. `dung.mjs` ghép, `mau.mjs` dựng bốn sổ mẫu, `kiem.mjs` thao tác thật bằng Chromium.
- `eval/`: bộ đề, câu trả lời nguyên văn, lời chấm và mã đếm.
- `ban-1/`, `ban-3/`: những bản đã trượt, giữ làm chứng cứ.
- `nen/`: mã Dòng ngày lấy từ nhánh `claude/pensive-brown-4mxjs7` tại `3b68f03`. Không nằm trong git; chạy `lay-nen.mjs` để lấy lại.

## Chạy lại

```bash
node lab/the-co-ii/lay-nen.mjs
```

```bash
node --test lab/the-co-ii/tests/the-co-ii.test.js
```

Điểm chấm mù, vòng hai rồi vòng cuối. Hai vòng này chấm bản 4 và bản giữa 4 với 5, xem `04_HOP_DONG_KIEM_DINH.md`:

```bash
node lab/the-co-ii/eval/cham.mjs kl
```

```bash
node lab/the-co-ii/eval/cham.mjs kl2
```

Đi thử nguyên mẫu bằng Chromium:

```bash
NODE_PATH=$(npm root -g) node lab/the-co-ii/trang/kiem.mjs
```

Ghép lại nguyên mẫu:

```bash
node lab/the-co-ii/trang/dung.mjs
```
