# Lab Thế Cơ

Xưởng nghiên cứu độc lập. Không dính tới `game/`, `ui/`, bản lưu hay nhật ký. Hồ sơ đọc ở `design/research/the-co/`.

- `cua-con-mo.html`: phòng trải nghiệm. Mở thẳng bằng trình duyệt, không cần mạng.
- `trang/`: mã nguồn của phòng. `node lab/the-co/trang/dung.mjs` ghép lại thành tệp trên.
- `engine/`: hàm thuần, không DOM. `giai.js` giải tình thế; `hoi.js` xử lý lời kể còn thiếu; `doc.js` đọc thành lời khuyên; `kien-co.js` tìm chỗ đáng mở lối; `doi-chung.js` là các lối nghĩ thường dùng để so.
- `eval/`: các phép thử và kết quả `kq_*.json`. `g7/` là phép thử mù với trợ lý (vong1, vong2, vong3), gồm đề, câu trả lời nguyên văn và sự thật.
- `nguoi-that/`: phiếu cho phép thử người thật (`mot-chuyen-sap-nga-ngu.html`, ghép bằng `dung.mjs`) và mã chấm `cham.mjs`. Đề cương: `06_PHEP_THU_NGUOI_THAT.md`.
- `tests/`: chạy bằng `node --test lab/the-co/tests/*.test.js` (khoảng một phút). `node lab/the-co/tests/trang.cjs [thư mục ảnh]` thao tác thật trên phòng bằng Chromium; `phieu.cjs` đi hết phiếu ở cả hai nhóm.

## Chạy lại

```bash
node lab/the-co/eval/g5.mjs 60 1001
```

```bash
node lab/the-co/eval/g9.mjs 24 101
```

```bash
node lab/the-co/eval/g7/cham.mjs lab/the-co/eval/g7/vong1/that.json thuong1=lab/the-co/eval/g7/vong1/thuong1.json
```

```bash
node lab/the-co/eval/g6.mjs 60 1001
```

```bash
node lab/the-co/eval/g7/co_che_g10.mjs
```

Lệnh cuối mất chừng một phút rưỡi: nó tách xem lợi ích của G10 tới từ câu hỏi hay từ cách lập kế hoạch.

## Dữ liệu người học (không nằm trong kho mã)

OULAD: Kuzilek J., Hlosta M., Zdrahal Z., *Open University Learning Analytics dataset*, Scientific Data 4:170171 (2017), CC BY 4.0. Lấy từ https://github.com/jakubkuzilek/oulad, thư mục `data`. Cần Python có `rdata pandas scikit-learn numpy scipy`.

Chuyển `.rda` sang `.pkl` bằng `eval/nguoi-hoc/chuyen_du_lieu.py <thư mục data> <thư mục ra>`, rồi chạy `dac_trung.py`, `cham.py`, `cham2.py`, `lan_vap.py`, `roi_lop.py`. Đường dẫn dữ liệu là tham số đầu của từng tệp.
