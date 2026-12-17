# Phòng thử Tri Nhân · Kiến Mệnh (TN1, TN2)

Nguyên mẫu nghiên cứu, **không phải tính năng của game**. Không ghi vào bản lưu thật (`thien-menh.save`); phòng thử dùng khóa riêng `thien-menh.tn1-lab`.

## Chạy

```bash
npm ci
npm run dev          # mở http://localhost:4173/lab/tn1/index.html
```

- Chọn kịch bản: **Ngày 16 giờ có 3 tuần dấu vết (TN2, mặc định)**, **Ngày 16 giờ**, **Người mới**, **Quay lại sau gián đoạn**.
- Nút **TN1 / TN2** đổi bộ não Thiên Cơ trên cùng dữ liệu để so sánh.
- **Nạp bản sao lưu của tôi**: chọn tệp JSON xuất từ Cài đặt của game. Tệp chỉ được đọc vào phòng thử, không ghi ngược vào game.
- Nút đổi giọng: lời thường (đời) hoặc giọng Thiên Mệnh (mệnh).

## Bản trải nghiệm độc lập (để thử với dữ liệu thật của chính mình)

Một tệp HTML tự chứa, mở thẳng bằng trình duyệt (nhấp đúp), không cần máy chủ, không cần mạng.

```bash
npx --yes esbuild@0.24.0 --version         # lần đầu: npm tải esbuild vào bộ nhớ đệm, không thêm vào package.json
node lab/tn1/build-standalone.mjs          # ghi dist-lab/thien-co-tn2.html (dist-lab/ không được commit)
```

Bảo đảm dữ liệu:
- Tệp có chính sách bảo mật nội dung `connect-src 'none'`: trình duyệt chặn mọi kết nối ra ngoài. Phông chữ và ảnh nền đã nhúng sẵn.
- Dữ liệu chỉ vào bằng nút **Nạp bản sao lưu của tôi** (tệp "Xuất bản sao" trong mục Sao lưu tiến trình của game). Đó là **bản sao**: không đọc, không ghi khóa `thien-menh.save`.
- Nhật ký cá nhân bị bỏ khỏi bản sao ngay khi nạp, không được lưu.
- Bản sao và Tri Nhân Lục của nó nằm ở khóa riêng `thien-menh.tn1-lab.mine` trong trình duyệt đó. Nạp bản sao mới mỗi ngày thì Tri Nhân Lục được giữ, Thiên Cơ học tiếp. Với dữ liệu của tôi, "hôm nay" là ngày thật trên máy.
- Xóa: chọn "Dữ liệu của tôi" rồi bấm **Bắt đầu lại** hai lần trong 5 giây. "Xuất Tri Nhân Lục" để xem mọi điều Thiên Cơ giữ về mình.

Cách thử hằng ngày: sáng xuất bản sao từ game, nạp vào trang, xem thế cục và chọn phương án; tối làm hồi chiếu. Thay đổi Thiên Cơ đề xuất chỉ áp vào **bản sao trong trang**, không vào game; người chơi tự làm theo trong game nếu đồng ý.

## Kiểm thử và kiểm định

```bash
node --test lab/tn1/tests/tn1.test.js          # 14 kiểm thử hành vi
node lab/tn1/eval/run.mjs all                  # mô phỏng 8 persona, ghi eval/results-all.{txt,json}
node lab/tn1/eval/run.mjs all --optimistic     # độ nhạy: lời tự báo lạc quan
node lab/tn1/eval/run.mjs dev|holdout|holdout2 # từng nhóm persona
PORT=4173 node lab/tn1/eval/browser-check.mjs  # kiểm trình duyệt (cần npm run dev đang chạy)
# TN2
node --test lab/tn1/tests/tn1.test.js lab/tn1/tests/tn2.test.js   # 23 kiểm thử (chạy theo tệp, không theo thư mục)
node lab/tn1/eval/diagnose.mjs C|C2 [--optimistic]               # bóc tách vì sao ngày trượt
node lab/tn1/eval/tn2.mjs seen|holdout [--optimistic]            # đối chứng TN2, ghi eval/tn2-*.{txt,json}
PORT=4173 node lab/tn1/eval/browser-check-tn2.mjs                # kiểm giao diện TN2, ảnh vào design/research/tn2/anh/
node lab/tn1/eval/make-sample-save.mjs && node lab/tn1/eval/standalone-check.mjs   # kiểm bản độc lập
```

## Cấu trúc

- TN2 thêm vào `engine/`: `trace.js` (sức làm từ dấu vết, lệch lời tự báo, điểm thay đổi), `meta.js` (tự tri: xác suất khả thi tự hiệu chỉnh, chế độ), `commit.js` (bớt cam kết), `insight.js` (Tri Nhân Đồ: hoàn cảnh, thiên hướng, chí hướng, luận giải, khai lộ).
- `engine/` lõi thuần logic: `model.js` (Lượng sức), `situation.js` (Định thế), `options.js` (Chọn lộ), `commands.js` (lệnh, áp dụng, hoàn tác), `ledger.js` (Tri Nhân Lục, quyền, phản hồi), `adapter-thienmenh.js` (đọc bản lưu v2, cổng lệnh qua `game/engine.js`), `voice.js` (lời), `baselines.js`.
- `sim/` dữ liệu giả lập: ca 16 giờ, thế giới, persona.
- `eval/` chạy đối chứng và kết quả.
- `index.html`, `app.js`, `style.css` giao diện thử.

Tài liệu: `design/research/tn1/` (00 kết luận, 01 hợp đồng, 02 kết quả, 03 hồ sơ tích hợp, 04 nhật ký) và `design/research/tn2/` (00 kết luận, 01 hợp đồng, 02 kết quả, 03 RFC hợp đồng dữ liệu cho Max, 04 nhật ký).
