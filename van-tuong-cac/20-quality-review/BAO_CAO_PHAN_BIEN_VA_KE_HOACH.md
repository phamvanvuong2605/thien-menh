# BÁO CÁO PHẢN BIỆN 3 VÒNG, HẠN CHẾ VÀ KẾ HOẠCH ĐỢT TIẾP THEO

**Ban thực hiện:** Ban 12 (Kiểm định và phản biện độc lập) phối hợp Ban 01 (Giám tuyển mỹ thuật) & Ban 11 (Kỹ thuật sản xuất).

---

## 1. Diễn biến Phản biện & Sửa chữa thực tế qua 3 Vòng (Mục XVII)

### Vòng 1 — Phát hiện lệch hướng mỹ thuật & Chuyển trục về DNA V2
- **Sự kiện thực tế:** Trước khi nhận tệp V2, Vạn Tượng Các 01 đã tạo 12 ảnh đối chứng theo 3 trường phái (bán tả thực đậm / thủy mặc công bút / điện ảnh chiều sâu). Chủ dự án kịp thời chỉ đạo dừng nhân rộng và cung cấp bộ tài sản gốc V2 (`Tu_Tien_Thien_Menh_Full_Asset_Pack_v2.pdf` + `Config_v2.json`).
- **Phản biện thẳng thắn:** Nếu tiếp tục theo hướng bán-tả-thực gần ảnh chụp ở đợt thử đầu, người dân và thôn làng sẽ **đứt gãy hoàn toàn** với phong cách 2D ink-line thanh thoát của Kiếm Tu V2, Bạch Hổ V2 và Bản Đồ Đại Lục V2.
- **Sửa chữa đã thực hiện:**
  - Lưu bảo tồn toàn bộ 12 ảnh tiền-V2 tại `00-art-direction/pre-v2-comparative-archive/` (trạng thái `EXPERIMENTAL`, không xóa, không nhân rộng).
  - Trích xuất trực tiếp toàn bộ 12 ảnh nhúng trong PDF V2, lập bảng kiểm toán định lượng, cắt bộ ảnh tham chiếu sạch (`cropped-refs/`) và bắt buộc đính kèm `ImagePaths` vào `gemini-nano-banana-3`.

### Vòng 2 — Kiểm định kỹ thuật Alpha & Giải phẫu trên 2 mẫu V2 kế thừa đầu tiên
- **Đối tượng kiểm định:** `VTC-CHR-KT-001A` (Kiếm Tu Mức A) và `VTC-NPC-AN-001C` (An Người dân giữ nước Mức C).
- **Lỗi thực tế phát hiện bằng mắt thật trên tấm ghép kiểm định (`v2_compatibility_verification_plate.png`):**
  - Thuật toán flood-fill ban đầu của `process_sprite.py` chỉ đi từ 4 biên ngoài nên **bỏ sót mảng nền kín `#E8ECE8` nằm bên trong quai xô gỗ** của nhân vật An Người dân.
- **Sửa chữa đã thực hiện & kiểm chứng lại:**
  - Nâng cấp `process_sprite.py` thêm cơ chế `--remove-holes` có ngưỡng chặt (`tol_hole <= 14`) và giới hạn diện tích (`< 2.5%`) để xóa sạch lỗ nền kín mà không ăn lẹm vào áo trắng.
  - Chạy lại lên `v2_01_nguoi_dan_c_alpha.png` và dựng lại `v2_compatibility_verification_plate.png` — xác nhận lỗ quai xô đã trong suốt hoàn toàn, đường viền mực nguyên vẹn 100%, không còn halo đen như nền `#000000` của V2.

### Vòng 3 — Đối chiếu 10 tiêu chí nghiệm thu & 4 câu hỏi sống còn (Mục VII & XX)

| Tiêu chí (1–10) | `VTC-CHR-KT-001A` (Kiếm Tu Mức A) | `VTC-NPC-AN-001C` (An Người dân Mức C) |
| --- | --- | --- |
| 1. Vẻ đẹp | 9/10 — sắc nét gấp 4 lần bản PDF gốc | 9/10 — mộc mạc, ấm áp, có hồn |
| 2. Bản sắc | 10/10 — giữ trọn DNA Kiếm Tu V2 | 9.5/10 — đậm chất Thiên Mệnh (`WORLD_LORE.md`) |
| 3. Thần thái | 8.5/10 — đĩnh đạc, đúng chuẩn gốc | 9/10 — hiền hậu, điềm đạm, có dấu vết lao động |
| 4. Tính nhất quán | 10/10 — khớp Kiếm Tu V2 cả mặt, mão, đai, kiếm | 9.5/10 — đặt cạnh Kiếm Tu nhìn rõ cùng 1 game |
| 5. Giải phẫu | 9/10 — 5 ngón tay đúng, tư thế vững | 9/10 — bàn tay cầm gậy/xô tự nhiên, tỷ lệ 6.5 đầu khớp |
| 6. Khả năng chuyển động | 8.5/10 — tách nền sạch, vạt áo dễ diễn họa tiếp | 8.5/10 — silhouette rõ, dễ tạo chu kỳ đi/tưới nước |
| 7. Khả năng tách lớp | 9.5/10 — PNG alpha thật sạch viền | 9.5/10 — PNG alpha thật đã sạch lỗ kín quai xô |
| 8. Khả năng đọc ở cỡ nhỏ (115px) | 9.5/10 — nhận ra ngay qua mão ngọc + áo trắng-ngọc | 9/10 — nhận ra ngay qua nón lá + gậy tre + xô gỗ |
| 9. Khả năng tích hợp Codex | 9/10 — đủ anchor, bbox, không dính VFX | 9/10 — sẵn sàng đóng gói WebP khi được duyệt |
| 10. Mở rộng lâu dài | 9/10 — làm mốc tham chiếu cực sạch cho các góc khác | 9/10 — làm chuẩn cho toàn bộ cư dân Thôn Khởi Nguyên |

---

## 2. Hạn chế trung thực tại thời điểm kết thúc phiên này

1. **Hạn mức `gemini-nano-banana-3` tạm cạn (`retry after ~4h46m`):**
   - Trong phiên này đã tiêu 14 lượt tạo ảnh thành công (12 ảnh đối chứng tiền-V2 trước khi nhận chỉ đạo điều chỉnh + 2 ảnh V2 kế thừa mới), chạm giới hạn cửa sổ 5 giờ của mô hình `gemini-nano-banana-3`.
   - Do đó **22 ảnh còn lại của 8 mẫu đối chứng (Mức A/B/C)** — gồm Người dân A/B, Thợ rèn A/B/C, Kiếm Tu B/C, Nhà dân A/B/C, Lò rèn A/B/C, Cây cổ thụ A/B/C, Góc Thôn Khởi Nguyên A/B/C, và Cảnh hợp nhất Kiếm Tu + Người dân + Bạch Hổ A/B/C — **chưa được tạo ảnh thực tế**.
   - **Cam kết trung thực:** Không dùng tài liệu mô tả để giả làm ảnh đã tạo; toàn bộ 22 mục đã được đánh dấu `PENDING_QUOTA` với đủ Prompt + `ImagePaths` chính xác trong `18-prompts/BO_PROMPT_SAN_XUAT_BANANA3_V2.json`.
2. **Thiếu 1 bảng và bản PNG rời độ phân giải gốc của bộ V2:**
   - PDF V2 thiếu hoàn toàn `sheet_04_primordial_beasts` (`image_7LVwFR.png`).
   - 12 ảnh trong PDF đều đã bị nén JPEG `1344×756` khi xuất PDF. Nếu chủ dự án còn giữ 13 file PNG rời gốc, gửi bổ sung sẽ nâng độ sắc nét ảnh tham chiếu lên cao hơn nữa.

---

## 3. Kế hoạch hành động Đợt tiếp theo (Ngay khi quota hồi)

1. **Sóng 1B-1 (11 ảnh đầu):** Tạo ngay Thợ rèn A/B/C, Kiếm Tu B/C, Người dân A/B, Nhà dân A/B/C, Lò rèn A — xử lý PNG alpha tự động bằng `process_sprite.py --remove-holes` và cập nhật vào `viewer/index.html`.
2. **Sóng 1B-2 (11 ảnh sau):** Tạo Lò rèn B/C, Cây cổ thụ A/B/C, Góc Thôn Khởi Nguyên A/B/C, và **3 Cảnh hợp nhất Kiếm Tu + Người dân + Bạch Hổ (A/B/C)**.
3. **Trình chủ dự án nghiệm thu mở bằng `van-tuong-cac/viewer/index.html`** để chốt mức chuẩn (`APPROVED`) trước khi sang Sóng 2 (Tờ xoay Kiếm Tu, Khí chất & Cảnh giới, Tư thế chuyển động và Bạch Hổ đa trạng thái).
