# NGHIÊN CỨU 3 TẦNG KHÔNG GIAN, TỶ LỆ CAMERA & CHIẾN LƯỢC 3 ẢNH THAM CHIẾU

> Tài liệu kỹ thuật bổ sung (không lặp nội dung Art Bible) — rút trực tiếp từ mã nguồn thực tế `ui/world/layout.js`, `ui/world/scene.js`, `ui/world/actors.js`, `ui/grove/paint.js` và thử nghiệm trên `gemini-nano-banana-3`.

---

## 1. Số đo Thực tế 3 Tầng Không Gian của Thiên Mệnh (Mục V)

| Tầng không gian | Nguồn mã nguồn / tham chiếu | Camera & Tỷ lệ hiển thị thực tế | Quy chuẩn thiết kế mỹ thuật bắt buộc |
| --- | --- | --- | --- |
| **Tầng 1 · Đại cảnh** (Bản đồ đại lục) | `sheet_03_world_map` (V2) · `ui/exploration-map.js` | Toàn cảnh `16:9` (bird's-eye ~40°), mật độ chi tiết vĩ mô, mây cuộn dẫn mắt. | Khóa **bảng màu vùng địa lý, không khí và sắc độ kỳ ảo**, TUYỆT ĐỐI không dùng bản đồ này làm căn cứ duy nhất để chấm độ hợp gameplay của nhân vật. |
| **Tầng 2 · Trung cảnh** (Thôn Khởi Nguyên & Lối dạo) | `ui/world/layout.js` (`SX=43, SY=23`), `scene.js` (`zoom=1.30`, min `0.95`), `actors.js` | Góc chiếu isometric `1.87:1` (~28°–30°). Ở `zoom=1.30`: **Kiếm Tu cao ~125 px** (`96` đơn vị), **NPC hiện hành cao ~96 px** (`74` đơn vị — *đề xuất nâng lên `86–92` đơn vị ≈ `112–120 px` để Thợ rèn/Người dân không quá nhỏ cạnh Kiếm Tu*), **Nhà dân rộng 283 px**, **Lò rèn 293 px**, **Đình 351 px**, **Linh Thụ 338 px**. | Độ dày viền mực phải đủ rõ khi thu về `115–128 px`; hạn chế chi tiết nhỏ dưới `3 px` trên áo; **không vẽ ánh sáng giờ trong ngày dính chết vào sprite** vì `actors.js:colorFrame()` tự phủ màu bình minh/hoàng hôn/đêm (`source-atop`). |
| **Tầng 3 · Cận cảnh** (Đối thoại, Hồ sơ, Chiến đấu) | `ui/grove/paint.js`, `ui/profile.js`, `ui/grove/animation.js` | Nhân vật hiển thị `160–420 px` (chiến đấu/chân dung/hồ sơ). Thấy rõ biểu cảm ánh mắt, nếp áo, vỏ kiếm, chất liệu da–vải–đá. | Sản xuất ảnh nguồn ở độ phân giải tối thiểu `864×1152` (nhân vật) và `1152×864` (công trình/thần thú), sau đó mới thu nhỏ xuống `364 px` runtime WebP (giữ sắc nét gấp 2–3 lần màn hình thường). |

---

## 2. Phát hiện trực tiếp từ Phép thử Phương pháp B Sơ bộ (`method_b_gameplay_prototype.png`)

Khi ghép bằng mã thuần (không vẽ lại) hai tài sản alpha mới (`VTC-CHR-KT-001A` `126 px`, `VTC-NPC-AN-001C` `118 px`) cùng công trình repo cũ (`home.webp`, `forge.webp`, `spirit-tree.webp`, `smith.webp`), Bạch Hổ V2 tách tạm và HUD V2 lên cùng một khung hình `1366×768`:
1. **Độ vênh phong cách lộ rõ ngay lập tức giữa tài sản repo cũ và hệ V2:** Công trình `assets/world/` cũ (bán tả thực tối, độ phân giải thấp ~350px, không có viền mực) và `smith.webp` trông **tối, nặng và mờ hơn rõ rệt** khi đứng cạnh Kiếm Tu Mức A, An Mức C và HUD V2 sắc nét. → **Khẳng định bắt buộc phải tái sản xuất Nhà dân, Lò rèn, Cây cổ thụ, Thợ rèn và Địa hình theo hệ V2 ở Sóng 1B.**
2. **Độ đọc ở kích thước `118–126 px` của 2 mẫu mới đạt rất cao:** Nhờ viền mực sạch và mảng màu rõ, cả Kiếm Tu A lẫn An C đều đọc rõ hình bóng, tay cầm kiếm/gậy tre/xô gỗ ngay lập tức mà không bị vỡ nét.
3. **Điểm yếu của ảnh nền V2 tách tạm (Bạch Hổ & HUD từ PDF nền đen):** Quanh viền chân Bạch Hổ vẫn còn vệt xám nhẹ từ nền đen nén JPEG của PDF — xác nhận chủ trương Mục II là hoàn toàn đúng: **tái tạo Bạch Hổ độ phân giải cao trên nền sáng `#E8ECE8` ở Slot 05 thay vì phụ thuộc lâu dài vào ảnh JPEG trích PDF.**

---

## 3. Chiến lược 3 Ảnh Tham Chiếu (`ImagePaths`) Tối ưu cho `gemini-nano-banana-3` (Mục IV)

Thực nghiệm Sóng 1A chứng minh: truyền **2–3 ảnh cắt rõ nét** (không truyền cả sprite sheet 12 ô quá nhỏ) cho độ giữ danh tính vượt trội (Kiếm Tu Mức A khớp gần 100% V2, An Người dân Mức C khớp 100% nét mực & tỷ lệ đầu). Quy chuẩn 3 slot cho Sóng 1B:

| Nhóm | Slot 1 (`ImagePaths[0]`) — Nhận dạng / Bố cục chính | Slot 2 (`ImagePaths[1]`) — Chuẩn phong cách V2 | Slot 3 (`ImagePaths[2]`) — Tư thế / Chất liệu / Phối cảnh gameplay |
| --- | --- | --- | --- |
| **Nhân vật (Kiếm Tu B/C)** | `v2_03_kiem_tu_a_alpha.png` (HD đã kiểm chứng) | `ref_kiem_tu_v2_idle.png` (neo đúng gốc V2 tránh trôi dần) | `ref_kiem_tu_v2_sheet.png` (chuẩn tư thế/vạt áo) |
| **NPC (Người dân A, Thợ rèn)** | `v2_01_nguoi_dan_c_alpha.png` (chuẩn cách điệu đời thường) | `v2_03_kiem_tu_a_alpha.png` (khóa tỷ lệ 6.5 đầu & nét mực) | `ref_world_village_zone_v2.png` (khóa bảng màu trang phục thôn) |
| **Kiến trúc & Cây (Nhà, Lò rèn, Cổ thụ)** | `ref_world_village_zone_v2.png` (chuẩn mái cong, gỗ, đá, trúc) | `ref_world_map_v2.png` (chuẩn độ sáng & độ bão hòa V2) | `method_b_gameplay_prototype.png` (khóa góc nhìn 2.5D gameplay thực tế) |
| **Thần thú (Bạch Hổ HD)** | `ref_bach_ho_v2.png` (khóa mắt xanh băng, giáp ngọc vân gió) | `v2_03_kiem_tu_a_alpha.png` (khóa độ dày nét mực & cel-shading cùng game) | `ref_world_village_zone_v2.png` (khóa ánh sáng môi trường ban ngày) |
| **Cảnh hợp nhất (Phương pháp A)** | `v2_03_kiem_tu_a_alpha.png` (Kiếm Tu) | `v2_01_nguoi_dan_c_alpha.png` (Người dân) | `v2_05_bach_ho_alpha.png` *(sau khi xong Slot 05)* hoặc `ref_bach_ho_v2.png` |

---

## 4. Cấu trúc Tài sản Môi trường Nhiều Lớp & Tối ưu Dung lượng cho Codex (Mục VII)

- **Phân lớp môi trường cho `ui/world/scene.js`:**
  1. `ground_base` (lát đường đá, cỏ rêu, lòng suối không cây/nhà).
  2. `water_animated` (mặt nước để `ui/world/water.js` vẽ gợn sóng động).
  3. `props_static` (đá tảng, bậc thềm, cầu đá, giếng — neo đáy theo Y-sort).
  4. `buildings_and_trees` (nhà dân, lò rèn, cây cổ thụ — tách sẵn `useful_bbox` để cơ chế làm mờ che khuất `occludes` trong `scene.js` hoạt động mượt).
  5. `foreground_fx` (lá rơi, sương mỏng, ánh đèn lồng ban đêm vẽ bằng Canvas để không khóa cứng giờ ngày/đêm vào ảnh tĩnh).
- **Tái sử dụng & Tối ưu dung lượng:** Kết quả chạy `tools/package_codex.py` sẽ xuất song song bản nguồn `originals/` (lưu kho), bản `processed/*_alpha.png` (master lossless), và bản runtime `364 px` WebP `q90` (giảm **>90% dung lượng** so với PNG nguồn mà vẫn giữ độ nét `2.8×` màn hình gameplay `126 px`!).
