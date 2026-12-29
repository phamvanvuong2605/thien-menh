# THÍ NGHIỆM, MÔ PHỎNG KIỂM ỨNG & GIAO THỨC THỰC ĐỊA (EXPERIMENTS — BẢN SAU PHẢN BIỆN)

> ⚠️ **TUYÊN BỐ PHƯƠNG PHÁP LUẬN BẮT BUỘC:**
> Toàn bộ kết quả Node.js dưới đây là **KIỂM ĐỊNH CẤU TRÚC QUY TẮC TRÊN HỒ SƠ ĐỐI KHÁNG (ADVERSARIAL RULE STRESS-TEST)**, không phải thí nghiệm thống kê trên dân số thật.
> **TUYỆT ĐỐI KHÔNG DÙNG KẾT QUẢ MÔ PHỎNG LÀM BẰNG CHỨNG HIỆU QUẢ TRÊN CON NGƯỜI THẬT.**

---

## 1. Thí nghiệm mô phỏng 1 — Kiểm định đối kháng LT-05 v2 (`sim-lt05-luyen-khi.mjs`)

- **Mã nguồn tái lập:** [`experiments/sim-lt05-luyen-khi.mjs`](experiments/sim-lt05-luyen-khi.mjs)
- **Kết quả JSON lưu cứng:** [`experiments/sim-lt05-luyen-khi-output.json`](experiments/sim-lt05-luyen-khi-output.json)
- **Lệnh chạy lại:** `node docs/luyen-tam/experiments/sim-lt05-luyen-khi.mjs`
- **Cải tiến sau Phản biện Độc lập:** (1) Xóa bỏ hoàn toàn con số "% chính xác tổng thể" vô nghĩa trên 10 hồ sơ tự chọn; (2) Thêm nhiễu tự khai gian lận ngay trên đầu vào của LT-05 v2 (`P1`, `P4`, `P5`, `P10`); (3) Chạy trực tiếp cả cửa sổ **Trường Mạch 180 ngày** để kiểm tra rủi ro hồi quy/gian lận.

| Hồ sơ đối kháng | Đáp án thực | G-07 v1 | LT-05 v2 (90n) | LT-05 v2 (180n Trường Mạch) |
|---|---:|---:|---:|---:|
| `P1_MetricGamer` | KHÔNG | 61.8% | **0.0%** | **0.0%** |
| `P2_CaregiverShiftWorker` | ĐẠT | 0.0% | **73.2%** | **72.0%** |
| `P3_BusyQuietMaster` | ĐẠT | 0.0% | **81.2%** | **80.2%** |
| `P4_BurnoutSprinter` | KHÔNG | 17.0% | **0.0%** | **0.0%** |
| `P5_NarrowSpecialist` | KHÔNG | 96.8% | **9.2%** | **7.2%** |
| `P6_AIDependent` | KHÔNG | 79.2% | **1.2%** | **0.2%** |
| `P7_OvertimeGrinder` | KHÔNG | 5.0% | **0.0%** | **0.0%** |
| `P8_TrueLuyenKhi` | ĐẠT | 67.8% | **82.6%** | **83.8%** |
| `P9_SlowGestationDomain` | ĐẠT | 0.0% | 0.0% | **57.0%** |
| `P10_SophisticatedFaker` | KHÔNG | 54.8% | **9.2%** | **9.4%** |

---

## 2. Thí nghiệm mô phỏng 2 — Kiểm định 4 Chính sách Thiên Luật v2 (`sim-lt03-thien-luat.mjs`)

- **Mã nguồn tái lập:** [`experiments/sim-lt03-thien-luat.mjs`](experiments/sim-lt03-thien-luat.mjs)
- **Kết quả JSON lưu cứng:** [`experiments/sim-lt03-thien-luat-output.json`](experiments/sim-lt03-thien-luat-output.json)
- **Lệnh chạy lại:** `node docs/luyen-tam/experiments/sim-lt03-thien-luat.mjs`
- **Cải tiến sau Phản biện Độc lập:** (1) **Xóa triệt để rò rỉ oracle** (`C_ThienLuat` không đọc `isEmergency` thật hay `chronicMisfit` ẩn; `S5_Rationalizer` chủ động nói dối bấm hoàn cảnh đột xuất ở 55% yêu cầu!); (2) Tách riêng **uy tín người trụ lại** và **chặn bốc đồng lúc còn ở** (sửa lỗi kế toán v1); (3) Thêm đối thủ thực tế `D_Cooling6h_NoBrightLine`; (4) Chạy quét độ nhạy tham số BYAF (`0.08 / 0.15 / 0.25`).

| Chính sách | Giữ chân (90n) | Uy tín (chỉ người trụ) | Chặn bốc đồng (lúc còn ở) | Công bằng biến cố | Lọt giả biến cố/người |
|---|---:|---:|---:|---:|---:|
| `A_Permissive` | 100.0% | **0.473** | 0.0% | 100.0% | 0.00 |
| `B_RigidPunitive` | **15.3%** | 0.828 | 100.0% | **0.0%** | 0.00 |
| `D_Cooling6h_NoBrightLine` | 38.4% | 0.714 | 34.3% | **0.0%** | 0.00 |
| `C_ThienLuat` | **60.2%** *(quét độ nhạy: 49.4%–71.0%)* | **0.813** | **50.2%** | **100.0%** | **1.14** |

---

## 3. Giao thức Thử nghiệm Thực địa Phân Tách Rõ Mục Tiêu (Hiệu chỉnh sau Phản biện)

> **Hiệu chỉnh từ Phản biện Phương pháp luận:** Một đợt thử 14 ngày trên 3–5 người quen **KHÔNG thể** kiểm chứng đột phá 90 ngày hay hiện tượng chai sạn dài hạn, và rất dễ bị thiên lệch chiều lòng người làm (*demand bias*). Do đó tách rành mạch **2 giai đoạn thử nghiệm với 2 câu hỏi khác nhau**, ưu tiên **người thử ngoài nhóm (cold external testers)**, 100% lưu cục bộ không thu thập dữ liệu cá nhân lên server:

### Giai đoạn 1 — Cổng Kiểm Ma sát UX & Văn phong Việt (14–28 ngày · Thiết kế đảo chiều ABAB)
- **Mục tiêu duy nhất (không tuyên bố hiệu quả đột phá!):** Kiểm chứng ma sát thao tác, văn phong không *tự ái/dạy đời*, và độ dài Khoảng Lắng tối ưu.
- **Đối tượng:** Tối thiểu 6–10 người thử ngoài nhóm (không biết giả thuyết ưu tiên của nhóm), gồm ít nhất 2 người bận/lịch làm ca và 2 người hay trì hoãn.
- **Thiết kế đảo chiều ABAB (28 ngày = 4 tuần × 7 ngày):**
  - Tuần 1 (A): PA-01 (chia theo buổi `3/5/10` + thẻ trở ngại 1 chạm) + Khoảng Lắng **6 giờ** khi bỏ hẳn.
  - Tuần 2 (B): Khoảng Lắng **qua đêm / 18 giờ** khi bỏ hẳn.
  - Tuần 3 (A) & Tuần 4 (B): Lặp lại để loại trừ hiệu ứng mới lạ tuần đầu.
- **Kiểm thử người đọc lạnh (*Cold-reader test*):** Cho 5 người ngoài đọc 10 câu thoại Thiên Luật & 2 cảnh Thiên Uy 02 mà không giải thích trước -> đánh dấu mọi câu gây cảm giác *dạy đời, hành chính, trách móc* hoặc *hiểu nhầm Kiếp Thú nổi giận vì mình bỏ việc*.
- **Tiêu chí bác bỏ cứng:** Thời gian thao tác ngày `> 45 giây` (`> 4 phút/tuần`), hoặc `>= 30%` người thử đánh điểm khó chịu `>= 3/5`, hoặc có câu thoại gây cảm giác *dạy đời* -> **dừng sửa thiết kế trước khi mở rộng**.

### Giai đoạn 2 — Theo dõi Thực năng 90 Ngày & Chai sạn Thiên Uy (Chỉ mở sau khi qua Giai đoạn 1)
- **Mục tiêu:** Đo tỷ lệ hoàn thành thành quả Ngày 15 trong Chế độ Lặng (PA-03), chất lượng Thẻ Trước → Nay trong *Giáp Cốt Lục* (PA-04), và mức độ duy trì cảm nhận *Thiên uy / Khát vọng* ở ngày 30 & ngày 90 (PA-05/PA-06) để kiểm định giả thuyết chống *wallpaper habituation*.
