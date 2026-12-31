# HỒ SƠ BÀN GIAO KỸ THUẬT CHO CODEX — VẠN TƯỢNG CÁC 01

**Phạm vi:** Chuẩn hóa giao tiếp tài sản mỹ thuật giữa **Vạn Tượng Các (`van-tuong-cac/`)** và **Mã nguồn trò chơi (`game/`, `ui/`, `assets/`)** mà **không sửa mã nguồn sản phẩm khi chưa có thỏa thuận tích hợp**.

---

## 1. Đối chiếu trực tiếp với Kiến trúc Mã nguồn Hiện hành (`main`)

| Mô-đun mã nguồn | Thông số thực tế đã xác minh | Yêu cầu tương thích cho tài sản Vạn Tượng Các |
| --- | --- | --- |
| `ui/world/layout.js` | Lưới isometric `SIZE = 22`, phép chiếu `SX = 43, SY = 23` (`project(x,y) = ((x-y)*43, (x+y)*23)`), góc nhìn 2.5D hơi từ trên xuống (~28°–30°). Công trình đặt theo điểm neo đáy (`width: 177..270` đơn vị Canvas). | Mọi công trình tách lớp (`06-architecture/`) và cảnh vật (`07-environment/`) dùng góc chiếu isometric tương đương `SX:SY ≈ 1.87:1`, nguồn sáng chính trên-trái, chân đế phẳng bám lưới, không vẽ kèm nền đất vuông. |
| `ui/world/actors.js` | Ô sprite làng chuẩn `size = { w: 280, h: 364 }`, chu kỳ đi/chạy 8 khung (`strideFrame`), hỗ trợ góc trước/sau 3/4, có bảng chỉnh `footOffsets` theo từng khung. Quy mô đứng lữ khách `96–98` đơn vị Canvas, NPC ~`74–90`. | Xuất ảnh nguồn nhân vật độc lập ở độ phân giải cao (~`864×1152` trở lên), sau đó mới đóng gói atlas `280×364` hoặc `320×400`/ô với **điểm neo chân cố định `anchor = (0.5, 0.955)`** để loại bỏ giật chân (`footOffsets` tiến về 0). |
| `ui/grove/animation.js` | `heroCombatCel` sử dụng bộ khung chuẩn bị (`draw`), chạm đòn (`contact`), thu thế (`follow`), phòng thủ/né/trúng đòn/gục (`-defense`), kỹ năng (`-spells`). `foeCombatCel` dùng `life`, `stride`, `attacks`, `fall`. | Mọi tư thế chiến đấu của Kiếm Tu & Bạch Hổ phải tách riêng **cơ thể + vũ khí** khỏi **VFX (vệt kiếm, pháp trận, tia lửa, bụi)** vì `ui/grove/vfx.js` & `spell-vfx.js` vẽ VFX theo tọa độ thực thời gian thực bằng Canvas. |
| `ui/world/artwork.js` | Hỗ trợ tải `.webp` kèm kiểm tra `image.decode()` (`imageStatus`) và `retryPictures`. | Kho Vạn Tượng Các giữ **bản gốc (`originals/`) + PNG alpha thật không mất dữ liệu (`processed/`)**; chỉ nén sang `.webp` chất lượng cao (lossless/q92) tại bước đóng gói `21-codex-handover/` sau khi chủ dự án đặt trạng thái `APPROVED`. |

---

## 2. Khác biệt kỹ thuật bắt buộc phải sửa so với `Tu_Tien_Thien_Menh_Config_v2.json`

1. **Loại bỏ hoàn toàn phương án `chroma_key: "#000000"`:**
   - Bộ V2 gốc dùng nền đen nén JPEG nên cắt chroma-key 8% sẽ ăn lẹm viền mực đen và để lại viền xám bẩn.
   - Quy trình mới của Vạn Tượng Các sinh sprite trên nền sáng phẳng đồng nhất `#E8ECE8` → xử lý qua `van-tuong-cac/tools/process_sprite.py --tol 26 --feather 14 --remove-holes` → xuất **PNG RGBA có kênh alpha thật 100%** (đã kiểm chứng thành công trên `v2_03_kiem_tu_a_alpha.png` và `v2_01_nguoi_dan_c_alpha.png`).
2. **Không dùng cắt lưới 1×5 chia từ `1344×756`:**
   - `1344 / 5 = 268,8` (không nguyên) và gây chồng lấn 225–667 px.
   - Mọi thực thể mới (nhân vật, NPC, Bạch Hổ, công trình) được tạo thành **tệp riêng độc lập** có `useful_bbox` và `anchor_normalized` tự động đo trong `19-manifests/catalog.json`.
3. **Thống nhất quy ước trục Y của Pivot:**
   - `Config_v2.json` ghi `Bottom-Center (x: 0.5, y: 0.0)` theo hệ trục Unity/Godot (Y hướng lên), trong khi **HTML5 Canvas 2D của Thiên Mệnh có Y hướng xuống** (`y = 0` ở mép trên, `y = 1.0` ở mép dưới).
   - Toàn bộ manifest của Vạn Tượng Các ghi rõ tọa độ chuẩn hóa theo **Canvas 2D Top-Left Origin**: ví dụ Kiếm Tu Mức A có `anchor: [0.5041, 0.9549]`, An Người dân Mức C có `anchor: [0.4826, 0.9670]`.

---

## 3. Tài sản mẫu Đợt 1 đã sẵn sàng kiểm thử kỹ thuật (Trạng thái `CANDIDATE` — chờ chủ dự án duyệt `APPROVED`)

| Asset ID | Tệp PNG Alpha thật | Kích thước | Useful BBox (px) | Anchor (Canvas 2D) | Ghi chú tích hợp |
| --- | --- | --- | --- | --- | --- |
| `VTC-CHR-KT-001A` | `02-characters/kiem-tu/processed/v2_03_kiem_tu_a_alpha.png` | `864×1152` | `[102, 97, 769, 1100]` | `[0.5041, 0.9549]` | Kế thừa sát Kiếm Tu V2, sạch nền 100%, không halo, không cắt tóc/kiếm. |
| `VTC-NPC-AN-001C` | `05-npc/processed/v2_01_nguoi_dan_c_alpha.png` | `864×1152` | `[181, 87, 653, 1114]` | `[0.4826, 0.9670]` | An người giữ nước Mức C, đã vá sạch lỗ kín bên trong quai xô gỗ bằng `--remove-holes`. |

**Khuyến nghị trước khi nối vào `assets/` của `main`:**
1. Chờ chủ dự án duyệt mẫu đối chứng đủ 8 mục (sau khi quota `gemini-nano-banana-3` hồi và chạy trọn bộ 22 ảnh còn lại).
2. Thực hiện phép thử hiển thị trực tiếp trong `combat-sandbox.html` / bản sao cảnh làng ở các kích thước `64px`, `96px`, `128px` (desktop `1920×1080`, `1366×768` và mobile) trước khi thay bất kỳ tệp nào trong `assets/`.
