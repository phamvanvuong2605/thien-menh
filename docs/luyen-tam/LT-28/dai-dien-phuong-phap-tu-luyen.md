# LT-28 — ĐẠI ĐIỂN PHƯƠNG PHÁP TU LUYỆN (CHƯƠNG TRÌNH HÀNH ĐỘNG & TIẾN HÓA ĐA CHÂN TRỜI)

> **Thuộc công trình:** Thiên Mệnh — Luyện Tâm · 煉心 (Giai đoạn II · Vòng 4 — Tham Ngộ Đại Đạo)
> **Trạng thái:** **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo độc lập 4 góc nhìn Vòng 4 & hiệu đính đồng bộ)*
> **Mục tiêu cốt lõi:** Chuyển hóa toàn bộ 18 phương diện khoa học của Vòng 3 từ "danh sách lý thuyết" thành **chương trình dẫn luyện hành động thực sự** — giúp người tu luyện biết chính xác **học gì, luyện gì, làm gì, nhận phản hồi từ đâu, đổi cách nào khi kẹt, và làm sao duy trì sau khi tắt ứng dụng**, mà **KHÔNG biến tu luyện thành thủ tục nhập liệu hay hoàn thành checklist nội bộ**.
> **Chốt Chống Quá Tải Nhập Liệu (*Hard Concurrency Cap* — bổ sung sau phản biện #3):** Tuyệt đối KHÔNG mở đồng thời 7–10 loại sổ/công cụ của `SP-04`! Khóa trần cứng: **`<= 2` cơ chế hành động mở cùng lúc/tuần ở Luyện Thể** và **`<= 3` cơ chế/tuần ở Luyện Khí** `[Tham số tạm]`, giữ tổng thao tác app thường nhật **`< 30–60 giây/ngày`** `[Tham số tạm]`.

---

## 1. Kiến Trúc 9 Thành Phần Bắt Buộc Của Mọi Chương Trình Tu Luyện

Mỗi phương pháp trong [`SP-04`](../dai-dien-tu-hanh/SP-04-dai-dien-phuong-phap-tu-luyen.md) và **mỗi lộ trình ngành trong [`SP-05`](../dai-dien-tu-hanh/SP-05-sau-chuong-trinh-tu-luyen.md)** bắt buộc triển khai tường minh đủ **9 mắt xích khép kín** (nếu thiếu 1 mắt xích thì bị loại khỏi chương trình chính thức):

1. **Mục tiêu (Chẩn đoán `T0` + Chuẩn miền):** Năng lực cụ thể cần phát triển, gắn đồng thời mốc gốc `T0` và Mẫu chuẩn + Rubric T3 của miền (`LT-27`, `SP-06`).
2. **Tiên quyết (*Prerequisites*):** Tri thức nền tối thiểu và điều kiện sinh học/nguồn lực cần có trước khi bước vào (nối đồ thị `TD-02` & Bảng kiểm nguồn lực 4 câu `TD-07`).
3. **Phương pháp (*Pedagogy Core*):** Cơ chế tác động có căn cứ khoa học, tuân thủ nghiêm *Expertise Reversal Effect* (Kirschner et al. 2006): **Người mới trắng học *Worked Examples* + bài bán phần trước** → **Người có nền mới dùng *Productive Failure + Retrieval + Spaced Interleaving*** → **Bậc nâng cao dùng *Progressive Problem Solving***.
4. **Thực hành gắn việc thật (*Real-World Action*):** Hành động và bài toán trực tiếp nằm trong công việc/học tập/đời sống thật của người chơi — **cấm bài tập đóng hộp tách rời thực tại**.
5. **Phản hồi đáng tin (*Reliable Feedback*):** Cách phát hiện sai lầm trung thực theo **Thang Phản Hồi 4 Bậc `$0`** (`SP-06` §3: hiện thực/người thụ hưởng → tự soi mù theo Rubric T3 → phản biện chéo đồng đẳng → câu hỏi lựa chọn cưỡng bức chống khen xã giao).
6. **Tăng tiến độ khó (*Progressive Overload with Consolidation*):** Cách nâng dần 1 trục độ phức tạp thực chất mỗi chu kỳ kèm **quyền giữ pha củng cố `1–2` chu kỳ `[Tham số tạm]`** để giảm sai sót trước khi leo bậc mới.
7. **Bình cảnh & Phương án thay thế (`fallback_when_failed`):** Dấu hiệu nhận diện điểm nghẽn cụ thể + **bắt buộc có ít nhất 1 phương pháp thay thế cụ thể** khi thực hành đúng kỹ thuật **`4–6 tuần` VÀ tối thiểu `>= 12–18 buổi`** `[Tham số tạm]` mà không tiến bộ (bảo vệ người làm 2 việc/khối vi mô không bị ép cắt lỗ quá sớm!).
8. **Chứng thực đầu ra & Chuyển giao:** Thành quả hữu hình đạt chuẩn Tầng B1/B2/C (`SP-03`) + ca Chuyển giao cùng miền + **Bản Tự Bảo Vệ `3 phút` không AI đa phương thức** *(chọn gõ phím HOẶC ghi âm nói 2–3p lưu cục bộ HOẶC trả lời 3 câu xoáy cấu trúc — công bằng với người dùng điện thoại/lao động ca kíp!)*.
9. **Duy trì hậu đột phá (*Post-Breakthrough Maintenance*):** Nhịp/ngưỡng vận hành tối thiểu cụ thể (KHÔNG viết khẩu hiệu thái độ!) để chống suy giảm theo Tatel & Ackerman (2025) & Mujika & Padilla (2000), kèm *Cầu nối Hồi phục* nhân văn khi có gián đoạn.

---

## 2. Hành Trình Tiến Hóa Của Người Tu Luyện Qua 5 Chân Trời Thời Gian

> **Nguyên tắc chống đồng hồ cứng:** Thời lượng dưới đây chỉ là **trục nhịp trải nghiệm** để thiết kế sư phạm phù hợp từng pha, **KHÔNG ấn định mọi người phải đạt cùng cảnh giới trong cùng thời gian** (người làm 2 việc hay chăm con nhỏ đi chậm hơn theo tháng lịch nhưng giữ nguyên giá trị năng lực; người đã có nền qua RPL được **định vị tạm ngay Ngày 1**, không phải chờ 7 ngày!).

| Chân trời | Trọng tâm sư phạm cốt lõi | Người chơi làm gì thực tế? | Thiên Mệnh đóng góp gì ngay? | Rủi ro thất bại phổ biến & Van xả an toàn |
|---|---|---|---|---|
| **1. Ngày đầu tiên** *(ĐÚNG `<= 5 phút` đầu — 0 RNG, 0 khảo sát dài!)* | **Phá quán tính & Trao 1 ích lợi đặc thù miền ngay trong 5 phút** (`TD-15`). | Chọn 1 chạm vị thế hôm nay (`30s`): *(a) Đang kiệt sức `0A` → nghỉ & cắt tải · (b) Chưa rõ hướng `0B` → chọn 1 đề mồi ràng buộc hẹp `5p` · (c) Đã có việc → 1 bước hành động/tự kiểm đặc thù miền `<= 5p` · (d) Đã có nghề `RPL` → định vị tạm ngay Ngày 1 bằng tóm tắt NDA 3 dòng + 3 câu tự kiểm kiến trúc/miền*. | Không ép khai mục tiêu cả đời, không nhồi Bảng Nguồn Lực 4 Câu ngay phiên 1; mở ngay **Đèn Tĩnh Thất** khớp lịch sống và trao đúng 1 bước có ích không khóa sau RNG. | Quá tải lý thuyết ngay ngày 1 hoặc tê liệt trang trắng → mọi nhánh đều có **đề mồi ràng buộc hẹp** và hoàn tất thao tác đầu tiên trong `<= 5 phút`. |
| **2. Tuần đầu tiên** *(Ngày 2–7 `[Tham số tạm]`)* | **Minh Hiện Trạng & Cắt Quá Tải** (`Phàm Nhân 0B`, tối đa `<= 2` công cụ mở). | Ghi nhận siêu gọn (`<30s/ngày`) quỹ giờ thực vs dự định; khóa `1 Khế Ước Tuần` có *Nếu–Thì*; chạy **Bảng Nguồn Lực 4 Câu** (giai đoạn 0b) khi đã qua phiên đầu an toàn. | Phản chiếu trung thực sai lệch ước lượng thời gian (không phán xét); kích hoạt `Release` cắt việc thừa; nhóm *RPL* đi thẳng vào việc lõi chu kỳ 1. | Cảm giác tội lỗi vì thấy mình làm ít hơn tưởng tượng → kích hoạt **Gương Quay Lại Q5** tách hành vi khỏi bản sắc. |
| **3. Tháng đầu tiên** *(Tuần 2–4+ `[Tham số tạm]`)* | **Định Hình Nhịp Luyện Thể & Chuẩn Bị Khóa `T0`**. | Duy trì nhịp thực thi thích nghi hoàn cảnh (hành chính / 2 lịch neo ca ngày–đêm 12h / khối vi mô `15–20p`); bảo vệ `>= 80%` đêm kiểm soát được `[Tham số tạm]`; vượt 1–2 lần vỡ lịch và quay lại nhanh; cuối pha chọn đúng **1 năng lực mũi nhọn** và khóa bất biến `T0` đối chiếu Rubric T3. | Cung cấp **Khoảng Lắng `6h/qua đêm`** bảo vệ cam kết dài hạn; cung cấp **Ấn Dưỡng Thương** không xấu hổ khi có biến cố thật; nối thành quả tuần vào thế giới game. | Hiệu ứng *what-the-hell* (lỡ 1 buổi bỏ cả tuần) hoặc cày bù xuyên đêm → Đèn Tĩnh Thất từ chối cộng điểm cho hành vi tự hủy giấc ngủ. |
| **4. Năm đầu tiên** *(Các chu kỳ 1–3 tháng lặp lại)* | **Bước Qua Ngưỡng Cửa Luyện Khí → Vượt Bình Cảnh Đầu Tiên** (tối đa `<= 3` công cụ mở). | Đi qua **Pha Học Nền** (*Worked Examples* nếu trắng tay) → Pha Thực chiến tạo `T1` ngoại sinh (Tầng B1/B2/C) → Cổng Chuyển giao cùng miền → **Kỳ Tĩnh Mạch `14 ngày`** tắt 100% gamification app → Luyện Khí Sơ → Trung → Hậu kỳ. | Tàng Kinh Các mở **Thẻ Cốt Kinh `<90 từ`** đúng điểm nghẽn + 3 công cụ tương tác thật (*Tự Vấn, Giảng Đạo, Hồi Đầu* nâng từ `tool: none`, cùng *Ôn Cố* sẵn có) + Chỉ mục Mẫu chuẩn/Rubric T3 (`$0`) + **Kỳ Đổi Cốt** (`4–6 tuần` & `>= 12–18 buổi` `[Tham số tạm]`). | Sa vào checklist hình thức (*Urbach 2014*) hoặc lệ thuộc AI → buộc dùng **Bản Tự Bảo Vệ `3p` đa phương thức không AI** & đối chiếu Thang Phản Hồi 4 Bậc `$0`. |
| **5. Chu kỳ nhiều năm** *(Năm 2–5+)* | **Kiến Tạo Hệ Thống (`Trúc Cơ`) → Kết Tinh Đan Lõi (`Kim Đan` định hướng)**. | Ghép kỹ năng bổ trợ thứ hai (*skill stacking*); thiết kế quy trình/công trình/sản phẩm đa biến chân trời `3–12 tháng`; rèn hiệu chuẩn phán đoán; bảo trì **Khí Mạch Lớp 2** (5 trạng thái đa đồng hồ); tiến tới **tự lập hoàn toàn ngoài Thiên Mệnh (*Quyền Tốt Nghiệp*)**. | Lưu trữ trường tồn **Giáp Cốt Lục** 2 lớp đa năm; mở tùy chọn *Cốt Đài Dự Báo* & *Biện Đạo Các* phản biện giả định chiến lược; kết nối cộng đồng/mentor thật ngoài đời. | Mắc kẹt ở "Nút cổ chai cá nhân" hoặc "Zombie `Sung mãn`" → dùng Trạng thái #5 `Chưa đối chiếu gần đây` + tôn trọng *Quyền Tốt Nghiệp*. |

---

## 3. Phân Định Minh Bạch Ranh Giới Hỗ Trợ (App Làm Được Gì vs Cần Nguồn Lực Ngoài Đời)

Để không hứa hão, mọi chương trình trong [`SP-04`](../dai-dien-tu-hanh/SP-04-dai-dien-phuong-phap-tu-luyen.md) và [`SP-05`](../dai-dien-tu-hanh/SP-05-sau-chuong-trinh-tu-luyen.md) đều chỉ rõ **4 tầng công cụ/nguồn lực**:

| Tầng | Phần công việc cụ thể | Chi phí & Giới hạn trung thực |
|---|---|---|
| **1. Thiên Mệnh làm được ngay (Chế độ A ngoại tuyến)** | Chẩn đoán nhanh `0A/0B/Việc lõi/RPL`, Khế Ước `Nếu–Thì` + Khoảng Lắng `6h`, Đèn Tĩnh Thất 3 chế độ, Gương Quay Lại `Q5`, 30–150 nút tri thức nền `T1/T2/T5`, công cụ sư phạm (*Ôn Cố* sẵn có + nâng cấp *Tự Vấn, Giảng Đạo, Hồi Đầu*), Khóa bất biến `T0↔T1` & *Gương Soi Danh Dự*. | **`$0` hạ tầng.** Chỉ giải quyết **Đạo Chung + khung sư phạm + tự soi**; KHÔNG tự dạy chuyên môn hẹp thay sách/thầy và KHÔNG chống gian lận chủ đích. |
| **2. Công cụ ngoài miễn phí/phổ thông** | Kho mã Git/GitHub, Anki/thẻ truy hồi, trình biên dịch, bảng tính dòng tiền, tài liệu mở (MIT OCW, giáo trình đại học mở, chuẩn ngành WHO/ISO), AI tạo sinh phổ thông (hoặc BYOK tùy chọn). | Hầu hết **`$0`**; Thiên Mệnh cung cấp **Chỉ mục T3 + Mẫu chuẩn & Rubric tự soi (`SP-06`)** và quy tắc dùng AI *Nhân Mã*. |
| **3. Người có chuyên môn / Cộng đồng thật ngoài đời** | Bình duyệt nghiên cứu, *code review* kiến trúc sâu, khách hàng trả tiền thực, phê bình nghệ thuật, hội đồng sát hạch/OSCE có đồng nghiệp bậc cao giám sát, phản hồi học viên thật. | **Bắt buộc từ Luyện Khí Hậu kỳ → Trúc Cơ trở lên** *(công khai thẳng giới hạn công bằng của tự học đơn độc `$0` ở `SP-06` §3!)*. |
| **4. Điều kiện đời thực & Y tế / An sinh** | Ổn định thu nhập tối thiểu, an toàn lao động, sàng lọc chuẩn hóa `PC-PTSD-5` (`Prins et al. 2016`), điều trị rối loạn giấc ngủ/trầm cảm/sang chấn lâm sàng, hỗ trợ gia đình chăm sóc trẻ nhỏ/người ốm. | Ngoài phạm vi ứng dụng — Thiên Mệnh áp dụng **Duty of Care (`TDD-13`)** để chuyển hướng y tế/xã hội kịp thời thay vì ép tu luyện. |

---

## 4. Liên Kết Tới 2 Sản Phẩm Thực Hành Chi Tiết & Điều Kiện Bác Bỏ
- Đặc tả đủ 9 thành phần cho **toàn bộ 18 phương diện**: xem [`SP-04-dai-dien-phuong-phap-tu-luyen.md`](../dai-dien-tu-hanh/SP-04-dai-dien-phuong-phap-tu-luyen.md).
- **6 chương trình tu luyện hoàn chỉnh (đủ 9 mắt xích tường minh)** trên 6 lĩnh vực khác nhau: xem [`SP-05-sau-chuong-trinh-tu-luyen.md`](../dai-dien-tu-hanh/SP-05-sau-chuong-trinh-tu-luyen.md).
- **Điều kiện bác bỏ (`LT-28`):** Chương trình dẫn luyện sẽ bị bác bỏ hoặc tái thiết kế nếu thử nghiệm thực địa (Tầng 4–5a) cho thấy: (1) người mới trong `<= 5 phút` đầu không tạo được 1 hành động thực tế có ích mà bị ngợp bởi chữ nghĩa; hoặc (2) người đi hết 1 chu kỳ `4–8 tuần` `[Tham số tạm]` hoàn thành đầy đủ checklist trong app nhưng năng lực làm việc thật ngoài đời không khác biệt so với trước khi bắt đầu (bẫy hình thức hóa Urbach 2014).
