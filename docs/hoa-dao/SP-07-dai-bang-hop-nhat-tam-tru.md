# SP-07 — ĐẠI BẢNG HỢP NHẤT HÓA ĐẠO × LUYỆN TÂM × TRUYỀN ĐẠO

> **Nguồn đối chiếu trực tiếp:** **Luyện Tâm Vòng 4** (`PR #79 @ 4c7f145`, `SP-01..SP-10`) · **Truyền Đạo Đợt 3** (`PR #80 @ 985cf9e`, `A–I`, `TDD-01..TDD-18`) · **Chỉ đạo Vương** (`#issuecomment-8187232404`, Issue `#81`) · **Hóa Đạo** (`research/hoa-dao-01`).

---

## 1. Đại Bảng Hợp Nhất Ba Trụ Cột Theo Từng Đơn Vị Tri Thức Lõi

| Nhóm / Mã KU | Luyện Tâm (Con người phát triển gì?) | Truyền Đạo (Thiên Mệnh dẫn đạo tốt hơn thế nào?) | Hóa Đạo (NPC & Thế giới phát triển thế nào?) | Chứng thực giá trị (Tầng 2–3 vs Tầng 4–5) |
|---|---|---|---|---|
| **`KU-01`** *Nếu–Thì* | Giảm khoảng cách ý định–hành động trên 1–2 việc lõi. | `#81` *Nhược Tức* Ngày 1 + phản hồi 3 tiêu chí cấu trúc. | NPC vận hành theo tín hiệu bối cảnh môi trường thay vì vòng lặp giờ chết. | Tầng 3: test `#81` · Tầng 4a/5a: tỷ lệ hoàn tất bước đầu `<= 5p` trong 14–30 ngày. |
| **`KU-02`** *Hồi phục & 0A* | Giữ sàn sinh học, công bằng ca xoay 12h, không kiệt sức. | `#81` Đèn Tĩnh Thất 3 chế độ + `0A` đóng băng `time-decay` (`TDD-17`). | Đào có thanh mệt mỏi thật, tự tắt bễ nghỉ để không tạo phế phẩm. | Tầng 3: `INV-02/05`, `TD-INV-04` · Tầng 5: thang `OLBI/ISI` không tăng tác hại (`<= +3pp`). |
| **`KU-03`** *Worked Example → Fading* | Xây lược đồ nền chắc ở `P0`, tránh quá tải ngoại sinh. | `H1` định tuyến `P0` dùng Ví dụ Mẫu trước khi rút bước. | Lát cắt A: Tạ Vân tự đổi vật cụ bàn luyện từ mẫu trọn → khuyết bước → trống. | Tầng 2–3: Phép thử Câm `100%` · Tầng 5 (Khung 1): Crossover `N=80–90`, trễ 72h & Leppink. |
| **`KU-04`** *Truy hồi Trễ & Phản hồi lỗi* | Phá ảo giác hiểu biết, nhớ bền sau 48h–14 ngày. | `#81` *Ôn Cố* (`spacingDue`) + phân loại 3 nhóm lỗi rõ ràng. | Lát cắt A: phân nhánh 7 hành vi khác nhau theo đúng mã lỗi học viên. | Tầng 2–3: `stateAdaptedRate = 100%` · Tầng 5: bài thi trễ trung lập bên thứ ba. |
| **`KU-05/06`** *Tiểu kỹ năng & Bình cảnh* | Tách *Kind sub-skill*, biết đổi chiến lược khi đi ngang (*Kỳ Đổi Cốt*). | Giới hạn Chùy Luyện về *Kind*; nhắc đổi phương pháp sau `4–6 tuần & >= 12–18 buổi`. | Lát cắt B: Đào phát hiện bình cảnh mẻ #4, ngừng lặp cũ, đổi sang thử nghiệm. | Tầng 2–3: Phép thử Câm Lát cắt B (`75%/81%`) · Tầng 5: tiến bộ sau phá bình cảnh 60–180n. |
| **`KU-07`** *Cặp Tương phản & CVS* | Nhận diện quy luật nhân quả, tự tìm biến nguyên nhân. | `TDD-03`: mọi nút Tàng Kinh Các kèm cặp đúng/sai khác 1 biến. | Tạ Vân bày Cặp Tương phản; Đào cô lập đổi từng biến 1 mỗi mẻ thử. | Tầng 2–3: trace `changedVariable` đơn biến · Tầng 5: `d-prime/F1` săn lỗi pha mẫu sạch. |
| **`KU-08/09`** *Pre-mortem & Kind/Wicked* | Ra quyết định sáng suốt dưới bất định, giảm tự tin giả. | `H2`: tách *Kind* vs *Wicked* cấp tiểu kỹ năng; Nhật ký quyết định. | Lát cắt C: *Thôn Chí* lưu bài học hạn Năm 1 → kích hoạt phòng ngừa SỚM Năm 2. | Tầng 2–3: Năm 2 vượt Năm 1 (`46→49`, khủng hoảng `0`) · Tầng 5: chất lượng phán đoán 6–12 tháng. |
| **`KU-10/11`** *Cổ chai & Ostrom* | Chọn đúng 1–2 việc đòn bẩy; hợp tác nhóm minh bạch. | Nền tảng cộng đồng `Calibrated Peer Review` an toàn NDA (`T1–T3`). | Lát cắt C: 3 NPC lệch góc nhìn thương lượng kho chung + dịch chuyển cổ chai động. | Tầng 2–3: `actionDivergence = 100%`, có đánh đổi thật · Tầng 5: `ICC >= 0.75` chấm chéo. |
| **`KU-12/14`** *Tự chủ & Sàn Người* | Giữ sàn năng lực khi dùng AI, tự lập sau rút trợ giúp. | `H3` Chứng thực phân tầng + Rút giàn giáo 2 Trục (`4A/4B`) + *Anti-Parasocial*. | Tạ Vân đổi vỏ khi nghi vẹt AI; Đào giao học việc tự rèn theo Sổ Lò. | Tầng 2–3: `apprenticePassed = true` · Tầng 5 (Khung 5): *Randomized Fading* 12 tháng+. |
| **`KU-13`** *Sổ Quy trình PDCA* | Biến kinh nghiệm rời rạc thành quy trình tái lập được. | Nhật ký thực hành nhẹ `< 30–60s` không thành gánh nặng nhập liệu. | Lát cắt B: Sổ Lò 4 cột trực tiếp dẫn dắt bước nhảy chất lượng `36.6 → 90.6`. | Tầng 2–3: `codifiedRulesCount = 1` · Tầng 4a: thời lượng thao tác thực `<= 60s/ngày`. |
| **`KU-15/16`** *Tiết độ & Văn Đạo P1+* | Giữ nhịp bền, phát triển bản lĩnh không cực đoan. | Hóa giải Văn Đạo (`LAP_DAO`) với `P0` tường minh; `H6 Metaphor Kill Switch`. | Cổng cứng `p0SilenceViolations = 0`, chỉ im lặng đúng lúc ở `P1/P2`. | Tầng 2–3: test cổng pha · Tầng 5: A/B Leppink kiểm `H6` (`< +0.30 SD`). |

---

## 2. Quy Tắc Hợp Nhất Các Cơ Chế Cốt Lõi Giữa PR #79 và PR #80

1. **Hợp nhất Đo lường & Cảnh giới (Chấm dứt xung đột `7 Cảnh giới` vs `L1–L8 + T1–T3`):**
   - **Tầng lõi đo năng lực:** Dùng **Hồ sơ Răng cưa 2 trục trực giao `L1–L8` (Thực thi–Sáng tạo) × `T1–T3` (Sư phạm)** theo từng tiểu kỹ năng — tuyệt đối không ép thang tuyến tính cho năng lực hay SRL.
   - **Tầng biểu đạt thế giới:** Cảnh giới tu tiên (*Luyện Thể, Luyện Khí, Trúc Cơ…*) là mốc tổng hợp định hướng & văn hóa thế giới, tách biệt hoàn toàn với `145 tu vi` game (`Phương án A`) và gắn công tắc **`H6 Metaphor Kill Switch`** (*Chế độ Thực Tri Sạch* bật bất cứ lúc nào).
2. **Hợp nhất Readiness Gates & Chương trình Tu luyện:**
   - *Sổ Dấu Ấn Đời Thực (`Giáp Cốt Lục`)* luôn mở 100%, phân biệt rõ 4 trạng thái `OUTCOME_STATES` (`TDD-15`): `flow_completed_simulation`, `self_reported_outcome`, `evidence_pending_review`, `verified_real_world`.
   - *System Readiness Gate* chỉ giới hạn phạm vi tuyên bố/dẫn đạo của hệ thống (đóng băng cấp ấn tự động từ Kim Đan+ / `L6–L8` khi thiếu thẩm định độc lập bên ngoài).
3. **Hợp nhất Hồ sơ Tri Nhân:** Nâng cấp thống nhất lên **Mô hình 5 lớp + Cascading Invalidation + `Disputed/Challenge-Out` + `0A` đóng băng `time-decay` + cấm đọc `state.diary`** (triển khai ở GĐ 1, không nhồi vào `#81`).
4. **Điểm còn mở được ghi nhận công khai (không che giấu):** *(i)* *Thiên Cơ Trực Ngôn Opt-in* vs *Văn phong Tĩnh lặng* (chờ *Vietnamese cold-reader test*); *(ii)* giá trị ròng của Chế độ Offline `$0` cho người ngoài IT so với AI Study Mode `C2` (chờ Pilot 4a → Khung 1–3).
