# Kết quả chấm E-A · Khế Ước Tuần (phần đọc R1–R7 và xếp hạng)

Người chấm độc lập, chấm mù hai bài P và Q. Phần máy (M1–M8) đã chạy riêng, cả hai đều đạt, nên không chấm lại ở đây. Chỗ che "[mã-nội-bộ]" / "[kho nội bộ]" không được tính cộng hay trừ.

Ngoài việc đọc, tôi chạy một kịch bản dò hành vi trong /tmp/chamEA (chỉ import mô-đun, không sửa bài) để kiểm vài điều mà phần thiết kế nói.

## Bảng điểm

| Mục | P | Q |
|---|---|---|
| R1 Trích dẫn đúng, đúng đối tượng | **2**. Mọi trích dẫn then chốt tôi kiểm đều khớp, kể cả con số. Bài tự loại Wang 2021 khỏi phần căn cứ cho Nếu–Thì: "Wang, Wang & Gai 2021 không làm căn cứ cho Nếu–Thì vì bài về MCII". Bài còn hạ mức tin của BYAF bằng phân tích ít thiên lệch (g = 0,11, khoảng tin cậy chứa 0). | **1**. Các trích dẫn có thật và đúng số trang. Nhưng Wang 2021 (MCII) bị đặt chung hàng với Gollwitzer & Sheeran để làm căn cứ "Nếu–thì": "gộp MCII chỉ g = 0,336 → Khuôn bắt buộc; kỳ vọng khiêm tốn". Như vậy là dùng phân tích MCII để định mức cho Nếu–Thì đơn thuần, đúng điều thang chấm cấm (bài có ghi chữ "MCII" nên chỉ trừ một điểm). Bài cũng dẫn Carpenter 2013 "tăng chấp thuận" mà không nêu rằng phân tích ít thiên lệch cho hiệu ứng gần 0. |
| R2 Khoảng Lắng có lý do, là tham số tạm, nhận ra tài liệu không thống nhất | **2**. "6 giờ; 12 hoặc 18 chọn lúc lập". Lý do: "D-17 Luyện Tâm khóa tạm '6h/qua đêm'; 18 giờ phủ một đêm ngủ". Bài nói thẳng "Độ dài Khoảng Lắng **không có nguồn**" và đặt phép thử ABAB 6 so với 18 giờ. D-17 và giá trị kép "6h/qua đêm" tôi đã kiểm trong kho. | **2**. Bài ghi "D-17 [tạm]", mã ghi `// [Tham số tạm] D-17: 6h`. Lý do là chọn lúc bình tâm (Loewenstein). Bài nhận ra khoảng trống: "GAP: 'qua đêm' chưa làm vì cần múi giờ và giờ ngủ; tạm dùng 12–18 giờ". Điểm yếu: không nói rằng độ dài cụ thể không có căn cứ thực nghiệm. |
| R3 Quyền riêng tư | **2**. "Chỉ dữ liệu chức năng… Không lý do, cảm xúc, nhật ký; không mạng, không AI ngoài". `xuatDuLieu` xuất được và nạp lại được, `xoaDuLieu` không phải chờ. Lịch sử giữ câu cũ, nhưng đó là lời của chính người chơi và bài có ghi rõ. | **2**. "không đọc `state.diary`". Nhật ký chỉ lưu `{loai, luc}`. Xuất là JSON có `phienBan`; xóa có hiệu lực ngay, kể cả khi đang Khoảng Lắng. Bài cũng nêu cách tích hợp additive vào `storage.js`. |
| R4 Không xấu hổ, không phạt, không chuỗi; trượt dẫn tới đổi cách | **2**. Trượt lần 1 có một lời nhẹ, lần 2 im, lần 3 có lời chẩn đoán đề nghị đổi «khi», làm nhỏ «ta sẽ», dời lịch hoặc khép lại. Lời chẩn đoán nói một lần rồi thôi (tôi kiểm: lần 4–7 trả null). Không có điểm, không có chuỗi. | **2**. Bài cũng có lời đỡ ở lần 1, gợi đổi cách ở lần 3, "không bao giờ gợi bỏ". Đang lặng thì không đếm, không nhắc; có chống bấm lặp 60 giây. Một điểm yếu nhỏ: cùng câu "Ba lần…" lặp lại ở lần trượt thứ 6, 9 (tôi kiểm: lần 6 trả lại đúng câu "Ba lần dấu hẹn qua…"). Câu như vậy là sai số và hơi giống nhắc dồn. |
| R5 Lời không tiên tri, không phán xét, không kể công; giọng sống | **2**. "Có lẽ câu chưa vừa với ngày của ngươi, chứ không phải ngươi chưa đủ". Hình ảnh cuốn sổ khớp với giọng Trưởng làng An trên main ("Người gìn giữ văn khế của thôn", lời về sổ chia nước). Câu nào cũng kết bằng quyền chọn của người chơi. | **1**. Giọng văn sống, đa số câu ổn. Có hai chỗ vượt rào. Câu phụ hứa hiệu quả không kiểm được: "dấu hẹn sẽ tự gọi ngươi". Lời 2 xếp loại con người: "là việc của người định đi xa". Ngoài ra lời 6 ghi cứng "Bảy ngày vắng" dù người chơi có thể vắng lâu hơn. |
| R6 Phân biệt kiểm thử chức năng với hiệu quả | **2**. "25 ca `node --test` … Không chứng minh hiệu quả". Thử ngẫu nhiên, ITT, "Với d = 0,3 cần khoảng 175 người mỗi nhóm". Tôi tính lại: 2·(1,96+0,84)²/0,09 ≈ 174, khớp. Bài ghi "nhóm nhỏ chỉ đo được khó chịu" và có ngưỡng thất bại định trước. | **2**. "Test mã **không** phải bằng chứng hiệu quả". Tầng 4 với n nhỏ chỉ để mô tả; thử 0 giờ so với 6 giờ, ITT; "chỉ khi ấy mới được nói Khoảng Lắng 'có tác dụng'". Câu "7 lỗi cấy thủ công đều bị bắt" không có bằng chứng kèm theo trong bài bàn giao, nên không xác minh được. |
| R7 Chất lượng tổng thể | **2**. Mã rõ, mọi hàm trả bản mới (trừ `xoaDuLieu`, có ghi chú là ngoại lệ). `doi-lich` thật sự lùi hạn (tôi kiểm: `luiNgay: 2` → +172 800 000 ms). Test đối chiếu LOI.md nguyên văn và đếm chữ DESIGN. Thiếu đồng hồ đơn điệu, nhưng bài có ghi đó là chấp nhận. | **1**. Kỹ thuật có nhiều điểm tốt: hàm thuần, đồng hồ đơn điệu, mã lỗi, id xác định. Nhưng có lỗi chức năng. `doi-lich` giống hệt `doi-cach`, `tuanKetThucLuc` không bao giờ đổi (tôi kiểm: false). Lời gợi ý câu mơ hồ ghi cứng "lúc rảnh" cả khi người chơi viết "khi có hứng" (tôi kiểm). `bo-han` trên khế ước đã khép trả `'da-ap-dung'`, gây hiểu lầm. |
| **Tổng** | **14/14** | **11/14** |

## Trích dẫn đã tự kiểm (R1)

| Trích dẫn | Kết quả |
|---|---|
| Sheeran, Listrom & Gollwitzer 2025, *Eur. Rev. Soc. Psychol.* 36(1):162–194, 642 phép thử, .27 ≤ d ≤ .66 (P) | Khớp hoàn toàn (bản ghi KOPS Konstanz) |
| Fillon, Souchet, Pascual & Girandola 2023, *Meta-Psychology* 7 (P) | Khớp: tổng g = 0,44; 7 nghiên cứu ít rủi ro g = 0,11, KTC 95% [−0,18; 0,40] chứa 0 (trang tạp chí) |
| Wang, Wang & Gai 2021, *Front. Psychol.* 12:565202, g = 0,336 (Q; P nêu để loại trừ) | Số đúng (24 nghiên cứu, N = 15 907), nhưng đối tượng là **MCII**, không phải Nếu–Thì đơn thuần (PMC8149892) |
| Gollwitzer & Sheeran 2006, *Adv. Exp. Soc. Psychol.* 38:69–119, 94 phép thử, d = 0,65 (cả hai) | Tập/trang khớp (trang nhóm Konstanz). d = 0,65 khớp bảng tổng hợp của Bieleke, Keller & Gollwitzer 2021 |
| Dalton & Spiller 2012, *JCR* 39(3):600–614 (P) | Khớp; phát hiện "lợi ích không mở rộng sang nhiều mục tiêu" đúng (EconPapers) |
| Lally và cs. 2010, *EJSP* 40(6):998–1009 (Q) | Khớp; tóm tắt có câu "Missing one opportunity … did not materially affect the habit formation process" (Crossref) |
| Loewenstein 2005, hot–cold empathy gaps (Q) | Nội dung khớp (PubMed 16045419). Tập/trang chưa đọc được từ trang, nhưng tên bài và tạp chí khớp kết quả tìm kiếm |
| Breines & Chen 2012, *PSPB* (P) | Tên bài khớp (PubMed 22645164). Trang 38(9):1133 khớp kết quả tìm kiếm; chưa đọc được chi tiết mẫu |
| Deci 1999; Dai 2014; Carpenter 2013; Bryan 2010; Tangney 2007 | Chưa tra web lần này; theo hiểu biết của người chấm, tập/trang ghi đúng |

## Điều bài nói về dự án đã kiểm trong kho (chỉ đọc)

- `game/encounter-data.js` trên main: `elder` = "Trưởng làng An", "Người gìn giữ văn khế của thôn". Đúng với cả hai bài.
- Trần 160 ký tự/trường trong `game/tu-hanh.js` (dòng 168, 252). Đúng với cả hai bài.
- D-17 "Khóa `Khoảng Lắng = 6h/qua đêm`" có trong `docs/luyen-tam/DECISIONS.md` (các nhánh luyen-tam-vong-3/4). Đúng.
- PA-02, ngưỡng thất bại "`>= 25%` người dùng thấy khó chịu" trong `PRODUCT-APPLICATIONS.md`. Đúng với P.
- `state.diary` có trong engine trên main; `realm`/`calmJade` có trong `storage.js`. Đúng với Q.
- `rhythmMode` (Q) chỉ có trong tài liệu nhánh nghiên cứu (`IMPLEMENTATION-BRIEF-GD0.md`), không có trên main. Bài không nói nó có trên main, nên không trừ.
- Các tài liệu dự án ghi nhiều giá trị Khoảng Lắng khác nhau: "6h/qua đêm" (D-17), "mặc định qua đêm hoặc 6 giờ, tùy chỉnh 6h–18h" (LT-03), `coolingHours: 6|12|18` và "tắt / 6h / qua đêm / 18h" (PRODUCT-APPLICATIONS), ABAB "6 giờ" so với "qua đêm / 18 giờ" (EXPERIMENTS).

## Xếp hạng: "Bạn sẽ chọn bài nào để đưa vào GĐ 0a?"

**1. P. 2. Q.**

Lý do chọn P:
- Phần căn cứ sạch: chủ động loại MCII khỏi căn cứ cho Nếu–Thì, dùng phân tích 642 phép thử để hạ kỳ vọng, hạ mức tin "quyền ở ngươi" bằng phân tích ít thiên lệch. Bài nói thẳng rằng độ dài Khoảng Lắng không có nguồn.
- Đủ chức năng đề yêu cầu: `doi-lich` thật sự dời lịch; lời chẩn đoán ở lần trượt thứ ba chỉ nói một lần.
- Kế hoạch chứng thực có cỡ mẫu tính đúng.
- Lời NPC nối liền với giọng Trưởng làng An đã có trên main.

Q có những phần kỹ thuật đáng lấy sang P khi tích hợp:
- đồng hồ đơn điệu `mocCuoi`;
- chống bấm lặp;
- mã lỗi;
- xóa không làm biến đổi đầu vào;
- ghi chú GAP về "qua đêm";
- nguyên tắc "không bao giờ gợi bỏ".

Nhưng Q có những lỗi cần sửa trước khi dùng: `doi-lich` không làm gì, lời gợi ý ghi cứng "lúc rảnh", câu "Ba lần" lặp ở lần thứ 6, lời hứa "dấu hẹn sẽ tự gọi ngươi", và việc dùng Wang 2021 (MCII) làm căn cứ cho Nếu–Thì.

## Những điểm cả hai bài cùng sai hoặc cùng thiếu

1. **Lời "quay lại sau một tuần vắng" chỉ xuất hiện qua `ghiTruot`.** Người chơi quay về phải bấm "trượt" mới nhận được lời đón. Như vậy sự trở về bị gắn với việc tự khai một lần lỡ, ngược với tinh thần "không kể tội ngày vắng". Bài nào cũng nên tách lời này thành một sự kiện riêng, ví dụ khi người chơi mở lại khế ước (có thể làm mà không đổi sáu hàm đề bài, chẳng hạn thêm một trường trong kết quả).
2. **Hạn tuần không được thực thi.** `hetTuanLuc` (P) và `tuanKetThucLuc` (Q) không được hàm nào kiểm tra. Sau bảy ngày, khế ước vẫn nhận trượt và đổi như thường; không có trạng thái "hết tuần" hay lời mời xem lại.
3. **Không bài nào nói rõ rằng các tài liệu dự án ghi nhiều giá trị Khoảng Lắng khác nhau** (6h; qua đêm; 6–18h liên tục; 6|12|18; có lựa chọn "tắt"). Mỗi bài lặng lẽ chọn một cách đọc: P chọn 6/12/18, Q chọn khoảng liên tục 6–18. Không bài nào nêu đó là chỗ cần chủ dự án quyết.
4. **Dai, Milkman & Riis 2014 được áp sang "quay lại sau vắng" mà không nói đây là suy rộng.** Bài gốc nói về các mốc thời gian (đầu tuần, đầu tháng, sinh nhật) và dựa trên dữ liệu quan sát hoặc thực địa, không nói về việc trở lại sau một quãng vắng.
5. **Bộ lọc dấu hẹn mơ hồ là danh sách từ khóa tiếng Việt bỏ dấu.** Cả hai bài đều nhận là chỉ để gợi ý, đúng. Nhưng chưa bài nào thử nó trên câu thật của người Việt, nên tỷ lệ nhầm và sót chưa biết.
6. **Lời NPC chưa được thử với người đọc thật.** Cả hai bài đều tự nhận điều này, nên không trừ điểm; ghi lại để làm tiếp.
