# EXPERIMENTS · Thực Nghiệm, Nguyên Mẫu Thực Chứng & Bằng Chứng Kiểm Thử

> **Vị trí nguyên mẫu cô lập:** [`lab/truyen-dao/`](../../lab/truyen-dao/index.html) — chạy **100% trên bộ nhớ RAM + xuất tệp JSON thủ công**, tuyệt đối không dùng Web Storage và không chạm `thien-menh.save` hay Nhật ký cá nhân.
> **Trạng thái nghiệm thu trung thực:** **Tầng 2 cô lập** *(đã chạy kiểm thử tự động Node + kiểm chứng trình duyệt trực tiếp; chờ Codex kiểm định độc lập để lên Tầng 3; CHƯA kiểm chứng trên người thật Tầng 4–5)*.

---

## 1. Kiến trúc Nguyên Mẫu Thực Chứng `lab/truyen-dao/` (3 Tình Huống + Chế Độ Tự Nhập)

Nguyên mẫu chứng minh thực tế toàn bộ vòng khép kín 6 bước bắt buộc:

```
1. Nhận diện vấn đề (Tri Nhân 3 tầng + Kiểm toán nguồn lực 4 câu + Duty of Care)
        ↓
2. Cung cấp tri thức phù hợp (Tàng Kinh Các v2 + Cây tiên quyết + Điểm mù + Cặp Danh sư đối lập)
        ↓
3. Hướng dẫn thực hành (Khóa mốc T0 bất biến + Giao thức cụ thể + Quy tắc dừng lỗ)
        ↓
4. Nhận phản hồi thực tế (Thành công / Ma sát / Kiệt sức 0A / Method-Hopping / Dùng AI hộ / Pha Tụt Dip + ghi chú tự do)
        ↓
5. Điều chỉnh phương pháp (Chuyển nhánh fallback đồng bộ 0A + Chống nhảy bừa)
        ↓
6. Kiểm chứng thành quả (Hợp đồng 3 Lớp + 4 Loại Nhân chứng Ngoại sinh + Bản Tự Bảo Vệ không AI khóa dán)
```

### Ba tình huống độc lập bắt buộc (cùng chế độ Tự nhập rẽ đủ 3 nhánh `0A` / `Người mới` / `Chuyên gia RPL`):
1. **Hồ sơ 1 — An (24 tuổi · Mất phương hướng · `Phàm Nhân 0A/0B`):** Tách kiệt sức khỏi vô định; *Trưởng làng An ↔ Vô Danh Lão Nhân*; *Phép Thử Loại Trừ 7 Ngày*; xử lý phản hồi tụt năng lượng 0A; chốt 1 mũi nhọn 14 ngày.
2. **Hồ sơ 2 — Minh (28 tuổi · Khát vọng lớn thiếu kiến thức & phương pháp · `Luyện Thể → Luyện Khí`):** Phá *Tutorial Hell*; *Thợ rèn Đào ↔ Thương nhân Lâm*; *Tự Vấn Kiếm + Nhất Trảm Thành Hình*; xử lý phản hồi *Method-Hopping* & *AI viết hộ* (tự động khóa bắt buộc Bản Tự Bảo Vệ không dán); kiểm chứng **Hợp đồng 3 Lớp**.
3. **Hồ sơ 3 — Linh (34 tuổi · Chuyên môn cao gặp Bình cảnh · `Luyện Khí Trung/Hậu → Trúc Cơ`):** Cửa vào **RPL** (giữ nguyên Cổng 2+3+4); *Tạ Vân ↔ Thương nhân Lâm*; *Kỳ Đổi Cốt 28 ngày + Pre-mortem*; xử lý phản hồi **Pha Tụt (*Dip*)** & **Dừng lỗ 28 ngày**; kiểm chứng tái cấu trúc + duy trì Lớp 2 `Sung mãn`.

---

## 2. Hướng dẫn chạy nguyên mẫu & bộ kiểm thử

```bash
# 1. Chạy toàn bộ bộ kiểm thử (216 bài sản phẩm chính + 9 bài nguyên mẫu Truyền Đạo = 225 bài)
npm test

# 2. Chạy riêng bộ kiểm thử bất biến nguyên mẫu Truyền Đạo
node --test lab/truyen-dao/tests/truyen-dao.test.mjs

# 3. Kiểm tra nguyên vẹn bản dựng chính (xác nhận không ảnh hưởng dist/)
npm run check:build

# 4. Mở trực tiếp nguyên mẫu trên trình duyệt cục bộ
npm run dev
# Truy cập: http://localhost:4173/lab/truyen-dao/index.html
```

---

## 3. Kết quả kiểm thử thực tế, thất bại đã gặp & vấn đề chưa giải quyết (29/12/2026)

### A. Bằng chứng kiểm thử logic tự động (`node --test`)
- **`node --test lab/truyen-dao/tests/truyen-dao.test.mjs`:** **9/9 bài đạt (0 lỗi)** — xác minh đủ 6 bất biến `TD-INV-01..06`, kiểm toán DAG đồ thị tiên quyết, chặn nhảy cóc Bước 1 → Bước 6, đồng bộ `0A Dưỡng Thân` ở Bước 5 + *Duty of Care*, tự động khóa `Bản Tự Bảo Vệ` khi chọn phản hồi dùng AI hộ (chặn chuỗi lặp vô nghĩa), bảo toàn bản gốc Cấp 1 khi đính chính, bác bỏ giả thuyết lần 1 & lần 2 (lùi trung thực về Cấp 3 mở), và rẽ đủ 3 nhánh trong chế độ tự nhập.
- **`npm test` toàn kho:** **225/225 bài đạt (0 lỗi)** — gồm 216/216 bài kiểm thử sản phẩm chính trên `main` + 9/9 bài nguyên mẫu `lab/truyen-dao/`.
- **`npm run check:build`:** Đạt **148 đường dẫn tham chiếu**, **335/335 tệp khớp 100% nguồn ↔ `dist/`** (0 tệp thiếu, 0 tệp lạ, 0 lệch nội dung).

### B. Bằng chứng kiểm chứng trực quan trên trình duyệt thật (Chromium, `http://127.0.0.1:4173/lab/truyen-dao/index.html`)
- **Lượt 1 (kiểm toàn diện 3 tình huống + `390×844` mobile):** Xác nhận chạy trọn vẹn 6 bước cho cả An, Minh và Linh; kiểm thử trực tiếp khóa `0A`, chống xu nịnh Cấp 1, bác bỏ Cấp 2 xoay nhánh Tàng Kinh Các, nộp Hợp đồng 3 Lớp + Bản Tự Bảo Vệ; bố cục `390×844` xếp gọn 0 tràn ngang.
- **Lượt 2 (sau hiệu đính toàn bộ phát hiện từ phản biện 4 vai trò & lượt 1):** Xác nhận **0 lỗi console** (đã hết 404 `/favicon.ico`), bước 4–6 trên stepper bị khóa cứng (`disabled`) trước khi hoàn tất Bước 3–4, nhãn `Bước 1 / 6` nằm gọn 1 dòng, hiện nhãn tiếng Việt cho trạng thái giấc ngủ, thẻ *Ranh giới an toàn (Duty of Care)* hiện rõ khi bật `0A`, form đính chính inline giữ nguyên văn bản ghi gốc, hộp thoại *Tự nhập hoàn cảnh* cho phép bỏ trống mục tiêu khi mất phương hướng, và phần *Kim thư / Nguồn gốc* đóng gọn trong `<details>` không còn ký tự `*`/`**` thô.

### C. Những thất bại & lỗi thật đã gặp và khắc phục trong quá trình xây dựng (Ghi trung thực)
1. **Lỗi regex kiểm tra cô lập ở lượt chạy đầu (`7/8 pass, 1 fail`):** Bài test `TD-INV-06` quét từ khóa `localStorage` bị dính chính dòng chú thích giải thích trong `lab/truyen-dao/app.js`. → *Khắc phục:* Bóc bỏ comment trước khi chạy regex kiểm tra mã thực thi.
2. **Lỗ hổng nhảy cóc trạng thái (Phản biện độc lập C2):** Phiên bản đầu cho phép bấm thẳng Bước 6 trên thanh stepper và nhận dấu `verified: true` dù `t0LockedAt === null`. → *Khắc phục:* Thêm `canAccessStage()`, vô hiệu hóa nút chưa mở, và kiểm tra cứng trong `completeVerification()`.
3. **Rò rỉ thông điệp ở 0A và lỗ hổng `aiUsed` (Phản biện độc lập C3):** Phiên bản đầu ép nút Bước 5 về `recovery-floor` nhưng vẫn hiển thị văn bản đẩy sang Nhân chứng Ngoại sinh; ngoài ra chọn phản hồi dùng AI hộ vẫn cho bỏ tick AI ở Bước 6. → *Khắc phục:* Đồng bộ văn bản/giọng 0A, khóa cứng `aiDefenseMandatory`, và bổ sung kiểm tra tối thiểu 8 từ có nghĩa.
4. **Lỗi UI phát hiện qua trình duyệt & phản biện (M4, Browser #1–5):** Thiếu `favicon.ico` gây 404 console; `window.prompt()` kém thân thiện; dán vào ô Tự Bảo Vệ làm mất dữ liệu 2 ô nhân chứng phía trên; dấu `*`/`**` markdown lọt vào chuỗi văn bản; ô nhập tên/mục tiêu trong modal tự nhập thiếu `type="text"` nên hẹp hơn khung. → *Khắc phục sạch toàn bộ.*

### D. Những vấn đề CHƯA giải quyết / CHƯA xác minh được (Trung thực giới hạn)
1. **Chưa kiểm chứng trên người thật (Tầng 4–5):** Chưa có dữ liệu từ 5–10 người thật đa hoàn cảnh (mất phương hướng, ca kíp 12h, chuyên gia) sử dụng nguyên mẫu và phản hồi về cảm giác văn phong/tải nhận thức.
2. **Phản hồi ở Bước 4 vẫn là nhánh kịch bản định sẵn + ghi chú tự do:** Chưa có bộ phân tích ngữ nghĩa tự do hoặc tích hợp thực với dữ liệu hoàn thành nhiều tuần từ `game/journey.js` / `Khai Nguyên 01`.
3. **Chưa có kiểm toán độc lập của Codex (Tầng 3):** Đang dừng ở `Tầng 2 cô lập`, cần Codex rà soát độc lập trước khi nâng lên Tầng 3.
