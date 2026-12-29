# RESEARCH-MAP · Bản Đồ Toàn Công Trình Truyền Đạo · 傳道

> **Vị trí trong hệ sinh thái Thiên Mệnh:** Chạy song song và đối xứng hoàn hảo với **Luyện Tâm · 煉心 (Giai đoạn II · Vòng 3, PR #76)**.
> - *Luyện Tâm* giải câu hỏi: **"Người tu luyện phải đạt chuẩn gì và làm sao không tự lừa dối?"**
> - *Truyền Đạo* giải câu hỏi: **"Thiên Mệnh phải sở hữu tri thức, phương pháp, danh sư, nguồn lực và năng lực gì để thực sự dẫn được con người đạt tới những chuẩn ấy?"**

---

## 1. Bản đồ 10 nhánh trọng tâm (`TD-01..TD-10`) & Chuyên đề mở rộng tích hợp (`TD-11`)

| Mã nhánh | Tên nhánh | Hồ sơ chi tiết | Sản phẩm bàn giao gắn liền | Trạng thái hiện tại (Thang Tầng 0–6) |
| :-: | :--- | :--- | :--- | :--- |
| **TD-01** | Tổng kiểm năng lực hiện tại của Thiên Mệnh | [TD-01-tong-kiem-nang-luc-hien-tai.md](TD-01-tong-kiem-nang-luc-hien-tai.md) | **SPBG 4:** Bảng khoảng cách năng lực 6 trạng thái + Kiểm toán 8 tình huống & trải nghiệm trực tiếp `main` | **Tầng 1** *(đã kiểm mã + chạy test + trải nghiệm trình duyệt)* |
| **TD-02** | Đại bản đồ tri thức phát triển con người | [TD-02-dai-ban-do-tri-thuc.md](TD-02-dai-ban-do-tri-thuc.md) | **SPBG 2:** Đại bản đồ 6 tầng × 14 lĩnh vực + Đồ thị tiên quyết + Ma trận đòn bẩy | **Tầng 1** |
| **TD-03** | Tàng Kinh Các · Kiến trúc kho tri thức | [TD-03-tang-kinh-cac-kien-truc.md](TD-03-tang-kinh-cac-kien-truc.md) | Kiến trúc 4 lớp, Schema JSON kế thừa đa thế hệ AI, TCO ngoại tuyến/trực tuyến, bản quyền & phản biện LLM | **Tầng 1** *(có bản mini chạy thực trong `lab/truyen-dao/`)* |
| **TD-04** | Nghệ thuật truyền thụ và lĩnh hội | [TD-04-nghe-thuat-truyen-thu.md](TD-04-nghe-thuat-truyen-thu.md) | Chuỗi 7 bậc + Đánh giá thực chứng 11 phương pháp + 11 ví dụ ứng dụng Thiên Mệnh | **Tầng 1** *(cài đặt vòng 6 bước trong `lab/truyen-dao/`)* |
| **TD-05** | Tri Nhân và cá nhân hóa con đường phát triển | [TD-05-tri-nhan-va-ca-nhan-hoa.md](TD-05-tri-nhan-va-ca-nhan-hoa.md) | 10 trục Tri Nhân + 3 tầng nhận thức luận + 5 cơ chế *Unknown Unknowns* + Phản biện 2 chiều | **Tầng 1** *(cài đặt động cơ bác bỏ/điều chỉnh trong `lab/truyen-dao/`)* |
| **TD-06** | Danh sư, NPC và truyền thừa | [TD-06-danh-su-npc-truyen-thua.md](TD-06-danh-su-npc-truyen-thua.md) | **SPBG 3:** Bảng kiến trúc công trình & NPC + 7 chiều Danh sư + 8 mô hình truyền thừa chuẩn Văn Đạo | **Tầng 1** *(đối chiếu tọa độ thực `ui/world/layout.js`)* |
| **TD-07** | Nguồn lực và điều kiện tạo nên thành tựu | [TD-07-nguon-luc-va-dieu-kien.md](TD-07-nguon-luc-va-dieu-kien.md) | Ma trận 12 nguồn lực × 4 vòng tròn năng lực + Bảng kiểm nguồn lực 4 câu chống đổ lỗi cá nhân | **Tầng 1** *(tích hợp trong `lab/truyen-dao/`)* |
| **TD-08** | Hành trình đồng hành từ ngày đầu tiên | [TD-08-hanh-trinh-dong-hanh.md](TD-08-hanh-trinh-dong-hanh.md) | Khung nghiên cứu 9 mốc (5 phút → 5 năm) cho cả Nhánh A (Người mới) & Nhánh B (Chuyên gia RPL) | **Tầng 1** *(khung giả thuyết, chưa kiểm chứng dọc)* |
| **TD-09** | Tiêu chuẩn nghiệm thu năng lực dẫn đạo | [TD-09-tieu-chuan-nghiem-thu-dan-dao.md](TD-09-tieu-chuan-nghiem-thu-dan-dao.md) | *System Readiness Gates* theo cảnh giới + Thiết kế kiểm chứng 2 bậc Tầng 5a/5b + Điều kiện bác bỏ | **Tầng 1** |
| **TD-10** | Giới hạn, điểm mù và phản biện toàn diện | [TD-10-gioi-han-diem-mu-phan-bien.md](TD-10-gioi-han-diem-mu-phan-bien.md) | 10 nguy cơ cốt tử + Pre-Mortem 5 kịch bản thất bại + 4 điểm mù cấp dự án chưa được nêu | **Tầng 1** |
| **TD-11** *(Chuyên đề tích hợp theo Mục VII)* | **Hòa giải 3 tầng Tự chủ & An toàn Pháp lý – Tâm lý (*Epistemic Sovereignty & Duty of Care*)** | Tích hợp tại `TD-05` §1, `TD-10` §3 & `DECISIONS.md` (`TDD-05`, `TDD-13`) | Giải quyết căng thẳng `GAME_VISION` (09/12) ↔ `TN2` (17/12) ↔ `Lập Đạo` (28/12) + Giao thức an toàn tâm lý & Quyền Tốt nghiệp | **Tầng 1** *(định hướng đã được Vương đồng ý nghiên cứu tiếp)* |

---

## 1B. Bản đồ 6 nhánh Thực Tri & Thực Hành Đợt 2 (`TD-12..TD-17` — Nhánh `research/truyen-dao-02`)

| Mã nhánh | Tên nhánh Đợt 2 | Hồ sơ chi tiết | Mã chạy thực đối chiếu (`lab/truyen-dao/`) | Trạng thái hiện tại |
| :-: | :--- | :--- | :--- | :--- |
| **TD-12** | Kiểm kê & Xây dựng Tàng Kinh Các v1 thực dùng (18 nút 6 chiều + TCO) | [TD-12-tang-kinh-cac-v1.md](TD-12-tang-kinh-cac-v1.md) | `engine/knowledge-graph.js` (18 nút, `TD-INV-05`) | **Tầng 1** (hồ sơ) / **Tầng 2 cô lập** (mã) |
| **TD-13** | Tri thức chuyên môn & Nguồn lực cho 3 con đường khác biệt ($0 / Zero-AI) | [TD-13-tri-thuc-chuyen-mon-3-con-duong.md](TD-13-tri-thuc-chuyen-mon-3-con-duong.md) | `engine/domain-tracks.js` (Ngoại ngữ · Lập trình · Kinh doanh) | **Tầng 1** / **Tầng 2 cô lập** |
| **TD-14** | Truyền thụ thích ứng, 5 công cụ thật & Bộ định tuyến ngoài kịch bản | [TD-14-truyen-thu-thich-ung-pha-binh-canh.md](TD-14-truyen-thu-thich-ung-pha-binh-canh.md) | `engine/pedagogy-tools.js`, `engine/query-router.js` | **Tầng 1** / **Tầng 2 cô lập** |
| **TD-15** | Năng lực dẫn đạo ngay từ ngày đầu (4 Cửa 5 phút đầu & Soi điểm mù) | [TD-15-dan-dao-ngay-tu-ngay-dau.md](TD-15-dan-dao-ngay-tu-ngay-dau.md) | `engine/scenarios.js` (`DAY1_DOORS`), `app.js` | **Tầng 1** / **Tầng 2 cô lập** |
| **TD-16** | Danh sư có chuyên môn thật, bất đồng sống động & Không gian truyền thừa | [TD-16-danh-su-va-the-gioi-truyen-thua.md](TD-16-danh-su-va-the-gioi-truyen-thua.md) | 6 Danh sư đối lập + tích hợp `domainMentors` | **Tầng 1** (phối hợp Max/Astra & Claude) |
| **TD-17** | Kiểm chứng giá trị bổ sung (Đối chứng 3 đối thủ mạnh) & Cổng sẵn sàng | [TD-17-kiem-chung-gia-tri-bo-sung.md](TD-17-kiem-chung-gia-tri-bo-sung.md) | 3 lớp bằng chứng + cập nhật `BANG-NANG-LUC-DAN-DAO.md` | **Tầng 1** (chờ Tầng 3 Codex & Tầng 4–5 người thật) |

---

## 1C. Bản đồ Đợt 3 — Nhân Tài Thành Tựu (`docs/truyen-dao/dot-3/` — Nhánh `research/truyen-dao-03`)

- **Bản chắt lọc & chỉ mục đầy đủ Đợt 3:** [`dot-3/README.md`](dot-3/README.md)
- **Phạm vi:** Tạm lùi khỏi xây dựng công cụ/nguyên mẫu để nghiên cứu khoa học 6 vòng về truyền thụ (`A`), hình thành năng lực (`B`), chuyển giao thực tiễn kỷ nguyên AI (`C`), dẫn đạo dài hạn 1–10+ năm (`D`), đối chứng liên ngành 6 bối cảnh × 6 phương pháp & 8 phép thử bác bỏ (`01`), đại bảng phương pháp (`E`), đại bảng hình thành năng lực (`F`), nghị định thư kiểm chứng 5 khung thời gian (`G`), liên kết Thiên Mệnh & quyết toán `TDD-01..TDD-18` (`H`), và sổ chứng cứ 10 trường `E01–E34` (`I`).

---

## 2. Bản đồ kế thừa từ các công trình Thiên Mệnh liên quan

```mermaid
flowchart LR
    MAIN["main (8b89d65)<br/>M0 · M1 Ngọn Đèn · 12 cuộn TKC · M1.5"]
    KN["Khai Nguyên 01 (PR #71)<br/>IndexedDB · Đọc lịch 97/100 · Dòng ngày"]
    LT["Luyện Tâm V1-V3 (PR #73/#74/#76)<br/>7 Cảnh giới · 4 Cổng · 2 Lớp · Tầng 0-6"]
    TN["Thiên Cơ NC2 (#44) & Tri Nhân TN2 (#48)<br/>7 Quẻ · Lượng sức · Release · Tri Nhân Đồ"]
    LD["Lập Đạo (#66) · Văn Đạo · Chuẩn Nghệ Nhân<br/>Thiên Đạo/Luật/Cơ · 8+8 chữ · 7 bước"]
    CC["Chiêm Cốt (#28) · Giáp Cốt Lục (#23) · Tiểu Duyên (#30)<br/>Thế & Cơ · Luật 3 thì · Vô Danh Lão Nhân"]
    TU["Thiên Uy 03 (#75) & Khai Đạo<br/>Trường lực vật lý · Tiến triển động từ"]

    TD1["TRUYỀN ĐẠO ĐỢT 1 (PR #77 · 71c22d0)<br/>TD-01..TD-11 + 6 SPBG + Nguyên mẫu v1"]
    TD2["TRUYỀN ĐẠO ĐỢT 2 (research/truyen-dao-02)<br/>Sửa TD-R02-01..03 · 18 nút v1 · 3 Con đường · 5 Công cụ · Bản Windows"]

    MAIN --> TD1
    KN --> TD1
    LT --> TD1
    TN --> TD1
    LD --> TD1
    CC --> TD1
    TU --> TD1
    TD1 --> TD2
```

---

## 3. Liên kết nhanh tới 5 Sản Phẩm Bàn Giao Đợt 2 (Kế thừa đủ 6 SPBG Đợt 1)

1. **Kho tri thức Tàng Kinh Các v1 thực dùng:** [TD-12-tang-kinh-cac-v1.md](TD-12-tang-kinh-cac-v1.md) & [`lab/truyen-dao/engine/knowledge-graph.js`](../../lab/truyen-dao/engine/knowledge-graph.js)
2. **Đại bảng năng lực dẫn đạo cập nhật (16 hàng × 9 cột):** [BANG-NANG-LUC-DAN-DAO.md](BANG-NANG-LUC-DAN-DAO.md)
3. **Nguyên mẫu trải nghiệm thực 4 không gian & Bản chạy Windows:** [`lab/truyen-dao/truyen-dao-standalone.html`](../../lab/truyen-dao/truyen-dao-standalone.html) · [`lab/truyen-dao/index.html`](../../lab/truyen-dao/index.html)
4. **Hồ sơ kiểm định trước–sau & Phản biện độc lập:** [EXPERIMENTS.md](EXPERIMENTS.md) & [DECISIONS.md](DECISIONS.md) §3
5. **Hồ sơ bàn giao sản phẩm đa vai trò:** [PRODUCT-APPLICATIONS.md](PRODUCT-APPLICATIONS.md) & [HANDOVER.md](HANDOVER.md)
