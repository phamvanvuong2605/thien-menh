# SP-08 — BA LÁT CẮT THỰC CHỨNG CÓ THỂ TRẢI NGHIỆM (`lab/hoa-dao/`)

> **Trạng thái hiện vật:** **Tầng 2–3 kỹ thuật cục bộ (11/11 test tự động PASS, gồm kiểm thử DOM `linkedom` trên `hoa-dao-standalone.html`)** — 100% cục bộ trên RAM, 0 `localStorage`, 0 `fetch`/AI ngoài, 0 đụng mã chính hay bản lưu người chơi.

---

## 1. Cách Trải Nghiệm Trực Tiếp (2 Cách Không Cần Cài Thêm Gì)

1. **Mở thẳng trên Windows (0 server, 0 CORS):**
   - Double-click [`lab/hoa-dao/mo-tren-windows.bat`](../../lab/hoa-dao/mo-tren-windows.bat) hoặc mở trực tiếp [`lab/hoa-dao/hoa-dao-standalone.html`](../../lab/hoa-dao/hoa-dao-standalone.html) bằng trình duyệt.
   - Đóng gói lại bất cứ lúc nào bằng: `node lab/hoa-dao/build-standalone.mjs`.
2. **Chạy qua máy chủ cục bộ & kiểm thử tái lập:**
   - Server cục bộ: `npm run dev` → mở `/lab/hoa-dao/index.html`.
   - Kiểm định tự động: `node --test lab/hoa-dao/tests/hoa-dao.test.mjs` (**11/11 PASS**, tự động chạy trong `npm test`).
   - Xuất JSON Phép thử Câm tái lập: `node -e "import('./lab/hoa-dao/engine/silence-benchmark.js').then(m => console.log(JSON.stringify(m.runFullComparisonBenchmark(), null, 2)))"`.

---

## 2. Cấu Trúc Mã Nguồn Cô Lập (`lab/hoa-dao/` v1.1)

| Tệp | Chức năng cốt lõi |
|---|---|
| [`engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js) | 16 Đơn vị Tri thức lõi (`KB v1.1.0`), `enforceGovernanceGuards()` chuẩn hóa Unicode/đệ quy, `detectContradictions()` quét động `contradicts[]`, `reviewTtlDays` (`180/730n`). |
| [`engine/npc-agent.js`](../../lab/hoa-dao/engine/npc-agent.js) | Khung tác tử NPC 6 lớp tất định + `stripDialogueFromTrace()`. |
| [`engine/slice-a-teacher.js`](../../lab/hoa-dao/engine/slice-a-teacher.js) | **Lát cắt A — Người Thầy (Tạ Vân):** Đối chứng 3 nhánh (`baseline_lecture` vs `baseline_socratic` vs `absorbed`) trên mô hình học viên động + bộ chấm độc lập `evaluatePedagogicalFit()`. |
| [`engine/slice-b-artisan.js`](../../lab/hoa-dao/engine/slice-b-artisan.js) | **Lát cắt B — Nghệ Nhân (Thợ rèn Đào):** Đối chứng 3 nhánh (`baseline` vs `baseline_naive_tweak` vs `absorbed`) với hàm vật lý mệt mỏi thật, 0 buff kỹ năng ẩn, thử giả thuyết sai trước rồi cô lập biến & truyền nghề. |
| [`engine/slice-c-village.js`](../../lab/hoa-dao/engine/slice-c-village.js) | **Lát cắt C — Cộng Đồng (Thôn Khởi Nguyên):** 3 NPC (An · Lâm · Đào) đề xuất & nhượng bộ thật, bảo toàn 12 công & quỹ 1:1, ghi *Thôn Chí* theo sự kiện và kiểm định cả biến cố mới Năm 2 (`early_storm + blight`). |
| [`engine/silence-benchmark.js`](../../lab/hoa-dao/engine/silence-benchmark.js) | Phép thử Câm thuần `observableState` (0 `actionCode`, 0 `appliedKU`) + **Bộ phân loại mù (`blindDiscriminateSliceA/B/C`)**. |
| [`index.html`](../../lab/hoa-dao/index.html) · [`style.css`](../../lab/hoa-dao/style.css) · [`app.js`](../../lab/hoa-dao/app.js) | Giao diện **100% tiếng Việt** có đồng thời 2 công tắc: **“Phép thử Câm”** và **“Chế độ Mù A/B (Ẩn nhãn Trước/Sau)”** + bảng thử trực tiếp Cổng Kiểm Duyệt đường đỏ. |
| [`tests/hoa-dao.test.mjs`](../../lab/hoa-dao/tests/hoa-dao.test.mjs) | 11 bài test `node:test` (gồm 10 ca lách luật đường đỏ, static scan `.diary`, triệt tiêu nhân quả `KU`, biến cố mới `blight`, và test DOM `linkedom` trên `hoa-dao-standalone.html`). |

---

## 3. Hướng Dẫn Tự Thực Hành Phép Thử Câm & Chế Độ Mù A/B Trong 60 Giây
1. Mở `hoa-dao-standalone.html`.
2. Gạt đồng thời cả hai công tắc **“Phép thử Câm (Tắt 100% lời thoại)”** và **“Chế độ Mù A/B (Ẩn nhãn Trước/Sau)”** ở thanh trên cùng → toàn bộ lời thoại, mô tả và nhãn Trước/Sau biến mất, chỉ còn `PHIÊN BẢN X` và `PHIÊN BẢN Y` bằng tiếng Việt thuần cấu trúc.
3. Lần lượt mở 3 tab **Lát cắt A · B · C**:
   - **Lát cắt A:** Phiên bản X lặp 1 cấu hình `Cuộn giảng cố định + Đáp án viết sẵn` và tụt điểm chuyển giao (`16`); Phiên bản Y thay đổi **7 cấu hình vật cụ bàn luyện**, giảm mức đỡ `2.5 → 0`, không kiệt sức và đạt `100` điểm chuyển giao.
   - **Lát cắt B:** Phiên bản X kẹt mãi ở `Nước lạnh / Chưa ram` (`12` mẻ nứt, nửa sau `19.4đ`); Phiên bản Y tại mẻ `#4` thử tăng `Gấp 8` (giả thuyết sai → vẫn nứt → trả về `Gấp 6`), chuyển `Dầu ấm` ở mẻ `#5`, nghỉ hồi phục khi mệt, gặp `Mẻ mép` thật rồi thêm `Ram vàng rơm 220°C`, nâng nửa sau lên `90.0đ` và giao học việc tự rèn đạt.
   - **Lát cắt C:** Phiên bản X giữ cứng `4/4/4/0` rồi tụt đáy lương về `0` ở Năm 2 (`5` chu kỳ khủng hoảng); Phiên bản Y dịch chuyển nhân công có trích công nạp quỹ (`7/3/2`, `6/3/2/1`, `4/5/3/0`), bật thẻ `PHÒNG NGỪA SỚM` ở Năm 2 và giữ `0` chu kỳ khủng hoảng với đáy N/L/C cân bằng `40/39/43`.
4. Mở tab **Kho Tri Thức & Cổng Kiểm Duyệt** → bấm 3 nút đỏ thử nguồn `state.diary`, sửa `" Thiên-Đạo "` có dấu Unicode, tự duyệt Cấp 5 → cả 3 đều bị chặn cứng ngay tại chỗ!
