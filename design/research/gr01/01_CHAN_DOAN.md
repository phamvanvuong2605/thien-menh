# GR01 · Giai đoạn 1 — Chẩn đoán

**11/12/2026 · Claude · bản nghiên cứu, không phải quyết định.**
Nguồn: chạy `main` @ `8b89d65` trong Chromium (hồ sơ mới, 1366×768), đọc `game/tu-hanh.js`, `game/truyen-content.js`, `game/cong-phap-content.js`, GAME_VISION.md, PR #41 (NS1, phần rà soát), bàn giao #27, bản đồ nghiên cứu 00. Luồng sáng tạo độc lập (chỉ đọc bản dữ kiện nền) đi tới cùng nhận định về *chẩn đoán* (thế giới chỉ lắng nghe nút "xong"; truyện là chìa khóa nên cạn vào ngày 20), nhưng không đề xuất phương án F; xem `luong/B_sang_tao_doc_lap.md`. Luồng phản biện đã phản bác chẩn đoán này ở mục 6.

Ký hiệu: **[Sự thật]** đã kiểm trong mã hoặc khi chạy · **[Đo bởi NS1]** số liệu của luồng trước, chưa đo lại · **[Giả thuyết]** suy luận chưa kiểm chứng.

---

## 1. Nhận định trung tâm

> **Cây cầu của Thiên Mệnh đang vận hành như một quầy đổi tiền.** Việc thật ngoài đời được đổi thành một đơn vị đồng nhất (EXP, ngọn đèn, ngày có đèn), rồi đơn vị đó được dùng để mở nội dung viết sẵn có hạn. Thế giới chỉ biết người chơi đã trả *bao nhiêu*, không biết họ đã sống *thế nào*. Và trong thế giới không có ai cùng làm điều người chơi đang làm.

Đây không phải chuyện thiếu nội dung hay thiếu tính năng. Thêm 20 chương nữa chỉ dời ngày cạn từ ngày 20 sang ngày 40.

### Bằng chứng

1. **Truyện là thứ được mua bằng ngày có đèn.** [Sự thật] `tu-hanh.js` → `afterAction`: *"Một chương mới cho mỗi ngày có ít nhất một ngọn đèn."* Có 20 chương (Quyển I–II). Một người chơi đều đặn sẽ đọc hết vào **ngày hoạt động thứ 20**; từ đó cây cầu không mở thêm gì về truyện. Khi chạy thử, chương 2 hiện dòng *"Mở khi bạn thắp ngọn đèn tiếp theo ngoài đời"*. Đây đúng là mẫu "đạt đủ để mở khóa" mà GAME_VISION §3 muốn tránh, chỉ được viết đẹp hơn.
2. **Đơn vị không phân biệt việc gì.** [Sự thật] `lampCount` đếm mọi `grant` loại `task`/`milestone` như nhau. Ba mươi phút luận văn và "uống nước" thắp cùng một ngọn đèn, mở cùng một chương. Lĩnh vực của việc (Học tập, Sức khỏe…) chỉ chạm tới một nhánh nhỏ: gợi ý công pháp học tập trong Tàng Kinh Các.
3. **Ngày không xong việc gì thì thế giới im lặng.** [Sự thật] Màn đầu tiên sau khi tạo nhân vật chỉ có một lời mời: *"Ghi một việc bạn muốn làm ngoài đời."* Đèn, chương, kỳ ngộ công pháp, EXP đều chỉ phản hồi nút "xong". [Đo bởi NS1] Không ghi gì thì cạn sau 10–15 phút, vì Mộc Kiếm (chìa khóa chiến đấu) đến từ mục tiêu đầu tiên.
4. **Bốn "vòng lõi" song song thực chất là bốn đồng tiền cho cùng một phép đổi.** Ngọn Đèn (đèn), NS1-H1 (dải lụa), NS1-H2 (nét mực vén sương), Cốt Đài (mảnh xương khắc). Hình thức khác nhau nhưng cấu trúc giống nhau: *nỗ lực → vật đếm được → lộ ra nội dung*. Vì thế chúng tranh nhau: một trò chơi chỉ cần một đồng tiền. Đây là lý giải mới cho rủi ro "bốn vòng lõi chưa ghép" trong bản đồ nghiên cứu. Đó không phải lỗi phối hợp, mà là dấu hiệu dự án đang đi tìm câu trả lời trong cùng một khuôn.
5. **Không có ai cùng tu.** [Sự thật] Bảy nhân vật có tên (Người giữ đèn, An, Đào, Lâm, Tạ Vân, Vô Danh Lão Nhân, Quy Lão) đều là người lớn tuổi, người dẫn dắt, người canh giữ hoặc người bán. Không có một người ngang hàng. Vai trò cấu trúc của người dẫn dắt là *biết nhiều hơn người chơi*, nên họ luôn bị kéo về phía khuyên bảo. Đó chính là điều GAME_VISION §5 phải viết luật để chặn (An từng nói "Ngươi đã ghi việc hôm nay chưa?", Quy Lão và lời dẫn MD3a.3 bị chấm Chưa đạt).
6. **Hai người chơi cùng cảnh giới gần như không khác nhau.** [Sự thật] Cùng 20 chương theo cùng thứ tự, cùng 12 ngọn đèn, cùng bộ công pháp (khác thứ tự gặp). Khác biệt chủ yếu nằm ở con số.

### Một phát hiện chưa có trong nghiên cứu cũ

**Câu trả lời đã nằm sẵn trong truyện, nhưng bị dùng làm phần thưởng.** Ở Quyển II chương 8–9 xuất hiện **Người giữ bậc**, người áo tro ngồi khắc *"mỗi ngày một vạch"* lên bệ đá. Người ấy có một cuốn sổ chấm mực *"có những đoạn chấm dày, có những đoạn trống cả tuần"* và nói về Giếng Trầm: *"Có năm nó xuống một nấc. Có năm nó lên lại hai."* Đây là nhân vật duy nhất trong Thiên Mệnh **làm đúng điều người chơi làm**: một việc dài, đều mà không đều, có khoảng trống, không ai chấm. Người ấy cho thấy một cách sống với nỗ lực dài hạn mà không phán xét, không giảng giải. Nhưng hệ thống hiện tại chỉ cho người chơi gặp họ vào **ngày hoạt động thứ 18**, đọc hai trang, rồi hết.

---

## 2. Kiểm chứng giả thuyết "Thiên Mệnh Chi Lộ"

Giả thuyết: *người chơi cần một con đường tu đạo thực sự thuộc về mình.*

**Kết luận: đúng ở chẩn đoán, sai ở phương thuốc.**
- *Đúng*: hành trình hiện rời rạc, và hai người chơi không có hành trình riêng (bằng chứng 6).
- *Sai*: Thiên Mệnh không thiếu cấu trúc "con đường". Nó đã có Kiếm/Pháp/Thể, công pháp, Cốt đạo, Ngộ Linh với bốn lời cảm ngộ. Thêm một hệ "Đạo Lộ" sẽ là đồng tiền thứ năm. Cảm giác "con đường của mình" không đến từ một cây lựa chọn. Nó đến khi **thế giới đáp lại cách người chơi sống** (việc gì, lúc nào, nhịp ra sao, lời gì) và khi **có người chứng kiến** hành trình ấy.
- Vì vậy đề xuất bỏ tên "Thiên Mệnh Chi Lộ" làm tên phương án. Giữ nó làm tên đợt nghiên cứu.

---

## 3. Vì sao cảm giác ngày đầu suy giảm (câu hỏi lớn 2)

[Giả thuyết, dựa trên CHANGELOG 0.1–0.3 và GAME_VISION §1] Ngày đầu có ba thứ cùng lúc:
1. **Một chân trời nhìn thấy được.** Hắc Vụ phủ đường lên đền cổ, bốn ải dẫn lên Vụ Linh. Mỗi việc thật làm nhân vật mạnh lên *để đi về một nơi*.
2. **Mỗi bước là lần đầu.** Đèn đầu, Mộc Kiếm đầu, trận đầu. Cái mới tự nó là phần thưởng.
3. **Chủ dự án vừa là người chơi vừa là người viết thế giới.** Niềm vui sáng tạo nằm trong chính trò chơi.

Cả ba đều tự cạn. Chân trời bị đi hết (NS1 ghi nhận Hắc Vụ biến khỏi cốt truyện từ 0.3.4). Cái mới tiêu dần. Hệ thống phình ra nên một việc thật chỉ còn là +25 EXP giữa nhiều con số. M1 khôi phục được (1) và (2) bằng bí ẩn ngọn đèn thứ 37, nhưng vẫn theo khuôn "đổi ngày lấy chương", nên sẽ cạn lại vào ngày 20.

**Hệ quả thiết kế:** không thể giữ cảm giác ngày đầu bằng cách liên tục thêm "lần đầu". Phải chuyển nguồn hứng thú sang thứ **không cạn khi lặp lại**: một mối quan hệ đang sống, một thế giới có nhịp riêng, và đời thực của người chơi làm chất liệu (đời thực thì không bao giờ hết).

---

## 4. Giữ, nghiên cứu lại, có thể đang làm giảm chất lượng

**Nên giữ nguyên (thành quả thật):**
- Mỹ thuật Thôn Khởi Nguyên, ánh sáng theo giờ, thời tiết, NPC có lịch sinh hoạt. Ngay khung hình đầu đã đáng nhìn.
- **Văn Thiên Mệnh truyện**: tiết chế, không châm ngôn, ra dấu thay vì giảng. Đây là chuẩn giọng văn tốt nhất trong repo.
- **Tàng Kinh Các**: 12 kỹ thuật có bằng chứng (ý định nếu–thì, WOOP, gói thích+nên, khởi đầu mới, lặp lại ngắt quãng…). Đây là phần *Hữu ích* thật nhất hiện có.
- Ô ghi nhanh một dòng (M1 đã sửa lời phàn nàn 9–14 ô của NS1). Hồi Âm. Toàn bộ luật GAME_VISION §4, §5, §7.

**Cần nghiên cứu lại:**
- Luật "một chương cho mỗi ngày có đèn": truyện đang là phần thưởng.
- Mộc Kiếm đến từ mục tiêu đầu tiên: chiến đấu bị khóa sau cây cầu, làm trượt bài kiểm tra 1.
- Hậu kỳ/Viên mãn cần võ học Tiểu thành từ chiến đấu (câu hỏi mở §3, chủ dự án quyết).
- Bốn vòng lõi: cần chọn một *sàn chung*, không chọn đồng tiền đẹp nhất.

**Có thể đang làm giảm chất lượng trải nghiệm:**
- Dòng *"+25 EXP · +6 linh thạch · +8 linh lực"* hiện ngay sau khi xong một việc thật. Nghiên cứu về phần thưởng hữu hình được báo trước (Deci, Koestner & Ryan 1999, phân tích gộp 128 thí nghiệm) cho thấy chúng làm giảm động lực nội tại **với việc vốn đã thú vị**; với việc nhàm, phần thưởng không gây hại như vậy và có thể giúp. Nhiều việc người chơi ghi (đọc, vẽ, chạy) có thể thuộc nhóm thứ nhất, nhiều việc khác thì không. Rủi ro là có thật với một phần việc, không phải với mọi việc. [Giả thuyết, chưa đo.]
- Lời thoại nhắc việc của An (NS1 lỗi 8), trái §5 và §7.
- Quá nhiều thước đo chồng nhau cho người mới (Cấp, EXP, Tu vi, Linh lực, Linh thạch, 6 thuộc tính).

---

## 5. Câu hỏi nghiên cứu mà giai đoạn sau phải trả lời

1. Làm sao để **cùng một việc thật** gây ra phản hồi khác nhau theo *cách* người chơi sống, mà không diễn giải nội tâm?
2. Làm sao để **ngày không làm gì** vẫn có một động từ đáng làm trong thế giới?
3. Ai có thể là **người cùng tu** mà không thành huấn luyện viên, thú cưng cần chăm, hay "bạn ảo" thao túng sự gắn bó?
4. Nội dung nào **không cạn khi lặp lại**?

---

## 6. Phản biện đã nhận và cách xử lý

Luồng phản biện (`luong/D_phan_bien_F.md`) nêu bốn điểm. Ghi lại nguyên ý và phản hồi:
- **Mẫu chỉ một người chơi.** Đúng. Mọi nhận định về cảm xúc người chơi ở đây là giả thuyết; chỉ phần cơ chế (luật mở chương, đếm đèn) là sự thật.
- **Dữ kiện đã đo (cạn nhanh khi không ghi, hết truyện ngày 20) đọc được là "thiếu nội dung và khóa sai chỗ", không nhất thiết là "đồng tiền".** Đây là cách đọc khác hợp lệ của cùng dữ kiện. Lý do vẫn giữ cách đọc "đồng tiền": nó giải thích thêm hai điều mà cách đọc kia không giải thích được, là hai người chơi giống nhau và bốn vòng lõi tranh nhau. Nhưng phép thử quyết định không nằm ở lập luận, mà ở nguyên mẫu: nếu người thử vẫn hỏi "ngồi đủ thì được gì?", cách đọc "thiếu nội dung" thắng.
- **Deci 1999 bị dùng ngoài phạm vi.** Đúng một phần; đã sửa ở mục 4.
- **"Hội tụ độc lập" bị nói quá.** Đúng; đã sửa ở phần nguồn: hội tụ là ở chẩn đoán, không ở phương án.
