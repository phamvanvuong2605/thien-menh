# TD-12 · Kiểm Kê & Kiến Thiết Tàng Kinh Các Phiên Bản 1 Thực Dùng

> **Trạng thái:** Tầng 1 (Nghiên cứu) + Lõi dữ liệu thực thi chạy tại `lab/truyen-dao/engine/knowledge-graph.js` (Tầng 2 cô lập, qua kiểm định lược đồ `TD-INV-05`).
> **Nguyên tắc kiểm định:** Đánh giá bằng **chất lượng, độ bao phủ có ích và mức sẵn sàng thực hành**, KHÔNG chạy theo số lượng nút hay số trang. Không sao chép sách/tài liệu có bản quyền; toàn bộ 18 nút được tự tổng hợp nguyên bản kèm dẫn nguồn truy xuất hợp pháp.

---

## 1. Kiểm kê hiện trạng & Lý do chốt lát cắt v1 gồm 18 nút lõi

1. **Sản phẩm hiện có trên `main` (`game/cong-phap-content.js`):** Có 12 công pháp hành vi/học tập chất lượng văn phong tốt, nhưng 4 cuộn hành vi khóa sau xác suất `25%`, 3 cuộn học tập khóa sau `50%` (`FIND_GAP = 3`), 3 cuộn quan trọng (`tu-van`, `giang-dao`, `hoi-dau`) có `tool: none`, và hoàn toàn thiếu các trường bắt buộc: *phản chứng/giới hạn an toàn, đồ thị tiên quyết, thang nâng độ khó, bài thử chuyển giao, và cơ chế đổi phương pháp khi tắc*.
2. **Đợt 1 (`71c22d0`):** Mới dừng ở bản đồ kiến trúc 4 lớp và 10 nút minh họa còn mỏng (thiếu thang nâng độ khó 3 mức, thiếu bài thử chuyển giao, thiếu phạm vi bằng chứng & điểm chưa chắc chắn).
3. **Lát cắt Tàng Kinh Các v1 Đợt 2 (18 nút thực dùng trọn vẹn):** Thay vì dàn trải 100 đề mục dang dở, Đợt 2 hoàn thiện sâu **18 nút đòn bẩy cao** phủ trọn **9/10 năng lực nền tảng trọng yếu** (Học & ghi nhớ · Logic & phản biện · Giải quyết vấn đề · Ý chí/kỷ luật & thực thi · Hoạch định & thời gian · Ra quyết định · Giao tiếp & ranh giới · Thích nghi & phục hồi · Sử dụng công cụ/AI có thẩm định) và chạm bước đầu vào **Sáng tạo / tái khung nguyên lý gốc** (`tkc.k04.first-principles-root-cause`; các nút chuyên sâu về sáng tạo và triết học `K07` thuộc Lát cắt v1.1), nối thông 1–1 với **18 phương diện Luyện Tâm** cùng **12 công pháp sản phẩm**.

---

## 2. Cấu trúc lược đồ bắt buộc 6 chiều (`KB_SCHEMA_VERSION = '2.0'`)

Mọi nút trong `lab/truyen-dao/engine/knowledge-graph.js` phải vượt qua trình kiểm tự động `validateKnowledgeGraph()` (không có ngoại lệ):

1. **Vấn đề, đối tượng & điều kiện dùng:** `target_problem`, `who_should_use`, `trigger_signs`, `prerequisites` (kiểm định không có chu trình DAG), `target_realms`, `situations`.
2. **Nguyên lý, nguồn & trung thực khoa học:** `kim_thu`, `sources` (tác giả, năm, công trình truy xuất được), `evidence_scope`, `uncertainties`, `boundary_and_counterevidence`.
3. **Giao thức thực hành thích ứng:** `practice_protocol.steps`, `difficulty_ladder` (3 mức Mức 1–2–3), `feedback_signals`, `adjustment_when_stuck`, `stop_loss_rule`, `fallback_when_failed`.
4. **Bài thử áp dụng & chuyển giao:** `application_trial.tangible_output`, `success_criteria`, `transfer_exercise`.
5. **An toàn & quản trị phiên bản:** `safe_for_0a`, `schemaVersion`, `version`, `reviewed_at` (`YYYY-MM-DD`), `review_ttl_days`, `status`.
6. **Ba giọng đọc chuẩn Thiên Mệnh:** **Cổ thư** (*Văn Đạo* bình dị mà sâu), **Kim thư** (chính xác khoa học, không thổi phồng), **Cách luyện** (thao tác làm được ngay).

---

## 3. Danh mục 18 Nút Tàng Kinh Các v1 & Đối chiếu 18 Phương diện Luyện Tâm

| # | Mã nút (`id`) | Cổ danh · Tên thực dụng | Phương diện Luyện Tâm (1–18) | Công pháp `main` nối kế thừa | An toàn `0A` | Chu kỳ rà soát |
| :-: | :--- | :--- | :---: | :---: | :-: | :-: |
| 1 | `tkc.k01.recovery-floor` | **Tức Mạch Dưỡng Nguyên** · Ngưỡng sàn ngủ & phục hồi 0A | 1, 5, 18 | `hoi-dau` | Có | 730 ngày |
| 2 | `tkc.k01.energy-rhythm` | **Nhật Thời Điệu Tức** · Ghép việc khó vào khung tỉnh táo/ca trực | 1, 2, 4 | `huong-tru` | Có | 730 ngày |
| 3 | `tkc.k03.compassionate-release` | **Xả Trọng Khinh Hành** · Cắt tải có nguyên tắc & tự trắc ẩn | 3, 5, 8 | `hoi-dau` | Có | 730 ngày |
| 4 | `tkc.k03.implementation-intentions` | **Nhược Tức Kính Mộng** · If–Then, WOOP & Khởi thế 2 phút | 3, 4, 9 | `nhuoc-tuc`, `kinh-mong`, `vi-bo` | Không | 730 ngày |
| 5 | `tkc.k03.environment-friction` | **Tịnh Thất Trừ Nhiễu** · Ma sát môi trường thay cho gồng ý chí | 2, 3, 16 | `lien-hoan` | Không | 730 ngày |
| 6 | `tkc.k02.retrieval-active` | **Tự Vấn Kiếm** · Truy hồi chủ động & Phá ảo giác đọc thụ động | 6, 7, 11 | `tu-van` | Không | 730 ngày |
| 7 | `tkc.k02.spaced-interleaving` | **Ôn Cố Xen Canh** · Giãn cách & Luyện xen kẽ biến thể | 6, 7, 13 | `on-co` | Không | 730 ngày |
| 8 | `tkc.k02.deliberate-practice` | **Chùy Luyện Phá Mạch** · Luyện ở rìa vùng khó & Phá bình cảnh | 6, 11, 13, 18 | *(Mới)* | Không | 730 ngày |
| 9 | `tkc.k02.teach-back-feynman` | **Giảng Đạo Phản Chiếu** · Tự giải thích & Giảng lại lộ lỗ hổng | 6, 7, 17 | `giang-dao` | Không | 730 ngày |
| 10 | `tkc.k04.first-principles-root-cause` | **Truy Căn Thức** · Phân rã nguyên lý gốc & 3 giả thuyết cạnh tranh | 6, 12, 13 | *(Mới)* | Không | 730 ngày |
| 11 | `tkc.k04.steelman-falsification` | **Biện Đạo Phản Chứng** · Chống thiên lệch xác nhận & Steelman | 6, 8, 14 | *(Mới)* | Không | 730 ngày |
| 12 | `tkc.k05.micro-exclusion` | **Thử Đá Dò Đường** · Phép thử loại trừ 7 ngày cho người mông lung | 4, 9, 13 | `vi-bo`, `tien-tich` | Không | 730 ngày |
| 13 | `tkc.k05.vertical-slice` | **Một Lát Cắt Sống** · Chuyển từ học dồn sang 1 lát cắt chạy thật | 4, 11, 17 | *(Mới)* | Không | 730 ngày |
| 14 | `tkc.k05.error-mining` | **Khám Mạch Tìm Tì** · Giải phẫu lỗi 4 gốc & chặn lặp | 5, 6, 11, 13 | *(Mới)* | Không | 730 ngày |
| 15 | `tkc.k06.inversion-premortem` | **Nghịch Tượng Tiền Nghiệm** · Pre-mortem & Dừng lỗ chống nhảy cách | 6, 13, 14 | `kinh-mong` | Không | 730 ngày |
| 16 | `tkc.k08.bottleneck-leverage` | **Tháo Nút Cổ Chai** · Theory of Constraints & Đòn bẩy quy trình | 4, 11, 14, 17 | *(Mới)* | Không | 730 ngày |
| 17 | `tkc.k09.clear-request-boundary` | **Minh Ngôn Lập Giới** · Đàm phán ranh giới & Hỏi phản hồi sắc | 8, 9, 17 | *(Mới)* | Không | 730 ngày |
| 18 | `tkc.k10.audited-ai-leverage` | **Mượn Khí Giữ Cốt** · Dùng AI theo Thử Trước & kiểm lỗi biên | 6, 15, 16, 18 | *(Mới)* | Không | **180 ngày** |

> **Ghi chú đối chiếu 18 phương diện Luyện Tâm:**
> - **Phương diện 10 (Khí chất, khí thế & thần vận):** Cố ý KHÔNG tạo nút "luyện khí chất" vì `Luyện Tâm` quy định đây là `[Biểu hiện hậu trưởng thành — KHÔNG thi]`.
> - **Phương diện 12 (Sáng tạo):** Hiện mới chạm gián tiếp qua `tkc.k04.first-principles-root-cause`; các nút chuyên sâu về sáng tạo/kết hợp liên ngành (`K11`) nằm ở Lát cắt v1.2 kế tiếp.
> - **3 công pháp cũ trên `main` (`song-hanh`, `tan-nguyet`, `tien-tich`):** Giữ nguyên làm công pháp phụ trợ nhẹ ở tầng Phàm Nhân–Luyện Thể (không cần xóa, chỉ gắn kết mềm với nút lõi tương ứng).

---

## 4. Chi phí toàn vòng đời (TCO thực tế) — KHÔNG đánh đồng API \$0 với Tổng chi phí \$0

Tiếp thu chỉ đạo Mục I.3 của Vương, Đợt 2 tách rạch ròi 4 khoản chi phí thật của Tàng Kinh Các để không tự huyễn hoặc:

| Hạng mục chi phí | Chế độ A (Lõi ngoại tuyến tĩnh) | Chế độ B (Mở rộng BYOK / Local LLM / Cộng đồng) | Ghi chú trung thực về nguồn lực |
| :--- | :--- | :--- | :--- |
| **1. Chi phí hạ tầng & API** | **\$0/tháng** (tệp tĩnh chạy cục bộ hoặc static hosting miễn phí) | Người dùng tự trả API key hoặc chạy máy cá nhân (đòi hỏi RAM/GPU & kỹ năng cấu hình) | Không mặc định BYOK/Local LLM phù hợp người dùng phổ thông ngoài ngành IT! |
| **2. Công sức biên soạn ban đầu** | **Cao (chi phí ẩn lớn nhất):** ~3–6 giờ biên soạn + kiểm nguồn/nút → 18 nút v1 tốn ~60–100 giờ lao động nghiêm túc; mở lên 40 nút tốn ~150–250 giờ `[Ước lượng lập kế hoạch]` | Cần thêm công sức viết prompt khung & bài test chống ảo giác | Nếu làm vội bằng AI sinh hàng loạt không kiểm nguồn, kho sẽ phồng to nhưng mất tin cậy. |
| **3. Chi phí bảo trì & kiểm lỗi định kỳ** | Nút nền `T1/T2` (17/18 nút) bền 2–5 năm (`review_ttl_days = 730`); nút `T6` về AI (`k10`) phải rà soát mỗi **180 ngày**; link nguồn ngoài cần kiểm tra liên kết hỏng mỗi 6 tháng | Đòi hỏi theo dõi thay đổi API/mô hình liên tục | Mỗi nút phải có `reviewed_at` + script cảnh báo quá hạn rà soát. |
| **4. Nguồn lực thẩm định chuyên gia** | Chưa có hội đồng chuyên gia trả phí → chỉ dựa vào tài liệu học thuật công khai & phản biện chéo trong dự án | Nếu mở rộng sang chuyên môn sâu (y tế, pháp lý, tài chính, kỹ thuật cao), bắt buộc kết nối cộng đồng/chuyên gia ngoài đời | Thiên Mệnh tuyên bố rõ biên giới năng lực thay vì giả làm chuyên gia mọi ngành. |

---

## 5. Lộ trình mở rộng theo lát cắt hoàn thiện (Quy mô khả thi)

- **Lát cắt v1.0 (Đã hoàn tất trong mã & kiểm định lược đồ ở Đợt 2):** **18 nút lõi** + 3 con đường chuyên môn (`TD-13`) + 5 công cụ tương tác (`TD-14`) — đủ trọn vẹn để dùng thật từ Ngày 1 cho Phàm Nhân → Luyện Thể → chuẩn bị Luyện Khí Sơ kỳ.
- **Lát cắt v1.1 (Mục tiêu trước khi mở pilot Luyện Khí — `+12 nút`, tổng `30 nút` `[Tham số thiết kế]`):** Bổ sung sâu các nút còn thiếu cho Luyện Khí Trung–Hậu kỳ (đọc hiểu khoa học cơ bản, xác suất tỷ lệ nền, nhật ký quyết định chống *Resulting*, sáng tạo tái kết hợp, quản trị xung đột nhóm, và bảo dưỡng năng lực dài hạn).
- **Lát cắt v1.2 (Mục tiêu trước Trúc Cơ — `+10–15 nút` + Chỉ mục nguồn mở `T3` theo ngành):** Tư duy hệ thống đa biến, ủy thác & chuẩn hóa SOP, hiệu chuẩn dự báo, quản trị rủi ro dòng tiền/nguồn lực và cầu nối tìm cố vấn thật.
