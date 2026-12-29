# Lab Thế Cơ II

Phần nghĩ thêm một câu cho Dòng ngày. Không đụng tới `game/`, `ui/`, bản lưu hay nhật ký. Hồ sơ đọc ở `design/research/the-co-ii/`, bắt đầu từ `00_KET_LUAN.md`.

- `dong-ngay-the-co.html`: nguyên mẫu. Mở thẳng bằng trình duyệt, không cần mạng. Chạy trên bộ máy Dòng ngày thật.
- `engine/`: hàm thuần, không DOM. `quan.js` nhìn sổ và nói một câu hoặc im; `so-rieng.js` giữ sổ riêng; `tang-ai.js` lời mời và bộ soát cho AI; `loi-noi.js` cách gọi ngày, số, đơn vị.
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

Điểm chấm mù của bộ cuối:

```bash
node lab/the-co-ii/eval/cham.mjs kl
```

Ghép lại nguyên mẫu:

```bash
node lab/the-co-ii/trang/dung.mjs
```
