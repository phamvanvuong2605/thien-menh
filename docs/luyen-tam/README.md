# THIÊN MỆNH — LUYỆN TÂM · 煉心 (GIAI ĐOẠN II · KHO TRI THỨC VÒNG 1 → VÒNG 4)

**Tổng phụ trách nghiên cứu:** Gemini
**Nhánh Vòng 4:** `research/luyen-tam-vong-4` (tách từ mốc Vòng 3 `research/luyen-tam-vong-3` @ `21b0f11`, nền `origin/main` @ `8b89d65`)
**Các mốc đối chứng được bảo lưu nguyên vẹn 100%:**
- **Giai đoạn I (G-07):** `gemini/g-07-mot-ngay` @ `c75e228` (PR #70)
- **Giai đoạn II · Vòng 1:** `research/luyen-tam-02` @ `426be93` (PR #73)
- **Giai đoạn II · Vòng 2:** `research/luyen-tam-vong-2` @ `a2e6ece` (PR #74)
- **Giai đoạn II · Vòng 3:** `research/luyen-tam-vong-3` @ `21b0f11` (PR #76)
- **Đối chiếu song song:** `research/truyen-dao-01` @ `71c22d0` (PR #77 — *Truyền Đạo Đợt 1*)

**Nguyên tắc tối cao:** *Lấy sự phát triển thực chất của con người làm mục đích, lấy khoa học làm nền tảng, lấy thực chứng làm căn cứ và lấy hiệu quả làm thước đo — không bị chi phối bởi cảm tính của bất kỳ cá nhân hay AI nào.*

---

## 1. ĐIỂM VÀO HIỆN HÀNH CỦA VÒNG 4 — ĐẠI ĐIỂN TU HÀNH THIÊN MỆNH (Tầng 1 · Đã Qua Phản Biện Chéo 4 Vai Trò & Kiểm Toán Mã Nguồn)

- **Bản Điều Hành Ngắn cho Vương (5 quyết định) & Mục lục trọn bộ `SP-01..SP-10`:** **[`dai-dien-tu-hanh/README.md`](dai-dien-tu-hanh/README.md)**
- **Đơn hàng thực thi duy nhất `<= 150 dòng` cho Claude & Codex (`GĐ 0a`):** **[`dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md`](dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md)**

| Bộ tài liệu Vòng 4 | Đường dẫn | Nội dung cốt lõi |
|---|---|---|
| **ĐẠI ĐIỂN TU HÀNH (`SP-01` → `SP-10`)** | [`dai-dien-tu-hanh/`](dai-dien-tu-hanh/README.md) | 10 sản phẩm tổng hợp thống nhất: Đại bảng cảnh giới V4 (Kim Đan/Nguyên Anh 2 nhánh bình đẳng, Lớp 2 năm trạng thái), Thước Đo Kép Đa Sóng & `×2/×10/×50`, Đạo chung × Đạo riêng 6+ miền & 5 tầng chứng thực (`A·B1·B2·C·D`), 18 phương pháp × 9 thành phần (trần `<=2–3` cơ chế/tuần + `PC-PTSD-5`), 6 chương trình đủ 9 mắt xích (Ngày 1 `<=5p`), Thang Phản hồi 4 Bậc `$0`, Ma trận 1–1 Luyện Tâm × Truyền Đạo, Kiến trúc NPC khớp 100% mã nguồn JS, Thang nghiệm thu Tầng 0–6 (5a Feasibility vs 5b RCT đủ công suất) & Lộ trình `GĐ 0a → GĐ 4`. |
| **7 Đại Đề Tài (`LT-24` → `LT-30`)** | [`LT-24`](LT-24/ban-chat-con-nguoi-phi-thuong.md) · [`LT-25`](LT-25/ban-chat-va-khoang-cach-canh-gioi-v4.md) · [`LT-26`](LT-26/van-dao-quy-tong-dao-chung-dao-rieng.md) · [`LT-27`](LT-27/he-so-no-luc-noi-luc-va-nang-luc.md) · [`LT-28`](LT-28/dai-dien-phuong-phap-tu-luyen.md) · [`LT-29`](LT-29/noi-luc-chuyen-hoa-khi-chat-than-van.md) · [`LT-30`](LT-30/hop-nhat-luyen-tam-va-truyen-dao.md) | 7 hồ sơ chuyên sâu nền tảng cho Đại điển, bao gồm phân tích toàn văn `Macnamara & Maitra (2019)` và `Stieger et al. (2021 PNAS)` kèm kiểm soát thiết kế & phản chứng đầy đủ. |

---

## 2. Cấu Trúc Sổ Quản Trị & Kho Lưu Trữ Lịch Sử (Vòng 1 → Vòng 3 Bảo Lưu Nguyên Vẹn)

| Tài liệu | Vai trò | Nội dung chính |
|---|---|---|
| [`RESEARCH-MAP.md`](RESEARCH-MAP.md) · [`EVIDENCE.md`](EVIDENCE.md) · [`DECISIONS.md`](DECISIONS.md) · [`OPEN-QUESTIONS.md`](OPEN-QUESTIONS.md) | **Sổ quản trị sống (Vòng 1–4)** | Bản đồ 30 nhánh; **33 cụm chứng cứ thực nghiệm `E-01..E-33`** (chuẩn hóa 3 nhãn đọc nguồn + phản chứng + điều kiện bác bỏ); biên bản **13 phiên phản biện độc lập** (2 V1 + 3 V2 + 4 V3 + 4 V4) & **24 quyết định `D-01..D-24`**; câu hỏi mở & điều phối 4 đội. |
| [`DAI-BANG-CANH-GIOI.md`](DAI-BANG-CANH-GIOI.md) · [`BANG-KHOANG-CACH-CANH-GIOI.md`](BANG-KHOANG-CACH-CANH-GIOI.md) · [`BANG-PHUONG-PHAP-TU-LUYEN.md`](BANG-PHUONG-PHAP-TU-LUYEN.md) · [`BANG-HE-SO-NO-LUC-VA-NANG-LUC.md`](BANG-HE-SO-NO-LUC-VA-NANG-LUC.md) · [`HO-SO-TIEU-CHUAN-NGHIEM-THU.md`](HO-SO-TIEU-CHUAN-NGHIEM-THU.md) | *Lưu trữ lịch sử Vòng 3 (bảo lưu nguyên vẹn)* | 5 bảng bàn giao Vòng 3 — giữ nguyên không ghi đè để đối chiếu phiên bản với `SP-01..SP-10` Vòng 4. |
| [`BANG-TIEU-CHUAN-THONG-NHAT.md`](BANG-TIEU-CHUAN-THONG-NHAT.md) · [`DOI-CHUNG-G07-V1-VS-V2.md`](DOI-CHUNG-G07-V1-VS-V2.md) | *Lưu trữ lịch sử Vòng 2 (bảo lưu nguyên vẹn)* | Bảng 18×8 Vòng 2 & kiểm toán đối chứng G-07 v1 vs LT-05 v2. |
| `LT-01/` → `LT-23/` · [`PRODUCT-APPLICATIONS.md`](PRODUCT-APPLICATIONS.md) · [`EXPERIMENTS.md`](EXPERIMENTS.md) | *Kho hồ sơ nền Vòng 1–3* | 23 hồ sơ chuyên đề nền tảng, 6 cơ chế `PA-01..PA-06` và bất biến nền `INV-01..08`. |

---

## 3. Tóm Tắt Bước Chuyển Tiếp Quan Trọng Nhất Sau Vòng 4

Toàn bộ công trình nghiên cứu đã đạt **Tầng 1** và vượt qua **13 phiên phản biện độc lập** (trong đó 4 phiên Vòng 4 đã bắt và sửa sạch các lỗi thống kê `Stieger 2021`/`Macnamara 2019`/công suất Tầng 5a–5b, thiên lệch nghề nghiệp Kim Đan/Nguyên Anh, lỗi an toàn lâm sàng `PC-PTSD-5`/ca kíp 12h, và **6 lỗi mã nguồn JS thật**). **Bước đi giá trị nhất lúc này không phải viết thêm báo cáo**, mà là Vương phê duyệt 5 quyết định tại [`dai-dien-tu-hanh/README.md`](dai-dien-tu-hanh/README.md) để Claude & Codex thực thi **`GĐ 0a`** ([`IMPLEMENTATION-BRIEF-GD0.md`](dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md)) và chạm **Tầng 4 (5–10 người thật)** trong 1–2 tuần.
