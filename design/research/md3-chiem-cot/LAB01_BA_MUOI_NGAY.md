# Lab 01 · Ba mươi ngày vấn mệnh — hành trình giả lập

**Claude · 05/12/2026 (Quý Sửu)** · **[Hư cấu toàn bộ]**: nhân vật, việc làm, lời khắc đều giả lập. Lịch can chi, thứ trong tuần và tiết khí đã tính lại bằng công thức (đối chiếu mốc 01/01/2000 là Mậu Ngọ; Đông chí và Lập Xuân tính theo kinh độ Mặt Trời, giờ Việt Nam).
**Đọc cùng:** [LAB01_BAO_CAO.md](LAB01_BAO_CAO.md) (kết luận, quy hoạch v3, nguyên mẫu, quyết định). Tài liệu này là phòng thí nghiệm; báo cáo là kết quả.

---

## 0. Mô phỏng này kiểm được gì

**Kiểm được:** tính nhất quán của luật khi gặp đời thật bừa bộn; công thao tác từng ngày; nhịp khai mở có bị dồn cục hay bỏ trống không; dấu nào nói thay người chơi; chỗ nào một quyết định ngoài đời *có thể* đổi; luật v2 (`DINH_HUONG.md`) và v3 (đề xuất) khác nhau ở đâu khi chạy trên **cùng một dữ liệu**.
**Không kiểm được:** động lực thật, hiệu quả thật, cảm giác thẩm mỹ. Người viết kịch bản cũng là người thiết kế luật; nhân vật là một người chơi hợp tác, chịu viết. Xem §9.

Quy ước: 🜂 thấy · ♪ nghe · ✋ người chơi làm · 🐢 Quy Lão nói · ⟲ một quyết định ngoài đời thay đổi.
**Công** = số dòng gõ + số chạm + số lần kéo. Thời gian ước theo 12 giây một dòng, 1,5 giây một chạm, 3 giây một lần kéo (giả định, chưa đo).

---

## 1. Người chơi giả lập: Hạ

31 tuổi, kế toán tổng hợp ở một công ty phân phối thiết bị nhỏ. Làm thứ Hai đến thứ Sáu, 8:00–17:30; cuối tháng có khi làm thêm thứ Bảy. Sống cùng em gái; mẹ ở quê.

| Mạch | Hiện trạng ngày đầu | Điều Hạ mong |
|---|---|---|
| **Chí** (chưa khắc) | Mơ hồ: "muốn làm gì đó với dữ liệu" | Một năm nữa chuyển sang phân tích dữ liệu |
| **Năng** · SQL | Mua khóa video ba tháng trước, xem được 4/40 bài | Viết được truy vấn thật |
| **Nếp** · ngủ | Thường ngủ 0:30–1:00 vì lướt điện thoại | Ngủ trước 23:30 |
| **Nếp** · đi bộ | Thỉnh thoảng | 20 phút sau bữa tối |
| **Việc** | Báo cáo đột xuất; tờ khai thuế tháng 11 (hạn đầu tuần 21/12); quyết toán cuối năm | Không vỡ hạn, không kiệt sức |

Bốn mạch chạy song song. Đó chính là câu hỏi C: *một ngày một mảnh xương có đủ không?*

## 2. Lịch: ba mươi ngày là đúng ba tuần can chi

| Tuần | Từ | Đến | Mốc thật trong tuần |
|---|---|---|---|
| **I · Giáp Dần** | N01 CN 06/12 Giáp Dần | N10 T3 15/12 **Quý Hợi** | Đại tuyết 07/12 |
| **II · Giáp Tý** | N11 T4 16/12 Giáp Tý | N20 T6 25/12 **Quý Dậu** | **Đông chí 22/12, 03:49** (N17 Canh Ngọ) |
| **III · Giáp Tuất** | N21 T7 26/12 Giáp Tuất | N30 T2 04/01/2027 **Quý Mùi** | Năm mới dương lịch 01/01 (N27 Canh Thìn) |
| *Hậu ký* | N61 T5 04/02/2027 **Giáp Dần** | | **Lập Xuân 04/02, 08:43**: đúng 60 ngày sau mảnh đầu, cùng tên ngày |

Bắt đầu ngày Giáp và mỗi tuần khép ở ngày Quý là chọn có chủ ý. Việc Hồi Giáp của mảnh đầu rơi đúng Lập Xuân thì **không** chọn: đó là sự trùng hợp thật của lịch, chỉ đúng với người bắt đầu hôm 06/12/2026. Thế giới không được chế tạo trùng hợp (§9).

## 3. Luật v3 dùng trong mô phỏng (tóm tắt)

Chi tiết và lý do ở [LAB01_BAO_CAO.md §2](LAB01_BAO_CAO.md#2-quy-hoạch-tư-tưởng-v3).
- **Sàn:** khắc một lời, việc thật làm nứt xương (bấm giờ hoặc ghi tay), đọc một chạm Quả/Khác. Mọi thứ khác tùy chọn.
- **Mỗi lời một mảnh, mỗi ngày một móc.** Tiền từ ghi lúc khắc; lửa nứt vào lời, kể cả khi qua nửa đêm hay qua nhiều ngày.
- **Mặt sau có chữ khắc mờ**, như ai đó khắc dở. Việc mới: *"Nếu không thành, vết nứt bắt đầu từ…"*. Việc có giờ, lặp lại: *"Nếu cứ như mọi tối…"*. Bên dưới, khi đã viết: *"Khi…, ta…"*. Không viết thì chữ mờ nằm yên, không nhắc lại, không đậm lên.
- **Bốn lớp sự thật trên xương:** ý (chữ khắc), chiêm (vệt tro), hành (vết nứt; đo bằng giờ hoặc người chơi ghi), quả (chu sa hoặc mực). Lời đọc của người chơi viết bằng **mực lam**. Hốc có ba trạng thái: đã làm, chưa làm, không rõ (mặc định).
- **Chỉ người chơi được bẻ Thế.** Game không tự vẽ "Thế gãy".
- **Lời một lần, dấu mãi mãi:** Quy Lão nói một điều ở lần đầu; về sau, chính mảnh xương mang câu hỏi dưới dạng chữ mờ. Quy Lão tự nói tối đa một câu mỗi ngày, chỉ ở thì TỪNG/ĐANG/NẾU, im lặng sau Quả.
- **Ba thang:** mảnh (lời), mai tuần (mười ngày, có thể khắc và khoan trước), bả cốt chí (dài hạn, dựng sau đài từ ngày đầu, không ai nhắc).
- **Cốt Kinh** hiện khi người chơi trải qua điều thẻ nói; có nút **Thử** biến phép thử thành dòng "Khi…, ta…"; mặt **Nghiệm** giữ kết quả thử của chính người chơi.

---

## 4. Tuần I · Giáp Dần — Khởi

| N | Ngày | Đời thật | Trên xương và quanh đài | 🐢 | Công |
|---|---|---|---|---|---|
| 01 | CN 06/12 · Giáp Dần | ★ Tối đầu tiên | ★ | ★ | 1 chạm, 3 dòng, 1 kéo · ~40 giây |
| 02 | T2 07/12 · Ất Mão | Học 18:52–19:27, xem được một bài rưỡi | Vết 卜 mọc từ hốc. Đọc: **Khác** | ★ | ~18 giây |
| 03 | T3 08/12 · Bính Thìn | Sáng khắc hai lời: SQL tối nay (giữ hốc cũ, 1 chạm) và đi bộ. Tối học 30 phút, xong bài hai. Mưa, không đi bộ | Hai mảnh một móc: chu sa, mực | rụt nửa cổ | ~33 giây |
| 04 | T4 09/12 · Đinh Tỵ | ★ Báo cáo đột xuất hạn thứ Sáu | ★ | — | ~57 giây |
| 05 | T5 10/12 · Mậu Ngọ | Chiều làm báo cáo 90 phút ở công ty, không bấm giờ: ghi tay. Khắc lại "đi bộ" (1 chạm), về muộn, không đi | Vết nứt ghi tay mềm hơn vết đo bằng giờ | — | ~4 giây |
| 06 | T6 11/12 · Kỷ Mùi | 10:30 nộp báo cáo. Tối khắc: *"Hai ngày này ta về quê giỗ ông. Xương nghỉ."* | Báo cáo: **Quả**. Hạ chạm vết Chướng "kho chưa gửi số" → *lặng* → sẹo trắng. Mảnh nghỉ mang Vân Nghỉ | lặn xuống, nổi cạnh đài | ~16 giây |
| 07 | T7 12/12 · Canh Thân | Ở quê | Mảnh nghỉ đung đưa trên xà | ngủ | 0 |
| 08 | CN 13/12 · Tân Dậu | ★ Về nhà 21:30 | ★ Xương nhớ | ★ | ~15 giây |
| 09 | T2 14/12 · Nhâm Tuất | 19:05 học; 19:20 tin nhắn nhóm kế toán, dừng ở phút 17 | **Khác**. Mép xương tự hiện chữ mờ *"Vết dừng ở…"* → Hạ viết bằng mực lam: *"Tin nhắn nhóm kế toán."* | im (đã hỏi một lần ở N02) | ~18 giây |
| 10 | T3 15/12 · **Quý Hợi** | ★ Nghỉ trưa | ★ Bốc Tuần I | ★ | ~57 giây, toàn bộ tùy chọn |

### N01 · Chủ nhật 06/12 · Giáp Dần · 21:40 (giờ Hợi) — Tối đầu tiên
🜂 Cốt Đài đêm (MD3a.2). Xà bảy móc trống. Bả cốt giữa vòng Thiên Bàn trắng trơn. Sau đài, trong bóng tối, một bả cốt cao hơn dựng đứng, cũng trơn. Quy Lão ngủ; chỉ thấy mép mai nổi ở bờ hồ.
✋ Chọn lời mở đầu (một lần trong đời, có thể giữ mặc định): *"Ta khắc điều ta sẽ làm. Phần còn lại, lửa nói."*
✋ Khắc: **"Mai ta xem xong hai bài SQL."** Tiền từ tự khắc: *Ngày Giáp Dần, giờ Hợi.*
♪ Một tiếng mõ. 🜂 Quy Lão ngóc đầu khỏi nước, nhìn mảnh xương rất lâu.
🐢 *"Đã lâu không ai khắc lên xương."*
🜂 Mảnh xương lật nhẹ. Mặt sau có một dòng khắc mờ, dở dang: *"Nếu không thành, vết nứt bắt đầu từ…"*
✋ (tùy chọn) Hạ chạm vào, viết: *"…lúc tắm xong, ngồi vào ghế là buồn ngủ."*
🜂 Dòng mờ thứ hai hiện ra bên dưới: *"Khi…, ta…"* ✋ *"Khi về đến nhà, ta học trước khi tắm."*
✋ Kéo một hốc trên vành Thiên Bàn: 18:30–19:30 ngày mai. 🜂 Một sợi chỉ mảnh vắt từ giờ Hợi hôm nay qua đêm tới giờ Dậu ngày mai.
⟲ **Học trước khi tắm.** Thói quen cũ: tắm, ăn, 21:00 mới mở máy, rồi ngủ gật.

**Điều đáng ghi:**
- Mảnh mang tên ngày khắc (Giáp Dần) dù lời nói về ngày mai. Đúng cấu trúc giáp cốt: tiền từ ghi ngày bói, mệnh từ hỏi về tương lai. Lửa ngày mai sẽ nứt vào chính mảnh này, nên vấn đề "khấn 23:45, bắt đầu 00:20" của MD3a.3 không còn chỗ để xảy ra.
- So với MD3a.3 (Chưa đạt): không có danh mục *Phân tâm / Mệt mỏi / Việc chen ngang / Ngại bắt đầu*. Trở ngại là lời của Hạ, gắn vào một khoảnh khắc ("tắm xong"). Câu hỏi không do nhân vật hỏi mà nằm sẵn trên xương như chữ khắc dở.
- Câu đầu của Quy Lão không giúp gì về công việc. Nó cho ông một quá khứ và gieo một câu hỏi ("ai đã khắc trước?") sẽ được trả ở N29.

### N02 · Thứ Hai 07/12 · Ất Mão — Lần Khác đầu tiên
18:52–19:27 phiên học trong nguyên mẫu. 🜂 Vết 卜 mọc đúng từ hốc. ♪ *tách*. Nhánh nứt hiện trên Thiên Bàn ở đầu giờ Dậu. Bó Cốt Kinh cạnh Quy Lão hơi lỏng dây (thẻ I và II hiện). Hạ không để ý.
22:10 ✋ Đọc: **Khác** (xem được một bài rưỡi). 🜂 Mực đen thấm vào nét chữ, đẹp ngang chu sa.
🐢 *"Hốc giờ Dậu đã nứt. Vết dừng ở đâu?"*
✋ (tùy chọn) Mực lam ở mép xương: *"Phút 15 bài hai. Ngồi xem là buồn ngủ."*

Quy Lão không hỏi "vì sao không làm". Hốc đã nứt (Hạ có học, đúng giờ), nên câu hỏi chỉ vào chỗ vết nứt dừng. Đây là lần duy nhất Quy Lão hỏi câu này; từ đây, mép xương tự mang chữ mờ *"Vết dừng ở…"* mỗi khi lửa dừng trước hốc.

### N04 · Thứ Tư 09/12 · Đinh Tỵ · 08:15 — Việc mới có hạn
Giám đốc cần báo cáo chênh lệch tồn kho trước thứ Sáu.
✋ Khắc: **"Thứ Sáu ta nộp báo cáo chênh lệch tồn kho."**
🜂 Mặt sau, chữ mờ tiền nghiệm. ✋ *"…kho chưa gửi số kiểm kê thực tế."* 🜂 Một vết nứt màu tro được vẽ sẵn ở nửa dưới: vết Chướng, chưa nứt.
✋ *"Khi mở máy sáng nay, ta nhắn kho xin số, hạn trưa mai."* Hạ nhắn ngay lúc 08:20.
✋ Mảnh thứ hai trên cùng móc: *"Tối nay ta học bài ba."* Kéo hốc 19:00–19:30. Tối học 25 phút: **Quả**.
⟲ **Xin số liệu từ ngày đầu** thay vì phát hiện thiếu vào sáng thứ Sáu.

Mảnh báo cáo mở ba ngày (N04→N06): lửa ghi tay ngày N05 nứt vào nó, đọc Quả ở N06. Đơn vị là **lời**, không phải ngày.

### N08 · Chủ nhật 13/12 · Tân Dậu · 21:30 — Xương nhớ
🜂 Quy Lão thấy Hạ, ngóc đầu. Không lời.
✋ Khắc: **"Tối mai ta học bài bốn."**
🜂 Ba mảnh SQL cũ trồi lên từ mép đài, nằm cạnh mảnh mới: Giáp Dần (mực), Bính Thìn (chu sa), Đinh Tỵ (chu sa). Mỗi mảnh một hốc giờ Dậu, vết nứt dài ngắn khác nhau. ♪ đất sỏi rất khẽ. Game đoán "cùng mạch" theo chữ chung; mảnh nào sai, Hạ hất đi là đủ. Hôm nay không sai.
🐢 *"Ba lần trước, lửa cháy 35, 30 và 25 phút. Hốc lần này sâu bao nhiêu?"*
✋ Kéo hốc dài hơn: 18:45–19:30. 🜂 Dây bó Cốt Kinh lỏng thêm (thẻ III).

Câu TỪNG nối với một câu hỏi: đúng thao tác "nối quá khứ với lời dự tính hôm nay" mà Buehler và cộng sự cho thấy làm giảm sai lệch lập kế hoạch (`COT_KINH.md`, thẻ III). Từ lần sau, Lệ trồi lên lặng lẽ, số phút nằm trên chính các mảnh.

### N10 · Thứ Ba 15/12 · Quý Hợi · 12:30 — Bốc Tuần I
🜂 Sáng nay các mảnh trên xà khẽ rung, như có gió (chỉ ai mở mới thấy). Khi Hạ mở: tám mảnh của mười ngày hạ xuống, xếp quanh đài theo mười vị trí can từ Giáp đến Quý. Vị trí không có mảnh là đá trơn, không có khung rỗng. ♪ khánh đá, một lần, ngân dài.
🜂 Mảnh Giáp Dần và mảnh Tân Dậu nằm cạnh nhau. Mép hai mảnh sáng mờ.
🐢 *"Hai mép xương này có chữ của ngươi."*
✋ Hạ đọc hai dòng mực lam của chính mình:
> *Phút 15 bài hai. Ngồi xem là buồn ngủ.*
> *Tin nhắn nhóm kế toán.*

Không ai nói ra. Hạ tự thấy: cả hai lần lửa tắt đều ở nhà, buổi tối, khi **xem**.
🜂 Dây bó Cốt Kinh đã lỏng bốn lần. Lần này Hạ để ý. Đọc thẻ V (Tuần) vì nó nói về hôm nay, rồi lật sang thẻ II (Cơ): chuyện người ăn bỏng ngô ôi trong rạp. *Biết bỏng ngô dở không đổi được tay. Đổi bối cảnh thì đổi được.*
✋ Chạm **Thử** ở phép thử thẻ II. Nó thành dòng "Khi…, ta…" cho lời kế tiếp: *"Khi đóng sổ ngày xong lúc 17:00, ta mở bảng bán hàng và viết một câu SQL."* Thẻ II mang ấn nhỏ "đang thử".
🜂 Sau đài, một **mai tuần** dựng lên: mai lớn, mười ô mang tên mười can của tuần Giáp Tý.
✋ (tùy chọn) Khắc mệnh tuần: **"Tuần Giáp Tý, ta viết năm câu SQL trên dữ liệu thật của công ty."** Mặt sau mai: *"…tờ khai thuế tháng 11, hạn thứ Hai 21."* 🜂 Vết Chướng tro phủ ba ô Đinh Mão, Mậu Thìn, Kỷ Tỵ.
✋ Kéo năm hốc nhỏ vào Giáp Tý, Ất Sửu, Bính Dần, Tân Mùi, Nhâm Thân, lúc 17:10.
⟲ **Đổi phương pháp:** từ xem video ở nhà sang viết truy vấn trên dữ liệu thật ở công ty.
⟲ **Né ba ngày làm tờ khai** thay vì hứa rồi vỡ.

**Điều đáng ghi:** tuần I không có mệnh tuần nên không ai "chấm" tuần ấy. Bốc Tuần là đọc, không phải tổng kết. Hiểu biết quan trọng nhất của tháng (học ở nhà buổi tối là chỗ lửa tắt) đến từ **hai câu của chính Hạ đặt cạnh nhau**, không từ lời Quy Lão hay thẻ Kinh. Thẻ Kinh đến sau, gọi tên điều cô vừa thấy.

---

## 5. Tuần II · Giáp Tý — Chuyển

| N | Ngày | Đời thật | Trên xương và quanh đài | 🐢 | Công |
|---|---|---|---|---|---|
| 11 | T4 16/12 · Giáp Tý | 17:10–17:40 truy vấn đầu tiên: doanh số theo khách tháng 11, ba lần lỗi mới chạy | Ô Giáp Tý nứt. **Không cần khắc mảnh ngày**: mai tuần đã khoan sẵn | bò gần đài hơn | ~3 giây |
| 12 | T5 17/12 · Ất Sửu | 17:10–17:35 đối chiếu công nợ, phát hiện một hóa đơn nhập trùng. Tối đi bộ với em gái | Ô Ất Sửu nứt. Mảnh đi bộ: chu sa | — | ~6 giây |
| 13 | T6 18/12 · Bính Dần | Họp đến 18:00, bỏ SQL. Không đi bộ | Hốc Bính Dần nguyên. Không xám đi, không đỏ lên | — | ~3 giây |
| 14 | T7 19/12 · Đinh Mão | Làm tờ khai nửa ngày. Không mở | — | — | 0 |
| 15 | CN 20/12 · Mậu Thìn | ★ 23:50, đang lướt điện thoại | ★ | ngủ | ~54 giây |
| 16 | T2 21/12 · Kỷ Tỵ | 9:05–10:20 làm và nộp tờ khai. 22:45 để điện thoại ở bàn, bật đồng hồ cũ. Ngủ 23:20 | Mảnh tờ khai: **Quả** | lim dim bên bờ lúc 22:40 | ~6 giây |
| 17 | T3 22/12 · Canh Ngọ · **Đông chí** | ★ Sáng đọc; chiều sốt | ★ | ★ (khi chạm) | ~8 giây |
| 18–19 | 23–24/12 · Tân Mùi, Nhâm Thân | Ốm. Không mở | ★ Thế giới vẫn chạy | — | 0 |
| 20 | T6 25/12 · **Quý Dậu** | ★ Nghỉ ốm ở nhà, mở lần đầu sau ba ngày | ★ Trở về và Bốc Tuần II | im | ~98 giây, chỉ 1 chạm là cần |

### N15 · Chủ nhật 20/12 · Mậu Thìn · 23:50 (giờ Tý) — Rùa ngủ
Hạ đang lướt điện thoại trên giường, mở game để khắc việc thứ Hai.
🜂 Quy Lão ngủ dưới nước. Chỉ có bọt khí. Không lời, không nút đánh thức.
Hạ nghĩ: *"…mình cũng nên ngủ."* Không ai nói câu ấy. Một con rùa già ngủ đúng giờ Tý là đủ.
✋ Khắc: **"Mai ta nộp tờ khai trước 11 giờ."** Kéo hốc 9:00–10:30.
✋ Mảnh thứ hai: **"Tối mai ta ngủ trước 23:30."**
🜂 Lời có giờ và lặp lại buổi tối, nên mặt sau hiện chữ mờ khác: *"Nếu cứ như mọi tối…"* ✋ *"…1 giờ mới ngủ, vì lướt điện thoại trên giường."*
🜂 Thiên Bàn: chấm chu sa ở 23:30, chấm tro ở 1:00, một cung trống giữa hai chấm.
🜂 Chữ mờ *"Khi…, ta…"* ✋ *"Khi đánh răng xong, ta để điện thoại ở bàn làm việc và bật đồng hồ báo thức cũ."* Kéo hốc 22:45. Một sợi chỉ từ hốc giờ Hợi chạy tới chấm chu sa.
⟲ **Đồng hồ báo thức cũ:** bỏ lý do duy nhất để mang điện thoại lên giường.

### N17 · Thứ Ba 22/12 · Canh Ngọ · Đông chí — Ai bẻ Thế?
07:10 ✋ Đọc mảnh ngủ: **Quả**. Vì có dòng hốc, Hạ chạm thêm *"hốc: đã làm"*.
🜂 Chu sa thấm vào chữ. Vết nứt mọc từ hốc giờ Hợi, chạy tới 23:20. Vệt tro "1 giờ" **vẫn nguyên**: game không tự bẻ.
✋ (tùy chọn) Hạ ấn giữ vệt tro. Nó gãy, mẻ một mảnh như vỏ sứ. ♪ *ting*. 🜂 Chỗ gãy viền mực lam: đó là **lời đọc của Hạ** ("ta đã đổi điều kiện"), không phải phán quyết của thế giới. Thẻ IV (Thế) hiện.
🜂 Thiên Bàn hôm nay có vạch đêm dài nhất năm. Ở đáy vành, một nét liền ngắn sáng lên (nhất dương sinh).
✋ Hạ chạm Quy Lão vì lạ. 🐢 *"Đêm qua dài nhất năm."* (TỪNG, về thế giới.)
✋ Một chạm khắc lại mảnh ngủ cho tối nay, giữ nguyên hốc và mặt Thế.
Chiều Hạ sốt, về sớm. Tối, ốm, cô ngủ 21:00 với điện thoại trên giường. Hốc giờ Hợi không làm.

### N18–N19 · Ốm — Thế giới vẫn chạy
Hạ không mở. Ô Tân Mùi, Nhâm Thân của mai tuần giữ hốc nguyên.
🜂 Quy Lão sống theo nhịp ngày đêm như thường. Một lúc không ai nhìn, ông bò lên đài, đẩy mảnh còn để ngỏ (mảnh ngủ N17) ra mép trước, rồi trở xuống hồ. Trên đá còn một vệt nước.

### N20 · Thứ Sáu 25/12 · Quý Dậu · 10:00 — Trở về và Bốc Tuần II
🜂 Vệt nước khô dở từ hồ lên đài. Mảnh N17 nằm ở mép trước. Quy Lão nằm cạnh các mảnh của Hạ, ngóc đầu. Không lời.
✋ Đọc trễ mảnh N17: **Quả** (ngủ 21:00). Hốc: *chưa làm*.
🜂 Chu sa. Nhưng vết nứt **không** mọc từ hốc giờ Hợi (hốc còn nguyên); nó mọc từ một chỗ khác, nhánh lệch. Vệt tro không ai chạm. Mảnh ghi "đọc sau hai ngày" như một dữ kiện.
Hạ không bẻ Thế. Cô biết đêm ấy ngủ sớm vì ốm.

> **Ca kiểm trung thực (vấn đề D).** Kết quả tốt hơn dự liệu, điều kiện không đổi. Theo v2, mặt sau có chữ cộng Quả là tự bật "Thế gãy": một màn ăn mừng sai cho một đêm sốt. Theo v3, xương cho thấy cả hai sự thật cạnh nhau: *quả có đến, lửa đến từ chỗ khác*. Không ai phải giải thích gì.

🜂 Thẻ ẩn **復 Phục** hiện (lần đầu trở lại sau quãng vắng). Xem báo cáo §2.6.
🜂 Mai tuần Giáp Tý hạ xuống giữa đài, các mảnh tuần I nằm bên trái. Ô Giáp Tý, Ất Sửu nứt dài, cả hai mọc từ đầu giờ Dậu. Ô Bính Dần nguyên. Ô Tân Mùi, Nhâm Thân nguyên. ♪ khánh đá.
✋ Chạm vết Chướng thuế: *đến, đã qua* → sẹo trắng.
✋ Đọc mệnh tuần: **Khác**, kèm một dòng: *"Hai câu. Câu hai tìm ra hóa đơn trùng. Ốm ba ngày."*
🐢 Im lặng. Ông đã nói ở Bốc Tuần đầu; hôm nay thế giới đã nói đủ.
✋ **Thu Mệnh:** Hạ ấn giữ bốn mảnh đi bộ (Khác, Khác, Quả, Khác). Lời mở đầu K7 hiện: *"Ta rút lời này, không mài nó đi."* ✋ *"Mùa lạnh ta thôi đi bộ tối. Ra Giêng, đi bộ trưa ở công ty."* 🜂 Đất son trát kín bốn mảnh, mịn và ấm như gốm. Thẻ ẩn 止 Chỉ hiện.
✋ Đọc thẻ IV (Thế), vì đêm ốm làm cô thắc mắc *"vậy hôm đó có tính là phá Thế không?"*. Mặt Văn: dự báo có điều kiện; không ai làm chứng được cho điều đã không xảy ra. Cô hiểu vì sao xương không tự bẻ.
✋ Viết mặt **Nghiệm** của thẻ II: *"Đổi từ ghế sofa sang bàn ở công ty lúc 17:10: hai lần, lửa không tắt."*
🜂 Mai tuần Giáp Tuất dựng lên. Mặt sau: ✋ *"…quyết toán năm, ngày nào cũng về muộn."* Lời mở đầu K4 hiện ở chân mai: *"Hôm nay hốc nông. Nông cũng là hốc."*
✋ Mệnh tuần: **"Tuần Giáp Tuất, ta giữ mạch: mười phút SQL mỗi ngày làm việc, dù muộn."** Kéo năm hốc nông.
⟲ **Hốc nông thay vì bỏ hẳn** trong mười ngày quyết toán.
⟲ **Rút lời đi bộ tối**, đổi sang buổi trưa sau Tết.

**Điều đáng ghi:** ngày nặng nhất tháng (~98 giây) rơi vào một buổi sáng nghỉ ốm ở nhà. Chỉ một chạm là cần (đọc trễ); phần còn lại Hạ làm vì có thời gian và có điều để nghĩ. Không có gì trong cảnh trở về nói về ba ngày vắng: không chuỗi đứt, không ô đỏ, không câu "đã lâu không gặp".

---

## 6. Tuần III · Giáp Tuất — Hợp

| N | Ngày | Đời thật | Trên xương và quanh đài | 🐢 | Công |
|---|---|---|---|---|---|
| 21 | T7 26/12 · Giáp Tuất | 13:00 ở công ty, 10 phút SQL | Ô nứt ngắn, vừa hốc nông | — | ~3 giây |
| 22 | CN 27/12 · Ất Hợi | Nghỉ, không mở | — | — | 0 |
| 23 | T2 28/12 · Bính Tý | 19:40 ở công ty, 12 phút: truy vấn bút toán ngân hàng chưa khớp quá 30 ngày, giúp chính việc quyết toán. Khắc lại mảnh ngủ (1 chạm); về 21:30, lướt điện thoại, ngủ 0:40 | Ô nứt | — | ~4 giây |
| 24 | T3 29/12 · Đinh Sửu | 20:10, quá mệt, bỏ | Hốc nguyên | — | 0 |
| 25 | T4 30/12 · Mậu Dần | ★ Việc gấp cuối năm | ★ Dụng | — | ~18 giây |
| 26 | T5 31/12 · Kỷ Mão | Đêm cuối năm, không mở | — | — | 0 |
| 27 | T6 01/01 · Canh Thìn | ★ Năm mới, nghỉ lễ | ★ Khắc chí | ★ | ~69 giây |
| 28 | T7 02/01 · Tân Tỵ | 23:40 mở xem bả cốt. Quy Lão ngủ. Hạ tắt máy, đi ngủ | — | ngủ | ~2 giây |
| 29 | CN 03/01 · Nhâm Ngọ | ★ Trưa | ★ Truyện | ★ (khi chạm) | ~4 giây |
| 30 | T2 04/01 · **Quý Mùi** | ★ Nghỉ trưa | ★ Bốc Tuần III | ★ | ~44 giây |

### N25 · Thứ Tư 30/12 · Mậu Dần · 18:30 — Khi luyện thành dùng
Giám đốc cần gấp danh sách khách quá hạn theo nhóm tuổi nợ để lập dự phòng cuối năm. Cách cũ là ghép ba bảng tính, mất gần một ngày.
✋ Bấm giờ trên ô Mậu Dần (hốc nông 10 phút). Lửa cháy 45 phút: một truy vấn chia tuổi nợ 0–30, 31–90, 91–180 và trên 180 ngày. 19:30 gửi đi. Giám đốc nhắn: *"Sao em làm nhanh vậy?"*
🜂 Vết nứt vượt xa hốc nông, chạy gần hết ô.
✋ Đọc ô, viết một dòng: *"Báo cáo tuổi nợ bằng SQL, xong trong một giờ."* Rồi chạm **ấn 用 Dụng**: *đã dùng vào việc thật*.
🜂 Linh Văn (lớp Cốt Văn "chuyển hóa" của MD3a.2) tụ trên ô. Trong vệt sáng, một bóng Cốt Binh mờ đứng dậy, nhìn quanh, rồi tan. Thẻ VII (Cốt) hiện. Không thông báo, không con số.

**Điều đáng ghi:** game không biết SQL đã giúp công việc. Chỉ Hạ biết, và chỉ Hạ đóng ấn. Đó là lời chứng của cô, không phải suy luận của game. Ca này trả lời câu hỏi "thành tựu đời thực thành trải nghiệm tu tiên như thế nào" ở dạng mầm (báo cáo §3.6).

### N27 · Thứ Sáu 01/01/2027 · Canh Thìn · 9:30 — Chí
Thế giới không đánh dấu năm mới dương lịch. Năm mới là của đời Hạ; cô tự chọn hôm nay.
✋ Hạ chạm bả cốt cao sau đài, thứ đã đứng đó từ ngày đầu mà không ai nhắc. Khắc: **"Ngày này năm sau, ta làm công việc phân tích dữ liệu."**
🐢 *"Việc này cốt để làm gì?"*
✋ *"Để giúp người khác quyết định bằng số thật, không chỉ khớp sổ."*
🜂 Lời mở đầu K9 hiện ở chân bả cốt: *"Mệnh này ta giữ bằng việc, không bằng lời."*
✋ **Nối:** kéo mai tuần Giáp Tý và ô Mậu Dần lên bả cốt. 🜂 Hai sợi chỉ đỏ. Bả cốt có chỉ ngay trong ngày được khắc.
✋ Mảnh ngày: **"Tuần sau ta xin sếp giao một việc báo cáo bằng SQL."** Mặt sau: *"…ngại mở lời."* *"Khi gửi báo cáo tuổi nợ lần hai, ta hỏi luôn."*
✋ Đọc trễ mảnh ngủ N23: **Khác**, hốc *chưa làm*.
⟲ **Gắn lời xin việc vào một khoảnh khắc có sẵn** (email báo cáo), thay vì chờ "dịp thích hợp".

**Điều đáng ghi:** chí hướng không đến trước. Nó **kết tinh từ những gì đã làm** trong ba tuần, rồi được khắc và nối ngược về quá khứ. Nếu game buộc khắc chí ở ngày đầu, Hạ sẽ khắc một câu mơ hồ ("muốn làm gì đó với dữ liệu").

### N29 · Chủ nhật 03/01 · Nhâm Ngọ · 12:10 — Truyện của Quy Lão
🜂 Giờ Ngọ. Quy Lão phơi nắng trên đá, duỗi cổ.
✋ Hạ chạm ông. Lần đầu có lựa chọn *Kể chuyện*. 🐢 Truyện "Bảy trăm lần nung" (`CHIEM_TU_MAU.md` §6.1), và một đoạn cuối mới:
> *Lần thứ bảy trăm lẻ một, người khoan hốc đi xa trước khi lửa đến.*
> *Hốc ấy vẫn còn trên lưng ta. Ta không biết nó nứt về đâu.*

🜂 Hạ nhìn mai ông lần đầu cho kỹ: giữa những vết 卜 cũ mờ như vân đá, có một hốc bầu dục chưa xém. Nó vẫn ở đó từ ngày đầu.
Tối: khắc lại mảnh ngủ (1 chạm), làm hốc, ngủ 23:10.

**Điều đáng ghi:** câu đầu tiên ở N01 (*"Đã lâu không ai khắc lên xương"*) được trả lời sau 28 ngày. Mảnh để ngỏ của Hạ (lời xin việc N27) và hốc chưa nứt của Quy Lão giống nhau. Không ai nói ra sự giống ấy.

### N30 · Thứ Hai 04/01 · Quý Mùi · 12:15 — Bốc Tuần III
🜂 Ba tuần nằm cạnh nhau dưới bả cốt chí có hai sợi chỉ đỏ: các mảnh tuần I, mai tuần Giáp Tý, mai tuần Giáp Tuất. Lần đầu Hạ thấy tháng của mình như một bộ khung xương.
✋ Đọc mệnh tuần III: **Quả**, kèm dòng *"Ba lần mười phút, một lần thành báo cáo thật."* Chuẩn Quả là của Hạ: mạch được giữ qua mùa quyết toán.
🐢 *"Mảnh đầu và mảnh này."*
🜂 Mảnh Giáp Dần (N01, mực đen, đất bám 29 ngày) trồi lên, nằm cạnh ô Mậu Dần (Linh Văn). Hạ đọc hai dòng của chính mình:
> *Mai ta xem xong hai bài SQL.*
> *Báo cáo tuổi nợ bằng SQL, xong trong một giờ.*

Không ai nói "ngươi đã tiến bộ".
✋ Đọc thẻ VII (vì tò mò về bóng binh hôm Mậu Dần) và thẻ III (vì hai mảnh đầu, cuối nằm cạnh nhau). Đọc mảnh ngủ N29: **Quả**, hốc *đã làm*.
✋ Mai tuần Giáp Thân dựng lên. Hạ khắc: *"Tuần Giáp Thân, ta làm báo cáo tuổi nợ thành mẫu dùng mỗi tháng."*
🜂 Mảnh xin việc N27 vẫn để ngỏ. Hết ba mươi ngày, không phải lời nào cũng khép.

---

## 7. Hậu ký · N61 · Thứ Năm 04/02/2027 · Giáp Dần · Lập Xuân

🜂 Mảnh đầu tiên (Giáp Dần, N01) trở về đúng 60 ngày, cùng tên ngày. Đất bám dày. Cùng sáng ấy, ánh sáng cảnh lần đầu chuyển sắc xuân.
🐢 *"Sáu mươi ngày. Ngươi của ngày ấy đã khắc điều này."* Thẻ VI hiện.
Ngày 23/02/2027 (Quý Dậu, 60 ngày sau N20) sẽ đến lượt bốn mảnh trát son trở về, mang lời *"Ra Giêng, đi bộ trưa ở công ty"*. Lời hẹn được giữ bằng trí nhớ của thế giới, không bằng nhắc nhở hay hình phạt.

**Về thói quen:** sáu mươi ngày cũng là lúc đầu tiên đáng hỏi một mạch đã "thành xương" chưa. Lally và cộng sự (2010) theo dõi người tham gia lặp lại một hành vi mỗi ngày trong mười hai tuần. Thời gian đến mức tự động khác nhau rất xa giữa người với người; con số trung vị hay được nhắc là 66 ngày [Thật\*, chưa đối chiếu toàn văn]. Ba mươi ngày là **quá sớm** để tuyên bố bất kỳ mạch nào của Hạ đã thành căn cốt, và mô phỏng không tuyên bố.

---

## 8. Đối chứng: Bình, người chỉ làm phần sàn

Bình, 24 tuổi, sinh viên năm cuối. Mở game 12 trong 30 ngày. Chỉ khắc một lời, thỉnh thoảng bấm giờ, chạm Quả/Khác. Không bao giờ lật mặt sau, không khoan hốc, không mở Cốt Kinh.

| Bình vẫn có | Bình không có |
|---|---|
| Cảnh, Thiên Bàn, ánh sáng theo giờ; vết nứt đúng giờ lửa chạm | Tám điểm đổi quyết định của Hạ |
| Lệ tự trồi khi khắc lại "chạy bộ" lần thứ ba, kèm số phút trên các mảnh | Câu hỏi về chỗ vết nứt dừng (vì không có hốc để so) |
| Ba Bốc Tuần (4, 2, 3 mảnh); khánh đá; không ai hỏi gì | Mai tuần, chí, Thu Mệnh, ấn Dụng |
| Quy Lão ngủ, phơi nắng, ngóc đầu theo giờ thật; hai câu trong 30 ngày | Truyện (chưa đủ mảnh để mở) |
| Thẻ I, III, V (vì đã trải qua); Hồi Giáp ở ngày 60 | Thẻ II, IV, Phục, Chỉ, VII |
| Phần thưởng từ lửa qua hệ thống hiện có | |

Chữ mờ ở mặt sau xuất hiện trên mảnh đầu của mỗi mạch mới và nằm yên ở đó. Không đậm lên, không nhắc lại, không chấm đỏ. **Câu hỏi để thử với người thật:** chừng ấy có đủ để một người như Bình quay lại không? Mô phỏng không trả lời được. Nó chỉ cho thấy Bình không bị phạt và không thấy mình kém hơn Hạ.

---

## 9. Số liệu của Hạ

| Đo | Kết quả |
|---|---|
| Ngày mở game | 23/30. Bảy ngày không mở: về quê, cuối tuần, ốm (2), nghỉ, quá mệt, đêm cuối năm |
| Thời gian một ngày có mở | trung bình ~25 giây, trung vị ~16 giây, lớn nhất ~98 giây (N20, nghỉ ốm) |
| Dòng gõ trong 30 ngày | 15 dòng lời chính + 20 dòng tùy chọn (mặt sau, hốc, trả lời, nghiệm, chí) |
| Chạm / kéo | 71 chạm (gồm bắt đầu/dừng giờ), 18 lần kéo |
| Lời Quy Lão tự nói | 6 trong 30 ngày (N01, N02, N08, N10, N27, N30) + 2 khi Hạ chạm (N17, N29) |
| Câu có chữ "sẽ" về đời thật của người chơi | 0 |
| Quyết định ngoài đời thay đổi | 8. Sáu trước khi trở ngại xảy ra (N01, N04, N10b, N15, N20a, N27), hai từ việc đọc lại xương (N10a, N20b). Chữ a, b theo thứ tự dấu ⟲ trong ngày |
| Lửa SQL | 9 phiên, 229 phút (35, 30, 25, 17, 30, 25, 10, 12, 45) |
| Thẻ Cốt Kinh đọc | 6 lần, ở ba ngày: N10, N20, N30. Cả ba đều là ngày Quý |
| Lời còn để ngỏ cuối tháng | 1 (xin việc, N27) |

Thời gian là ước lượng từ số thao tác, chưa đo trên giao diện thật.

## 10. Luật v2 và v3 trên cùng dữ liệu

| Khía cạnh | v2 (`DINH_HUONG.md`) | v3 (đề xuất) | Ngày kiểm |
|---|---|---|---|
| Dự liệu trước việc mới | Mặt sau chỉ có "Nếu cứ như mọi ngày…"; Tiền Nghiệm bị gác | Chữ mờ tiền nghiệm cho việc mới, Thế cho việc lặp có giờ | N01, N04, N27 |
| Câu hỏi về Cơ | Mở sau lần Khác đầu | Có sẵn từ ngày đầu, dạng chữ mờ; Quy Lão chỉ hỏi lần đầu | N01, N02, N09 |
| Nhiều lời một ngày | Một mảnh một ngày: N03, N04, N15 phải gộp hoặc bỏ một mạch | Một móc một ngày, mỗi lời một mảnh | N03, N04, N15 |
| Kế hoạch tuần | Bốc Tuần chỉ để đọc | Mai tuần khắc và khoan trước; ngày thường không cần khắc | N10, N11–N13, N20 |
| Thế gãy | Tự bật khi mặt sau có chữ và Quả, **kể cả đêm sốt** | Chỉ người chơi bẻ, viền mực lam; hốc chưa làm thì nhánh lệch | N17, N20 |
| Trở về sau gián đoạn | Không có thiết kế riêng | Vệt nước, mảnh để ngỏ ra mép trước, thẻ Phục | N20 |
| Chí hướng | Bả cốt bị gác | Bả cốt đứng sẵn; khắc khi người chơi muốn; nối ngược | N27 |
| Từ đời thực sang tu tiên | Thành binh theo ngưỡng số mảnh | Ấn Dụng → Linh Văn → bóng binh (mầm) | N25 |
| Cốt Kinh | Mở theo tầng; phép thử là lời văn | Thử → thành dòng hốc; mặt Nghiệm giữ kết quả | N10, N20 |

**Kết quả:** trong 8 quyết định đổi, có 4 không có chỗ để xảy ra dưới v2 (N04, N10b, N20a, N27) và 1 có thể xảy ra nếu Hạ tự viết lời tiền nghiệm vào ô "Nếu cứ như mọi ngày…" (N01). v2 có một lần ăn mừng sai (đêm sốt). Ba quyết định còn lại (N10a, N15, N20b) xảy ra được dưới cả hai bộ luật.

## 11. Điều mô phỏng không chứng minh được

- **Phản thực tế không có nhân chứng.** Không ai biết nếu không có game thì Hạ có đổi tám quyết định ấy không. Mô phỏng chỉ chỉ ra *chỗ* một quyết định có thể đổi và *giá* của nó (thường là một hoặc hai dòng tùy chọn).
- **Thiên vị người viết.** Hạ được viết bởi chính người đề xuất luật v3. Cần một người chơi giả lập thứ hai do người khác viết, khó tính hơn (báo cáo §5).
- **Nhân vật hợp tác.** Hạ viết 20 dòng tùy chọn trong 30 ngày. Nhiều người sẽ viết ít hơn nhiều. Bình (§8) là giới hạn dưới, chưa phải người thật.
- **Hiệu ứng trong nghiên cứu là trung bình nhóm.** Ý định "khi… thì…" có hiệu ứng trung bình–lớn trong phân tích gộp (`LUAN_DE_THE_CO.md` §3.4); không có nghĩa nó tác dụng với mọi người, mọi lần.
- **Cảm giác** (đẹp, huyền bí, ấm, xấu hổ) chỉ đo được khi người chơi tự trải qua. Đó là việc của nguyên mẫu.
