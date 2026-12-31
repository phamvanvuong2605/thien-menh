# VẠN TƯỢNG CÁC 01 · 萬象閣 — Kho Tài Sản Mỹ Thuật Số Thiên Mệnh

Kho lưu trữ, nghiên cứu và sản xuất tài sản mỹ thuật độc lập trên nhánh `van-tuong-cac/01-foundation` (không sửa mã nguồn sản phẩm thuộc phạm vi Codex và không gộp `main`).

## Cách xem nhanh trên PC
Mở trực tiếp tệp **`viewer/index.html`** bằng trình duyệt bất kỳ trên PC (chạy 100% ngoại tuyến qua `file://`, không cần chạy server):
- Lọc theo nhóm tài sản và trạng thái (`CANDIDATE`, `REFERENCE`, `EXPERIMENTAL`).
- Phóng to soi chi tiết (60%–240%), chuyển nhanh giữa bản gốc (`originals/`) và PNG alpha (`processed/`), đổi nền kiểm tra alpha (Caro / Tối / Sáng / Cỏ V2).
- So sánh song song 2 phiên bản (`Side-by-Side`).
- Đọc đầy đủ 18 trường metadata, ảnh tham chiếu `ImagePaths` và prompt sản xuất.

## Danh mục tài liệu cốt lõi Đợt 1
- **Kiểm toán 13 bảng V2 & Kho hiện hành:** `20-quality-review/v2-audit/DAI_BANG_KIEM_TOAN_V2.md` (+ dữ liệu định lượng JSON).
- **ART BIBLE Thiên Mệnh (Kế thừa V2):** `00-art-direction/ART_BIBLE_THIEN_MENH_V2_INHERITED.md`.
- **Hồ sơ Thiết kế Hệ thống (Kiếm Tu · Cảnh giới · Bạch Hổ · Thôn Khởi Nguyên · Công trình đặc hữu):** `19-manifests/HO_SO_THIET_KE_HE_THONG_V2.md`.
- **Đại bảng Quy hoạch Kho Tài sản 4 Sóng:** `19-manifests/DAI_BANG_QUY_HOACH_KHO_TAI_SAN.md`.
- **Bộ Prompt & `ImagePaths` chuẩn `gemini-nano-banana-3` (22 ảnh đối chứng còn lại):** `18-prompts/BO_PROMPT_SAN_XUAT_BANANA3_V2.json`.
- **Hồ sơ Bàn giao Kỹ thuật cho Codex:** `21-codex-handover/HO_SO_BAN_GIAO_CODEX.md`.
- **Báo cáo Phản biện 3 Vòng, Hạn chế & Kế hoạch Đợt tiếp theo:** `20-quality-review/BAO_CAO_PHAN_BIEN_VA_KE_HOACH.md`.
- **Công cụ quản lý & xử lý:** `tools/audit_assets.py`, `tools/process_sprite.py`, `tools/manifest_manager.py`.
