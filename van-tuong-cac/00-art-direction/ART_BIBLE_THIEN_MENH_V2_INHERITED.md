# ART BIBLE THIÊN MỆNH — HỆ MỸ THUẬT KẾ THỪA BỘ V2

**Phiên bản:** 2.0 (Điều chỉnh sau chỉ đạo kế thừa bộ tài sản nền tảng V2)  
**Tôn chỉ xuyên suốt:** **KẾ THỪA — TINH LUYỆN — PHÁT TRIỂN — ĐỒNG BỘ**  
**Trạng thái:** Đề xuất tiêu chuẩn mỹ thuật nghiên cứu (chờ chủ dự án phê duyệt thành `APPROVED`).  
**Nguồn tham chiếu chính thức:** Bộ tài sản V2 (`01-reference/v2-official-pack/extracted-images/` và `cropped-refs/`).  
**Bản đối chứng cũ được lưu bảo tồn (không nhân rộng):** `00-art-direction/pre-v2-comparative-archive/` (12 ảnh thử nghiệm bán-tả-thực / thủy mặc / điện ảnh tạo trước khi nhận bộ V2).

---

## 1. Giải mã DNA Mỹ thuật của Bộ Tài sản Gốc V2 (Góc nhìn Ban 01, 02, 03, 04)

Quan sát trực tiếp 12 bảng ảnh gốc V2 (đặc biệt `sheet_13`/`sheet_11` Kiếm Tu, `sheet_03` Bản Đồ Đại Lục, `sheet_09` Bạch Hổ và `sheet_01` UI/HUD), bản sắc thị giác tạo nên sức hút của bộ tài sản này gồm **9 yếu tố bất biến**:

1. **Phong cách hội họa (2D Stylized Ink-Line & Soft-Cel Xianxia RPG):**
   - Dùng **nét viền mực tối mảnh, sạch, sắc nét** (`dark charcoal/ink-brown/deep-slate lineart`, không dùng đen đặc chết cứng ở vùng sáng) để định hình rõ toàn bộ silhouette nhân vật, kiến trúc, đá, cây và mây.
   - Đổ bóng theo lối **mảng màu sạch có chuyển sắc mềm (clean cel-shaded planes + subtle painterly gradient)** — nhìn vào biết ngay là **tranh game 2D được vẽ có chủ đích**, KHÔNG phải ảnh chụp người thật, KHÔNG phải tranh sơn dầu tả thực nặng nề.
2. **Mức độ cách điệu & Khuôn mặt nhân vật:**
   - Gương mặt **thanh tú, sáng sủa, ít đường nhăn rối**, mắt rõ tròng và mí nét mảnh, sống mũi tinh gọn, miệng sắc nét vừa phải.
   - Với **người dân, lão nhân, thợ rèn**: vẫn giữ **cùng ngôn ngữ nét mực và độ cách điệu 2D** — tuổi tác và dấu vết lao động thể hiện bằng **vài đường nét chọn lọc** (khóe mắt, xương gò má, dáng vai, bàn tay to thô, quần áo vá gọn), TUYỆT ĐỐI không chuyển sang tả thực kiểu ảnh chụp.
3. **Tỷ lệ cơ thể (6.5 – 7 đầu):**
   - Đầu hơi lớn hơn tỷ lệ tả thực khoảng 8–10% để đọc rõ biểu cảm và nhận diện nhân vật khi thu nhỏ xuống 64–120 px trong game 2D.
   - Vai, eo, tay áo rộng và vạt áo dài tạo **khối silhouette bay bổng, cân đối, giàu nhịp động**.
4. **Cách thể hiện mái tóc:**
   - Tóc chia thành **các lọn lớn gọn gàng (clean sculpted hair locks)** có viền mực và 1–2 dải phản sáng dịu (màu xám-lam nhẹ), không vẽ tơi từng sợi nhỏ gây nhiễu khi thu nhỏ.
5. **Cách thể hiện trang phục & chất liệu:**
   - Trang phục có cấu trúc tầng lớp rõ (áo trong cổ chéo, áo ngoài, đai lưng khóa kim loại/ngọc, hộ uyển, bốt cổ cao) với **nếp gấp hình học mềm sắc nét**.
   - Hoa văn (mây cuộn, viền ngọc, họa tiết hồi văn) đặt có tiết chế ở cổ áo, đai, gấu áo — sắc nét nhưng không dày đặc gây rối mắt.
6. **Bảng màu, Độ bão hòa & Độ tương phản:**
   - **Tươi trong, sáng sạch, độ bão hòa trung bình-khá, tương phản vừa dịu** (chơi nhiều giờ không mỏi mắt).

| Vai trò màu | Mã màu chuẩn (rút từ V2 + đối chiếu `ART_DIRECTION.md`) | Ứng dụng |
| --- | --- | --- |
| Trắng ngà lụa (Ivory Silk) | `#EEF2EE` – `#E2E7DF` | Áo chính Kiếm Tu, mây cuộn, giấy cuộn thư UI |
| Ngọc bích thanh (Celadon Jade) | `#5FA89A` – `#3B7A71` | Viền áo, đai, mái ngói linh địa, khung UI, linh khí |
| Lam trầm cổ (Deep Slate Teal) | `#1B3438` – `#101C22` | Nền HUD tối, bốt, bóng đổ lạnh, mái ngói rêu |
| Vàng đồng cổ (Antique Bronze Gold) | `#D2B06E` – `#A98344` | Chuôi kiếm, viền khung UI, giáp vai Bạch Hổ, đèn lồng |
| Xanh lục ruộng trúc (Valley Moss & Bamboo) | `#74A356` – `#49733F` | Cỏ, ruộng bậc thang, rừng trúc (từ `sheet_03`) |
| Lam thủy ngọc (Stream Jade Water) | `#63AEB0` – `#8ECAC4` | Dòng suối, hồ nước, mặt nước phản chiếu mây |
| Nâu gỗ & vải thô (Hemp & Timber) | `#8B6F52` – `#5B4533` | Áo người dân, gỗ nhà dân, lò rèn, đất đường làng |
| Xám đá rêu (Weathered Granite) | `#7B8480` – `#9FA59C` | Đá lát đường, cầu đá, nền móng, phiến đá khắc dấu |

7. **Ánh sáng & Bóng đổ:**
   - Ánh sáng ban ngày **dịu, trong trẻo, nguồn sáng chính từ trên-trái (top-left ~45°)**, bóng đổ mềm hơi ngả lam-rêu (không dùng đen tuyền làm màu bóng!).
   - Ánh ấm tập trung cục bộ ở **lò rèn, đèn lồng giấy, cửa sổ gỗ ban đêm** để tạo cảm giác có người sinh sống.
8. **Tính kỳ ảo & Linh khí (Điều chỉnh theo Mục IV — Bản sắc Thiên Mệnh):**
   - **Đặc trưng V2 cần giữ:** Bầu không khí tiên hiệp sáng trong, mây cuộn cách điệu mềm, kiến trúc mái cong thanh thoát, tỷ lệ thiên nhiên hùng vĩ nhưng thân thiện (ruộng bậc thang uốn quanh thung lũng, dòng nước ngọc trong vắt, cây cổ thụ vươn tán hoa).
   - **Khuyết điểm V2 cần tiết chế:** Không lạm dụng hào quang neon, vòng sáng chói, pha lê phát sáng hay pháp trận đặt bừa bãi ở đời sống thường nhật.
   - **Cách đưa "Linh khí & Thế giới tu luyện" vào chính thiết kế đời sống Thôn Khởi Nguyên:**
     - **Địa hình & Nước:** Dòng suối từ Tây Lĩnh trong xanh màu ngọc nhờ chảy qua thạch mạch; những phiến đá cạnh cầu có **vạch khắc chia lượt nước** (`WORLD_LORE.md`), nước quanh rễ cây cổ thụ bốc hơi sương mảnh tự nhiên lúc sớm mai.
     - **Thực vật:** Tre trúc thân thanh vươn cao thẳng bất thường, cỏ ven suối đọng sương lâu tan, **Linh Thụ Bạch Hoa** (cây cổ thụ tán trắng ngà, rễ ôm đá rêu, vài dải vải đỏ/bùa gỗ mộc buộc bởi dân làng — không phát đèn LED).
     - **Kiến trúc & Công trình:** Nhà dân vẫn là gỗ mộc, tường đất/vôi ngà, ngói âm dương phủ rêu; nhưng **mái cong nhẹ thanh thoát theo thẩm mỹ `sheet_03`**, hiên nhà treo chuông gió đồng nhỏ hoặc đèn giấy ấm, nền móng kê đá tảng khớp mộng chắc chắn. Lò rèn Đào có bệ đá dẫn nước suối làm nguội thép (tương ứng bánh nước/máng gỗ), than hồng ấm tự nhiên, giá treo nông cụ lẫn phôi kiếm sắt thanh khê.
     - **Dấu vết tu sĩ giữa đời thường:** Một chiếc cột buộc ngựa/để vỏ kiếm bên hiên, một phiến đá phẳng kê ấm trà dưới gốc cổ thụ, lối đá mòn theo bước chân nhiều thế hệ.
9. **Khả năng đọc ở kích thước nhỏ (Game 2D Readability):**
   - Mỗi nhân vật, công trình và sinh linh phải nhận ra ngay qua **hình bóng (silhouette) + 2–3 mảng màu chủ đạo** khi thu nhỏ còn 64–96 px:
     - **Kiếm Tu:** Búi tóc mão ngọc + áo trắng viền ngọc bích + trường kiếm thanh ngọc.
     - **Người dân / An giữ nước:** Nón lá/khăn buộc + áo vải chàm-nâu mộc + ống tre/xô nước hoặc sọt thảo dược.
     - **Thợ rèn Đào:** Dáng vai rộng chắc + tạp dề da nâu sậm + tay cầm búa rèn + ánh ấm từ lò.
     - **Bạch Hổ:** Khối vai gồ hổ thật + lông trắng vằn mực sắc + mắt xanh băng + mảnh giáp ngọc-đồng cổ ở vai.

---

## 2. Phân biệt rõ: Đặc trưng kế thừa vs Khuyết điểm kỹ thuật cần cải thiện

| Khía cạnh | Kế thừa & Giữ nguyên từ V2 | Khuyết điểm V2 phải sửa tại Vạn Tượng Các |
| --- | --- | --- |
| Đường nét & Cách điệu | Nét mực sạch, mặt thanh tú 2D, tóc chia lọn lớn, cel-shading mềm | Loại bỏ hiện tượng mất nét/mờ do nén JPEG 1344×756 |
| Nền & Tách lớp | Không | **Xóa bỏ hoàn toàn nền đen `#000000`.** Sản xuất sprite trên nền sáng đồng nhất sạch (`#F4F6F3` hoặc trung tính không trùng màu áo) rồi tách bằng `process_sprite.py` thành **PNG alpha thật**, tách riêng nhân vật khỏi VFX |
| Bố cục & Cắt lưới | Tỷ lệ 6.5–7 đầu, góc nhìn 3/4 hơi từ trên xuống | Không nhồi 5–12 thực thể sát nhau làm chồng lấn biên; vẽ tư thế độc lập độ phân giải cao (~1024px/nhân vật) trước khi đóng atlas cho Codex |
| Nhất quán danh tính | Kiếm Tu `sheet_13` khung 0 & Bạch Hổ `sheet_09` cột 1 | Cố định tuyệt đối màu đai áo, hình dạng chuôi kiếm, màu lưỡi kiếm, vị trí giáp ngọc Bạch Hổ qua mọi góc và trạng thái |
| Tính tiên hiệp | Bảng màu sáng trong, mây cuộn, kiến trúc thanh thoát của `sheet_03` | Tiết chế hào quang/phát sáng ở đời thường; đưa linh khí vào địa hình, cây cổ thụ, nguồn nước, nếp sống |

---

## 3. Ba mức phát triển trong CÙNG MỘT HỆ MỸ THUẬT (Mục VI)

Mọi mẫu đối chứng quan trọng được nghiên cứu ở 3 mức **đều thuộc chung DNA V2** (tuyệt đối không nhảy sang trường phái tả thực hay thủy mặc rời rạc):

- **Mức A — Kế thừa sát nhất phong cách gốc V2:** Giữ nguyên độ dày viền mực, độ sắc nét mảng màu cel-shaded, độ bão hòa và tỷ lệ 6.5–7 đầu gần như 1:1 với `sheet_13` (Kiếm Tu), `sheet_09` (Bạch Hổ) và `sheet_03` (Bản Đồ Đại Lục). Đảm bảo ghép cạnh tài sản V2 gốc không có bất kỳ độ vênh nào.
- **Mức B — Kế thừa và nâng cao độ tinh tế:** Giữ nguyên 100% DNA nét mực, tỷ lệ và bảng màu V2, nhưng **nâng độ sắc sảo của nét biến thanh-đậm (line weight variation)**, chuyển sắc mềm mịn hơn trên vải/gỗ/đá/lông, ánh sáng môi trường (bounce light) hòa quyện hơn, giải phẫu tay/chân/vai chuẩn xác hơn và chi tiết bề mặt tinh gọn hơn.
- **Mức C — Kế thừa và phát triển thêm bản sắc riêng của Thiên Mệnh:** Trên nền Mức B, thổi thêm **tinh thần Văn Đạo & chiêm nghiệm của Thiên Mệnh** — sự tĩnh tại, khoảng thở không gian, dấu vết thời gian và đời sống thực (vết mòn đá, vạch chia nước, vải sờn nhẹ có khí chất, rễ cổ thụ ôm đá rêu, ánh đèn ấm giữa sương thanh bình), làm nên một thế giới tiên hiệp **không giống game đại trà** mà vẫn **đồng bộ hoàn toàn** với bộ V2.

---

## 4. Quy chuẩn đính kèm Ảnh Tham Chiếu (`ImagePaths`) khi sản xuất (Mục V)

Mọi lần gọi `generate_image` **bắt buộc** đính kèm ảnh tham chiếu gốc phù hợp từ `01-reference/v2-official-pack/cropped-refs/` (kết hợp ảnh mẫu vừa duyệt ở bước trước nếu mở rộng cùng nhân vật, tối đa 3 ảnh/lần gọi):

| Nhóm tài sản sản xuất | Ảnh tham chiếu bắt buộc (`ImagePaths`) |
| --- | --- |
| Kiếm Tu (Hồ sơ, Cảnh giới, Chuyển động) | `ref_kiem_tu_v2_idle.png` + `ref_kiem_tu_v2_sheet.png` |
| Cư dân / NPC (Người dân, Thợ rèn, Lão nhân, Tạ Vân) | `ref_kiem_tu_v2_idle.png` (khóa phong cách vẽ mặt/nét/tỷ lệ) + `ref_world_village_zone_v2.png` (khóa bảng màu đời sống) |
| Kiến trúc & Cây cối (Nhà dân, Lò rèn, Cây cổ thụ) | `ref_world_village_zone_v2.png` + `ref_world_map_v2.png` |
| Góc Thôn Khởi Nguyên & Cảnh tổng thể | `ref_world_village_zone_v2.png` + `ref_world_map_v2.png` + `ref_kiem_tu_v2_idle.png` (để đồng bộ ánh sáng/nét với nhân vật) |
| Bạch Hổ & Thần thú | `ref_bach_ho_v2.png` + `ref_world_map_v2.png` |
| Cảnh hợp nhất kiểm định (Kiếm Tu + Người dân + Bạch Hổ) | `ref_kiem_tu_v2_idle.png` + `ref_bach_ho_v2.png` + `ref_world_village_zone_v2.png` (đủ 3 trụ cột gốc V2!) |
| Giao diện UI / Sổ Hành Trình | `ref_ui_hud_v2.png` + `ref_world_village_zone_v2.png` |

---

## 5. Những điều tuyệt đối cần tránh

1. Không vẽ người dân/NPC theo kiểu chân dung bán-tả-thực gần ảnh chụp khi Kiếm Tu là 2D ink-line stylized.
2. Không tạo sprite trên nền đen `#000000` hoặc nền caro giả trong suốt.
3. Không gắn hào quang neon, cánh thiên thần, giáp gai cồng kềnh hay vòng phép chói mắt lên người dân, nhà dân, hoặc Kiếm Tu lúc thường nhật.
4. Không thay đổi màu mắt Bạch Hổ (V2 là **xanh băng sáng**), không bỏ mão ngọc/viền ngọc bích của Kiếm Tu, không tự biến đổi thanh kiếm giữa các khung.
5. Không để chữ, số thứ tự, khung kẻ lưới, hoặc watermark dính vào tài sản.
