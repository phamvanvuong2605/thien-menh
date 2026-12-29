# HĐ-06 — HỢP NHẤT HÓA ĐẠO × TRUYỀN ĐẠO × LUYỆN TÂM

> **Nhiệm vụ trọng tâm:** Biến 3 đại công trình đang nằm trên 3 nhánh riêng — **Luyện Tâm Vòng 4 (PR #79 @ `4c7f145`)**, **Truyền Đạo Đợt 3 (PR #80 @ `985cf9e`)** và **Hóa Đạo (nhánh hiện tại)** — thành **một kiến trúc thống nhất không mâu thuẫn**, hóa giải thẳng 4 điểm xung đột thực sự giữa PR #79 và PR #80, đồng thời giữ mở trung thực 2 điểm chưa đủ bằng chứng thực nghiệm.

---

## 1. Vòng Khép Kín Tam Trụ (Khớp Sơ Đồ Chỉ Đạo)

```
                 ┌───────────────────────────┐
                 │  KHO TRI THỨC THIÊN MỆNH  │◄──────────────────────────────┐
                 │  (16 KU lõi + TD-12/SP-06)│                               │
                 └──────┬─────────────┬──────┘                               │
                        │             │                                      │
          (Dòng B)      ▼             ▼      (Dòng A)                        │
   ┌─────────────────────────┐   ┌─────────────────────────┐                 │
   │ HÓA ĐẠO: Phát triển     │   │ TRUYỀN ĐẠO: Phát triển  │                 │
   │ chính thế giới & NPC    │   │ năng lực dẫn đạo        │                 │
   └──────────┬──────────┬───┘   └───┬──────────┬──────────┘                 │
              │          ▼           ▼          │                            │
              │   ┌──────────────┐ ┌──────────────────┐                      │
              │   │ Trải nghiệm  │ │ Phương pháp học  │                      │
              │   │ NPC/Thế giới │ │ & thực hành thật │                      │
              │   └──────┬───────┘ └────────┬─────────┘                      │
              │          └────────┬─────────┘                                │
              │                   ▼                                          │
              │     ┌──────────────────────────┐                             │
              │     │ LUYỆN TÂM: Phát triển    │                             │
              │     │ năng lực thật con người  │                             │
              │     └─────────────┬────────────┘                             │
              │                   ▼                                          │
              │     ┌──────────────────────────┐                             │
              └────►│ KIỂM CHỨNG & HIỆU CHỈNH  │◄────────────────────────────┘
                    │ (Tầng 3→4a→5a→5b + Câm)  │  (chỉ sinh phiếu ứng viên;
                    └──────────────────────────┘   KHÔNG tự sửa lõi/Thiên Đạo)
```

---

## 2. Hòa Giải 4 Xung Đột Cốt Lõi Giữa PR #79 (Luyện Tâm V4) và PR #80 (Truyền Đạo Đ3)

| # | Xung đột phát hiện khi đối chiếu trực tiếp hai nhánh | Phương án hợp nhất chính thức trong Hóa Đạo (`SP-07`) |
|---|---|---|
| **1** | **7 Cảnh giới Tu tiên (PR #79 `SP-01`) vs Hồ sơ Răng cưa `L1–L8 + T1–T3` & `H6 Metaphor Kill Switch` (PR #80 `F/H`)** | **Tách tuyệt đối 2 tầng:** (a) **Tầng Đo Lường Khoa Học** dùng *Hồ sơ Răng cưa 2 trục `L1–L8` × `T1–T3`* theo từng tiểu kỹ năng (`Kind`/`Wicked`), **cấm ép thang tuyến tính cho SRL hay chuyên môn**; (b) **Tầng Biểu Đạt Thế Giới** giữ tên gọi cảnh giới tu tiên (*Luyện Thể, Luyện Khí, Trúc Cơ…*) làm **mốc tổng hợp định hướng dài hạn & bối cảnh thế giới**, hoàn toàn tách khỏi `145 tu vi` của game (`Phương án A` Vương đã chốt) và gắn **`H6 Metaphor Kill Switch`** (cho phép chuyển sang *Chế độ Thực Tri Sạch* nếu kiểm nghiệm Khung 1 thấy lớp tu tiên làm tăng tải ngoại sinh Leppink `>= +0.30 SD`). |
| **2** | **Thứ tự thực thi: Code `GĐ 0a` (`#81`) ngay vs Pilot `4a` (`N=10–15`) & Khung 1 Crossover (`N=80–90`) trước khi viết kho lớn** | **Nối chuỗi liên hoàn — không mâu thuẫn:** `GĐ 0a` (`#81`, Claude + Codex) chỉ triển khai đúng 3 việc gọn + 1 lát cắt `KU-01/04` để có hiện vật sống vượt Tầng 3. **DỪNG biên soạn đại trà 40+ nút mới** cho đến khi hiện vật `#81` + nguyên mẫu lát cắt đi qua **Tầng 4a (`TDD-14` Pilot `$0`, `10–15` người, 14 ngày — trình Vương duyệt riêng)** và **Khung 1 Crossover (`N=80–90`, trễ 72h)** kiểm `H1` & `H6`! |
| **3** | **Văn Đạo "gợi không nói hộ" & Chùy Luyện (PR #79) vs Hướng dẫn tường minh `P0` & Giới hạn `Kind` (PR #80)** | **Hóa giải bằng Cổng Pha & Phân tách Tiểu kỹ năng (`CONFLICT-01` & `CONFLICT-03`):** `P0` trắng nền bắt buộc *Ví dụ Mẫu + Khuyết bước* (`KU-03`); biên giới Im lặng/Socrates của Văn Đạo (`KU-16`) mở khóa từ `P1+`; Chùy Luyện (`KU-05`) chỉ gắn với tiểu kỹ năng *Kind*, còn quyết định *Wicked* đi qua `KU-08/09`. |
| **4** | **Readiness Gates + Hồ sơ Tri Nhân 3 tầng vs 5 lớp + Hiệu chỉnh cỡ mẫu `SP-09` (theo chỉ đạo Vương `#issuecomment-8187232404`)** | **Hợp nhất chuẩn cao hơn:** Giữ phân lớp UX *Giáp Cốt Lục luôn mở* của PR #79 + nâng cấp lõi *Tri Nhân* sang **Mô hình 5 lớp + Cascading Invalidation + `Disputed/Challenge-Out` + `0A` đóng băng `time-decay`** của PR #80 (triển khai từ GĐ 1, không nhồi vào `#81`); và cập nhật đầy đủ **bảng tuyển mẫu dự phòng rơi mẫu (`20% → 60%`) + theo dõi Trúc Cơ 12 tháng** tại [`SP-09-ho-so-doi-chung-va-nghiem-thu.md`](SP-09-ho-so-doi-chung-va-nghiem-thu.md). |

---

## 3. Hai Bất Đồng Thực Nghiệm Giữ Mở Có Chủ Đích (Không Tự Chốt Trên Giấy)
1. **Ranh giới giọng điệu *Thiên Cơ Trực Ngôn Opt-in* vs *Văn phong Tĩnh lặng (`INV-03`)*:** Phải phân xử bằng *Vietnamese cold-reader test* (người đọc Việt Nam thực tế đánh giá xem câu chất vấn trực ngôn có bị cảm nhận thành phán xét hay không).
2. **Giá trị gia tăng ròng của Chế độ Offline `$0` cho người tự học đơn độc ngoài ngành IT so với AI Study Mode (`C2`):** Chỉ có thể trả lời trung thực qua Tầng 4a → Khung 1–3 (`G` của PR #80).
