# ĐẠI BẢNG KIỂM TOÁN BỘ TÀI SẢN V2 & ĐỐI CHIẾU KHO HIỆN HÀNH

**Công trình:** Vạn Tượng Các 01 · 萬象閣 (Dự án Thiên Mệnh)  
**Nguồn kiểm toán:**
1. `Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf` (13 trang A4, xuất bởi WeasyPrint 70.0) — bản sao lưu tại `01-reference/v2-official-pack/`
2. `Tu_Tien_Thien_Menh_Config_v2.json` (v2.0.0, 1.529 dòng)
3. 12 tệp ảnh trích xuất trực tiếp từ PDF (`01-reference/v2-official-pack/extracted-images/sheet-000.png` .. `sheet-011.png`)
4. Đối chiếu phụ lục với 211 tài sản đang chạy thực tế trên nhánh `main` (`assets/` + `design/concepts/`), chi tiết định lượng tại `repo_assets_audit.json` và `v2_13sheets_quantitative.json`.

**Trạng thái tài liệu:** Báo cáo kiểm toán độc lập (Ban 11 — Kỹ thuật sản xuất & Ban 12 — Kiểm định và phản biện độc lập).

---

## 1. Xác minh Công cụ Tạo ảnh & Nguồn gốc Môi trường (Minh bạch tuyệt đối)

| Hạng mục | Thực tế xác minh |
| --- | --- |
| Công cụ tạo ảnh khả dụng | Tool tích hợp `generate_image` (hỗ trợ `Prompt`, tối đa 3 ảnh tham chiếu qua `ImagePaths`, 7 tỷ lệ khung hình `1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `9:16`, `16:9`). |
| Tên mô hình backend | **ĐÃ XÁC MINH THỰC TẾ: `gemini-nano-banana-3`.** Khi chạy đợt sản xuất mẫu V2, runtime trả về thông báo hạn mức trực tiếp: `Quota exceeded for model gemini-nano-banana-3: retry after 4h46m36s` sau 14 ảnh tạo thành công trong cửa sổ ~5 giờ. |
| Định dạng đầu ra gốc | JPEG độ phân giải cao lưu vào thư mục artifact (`864×1152` với tỷ lệ `3:4`, `1376×768` với `16:9`, không có alpha gốc; đã kiểm chứng hậu kỳ bằng `process_sprite.py --remove-holes` trên nền sáng `#E8ECE8` tạo PNG alpha thật 100% không viền đen). |
| Nguồn bộ V2 được cung cấp | Đã nhận đủ PDF + JSON. **Chưa có 13 file PNG rời độ phân giải gốc (`image__W5RUS.png`, `image_7LVwFR.png`, ...)** — toàn bộ 12 ảnh trích từ PDF đều đã bị nén JPEG (tỷ lệ 4,1%–7,4%, 1344×756 RGB) khi đóng gói PDF. |

---

## 2. Những phát hiện nghiêm trọng nhất khi kiểm toán trực tiếp 13 bảng V2

1. **THIẾU HOÀN TOÀN BẢNG 04 (`sheet_04_primordial_beasts` — `image_7LVwFR.png`):**
   - Trong PDF trang 4 có tiêu đề *"04. Yêu Thú & Boss Thượng Cổ (Hỗn Độn, Cùng Kỳ, Thao Thiết, Đào Ngột, Cửu Đầu Xà)"*, nhưng ảnh không được nhúng (tiêu đề bị in lặp hai lần, không có image stream). Tổng cả PDF chỉ chứa **12 ảnh** thay vì 13.
2. **Nền đen `#000000` + nén JPEG làm hỏng phương án chroma-key 8% ghi trong `Config_v2.json`:**
   - 11/12 bảng dùng nền đen đặc (chiếm 52,15% – 74,27% diện tích).
   - Toàn bộ nhân vật, thần thú và UI của bộ V2 đều có **viền mực tối (dark ink outline)**, tóc đen, bốt đen, và hiệu ứng khói/linh khí mờ bán trong suốt trên nền đen.
   - Nếu cắt bằng `chroma_key: "#000000"` dung sai 8% (`RGB <= 20`) như `Config_v2.json` quy định, phần viền mực và vùng tối bị ăn lẹm tạo lỗ hổng răng cưa, còn hào quang/sương khói dính viền đen bẩn (black halo) khi đặt lên nền sáng Thôn Khởi Nguyên.
3. **Lưới 1×5 không chia hết và 100% bảng thực thể đều bị chồng lấn đường cắt:**
   - Chiều ngang `1344 px` chia 5 cột = `268,8 px` (không nguyên!).
   - Đo thực tế bằng script trên 6 bảng 1×5 có mặt trong PDF (`sheet_05`..`sheet_10`): **mọi bảng đều có 225–667 pixel màu đè thẳng lên ranh giới cắt lưới** (nặng nhất là `sheet_09_four_symbols_qilin`: 667 px do đuôi Bạch Hổ, cánh Chu Tước và sóng Huyền Vũ lấn ô; `sheet_05`: cánh Thiên Ma Hoàng tràn vào cột Thiên Ma Thánh Nữ; `sheet_06`: cánh Lôi Bộ Thiên Tôn tràn 2 bên).
4. **Độ phân giải từng ô animation quá thấp & có sai lệch danh tính/vật lý:**
   - `sheet_11`..`sheet_13` chia 2×6 từ `1344×756` → mỗi khung Kiếm Tu chỉ còn **`224 × 378 px`** (nén JPEG).
   - `sheet_11` (Ngự Kiếm Phi Hành, hàng 2): 5/6 khung vẽ Kiếm Tu **vừa đứng trên 1 thanh kiếm khổng lồ vừa cầm thêm 1 thanh kiếm nữa trên tay**, riêng khung 4 thanh kiếm trên tay đột nhiên biến mất!
   - `sheet_12` (Xuất chiêu & Triệu hồi): vạt đai giữa đổi màu từ lam sẫm sang xanh ngọc có hoa văn vàng giữa các khung; khung 4 hàng 2 đổi màu mắt phát sáng xanh mạnh so với các khung còn lại.
   - `sheet_13` (Idle 6 khung, hàng 1): 6 khung gần như đứng yên giống hệt nhau, chỉ hơi nhích bàn tay trái và **khung 3 tự nhiên đổi lưỡi kiếm từ xanh ngọc sang vàng**!
5. **Khác biệt quy chuẩn giữa `Config_v2.json` và thiết kế hiện hành của Thiên Mệnh (`main`):**
   - `Config_v2.json` thiên về cấu trúc tiên hiệp đại chúng cao cấp (Tiên Đế, Ma Hoàng, Đan Dược tăng +600 chỉ số, 6 vùng đại lục lớn), trong khi Thiên Mệnh `main` đang đi từ Phàm Nhân → Luyện Khí tại Thôn Khởi Nguyên & Thanh Trúc Lâm với hệ chỉ số gọn. **Chỉ dùng phần mỹ thuật/bản sắc của V2 làm nền thị giác; không tự ý ghi đè chỉ số hay hệ thống đã duyệt của Thiên Mệnh.**

---

## 3. Đại bảng phân loại từng bảng tài sản V2 (13 bảng)

> **Thang phân loại:**
> - **A.** Đủ điều kiện sử dụng trực tiếp.
> - **B.** Cần xử lý kỹ thuật (tách nền alpha thật, chỉnh cắt lưới/pivot, nâng phân giải từ PNG gốc).
> - **C.** Cần vẽ lại (lỗi giải phẫu/nhất quán/chồng lấn/động tác lặp/nền đen phá hiệu ứng).
> - **D.** Chỉ phù hợp làm tham chiếu mỹ thuật & bố cục.
> - **E.** Còn thiếu.

| # | Sheet ID (`Config_v2.json`) | Tệp trích PDF | Kích thước & Lưới thực tế | Nền đen (%) | Pixel đè ranh lưới | Đánh giá mỹ thuật & bản sắc | Phân loại | Hành động khuyến nghị |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `sheet_01_ui_hud` | `sheet-000.png` | `1344×756` (tự do / 9-slice) | 52,15% | 0 | **Rất đẹp và thống nhất.** Ngọc bích trầm `#2f6f66` + đồng vàng cổ `#c9a66b` + giấy ngà dịu. Nét mực sạch, 4 cặp nút Thường/Nhấn rõ ràng, hợp cực mạnh với Thiên Mệnh. | **B** | Cần bản PNG gốc không nén JPEG, tách nền alpha thật từng thành phần (chú ý ánh sáng mờ quanh đỉnh Bát Quái ở popup đột phá); đơn giản hóa bớt rồng/phượng cho màn hình sử dụng hằng ngày (Sổ hành trình). |
| 02 | `sheet_02_items_manuals` | `sheet-001.png` | `1344×756` (4×6, `224×189`/ô) | 64,88% | 0 | **Rất tốt ở độ đọc icon.** Phân cấp 4 hàng (Đan, Linh thạch, Pháp bảo, Bí kíp) rõ, màu trong, silhouette đẹp khi thu nhỏ. | **B** | Đường cắt lưới sạch (0 px đè), nhưng nhiều icon có **hào quang/khói vẽ trực tiếp lên nền đen** (ví dụ Hóa Anh Tiên Đan, Thanh Sương Phi Kiếm, Hỏa Long Yêu Đan) — phải tách lớp ánh sáng riêng (additive/VFX) và vật thể riêng trên nền trong suốt. |
| 03 | `sheet_03_world_map` | `sheet-002.png` | `1344×756` (16:9 full-bleed) | 0,01% | 0 | **Xuất sắc — chuẩn tham chiếu thế giới.** Bảng màu tươi trong, mây cuộn viền mực tinh tế, 6 vùng phân biệt ngay lập tức; vùng **Linh Dược Cốc** (ruộng bậc thang, rừng trúc, nhà mái ngói, cầu đá, hoa đào, hồ xanh) là cầu nối hoàn hảo cho Thôn Khởi Nguyên. | **A / D** | Dùng trực tiếp làm **chuẩn tham chiếu màu sắc – không khí – mức cách điệu (D)** và có thể dùng làm bản đồ đại lục (A) khi có bản gốc độ phân giải 2K/4K (bản PDF 1344×756 nén JPEG hơi mềm khi phóng to). |
| 04 | `sheet_04_primordial_beasts` | *(Không có)* | *(Thiếu)* | — | — | Không tồn tại hình ảnh trong PDF. | **E** | Cần chủ dự án gửi bổ sung `image_7LVwFR.png` hoặc sản xuất mới theo hệ mỹ thuật V2. |
| 05 | `sheet_05_extraterrestrial_demons` | `sheet-003.png` | `1344×756` (1×5, `268×756`/ô) | 69,25% | **439 px** | Dáng rõ, đường nét đẹp, nhưng phong cách Thiên Ma có xu hướng giáp gai phương Tây/fantasy đậm hơn chút so với chất phương Đông thanh thoát. Cánh Thiên Ma Hoàng đè sang cột 3. | **C / D** | Chỉ giữ làm tham chiếu thiết kế (D); khi sản xuất phải vẽ tách từng thực thể riêng trên nền trong suốt, không dồn 5 Boss vào 1 khung 16:9. |
| 06 | `sheet_06_celestial_deities` | `sheet-004.png` | `1344×756` (1×5, `268×756`/ô) | 65,27% | **410 px** | Thần thái và đường nét 2D rất đẹp (đặc biệt Cửu Thiên Huyền Nữ & Hạo Thiên Tiên Đế). Lỗi cắt: cánh Lôi Bộ Thiên Tôn và tia sét lấn mạnh ranh giới lưới; hiệu ứng sáng nền đen khó tách. | **D** | Dùng làm tham chiếu chuẩn cho tỷ lệ & phong cách mặt/áo nhân vật cấp cao; sản xuất thực tế tách riêng từng nhân vật không hào quang nền đen. |
| 07 | `sheet_07_primordial_sages` | `sheet-005.png` | `1344×756` (1×5, `268×756`/ô) | 67,60% | **225 px** | Rất ấn tượng về tạo hình văn hóa (Phục Hy, Thần Nông, Nữ Oa). Vẫn vướng chồng lấn biên (cung Hậu Nghệ, sét Bàn Cổ, khói đỉnh Thần Nông) và nền đen. | **D** | Tham chiếu xuất sắc cho nhóm nhân vật trung niên/lão nhân & y phục đạo bào phương Đông. |
| 08 | `sheet_08_ancestral_witches` | `sheet-006.png` | `1344×756` (1×5, `268×756`/ô) | 64,40% | **315 px** | Tạo hình giàu cá tính (Cộng Công, Chúc Dung, Hậu Thổ đẹp rõ nét). Hiệu ứng lửa/nước dính chặt nền đen và tràn biên. | **D** | Tham chiếu cho tạo hình nhân vật cơ bắp (gợi ý tỷ lệ cơ thể cách điệu cho Thợ rèn/Thể tu) và Hậu Thổ cho nữ nhân vật trầm tĩnh. |
| 09 | `sheet_09_four_symbols_qilin` | `sheet-007.png` | `1344×756` (1×5, `268×756`/ô) | 68,57% | **667 px** | **Bạch Hổ (cột 1) có bản sắc cực rõ:** lông trắng vằn mực đậm, mắt xanh băng sắc lạnh, giáp vai/chân ngọc bích viền đồng hình vân gió, phong khí xoáy chân. Tuy nhiên đang bị chồng lấn biên nặng nhất (667 px) và chỉ có 1 tư thế chính diện/3-4. | **D (tham chiếu chuẩn)** | Dùng Bạch Hổ cột 1 làm **ảnh tham chiếu nhận dạng gốc (`ref_bach_ho_v2.png`)** để dựng bộ hồ sơ giải phẫu hoàn chỉnh và các trạng thái độc lập không nền đen. |
| 10 | `sheet_10_primordial_variant_beasts` | `sheet-008.png` | `1344×756` (1×5, `268×756`/ô) | 65,91% | **525 px** | Bạch Trạch và Quỳ Ngưu rất có hồn; Tất Phương và Đằng Xà đẹp nhưng lửa/sét tràn ô nặng. | **D** | Lưu làm tư liệu tham chiếu nhóm thần thú/yêu thú mở rộng. |
| 11 | `sheet_11_anim_run_fly` | `sheet-009.png` | `1344×756` (2×6, `224×378`/ô) | 74,27% | **144 px** | **Chuẩn nhận dạng Kiếm Tu gốc rất sáng, thanh thoát, dễ nhớ!** Hàng 1 (chạy 6 khung) nhịp chân tương đối tốt nhưng còn nhỏ; Hàng 2 (ngự kiếm) lỗi logic 2 thanh kiếm & mất kiếm ở khung 4, vệt sáng chồng biên. | **C (cần vẽ lại từng tư thế độ phân giải cao từ mẫu gốc)** | Kế thừa đúng ngoại hình Kiếm Tu này làm chuẩn (`ref_kiem_tu_v2_idle.png`), nhưng phải vẽ lại từng tư thế độc lập độ phân giải cao, sửa lỗi 2 thanh kiếm khi ngự kiếm và tách riêng VFX kiếm khí. |
| 12 | `sheet_12_anim_attack_summon` | `sheet-010.png` | `1344×756` (2×6, `224×378`/ô) | 66,43% | **179 px** | Dáng vung kiếm & kết ấn giàu khí thế tiên hiệp. Khuyết điểm: màu vạt đai đổi từ lam đậm sang xanh ngọc giữa các khung; kiếm khí/bát quái vẽ dính lên người và nền đen; khung chỉ 224×378 px. | **C** | Vẽ lại các tư thế chìa khóa riêng biệt (không dính VFX), đồng bộ 100% đai áo/tay áo/lưỡi kiếm; VFX vệt chém & pháp trận tách thành lớp riêng cho Codex. |
| 13 | `sheet_13_anim_idle_hurt` | `sheet-011.png` | `1344×756` (2×6, `224×378`/ô) | 73,58% | **65 px** | Hàng 1 khung 0 là **chuẩn Kiếm Tu sạch và cân đối nhất toàn bộ V2**. Tuy nhiên 6 khung Idle gần như đứng yên giống nhau, khung 3 đổi màu kiếm sang vàng; Hàng 2 (trúng đòn & ngã) biểu cảm tốt nhưng tia lửa trúng đòn vẽ dính lên áo. | **C (Hàng 1 khung 0 = D chuẩn tham chiếu)** | Dùng khung 0 làm gốc nhận dạng Kiếm Tu; vẽ lại chu kỳ thở/nghỉ có chuyển động vai–vạt áo–tóc rõ ràng hơn, tách tia lửa trúng đòn thành VFX riêng. |

### Tổng hợp phân loại 13 bảng V2
- **A (Đủ điều kiện trực tiếp):** 0 bảng hoàn toàn (chỉ `sheet_03_world_map` đạt mức A-/D nếu có bản 2K+ gốc không nén JPEG).
- **B (Cần xử lý kỹ thuật):** 2 bảng (`sheet_01_ui_hud`, `sheet_02_items_manuals`).
- **C (Cần vẽ lại / tái sản xuất từng tư thế chuẩn alpha):** 4 bảng (`sheet_05`, `sheet_11`, `sheet_12`, `sheet_13`).
- **D (Tham chiếu mỹ thuật cốt lõi):** 6 bảng (`sheet_03`, `sheet_06`, `sheet_07`, `sheet_08`, `sheet_09`, `sheet_10`).
- **E (Còn thiếu):** 1 bảng (`sheet_04_primordial_beasts` — `image_7LVwFR.png`).

---

## 4. Phụ lục: Đối chiếu nhanh với 211 tài sản hiện hành trên nhánh `main`

Kết quả chạy `tools/audit_assets.py` trên toàn bộ `assets/` + `design/concepts/` (`repo_assets_audit.json`):
- Tổng số tệp: **211** (A: 143, B: 61, C: 6, D: 1, E: 0).
- **Chênh lệch phong cách giữa `main` hiện tại và Bộ V2 chủ dự án vừa chọn:**
  - `main` hiện tại dùng tranh bán-tả-thực đậm chất phương Tây/dầu (ít đường viền mực, sắc trầm tối, kiến trúc `assets/world/` chỉ 350–390 px, nhân vật `assets/sword/teal-combat.webp` bị thừa mẩu ảnh rác ở mép ô 3 hàng 3).
  - Bộ V2 có **đường nét mực 2D sạch sẽ, độ sáng trong trẻo, tỷ lệ 6.5–7 đầu dễ đọc ở kích thước nhỏ, sắc ngọc bích – trắng ngà – đồng cổ – mây kem giàu tính tiên hiệp và thẩm mỹ game 2D đồng bộ cao**.
  - **Kết luận chiến lược:** Vạn Tượng Các 01 lấy **Bộ V2 làm chuẩn DNA mỹ thuật chính thức** theo chỉ đạo điều chỉnh, tiến hành *Kế thừa — Tinh luyện — Phát triển — Đồng bộ*, giữ nguyên tài sản cũ trên `main` không ghi đè, và tách biệt toàn bộ quá trình nghiên cứu/sản xuất trong `van-tuong-cac/` trên nhánh độc lập.
