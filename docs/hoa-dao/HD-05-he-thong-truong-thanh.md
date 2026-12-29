# HĐ-05 — THIÊN MỆNH NHƯ MỘT HỆ THỐNG CÓ KHẢ NĂNG TRƯỞNG THÀNH

> **Luận điểm nền tảng:** Một hệ thống chỉ thực sự "trưởng thành" khi nó **tách bạch được 4 dòng tiến hóa độc lập**, lưu giữ được dấu vết nguyên nhân–hệ quả có phiên bản, biết nhận ra phương pháp nào đang kém hiệu quả và có khả năng hoàn tác sai lầm mà **không xâm phạm quyền riêng tư hay tự sửa đổi Thiên Đạo**.

---

## 1. Phân Biệt Rạch Ròi Bốn Quá Trình Phát Triển (Cấm Đánh Đồng!)

| Quá trình | Bản chất & đối tượng thay đổi | Kho lưu / Nguồn dữ liệu hợp pháp | Cấm đánh đồng với |
|---|---|---|---|
| **1. Phát triển Thế giới trong game** *(Hóa Đạo — Dòng B)* | Kỹ nghệ của Thợ rèn Đào, *Thôn Chí* tích lũy bài học mùa vụ, kho dự phòng, quan hệ NPC. | Trạng thái mô phỏng cục bộ (`worldChronicle`, `forgeLog`, quy ước Ostrom). | **Cấm** coi thế giới tiến bộ là bằng chứng người chơi ngoài đời đã giỏi lên. |
| **2. Phát triển Năng lực Dẫn đạo** *(Truyền Đạo — Dòng A)* | Độ chính xác định tuyến `P×K×G×C`, chất lượng ví dụ mẫu, độ chuẩn của phản hồi và rút giàn giáo Trục A. | Kết quả thử nghiệm khả dụng Tầng 4a, kiểm định Tầng 3, nghiên cứu thực nghiệm Tầng 5 (có đồng thuận rõ). | **Cấm** tự học lén từ `state.diary` hay tự tối ưu theo chỉ số giữ chân DAU. |
| **3. Phát triển Kho Tri thức chung** *(Tàng Kinh Các lõi)* | Phiên bản hóa `KU` (`1.0.0 → 1.1.0`), bổ sung phản chứng, loại bỏ tri thức lỗi thời (`deprecated`). | Tổng quan khoa học gốc, kiểm toán nguồn, đề xuất ứng viên Cấp 5 đã qua kiểm duyệt con người. | **Cấm** nhồi tài liệu chưa kiểm chứng hoặc chép sách bản quyền làm "tri thức lõi". |
| **4. Phát triển của Người chơi ngoài đời** *(Luyện Tâm)* | Năng lực thực tế trên hồ sơ răng cưa `L1–L8 + T1–T3`, tự chủ khi rút app, thành quả ngoài đời. | Tự chứng ngoài cõi (`Giáp Cốt Lục`), chứng thực 5 tầng, kiểm định dọc đa sóng ngoài ứng dụng. | **Cấm** đánh đồng điểm tu vi (`145 tu vi` trong game) hay chuỗi đăng nhập với trưởng thành thật. |

---

## 2. Cơ Chế Tích Lũy Kinh Nghiệm & Hoàn Tác An Toàn (Không Bắt Buộc AI Ngoài)
1. **Sổ Phiên Bản Tri Thức (`KB SemVer + Provenance`):** Mọi đơn vị `KU` và mọi bài học của thế giới (`Thôn Chí`, `Sổ Lò`) đều mang mã định danh, số phiên bản, nguồn kích hoạt, điều kiện biên và ngày hết hạn rà soát (`review_ttl_days`).
2. **Đường Lưu Vết Thế Giới Độc Lập Riêng Tư:** Thế giới chỉ ghi nhớ *sự kiện thế giới* (mẻ rèn nứt ở bước tôi nước; hạn hán mùa Hạ năm 1 làm cạn giếng) và *quyết định công khai trong trò chơi* — **không chạm 1 byte nào của `state.diary` hay dữ liệu đời tư cá nhân**.
3. **Chu Trình Tự Sửa Sai Của Hệ Thống (Khi Phát Hiện Phương Pháp Kém Hiệu Quả):**
   - Bước 1: Ghi nhận bất thường/phản hồi thất bại ở mức cấu trúc (VD: người mới P0 bỏ dở sau khi gặp câu hỏi mở quá sớm).
   - Bước 2: Phát sinh **Phiếu Ứng Viên Cấp 5 (`candidate_pending_human_review`)** qua `proposeCandidateInsight()`.
   - Bước 3: Chạy đối chứng hồi quy trên `lab/` + Codex kiểm bất biến → trình Vương/nhóm nghiên cứu duyệt → cập nhật phiên bản mới hoặc **hoàn tác (rollback)** về bản cũ trong 1 bước nếu bản mới kém hơn.
4. **Cơ Chế Trưởng Thành Song Hành Với Người Chơi (Trả lời sơ bộ Mục 8):**
   - Người chơi lớn lên nhờ áp dụng `Dòng A` ngoài đời thực và tự rút giàn giáo;
   - Thế giới Thiên Mệnh lớn lên nhờ hấp thụ cùng kho tri thức đã kiểm chứng đó vào `Dòng B` (NPC tinh thông hơn, cộng đồng có ký ức lịch sử, bài toán đối mặt sâu hơn) — nhờ vậy khi người chơi quay lại sau nhiều tháng, thế giới không đứng yên như ngày đầu mà mở ra những tầng đối thoại, kỹ nghệ và thử thách tương xứng với độ chín mới của họ.
