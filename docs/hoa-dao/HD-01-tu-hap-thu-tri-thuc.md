# HĐ-01 — THIÊN MỆNH TỰ HẤP THỤ TRI THỨC

> **Trạng thái:** Tầng 1 (nghiên cứu) · Đối chứng kỹ thuật tại [`lab/hoa-dao/engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js) (Tầng 2–3).
> **Nguyên tắc nền:** Không coi khung 5 cấp là tiêu chuẩn đã chứng thực trên người thật; tách bạch hoàn toàn giữa *hấp thụ tri thức vào cơ chế phần mềm* với *hiệu quả phát triển con người*.

---

## 1. Khoảng trống cần giải quyết
Qua Luyện Tâm (PR #79) và Truyền Đạo (PR #80), Thiên Mệnh đã sở hữu hàng trăm trang nghiên cứu khoa học và 18–34 cụm chứng cứ, nhưng phần lớn vẫn dừng ở **Cấp 1 (Tàng tri)** — tức là tài liệu markdown, bảng đối chứng hoặc lời thoại giải thích. Khoảng cách cốt lõi của Hóa Đạo là: **làm thế nào để một nguyên lý khoa học trở thành hàm quyết định, trạng thái nội tại và quy luật vận hành có thể kiểm chứng của chính thế giới Thiên Mệnh, mà không rơi vào tự động hóa mù quáng hay phá vỡ Thiên Đạo?**

---

## 2. Phân tích & Phản biện Khung 5 Cấp Hấp thụ Tri thức

| Cấp độ | Định nghĩa thao tác trong hệ thống | Dấu hiệu kiểm chứng được (Falsifiable) | Rủi ro / Phản biện độc lập |
|---|---|---|---|
| **1. Tàng tri** | Lưu trữ đơn vị tri thức (`KU`) có schema, nguồn truy xuất, độ sâu đọc, phiên bản (`semver`). | Pass `validateKnowledgeUnit()` (0 trường rỗng, có nguồn & phản chứng). | Chỉ dừng ở Tàng tri tạo ảo giác "hệ thống thông tuệ" dù hành vi không đổi. |
| **2. Minh tri** | Mã hóa tường minh **điều kiện áp dụng, điều kiện biên (khi nào sai), chi phí và cặp mâu thuẫn** với các `KU` khác. | Pass `detectContradictions()` — hệ thống tự chỉ ra xung đột như `KU-03` (P0 tường minh) vs `KU-16` (Văn Đạo im lặng). | Dễ rơi vào bảng luật tĩnh nếu không nối sang bộ định tuyến thực thi. |
| **3. Dụng tri** | Chuyển nguyên lý thành luật/hàm chức năng rõ ràng phục vụ **Dòng A (Dẫn đạo con người)**. | Bộ test đơn vị xác nhận hàm định tuyến đổi đầu ra theo trạng thái (`P0/P1/0A`, `Kind/Wicked`). | Có thể làm tính năng "đúng lý thuyết" nhưng khô cứng như ứng dụng khảo sát, mất chất thế giới. |
| **4. Hóa tri** | Chuyển nguyên lý thành **trạng thái nội tại, lựa chọn hành động, đánh đổi tài nguyên và biến đổi theo thời gian của NPC & công trình (Dòng B)**. | **Vượt Phép thử Câm (*Silence Test*):** tắt 100% lời thoại & text mô tả mà độ phân hóa cấu trúc hành vi giữa `baseline` và `absorbed` vẫn `>= 50%` hành động & `>= 60%` tham số. | **Cảnh báo quan trọng:** Một thế giới vượt Phép thử Câm mới chỉ chứng minh **cơ chế phần mềm hóa tri thức (Tầng 2–3)**, KHÔNG chứng minh người chơi tự nhiên mạnh lên ngoài đời! |
| **5. Sinh tri** *(Phản biện mạnh!)* | Hệ thống phát hiện mâu thuẫn, điểm gãy hoặc quy luật lặp lại từ quan sát vận hành/mô phỏng và sinh **Phiếu Giả thuyết Ứng viên (`candidate_pending_human_review`)**. | Mọi phiếu Sinh tri bắt buộc có nguồn sự kiện, phiên bản, khả năng hoàn tác và `promotedToCore === false` cho đến khi người có thẩm quyền duyệt. | **Rủi ro chí mạng nếu thiết kế ẩu:** Một hệ thống tự rút ra "chân lý mới" từ vòng lặp mô phỏng của chính nó sẽ rơi vào *vòng lặp tự khẳng định* (circular confirmation) và phá vỡ Thiên Đạo. Do đó **Cấp 5 bị khóa cứng là bộ phát hiện bất thường + đề xuất có kiểm duyệt, CẤM tự thăng cấp!** |

---

## 3. Quy trình 7 Bước Tiếp nhận & Chuyển hóa Tri thức Mới

```
[1. Tiếp nhận ứng viên]
        │  (CẤM nguồn từ state.diary / PII / chép bản quyền trái phép)
        ▼
[2. Kiểm tra nguồn & độ sâu đọc]
        │  Gắn 1 trong 4 nhãn: [Đã đọc toàn văn] / [Chỉ đọc tóm tắt] / [Trích dẫn thứ cấp] / [Cảm hứng văn hóa]
        ▼
[3. Quét mâu thuẫn với Kho Lõi hiện tại]
        │  Chạy detectContradictions() → bắt buộc viết luật phân xử biên giới (VD: 0A thắng Nếu-Thì)
        ▼
[4. Xác định giá trị hai dòng A & B]
        │  Ghi rõ: Dẫn đạo người chơi giúp gì? Thế giới/NPC đổi cơ chế gì? Trường hợp nào KHÔNG nên mô phỏng?
        ▼
[5. Thử nghiệm trong Sandbox cô lập (lab/)]
        │  Bắt buộc chạy đối chứng Trước ↔ Sau + Phép thử Câm (không chạm mã chính / save thật)
        ▼
[6. Kiểm định độc lập & Phản biện]
        │  Codex kiểm bất biến kỹ thuật; chuyên gia/Vương thẩm định nguồn và tính phù hợp Văn Đạo
        ▼
[7. Bảo lưu / Cập nhật có phiên bản / Loại bỏ]
           Cập nhật semver + changelog + giữ đường rollback; tri thức sai hoặc bị bác bỏ → chuyển trạng thái deprecated
```

---

## 4. Bốn Đường Đỏ Bất Khả Xâm Phạm (`HD-INV-01..04`)
1. **`HD-INV-01` (Bất biến Thiên Đạo & Thiên Luật):** Quy trình hấp thụ tri thức tuyệt đối không có quyền ghi vào `thien_dao`, `thien_luat`, hay hệ giá trị cốt lõi.
2. **`HD-INV-02` (Tách biệt riêng tư — kế thừa `TD-INV-01`):** Cấm tuyệt đối dùng `state.diary`, ghi chú cá nhân hay thông tin định danh của người chơi để huấn luyện, suy diễn hoặc sinh tri thức thế giới.
3. **`HD-INV-03` (Khóa kiểm duyệt Cấp 5):** Mọi đầu ra của *Sinh tri* chỉ tồn tại ở trạng thái `candidate_pending_human_review`, không bao giờ tự ghi đè Kho Lõi.
4. **`HD-INV-04` (Lõi cục bộ không phụ thuộc AI ngoài):** Toàn bộ 4 cấp đầu (`Tàng → Hóa`) phải vận hành tất định, giải thích được 100% và kiểm thử được ngoại tuyến `$0` mà không bắt buộc gọi API AI bên thứ ba.
