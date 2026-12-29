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
| **TD-11** *(Chuyên đề tích hợp theo Mục VII)* | **Hòa giải 3 tầng Tự chủ & An toàn Pháp lý – Tâm lý (*Epistemic Sovereignty & Duty of Care*)** | Tích hợp tại `TD-05` §1, `TD-10` §3 & `DECISIONS.md` (`TDD-05`, `TDD-13`) | Giải quyết căng thẳng `GAME_VISION` (09/12) ↔ `TN2` (17/12) ↔ `Lập Đạo` (28/12) + Giao thức an toàn tâm lý & Quyền Tốt nghiệp | **Tầng 1** *(chờ Vương chốt ranh giới)* |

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

    TD["TRUYỀN ĐẠO · 傳道 (research/truyen-dao-01)<br/>TD-01..TD-11 + 6 Sản phẩm bàn giao + Nguyên mẫu 3 hồ sơ"]

    MAIN --> TD
    KN --> TD
    LT --> TD
    TN --> TD
    LD --> TD
    CC --> TD
    TU --> TD
```

---

## 3. Liên kết nhanh tới 6 Sản Phẩm Bàn Giao Bắt Buộc

1. **Đại bảng năng lực dẫn đạo:** [BANG-NANG-LUC-DAN-DAO.md](BANG-NANG-LUC-DAN-DAO.md)
2. **Đại bản đồ tri thức:** [TD-02-dai-ban-do-tri-thuc.md](TD-02-dai-ban-do-tri-thuc.md)
3. **Bảng kiến trúc công trình và NPC:** [TD-06-danh-su-npc-truyen-thua.md](TD-06-danh-su-npc-truyen-thua.md#3-bảng-kiến-trúc-công-trình-và-npc-sản-phẩm-bàn-giao-3) & [PRODUCT-APPLICATIONS.md](PRODUCT-APPLICATIONS.md)
4. **Bảng khoảng cách năng lực hiện tại (6 trạng thái):** [TD-01-tong-kiem-nang-luc-hien-tai.md](TD-01-tong-kiem-nang-luc-hien-tai.md#4-tổng-kết-chẩn-đoán-td-01-bảng-khoảng-cách-năng-lực-hiện-tại-sản-phẩm-bàn-giao-4)
5. **Lộ trình hiện thực hóa:** [ROADMAP.md](ROADMAP.md)
6. **Nguyên mẫu thực chứng & Bằng chứng kiểm thử:** [`lab/truyen-dao/`](../../lab/truyen-dao/index.html) & [EXPERIMENTS.md](EXPERIMENTS.md)
