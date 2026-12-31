# Khảo sát cụm VAN-DAO-THE-GIOI (Văn Đạo và tầm nhìn thế giới)

Thiên Tàng 01, Giai đoạn I. Người khảo sát: Claude (phiên phụ), ngày 30/12/2026. Chỉ đọc kho `/home/claude/thien-menh` và GET qua `gh api`. Không sửa gì trong kho.

Lưu ý tên gọi: **Văn Đạo** (文道, nhánh `claude/modest-cori-9m8j5s`) là hồ sơ sáng tác văn chương. **Vấn Đạo** trong `CULTIVATION_PATHS.md` là bảng chọn đường tu Kiếm/Pháp/Thể. Hai thứ khác nhau, dễ lẫn khi tìm bằng máy.

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Ngày / commit | Mức đọc | Ghi chú |
|---|---|---|---|
| `claude/modest-cori-9m8j5s:docs/van-dao/README.md` | fde5cfc, 29/12 | toàn văn | Chỉ mục 9 tác phẩm, gợi ý chỗ đưa vào game, câu hỏi cho chủ dự án |
| `…:docs/van-dao/PHAN-MOT-NHUNG-KHAM-PHA.md` | fde5cfc | toàn văn (~2.600 từ) | 9 mục khám phá về nghề viết, bảng nguồn và mức kiểm chứng |
| `…:docs/van-dao/TIEN-DO.md` | fde5cfc | toàn văn | Tự cấm, bản đã bỏ, kiểm thử, hai vòng đọc lạnh |
| `…:docs/van-dao/tac-pham/06-BAY.md` | fde5cfc | đọc khoảng 1/3 | Đánh giá chất lượng câu văn |
| `…:tac-pham/03-DAU-CHAM.md` | fde5cfc | đọc phần mở | Hình thức công văn |
| `…:tac-pham/01,04,05,07` | fde5cfc | chỉ đếm từ (3.305; 2.422; 6.826; 2.196) | Không đọc nội dung |
| `…:lab/van-dao/nguon/tuc-kinh.js` | fde5cfc | đọc 3 tiết đầu | Kinh 9 tiết, 4 lớp chữ lề |
| `…:lab/van-dao/nguon/do.js` | fde5cfc | chỉ kiểm cấu trúc (401 dòng) | Không chơi thử |
| Commit `789e1af` qua `gh api …/commits/789e1af…` | 29/12 02:34Z | xem siêu dữ liệu | Bản thứ nhất *Nhát kiếm*, *Tức Kinh*, *Độ*; KHÔNG nằm trên nhánh nào (xem §5.7) |
| `main:GAME_VISION.md` | 8b89d65 (10/12) | toàn văn | La bàn, nghiệm thu 09/12 |
| `main:docs/history/GAME_VISION_0.3.3.md` | 8b89d65 | toàn văn | Tầm nhìn cũ, 301 từ |
| `main:GAME_DESIGN.md` | 8b89d65 | đọc ~2/3 | Phiên 1 tới 0.3.7 |
| `main:CULTIVATION_PATHS.md`, `SYSTEMS.md`, `SYSTEM_CONNECTIONS.md`, `ENCOUNTER_DESIGN.md`, `WORLD_LORE.md`, `PLAYER_JOURNEY.md`, `RELATIONSHIP_DESIGN.md` | 8b89d65 | toàn văn | |
| `main:BALANCE.md` | 8b89d65 | lướt (grep công thức) | |
| `main:game/truyen-content.js` | 8b89d65 | chương 1–2, danh sách 20 tiêu đề, tự đếm mẫu | |
| `research/gr01-thien-menh-chi-lo:design/research/gr01/00_TONG_KET_GR01.md`, `01_CHAN_DOAN.md` | 77114a7, 11/12 | toàn văn | Các tệp 02–04 và `luong/` chưa đọc |
| `docs/quality-gates-20261215:design/research/QUALITY_GATES_20261215.md` | 4b319d1, 15/12 | toàn văn | |
| PR #41 NS1 (body 8.332 từ) | mở, nháp | đọc §1a–1e, so sánh, khuyến nghị; lướt Hướng 1–3 | |
| PR #38 TL1, PR #39 TL2 | mở, nháp | đọc body TL1; TL2 chỉ phần đầu | Tài liệu Phần A của TL1 nằm ngoài repo (`C:\Users\PC\...`) |
| PR #40, #45 | đóng / đã merge | body + bình luận | Nội dung Thiên Mệnh truyện + Tàng Kinh Các |
| PR #31, #37 | đã merge | body, merged_by | |
| `research/astra04-khai-thien:design/research/astra04/README.md` | 9c651a8, 13/12 | toàn văn | |
| `research/astra01-thien-canh:design/research/astra01-thien-canh/Vach-Tho.html` | 81574e8 | lướt (chỉ là cảnh tương tác, không có tài liệu md riêng) | |
| `claude/pensive-brown-4mxjs7:docs/HOI-THAM-CLAUDE-01.md` | 3b68f03, 27/12 (PR #71) | toàn văn | Chỉ một dòng nhắc "Văn Đạo" (dòng 66) |
| WebSearch "Cornell lighthouse keeper Elias" | 30/12 | kết quả tìm kiếm | Xác nhận bài Cornell Chronicle 10/2026 và bản arXiv 2605.26492 tồn tại; chưa mở bài, chưa kiểm con số |

## 2. Nguồn chỉ được nhắc đến (chưa mở hoặc không mở được)

- `lab/gr01/bac-da.html` (nguyên mẫu "Bậc đá thứ tư"): GR01 tổng kết §4. Chưa chạy.
- GR01 `02_…`, `03_DONG_TU_V2_VA_MO_PHONG.md`, `04_…`, `luong/*`: có trên nhánh, chưa đọc vì giới hạn thời gian.
- TL1 Phần A `TL1_HAC_VU_DEN_CO.md`: PR #38 nói nằm ở máy chủ dự án (`C:\Users\PC\Documents\ThienMenh-Lab\TL1\`), không có trong repo. **Có nguy cơ thất lạc.**
- `THIEN_MENH_HANDOVER.md` (PR #27, nhánh `docs/thien-menh-research-handover`): GAME_VISION dẫn nhiều lần; thuộc cụm khác.
- Các "nhận xét S5 trong hồ sơ bàn giao": Văn Đạo TIEN-DO dòng 19 dẫn; không rõ tệp nào.
- Judith Zeitlin, *Harvard Journal of Asiatic Studies*, 1994 (ba người vợ bình Mẫu Đơn Đình): Văn Đạo §9 tự nhận "chưa đọc bài".
- Nguồn Trang Tử, Liêu Trai, The Last Express, VTC News: Văn Đạo §9 chỉ đọc trích đoạn; tôi không kiểm.
- Lab NS1 `lab/ns1/huong-1..3.html`, TL2 `huyen-do-dan.html`, ASTRA 04 `Tam-Van-Nhai.html`: chưa chạy.

## 3. Trạng thái phê duyệt

| Công trình | Trạng thái | Lời phê duyệt tìm thấy |
|---|---|---|
| GAME_VISION.md (PR #31) | Đã merge vào main, người merge `phamvanvuong2605`, 09/12 | Đầu tệp: *"Chủ dự án nghiệm thu ngày 09/12/2026."* Body PR #31: *"Chủ dự án đã nghiệm thu nội dung ngày 09/12/2026."* Lưu ý: chỉ các mục "Đã thống nhất" là quyết định; "Đang phát triển", "Câu hỏi mở" thì không. |
| Kim chỉ nam sáng tạo (PR #37) | Đã merge 09/12 | Ghi trong GAME_VISION "(chủ dự án quyết định ngày 09/12/2026)" |
| GAME_DESIGN, SYSTEMS, BALANCE… | Trên main | Không có câu "đã duyệt" riêng; là tài liệu mô tả bản đang chạy |
| GAME_VISION 0.3.3 | Lưu sử, đã được thay | "Tầm nhìn ban đầu được lưu tại…" |
| Thiên Mệnh truyện Quyển I–II + Tàng Kinh Các (PR #40 → #42 → #45) | Nội dung vào main qua PR #45, merge bởi `phamvanvuong2605` 10/12 | PR #40 đóng với bình luận chủ dự án: *"Đóng do đã được thay thế bởi PR #45"*. Body #45 tự ghi "chờ … Chủ dự án nghiệm thu trực tiếp". Không thấy câu "đã nghiệm thu" cho văn truyện. Merge ≠ nghiệm thu văn chương; tôi không suy ra. |
| Văn Đạo (`claude/modest-cori-9m8j5s`) | Nháp trên nhánh, **không có PR**, không merge. Nhánh là một commit mồ côi (không có merge base với main) | README: *"Mọi truyện, tên người, tên đất ở đây là **đề xuất**. Chưa có gì là chính sử cho tới khi chủ dự án duyệt."* |
| GR01 | Nhánh, không PR | *"Toàn bộ là đề xuất nghiên cứu. Không có gì được merge"* |
| Cổng chất lượng 15/12 | Nhánh, không PR | *"Chưa nghiệm thu, không thay thế GAME_VISION.md."* |
| NS1 (PR #41), TL1 (#38), TL2 (#39) | PR mở, nháp | TL1 ghi "[ĐÃ CHỌN]" cho Hướng 1 Hắc Vụ: đó là AI tự chọn trong nghiên cứu, không phải chủ dự án. |
| ASTRA 01, 04 | Nhánh, không PR | Không có |
| Hội Thẩm Claude 01 (PR #71) | PR mở | Không có |

## 4. Đơn vị tri thức

### VD-01 · Khuôn "người giữ" là dấu vân tay của văn máy
- **Luận điểm**: Nhân vật già, ít lời, làm nghề "giữ" một thứ ở mép bóng tối là hình ảnh mà mô hình ngôn ngữ tự rơi vào. Thiên Mệnh đã có nhiều nhân vật kiểu ấy, nên không nên thêm nữa. Những nhân vật đã có thì cứu bằng ham muốn, nợ nần, tật xấu.
- **Nguồn**: Văn Đạo `PHAN-MOT…#1`, `README#Gửi các phiên làm việc khác`.
- **Loại**: phát hiện độc đáo, có căn cứ một phần.
- **Bằng chứng**: Tài liệu dẫn Cornell Chronicle 10/2026: khoảng 20.000 truyện từ 4 mô hình, 51,2% có hải đăng, 48,1% có "keeper". Tài liệu tự nhận chỉ đọc trích đoạn. Tôi kiểm qua tìm kiếm thấy bài báo và bản arXiv 2605.26492 tồn tại với tiêu đề đúng như vậy, nhưng chưa kiểm các con số. Tôi tự đếm `main:game/truyen-content.js`: 12 lần "người giữ" (không phân biệt hoa thường). Tài liệu đếm 10 lần, khác nhau do cách đếm. **Phản chứng/giới hạn**: Nghiên cứu làm trên tiếng Anh. Nó không chứng minh các nhân vật của Thiên Mệnh sinh ra theo lối ấy. Người chơi Việt có "ngửi" ra hay không thì chưa ai đo.
- **Độ tin cậy**: vừa. Hiện tượng có nguồn bên ngoài, nhưng hệ quả với người chơi Việt chỉ là suy luận.
- **Trạng thái**: đề xuất, chưa duyệt.
- **Liên hệ**: mâu thuẫn trực diện với TG-05/GR01 (đề xuất nâng *Người giữ bậc* thành đồng tu) và với GAME_VISION §5 ("người giữ nước lo dòng nước") và §6 (Quy Lão là "người giữ dấu thời gian").
- **Chuyển hóa / chứng thực**: Làm một bộ lọc viết cho mọi phiên sáng tác: kiểm tên vai và nghề của nhân vật mới. Chứng thực bằng thử mù: đưa 10 người đọc một chương cũ và một chương viết lại theo §7, hỏi "chương nào giống máy viết".

### VD-02 · Bí ẩn phải có chủ: "không ai trong truyện muốn cái gì"
- **Luận điểm**: Văn Thiên Mệnh truyện gọn và sạch, nhưng im lặng đứng thay tính cách, dấu vết đứng thay biến cố. Huyền bí chỉ giữ được người đọc khi họ đã sợ mất một ai đó trong ấy. Phải đặt người lên trước bí ẩn.
- **Nguồn**: Văn Đạo `PHAN-MOT…#2`, `#7` (cảnh viết lại chương "Ngọn đèn thứ ba mươi bảy").
- **Loại**: phán đoán nghề viết, kèm phép đo thô.
- **Bằng chứng**: Tài liệu đo trên 20 chương (3.356 âm tiết): "không nói/không trả lời" 8 lần, "đếm, vạch, sổ" 24 lần. Tôi đối chiếu chương 1 trên main: Người giữ đèn "nhìn nó rất lâu", rồi hỏi "Ngươi có thấy nó không?". Bản viết lại của Văn Đạo cho bà keo kiệt, nóng tính, có món nợ "mười hai cân dầu". Đặt cạnh nhau thì thấy bản viết lại có người muốn một điều cụ thể. **Giới hạn**: Văn Đạo tự áp thước đo lên mình và ra kết quả xấu ("nhìn" 104, "như" 105 lần). Chưa có người đọc thật nào so hai bản.
- **Độ tin cậy**: vừa. Chẩn đoán tôi kiểm lại được trên văn bản, nhưng tác động lên người chơi chưa ai đo.
- **Trạng thái**: đề xuất. Văn Đạo ghi rõ bản viết lại "không phải bản thay thế".
- **Liên hệ**: trái với GR01 `01_CHAN_DOAN#4`, nơi gọi văn Thiên Mệnh truyện là "chuẩn giọng văn tốt nhất trong repo".
- **Chuyển hóa / chứng thực**: Thêm một câu hỏi bắt buộc vào mẫu viết NPC và chương truyện: "người này muốn gì ngay trong cảnh này?". Chứng thực bằng thử A/B có người thật: cùng chương 1, hai bản, đo tỷ lệ người đọc mở chương 2 và nhớ được tên nhân vật sau 3 ngày.

### VD-03 · Phép thử "bỏ phép đi": tiên hiệp phải gánh truyện
- **Luận điểm**: Bỏ hết phần tu tiên ra, nếu truyện vẫn đứng nguyên thì tu tiên chỉ là áo khoác. Phép lạ tốt là phép lạ làm cho một điều của đời người trở nên trông thấy được, ví dụ vợ trẻ mãi còn chồng thì già.
- **Nguồn**: Văn Đạo `PHAN-MOT…#4`, TIEN-DO "Tự cấm".
- **Loại**: quyết định thiết kế / nguyên tắc viết.
- **Bằng chứng**: Bảng 6 tác phẩm, mỗi cái nêu một "phép lạ → điều trông thấy". Là tự đánh giá. **Giới hạn**: Đây là tiêu chí, chưa phải phép đo. Người viết dễ tự cho mình đạt.
- **Độ tin cậy**: cao về giá trị công cụ, vì nó hội tụ độc lập với cổng Q1 của Cổng chất lượng ("Nếu bỏ tên, chữ và trang trí tiên hiệp, thành quả có còn mang logic riêng"). Vừa về việc các tác phẩm đã đạt.
- **Trạng thái**: đề xuất. Q1 cũng chưa nghiệm thu.
- **Liên hệ**: Cổng chất lượng Q1 (TG-07). ASTRA 04 có cùng tinh thần: "Học bay giải quyết việc đi lại của một người. Nối cầu thay đổi đường đi của những người còn lại."
- **Chuyển hóa / chứng thực**: Gộp thành một cổng chung cho văn, kỳ ngộ và vùng đất. Chứng thực bằng hai người duyệt độc lập áp phép thử lên 5 kỳ ngộ hiện có, đo mức đồng thuận.

### VD-04 · Danh sách cấm chỉ chống được khuôn cũ; khuôn mới cần người đọc lạnh đọc liền
- **Luận điểm**: Khi đã cấm khuôn cũ, người viết sẽ tạo ra khuôn của mình. Văn Đạo gặp hai lần: "cái vặt vãnh thắng cái siêu phàm", rồi "người đàn bà biết mà không nói". Chỉ người đọc chưa biết gì, đọc liền một mạch, mới thấy được. Câu hỏi đúng là: "tới truyện thứ mấy thì bạn đoán được?".
- **Nguồn**: Văn Đạo `PHAN-MOT…#6`, `#8` (6 câu hỏi đọc lại), `TIEN-DO#Vòng đọc lạnh thứ hai`.
- **Loại**: phát hiện độc đáo về quy trình.
- **Bằng chứng**: Hai vòng đọc lạnh do tác nhân máy làm. Vòng một có 3 người đọc, một bị ngắt vì hết hạn mức. Vòng hai có 2 người đọc. Có ghi lại những gì đã sửa và những gì không theo. **Giới hạn**: Tài liệu tự nói "Chưa có người thật nào đọc… không cảm động thay người được". Theo Cổng chất lượng Q6, người đọc máy cùng hệ có độc lập thật hay không vẫn là câu hỏi.
- **Độ tin cậy**: vừa-cao. Quy trình có dấu vết thật và đã bắt được lỗi thật (ví dụ luật thời gian ở chương 11 *Nhát kiếm*).
- **Trạng thái**: đề xuất.
- **Liên hệ**: Cổng chất lượng Q6. Thiên Tàng giai đoạn IV (cơ chế phản biện).
- **Chuyển hóa / chứng thực**: Biến thành nghi thức chuẩn cho mọi lô từ 4 tác phẩm trở lên của cùng một người viết. Chứng thực: ghi số khuôn mới mà mỗi vòng tìm ra, rồi so với một lô không qua vòng đọc.

### VD-05 · Tương tác chỉ đáng có khi người chơi có lỗi hoặc có công thật; không gắn thưởng
- **Luận điểm**: Trong *Độ*, điều người chơi đã nghe chỉ hiện ra thành câu có thể nói vào đúng lúc cần, và game không báo "đã có manh mối" (biết không tự thành làm). Bỏ lỡ là có thật, nhưng không có đường cụt oan. Không chấm điểm, không gọi kết nào là xấu. Gắn phần thưởng thì người chơi sẽ tra cách cứu bà Tám.
- **Nguồn**: Văn Đạo `PHAN-MOT…#5`, `README#Nếu muốn đưa vào game`, `TIEN-DO#Bằng chứng kiểm thử`.
- **Loại**: quyết định thiết kế, có kiểm thử máy.
- **Bằng chứng**: Tài liệu nói `kiem-tra.cjs` đi hết 12.832 trạng thái, tới đủ 18 kết, không có chỗ cụt. Mô phỏng bấm ngẫu nhiên qua 625 cách ngồi: bà Tám sống 44,9%, chết 37,8%, đò chìm 17,3%. Đây là mô phỏng, tôi không chạy lại. Câu "có thưởng thì tra cách" là suy luận, nhất quán với Deci, Koestner & Ryan 1999 mà GR01 dẫn (tôi không kiểm). **Giới hạn**: Tài liệu tự nhận "nhãn lựa chọn cứu bà Tám vẫn khá lộ" và chưa có người chơi thật.
- **Độ tin cậy**: cao về tính đúng kỹ thuật như tài liệu ghi. Thấp về cảm nhận người chơi.
- **Trạng thái**: đề xuất.
- **Liên hệ**: GAME_VISION §5 "trải nghiệm kể chuyện… không được tối ưu thành nơi phát thưởng" (Đã thống nhất). GR01 "đời thực là chất liệu" (TG-04). ENCOUNTER_DESIGN (kỳ ngộ hiện có thưởng chỉ số).
- **Chuyển hóa / chứng thực**: Thành mẫu "kỳ ngộ không thưởng" cho Thanh Trúc Lâm: `do.js` độc lập DOM, có thể nhúng. Chứng thực: 5 người chơi thật mỗi người đi 2 lần, đo tỷ lệ chơi lại tự nguyện và số người đi tìm "lời giải" bên ngoài.

### VD-06 · Lúc đột phá: tả thân thể trước, con số sau; thế giới phải làm người ta thèm bay
- **Luận điểm**: Một thế giới tu tiên mà không ai thèm thành tiên thì mọi chuyện về cái giá của tu tiên đều vô nghĩa. Khi nhân vật đột phá, câu kiểu "Hôm qua tôi còn phải bò" mạnh hơn mọi thanh kinh nghiệm.
- **Nguồn**: Văn Đạo `PHAN-MOT…#4`, tác phẩm `06-BAY.md` (cảnh đứng dậy trong gió tháng thứ chín).
- **Loại**: phát hiện / nguyên tắc viết.
- **Bằng chứng**: Tôi đọc đoạn ấy trong *Bay*: câu văn cụ thể, có thân thể (đầu gối "cáu", gót chân "đi xuống trong đá như rễ"), có niềm vui thật. Chất lượng cao hơn rõ rệt so với văn mô tả hệ thống trên main. **Giới hạn**: Chỉ là phán đoán thẩm mỹ, của cả tác giả lẫn của tôi.
- **Độ tin cậy**: vừa.
- **Trạng thái**: đề xuất. README gợi ý đọc *Bay* "lúc lên đại cảnh giới".
- **Liên hệ**: Ngộ Linh trên main (`PLAYER_JOURNEY`, `GAME_DESIGN#0.3.3`) hiện hiển thị +4 sinh mệnh, +1 phòng ngự, tu vi. GAME_VISION §1 "Đừng chỉ khiến người chơi mạnh hơn. Hãy khiến hành trình… đáng nhớ hơn". Thể đạo (Thiết Cốt Công).
- **Chuyển hóa / chứng thực**: Viết lại lời dẫn Ngộ Linh và Khai Mạch theo thứ tự "thân thể → thế giới → số". Chứng thực: so hai bản lời dẫn với người chơi thật, hỏi sau 1 tuần họ còn nhớ gì về lần đột phá.

### VD-07 · Lề sách: người đọc là người viết lề thứ năm
- **Luận điểm**: Hai người có thể thân nhau chỉ qua lề một cuốn sách. *Tức Kinh* có 9 tiết kinh và 4 lớp chữ lề viết qua nhiều thời đại (đạo sĩ trẻ, kẻ cướp học chữ, người lính, chính đạo sĩ ấy lúc già). Người chơi được viết lề của mình. Lời ấy không bị phân tích, không bị chấm, có thể sửa, xóa, chép ra.
- **Nguồn**: Văn Đạo `PHAN-MOT…#3` (ba người vợ bình Mẫu Đơn Đình), `lab/van-dao/nguon/tuc-kinh.js`, README.
- **Loại**: phát hiện độc đáo về hình thức.
- **Bằng chứng**: Tôi đọc 3 tiết. Hình thức chạy được và giọng các lớp lề phân biệt rõ, có hài hước (lề son: "tưởng có vàng"). Kiểm thử máy theo TIEN-DO: viết/sửa/xóa/tải lại đúng, HTML không chạy. Nguồn lịch sử (Zeitlin 1994) tài liệu tự nhận chưa đọc. **Giới hạn**: Khóa `localStorage` riêng, chưa có đường xuất/xóa trong `game/storage.js`.
- **Độ tin cậy**: cao về sự phù hợp với GAME_VISION §5 (lời khắc là sự kiện, trả lại nguyên văn) và §7 (quyền xóa, quyền mang đi). Thấp về tác động.
- **Trạng thái**: đề xuất. README đề nghị đưa vào Tàng Kinh Các "nếu chủ dự án đồng ý".
- **Liên hệ**: Tàng Kinh Các (main). Hồi Âm (main, PR #45). NS1 Hướng 3 "Hồi Âm Dấu Xưa". GR01 nguyên tắc 3 ("động từ không đòi xong").
- **Chuyển hóa / chứng thực**: Một tiết mở theo kỳ, lề người chơi viết thì đi qua Hồi Âm 7/14/30 ngày. Chứng thực: đo tỷ lệ người chơi tự viết lề ít nhất một lần và tỷ lệ quay lại đọc lề của mình. Không đọc nội dung lề.

### TG-01 · Hai bài kiểm tra bắt buộc, không bài nào đứng trên bài nào
- **Luận điểm**: Bài 1: game phải đáng chơi kể cả khi người chơi không ghi gì. Bài 2: khi có ghi, cây cầu sang đời thực phải tạo giá trị thật, không thu nhỏ thành bảng điểm năng suất.
- **Nguồn**: `main:GAME_VISION.md#1`.
- **Loại**: tư tưởng / quyết định (Thiên Đạo).
- **Bằng chứng**: Đây là quyết định, không phải phát hiện. Kế thừa từ bàn giao PR #27. **Giới hạn**: Không có thước đo chính thức. NS1 tự chấm "4/10" và "4,5/10" là điểm cảm tính.
- **Độ tin cậy**: cao về tính chính thức.
- **Trạng thái**: Đã thống nhất, nghiệm thu 09/12.
- **Liên hệ**: TG-06 (bằng chứng trượt bài 1). Cổng chất lượng §1.
- **Chuyển hóa / chứng thực**: Biến hai bài thành hai kịch bản kiểm tra cố định có đo: hồ sơ không ghi gì chơi được bao lâu trước khi cạn (NS1 đo 10–15 phút); hồ sơ có ghi 7 ngày thật.

### TG-02 · Tu luyện tâm nằm ngoài cơ chế; game không bao giờ phán "ngươi đã hiểu ra"
- **Luận điểm**: Tu thân đo được, thuộc nhân vật. Tu tâm thuộc người chơi, không đo. Sự tự hiểu không tạo sức mạnh, không mở khả năng. Game chỉ ghi sự kiện.
- **Nguồn**: `GAME_VISION#4`.
- **Loại**: tư tưởng.
- **Bằng chứng**: Quyết định chủ dự án, kèm loại bỏ rõ ràng các hướng cũ ("Chân Văn", "Nghiệm → Nhãn quan" ở Lab01). **Mâu thuẫn còn treo**: Tâm cảnh vẫn góp tối đa 18 tu vi (`SYSTEM_CONNECTIONS`, `BALANCE#Cảnh giới 0.3.3`). Tài liệu tự để ngỏ.
- **Độ tin cậy**: cao.
- **Trạng thái**: Đã thống nhất.
- **Liên hệ**: Văn Đạo VD-07 (lề không chấm). Tàng Kinh Các 3/7/21 ngày (tính sự kiện, không phán xét).
- **Chuyển hóa / chứng thực**: Thành quy tắc tự kiểm mã: không hàm nào đọc văn bản tự do của người chơi để ra số. Kiểm bằng grep và test tĩnh.

### TG-03 · Phần thưởng là thứ sở hữu; ký ức là thứ đã trải qua và thế giới cùng nhớ
- **Luận điểm**: Một cuộc gặp không trao gì vẫn là sự kiện, được ghi và tiếp nối. Thế giới nhớ sự kiện, không đọc suy nghĩ, không bịa quá khứ.
- **Nguồn**: `GAME_VISION#5`.
- **Loại**: tư tưởng.
- **Bằng chứng**: Quyết định. Trên main đã thực hiện một phần qua Thiên Địa Ký và lời chào theo mốc (`RELATIONSHIP_DESIGN`). NS1 §1e ghi các chỗ đứt: Tạ Vân về làng chỉ còn 2 câu tĩnh; chọn cảm ngộ nào cũng không NPC nào đổi.
- **Độ tin cậy**: cao về nguyên tắc. Thực thi còn mỏng.
- **Trạng thái**: Đã thống nhất.
- **Liên hệ**: VD-05 (*Độ* nhớ người chơi đã nghe gì, đã ngồi đâu). Hồi Âm.
- **Chuyển hóa / chứng thực**: Mọi nội dung kể chuyện mới cần khai báo "sự kiện nào nó ghi, ai nhắc lại về sau". Chứng thực: đếm số sự kiện ghi xong mà không bao giờ được nhắc lại.

### TG-04 · Đời thực là chất liệu, không phải tiền tệ
- **Luận điểm**: Cây cầu đang vận hành như quầy đổi tiền. Việc thật thành một đơn vị đồng nhất (EXP, ngọn đèn), đơn vị ấy mở nội dung viết sẵn có hạn. Vì thế truyện cạn vào ngày hoạt động thứ 20, và hai người chơi cùng cảnh giới gần như giống nhau.
- **Nguồn**: GR01 `00_TONG_KET#1,#5`, `01_CHAN_DOAN#1`.
- **Loại**: giả thuyết cần kiểm chứng. Phần cơ chế là sự thật đã kiểm.
- **Bằng chứng**: GR01 ghi [Sự thật] luật trong `tu-hanh.js` là "Một chương mới cho mỗi ngày có ít nhất một ngọn đèn", 20 chương. Tôi đếm được đúng 20 tiêu đề chương (Quyển I–II) trong `truyen-content.js`. Body PR #45 xác nhận luật này. `SYSTEM_CONNECTIONS` và `GAME_DESIGN#Phiên 1` cho thấy mục tiêu → EXP, linh thạch, linh lực. **Phản chứng**: GR01 tự ghi luồng phản biện đọc cùng dữ kiện là "thiếu nội dung và khóa sai chỗ". Mẫu chỉ một người chơi. Phép thử quyết định (người thử có hỏi "ngồi đủ thì được gì?" không) chưa làm.
- **Độ tin cậy**: vừa. Chẩn đoán cơ chế chắc. Nguyên lý thay thế chưa thử.
- **Trạng thái**: đề xuất, không PR.
- **Liên hệ**: Mâu thuẫn với chính sản phẩm đã merge (M1, xem §5.6) và với Hội Thẩm 01 ("việc ngoài đời đổi thành ánh sáng" là "phần có linh hồn nhất"). Cùng hướng với VD-05.
- **Chuyển hóa / chứng thực**: Tách chương truyện khỏi điều kiện "ngày có đèn". GR01 nói "Nên làm dù chọn hướng nào". Chứng thực: so tỷ lệ quay lại ngày 21–40 giữa hai bản, có người thật.

### TG-05 · Thế giới cần ít nhất một người ngang hàng
- **Luận điểm**: Cả bảy nhân vật có tên đều là người lớn tuổi, người dẫn dắt, người canh hoặc người bán. Vai người dẫn dắt luôn bị kéo về phía khuyên bảo, đúng điều GAME_VISION phải viết luật để chặn.
- **Nguồn**: GR01 `01_CHAN_DOAN#1.5`. `GAME_VISION#5 Giọng nói của NPC`.
- **Loại**: phát hiện độc đáo / chẩn đoán.
- **Bằng chứng**: Tôi kiểm `RELATIONSHIP_DESIGN` (Tạ Vân, An, Lâm, Người giữ đèn, Đào) cộng hai nhân vật nghiên cứu (Vô Danh Lão Nhân, Quy Lão): đúng như mô tả. NS1 lỗi 8: An nói "Ngươi đã ghi việc hôm nay chưa?". Văn Đạo vòng đọc hai liệt kê tập truyện còn thiếu "tình bạn của người trẻ", "hai kẻ ngang sức". Hai nguồn độc lập cùng thấy thiếu người ngang hàng. **Giới hạn**: Phương án "Người giữ bậc làm đồng tu" chưa người thật thử. GR01 tự nhận cơ sở ngồi cùng giúp làm việc "mỏng" (thử nghiệm thực tế ảo n=12).
- **Độ tin cậy**: cao về chẩn đoán. Thấp về phương án.
- **Trạng thái**: đề xuất.
- **Liên hệ**: Xung đột với VD-01: phương án của GR01 chọn đúng một "người giữ" làm vạch đếm, tức hai motif Văn Đạo khuyên tránh.
- **Chuyển hóa / chứng thực**: Thiết kế một đồng tu trẻ, ngang tuổi, có tham vọng và biết ghen, không phải người giữ. Chứng thực bằng thử 7 ngày theo quy trình GR01 (5 câu hỏi, 5 điều kiện loại bỏ).

### TG-06 · Bài kiểm tra 1 đang trượt vì chiến đấu bị khóa sau mục tiêu đầu tiên
- **Luận điểm**: Không ghi gì thì không có Mộc Kiếm, nên mọi ải và bãi giao chiến bị khóa, và thế giới cạn sau 10–15 phút. Bậc Hậu kỳ/Viên mãn Luyện Khí lại khóa bằng võ học Tiểu thành từ chiến đấu. Đường đời thực và đường chiến đấu chặn nhau theo cả hai chiều.
- **Nguồn**: PR #41 §1a, §1c, §1e (chỗ đứt 4). GR01 `01_CHAN_DOAN#4`. `GAME_VISION#3 Câu hỏi mở`.
- **Loại**: phát hiện có căn cứ (đo trên bản chạy).
- **Bằng chứng**: NS1 chơi hồ sơ mới ở 1920×1080. `GAME_DESIGN#Phiên 1`: "Phần thưởng đầu tiên cấp Mộc Kiếm". **Giới hạn**: Một người thử, là AI.
- **Độ tin cậy**: cao về cơ chế.
- **Trạng thái**: Phát hiện. Cách giải là câu hỏi mở của chủ dự án (NS1 câu hỏi 4).
- **Liên hệ**: TG-01.
- **Chuyển hóa / chứng thực**: Có thể sửa mà không đổi tư tưởng: Mộc Kiếm đến từ thế giới (vd. kỳ ngộ), không từ cây cầu. Chứng thực: đo lại thời gian chơi của hồ sơ không ghi.

### TG-07 · Cổng chất lượng Q0–Q6 và một kết quả có thể bác bỏ
- **Luận điểm**: Trước khi xây, viết hợp đồng chất lượng có mốc A/B/C. Có bảy cổng, không lấy trung bình bù lỗi trọng yếu. Tự phản biện không được gọi là độc lập.
- **Nguồn**: `docs/quality-gates-20261215:…QUALITY_GATES_20261215.md#2–#5`.
- **Loại**: quyết định quy trình (đề xuất).
- **Bằng chứng**: Không có. Tài liệu ghi rõ chưa chạy các bản Phá Giới/Thăng Hoa. **Giới hạn**: Viết cho đồ họa, chưa áp cho văn.
- **Độ tin cậy**: vừa.
- **Trạng thái**: chưa nghiệm thu.
- **Liên hệ**: VD-03 (Q1), VD-04 (Q6). Văn Đạo là ví dụ gần nhất đã tự làm theo tinh thần này, dù không dẫn nó.
- **Chuyển hóa / chứng thực**: Dùng làm khung trạng thái cho mỗi đơn vị Thiên Tàng (Đang nghiên cứu / Bảo lưu / Chạm giới hạn / Ứng viên). Chứng thực: áp thử lên 3 công trình cũ xem có phân loại nhất quán không.

### TG-08 · Hắc Vụ là "Trầm Khí": một luật địa lý-thủy lợi nối hai mạch truyện đang tách
- **Luận điểm**: Hắc Vụ là khí nặng rỉ từ lõi Tây Lĩnh, chảy như nước chậm. Đền cổ là công trình chia nước và xả khí do người đo nước cổ dựng, bị bỏ sau một biến cố địa tầng. Không ma vương, không ai có tội. Bảy quy luật quan sát được L1–L7.
- **Nguồn**: PR #38 TL1 §2. PR #41 §1e (chỗ đứt 1: Hắc Vụ biến khỏi cốt truyện từ 0.3.4).
- **Loại**: quyết định thiết kế (đề xuất) / phát hiện độc đáo.
- **Bằng chứng**: TL1 đối chiếu chi tiết với main (máng nước, vạch đá, sổ chia nước, Thạch Vệ). Nguyên mẫu có 17 test và 11 kiểm tra trình duyệt theo body PR. **Giới hạn**: Tài liệu đầy đủ nằm ngoài repo. "[ĐÃ CHỌN]" là AI tự chọn.
- **Độ tin cậy**: vừa. Nhất quán nội tại tốt, nhưng chưa chủ dự án nào duyệt.
- **Trạng thái**: PR nháp mở.
- **Liên hệ**: Thiên Mệnh truyện Quyển I–II (đèn thứ 37, Thạch Vệ, Giếng Trầm) dùng cùng các mảnh. NS1 câu hỏi 3. Truyện *Nhát kiếm chưa tới* của Văn Đạo đề xuất một vùng đất có luật riêng ("Quyết định chính sử lớn").
- **Chuyển hóa / chứng thực**: Thành luật thế giới cho kỳ ngộ, nhịp sương theo giờ và lịch NPC. Chứng thực: kiểm tính nhất quán, mọi nội dung mới không vi phạm L1–L7. Kiểm bằng danh sách soát.

## 5. Đánh giá thực chất theo bảy câu hỏi

**(1) Giá trị nhất.**
- Tôi kiểm thấy hai bộ có giá trị lâu dài nhất là bộ tư tưởng đã nghiệm thu của GAME_VISION (TG-01 đến TG-03) và bộ công cụ nghề viết của Văn Đạo (VD-02 đến VD-05). Bộ thứ nhất nói *điều gì không được làm với người chơi*. Bộ thứ hai nói *làm sao để chữ sống*. Trong kho chưa có tài liệu nào khác làm được vế thứ hai.
- Chẩn đoán "tiền tệ" của GR01 (TG-04) là khung giải thích mạnh nhất cho các vấn đề tầm nhìn.

**(2) Độc đáo.**
- Lề sách nhiều đời của *Tức Kinh*, người chơi là người viết lề thứ năm (VD-07).
- "Biết không tự thành làm" trong *Độ* (VD-05).
- Quy trình đọc lạnh liền mạch để bắt khuôn mới (VD-04).
- Cách đọc bốn "vòng lõi" là bốn đồng tiền của cùng một phép đổi (GR01).
- *Dấu chấm* (truyện bằng công văn giữa Thổ Địa và Ty Sổ Bộ, một dấu chấm phân biệt Thái và Khuyển). Tôi đọc phần mở: hình thức đứng được và có nhịp hài.

**(3) Có căn cứ khoa học.**
- Mạnh nhất về sự thật là các phép đo cơ chế (TG-04, TG-06): tôi kiểm lại được trên mã và tài liệu.
- Căn cứ ngoài: Cornell (VD-01) tồn tại, còn con số tôi chưa kiểm. Deci, Koestner & Ryan 1999, do GR01 dẫn và tự thu hẹp phạm vi sau phản biện, tôi chưa kiểm. Thử nghiệm thực tế ảo n=12, GR01 tự nhận mỏng.
- Văn Đạo §9 là bảng nguồn trung thực hiếm có: ghi rõ từng nguồn "đọc trích đoạn" hay "chưa đọc".

**(4) Giả thuyết cần kiểm chứng.**
- Văn viết lại theo VD-02 có giữ người đọc tốt hơn không.
- Độ không thưởng có được chơi lại tự nguyện không.
- Tách truyện khỏi "ngày có đèn" có làm tăng quay lại sau ngày 20 không.
- Đồng tu có giúp làm việc không.
- Tất cả đều có chung một điểm nghẽn: **không có người chơi thật**. Văn Đạo, GR01, Hội Thẩm 01 và Cổng chất lượng đều tự nói như vậy.

**(5) Thành quả quan trọng chưa được kế thừa.**
- Toàn bộ Văn Đạo (khoảng 22.000 chữ, 9 tác phẩm, phòng trải nghiệm có kiểm thử) không có PR, không có công trình nào trích dẫn. Tôi grep main không thấy "Văn Đạo", "Tức Kinh" hay "bà Tám".
- Hội Thẩm 01 viết ngày 27/12, trước Văn Đạo, nên không thể kế thừa nó.
- Nguyên tắc 2 và 3 của GR01 chưa đi vào GAME_VISION hay công trình nào sau đó mà tôi đọc.
- Đề xuất "tách truyện khỏi điều kiện ngày có đèn" chưa ai làm.
- Hai câu thoại Đào đã duyệt (PR #33) chưa vào main, theo Hội Thẩm 01 (tôi không kiểm lại).
- TL1 Phần A nằm ngoài repo.

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.**
- *Đánh giá văn Thiên Mệnh truyện*: GR01 gọi là "chuẩn giọng văn tốt nhất repo". Văn Đạo đo ra "không ai trong truyện muốn cái gì", dư "người giữ", dư "đếm/vạch/sổ". Hai đánh giá có thể cùng đúng: sạch về câu nhưng chết về người. Nhưng chưa ai hòa giải chúng, và đây là chuẩn mà các phiên viết sau sẽ bắt chước.
- *Người giữ bậc*: GR01 muốn nâng một nhân vật "người giữ… khắc mỗi ngày một vạch" thành trung tâm. Văn Đạo khuyên "đừng thêm 'người giữ…' nào nữa" và liệt "vạch đếm" vào danh sách cấm. Đây là xung đột trực diện giữa hai công trình độc lập.
- *GAME_VISION và Văn Đạo*: GAME_VISION §5 (đã nghiệm thu) lấy "người giữ nước lo dòng nước" làm ví dụ đời thường tốt. §6 gọi Quy Lão là "người giữ dấu thời gian". Văn Đạo không đòi sửa tầm nhìn, nhưng khuyến nghị của nó đụng vào ví dụ trong một văn bản đã duyệt.
- *"Tiền tệ" và "chất liệu"*:
  - Tầm nhìn 0.3.3: hành trình "phản ánh" việc đã ghi; cảnh giới "mở đường gặp gỡ".
  - GAME_VISION hiện hành §3: "Mục tiêu, nỗ lực… là thứ nuôi nhân vật". Đồng thời cảnh báo chính mẫu "Đạt đủ điểm để mở khóa".
  - Ngày hôm sau, 10/12, PR #45 được merge với luật "mỗi ngày có đèn mở đúng một chương" và lời hứa "Mỗi việc ngươi hoàn thành ngoài đời sẽ thắp thêm ánh sáng".
  - GR01 (11/12) gọi đó là quầy đổi tiền.
  - Hội Thẩm 01 (27/12) khen "việc ngoài đời đổi thành ánh sáng" là phần có linh hồn nhất.
  - Vậy là ba nguồn mâu thuẫn nhau, và bản chạy thật nghiêng về phía "tiền tệ". Tầm nhìn không mâu thuẫn với chính nó (nó để "Đang phát triển"), nhưng mã đã merge đi trước tầm nhìn.
  - Từ 0.3.3 sang hiện hành, tầm nhìn *thêm* lớp chứ không lật: thêm hai bài kiểm tra, tu tâm ngoài cơ chế, ký ức tách thưởng, quyền im lặng. Bảng trụ cột 0.3.3 bị bỏ, hướng "Nghề nghiệp, chế tạo, động phủ" không còn được nhắc.
- *Nghĩa của "Văn Đạo"*: Hội Thẩm 01 dùng "Văn Đạo" theo nghĩa *chương truyện và Hồi Âm dùng dữ kiện thật của ngày*, tức văn cá nhân hóa theo dữ liệu. Văn Đạo của modest-cori đề nghị văn *độc lập với dữ liệu và phần thưởng* (Độ không thưởng; *Bay* đọc theo mốc cảnh giới, không theo việc). Đây là hai hướng khác nhau dưới cùng một tên. Thiên Tàng nên tách tên.
- *Hệ cảnh giới*: Văn Đạo tự ghi các bậc tu hành trong từng truyện (Nặng/Nhẹ/Lặng/Không, kết anh, ba tiếng sét) không khớp nhau và không khớp Luyện Khí–Trúc Cơ của game.
- *Trùng lặp*: NS1 Hướng 3 "Hồi Âm Dấu Xưa", Hồi Âm trên main, *Tức Kinh* và Cốt tu "lời khắc" đều là biến thể của "lời người chơi quay lại sau thời gian". Bốn nhánh chưa ai nối với nhau.

**(7) Vấn đề đã phát hiện nhưng chưa giải quyết.**
- Khuôn "người đàn bà biết mà không nói" trong 4 truyện (Văn Đạo tự ghi).
- Nhãn lựa chọn cứu bà Tám quá lộ.
- An nói câu nhắc việc (NS1 lỗi 8). Hội Thẩm có nhắc, tôi chưa kiểm main hiện có còn không.
- Tâm cảnh góp tu vi, trái tinh thần TG-02 (câu hỏi mở).
- Hắc Vụ đứt khỏi cốt truyện.
- **Phát hiện của tôi:** TIEN-DO viết rằng các bản đã bỏ "còn trong lịch sử git, lần ghi 789e1af". Nhưng nhánh `modest-cori` hiện là **một commit mồ côi, không cha** (fde5cfc). `789e1af` chỉ còn truy được bằng SHA qua API GitHub (3 tệp: bản đầu *Nhát kiếm*, *Tức Kinh*, *Độ*), không nằm trên nhánh nào. Commit treo có thể bị GitHub dọn. Lời hứa "còn trong git" của tài liệu đang sai một phần và có nguy cơ mất hẳn.

## 6. Ứng viên hồ sơ chuyển hóa

### CH-1 · VD-02 + VD-06 → Lời dẫn đột phá và NPC "có chủ"
- **Tri thức**: Bí ẩn phải có chủ; tả thân thể trước con số.
- **Nguyên lý**: Mỗi lời của NPC ở thời điểm quan trọng phải để lộ một ham muốn cụ thể. Mỗi mốc cảnh giới phải được cảm bằng thân thể trước khi được báo bằng số.
- **Năng lực Thiên Mệnh**: Viết lại lời dẫn Ngộ Linh/Khai Mạch và lời Người giữ đèn ở 3 mốc, theo mẫu của cảnh §7. Không đổi cơ chế, chỉ đổi văn và thứ tự hiển thị (số sau chữ).
- **Trải nghiệm người chơi**: Lần đột phá đầu là một khoảnh khắc nhân vật *đứng dậy được*, không phải một bảng +4 HP. Người giữ đèn là người có tật, có nợ.
- **Giá trị thực tế**: Đáp GAME_VISION §1 ("đáng nhớ hơn") mà không thêm hệ thống. Chi phí thấp, đảo ngược được.
- **Chứng thực**: Thử A/B với 6–10 người thật: bản hiện hành và bản viết lại. Đo hai thứ: sau 7 ngày nhớ được gì về lần đột phá, và tả Người giữ đèn bằng ba từ. Áp thêm vòng đọc lạnh VD-04 trước khi thử. Cần chủ dự án duyệt văn vì chạm nhân vật đã có. **Nên thực thi trước tiên.**

### CH-2 · VD-05 + TG-03 + TG-04 → Kỳ ngộ không thưởng "Độ" làm phép thử cho nguyên lý "chất liệu"
- **Tri thức**: Tương tác chỉ có giá trị khi người chơi có lỗi hoặc có công thật; thưởng làm người ta tra lời giải; đời thực/thế giới là chất liệu, không là tiền.
- **Nguyên lý**: Có một loại nội dung không bao giờ mở bằng đơn vị đếm được, mà mở bằng hoàn cảnh (hiếm, theo quãng dài). Kết quả của nó chỉ là ký ức.
- **Năng lực Thiên Mệnh**: Nhúng `do.js` (độc lập DOM) thành một kỳ ngộ hiếm ở bờ suối. Sự kiện ghi vào Thiên Địa Ký. Bà Khứu hoặc một NPC nhắc lại về sau ("Bà ấy nín.").
- **Trải nghiệm người chơi**: Một đêm đò có cái giá thật; chơi lại để hiểu, không phải để lấy đồ.
- **Giá trị thực tế**: Là phép thử rẻ nhất cho tranh chấp "tiền tệ / chất liệu". Nếu người chơi vẫn hỏi "được gì?", cách đọc "thiếu nội dung" của phản biện GR01 thắng.
- **Chứng thực**: Đo chơi lại tự nguyện, thời gian ở lại màn kết, và số người rời game ngay sau khi biết không có thưởng. Cần người thật. **Có thể thực thi dạng lab tách rời ngay; đưa vào main cần chủ dự án, vì kỳ ngộ mới chạm chính sử.**

### CH-3 · VD-07 → Tức Kinh trong Tàng Kinh Các: chưa nên thực thi đầy đủ
- **Tri thức**: Thân nhau qua lề sách. Lời người chơi là sự kiện, trả lại nguyên văn.
- **Nguyên lý**: Một không gian chiêm nghiệm mà người chơi chỉ viết nếu muốn, game không đọc nghĩa.
- **Năng lực**: Một tiết mở theo kỳ, lề người chơi đi qua Hồi Âm.
- **Kết luận**: **Chưa nên thực thi** cho tới khi có quyết định về bốn biến thể "lời quay lại" đang trùng nhau (Hồi Âm main, NS1 Hướng 3, Cốt tu lời khắc, Tức Kinh) và về câu hỏi mở GAME_VISION §5 "Không gian riêng có hình thức nào". Thêm lối thứ năm trước quyết định ấy sẽ lặp đúng bệnh "nhiều đồng tiền song song" mà GR01 chẩn đoán. Việc làm được ngay: đưa *Tức Kinh* thành *sách đọc* không có lề viết, để thử giọng.
- **Chứng thực khi tới lúc**: Tỷ lệ người viết ít nhất một lề và tỷ lệ mở lại. Kiểm tĩnh rằng không mã nào đọc nội dung lề. Kiểm có xuất/xóa trong `game/storage.js`.
