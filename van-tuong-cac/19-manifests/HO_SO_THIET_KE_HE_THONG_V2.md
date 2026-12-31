# HỒ SƠ THIẾT KẾ CỐT LÕI (KIẾM TU · CẢNH GIỚI · BẠCH HỔ · THÔN KHỞI NGUYÊN · CÔNG TRÌNH ĐẶC HỮU)

> **Minh bạch nguồn & trạng thái phê duyệt (Mục II):**
> - **Đã được chủ dự án phê duyệt:** Tầm nhìn `GAME_VISION.md`, tư tưởng `LAP_DAO.md`, bối cảnh `WORLD_LORE.md`, nguyên tắc `PROJECT_RULES.md`, bộ mỹ thuật nền tảng V2 (`Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf` + chỉ đạo điều chỉnh *Kế thừa — Tinh luyện — Phát triển — Đồng bộ*).
> - **Đề xuất đang nghiên cứu (chờ duyệt):** Toàn bộ thiết kế mở rộng dưới đây của Vạn Tượng Các 01 (trạng thái `EXPERIMENTAL` / `CANDIDATE`). Không tự động biến giả thuyết thành thiết lập chính thức của thế giới.

---

## 1. Hồ sơ Nhận dạng Kiếm Tu Chuẩn (GĐ2 — Góc nhìn Ban 03 & Ban 04)

**Chuẩn bất biến (khóa từ `ref_kiem_tu_v2_idle.png` và kiểm chứng thành công trên `VTC-CHR-KT-001A`):**
- **Gương mặt & Ánh mắt:** Thanh tú cách điệu 2D sắc nét, mắt xám-nâu trầm tĩnh, lông mày thẳng dứt khoát, miệng khép bình thản.
- **Tóc & Trâm:** Tóc đen ánh lam trầm chia lọn lớn mềm mại, buộc nửa cao với **mão ngọc bích nhỏ viền vàng cổ** và hai dải lụa ngọc rủ tự nhiên.
- **Trang phục (khóa cố định không cho trôi giữa các khung):**
  - Áo trong cổ chéo trắng ngà + lớp cổ áo lót xanh ngọc bích.
  - Áo ngoài trắng ngà tay rộng viền vàng cổ mảnh, miếng ốp vai nhỏ hình vân mây đồng-ngà.
  - Đai lưng bản rộng màu xanh trầm-ngọc khóa tròn đính ngọc bích ở giữa, hai vạt đai ngọc rủ đối xứng (KHÔNG đổi màu giữa các khung như lỗi ở `sheet-010`).
  - Vạt áo trước thêu họa tiết mây/hỏa văn vàng nhạt tinh tế, hộ uyển xanh trầm viền đồng, quần trắng gọn, bốt cổ cao xám mực viền đồng.
- **Thanh kiếm & Cách cầm:** Trường kiếm thẳng lưỡi thanh ngọc sáng dịu (KHÔNG tự đổi sang lưỡi vàng như khung 3 `sheet-011`), hộ thủ hình mây đồng cổ đính viên ngọc tròn ở tâm. Khi không giao chiến, có vỏ kiếm gỗ sẫm bọc đồng cổ đồng bộ.
- **Ảnh đã tạo & kiểm định:** `02-characters/kiem-tu/originals/v2_03_kiem_tu_a_orig.jpg` & `processed/v2_03_kiem_tu_a_alpha.png` (`864×1152`, PNG alpha thật, đạt 10/10 khớp DNA V2).
- **Ảnh chờ hồi quota `gemini-nano-banana-3`:** Mức B, Mức C, Tờ xoay 4 góc (Chính diện / Trái / Phải / Sau), Chân dung cận, Chi tiết kiếm & vỏ kiếm.

---

## 2. Nghiên cứu Khí chất và Cảnh giới (GĐ3 — Đề tài trọng tâm Mục IX)

**Nguyên tắc bất biến:** Giữ nguyên **1 gương mặt, 1 tỷ lệ 2D V2, và 1 bộ áo vải giản dị** — tuyệt đối không đánh đồng cảnh giới cao với giáp rườm rà, nhiều trang sức hay ánh sáng chói. Bám sát hệ cảnh giới hiện hành và lộ trình (`Phàm Nhân → Luyện Thể / Luyện Khí → Trúc Cơ → Kim Đan → cảnh giới cao`, không tự chốt tên/hệ số chưa duyệt trong `LAP_DAO.md`).

| Yếu tố thể hiện | Phàm Nhân (Mới nhập thôn) | Luyện Khí (Sơ nhập đạo) | Trúc Cơ / Kim Đan (Tự chủ vững vàng) | Cảnh giới rất cao (Thu liễm quy chân) |
| --- | --- | --- | --- | --- |
| **Ánh mắt & Thần sắc** | Mở to cảnh giác, hơi tìm kiếm phía trước | Sáng rõ, hội tụ, bớt phân tâm | Sâu lắng, tĩnh như mặt nước hồ | Bình dị như người thường, không lộ mũi nhọn nhưng nhìn vào thấy yên định |
| **Vai, Cổ & Trọng tâm** | Vai hơi nhô gồng, trọng tâm cao ở ngực | Vai hạ xuống, cột sống thẳng tự nhiên | Trọng tâm chìm xuống đan điền, hai chân bám đất chắc mà nhẹ | Toàn thân buông lỏng hoàn toàn, không còn tư thế phòng bị |
| **Bàn tay & Cách cầm kiếm** | Ngón tay siết chặt chuôi kiếm | Tay nắm gọn, cổ tay linh hoạt | Ngón tay đặt hờ trên vỏ/chuôi kiếm, không dùng sức thừa | Tay buông tự nhiên bên hông, kiếm như một phần cơ thể |
| **Nhóm A (Thuần nhân thể)** | Không hào quang, không đổi áo | Khác biệt 100% qua trục xương & ánh mắt | Tĩnh tại tuyệt đối trên bộ áo vải thô | Cảm giác hiện diện nặng mà nhẹ |
| **Nhóm B (Cảm ứng tinh tế)** | Không tác động môi trường | Vạt áo & tóc lay nhẹ có nhịp | Lá trúc gần đó chậm nhịp rơi, mặt nước gợn vòng nhỏ quanh chân | Sương sớm tách nhẹ quanh lối đi, gió tự lặng |
| **Nhóm C (Thiên tượng hợp cảnh)** | Không | Một làn kiếm ý thanh mảnh khi rút kiếm | Phong vân xa chuyển hướng theo thế kiếm | Khí tượng sơn hà đổi sắc phía chân trời, bản thân vẫn mộc mạc thu liễm |

---

## 3. Hồ sơ Bạch Hổ & Định hướng Tứ Tượng (GĐ7 — Góc nhìn Ban 04 & Ban 07)

**Kế thừa trực tiếp `ref_bach_ho_v2.png` (sheet 09 cột 1) + chuẩn hóa giải phẫu hổ thật:**
- **Bất biến nhận dạng V2:** Lông trắng sáng vằn đen mực sắc gọn (nét mực 2D chuẩn V2), **đôi mắt xanh băng sáng sắc bén**, **mảnh giáp vai và cổ chân bằng ngọc bích viền đồng cổ hình vân gió**, dáng đầu hổ Siberia gân guốc, bả vai gồ chắc, bàn chân dày móng sắc.
- **Sửa lỗi kỹ thuật V2:** Tách hoàn toàn khỏi nền đen và luồng xoáy trắng vẽ dính thân; không để đuôi/chân chồng biên.
- **15 trạng thái chuẩn hóa lộ trình sản xuất:** (1) Nằm nghỉ · (2) Đứng · (3) Quan sát · (4) Đi · (5) Chạy · (6) Rình mồi (vai hạ thấp rõ giải phẫu bả vai) · (7) Gầm · (8) Lấy đà · (9) Vồ · (10) Trảo kích · (11) Tiếp đất · (12) Trúng đòn · (13) Cuồng nộ · (14) Suy yếu · (15) Rút lui.
- **Lãnh địa Bạch Hổ:** Sườn đá trắng Tây Lĩnh phủ sương mỏng, dấu vuốt sâu xẻ ngang vách đá rêu, dấu chân lớn trên đất ẩm, những cụm trúc nghiêng rạp về một phía do gió lạnh — báo hiệu sự hiện diện mà không cần dùng vòng sáng đỏ.
- **Phân biệt hành vi Tứ Tượng + Hoàng Lân (không sao chép chung cấu trúc):**
  - *Thanh Long (Đông):* Thân uốn sóng dài trên không/nước, vảy thanh ngọc, tấn công dạng luồng gió lôi cuốn vòng.
  - *Bạch Hổ (Tây):* Trọng tâm sát mặt đất, dồn lực bả vai, áp sát bùng nổ và trảo kích sắc gọn.
  - *Chu Tước (Nam):* Đổi độ cao liên tục, sải cánh tạo quỹ đạo hình cung, lông đuôi mở rộng như phượng cổ.
  - *Huyền Vũ (Bắc):* Bất động như núi đá, hai nhịp hành vi độc lập giữa mai quy kiên cố và linh xà phản đòn.
  - *Hoàng Lân (Trung Ương):* Bước chân khoan thai không dẫm nát cỏ, uy nghi điềm đạm, hiện diện như điềm lành hơn là mãnh thú săn mồi.

---

## 4. Quy hoạch 20 Lớp Thôn Khởi Nguyên & Công trình Đặc hữu (GĐ5 & GĐ8 — Ban 05, 06, 09)

**Thôn Khởi Nguyên theo DNA `sheet_03_world_map` (vùng Linh Dược Cốc) + `WORLD_LORE.md`:**
- **20 lớp tách rời chuẩn 2.5D isometric (`SX:SY = 43:23`), ánh sáng trên-trái, ngày & đêm:**
  1. Địa hình (cỏ rêu, đất nện, ruộng bậc thang) · 2. Đường đất/đá lát cong · 3. Đá tảng & phiến đá vạch chia nước · 4. Cỏ & linh thảo ven bờ · 5. Cây bụi · 6. Cây lớn (thông/tùng) · 7. Rừng trúc · 8. Dòng suối ngọc Tây Lĩnh · 9. Cầu đá vòm · 10. Giếng đá cổ · 11. Nhà dân gỗ–ngói rêu · 12. Lò rèn Thợ rèn Đào (có máng tre dẫn nước suối tôi thép) · 13. Dược đường (sân phơi thảo mộc) · 14. Tửu quán / quán trà ven đường · 15. Đình làng & bảng việc · 16. Khu tu luyện & Linh Thụ Bạch Hoa · 17. Nội thất · 18. Đèn lồng giấy ấm · 19. Xe gỗ & nông cụ · 20. Vật dụng sinh hoạt (lu nước, bó củi, sọt thuốc, cột gác kiếm).
- **Hình thái mỹ thuật cho Công trình Đặc hữu (KHÔNG mặc định tất cả là tòa nhà — Mục XIV):**
  - **Thiên Cơ:** Một *mặt bàn đá khắc thiên văn đặt bên mặt nước tĩnh* trong sân lộ thiên — phản chiếu nhịp giờ thực tế (0–23h) và quy luật hành trình của người chơi, không phải phòng máy hay bảng biểu hiện đại.
  - **Thiên Tàng:** *Kệ gỗ cổ và hòm ngọc giản được sắp xếp theo mạch tri thức* bên trong không gian đọc yên tĩnh, mỗi quyển mở ra đúng mức người chơi đã trải qua.
  - **Giáp Cốt Lục:** *Phiến giáp cốt cổ khắc dấu thời gian* đặt trên bệ đá rêu bên hồ tĩnh (kế thừa định hướng nghiên cứu `GIAP_COT_LUC_VISION.md` & Quy Lão `QL-MASTER-01` — bảo lưu nghiên cứu, không ghi đè).
  - **Tàng Kinh Các:** *Gác gỗ hai tầng mái cong ẩn sau tán trúc*, ánh đèn dầu dịu qua song cửa giấy — nơi cất truyện, bí kíp và truyền thừa.
  - **Truyền Đạo & Luyện Tâm:** *Không phải tòa nhà riêng* — thể hiện qua **không gian gặp gỡ** (hiên đình uống trà, phiến đá dưới gốc Linh Thụ Bạch Hoa, bờ suối vắng) và chính thần thái/hành vi của NPC.
  - **Bế quan:** *Chiếc chiếu cói / phiến đá phẳng tại Hõm Tĩnh Vân hoặc dưới Linh Thụ Bạch Hoa*, nơi thế giới xung quanh vẫn nhẹ nhàng chuyển động (mây trôi, hoa rơi, nước chảy) khi nhân vật ngồi yên tập trung.
  - **Kiến Mệnh & Thế và Cơ:** *Không gian khắc lời & nhìn lại trên cuộn giấy/phiến đá* — tinh giản, sạch sẽ, cho phép im lặng, tôn trọng tuyệt đối quyền riêng tư của người chơi.
