# ĐẠI ĐIỂN TU HÀNH THIÊN MỆNH *(Ứng Viên Nghiên Cứu · Vòng 4)*

> **Cảnh báo quản trị bắt buộc:** Bộ hồ sơ này đạt **Tầng 1 — Đã hoàn thành nghiên cứu** *(sau phản biện chéo độc lập 4 góc nhìn Vòng 4 & hiệu đính đồng bộ)* — **CHƯA mặc nhiên trở thành Thiên Luật hay tiêu chuẩn chính thức của Thiên Mệnh** khi chưa qua quyết định bằng văn bản của Vương và kiểm chứng thực địa trên người thật (Tầng 4–5).
> **Định vị nguồn sự thật (Chống phình nhận thức):** Thư mục `dai-dien-tu-hanh/` là **bộ tổng hợp hiện hành duy nhất của Vòng 4**; các bảng Vòng 1–3 ở gốc `docs/luyen-tam/` được **bảo lưu nguyên vẹn làm lưu trữ lịch sử đối chứng**, không phải đặc tả song song. **Đội kỹ thuật (Claude/Codex) chỉ cần đọc đúng 1 trang [`IMPLEMENTATION-BRIEF-GD0.md`](IMPLEMENTATION-BRIEF-GD0.md) (`<= 150 dòng`) để bắt đầu GĐ 0a!**
> **Tổng phụ trách nghiên cứu:** Gemini · **Nhánh:** `research/luyen-tam-vong-4` (kế thừa Vòng 3 `21b0f11` · đối chiếu trực tiếp PR #70, #73, #74, #76 và PR #77 *Truyền Đạo*).

---

## 1. BẢN ĐIỀU HÀNH NGẮN CHO VƯƠNG — 5 QUYẾT ĐỊNH CẦN DUYỆT THỰC SỰ

Thay vì yêu cầu Vương duyệt từng chi tiết nghiên cứu, toàn bộ Vòng 4 hội tụ về **5 quyết định quản trị cốt lõi** để phá điểm tắc Tầng 1 và đưa Lát cắt Ngày 1 ra thử nghiệm người thật trong 1–2 tuần:

1. **Duyệt `GĐ 0a` Cực Gọn + Phương Án Tương Thích `game/realms.js` ([`SP-10`](SP-10-lo-trinh-hien-thuc-hoa.md) & [`IMPLEMENTATION-BRIEF-GD0.md`](IMPLEMENTATION-BRIEF-GD0.md)):**
   - Cho phép Claude (chủ sở hữu duy nhất `game/storage.js`, nối tiếp PR #71) triển khai **3 việc cốt lõi của `GĐ 0a`**: *(i) gỡ đủ 5 chốt chặn Ngày 1 trong `game/tu-hanh.js` (giữ `on-co` đã có `tool: spacing`); (ii) cửa 1 chạm `<= 30s` (`0A → Ấn Dưỡng Thương / 0B → Đề mồi 5p / Đã có việc → Khế Ước Tuần Nếu–Thì + Khoảng Lắng 6h/qua đêm`); (iii) Đèn Tĩnh Thất 3 chế độ nhịp sống tại `shrine` (vốn đã mở sẵn Ngày 1 ở `ui/app.js:471`!)*. Đẩy nâng cấp `tu-van` (`tool: none`, cần migration `e.tool` > 160 ký tự), Bảng 4 Câu và RPL sang **`GĐ 0b`** sau khi 0a sống sót Tầng 4!
   - **Quyết định kèm theo về `game/realms.js` (`Luyện Khí 145 tu vi` đang sống trên `main`):** Chọn **Phương án A (khuyến nghị cho GĐ 0a–0b)** — giữ nguyên `state.realm` cũ không phá save trong khi chạy lớp `Tu Hành Đời Thực` song song — hay **Phương án B** chuyển đổi sớm sang `Luyện Thể`?
2. **Duyệt Quy tắc Phân Lớp UX của Readiness Gates (`LT-30` & [`SP-07`](SP-07-hop-nhat-luyen-tam-truyen-dao.md)):** Tách rạch ròi **Sổ Dấu Ấn Đời Thực (*Giáp Cốt Lục* — luôn mở 100%, dấu ấn *"Tự chứng ngoài cõi"*, không bị Gate chặn)** khỏi **Mạch Dẫn Đạo Thôn Khởi Nguyên (chịu *System Readiness Gate*)**. Người RPL cao hơn bậc app đang mở được bỏ qua tân thủ nhưng không nhảy cóc cấp dẫn đạo chưa mở.
3. **Duyệt Khung Cảnh Giới Vòng 4, Lớp 2 Năm Trạng Thái & Thước Đo Kép ([`SP-01`](SP-01-dai-bang-tieu-chuan-canh-gioi-v4.md), [`SP-02`](SP-02-khoang-cach-va-muc-no-luc.md), [`SP-03`](SP-03-dao-chung-va-dao-rieng.md)):**
   - Mở nghiên cứu xuyên suốt 7 cảnh giới với **2 nhánh bình đẳng ở Kim Đan (*Sáng tạo Pro-c* / *Độ tin cậy cực hạn*) & Nguyên Anh (*Thể chế–Trường phái* / *Nền tảng Tri thức Độc lập*)**; giữ đóng băng cấp ấn tự động từ Kim Đan+.
   - Thêm **Trạng thái #5 Trung tính ở Lớp 2 (`Chưa đối chiếu gần đây`)** chống "Zombie `Sung mãn`" + 3 chốt khóa nộp chứng cứ ngoài app (cấm sprint 7 ngày rửa chuỗi Trúc Cơ!); chốt **Kỳ Đổi Cốt = `4–6 tuần` VÀ `>= 12–18 buổi`** `[Tham số tạm]`; áp **Thước Đo Kép Đa Sóng** (`T0→T_mid→T1` × Rubric T3) và **RPL 4 chốt khóa** (định vị tạm Ngày 1, xác nhận sau 1 chu kỳ thật, đường ẩn danh NDA).
4. **Duyệt Kiến Trúc Cốt Đạo Khớp Mã Nguồn ([`SP-08`](SP-08-kien-truc-cong-trinh-npc-dan-dao.md)):** Giữ `forge` (Thể Đạo), công nhận cặp `Đào ↔ Lâm` & `Tạ Vân ↔ An`, **bổ sung đường dự phòng Linh Thụ/An cho lỗi `Tạ Vân` missable (3/4 nhánh `stream`)**, bảo lưu ngoại lệ đọc nguyên văn của `echoFor()`, tách chức năng chiến khí của `market`/`forge`/`shrine` sang tab phụ/khu ngoại vi sau này, và chỉ bật *Thiên Cơ Trực Ngôn Opt-in* sau *Vietnamese cold-reader test*.
5. **Duyệt Thang Thực Địa Tầng 4 → 5a Feasibility Pilot (`$0`) → 5b RCT Đủ Công Suất ([`SP-09`](SP-09-tieu-chuan-nghiem-thu-va-bac-bo.md)):** Chấp thuận định vị đúng Tầng 5a (`$0`, $N=20\text{--}40$, **Multiple-Baseline / Waitlist Feasibility Pilot** `30–60n` cho Luyện Thể & độ tin cậy thước đo) tách khỏi Tầng 5b (RCT đa nhánh đủ công suất `n >= 175–350/nhánh` phân tích cuối, ITT + MNAR, chấm mù + *Blinded Observer* + thang tác dụng phụ chuẩn hóa) — và xác nhận thời điểm cho phép thử Tầng 4 trên `5–10` người thật!

---

## 2. Mục Lục Trọn Bộ 10 Sản Phẩm Bàn Giao (`SP-01` → `SP-10`), Đơn Hàng `GĐ 0a` & 7 Đại Đề Tài (`LT-24` → `LT-30`)

| Mã | Tài liệu trong Đại điển | Liên kết hồ sơ nghiên cứu gốc | Trọng tâm cốt lõi |
| :-: | :--- | :--- | :--- |
| **BRIEF** | **[`IMPLEMENTATION-BRIEF-GD0.md`](IMPLEMENTATION-BRIEF-GD0.md)** | `SP-08` · `SP-09` · `SP-10` | **Đơn hàng thực thi duy nhất `<= 150 dòng` cho Claude & Codex triển khai `GĐ 0a`** |
| **SP-01** | [`SP-01-dai-bang-tieu-chuan-canh-gioi-v4.md`](SP-01-dai-bang-tieu-chuan-canh-gioi-v4.md) | [`LT-25`](../LT-25/ban-chat-va-khoang-cach-canh-gioi-v4.md) | Đại bảng 11 cột Vòng 4, Kim Đan/Nguyên Anh 2 nhánh bình đẳng, Lớp 2 năm trạng thái + 3 chốt khóa |
| **SP-02** | [`SP-02-khoang-cach-va-muc-no-luc.md`](SP-02-khoang-cach-va-muc-no-luc.md) | [`LT-25`](../LT-25/ban-chat-va-khoang-cach-canh-gioi-v4.md) · [`LT-27`](../LT-27/he-so-no-luc-noi-luc-va-nang-luc.md) | Khoảng cách Lượng/Chất, Thước Đo Kép Đa Sóng, 4 chỉ báo nỗ lực chống Goodhart & thẩm định `×2/×10/×50` |
| **SP-03** | [`SP-03-dao-chung-va-dao-rieng.md`](SP-03-dao-chung-va-dao-rieng.md) | [`LT-26`](../LT-26/van-dao-quy-tong-dao-chung-dao-rieng.md) | 6 trụ Đạo Chung × 6+ miền cân chuẩn độ nghiêm + Ma trận **5 tầng chứng thực (`A · B1 · B2 · C · D`)** + RPL 4 chốt |
| **SP-04** | [`SP-04-dai-dien-phuong-phap-tu-luyen.md`](SP-04-dai-dien-phuong-phap-tu-luyen.md) | [`LT-28`](../LT-28/dai-dien-phuong-phap-tu-luyen.md) | 18 phương diện × 9 thành phần hành động + trần `<= 2–3` cơ chế/tuần + sàng lọc `PC-PTSD-5` + công bằng ca 12h |
| **SP-05** | [`SP-05-sau-chuong-trinh-tu-luyen.md`](SP-05-sau-chuong-trinh-tu-luyen.md) | [`LT-28`](../LT-28/dai-dien-phuong-phap-tu-luyen.md) · [`LT-26`](../LT-26/van-dao-quy-tong-dao-chung-dao-rieng.md) | 6 chương trình đủ **9 mắt xích tường minh** (Ngày 1 ĐÚNG `<= 5p`!), gồm trắng tay, RPL NDA & ca 12h/2 việc |
| **SP-06** | [`SP-06-ban-do-tri-thuc-va-dieu-kien.md`](SP-06-ban-do-tri-thuc-va-dieu-kien.md) | [`LT-24`](../LT-24/ban-chat-con-nguoi-phi-thuong.md) · `TD-02/03/07` | 6 tầng tri thức, 14 lĩnh vực, 3 luật tiên quyết cứng & **Thang Phản Hồi 4 Bậc `$0`** cho người ngoài IT tại VN |
| **SP-07** | [`SP-07-hop-nhat-luyen-tam-truyen-dao.md`](SP-07-hop-nhat-luyen-tam-truyen-dao.md) | [`LT-30`](../LT-30/hop-nhat-luyen-tam-va-truyen-dao.md) · PR #77 | Ma trận 1–1 Tiêu chuẩn người tu luyện ↔ Năng lực dẫn đạo & Readiness Gates phân lớp UX |
| **SP-08** | [`SP-08-kien-truc-cong-trinh-npc-dan-dao.md`](SP-08-kien-truc-cong-trinh-npc-dan-dao.md) | [`LT-30`](../LT-30/hop-nhat-luyen-tam-va-truyen-dao.md) · `ui/world/layout.js` | Kiến trúc công trình/NPC khớp 100% mã nguồn JS (`elder/board`, `shrine` mở sẵn, đường dự phòng `Tạ Vân`) |
| **SP-09** | [`SP-09-tieu-chuan-nghiem-thu-va-bac-bo.md`](SP-09-tieu-chuan-nghiem-thu-va-bac-bo.md) | [`LT-29`](../LT-29/noi-luc-chuyen-hoa-khi-chat-than-van.md) · `HO-SO` · `TD-09` | Thang Tầng 0–6 (5a Feasibility Pilot vs 5b RCT đủ công suất), 14 bất biến theo giai đoạn, theo dõi dọc + tác dụng phụ |
| **SP-10** | [`SP-10-lo-trinh-hien-thuc-hoa.md`](SP-10-lo-trinh-hien-thuc-hoa.md) | [`LT-30`](../LT-30/hop-nhat-luyen-tam-va-truyen-dao.md) · `ROADMAP` | Lộ trình 6 chặng (`GĐ 0a → GĐ 0b → GĐ 1–4`) & gói bàn giao Claude / Codex / Max–Astra / Gemini |

---

## 3. Nhật Ký Thay Đổi & Tự Sửa Sai Qua 4 Phiên Bản (`v1 → v2 → v3 → v4`)

| Phiên bản (PR) | Bước tiến cốt lõi | Sai lầm / Điểm yếu được chính dự án tự phát hiện & hiệu đính thẳng |
|---|---|---|
| **v1 · G-07 (PR #70)** | Đặt móng Phép thử Luyện Khí 4 cửa nghiêm, đối chứng thực chiến ứng dụng quản lý thời gian. | Chưa giải quyết độ nặng UX hằng ngày; một số ngưỡng (`>=85%`, `52h/tuần`) chưa hiệu chuẩn thực địa. |
| **v2 · Vòng 1 & Vòng 2 (PR #73, PR #74)** | Xây kho chứng cứ `E-01..E-23`, Bảng Tiêu Chuẩn Thống Nhất 18×8, Hợp đồng 3 Lớp, Pha 0A, công bằng ca kíp. | Vòng 1 mô phỏng thiên lệch & vô tình hạ chuẩn 4 cửa (tự kiểm toán sửa ở Vòng 2 `DOI-CHUNG`); Vòng 2 mới dừng ở Luyện Khí. |
| **v3 · Vòng 3 (PR #76)** | Mở rộng 7 cảnh giới (`LT-17..LT-23`), tách 10 đại lượng kiểm định `×2/×10/×50`, 18 phương pháp & 5 hành trình, khớp `ui/world/layout.js`, thang Tầng 0–6. | Vòng 4 hiệu đính 4 điểm: mở lại nghiên cứu Kim Đan+; bổ sung Chuẩn tham chiếu miền chặn chọn `T0` thấp; bỏ quy kết thiếu dữ liệu app ở Lớp 2; tách Tầng 5a/5b & hợp nhất PR #77. |
| **v4 · Vòng 4 (Nhánh hiện tại · Tầng 1)** | **Đại điển Tu hành Thiên Mệnh (`SP-01..SP-10` + `LT-24..LT-30` + `IMPLEMENTATION-BRIEF-GD0`)** sau **4 phiên phản biện độc lập** (Phương pháp luận · Tiêu chuẩn cảnh giới · Sư phạm & công bằng · Kiến trúc & mã nguồn thật). | **4 nhóm lỗi lớn bị chính 4 chuyên gia phản biện Vòng 4 bắt tại trận và sửa sạch trước bàn giao** *(ghi đầy đủ tại [`../DECISIONS.md`](../DECISIONS.md) Phần F)*: (1) Lỗi thống kê `Stieger 2021` (1m RCT vs 3m/6m không đối chứng, Gelman & Stern, không làm mù), `Macnamara 2019` (giờ tuần vs tích lũy), `Ullén` ($rGE$), `Bloom 1985`, ABAB sai cho kỹ năng bất khả nghịch & thiếu công suất Tầng 5a/5b; (2) Thiên lệch nghề nghiệp ở Kim Đan/Nguyên Anh, Zombie `Sung mãn`, kẽ hở RPL 7 ngày, mất cân chuẩn 6 miền & gộp `Tầng B`; (3) Lỗi *Expertise Reversal* M7, bất công chuỗi ngủ ca 12h M1, thiếu `PC-PTSD-5` M9, Cold-Start/Anchor Sleep ở CT #6, quá tải Ngày 1 & 9 mắt xích ở `SP-05`; (4) **6 lỗi mã nguồn thật** (`shrine` đã mở sẵn ở `ui/app.js:471`, `on-co` đã có `tool: spacing` còn `hoi-dau` là `tool: none`, thiếu 4 chốt chặn `tu-hanh.js` + `e.tool` 160 ký tự, `Tạ Vân` missable 3/4 nhánh, bỏ sót `game/realms.js` `145 tu vi`, và phình scope GĐ 0). |

---

## 4. Tóm Tắt Đối Chiếu Bất Đồng Với Truyền Đạo (PR #77) & Những Điểm Còn Mở

1. **Readiness Gates vs Thành tựu ngoài đời:** *Đã hòa giải:* Tách *Sổ Dấu Ấn Đời Thực ("Tự chứng ngoài cõi")* khỏi *Mạch Dẫn Đạo Thôn Khởi Nguyên* (`SP-07`).
2. **Vai trò `market` / `forge` / `shrine` & không gian làng:** *Đã hòa giải:* Giữ cặp `Đào ↔ Lâm`, gom hậu cần chiến đấu (`market`/`forge`/`shrine`) sang tab phụ & khu ngoại vi sau này mà không phá `ui/world/layout.js` (`SP-08`).
3. **Chủ sở hữu mã nguồn (`PR #71` vs `lab/truyen-dao/`) & `game/realms.js`:** *Đã chốt đề xuất:* Claude giữ duy nhất schema `game/storage.js`; `lab/truyen-dao/` giữ làm tham khảo; trình Vương chọn Phương án A/B xử lý `game/realms.js` (`LT-30` §2.3).
4. **Mốc dừng lỗ *Kỳ Đổi Cốt*:** *Thống nhất:* **`4–6 tuần` VÀ `>= 12–18 buổi`** `[Tham số tạm]`.
5. **Tầng 5a/5b:** *Thống nhất có hiệu chỉnh công suất:* 5a = **Multiple-Baseline / Waitlist Feasibility Pilot** (`$0`); 5b = **RCT đủ công suất** (`n >= 175–350/nhánh` phân tích cuối) (`SP-09`).
6. **2 điểm còn mở chờ thực nghiệm (không tự đóng trên giấy):** *(a)* Ranh giới ngôn từ giữa *Thiên Cơ Trực Ngôn Opt-in (`TDD-05`)* và *Văn phong Tĩnh lặng (`INV-03`)* → phân xử bằng *Vietnamese cold-reader test*; *(b)* Mức độ giá trị thực tế của Chế độ A (`$0` ngoại tuyến) cho người tự học đơn độc ngoài ngành IT so với ghi chú thường + AI miễn phí → kiểm định trực tiếp tại Tầng 4/5a.
