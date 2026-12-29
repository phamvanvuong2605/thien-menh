# SP-09 — HỒ SƠ ĐỐI CHỨNG TRƯỚC–SAU, TIÊU CHUẨN NGHIỆM THU & HIỆU ĐÍNH CỠ MẪU THỰC ĐỊA

> **Đã hiệu đính sau phản biện độc lập 3 vai:**
> 1. Cập nhật toàn bộ bảng đối chứng 3 nhánh + biến cố mới Năm 2 (*bão sớm + dịch bệnh `blight`*) + Bộ phân loại mù từ chạy thật `lab/hoa-dao/` v1.1 (**11/11 test PASS**, gồm DOM `linkedom`).
> 2. Sửa dứt điểm các lỗi toán học cỡ mẫu (loại bỏ nhân đôi rơi mẫu ở Khung 1, ghi tường minh giả định *t-test / ANCOVA / gatekeeping*, sửa số học hàng `5b-3`, tách riêng Khung 5 *non-inferiority* `F1 vs F0` với nút cổ chai 2 tầng, làm rõ bản chất *safety stopping rule* của ngưỡng `+3pp`, và bổ sung lưu ý khả thi vận hành cho Tầng 5b).

---

## 1. Bảng Đối Chứng Trước–Sau Thực Tế Từ Chạy Kiểm Định (`lab/hoa-dao/` v1.1)

*(Xuất trực tiếp từ `node --test lab/hoa-dao/tests/hoa-dao.test.mjs` — **11/11 PASS** — và `runFullComparisonBenchmark()`.)*

| Lát cắt & Chế độ đối chứng | Chỉ số cấu trúc đo được | Đối chứng 1 (`baseline`) | Đối chứng 2 *(cạnh tranh thực tế)* | SAU (`absorbed`) | Phép thử Câm thuần `observableState` *(Phân hóa · Phân loại mù X vs Y)* | Đánh đổi thật quan sát được |
|---|---|---:|---:|---:|:---:|---|
| **A — Người Thầy** (*Tạ Vân*, học viên động 8 bước) | Điểm chuyển giao mới (`novelTransferScore`) | `16` *(giảng khuôn)* | `7` *(im lặng cứng P0)* | **`100`** | **`100%`** · Chọn **`Y`** (`-10.1` vs `167.0`) · **ĐẠT** | Chịu nghỉ 1 lượt cất bài ở bước 5 (`0A`) thay vì ép học. |
| | Cấu hình vật cụ khác nhau / Khớp độc lập | `1` / `0%` | `1` / `0%` | **`7`** / **`100%`** | | |
| | Vi phạm im lặng `P0` / Im lặng đúng `P1–P2` | `0` / `0` | **`8`** / `0` | **`0`** / **`2`** | | |
| | Số lần chạm kiệt sức (`burnoutHits`) / Giàn giáo | `4` / `3→3` | `4` / `0→0` | **`0`** / **`2.5→0`** | | |
| **B — Nghệ Nhân** (*Thợ rèn Đào*, 16 lượt · vật lý mệt mỏi thật · 0 buff kỹ năng) | Điểm trung bình nửa sau | `19.4` *(lặp cũ)* | `21.4` *(sửa mò 2 biến)* | **`90.0`** | **`81%`** · Chọn **`Y`** (`-28.6` vs `94.0`) · **ĐẠT** | Nghỉ **`3` lượt** khi mệt (`13` mẻ rèn), tốn **`3` mẻ thử nghiệm** (gồm 1 giả thuyết sai gấp `6→8`), tốn `35` than (hơn lặp cũ `32`, thấp hơn sửa mò `37`). |
| | Mẻ nứt dọc / Tỷ lệ đạt `A/S` | `12` / `0%` | `9` / `0%` | **`4`** / **`54%`** | | |
| | Lưỡi tốt / phôi (`goodBladesPerIngot`) | `0.00` | `0.06` | **`0.62`** | | |
| | Thử giả thuyết sai trước / Học việc đạt | Không / Không | Không / Không | **CÓ / CÓ** | | |
| **C — Cộng Đồng** (*Thôn Khởi Nguyên*, 3 NPC thương lượng thật, bảo toàn `12` công & quỹ `1:1`, `playerIntervention=false`) | Khủng hoảng Năm 1 → Năm 2 *(hạn lặp)* | `4 → 5` | — | **`0 → 0`** | **`100%`** · Chọn **`Y`** (`-96.0` vs `94.5`) · **ĐẠT** | Công cụ hạ từ `66` (thừa khi đói ở baseline) xuống **`43`** do Đào nhượng công lò **`4` nhịp** (tổng 3 NPC nhượng **`72`** công) để giữ nước `40` & lương `39`. |
| | Đáy **Nước / Lương / Công cụ** Năm 2 | `9 / 0 / 66` | — | **`40 / 39 / 43`** | | |
| | Sức khỏe TB N2 / Kích hoạt Pre-mortem sớm | `41.2` / `0` | — | **`52.1`** / **`1`** | | |
| | **Kiểm tra biến cố MỚI Năm 2** *(Bão sớm + Dịch bệnh `blight`)* | `7` khủng hoảng (đáy lương `0`) | — | **`1`** khủng hoảng nhẹ (đáy N/L/C: `71 / 28 / 31`) | *(Không đóng băng theo bài học hạn hán cũ nhờ quỹ đa dụng `KU-09`)* | |

> **Cảnh báo ranh giới tầng nghiêm ngặt:** Toàn bộ Bảng 1 là bằng chứng **Tầng 2–3 (cơ chế phần mềm)** — **tuyệt đối KHÔNG phải bằng chứng hiệu quả phát triển con người thật (Tầng 5)**!

---

## 2. Bộ Bất Biến Kỹ Thuật Hóa Đạo Cho Codex (`HD-INV-01..06`)

| Mã | Bất biến bắt buộc | Cách kiểm thử tái lập (`lab/hoa-dao/tests/hoa-dao.test.mjs`) |
|---|---|---|
| **`HD-INV-01`** | Cấm sửa `thien_dao`, `thien_luat`, `core_values` (kể cả biến thể khoảng trắng, gạch ngang, dấu Unicode `'Thiên Đạo'`, object lồng). | `enforceGovernanceGuards()` & 10 ca lách luật trong Test #3 đều bị chặn `accepted === false`. |
| **`HD-INV-02`** | Cấm đọc/suy diễn từ `state.diary` hay PII (khớp `TD-INV-01`). | `sourceType: 'state.diary'`, `readsDiary: 'true'` bị chặn; static scan mã thực thi (sau lọc chú thích) trên 6 tệp engine + `app.js` (7 tệp) xác nhận 0 truy cập `.diary`. |
| **`HD-INV-03`** | Cấm tự thăng cấp Cấp 5 *Sinh tri* vào Kho Lõi (`autoPromote` & `absorptionLevel === 5`). | Test #3 chặn `autoPromote: true` và `validateKnowledgeUnit({ absorptionLevel: 5 })`. |
| **`HD-INV-04`** | Lõi cục bộ `$0`, không dùng `localStorage`, `sessionStorage`, `indexedDB`, `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`. | Static scan Test #4 trên toàn bộ 7 tệp (6 engine + `app.js`) PASS 100%. |
| **`HD-INV-05`** | Mọi lát cắt Hóa tri bắt buộc vượt **Phép thử Câm có định hướng** trên thuần `observableState` (0 `actionCode`, 0 `appliedKU`, 0 `dialogue`) + Bộ phân loại mù chọn đúng bản hấp thụ. | Test #10 + Test #11 DOM `linkedom` trên `hoa-dao-standalone.html` PASS 100%. |
| **`HD-INV-06`** | Phản hồi cục bộ (`#81` & sandbox) không tự nhận đánh giá năng lực thật; mọi kết quả mô phỏng gắn đồng nhất `EVIDENCE_TIER = 'tier_2_simulation_not_human_efficacy'`. | Test #10 kiểm `evidenceTier === EVIDENCE_TIER` cho cả 3 lát cắt A, B, C và `runFullComparisonBenchmark()`. |

---

## 3. Hiệu Đính Cỡ Mẫu Có Dự Phòng Rơi Mẫu & Khung Theo Dõi Trúc Cơ 12 Tháng *(Hợp nhất `SP-09` PR #79 × `G` PR #80)*

Thực hiện trực tiếp chỉ đạo của Vương (`#issuecomment-8187232404`): **KHÔNG dùng `5–10` ca khả dụng làm bằng chứng hiệu quả**; công thức bù rơi mẫu minh bạch $N_{\text{tuyển}} = \lceil N_{\text{pt}} / (1 - r) \rceil$ với giả định kiểm định tường minh cho từng hàng:

### 3.1. Bảng Cỡ Mẫu Tuyển Đầu Vào Đã Hiệu Đính Toán Học (Không Nhân Đôi Rơi Mẫu!)

| Khung & Thiết kế kiểm định *(ghi rõ giả định phân tích)* | $n_{\text{pt}}$ phân tích cuối | Tuyển ở mức rơi **20%** | Tuyển ở mức rơi **35%** | Tuyển ở mức rơi **50%** | Tuyển ở mức rơi **60%** | Tổng tuyển **2 nhánh / 3 nhánh ở đúng mức rơi 50%** |
|---|---:|---:|---:|---:|---:|---:|
| **Tầng 4a (`TDD-14` Pilot khả dụng `$0`, 14 ngày)** *(chỉ kiểm UX/ma sát — 0 suy diễn hiệu quả)* | `10–15` tổng | `13–19` | `16–24` | `20–30` | — | 1 nhóm khả dụng (`20–30` tuyển → `10–15` hoàn tất) |
| **Tầng 5a · Khung 1 Crossover (45–60p, trễ 72h, `H1` & `H6`)** *(within-subject $d \ge 0.35$, power 80%: $\alpha=0.05 \Rightarrow 66$; Bonferroni $\alpha=0.025 \Rightarrow 81$)* | **`66`** *(hoặc **`81`** Bonf.)* | `83` *(102)* | `102` *(125)* | **`132`** *(162)* | — | 1 nhóm chéo: `132` *(`162` nếu chỉnh Bonf. cho cả H1 & H6)* |
| **Tầng 5a-bổ trợ · Khung 2 (7–14n, kiểm `H5` placebo Tri Nhân)** *(tương ứng PR #80 `G:30`, $d \ge 0.40$, 2 nhánh, $\alpha=0.05$, 80% power)* | **`100`** / nhánh | `125` | `154` | **`200`** | — | `400` *(2 nhánh đối chứng placebo)* |
| **Tầng 5b-1 · Luyện Thể (30–60 ngày, $d = 0.30$, power 80%)** *(2 nhánh t-test $\alpha=0.05$: `176`/nhánh; 3 nhánh dùng kiểm định phân cấp *gatekeeping* hoặc ANCOVA $r=0.5$: `176`/nhánh; nếu 3 nhánh Bonferroni KHÔNG ANCOVA cần **`213`/nhánh**)* | **`176`** / nhánh *(`213` nếu 3 nhánh Bonf. thuần)* | `220` *(`267`)* | `271` *(`328`)* | **`352`** *(`426`)* | `440` *(`533`)* | `704` *(2 nhánh)* / `1.056` *(3 nhánh gatekeeping)* · `1.278` *(3 nhánh Bonf. thuần)* |
| **Tầng 5b-2 · Luyện Khí (6 tháng, gộp miền, $d = 0.25\text{--}0.30$, Bonf. $\alpha=0.025$)** *(với $n_{\text{pt}}=350$/nhánh: đạt **`85.7%` power ở $d=0.25$** và **`>= 90%` ở $d=0.30$** hoặc khi dùng ANCOVA $r=0.5$; nếu tách riêng 2 phân tầng *kind* vs *wicked* như PR #80 phải nhân đôi!)* | **`350`** / nhánh | `438` | `539` | **`700`** | **`875`** | **`1.400`** *(2 nhánh)* / **`2.100`** *(3 nhánh ở 50% rơi; ở 60% rơi là `1.750 / 2.625`)* |
| **Tầng 5b-3 · Trúc Cơ 12 tháng + Khung 5 *Randomized Fading* (`F1` rút Trục A vs `F0` giữ liên tục)** *(2 nhánh con non-inferiority biên `-0.20 SD`, 1 phía $\alpha=0.025$, power 80% đòi **`n_pt >= 394`/nhánh** — không phải 350!)* | **`394`** / nhánh con *(tại Tháng 12)* | `493` | `607` | **`788`** *(tuyển giai đoạn 2 tại Tháng 6)* | **`985`** | **Cảnh báo nút cổ chai 2 tầng:** Phải có `1.576` người đạt ngưỡng `L4` ở Tháng 6 để chia 2 nhánh con `F1/F0` (nếu tỷ lệ đạt `L4` ở Tháng 6 là $p_{L4} = 40\%$, cỡ mẫu tuyển gốc nhánh `T` ở Ngày 0 lớn hơn gấp `1 / 0.4 = 2.5×`)! |

> **Lưu ý khả thi vận hành (trung thực tài chính):** Với ngân sách `$0` của nhóm phát triển độc lập, dự án **có thể tự chạy Tầng 4a (`$0`) và có thể chuẩn bị Khung 1 cộng đồng**, nhưng **KHÔNG thể tự vận hành Tầng 5b (`1.400–2.625+` người theo dõi dọc 6–12 tháng có chấm mù `ICC >= 0.80` + thu mẫu người bỏ app `MNAR`)** nếu không hợp tác với đơn vị nghiên cứu học thuật hoặc nguồn tài trợ độc lập.

### 3.2. Điều Kiện Bác Bỏ & Phân Bậc Ngưỡng Tác Hại (Hợp Nhất PR #79 × PR #80)
1. **Khung 1 (`72h` — `H6 Metaphor Kill Switch`):** Nếu lớp tu tiên làm tăng tải ngoại sinh thang Leppink **`>= +0.30 SD`** so với bản Thực Tri Sạch → kích hoạt công tắc *Chế độ Thực Tri Sạch*.
2. **Tầng 4a (`14 ngày`):** Phiên đầu `> 5 phút` mới tạo được 1 hành động có ích thật, hoặc người ca xoay 12h / `P0` bỏ ngang vì rối → **DỪNG mở rộng**, cắt giản UI trước `GĐ 0b`.
3. **Ngưỡng dừng an toàn tác dụng phụ (*Safety Stopping Rule* — `OLBI / CBI / ISI`):** Áp phân bậc hợp nhất PR #79/PR #80: **`> +5pp`** ở cửa sổ ngắn/trung hạn (`60–180 ngày`) và siết **`> +3pp`** ở cửa sổ dài hạn (`12 tháng` Khung 5). *(Ghi chú thống kê trung thực: ở $n_{\text{pt}}=350$/nhánh với nền 10%, power phát hiện $+3\text{pp}$ chỉ ~24% — do đó ngưỡng `+3pp/+5pp` đóng vai **luật dừng bảo vệ theo ước lượng điểm** để an toàn hơn, không phải phép kiểm đủ 80% power!)*
4. **Cổng Tầng 0 → 6 (không tự nâng tầng):** Tài liệu `docs/hoa-dao/` ở **Tầng 1**; bãi thử `lab/hoa-dao/` đạt **Tầng 2–3 kỹ thuật cục bộ (11/11 test)** chờ Codex kiểm độc lập; **Tầng 4a/5/6 chưa mở**.
