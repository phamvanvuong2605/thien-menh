# ĐẠI BẢNG QUY HOẠCH KHO TÀI SẢN DÀI HẠN — VẠN TƯỢNG CÁC

**Mục tiêu:** Quy hoạch sản xuất có kiểm soát theo hạn mức thực tế của `gemini-nano-banana-3` (~10–14 ảnh mỗi cửa sổ 5 giờ), đảm bảo **không sản xuất hàng loạt khi mẫu chuẩn chưa được chủ dự án duyệt `APPROVED`**.

| Sóng | Phạm vi & Mục tiêu | Số lượng ảnh dự kiến | Điều kiện mở sóng | Đầu ra nghiệm thu |
| --- | --- | --- | --- | --- |
| **Sóng 1A (Đã thực thi)** | Kiểm toán 13 bảng V2, lập Art Bible kế thừa V2, dựng công cụ & pipeline PNG alpha, tạo 2 mẫu mở đường (`VTC-CHR-KT-001A` & `VTC-NPC-AN-001C`), ghép kiểm chứng thực tế trên nền V2. | 2 ảnh V2 kế thừa + 12 ảnh đối chứng cũ lưu bảo tồn | Hoàn tất trong phiên này | Tấm ghép `v2_compatibility_verification_plate.png`, công cụ `tools/`, thư viện HTML `viewer/index.html`. |
| **Sóng 1B (Ngay khi hồi quota sau ~4h46m)** | Chạy trọn **22 ảnh còn lại của 8 mẫu đối chứng (Mức A/B/C)**: Người dân (A, B), Thợ rèn (A, B, C), Kiếm Tu (B, C), Nhà dân (A, B, C), Lò rèn (A, B, C), Cây cổ thụ (A, B, C), Góc Thôn Khởi Nguyên (A, B, C), Cảnh hợp nhất Kiếm Tu + Người dân + Bạch Hổ (A, B, C). | 22 ảnh (chia 2 phiên Banana 3, mỗi phiên 11 ảnh) | Quota `gemini-nano-banana-3` hồi | Toàn bộ 8 mục đối chứng đủ 3 mức A/B/C; chủ dự án chốt 1 mức chuẩn (`APPROVED`). |
| **Sóng 2 (Nhân vật & Thần thú chuẩn)** | Hồ sơ xoay 4 góc Kiếm Tu + Chân dung + Chi tiết kiếm; Bộ thử nghiệm Khí chất & Cảnh giới 3 nhóm A/B/C (6–9 ảnh); 8 tư thế chìa khóa chuyển động Kiếm Tu riêng biệt (alpha thật); Bộ Bạch Hổ 6 trạng thái trọng yếu + Lãnh địa. | ~26 ảnh (chia 2–3 phiên) | Chủ dự án duyệt mẫu chuẩn Sóng 1B | Bộ nguồn đủ điều kiện dựng atlas thử nghiệm trong `combat-sandbox.html`. |
| **Sóng 3 (Thôn Khởi Nguyên & Cư dân)** | Phối cảnh Thôn Khởi Nguyên Ban Đêm; Tách 20 lớp địa hình–công trình–đạo cụ (Đình, Dược đường, Tửu quán, Giếng, Cầu, Đèn lồng, Trúc, Đá); Bộ NPC đầy đủ (Lão nhân, Trẻ em, Tạ Vân, Thương nhân Lâm, Dược sư, Người đọc sách, Tu sĩ sơ nhập/từng trải). | ~30 ảnh | Sóng 2 đạt kiểm định tỷ lệ & nhất quán | Toàn bộ Thôn Khởi Nguyên sống động theo giờ địa phương (ngày/đêm). |
| **Sóng 4 (Mở rộng thế giới & Tích hợp)** | Bổ sung bảng 04 bị thiếu của V2 (Tứ Đại Hung Thú + Tướng Liễu) vẽ tách từng thực thể; Công trình đặc hữu (Thiên Cơ, Tàng Kinh Các, Giáp Cốt Lục); Giao diện Sổ Hành Trình kế thừa `sheet_01_ui_hud`; Phương án riêng Thanh Long, Chu Tước, Huyền Vũ, Hoàng Lân. | ~25–35 ảnh | Sóng 3 tích hợp ổn định với Codex | Kho tài sản chuẩn hóa đầy đủ 22 thư mục `van-tuong-cac/`, sẵn sàng mở rộng nhiều năm. |

### Quy tắc kiểm soát trạng thái (Mục XVI)
- `REFERENCE`: Tài sản gốc V2 (`01-reference/v2-official-pack/`).
- `EXPERIMENTAL`: 12 ảnh đối chứng tiền-V2 (`00-art-direction/pre-v2-comparative-archive/`).
- `CANDIDATE`: Tài sản mới kế thừa V2 đã vượt kiểm định kỹ thuật & đối chiếu mắt thật (`VTC-CHR-KT-001A`, `VTC-NPC-AN-001C`).
- `APPROVED`: **CHỈ chủ dự án được quyền chuyển sang trạng thái này.**
- `INTEGRATED`: Đã đóng gói WebP và tích hợp vào nhánh phát triển cùng Codex.
- `REJECTED`: Bị loại sau phản biện nhưng vẫn giữ nhật ký lý do để không lặp lỗi.
