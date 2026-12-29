# TD-01 · Tổng Kiểm Năng Lực Hiện Tại Của Thiên Mệnh

> **Trạng thái kiểm toán:** Tầng 1 (`Đã hoàn thành nghiên cứu` — kiểm mã nguồn trực tiếp + chạy `npm test` 216/216 đạt + kiểm bản dựng 335/335 tệp + trải nghiệm trực tiếp trên trình duyệt `http://127.0.0.1:4173` + đối chiếu toàn bộ nhánh di sản GitHub).
> **Mốc `main` đối chứng:** `8b89d65` (*Merge PR #46: M1.5 ghi giờ hoàn thành*, nền v0.4.1).
> **Mốc tích hợp / nghiên cứu đối chứng:** `Khai Nguyên 01` (`fff8dc6`, PR #71), `Luyện Tâm Vòng 1–3` (`426be93`, `a2e6ece`, `21b0f11`, PR #73/#74/#76), `Nhân Tâm` (`61facf1`), `Thiên Cơ NC2` (`a1ea5cf`, PR #44), `Tri Nhân TN1/TN2` (`7a14d18`, PR #48), `Khai Đạo` (`e871c33`), `Tiểu Duyên` (`6351895`, PR #30), `Thiên Uy 03` (`3419beb`, PR #75).

---

## 1. Phân định bốn tầng hiện hữu của tài sản Thiên Mệnh (chống nhầm lẫn)

Một sai lầm nghiêm trọng khi đánh giá năng lực của Thiên Mệnh là **đánh đồng ý tưởng trong tài liệu nghiên cứu với năng lực thực tế người chơi nhận được hôm nay**. Dưới đây là bảng tách rạch ròi bốn tầng hiện hữu theo đúng kiểm toán kho Git:

| Tầng hiện hữu | Thực tế đang tồn tại | Phạm vi năng lực dẫn đạo thực sự |
| :--- | :--- | :--- |
| **1. Sản phẩm thực trên `main` (`8b89d65`)** | Sổ hành trình v2 (Ngày/Tuần/Dài hạn/Thói quen/Nhật ký), Bế quan (Pomodoro/Liên tục 15–120p), M1 Ngọn Đèn + 20 chương *Thiên Mệnh truyện* + *Tàng Kinh Các* 12 cuộn hành vi + *Ngắm đèn* & *Hồi Âm* (7/14/30/100/365 ngày), M1.5 ghi giờ hoàn thành (0–23), Thôn Khởi Nguyên & Thanh Trúc Lâm (5 NPC, 3 đường tu chiến đấu, Ngộ Linh & Luyện Khí theo tu vi/EXP). | **Chỉ hỗ trợ mức ghi nhận việc, tập trung cơ bản và 12 mẹo hành vi/học tập sơ cấp.** Hoàn toàn chưa có dẫn hướng cho người mất phương hướng, chưa có kiểm chứng năng lực thực, chưa có tri thức chuyên môn/chiến lược. |
| **2. Nguyên mẫu kỹ thuật & nhánh tích hợp (chưa vào `main`)** | `Khai Nguyên 01` (PR #71: IndexedDB, đọc lịch tiếng Việt 97/100, vòng tối chuẩn bị → sáng 1 chạm → khe 20p → họp chen ngang → quá tải 16h → khép ngày); `Nhân Tâm` (`61facf1`: Khởi thế 2p, Hồi đầu sau vắng, Thấu kính nhịp ngày); `NC2 Thiên Cơ` (PR #44: 7 quẻ dữ kiện quá khứ); `TN1/TN2 Tri Nhân` (PR #48: ước lượng sức làm, `release` giảm cam kết, Tri Nhân Đồ 5 tầng trên phòng thử); `Khai Đạo` (`e871c33`: thế giới 2D + tiến triển động từ); `Tiểu Duyên` (PR #30: Vô Danh Lão Nhân); `Thiên Uy 03` (PR #75: trường lực Kiếp Thú). | Giải quyết tốt hơn rõ rệt bài toán **điều phối 1 ngày thực tế** (`Khai Nguyên 01`), **cắt ma sát khởi đầu** (`Nhân Tâm`), **triage quá tải** (`TN1/TN2`) và **phản chiếu nhịp lịch sử** (`NC2`). Nhưng tất cả vẫn nằm rời rạc trên các nhánh riêng, chưa hợp nhất và **chưa kiểm chứng hiệu quả dài hạn trên người thật**. |
| **3. Đề xuất nghiên cứu (Tầng 1, chưa có mã)** | `Luyện Tâm Vòng 1–3` (PR #73/#74/#76: Đại bảng 7 cảnh giới, Bộ 4 Cổng Chứng Thực, Hợp đồng 3 Lớp, 18 phương pháp, 2 lớp đa đồng hồ, Lát cắt 1–2); `Thế & Cơ / Chiêm Cốt / Quy Lão 3 thì` (PR #28); `Giáp Cốt Lục 6 lớp` (PR #23). | Thiết lập **thước đo và kỷ luật chống tự lừa dối rất chặt** cho người tu luyện, nhưng chưa xây dựng **bộ máy tri thức, sư phạm, danh sư và nguồn lực** giúp người chơi thực sự đạt được chuẩn cao đó. |
| **4. Tư tưởng chưa hiện thực hóa** | `Lập Đạo` (PR #66: Thiên Đạo / Thiên Luật / 7 hành động tự chủ của Thiên Cơ, chất vấn chạm tự trọng, Kiếp Thú diệt vong/tha hương, 3 vị diện × 9 cảnh giới); `Văn Đạo` 8+8 chữ; `Chuẩn Nghệ Nhân` 7 bước. | Đưa ra tầm nhìn rất lớn và đòi hỏi năng lực dẫn đạo rất cao, tạo ra **khoảng cách lớn nhất** giữa kỳ vọng và năng lực sản phẩm hiện hành. |

---

## 2. Kết quả trải nghiệm trực tiếp bản sản phẩm `main` (`http://127.0.0.1:4173`)

Kiểm tra thực địa trên trình duyệt thật (hồ sơ mới tinh tên `Minh`, ngoại hình `Thanh Vân`) ngày 29/12/2026 kết hợp đọc trực tiếp `ui/app.js`, `ui/tu-hanh.js`, `game/tu-hanh.js`, `game/cong-phap-content.js`, `game/realms.js`, `game/relationships.js`:

1. **Màn hình chào & tạo nhân vật:** Chỉ có lời thoại ngắn của Người giữ đèn (*"Mỗi việc ngươi hoàn thành ngoài đời sẽ thắp thêm ánh sáng cho thôn"*), ô tên và 3 ngoại hình. **Không có bất kỳ bước lắng nghe hoàn cảnh, mục tiêu, quỹ thời gian hay vướng mắc hiện tại nào.**
2. **Khoảnh khắc đầu tiên vào Thôn Khởi Nguyên:** HUD bên phải đặt câu hỏi mở trần trụi: **`"Hôm nay bạn muốn làm gì?"`** kèm nút `Ghi`. Với một người đã biết mình cần làm gì, đây là ma sát cực thấp (điểm mạnh). Với một người đang mông lung hoặc quá tải, **ô nhập trắng là một bức tường vô hình**.
3. **Tàng Kinh Các hoàn toàn ẩn trong Ngày 1:** Sau khi ghi và hoàn thành việc đầu tiên (*"Đọc 10 trang sách"*), ngọn đèn thứ nhất sáng, nhận `+25 EXP / +6 linh thạch / +8 linh lực`, mở *Mộc Kiếm* và *Thiên Mệnh truyện Chương 1*. **Tàng Kinh Các vẫn không hề xuất hiện.** Đối chiếu mã nguồn `game/tu-hanh.js` dòng 63–85 & 111 xác nhận:
   - Ngày có đèn thứ 1 bị khóa cứng không gặp kỳ ngộ (`t.story.open.length > 1`).
   - Ngày có đèn thứ 2 chắc chắn mở `nhuoc-tuc` (*Nếu… thì…*).
   - Các cuộn cực kỳ thiết yếu cho người trì hoãn hoặc mơ hồ như `vi-bo` (*Phiên bản 2 phút*), `kinh-mong` (*WOOP*), `lien-hoan` (*Habit Stacking*) bị khóa sau **xác suất ngẫu nhiên 25% (`RANDOM_CHANCE = .25`), khoảng cách tối thiểu 3 ngày (`FIND_GAP = 3`), và trần tối đa 2 công pháp đang luyện (`IN_PRACTICE_LIMIT = 2`)**!
4. **Cơ chế "luyện công pháp" trong `Tàng Kinh Các` là đếm tự bấm thuần túy:** Người chơi bấm `"Hôm nay ta đã luyện"` đủ 3/7/21 ngày là lên *Nhập Môn / Tiểu Thành / Đại Thành* (`game/cong-phap-content.js` dòng 7–11), không có bước hiểu–thử–phản hồi–điều chỉnh. Ba công pháp học tập cốt lõi (`tu-van`, `giang-dao`, `hoi-dau`) thậm chí có `tool: { type: 'none' }` — không có bất kỳ công cụ thực hành tương tác nào.
5. **Cảnh giới trên `main` vẫn là điểm số EXP:** `Nhân vật → Cảnh giới` hiển thị `25 / 145 tu vi để bước vào Luyện Khí` (chỉ cần 4 mục tiêu hoặc 70 phút tập trung là đủ nhập Luyện Khí theo `game/realms.js` dòng 5–26). Điều này hoàn toàn mâu thuẫn với chuẩn Luyện Khí thực chất của `Lập Đạo` và `Luyện Tâm Vòng 3`.
6. **NPC trên `main` là bảng thoại tĩnh:** 5 cư dân (`Trưởng làng An`, `Thợ rèn Đào`, `Thương nhân Lâm`, `Người giữ đèn`, `Tạ Vân`) chỉ có vài dòng thoại theo cờ sự kiện (`game/relationships.js`, `game/encounter-data.js`), chưa có chuyên môn sư phạm, chưa có phản biện, chưa đồng hành được với bài toán thật của người chơi.
7. **Ghi nhận kỹ thuật khách quan khi trải nghiệm:** Khi chạy trên sandbox trình duyệt cục bộ trong môi trường cô lập, lớp proxy trình duyệt chặn một số tài nguyên `.webp`/`.svg` (mã HTTP 403 từ sandbox, không phải lỗi của `tools/serve.js`), và khi có thông báo thành tựu + toast cùng lúc ở màn `1366×768`, hộp toast che một phần mép phải thanh dock và nút *Mở túi đồ* dưới thẻ Ngọn đèn.

---

## 3. Kiểm toán năng lực hỗ trợ theo 8 tình huống con người thực tế

> **Ký hiệu mức đáp ứng hiện tại trên `main` (`8b89d65`):**
> `0/5` = Chưa có khả năng hỗ trợ · `1/5` = Chỉ có công cụ ghi nhận thụ động · `2/5` = Hỗ trợ một phần nhỏ ở bề mặt · `3/5` = Hỗ trợ rõ ở tầng cơ bản nhưng thiếu chiều sâu/kiểm chứng · `4/5` = Đồng hành hiệu quả có kiểm chứng · `5/5` = Năng lực dẫn đạo toàn diện.

### Tình huống 1: Một người hoàn toàn mất phương hướng
- **Mức đáp ứng `main`:** `0.5 / 5` *(Khai Nguyên 01: `1 / 5`)*.
- **Hiện giúp được gì:** Cho phép tạo một việc cực nhỏ tùy ý, thắp một ngọn đèn để tạo cảm giác bắt đầu có nhịp, đọc *Thiên Mệnh truyện* tạo khoảng thở cảm xúc, và viết *Nhật ký hành trình* để tự quan sát.
- **Chưa giúp được gì:** Không giúp họ biết **nên làm gì, thử hướng nào, loại trừ hướng sai ra sao, tách kiệt sức (`0A`) khỏi vô định (`0B`), hay nhận ra giá trị/điểm mạnh ẩn của mình**. Ô `"Hôm nay bạn muốn làm gì?"` vô tình đẩy gánh nặng định hướng ngược lại toàn bộ cho người đang lạc lối.
- **Nguyên nhân gốc:** Thiết kế sản phẩm giả định ngầm rằng **người chơi đã có sẵn mục tiêu hợp lệ**, chỉ thiếu động lực thực thi. Thiếu tầng **Tri Nhân nhập môn**, **Khung khám phá bằng phép thử nhỏ (Micro-Experiments)** và **Thư viện bản đồ lựa chọn cuộc đời**.
- **Điều kiện cần bổ sung:** Luồng *Nhận diện hiện trạng 0A/0B* không phán xét; bộ câu hỏi lọc giá trị–năng lượng–ràng buộc thực tế; cơ chế *Thử nghiệm 7 ngày để loại trừ* (không ép chọn đại mục tiêu cả đời); gợi ý bước khởi đầu an toàn có quyền từ chối.

### Tình huống 2: Một người có khát vọng lớn nhưng không biết bắt đầu
- **Mức đáp ứng `main`:** `1.5 / 5` *(Khai Nguyên 01 + TN1/TN2: `2.5 / 5`)*.
- **Hiện giúp được gì:** `Sổ hành trình → Dài hạn` cho phép đặt khung thời gian (tháng/quý/năm/nhiều năm), chia mốc 25%–50%–75%–100%, nối mục tiêu Ngày → Tuần → Dài hạn theo cùng đơn vị (`game/journey.js`). `Khai Nguyên 01` giúp xếp được từng khối vào ngày thật.
- **Chưa giúp được gì:** **Không biết cách bóc tách một khát vọng mơ hồ thành cây kiến thức tiên quyết, lộ trình kỹ năng, hay tiêu chí đánh giá đầu ra.** Chia "trở thành kỹ sư AI" thành 25%–50%–75% trên giấy là vô nghĩa nếu người chơi không biết tiên quyết là toán/lập trình/dự án thực gì. Cũng không phát hiện được mục tiêu quá sức hay ảo giác kế hoạch (*planning fallacy*).
- **Nguyên nhân gốc:** `Sổ hành trình` chỉ là **cấu trúc chứa kế hoạch**, không có **tri thức tên miền (domain knowledge)** lẫn **phương pháp phân rã ngược (backward design)** và **chẩn đoán tiên quyết (prerequisite graph)**.
- **Điều kiện cần bổ sung:** **Đại bản đồ tri thức (TD-02)** có cây tiên quyết rõ ràng; **Lộ trình mẫu theo miền** (tách rõ *Học nền → Luyện có chủ đích → Tạo tác kiểm chứng*); cơ chế **Cắt lát cắt sống tối thiểu (Minimum Viable Milestone)** trong 14–30 ngày; công cụ *Kính Mộng Quyết (WOOP)* mở sớm đúng hoàn cảnh thay vì chờ ngẫu nhiên 25%.

### Tình huống 3: Một người thường xuyên trì hoãn
- **Mức đáp ứng `main`:** `2 / 5` *(Nếu hợp nhất Nhân Tâm + Khai Nguyên 01: `3 / 5`)*.
- **Hiện giúp được gì:** Có 12 công pháp hành vi trong `Tàng Kinh Các` đánh trúng tâm lý trì hoãn (`nhuoc-tuc`, `vi-bo`, `song-hanh`, `kinh-mong`, `hoi-dau`, `tan-nguyet`), có đồng hồ `Bế quan`, không phạt chuỗi đăng nhập (`GAME_VISION` §1). Nhánh `Nhân Tâm` đã chứng minh kỹ thuật cho *Khởi thế 2 phút* và *Hồi đầu*.
- **Chưa giúp được gì:**
  1. Trên `main`, các công pháp chống trì hoãn quan trọng nhất bị **giấu sau ngẫu nhiên 25% và độ trễ nhiều ngày** — người trì hoãn thường bỏ app trước khi kịp thấy `Vi Bộ Khởi Thế`!
  2. **Không phân biệt 4 nguyên nhân gốc khác nhau của trì hoãn** (Sirois & Pychyl, 2013): (a) *Né tránh cảm xúc/sợ thất bại/cầu toàn*, (b) *Nhiệm vụ quá mờ hoặc quá lớn*, (c) *Thiếu năng lượng sinh học/kiệt sức*, (d) *Xung đột giá trị — mục tiêu không phải thứ mình thật sự muốn*. Áp "2 phút khởi động" cho người đang kiệt sức hay đang theo đuổi mục tiêu giả đều thất bại.
  3. Chưa kiểm chứng liệu người trì hoãn có tiến bộ thực sau khi tắt app hay chỉ đang "tối ưu hóa việc bấm hoàn thành các việc vặt".
- **Nguyên nhân gốc:** Xem trì hoãn như một triệu chứng đồng nhất, chưa nối **Chẩn đoán Tri Nhân** với **Chọn công pháp đúng bệnh** và **Theo dõi chuyển hóa sau khi áp dụng**.
- **Điều kiện cần bổ sung:** Hợp nhất *Khởi thế 2p* + *Hồi đầu* vào luồng chính; chẩn đoán phân biệt 4 gốc trì hoãn (TN2 `Luận giải`); cơ chế *Thử 7 ngày → Nhận phản hồi → Đổi công pháp* nếu công pháp đầu không có tác dụng; bảo vệ chống "lạm phát việc vặt để trốn việc khó".

### Tình huống 4: Một người có rất nhiều công việc và trách nhiệm
- **Mức đáp ứng `main`:** `1.5 / 5` *(Khai Nguyên 01 + TN2: `3 / 5`)*.
- **Hiện giúp được gì:** `main` có ngày nghỉ, bỏ qua buổi, lịch lặp linh hoạt. `Khai Nguyên 01` giải tốt bài toán 1 ngày (nhìn tổng tải ngày mai, khe trống 20p, họp chen ngang, gợi ý dời việc quá tải 16h). `TN2` bổ sung cơ chế `release` (giảm/buông/thương lượng lại cam kết). `Luyện Tâm Vòng 3` đề xuất chế độ thích nghi ca kíp 12h / làm 2 việc / chăm sóc gia đình (mới ở Tầng 1).
- **Chưa giúp được gì:** Trên `main` hiện hành, **không có kiểm soát dung lượng (capacity limit)**, không có hỗ trợ ra quyết định đánh đổi (*nên bỏ việc nào, ủy thác việc nào, nói "không" ra sao*), không có công cụ phân biệt việc **khẩn cấp nhưng giá trị thấp** với việc **quan trọng nhưng không gấp**.
- **Nguyên nhân gốc:** `main` mới dừng ở sổ danh sách việc, chưa hợp nhất `Khai Nguyên 01` + `TN2` + *Khế Ước Tuần* (`Luyện Tâm Lát cắt 1`), và thiếu tri thức về **quản trị năng lượng, đàm phán phạm vi và cắt tải có nguyên tắc**.
- **Điều kiện cần bổ sung:** Hợp nhất `Khai Nguyên 01` (C-01/C-02/C-03) + cơ chế `release` của TN2 + 3 chế độ nhịp sống của `Luyện Tâm Vòng 3`; bổ sung tri thức thực hành về *Cắt tải / Đàm phán kỳ vọng / Bảo vệ khối sâu vi mô 15–20 phút*.

### Tình huống 5: Một người thiếu kiến thức nền tảng
- **Mức đáp ứng `main`:** `0.5 / 5` *(Chưa có nhánh nào giải quyết thực sự)*.
- **Hiện giúp được gì:** Có 3 công pháp ghi nhớ học tập (`on-co` giãn cách 1/3/7/14 ngày, `tu-van` truy hồi chủ động, `giang-dao` giảng lại) — nhưng chỉ là *mẹo học*, và 2 trong 3 công pháp không có công cụ đi kèm.
- **Chưa giúp được gì:** **Không có bất kỳ nội dung tri thức nền tảng phổ quát nào** (tư duy logic, đọc hiểu sâu, phương pháp khoa học, xác suất/thống kê cơ bản, tài chính cá nhân, sức khỏe cơ bản, giao tiếp rõ ràng), không phát hiện được **lỗ hổng tiên quyết** (ví dụ học mô hình nâng cao khi chưa hiểu khái niệm gốc), không có bài tập thực hành có phản hồi sửa sai.
- **Nguyên nhân gốc:** `Tàng Kinh Các` hiện mới là **12 thẻ hành vi/học tập**, chưa phải **Kho tri thức nền tảng** có đồ thị tiên quyết và tài liệu nguồn đáng tin cậy.
- **Điều kiện cần bổ sung:** Kiến trúc **Tàng Kinh Các v2 (TD-03)** với lớp *Tri thức nền tảng phổ quát (TD-02)*; bản đồ lỗ hổng tiên quyết; cầu nối sang tài liệu gốc/khóa học mở đã thẩm định (như MIT OCW, Khan Academy, sách kinh điển); công cụ thực hành *Tự vấn* & *Giảng lại* có kiểm tra lỗ hổng thực sự.

### Tình huống 6: Một người đang gặp bình cảnh (Plateau)
- **Mức đáp ứng `main`:** `0 / 5` *(Luyện Tâm Vòng 3 đã nghiên cứu lý thuyết tại `LT-18`/`LT-21`, nhưng chưa có mã/công cụ dẫn dắt)*.
- **Hiện giúp được gì:** Hầu như **không gì cả**. Thậm chí `main` còn **vô tình củng cố bình cảnh**: người chơi lặp lại cùng một thói quen dễ hàng ngày vẫn sáng đèn đều, vẫn tăng EXP/tu vi, vẫn thấy mình đang "tiến bộ" trên giao diện trong khi năng lực ngoài đời đã đứng yên nhiều tháng!
- **Chưa giúp được gì:** Không nhận diện được *Bình cảnh Tự động hóa* (*Arrested Development*), không chẩn đoán được nguyên nhân bình cảnh (sai phương pháp vs thiếu thử thách biên vs nút cổ chai công cụ/môi trường vs kiệt sức ngầm), không hướng dẫn được **chu kỳ Tái cấu trúc chấp nhận Pha Tụt (*Plateau–Dip–Leap*)**, không có mốc dừng lỗ phân biệt kiên trì đúng với cố chấp sai.
- **Nguyên nhân gốc:** Vòng lặp phần thưởng của `main` thưởng cho **sự lặp lại (repetition)** thay vì **sự nâng trần năng lực (deliberate stretch & restructuring)**.
- **Điều kiện cần bổ sung:** Bộ phát hiện *Bình cảnh Tự động hóa* (nhiều tuần lặp cùng mức khó, đầu ra không đổi); nghi thức *Kỳ Đổi Cốt* (buộc đổi 1 trục độ khó/phương pháp kèm mốc dừng lỗ 4 tuần); đối thoại phản biện từ Danh sư/Đối thủ để chỉ ra điểm mù của thói quen cũ.

### Tình huống 7: Một người đã có chuyên môn cao
- **Mức đáp ứng `main`:** `0.5 / 5` *(Rủi ro bị loại bỏ ngay trong 10 phút đầu!)*.
- **Hiện giúp được gì:** Đồng hồ *Bế quan* yên tĩnh và nhật ký riêng không gây nhiễu; câu chuyện *Thiên Mệnh truyện* có chất văn tinh tế không hạ thấp trí tuệ người đọc.
- **Chưa giúp được gì:**
  1. **Trải nghiệm ngày đầu quá sơ cấp:** Bị xếp làm `Phàm Nhân cấp 1`, mở `Mộc Kiếm`, học mẹo *Pomodoro* hay *Nếu… thì…* mà họ đã thuộc lòng nhiều năm trước — tạo cảm giác Thiên Mệnh "trẻ con hóa" hoặc chỉ dành cho sinh viên mới bắt đầu.
  2. **Không đủ chiều sâu trí tuệ để đối thoại ngang tầm:** Các NPC và 12 cuộn Tàng Kinh Các không có chiều sâu về chiến lược, ra quyết định dưới bất định, xây hệ thống, tư duy phản biện bậc cao, hay phản biện điểm mù của chính chuyên gia (*curse of knowledge*, *expert overconfidence*).
  3. Thiếu cơ chế **Định vị nhanh theo Mũi Nhọn (RPL)** để tôn trọng năng lực hiện có và tập trung ngay vào **điểm nghẽn cấp cao** (như *nút cổ chai cá nhân*, *skill stacking*, *chuyển từ chuyên gia sang kiến trúc sư hệ thống*).
- **Nguyên nhân gốc:** Thiết kế đường vào một kích cỡ (*one-size-fits-all*) từ số 0, và chưa có tầng tri thức chiến lược/hệ thống lẫn cơ chế phản biện sắc bén của Thiên Cơ.
- **Điều kiện cần bổ sung:** Cửa vào **Định vị nhanh (RPL 7 ngày)** từ `Luyện Tâm` (`D-10`); tầng **Tri thức chiến lược & Quyết định dưới bất định**; **Cốt Đài Dự Báo** hiệu chuẩn phán đoán; chế độ **Thiên Cơ Phản Biện** dám đặt câu hỏi ngược vào giả định ngầm của chuyên gia; vai trò **Truyền thừa / Dạy lại** (học sâu hơn qua việc hệ thống hóa tri thức cho lớp sau).

### Tình huống 8: Một người muốn tạo dựng thành tựu lớn trong nhiều năm (3–5+ năm)
- **Mức đáp ứng `main`:** `0.5 / 5`.
- **Hiện giúp được gì:** Có mục tiêu `Dài hạn (nhiều năm)`, có *Hồi Âm* nhắc lại dòng nhật ký sau 100 và 365 ngày (`game/tu-hanh.js` dòng 194), có xuất/nhập JSON sao lưu.
- **Chưa giúp được gì:**
  1. **Giới hạn kỹ thuật lưu trữ:** `main` vẫn dùng `localStorage` (~5MB, dễ mất khi dọn trình duyệt; `Khai Nguyên 01` mới chuyển sang IndexedDB cục bộ nhưng vẫn 1 máy/1 trình duyệt, chưa có đồng bộ đa thiết bị có mã hóa đầu cuối). Một công trình 3–5 năm không thể chỉ sống nhờ bộ nhớ tạm trình duyệt!
  2. **Giới hạn nội dung:** *Thiên Mệnh truyện* hiện có 20 chương (hết sau 20 ngày hoạt động!), *Tàng Kinh Các* có 12 cuộn (gặp hết sau ~1–2 tháng!), cảnh giới trên `main` dừng ở *Luyện Khí Viên mãn* (560 tu vi — đạt sau vài tuần!).
  3. **Giới hạn kiến trúc đồng hành dài hạn:** Không có cơ chế đánh giá quý/năm (*Quarterly/Annual Strategy Review*), không quản trị được **đổi hướng chiến lược (pivot)** mà không mất lịch sử tích lũy, không hỗ trợ **quản trị nguồn lực ngoài đời** (tài chính, cộng sự, cộng đồng, cố vấn thật — TD-07).
- **Nguyên nhân gốc:** Sản phẩm mới được xây cho vòng lặp 1–30 ngày đầu, chưa thiết kế cho vòng đời 12–60 tháng về cả hạ tầng dữ liệu, kho tri thức cập nhật, lẫn hệ sinh thái nguồn lực thực tế.
- **Điều kiện cần bổ sung:** Hạ tầng lưu trữ bền vững đa thiết bị (ưu tiên cục bộ + sao lưu mã hóa kiểm soát bởi người chơi); nhịp **Tam Nguyệt Chiêm (đánh giá quý)** & **Niên Giám Giáp Cốt Lục (đánh giá năm)**; cầu nối **cộng đồng đồng đạo & cố vấn thực tế** ngoài phần mềm; kho tri thức có phiên bản và cơ chế cập nhật liên tục (TD-03).

---

## 4. Tổng kết chẩn đoán TD-01: Bảng Khoảng Cách Năng Lực Hiện Tại (Sản phẩm bàn giao 4)

Bảng dưới đây phân loại **toàn bộ năng lực dẫn đạo cần thiết** theo đúng **6 trạng thái bắt buộc**:

| # | Nhóm năng lực dẫn đạo | Phân loại trạng thái | Chi tiết thực tế & Bằng chứng |
| :-: | :--- | :--- | :--- |
| 1 | Ghi nhận mục tiêu Ngày/Tuần/Dài hạn, thói quen, liên kết tiến độ, hoàn tác chuẩn sổ cái | **Đã có và sử dụng được** | `main` (`game/journey.js`, `game/tasks.js`, `game/engine.js`) — 216/216 test đạt. |
| 2 | Đồng hồ tập trung Bế quan (Pomodoro / Liên tục, gắn việc, khôi phục gián đoạn, âm thanh) | **Đã có và sử dụng được** | `main` (`game/focus.js`, `ui/cultivation.js`) — hoạt động ngay từ cấp 1. |
| 3 | Nhịp cảm xúc mở đầu: Ngọn đèn, Thiên Mệnh truyện 20 chương, Ngắm đèn & Hồi Âm 7–365 ngày | **Đã có và sử dụng được** | `main` (`game/tu-hanh.js`, `game/truyen-content.js`) — chạy thực tế trong trình duyệt. |
| 4 | Không gian 2.5D Thôn Khởi Nguyên & Thanh Trúc Lâm (khám phá, kỳ ngộ, chiến đấu 3 đạo) | **Đã có và sử dụng được** | `main` (`ui/world/`, `ui/grove/`, `game/grove*.js`). |
| 5 | Tàng Kinh Các 12 công pháp hành vi/học tập (Cổ thư + Kim thư + nguồn khoa học) | **Đã có nhưng chưa hoàn thiện** | `main` (`game/cong-phap-content.js`) — mới có 12 mẹo sơ cấp, bị ẩn sau ngẫu nhiên 25% & độ trễ, đếm ngày tự bấm thuần túy, 3 công pháp không có công cụ. |
| 6 | Điều phối 1 ngày thực tế (nhập lịch tiếng Việt 97/100, tối chuẩn bị → sáng 1 chạm → khe 20p → họp chen ngang → quá tải) & Bảo toàn bản lưu IndexedDB | **Đã có nhưng chưa hoàn thiện** | Đã triển khai ở nhánh `Khai Nguyên 01` (PR #71, `fff8dc6`) — **chưa merge vào `main`** và chưa kiểm chứng dài hạn trên người thật. |
| 7 | Chống ma sát khởi đầu & quay lại (Khởi thế 2p, Hồi đầu sau vắng, Thấu kính Nhịp ngày) | **Đã có nhưng chưa hoàn thiện** | Có mã chạy trên nhánh `assessment/gemini-01` (`61facf1`) — **chưa tích hợp** vào `Khai Nguyên 01` hay `main`. |
| 8 | Phản chiếu nhịp lịch sử (Thiên Cơ Tinh Bàn 7 quẻ) & Lượng sức/giảm cam kết (Tri Nhân TN1/TN2) | **Đã có nhưng chưa hoàn thiện** | Nguyên mẫu cô lập trên PR #44 (`a1ea5cf`) và PR #48 (`7a14d18`); TN2 còn lỗi quá tự tin (ECE 0.18) và chưa thử người thật. |
| 9 | Hệ thống 5 cư dân làng & Vô Danh Lão Nhân (Tiểu Duyên) | **Đã có nhưng chưa hoàn thiện** | 5 NPC trên `main` mới là thoại tĩnh ngắn; Tiểu Duyên (PR #30) chạy cô lập chờ tranh gốc; chưa có NPC Danh sư có chuyên môn & phương pháp truyền thụ thật. |
| 10 | Khung cảnh giới Phàm Nhân → Hóa Thần, Bộ 4 Cổng Chứng Thực, 2 lớp đa đồng hồ, 18 phương pháp & công bằng 4 hoàn cảnh khắc nghiệt | **Đang nghiên cứu** | `Luyện Tâm Vòng 1–3` (PR #73/#74/#76) dừng tại **Tầng 1**, chờ Vương duyệt Lát cắt 1 để chuyển sang nguyên mẫu Tầng 2. |
| 11 | Thế & Cơ, Chiêm Cốt (luật 3 thì Quy Lão), Cốt Kinh 4 pha, Giáp Cốt Lục 6 lớp | **Đang nghiên cứu** | PR #23, PR #28 — mới dừng ở tài liệu thiết kế & mô phỏng chữ, chưa dựng mã thực. |
| 12 | Cơ chế Thiên Uy / Kiếp Thú & trường lực chênh lệch cảnh giới | **Đang nghiên cứu** | PR #75 (`3419beb`) — proof-of-principle mỹ thuật/vật lý cô lập, chưa nối tiến trình thật. |
| 13 | Bộ tư tưởng tự chủ Thiên Đạo / Thiên Luật / 7 hành động can thiệp của Thiên Cơ | **Đang nghiên cứu** | `docs/LAP_DAO.md` (PR #66) — mới là định hướng, còn căng thẳng chưa hợp nhất với `main:GAME_VISION.md` §1, §5, §7. |
| 14 | Luồng chẩn đoán nhập môn cho người mất phương hướng (0A/0B, lọc giá trị, thử nghiệm loại trừ 7 ngày) | **Chưa có** | Hoàn toàn vắng mặt ở mọi nhánh; `lab/truyen-dao/` lần đầu dựng nguyên mẫu cô lập. |
| 15 | Đại bản đồ tri thức đa ngành (6 tầng tri thức + cây tiên quyết + truy xuất theo hoàn cảnh + cập nhật/loại bỏ tri thức lỗi thời) | **Chưa có** | Chưa có kho dữ liệu hay schema trên `main`; lần đầu thiết kế tại TD-02/TD-03 và nguyên mẫu mini trong `lab/truyen-dao/`. |
| 16 | Bộ máy sư phạm khép kín 7 bậc (thực hành có phản hồi sửa sai, tự giải thích, Socratic, chuyển giao, truyền thừa) | **Chưa có** | Chưa có trong sản phẩm; hiện mới có 12 thẻ văn bản + nút tự bấm. |
| 17 | Hệ thống phát hiện & phá Bình cảnh (*Plateau–Dip–Leap*, dừng lỗ chống nhảy phương pháp, lối vào RPL cho người chuyên môn cao) | **Chưa có** | Mới có khung lý thuyết ở Luyện Tâm Vòng 3 & nghiên cứu Truyền Đạo; lần đầu mô phỏng trong `lab/truyen-dao/`. |
| 18 | Hệ thống Danh sư đa chiều có chuyên môn, giới hạn hiểu biết và quan điểm đối lập (8 mô hình truyền thừa) | **Chưa có** | Chưa triển khai trong mã sản phẩm; lần đầu thiết kế kiến trúc tại TD-06. |
| 19 | Bản đồ nguồn lực ngoài đời (thời gian, tài chính, công cụ, môi trường, quan hệ) & nhận diện ràng buộc cấu trúc | **Chưa có** | Hoàn toàn vắng mặt; mọi thất bại dễ bị hiểu ngầm là thiếu chăm chỉ. |
| 20 | Hạ tầng lưu trữ bền vững đa thiết bị (3–5 năm) có mã hóa & chủ quyền dữ liệu người chơi | **Cần nguồn lực bên ngoài** | Cần quyết định kiến trúc cloud/sync mã hóa hoặc dịch vụ đồng bộ cục bộ/tự chủ (vượt phạm vi `localStorage`/IndexedDB 1 trình duyệt). |
| 21 | Nguồn tri thức chuyên môn cấp cao, tài liệu học thuật cập nhật, chuyên gia phản biện thật & cộng đồng đồng đạo ngoài đời | **Cần nguồn lực bên ngoài** | Một ứng dụng web cục bộ không thể tự thay thế sách chuyên khảo, mentor thật, cộng đồng ngành, cơ hội thị trường, tài chính hay chăm sóc y tế/tâm lý chuyên nghiệp. |
| 22 | Lớp AI phản biện/đối thoại động (nếu triển khai ở tương lai) + kiểm soát chi phí API & độ chính xác | **Cần nguồn lực bên ngoài** | Đòi hỏi hạ tầng mô hình ngôn ngữ (BYOK/local LLM/cloud API), chi phí vận hành và cơ chế kiểm chứng nguồn chống bịa đặt (*hallucination*). |
| 23 | Hiệu quả thực chất của Thiên Mệnh trên người thật qua 30 / 90 ngày / 1 năm so với nhóm đối chứng (tự học / app thường / AI phổ thông) | **Chưa xác minh được** | **0 nghiên cứu thực địa dọc trên người thật** tính đến 29/12/2026; mọi nhánh mới chỉ có unit test, mô phỏng kịch bản và kiểm trình duyệt kỹ thuật. |
| 24 | Tác động tâm lý dài hạn của giọng chất vấn nghiêm khắc (`LAP_DAO` §6) và áp lực Kiếp Thú trên người yếu thế/dễ bỏ cuộc | **Chưa xác minh được** | Chưa có thử nghiệm định tính hay định lượng trên người thật; tiềm ẩn rủi ro gây xấu hổ hoặc *learned helplessness* nếu thiếu kiểm soát. |
| 25 | Khả năng đồng hành thực sự vượt quá cảnh giới Trúc Cơ (Kim Đan / Nguyên Anh / Hóa Thần) | **Chưa xác minh được** | Chưa có bất kỳ bằng chứng khoa học hay tiền lệ phần mềm nào chứng minh một ứng dụng đơn lẻ có thể dẫn dắt con người đạt tầm *Big-C* / tổ chức đa năm. |

---

## 5. Kết luận thẳng thắn của TD-01

Nếu trả lời trung thực câu hỏi khởi nguồn ở thời điểm **29/12/2026**:

> **Thiên Mệnh hiện tại CHƯA đủ năng lực, tri thức và điều kiện để đồng hành trọn vẹn cùng một con người từ ngày đầu tiên đến thành tựu phi thường.**

- **Điểm mạnh thật sự đáng trân trọng của Thiên Mệnh hôm nay:** Triết lý nhân bản hiếm có (*không trừng phạt vắng mặt, không đọc trộm nhật ký, không chấm điểm giác ngộ*), chất văn *Văn Đạo* sâu lắng (*Thiên Mệnh truyện*, *Tiểu Duyên*), nền kỹ thuật ghi nhận/lưu trữ nghiêm túc (*Sổ hành trình v2*, *Khai Nguyên 01*), và tư duy kỷ luật cao chống tự lừa dối (*Luyện Tâm Vòng 1–3*).
- **Sự thật cần nhìn thẳng:** Sản phẩm trên `main` hiện mới đủ sức làm **người châm ngọn đèn đầu tiên cho người ĐÃ biết mình cần làm gì ở ngưỡng Phàm Nhân → đầu Luyện Thể**. Từ *người mất phương hướng*, *người thiếu nền tảng*, *người gặp bình cảnh*, *chuyên gia cấp cao*, cho đến hành trình *Luyện Khí → Trúc Cơ → nhiều năm*, Thiên Mệnh mới chỉ có **khung khát vọng và thước đo nghiêm**, chưa có **nền tảng tri thức, bộ máy sư phạm, danh sư thực chất và cầu nối nguồn lực** tương xứng.
- Chính vì vậy, **TD-02 đến TD-10** được xây dựng không phải để tô hồng những gì đã có, mà để thiết kế đúng những năng lực còn thiếu ấy một cách thực tế, khả thi và kiểm chứng được.
