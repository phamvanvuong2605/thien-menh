# SP-05 — KIẾN TRÚC PHÁT TRIỂN CÔNG TRÌNH VÀ THẾ GIỚI

> **Ánh xạ nghiên cứu:** [`HD-04`](HD-04-phat-trien-the-gioi.md) · **Mã nguồn đối chứng:** [`lab/hoa-dao/engine/slice-b-artisan.js`](../../lab/hoa-dao/engine/slice-b-artisan.js) & [`slice-c-village.js`](../../lab/hoa-dao/engine/slice-c-village.js).
> **Nguyên tắc bất biến:** Giữ nguyên tọa độ `ui/world/layout.js`, không phá kỳ ngộ sẵn có, không can thiệp đồng hồ Kiếp Thú (`INV-06`), ưu tiên làm sâu công trình hiện hữu trước khi xây mới.

---

## 1. Bốn Lớp Động Lực Biến Thôn Khởi Nguyên Thành Thế Giới Sống

1. **Lớp Tài Nguyên & Đánh Đổi Thật (`Resource & Trade-off Layer`):**
   - Thôn vận hành trên 3 nguồn lực gắn với 3 công trình thực: **Nước/Thủy lợi** (*An / suối & giếng*), **Lương thực/Hạt giống** (*Lâm / `market`*), **Công cụ/Than** (*Đào / `forge`*) + **Quỹ Dự Phòng Chung (`reservePool`)**.
   - Tổng nhân công toàn thôn hữu hạn (`12` đơn vị/chu kỳ): dồn sức cứu hạn **bắt buộc** làm giảm tạm sản lượng lò rèn (`forgeTradeoffCycles > 0`) — xóa bỏ ảo giác "nâng cấp thắng hết mọi mặt".
2. **Lớp Quy Ước & Thương Lượng Cộng Đồng (`Ostrom Governance Layer` — `KU-11`):**
   - Mỗi chu kỳ biến cố, 3 NPC có lợi ích khác nhau đối chiếu sổ kho chung minh bạch để chốt phân bổ nhân công theo đúng **nút cổ chai động (`KU-10`)** thay vì rút tài nguyên cục bộ.
3. **Lớp Ký Ức Lịch Sử Thế Giới (`Thôn Chí` & `Sổ Lò` — `KU-08`, `KU-13`):**
   - **Sổ Lò (`forge`):** Lưu thông số vật lý từng mẻ rèn, cho phép Lò Rèn tiến hóa quy trình và truyền nghề cho học việc.
   - **Thôn Chí (`elder`):** Lưu bài học có phiên bản sau mỗi biến cố mùa vụ lớn (VD: `LESSON-DROUGHT-PREMORTEM v1.0`), giúp cộng đồng phản ứng *sớm hơn và chính xác hơn* khi chu kỳ biến cố tương tự lặp lại ở năm sau — **kể cả khi `playerIntervention === false`**.
4. **Lớp Tách Bạch Hậu Cần Chiến Đấu (Định hướng mở rộng tương lai):**
   - Trung tâm làng (`elder`, `shrine`, `spirit-tree`, `board`, Tàng Kinh Các, Sổ Lò nghề thủ công) tập trung vào **tu dưỡng, tri thức, nghề nghiệp và đời sống cộng đồng**.
   - Chức năng mua bán chiến khí/trang bị chiến đấu (`market`, `forge`, `shrine` gear link) tách dần thành tab phụ hoặc khu ngoại vi gần cổng làng (`gate`) ở các giai đoạn sau để giữ không gian cốt đạo thanh thoát, không biến làng thành cửa hàng vật phẩm.

---

## 2. Lộ Trình Tiến Hóa Công Trình Theo Ba Giai Đoạn (Không Xây Đồng Loạt)

| Giai đoạn | Phạm vi công trình | Thay đổi cụ thể | Điều kiện mở khóa |
|---|---|---|---|
| **Nhịp 1 — Làm sâu hiện hữu** *(liền kề `#81`)* | `shrine` · `elder`/`board` · Tàng Kinh Các | Đèn Tĩnh Thất 3 nhịp sống + *Nhược Tức / Ôn Cố* có thực hành & phản hồi 3 tiêu chí (`#81` không phình phạm vi). | Qua cổng K-01/#65 & Codex Tầng 3. |
| **Nhịp 2 — Hóa tri 3 công trình cốt lõi** *(sau Pilot 4a)* | `hermit` (Tạ Vân) · `forge` (Đào) · `elder`/`market` (Thôn) | Đưa lần lượt cơ chế Lát cắt A (bàn luyện thích nghi), Lát cắt B (Sổ Lò 4 biến), Lát cắt C (chu kỳ mùa & Thôn Chí) vào thế giới chính sau khi phối hợp Max/Astra về mỹ thuật/tín hiệu trực quan. | Phê duyệt riêng của Vương + thẩm định Max/Astra & Codex. |
| **Nhịp 3 — Mở rộng không gian mới** *(dài hạn)* | Bia *Thôn Chí* · Sân Đối Chứng · Trạm Truyền Thừa | Chỉ dựng công trình mới khi nhu cầu từ người chơi và cốt truyện thế giới thực sự phát sinh; tách khu chiến khí về gần `gate`. | Qua kiểm chứng Khung 1–2 và quyết định thiết kế thế giới của Vương. |
