# Quy trình tài sản: từ model sheet đã duyệt tới nhân vật lắp ráp

> Dành cho chủ dự án, ChatGPT Image, Claude và Codex. Dùng cùng [Xưởng bộ phận](xuong.html) và [Lab lắp ráp](index.html).
> **Cổng bắt buộc:** không sản xuất hàng loạt tranh Thạch Tam trước khi chủ dự án duyệt model sheet (PRODUCTION_PACK 6.1). Mọi số liệu dưới đây đo trên **tài sản thử vẽ bằng mã**, chưa phải tranh thật.

## 1. Ai làm gì

| Việc | ChatGPT Image | Claude | Codex | Chủ dự án |
| --- | --- | --- | --- | --- |
| Model sheet | Vẽ | Viết lời nhắc, kiểm tỷ lệ trong Xưởng | — | **Duyệt** gương mặt, dáng, y phục, màu |
| Từng bộ phận | Vẽ, mỗi lần một bộ phận, luôn đính kèm sheet đã duyệt | Giữ khối mô tả cố định, rà ảnh theo danh mục mục 4 | — | Xem mẫu 3 lớp đầu tiên |
| Tách nền, pivot, chuẩn hóa | — | Xưởng bộ phận | Tự động hóa hàng loạt nếu cần | — |
| Lắp, kiểm khe hở, thứ tự lớp | — | Lab lắp ráp | — | Xem ở 0,25× và trong cảnh |
| Atlas, cấu hình, tích hợp game | — | Xuất gói + atlas | `runtime.js` vào game (mục 6) | Nghiệm thu |

## 2. Các bước

1. **Duyệt model sheet** (cổng). Không làm ảnh khác trước.
2. **Kiểm tỷ lệ trong Xưởng:** nạp sheet → "Tách nền phẳng" nếu nền đặc → với mỗi chi, vẽ viền, đặt pivot và khớp con → "Cắt và chuẩn hóa".
   - Bảng "Tỷ lệ cơ thể so với rig" cho biết chi nào dài hoặc ngắn hơn rig quá 8 %.
   - Lệch thì chủ dự án quyết: sửa tranh hay chỉnh rig. **Không kéo méo ảnh để khớp.**
3. **Sinh từng bộ phận** bằng ChatGPT Image (lời nhắc mục 3). Mỗi ảnh một bộ phận, nền xám phẳng hoặc trong suốt, phần bị che trong sheet phải được vẽ trọn.
4. **Nhập từng bộ phận vào Xưởng:** "Nạp ảnh…" → "Tách nền phẳng" (nếu cần) → "Tự tìm pivot" → sửa bằng mắt → "Cắt và chuẩn hóa" → đọc kết quả kiểm tra → "Gửi sang Lab". Có thể đặt tên tệp `tt_<id>.png` rồi thả cả loạt thẳng vào Lab.
5. **Lắp trong Lab:**
   - "Chỉ gõ" ở 0,25× và từng khung; bật "Khe hở khớp", "Chồng lấp".
   - Tab Kiểm tra → "Quét khe hở + ánh sáng". Nhấp dòng tệ nhất để nhảy tới khung đó.
   - Sửa pivot, thứ tự lớp; gắn khung thay thế (`tt_head@nghe.png`…).
6. **Thử 3 lớp trước** (PRODUCTION_PACK 6.2): cẳng tay gần, bàn tay nắm búa, búa. Chỉ làm tiếp khi khe hở bằng 0 và chủ dự án thấy ánh sáng ba lớp khớp nhau.
7. **Xuất:** tab Atlas → "Tạo atlas" (tải `.webp` + khung JSON); tab Tệp → "Xuất gói" để lưu trữ, "Xuất JSON" cho game.

## 3. Lời nhắc ChatGPT Image cho một bộ phận (đề xuất, chờ duyệt)

Giữ nguyên **khối mô tả nhân vật** của PRODUCTION_PACK mục 4. Chỉ thay phần in nghiêng. Đề xuất đổi quy ước từ "duỗi theo trục x" sang "**giữ hướng như trong model sheet**" (lý do ở README, phát hiện 2):

> Isolated body part for a 2D cutout rig: *the right forearm* of the same stone worker in the attached approved model sheet. Keep **exactly** the same orientation, scale, lighting and painting style as in the sheet. Paint the parts hidden behind other body parts in the sheet completely. Both joint ends (*elbow and wrist*) rounded and extended about 30 % past the joint so they overlap when rotated. Soft form shading only; no strong cast shadows, no rim light. Flat neutral grey background (#8B8F8A) or transparent. No outline glow, no text.

Quy tắc nhất quán:

- **Gương mặt:** khung thay thế (nheo, nghe, giật mình…) làm bằng **chỉnh sửa** ảnh đầu đã duyệt, không sinh lại từ đầu. Lab này **không tự kiểm được** nhận dạng gương mặt: mỗi khung mặt phải được người xem so cạnh ảnh gốc.
- **Màu:** kiểm tra tự động so màu trung vị với bảng CHARACTER_BIBLE mục 5. ΔE lớn hơn 22 thì cảnh báo; chỉnh bằng một bước tô lại màu, không sinh lại.
- **Tỷ lệ:** kiểm bằng bảng tỷ lệ của Xưởng (mục 2.2).
- **Trang phục:** dùng khối mô tả cố định. Loại ảnh đổi kiểu quấn khăn, sai số ngón tay, hoặc cán búa xuyên tay.

## 4. Danh mục kiểm tra tài sản (tự động trong Lab và Xưởng)

| Mục | Mức | Bắt lỗi gì |
| --- | --- | --- |
| Kênh trong suốt, mép trong suốt | lỗi | Nền đặc, hình bị cắt sát mép |
| Quầng viền | lỗi > 25 %, cảnh báo > 10 % | Nền cũ dính vào mép (công cụ xóa nền kém) |
| Kích thước, tỷ lệ khung | cảnh báo | Chỉ với quy ước `axis`. Lệch tỷ lệ = có ai đó đã kéo méo |
| Độ phân giải | cảnh báo < 80 % chuẩn | Ảnh sẽ bị phóng to, mờ |
| Đầu khớp đặc | lỗi < 85 % | Đầu khớp không tròn, không đủ chồng lấp → khe hở khi xoay |
| Hướng sáng vẽ sẵn | cảnh báo lệch > 60° | Lớp vẽ với nguồn sáng khác quy ước |
| Màu theo bảng | cảnh báo ΔE > 22 | Lệch màu nhân vật |
| Khe hở khớp khi chạy rig | đo (quét 60 s) | Khe hở thật ở 15 khớp trong mọi khung |

Đã thử với 4 ảnh lỗi điển hình trong `test-assets/loi/`. Cả 4 đều bị bắt, kèm lời khuyên cách sửa (xem README).

## 5. Tái dùng rig

- Mọi bộ phận gắn theo **tên xương**, không theo toạ độ. Rig khác chỉ cần hàm `bones` riêng.
- `fit: "length"` co ảnh **đều hai chiều** theo chiều dài xương.
  - Đo được: cùng bộ lớp của tạo hình A chạy trên rig B không có khe hở nào.
  - Giữ tỷ lệ cố định thì lộ khe ở cổ tay (8 %).
- Co đều nghĩa là chi dài hơn thì cũng **to hơn**. Nhân vật khác vóc dáng nhiều vẫn cần bộ lớp riêng. Tái dùng được: rig, hoạt ảnh, cấu hình thứ tự lớp, quy tắc khung thay thế, danh mục kiểm tra.

## 6. Bàn giao Codex (tích hợp sau nghiệm thu)

1. Chép `js/format.js`, `js/runtime.js`, `js/bones.js` (thuần, không DOM ngoài Canvas) vào nơi game giữ mã kết xuất nhân vật. Giữ nguyên các bài `tests/lap-rap.test.js`.
2. Trong vòng vẽ Thạch Tam:
   - Sau `solve()`: `drawAssembly(ctx, cfg, bonesFromV3(S), {...S.p, state: L.state}, getImage)`.
   - Hàm này thay `draw3` (khối dựng tạm).
   - Giữ `Life`, `solve`, `contactShadow`, `castShadow`, `Debris` như PRODUCTION_PACK mục 7. `castShadow` cần gọi `drawAssembly` thay `draw3` vào canvas bóng.
3. Nạp `thach-tam.assembly.json` + atlas `.webp`. `getImage(name)` trả khung atlas.
4. Không đổi bảng nhịp, ràng buộc tiếp xúc, tầm với, cổ tay.
   - Đã kiểm: phép đặt ảnh không đổi vị trí khớp. Pivot trùng gốc xương, khớp con trùng đầu xương, sai số < 10⁻⁶ trong 60 s ở cả ba tạo hình.
5. Đo hiệu năng trên điện thoại thật (việc của Luồng C). Bản đo trong Lab chỉ là Chromium không giao diện.
6. Theo AGENTS.md khi đưa vào game: cập nhật PROGRESS.md, ASSET_LICENSES.md (nguồn tranh AI), chạy `npm test`.
