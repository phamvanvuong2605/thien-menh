# NHẬT KÝ QUYẾT ĐỊNH & BIÊN BẢN PHẢN BIỆN HÓA ĐẠO (`docs/hoa-dao/DECISIONS.md`)

> Ghi nhận minh bạch toàn bộ quyết định kiến trúc của nhánh `research/hoa-dao-01` và biên bản hiệu đính chi tiết sau **3 phiên phản biện độc lập song song**.

## Phần A — Các Quyết Định Kiến Trúc Nền (`HD-D01` → `HD-D07`)

| Mã | Quyết định | Lý do & Căn cứ | Trạng thái |
|---|---|---|---|
| **`HD-D01`** | Tách nhánh `research/hoa-dao-01` sạch từ `origin/main` (`8b89d65`), chỉ tạo mới trong `docs/hoa-dao/` và `lab/hoa-dao/`. | Bảo lưu nguyên vẹn 100% PR #79 (`4c7f145`), PR #80 (`985cf9e`) và mã nguồn sản phẩm chính. | Đã thực thi |
| **`HD-D02`** | Khóa cứng Cấp 5 *Sinh tri* chỉ phát sinh phiếu ứng viên chờ người duyệt (`promotedToCore = false`), cấm tự sửa `Thiên Đạo/Thiên Luật` và cấm đọc `state.diary`. | Ngăn vòng lặp tự khẳng định từ mô phỏng game và tuân thủ chỉ đạo Vương `#issuecomment-8187232404` & `TD-INV-01`. | Đã mã hóa & test PASS |
| **`HD-D03`** | Biên soạn 16 Đơn vị Tri thức Lõi (`KU-01..KU-16`, 2 đơn vị/nhóm trên đủ 8 nhóm), đồng bộ mã/siêu dữ liệu/nguyên lý/biên giới giữa `SP-02` và `knowledge-base.js`. | Chấm dứt tình trạng chỉ có bản đồ/đường dẫn; tránh trùng lặp máy móc với 18 nút `TD-12`. | Đã mã hóa & test PASS |
| **`HD-D04`** | Hợp nhất PR #79 (`7 Cảnh giới`) vs PR #80 (`L1–L8 + T1–T3` & `H6`) bằng mô hình 2 tầng (*Đo lường răng cưa* tách khỏi *Biểu đạt thế giới + Metaphor Kill Switch*). | Hóa giải xung đột kiến trúc lớn nhất giữa hai nhánh mà vẫn tôn trọng Phương án A Vương đã duyệt. | Trình Vương duyệt |
| **`HD-D05`** | Tạo gói chuyển giao sớm [`GOI-CHUYEN-GIAO-81-GD0a.md`](GOI-CHUYEN-GIAO-81-GD0a.md) cho Issue `#81` (`KU-01/02/15`, hợp nhất Nếu–Thì không nhân đôi form, 6 ca test tiếng Việt). | Đáp ứng chỉ đạo không bắt Claude chờ toàn bộ Hóa Đạo và không lấn sân `on-co`/`tu-van` sang `GĐ 0b`. | Sẵn sàng bàn giao |
| **`HD-D06`** | Hiệu đính toán học bảng cỡ mẫu thực địa dự phòng rơi mẫu (`20% → 60%`), tách nút cổ chai 2 tầng Khung 5 `F1 vs F0` và mở rộng theo dõi Trúc Cơ đến 12 tháng tại `SP-09`. | Thực hiện trực tiếp chỉ đạo Vương `#issuecomment-8187232404` mà vẫn bảo lưu PR #79 nguyên trạng. | Đã hoàn tất |
| **`HD-D07`** | Tự sửa 2 lỗi kỹ thuật ngay trong vòng chạy thử đầu (mã quy trình mới ở Lát cắt B; cổ chai động theo `KU-10` ở Lát cắt C). | Phát hiện sớm trước vòng phản biện chính thức. | Đã sửa & nâng cấp tiếp ở Phần B |

---

## Phần B — Biên Bản Phản Biện Độc Lập 3 Vai & Hiệu Đính Đồng Bộ (`HD-D08` → `HD-D12`)

Ba chuyên gia độc lập đã kiểm toán không nể nang toàn bộ `docs/hoa-dao/` và `lab/hoa-dao/` đối chiếu trực tiếp `main` (`8b89d65`), PR #79 (`4c7f145`) và PR #80 (`985cf9e`):

1. **Chuyên gia 1 — Khoa học Tri thức & Thống kê Thực nghiệm (những lỗi bị bắt & đã sửa sạch — `HD-D08`):**
   - *Toán học `SP-09` §3.1:* Sửa lỗi nhân đôi rơi mẫu ở Khung 1 Crossover (`N_pt = 66` hoặc `81` Bonf. thay vì đặt `80–90` vào cột phân tích); ghi rõ giả định `t-test / ANCOVA / gatekeeping` cho `5b-1` (`176` vs `213` Bonf. thuần) và `5b-2` (`85.7%` ở $d=0.25$); sửa số học `5b-3` (`ceil(350/0.4) = 875`) và tách riêng Khung 5 `F1 vs F0` non-inferiority (`n_pt >= 394`/nhánh + nút cổ chai 2 tầng theo $p_{L4}$); làm rõ `+3pp/+5pp` là *safety stopping rule*.
   - *Lỗ hổng `knowledge-base.js`:* Triển khai `enforceGovernanceGuards()` đệ quy chuẩn hóa Unicode (chặn sạch 10 biến thể lách luật: khoảng trắng, gạch ngang, `'Thiên Đạo'`, object lồng, `sourceType: 'state.diary'`, `readsDiary: 'true'`, `absorptionLevel: 5`, `summary: 123`); làm `detectContradictions()` quét động `contradicts[]`; bổ sung `status` & `reviewTtlDays` (`180/730`); hạ trung thực `KU-01` về Cấp 2 & nâng `KU-14` lên Cấp 4.
   - *Trung thực trích dẫn:* Sửa `E-03 → E-05` + thêm phản chứng `Wang et al. (2021, g = 0.336)` cho `KU-01`; tách rõ nguồn PR #80 khỏi trích dẫn thứ cấp bổ sung (`Shute 2008`, `Schwartz 2011`, `Chen & Klahr 1999`, `Hogarth 2001`, `Wood et al. 1976`, `Bainbridge 1983`); thêm cảnh báo quan sát không khẳng định nhân quả cho `Budzyń et al. (2025)`; thay `"Walker"` bằng `Lim & Dinges (2010)`; khóa cứng đúng 4 nhãn `VALID_READ_DEPTH_TAGS`.

2. **Chuyên gia 2 — Kiến trúc Thế giới, NPC & Phép Thử Câm (những lỗi bị bắt & đã sửa sạch — `HD-D09`):**
   - *Lát cắt A:* Thay bảng 8 tình huống tĩnh & cờ `matchedLearnerState` vòng tròn bằng **mô hình học viên động**, **hàm chấm độc lập `evaluatePedagogicalFit()`**, và **đối chứng 3 nhánh** (thêm `baseline_socratic` im lặng cứng ở `P0`).
   - *Lát cắt B:* Xóa buff ẩn kỹ năng `+1.5 vs +1.0`; đưa `fatigue` trực tiếp vào hàm vật lý `evaluateForgePhysics()`; xóa *look-ahead bias* bằng cách cho Đào **thử 1 giả thuyết sai trước** (gấp `6→8` vẫn nứt → hoàn tác về 6) rồi mới cô lập dầu ấm và quan sát thật `edge_chip` trước khi thêm ram; thêm đối chứng `baseline_naive_tweak` (sửa mò 2 biến) và báo cáo kinh tế phôi/than.
   - *Lát cắt C:* Triển khai **3 hàm đề xuất độc lập (`proposeAn/Lam/Dao`) + ghi nhượng bộ riêng vào cả 3 NPC**; bảo toàn tuyệt đối 12 công & quỹ dự phòng `1:1` (xóa in quỹ từ hư không và xóa phạt trừ ẩn trên baseline); ghi *Thôn Chí* theo sự kiện thực tế (bỏ hard-code `cycle === 5`); mở rộng giải ngân quỹ đa dụng `KU-09` cứu được cả **biến cố mới Năm 2 (bão sớm + dịch bệnh `blight`)** và báo cáo đủ cả 3 đáy `Nước/Lương/Công cụ`.
   - *Phép thử Câm & UI:* Chấm thuần trên `observableState` (loại sạch `actionCode`, `appliedKU`, `commonsRuleActive`) + thêm **Bộ phân loại mù (`blindDiscriminateSliceA/B/C`)** + công tắc **Chế độ Mù A/B** + 100% nhãn tiếng Việt + test DOM `linkedom` trên `hoa-dao-standalone.html` + kiểm thử triệt tiêu nhân quả `KU` (*ablation*)!

3. **Chuyên gia 3 — Thực thi `#81` & Phản biện Toàn cục (những lỗi bị bắt & đã sửa sạch — `HD-D10..D12`):**
   - *Gói `#81` (`GOI-CHUYEN-GIAO-81-GD0a.md`):* Gỡ Phương án 2 (`on-co`) khỏi phạm vi `#81` (giữ `on-co` nguyên trạng đúng brief, trả `tu-van` về `GĐ 0b`); sửa trích dẫn `ui/app.js:471 → 472–473` và quy tắc `160` ký tự/trường của `game/tu-hanh.js`; hợp nhất UX không nhân đôi form Nếu–Thì; làm rõ ngoại lệ `Kim thư` (`ui/tu-hanh.js:133`); thêm 6 ca kiểm thử tiếng Việt cho bộ kiểm 3 tiêu chí.
   - *Điểm mù toàn cục (bổ sung vào `OPEN-QUESTIONS.md`, `SP-09`, `SP-10`):* Ghi nhận thẳng **rủi ro Escapism** (mô phỏng làng hấp dẫn quá có thể khiến người chơi trốn việc đời thực), **chi phí vực thẳm sang Canvas thật** & **gánh nặng 3 kho tri thức song song** (đề xuất chốt 1 Single Source of Truth khi vào GĐ 1), và **điều kiện đối tác/tài trợ cho Tầng 5b 12 tháng**.
