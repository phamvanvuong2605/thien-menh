# THẠCH TAM — PRODUCTION PACK (dành cho ChatGPT Image và Codex)

> Mục đích: biến khối dựng tạm của Lab 07 thành nhân vật bán hiện thực có tranh thật, **mà không phải làm lại hoạt ảnh**. Rig V3 (`labs/shared/tt3.js`) và mọi kiểm tra tự động (`labs/07-thach-tam-v3/checks.js`, `tests/tt3.test.js`) giữ nguyên. Chỉ hình của từng lớp được thay.
> **Không dùng tài sản tạm để giả định chất lượng cuối cùng.** Mọi đánh giá thẩm mỹ chờ tranh thật và chủ dự án.

---

## 1. Chọn phương pháp sản xuất

| Phương pháp | Chất lượng hình | Nhất quán | Chuyển động tự nhiên | Chi phí | Dung lượng | Hiệu năng điện thoại | Kết luận |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Vẽ từng khung | Cao nhất | **Khó** (mỗi khung một lần vẽ; công cụ tạo ảnh hay lệch mặt và tay) | Tốt nếu vẽ đủ | Rất cao: khoảng 300+ khung cho 9 trạng thái | Lớn | Nhẹ khi phát | Chỉ cho **khoảnh khắc đặc biệt** |
| Sprite sheet (từ khung vẽ) | Như trên | Như trên | Bị khóa vào số khung; không có IK, không nhìn theo, không phản lực | Cao | Lớn | Nhẹ | Không làm nền |
| **Xương 2D cắt lớp** | Tốt nếu vẽ lớp đúng ánh sáng | **Tốt** (một bộ tranh) | Tốt: IK, lò xo, trộn trạng thái, phản ứng thời gian thực | Thấp–vừa: khoảng 20 lớp + vài khung thay | Nhỏ | Tốt | **Làm nền** |
| Biến dạng lưới (mesh) | Tăng mềm ở vải, bụng, vai | Tốt | Sửa được khớp gãy ở vai, khuỷu, hông | Vừa (cần runtime lưới) | Nhỏ | Vừa: cần GPU hoặc WebGL | **Bổ sung pha 2** cho áo và vai |
| Kết xuất 3D sang sprite | Nhất quán ánh sáng | Rất tốt | Tốt | Cao: dựng và rig 3D bán hiện thực | Lớn | Nhẹ | Không cho giai đoạn này |

**Đề xuất: hệ lai.**
1. Xương 2D cắt lớp chạy toàn bộ chuyển động (đã có trong V3).
2. **Khung thay thế** cho bàn tay (nắm chặt, nắm lỏng, mở, miết, quệt trán) và gương mặt (thường, nheo, nín thở nghe, giật mình). Đây là cách đội Blightbound kết hợp xương 2D với vẽ khung cho những chỗ cần.
3. **Biến dạng lưới** cho áo, vai và bụng ở pha 2, nếu đổi sang WebGL.
4. **2–4 khung vẽ tay** cho cú chạm nặng và khoảnh khắc đá tách. Đây là cách một game Avengers trên điện thoại kết hợp rig với tư thế vẽ trọn cho các khoảnh khắc biểu tượng.

## 2. Sơ đồ lớp và điểm neo (phương án A, xuất ở 4× đơn vị thế giới)

Hệ toạ độ của mỗi ảnh: gốc ở góc trên trái, trục x dọc theo xương (từ khớp cha tới khớp con), trục y vuông góc. **Pivot** là điểm ảnh trùng khớp cha; **khớp con** là nơi lớp tiếp theo gắn vào. Thứ tự vẽ: từ trên xuống (xa → gần).

| Bộ phận | Tệp | Xương | Kích thước ảnh (px) | Pivot (px) | Khớp con (px) | Ghi chú |
| --- | --- | --- | --- | --- | --- | --- |
| Đầu (nghiêng ¾, khăn quấn) | `tt_head.png` | head | 128 × 144 | (52, 132) | — | pivot = đốt cổ trên; mặt hướng +x |
| Cổ | `tt_neck.png` | neck | 124 × 60 | (30, 30) | (94, 30) |  |
| Thân trên (áo cánh, ngực) | `tt_chest.png` | spine2 | 288 × 168 | (84, 84) | (204, 84) | gồm vạt chéo áo; vùng mồ hôi là lớp phụ |
| Thân dưới (bụng, vạt áo) | `tt_belly.png` | spine1 | 320 × 144 | (72, 72) | (192, 72) | vạt áo dài tới giữa đùi |
| Đai vải son | `tt_sash.png` | spine1 | 155 × 32 | (16, 16) | — | lớp riêng để đổi màu/rách |
| Bắp tay gần (tay áo xắn) | `tt_upperarm_n.png` | upperArm_n | 212 × 88 | (44, 44) | (168, 44) |  |
| Cẳng tay gần (trần, gân) | `tt_forearm_n.png` | foreArm_n | 192 × 80 | (40, 40) | (152, 40) | ven tay nổi, sẹo nhỏ |
| Bàn tay gần — nắm cán búa | `tt_hand_n_grip.png` | hand_n | 152 × 76 | (15, 38) | — | 3 khung thay thế: nắm chặt / nắm lỏng / mở |
| Bắp tay xa | `tt_upperarm_f.png` | upperArm_f | 212 × 88 | (44, 44) | (168, 44) | tối hơn một bậc |
| Cẳng tay xa | `tt_forearm_f.png` | foreArm_f | 192 × 80 | (40, 40) | (152, 40) |  |
| Bàn tay xa — giữ đục | `tt_hand_f_chisel.png` | hand_f | 152 × 76 | (15, 38) | — | khung thay thế: giữ đục / miết đá / lau trán / chống đùi |
| Đùi gần (quần nâu sẫm) | `tt_thigh_n.png` | thigh_n | 272 × 108 | (54, 54) | (218, 54) |  |
| Ống chân gần (quần xắn + bắp chân trần) | `tt_shin_n.png` | shin_n | 244 × 84 | (42, 42) | (202, 42) | nếp xắn ống là phần trên của lớp này |
| Bàn chân gần (trần, chai) | `tt_foot_n.png` | foot_n | 124 × 48 | (23, 24) | — | pivot = mắt cá; điểm lăn = khớp ngón |
| Đùi xa | `tt_thigh_f.png` | thigh_f | 272 × 108 | (54, 54) | (218, 54) | tối hơn một bậc |
| Ống chân xa | `tt_shin_f.png` | shin_f | 244 × 84 | (42, 42) | (202, 42) |  |
| Bàn chân xa | `tt_foot_f.png` | foot_f | 124 × 48 | (23, 24) | — |  |
| Búa tay (cán gỗ + đầu thép) | `tt_hammer.png` | hammer | 144 × 48 | (8, 24) | — | pivot = điểm nắm (70 % cán); mặt búa ở đầu xa |
| Đục tách (thép, đầu nở bè) | `tt_chisel.png` | chisel | 148 × 28 | (14, 14) | (134, 14) | pivot = chuôi; điểm con = mũi |

**Thứ tự vẽ (MUST, khớp `draw3`):** chân xa → bàn chân xa → bắp tay xa → cẳng tay xa → đục → bàn tay xa → thân dưới → thân trên → đai → đùi gần → ống chân gần → bàn chân gần → cổ → đầu → bắp tay gần (với bắp vai) → cẳng tay gần → búa → bàn tay gần.

**Quy tắc vẽ lớp (MUST):**
1. Mỗi lớp vẽ **duỗi thẳng theo trục x**, khớp ở hai đầu được vẽ **tròn và chồng lên nhau 30 %**, để khi xoay không lộ khe.
2. **Ánh sáng giống hệt nhau ở mọi lớp:** nguồn chính từ trên trái, khoảng 35° so với phương đứng; ánh dội ấm nhạt từ phải (mặt đá khai mới). Không vẽ bóng đổ lên lớp khác: bóng đổ do hệ thống vẽ.
3. Nền **trong suốt hoàn toàn**; không viền sáng hay quầng.
4. Lớp xa (`_f`) vẽ **tối hơn một bậc** so với lớp gần, hoặc để hệ thống phủ tối 18 % (Codex chọn).
5. Không vẽ dụng cụ dính vào tay: búa, đục và tay là ba lớp riêng.

## 3. Hình ảnh gốc cần tạo, theo thứ tự

| # | Hình | Mục đích | Góc nhìn |
| --- | --- | --- | --- |
| 1 | **Bảng nhân vật (model sheet):** toàn thân đứng nghỉ, cầm búa thõng | Chốt gương mặt, tỷ lệ, y phục, màu. **Mọi ảnh sau đều tham chiếu ảnh này.** | Nghiêng ¾ phải (như trong game), thẳng trước, sau lưng |
| 2 | Ba tư thế chủ chốt toàn thân: lấy đà nặng (búa qua vai), chạm nặng, đứng nghe | Chốt tinh thần hoạt ảnh; làm khung vẽ tay đặc biệt | ¾ phải |
| 3 | Bảng gương mặt: thường, nheo nhìn mũi đục, nín thở nghe, giật mình, thổi bụi, mệt | Lớp đầu và khung thay thế | ¾ phải, cùng cỡ |
| 4 | Bảng bàn tay: nắm cán búa chặt, nắm lỏng, giữ đục, mở, miết đá, mặt trong cổ tay quệt trán | Khung thay thế bàn tay | Theo trục x |
| 5 | Từng lớp bộ phận (bảng mục 2) | Gắn vào rig | Duỗi theo trục x |
| 6 | Búa, đục (cận cảnh, mòn) | Lớp dụng cụ | Theo trục x |

## 4. Lời nhắc mẫu cho ChatGPT Image (chỉnh theo kết quả thử)

**Ảnh 1 (model sheet):**
> Semi-realistic 2D game character model sheet, painterly but grounded, soft hand-painted shading. A 44-year-old Vietnamese stone quarry worker in a misty karst sinkhole. Short and stocky build: broad shoulders much wider than hips (about 1.5 to 1), thick forearms almost as thick as upper arms, slight belly, slightly bowed legs from years of standing in a wide stance. Weathered sun-tanned skin, squinting eyes with deep crow's feet, heavy furrowed brows, square jaw, short stubble, a small scar above the left eyebrow. Dark brown cloth wrapped around the head as a turban, knotted at the nape, with salt-whitened edges. Coarse brown-dyed tunic with a diagonal front closure and sleeves rolled to the elbow, two patches on the right shoulder, sweat salt marks under the arms; a faded red cloth sash wrapped twice around the waist; loose dark trousers rolled to mid-calf with worn white knees; barefoot with calloused dark soles. He holds a short-handled hand hammer (heavy steel head, dark wood handle polished where he grips it) hanging at his thigh. Three views: three-quarter right side (main), front, back. Neutral light grey background, light from upper left about 35 degrees, a faint warm bounce light from the right. No text, no weapons other than the hammer, no fantasy armor, no glowing effects.

**Ảnh 5 (một lớp, ví dụ cẳng tay gần):**
> Isolated body part for 2D cutout animation: the right forearm of the same stone worker (see reference sheet), bare skin, visible veins, a few old white scars on the back of the hand side, drawn straight along the horizontal axis from elbow (left) to wrist (right), elbow and wrist ends rounded so they overlap when rotated. Same painterly semi-realistic style, light from upper left 35 degrees, faint warm bounce from the right. Fully transparent background, no shadow, no outline glow. Canvas 192×80 px, elbow center at (40, 40), wrist center at (152, 40).

**Quy tắc nhất quán khi dùng công cụ tạo ảnh:**
1. Luôn đính kèm **ảnh 1 đã duyệt** làm tham chiếu.
2. Giữ nguyên đoạn mô tả nhân vật, chỉ đổi phần "bộ phận" hay "tư thế".
3. Kiểm tra màu bằng mã màu ở CHARACTER_BIBLE mục 5; Codex có thể chỉnh lệch nhẹ bằng một bước tô lại màu.
4. Không chấp nhận ảnh có **số ngón tay sai, cán búa đi xuyên qua tay, hay khăn đổi kiểu quấn** giữa các ảnh.
5. Kích thước và pivot phải khớp bảng; nếu ảnh ra khác cỡ thì cắt hoặc kéo theo pivot, không kéo méo.

## 5. Hoạt ảnh tái sử dụng được

| Hoạt ảnh V3 | Dùng lại cho |
| --- | --- |
| Đứng nghe (nghiêng tai, nín thở) | Mọi NPC ở Vãn Thanh Cốc khi tiếng về; bà Tịch |
| Lau mồ hôi bằng cổ tay | Mọi nhân vật lao động |
| Nghỉ tay, vẩy cổ tay | Thợ rèn Đào (Thôn Khởi Nguyên) |
| Bước đổi thế (bàn chân nhấc theo cung) | Mọi nhân vật đứng tại chỗ cần dịch chân |
| Quay đầu theo tiếng lạ, thân theo sau 80 ms | Mọi NPC |
| Máy trạng thái `Life` (biến mỏi, mồ hôi, mạt, tiến độ) | Mẫu cho đời sống NPC có lý do |

## 6. Thử nghiệm trước khi sản xuất hàng loạt (MUST, theo thứ tự)

1. **Ảnh 1 trước.** Chủ dự án duyệt gương mặt, dáng và y phục. Không làm ảnh nào khác trước khi duyệt.
2. **Thử 3 lớp:** cẳng tay gần, bàn tay nắm búa, búa. Gắn vào rig, chạy cú gõ nặng ở 0,25×. Kiểm tra:
   - khớp khuỷu và cổ tay không lộ khe khi xoay;
   - ánh sáng của ba lớp khớp nhau;
   - cán búa không trôi khỏi lòng bàn tay.
3. **Thử thân trên và thân dưới:** đặt lên rig, kiểm tra eo khi gập 25° (giới hạn của cắt lớp; nếu gãy hình → cần lưới).
4. **Thử đầu với ba khung gương mặt:** đổi khung khi nghe và khi giật mình. Kiểm tra mặt không "nhảy" kích thước.
5. **Thử trong cảnh:** đặt nhân vật có tranh thật vào Vách Thợ lúc 15:00 và 17:45. Chạy lại phép thử nheo mắt: Thạch Tam phải chênh ít nhất 30/255 với nền.
6. **Chạy `node --test tests/tt3.test.js`:** mọi kiểm tra kỹ thuật vẫn đạt; tranh không được làm thay đổi xương.
7. Chỉ khi 1–6 đạt mới làm toàn bộ lớp và khung thay thế.

## 7. Việc của Codex

1. **Bộ nạp lớp:** đọc `partList()` trong `tt3.js` (kích thước, pivot, khớp con), vẽ ảnh của mỗi lớp bằng `translate(joint) · rotate(bone) · drawImage(img, −pivot)`, thay cho `shadeLimb` và các hàm vẽ khối dựng tạm. Giữ nguyên `solve()`, `Life`, `contactShadow`, `castShadow`, `Debris`.
2. **Khung thay thế:** bàn tay theo `p.grip` và trạng thái; gương mặt theo trạng thái (`langNghe` → nín thở; `kiemTra` 0–0,3 s → giật mình; `thoiBui` → thổi).
3. **Atlas:** gộp lớp vào một atlas WebP. Ước lượng khoảng 1024 × 1024 cho phương án A ở 4×. Codex đo lại.
4. **Hiệu năng:** đo khung hình mỗi giây trên điện thoại thật với bóng đổ bật và tắt. Bóng đổ hiện vẽ lại nhân vật vào canvas tạm mỗi khung; nếu chậm thì vẽ 30 lần/giây hoặc dùng bóng elip.
5. **Không đổi:** bảng nhịp, `LEAD`, ràng buộc tiếp xúc, ràng buộc tầm với, ràng buộc cổ tay, lò xo ổn định (substep).
6. **Tích hợp vào game (sau nghiệm thu):** theo quy tắc AGENTS.md. Thạch Tam là NPC của Vãn Thanh Cốc, chưa có trong bản chính.

## 8. Phần chủ dự án phải trực tiếp nghiệm thu

Xem [QA_REPORT.md](QA_REPORT.md), mục 4.
