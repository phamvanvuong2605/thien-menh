# HĐ-02 — XÂY DỰNG KHO TRI THỨC THỰC SỰ

> **Mục tiêu:** Chấm dứt tình trạng chỉ dừng ở "bản đồ tri thức" hay danh sách đường dẫn; xây dựng một kho lõi **đã biên soạn nội dung thực sự, vừa đọc được cho người, vừa chạy được bằng mã nguồn** tại [`SP-02-kho-tri-thuc-loi.md`](SP-02-kho-tri-thuc-loi.md) và [`lab/hoa-dao/engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js).

---

## 1. Chiến lược Không Trùng Lặp Với `TD-12` (PR #80) & `SP-06` (PR #79)
- **`TD-12` (PR #80)** đã xây dựng 18 nút lõi cho *Dòng A (Dẫn đạo học tập & thực hành)* trong `lab/truyen-dao/`.
- **`SP-06` (PR #79)** đã lập bản đồ 6 tầng tri thức và Thang Phản Hồi 4 Bậc `$0` cho lộ trình nhiều năm.
- **Kho Lõi Hóa Đạo v1.0 (`KU-01..KU-16`)** **KHÔNG sao chép lại 18 nút của `TD-12`**, mà chọn lọc và biên soạn sâu **16 đơn vị tri thức nền phủ đủ cả 8 nhóm ngành bắt buộc** (2 đơn vị/nhóm), trong đó mỗi đơn vị bổ sung **mắt xích còn thiếu trước đây: ánh xạ trực tiếp sang cơ chế vận hành của NPC và thế giới (Dòng B) + điều kiện biên + phản chứng + mâu thuẫn đã hóa giải**.

---

## 2. Phân Bổ 16 Đơn Vị Lõi Trên 8 Nhóm Ngành

| Nhóm tri thức | Mã KU | Tên đơn vị lõi | Cấp hấp thụ đạt được trong Sandbox |
|---|---|---|---|
| **1. Nhân học** | `KU-01`, `KU-02` | Ý định Thực thi Nếu–Thì · Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ | `KU-01`: Cấp 2 (*Minh tri*, sẵn sàng `#81`) · `KU-02`: Cấp 4 (*Hóa tri*) |
| **2. Truyền thụ** | `KU-03`, `KU-04` | Đảo ngược Hiệu ứng Chuyên gia (Worked Example→Fading) · Truy hồi Trễ & Phản hồi Trúng lỗi | Cấp 4 (*Hóa tri*) · Lát cắt A & `GĐ 0b` (`tu-van`) |
| **3. Phát triển** | `KU-05`, `KU-06` | Luyện tập Có chủ đích Cấp Tiểu kỹ năng · Nhận diện Bình cảnh & Tái cấu trúc Chiến lược | Cấp 4 (*Hóa tri*) · Lát cắt B |
| **4. Trí tuệ** | `KU-07`, `KU-08` | Cặp Tương phản & Cô lập Một Biến (CVS) · Tiền Kiểm Thất Bại (Pre-mortem) | Cấp 4 (*Hóa tri*) · Lát cắt A, B, C |
| **5. Thế và Cơ** | `KU-09`, `KU-10` | Môi trường Thuận (Kind) vs Nghịch (Wicked) · Điểm Nghẽn Hệ Thống (Theory of Constraints) | Cấp 4 (*Hóa tri*) · Lát cắt C |
| **6. Xã hội** | `KU-11`, `KU-12` | Quản trị Tài nguyên Chung Đa Tầng (Ostrom) · Hỗ trợ Tự chủ Hiệu chuẩn & Giữ Thể diện | Cấp 4 (*Hóa tri*) · Lát cắt A, B, C |
| **7. Kiến tạo** | `KU-13`, `KU-14` | Sổ Quy trình Thực nghiệm (PDCA) · Nghịch lý Tự động hóa & Giữ Sàn Năng lực Con người | Cấp 4 (*Hóa tri*, `KU-14` TTL `180n`) · Lát cắt A, B |
| **8. Văn hóa** | `KU-15`, `KU-16` | Tu dưỡng Tiết độ (Dục tốc bất đạt ↔ Hồi phục) · Thẩm mỹ Văn Đạo & Biên giới Im lặng P1+ | `KU-15`: Cấp 3 (`#81`) · `KU-16`: Cấp 4 · Lát cắt A & Toàn thế giới |

---

## 3. Ba Xung Đột Biên Giới Đã Được Phát Hiện & Hóa Giải Bằng Quy Tắc
Một kho tri thức thật không phải tập hợp lời khuyên luôn đúng mọi lúc, mà phải ghi nhận **khi nào hai nguyên lý đúng lại va nhau**:
1. **`CONFLICT-01` (`KU-03` vs `KU-16` tại pha `P0`):** Văn Đạo đề cao *"gợi mà không nói hộ"*, nhưng với người mới trắng nền (`P0`), im lặng gợi mở gây quá tải nhận thức. **Quy tắc phân xử:** Khóa cứng im lặng sư phạm ở `P0`; luôn bày ví dụ mẫu trước, chỉ mở khóa im lặng từ `P1+` khi người học đã từng làm đúng và mắc lỗi sơ suất.
2. **`CONFLICT-02` (`KU-01` vs `KU-02` tại trạng thái `0A`):** Khế Ước Tuần Nếu–Thì giúp duy trì đều, nhưng ép giữ khi kiệt sức sinh học sẽ phản tác dụng. **Quy tắc phân xử:** `KU-02` (*Ấn Dưỡng Thương 0A*) có quyền ưu tiên tuyệt đối, tự động tạm dừng nhắc của `KU-01` không phạt.
3. **`CONFLICT-03` (`KU-05` vs `KU-09` giữa `Kind` và `Wicked`):** Luyện lặp có chủ đích rất mạnh ở tiểu kỹ năng phản hồi nhanh (*Kind*), nhưng áp nguyên xi vào quyết định bất định dài hạn (*Wicked*) tạo tự tin giả. **Quy tắc phân xử:** Tách ở cấp tiểu kỹ năng — *Kind* đi qua `KU-05`, *Wicked* đi qua `KU-08` (*Pre-mortem*) và `KU-09` (*Buffer / Decision Journal*).

---

## 4. Kỷ Luật Bản Quyền, Độ Sâu Đọc & Không Thổi Phồng Nguồn
- Toàn bộ 16 đơn vị đều **biên soạn lại nguyên lý bằng tiếng Việt gốc**, tuyệt đối không chép nguyên văn sách hay bài báo có bản quyền.
- Phân tách rõ 4 nhãn minh bạch: `[Đã đọc toàn văn]`, `[Chỉ đọc tóm tắt]`, `[Trích dẫn thứ cấp]`, và `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]` (áp dụng đặc biệt cho nhóm 8 Văn hóa `KU-15`, `KU-16`).
- Nội dung chi tiết đầy đủ 7 trường bắt buộc của cả 16 đơn vị nằm trong [`SP-02-kho-tri-thuc-loi.md`](SP-02-kho-tri-thuc-loi.md) và đồng bộ 1–1 với `KNOWLEDGE_UNITS` trong `lab/hoa-dao/engine/knowledge-base.js`.
