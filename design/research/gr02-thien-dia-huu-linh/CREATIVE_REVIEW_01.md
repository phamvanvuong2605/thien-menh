# GRAND RESEARCH 02 — CREATIVE REVIEW 01
## Vãn Thanh Cốc: một vòng phản biện tập trung

> **Trạng thái:** đề xuất đối chứng, chờ chủ dự án nghiệm thu. Không ghi đè GR02.
> **Bảo lưu:** báo cáo GR02, bốn vùng ứng viên, thiết kế gốc Vãn Thanh Cốc và [hồ sơ bàn giao gốc](WORLD_CREATION_HANDOVER_GR02_GOC.md) giữ nguyên giá trị. Mỗi thay đổi dưới đây là một phương án đặt cạnh bản gốc. Chủ dự án chọn bản nào thì bản đó có hiệu lực.
> **Ký hiệu:** **[Repo]** là điều đọc được trong mã nguồn hoặc tài liệu của Thiên Mệnh. **[N]** là nguồn bên ngoài. **[SL]** là suy luận. **[ST]** là sáng tác.

---

## 0. Kết luận ngắn

1. **Lần này đã đọc được repository** (nhánh `main`, commit `8b89d65`, bản 0.4.1). Thiên Mệnh đã có sẵn ba thứ mà GR02 định làm mới: Hồi Âm, Ngắm đèn lúc 18 giờ và Tàng Kinh Các (công pháp đời thực). Vì vậy tôi đề xuất **rút Gửi Lời và Hòn Sỏi Vãn khỏi phạm vi của vùng**, thu Ngồi Nghe về thành một chỗ ngồi mở màn Bế quan sẵn có, và chuyển cây cầu đời thực của thung lũng sang một chỗ khác hẳn: **nghe người khác**, chứ không phải viết cho mình.
2. **Chiều sâu tiên hiệp.** Luật Trễ cho phép *xếp thời gian*: nhiều tiếng nhỏ gửi vào những phiến đá có độ trễ khác nhau sẽ cùng trở về một khoảnh khắc. Tôi gọi đó là **Hợp Hưởng**. Đây là kỹ thuật thật của Khiếu Nguyệt Tông, và nó có hai cách dùng: dồn ra ngoài thành lực (**Khiếu**) hoặc dồn vào trong thành độ nghe (**Thính**). Một đạo, hai dụng. Người chơi tự phát hiện điều này bằng tay và tai. Không ai giảng cho họ.
3. **Tính nhất quán.** GR02 có bốn chỗ luật bị uốn theo kịch bản. Bốn chỗ ấy đều đã được sửa, xem mục 3. Điểm quan trọng nhất: âm lượng không đổi độ trễ mà chỉ đổi *độ trọn*; đồng hồ của thung lũng được neo vào ngày người chơi *nghe tin*, không phải ngày đặt chân; Sổ Tiếng là sách của một con người, có sai sót; Lời Rải về *cùng một hoàng hôn ở chín nơi*, không rải rác trong ba tháng.
4. **Quay lại.** Vãn Thanh Cốc hợp nhất với vai trò **một chương khám phá hữu hạn**, kéo dài khoảng một mùa. Tôi chấp nhận điều đó. Giá trị lâu dài của thung lũng nằm *bên ngoài* nó: các mảnh Lời Rải đã được bán đi, công pháp Thính Tận, và một cuộc hẹn duy nhất ở rất xa. Nếu chủ dự án cần một vùng có giá trị sử dụng lâu dài, ứng viên B3 Phù Thị Vô Định mạnh hơn Vãn Thanh Cốc ở tiêu chí ấy.
5. **Nhân vật.** Bốn người được nối thành một gia đình: Lạc Nhi là cháu ngoại của Mạc Tịch. Khát vọng học hát của Lạc Nhi trở thành điều duy nhất thung lũng không chứa nổi, và cô bé tập hát trong sương sớm, nơi đá không giữ được tiếng. Đó là **tiếng không muộn**.
6. **Lát cắt cho Lab 01:** *Một buổi chiều ở Vách Thợ*. Lát cắt có một khoảnh khắc tu đạo (Hợp Hưởng ba tiếng dưới Lão Bích), một lựa chọn có hệ quả và một đoạn kết trong sương sớm. Điều kiện bảo lưu hoặc bác bỏ ở mục 7.5.

---

## 1. Đối chiếu repository

Đã đọc: GAME_VISION, WORLD_LORE, PROJECT_RULES, PROJECT_STATE, SYSTEMS, SYSTEM_CONNECTIONS, ROADMAP, PLAYER_JOURNEY, RELATIONSHIP_DESIGN, CULTIVATION_PATHS, `game/tu-hanh.js`, `game/cong-phap-content.js`, `game/focus.js` (lướt), Quyển II của Thiên Mệnh truyện (lướt). Theo đúng phạm vi, tôi **không** đọc GR01, nhánh Tiểu Duyên hay nhánh Cốt đạo.

| Hệ thống có thật [Repo] | Nơi đọc | Ảnh hưởng tới Vãn Thanh Cốc |
| --- | --- | --- |
| **Hồi Âm.** Dòng người chơi tự viết trong ngày quay lại đúng 7, 14, 30, 100 hoặc 365 ngày sau, giữ nguyên văn (tối đa 280 ký tự), hiện trong Ngắm đèn. | `game/tu-hanh.js` → `echoFor`, `ECHO_DAYS` | **Gửi Lời của GR02 gần như trùng hoàn toàn.** Đề xuất rút. |
| **Ngắm đèn** lúc 18 giờ: xem việc đã làm trong ngày, ghi một dòng. | `NGAM_DEN_HOUR=18` | Trùng với "giờ vãn" và Hòn Sỏi Vãn. Đề xuất rút Hòn Sỏi Vãn. Thung lũng không thêm một nghi thức cuối ngày thứ hai. |
| **Bế quan** và **Hõm Tĩnh Vân**: một địa điểm trong thế giới mở màn Tập trung sẵn có. | `game/focus.js`, SYSTEM_CONNECTIONS | Tiền lệ đúng cho Ngồi Nghe: một chỗ ngồi mở màn Bế quan, không cần tính năng mới. |
| **Tàng Kinh Các**: 12 công pháp đời thực. Mỗi công pháp gồm cách gặp trong thế giới, lời người xưa, bằng chứng hiện đại có nguồn và cách luyện, với các bậc 3, 7 và 21 ngày luyện. | `game/cong-phap-content.js` | Kênh tự nhiên nhất cho cây cầu đời thực của thung lũng, xem mục 6. |
| **Thiên Địa Ký** và **ký ức NPC theo sự kiện** | `relationships.js`, `exploration.js` | Đủ để ghi mọi sự kiện của thung lũng. Không cần sổ riêng ở tầng dữ liệu. |
| GAME_VISION §3: *hoàn thiện Nhân sinh và cốt truyện trước khi phát triển tiếp chiến đấu*. ROADMAP: bản đồ mới thuộc giai đoạn sau. | GAME_VISION, ROADMAP | Củng cố Phương án C (một chương truyện), không phải bản đồ mới. |
| GAME_VISION §4: sự tự hiểu nằm **hoàn toàn ngoài cơ chế**. §5: lời người chơi khắc chỉ được trình bày lại **cho chính người chơi**. | GAME_VISION | Ràng buộc mới cho "lời đáp vào đá công cộng", xem 3.5. |
| Thiên Mệnh truyện, Quyển II *Bậc Thạch Vệ*: đá, sương Hắc Vụ, vòng đồng "ngân một tiếng rất trầm mà bạn nghe bằng lòng bàn tay nhiều hơn bằng tai", và phu khuân đá. | `game/truyen-content.js` | **Chồng lấn cảm quan.** Hai nơi cùng có đá, sương và tiếng trầm. Cần phân biệt ở mục 7.4. Có thể nối (thợ đá, phu khuân đá), nhưng chủ dự án quyết. |
| Tên đã có: Thính Vũ Đình (Tiểu Duyên); Thanh Trúc, Thanh Mộc, Thanh Phong, Thanh Vân (chữ Thanh 青/清). | GAME_VISION, nội dung | **Trùng tên.** "Thanh khí" (聲氣) dễ bị đọc thành 清氣, thuật ngữ tiên hiệp quen thuộc. Đề xuất đổi: **Thanh khí → Hưởng khí** (響氣), **Thính Thôn → Đê Ngữ Thôn** (低語村, xóm nói khẽ), **Thanh Phổ → Vãn Phổ**. |

**Một quan sát nằm ngoài phạm vi.** GAME_VISION §5 ghi "nhật ký cá nhân tách biệt hoàn toàn với lời khắc; game không đụng tới nhật ký", trong khi Hồi Âm đọc nguyên văn `s.diary`. Có thể chủ dự án đã chấp thuận cách hiểu "trình bày lại không phải là đụng tới". Tôi chỉ ghi lại để Vãn Thanh Cốc không làm căng thêm chỗ này: **thung lũng tuyệt đối không đưa nội dung nhật ký vào đá, vào lời NPC hay vào bất kỳ không gian chung nào.**

---

## 2. Chiều sâu tiên hiệp: Hợp Hưởng

### 2.1 Chẩn đoán GR02

Tu luyện trong GR02 là "ngồi bên đá để mở rộng phạm vi nghe". Đó là một thanh đo thụ động, không có lĩnh ngộ và không có vận dụng. Khiếu pháp chỉ là phông lịch sử. Minh thạch là nơi chứa câu chuyện, chưa phải chất liệu tu đạo. Vì vậy thung lũng đọc như một câu chuyện kỳ ảo tương tác hay, nhưng chưa thành một vùng đất của người tu tiên.

### 2.2 Phát hiện [ST]

Nếu độ trễ của mỗi phiến đá là cố định và biết được, thì người hiểu đá có thể **xếp thời gian**. Gửi tiếng vào phiến trễ 8 nhịp trước, chờ 3 nhịp rồi gửi vào phiến trễ 5 nhịp, chờ thêm 2 nhịp rồi gửi vào phiến trễ 3 nhịp: cả ba tiếng cùng về ở nhịp thứ 8. Ba tiếng nhỏ chồng lên nhau ở một khoảnh khắc và một chỗ. Đó là **Hợp Hưởng** (合響).

Đây là bí mật thật của Khiếu Nguyệt Tông, và nó viết lại lịch sử của thung lũng một cách chặt chẽ hơn:

- Khiếu Nguyệt Tông chưa bao giờ tu bằng tiếng hét to. Họ tu bằng **nhiều tiếng vừa, gửi vào nhiều phiến, cho cùng về một khoảnh khắc**. Tiếng hét chỉ là cách người ngoài hiểu lầm về họ.
- **Vạn Hưởng Chung** không phải một quả chuông để đánh một lần. Nó là một quả chuông ghép từ hàng trăm thanh minh thạch có độ trễ khác nhau. Chưởng môn Ân Trường Khiếu đánh nó mỗi đêm trong 49 đêm, tính sao cho tiếng của 49 đêm cùng về trong **một đêm phá quan**. Tiếng về quá lớn, chuông vỡ, trần núi sụp. Đó là Toái Chung Dạ. Vết thương lịch sử của vùng chính là lần quy luật bị đẩy tới tận cùng (bước 2 của phương pháp "Một Luật, Nhiều Đời").
- Thợ đá họ Thạch vẫn gõ đục theo một nhịp truyền đời, *ba nhanh, một chậm*, mà không ai còn biết lý do. Nhịp ấy là tàn dư của một bài Hợp Hưởng: khi gõ đúng nhịp lên một cụm đá mau, các tiếng gõ cùng về và đá tách đúng theo vân. **Họ Thạch đang dùng khiếu pháp mà không biết.** Họ Mạc coi khiếu pháp là tội mà cũng không biết họ Thạch đang dùng nó.

### 2.3 Một đạo, hai dụng

| | **Khiếu** (嘯): dồn ra ngoài | **Thính** (聽): dồn vào trong |
| --- | --- | --- |
| Làm gì | Nhiều tiếng cùng về một điểm và tạo thành **lực**: đá tách theo vân, sương bị đẩy ra trong một nhịp, vật nhẹ rung lên. | Nhiều tiếng khẽ cùng về quanh một phiến cổ, mở **"đèn tai"**: trong một khoảnh khắc, người ngồi ở tâm nghe được lớp tiếng *đang nằm* trong phiến đá, nhiều hơn một mẩu. |
| Cái giá | Tiếng gửi đi to nên phiến nhận mất độ trọn. Vượt ngưỡng thì phiến **nứt vĩnh viễn**. Vết nứt được ghi lại, và cư dân nghe tiếng "cộc" của nó khi tiếng về. | Chậm và đòi hỏi biết độ trễ của từng phiến. Không mở được gì nếu đặt sai thứ tự. |
| Không làm được | Không khiến tiếng về sớm hay muộn. Luật Trễ là bất khả xâm phạm. | Không khiến tiếng về sớm. Đèn tai chỉ *nghe trộm* vào lớp tiếng đang nằm trong đá, không lấy nó ra. |
| Ai giữ | Họ Thạch, không biết mình đang giữ. | Họ Mạc dạy *nghe*, nhưng không còn ai biết *hợp*. Ba lõm tai mòn dưới chân Lão Bích là dấu vết duy nhất của người xưa từng ngồi luyện Thính ở đó. |

Không NPC nào nói ra câu "hai thứ là một". Người chơi có thể nhận ra điều này, hoặc không bao giờ nhận ra. Game không ghi nhận người chơi "đã hiểu". Game chỉ ghi sự kiện "đã hợp ba tiếng ở Lão Bích" hay "đã làm nứt phiến đá ở Vách Thợ" (GAME_VISION §4).

### 2.4 Cách chơi [ST]

- **Đá mau** là những phiến trễ vài nhịp thở (2 đến 20 nhịp), loại đá "vô dụng" mà thợ bỏ lại vì không bán được (cây vô dụng của Trang Tử, xem GR02 mục 2). Đá mau nằm rải ở Vách Thợ, và có ba phiến gắn ở chân Lão Bích.
- **Đo:** người chơi gõ khẽ vào một phiến rồi đếm nhịp cho tới khi tiếng về. Game không hiện con số cho tới khi người chơi đã tự đo. Sau đó Vãn Phổ ghi *"phiến gốc sung: tám nhịp"*.
- **Hợp:** gửi tiếng vào các phiến theo đúng thứ tự, phiến trễ dài trước. Đây là phát hiện chính của lát cắt. Ai gửi theo thứ tự đứng gần trước sẽ nghe ba tiếng rời nhau, không có gì xảy ra, và tự hỏi vì sao.
- **Kết quả là hiện tượng thiên địa, không phải điểm số.** Hợp hai tiếng: một tiếng ngân. Hợp ba tiếng: sương quanh tâm mở thành một vòng tròn trong vài nhịp. Hợp ba tiếng dưới Lão Bích: đèn tai mở (mục 2.5).
- **Khiếu:** giữ phím Nói lâu quá 1,2 giây thì lời khẽ thành tiếng hét. Không có cảnh báo bằng chữ: vòng sóng chỉ đỏ dần lên. Trên cụm đá mau ở Vách Thợ, một bài khiếu đúng nhịp làm tách một khối đá theo vân. Thạch Tam nhìn thấy.
- **Tu luyện thân, đo được:** Hưởng khí (tên mới của Thanh khí) là *số tiếng tối đa có thể hợp*: trong lát cắt tăng từ 2 lên 3 rồi 4, và về lâu dài có thể lên 5. Nó tăng nhờ những lần hợp thành công, không nhờ thời gian ngồi. Tu luyện tâm không bị đo.
- **Không chiến đấu, không phần thưởng bắt buộc.** Tinh thần tiên hiệp đến từ hình thức tu: lĩnh ngộ một quy luật của thiên địa rồi vận dụng nó, kèm cái giá và lựa chọn đi đôi.

**Vì sao chỉ thung lũng này có:** cần đá có độ trễ cố định và biết được. Bỏ minh thạch đi thì Hợp Hưởng biến mất. Phép thử loại bỏ ở D1 vẫn đứng.

### 2.5 Hệ quả cho câu chuyện

Đêm Toái Chung Dạ, Lão Bích nhận cùng lúc hai thứ: **tiếng sập núi** và **lời thì thầm của chưởng môn**. Hai thứ có cùng độ trễ nên sẽ về cùng lúc. Theo Luật Khẽ (mục 3), tiếng sập về thành một tiếng ầm đục, dài và trầm. Lời thì thầm về nguyên vẹn, nhưng **bị chôn dưới tiếng ầm**.

Vì vậy, hoàng hôn Lời Thứ Ba Trăm trở về, phần lớn mọi người chỉ nghe thấy núi gầm. Chỉ người có tai lành ngồi rất gần, hoặc người mở được đèn tai bằng Hợp Hưởng đúng lúc ấy, mới tách được lời ra khỏi tiếng ầm. Câu chuyện giờ xoay quanh câu hỏi **ai sẽ nghe**, không phải ai mạnh nhất:

- Mạc Tịch điếc tai trái, và tai phải đang yếu dần (mục 5).
- Khâu Vô Ngôn bị ù tai từ lần phá quan thất bại.
- Lạc Nhi có đôi tai tốt nhất thung lũng, và đang định bỏ đi.

MUST giữ nguyên: **không ai, kể cả người chơi, nghe trọn lời.** Đèn tai chỉ cho thêm vài chữ.

---

## 3. Tính nhất quán: bảng luật đề xuất

Nguyên tắc: **luật không đổi để chiều kịch bản. Kịch bản phải đi theo luật.**

| # | Luật | GR02 gốc | CR01 đề xuất | Lý do |
| --- | --- | --- | --- | --- |
| L1 | **Luật Trễ** | Mỗi phiến có độ trễ cố định. | Giữ nguyên, nói rõ thêm: độ trễ D do mật độ vân đá quyết định. D **không đổi** theo âm lượng, sương, người nghe hay sự có mặt của ai. **Khi phiến bị tách, mỗi mảnh giữ nguyên D và giữ phần tiếng nằm trong nó.** | Câu cuối là nền cho Lời Rải mới. |
| L2 | **Luật Khẽ** | "Tiếng càng lớn thì đá giữ càng ngắn và càng dễ nứt." | Âm lượng **không** đổi D. Âm lượng quyết định **độ trọn**: tiếng khẽ về nguyên vẹn, tiếng vừa về mờ, tiếng to về thành một tiếng "cộc" đục. Vượt ngưỡng thì phiến nứt. Câu "giữ càng ngắn" được đọc lại thành "giữ được càng ít". | Câu gốc mâu thuẫn với L1. |
| L3 | **Luật Một Lần** | Tiếng chỉ về một lần, ở đúng phiến đó. | Giữ nguyên. | |
| L4 | **Luật Ấm** (mới, làm rõ) | Lão Bích "ấm dần". | Một phiến **ấm lên trong khoảng một phần nghìn cuối của D**. Lão Bích ấm khoảng 110 ngày; phiến trễ một ngày ấm khoảng 1,5 phút; đá mau thì không cảm nhận được. Hồi Điểu cảm nhận độ ấm nên hót trước. | Cho độ ấm một quy luật chung, thay vì để kịch bản tự quyết. |
| L5 | **Sương và giờ vãn** | Sương sáng "nuốt tiếng"; chiều đá "nhả tiếng" nên tiếng vọng dồn về hoàng hôn. | Sương **không làm tiếng về muộn**. Sương nuốt tiếng: tiếng nói ra trong sương không tới được đá nên không được giữ; tiếng đang về trong sương vẫn về đúng giờ nhưng gần như không ai nghe. Tiếng vọng dồn về hoàng hôn là do **phong tục**: người thung lũng nói vào đá lúc chiều tan việc, chủ yếu vào phiến trễ một ngày, bảy ngày hoặc một năm, nên tiếng cũng về vào buổi chiều. | Câu "đá nhả tiếng buổi chiều" mâu thuẫn với L1. Bản sửa còn sinh thêm một hệ quả quý: **sương sớm là khoảng thời gian duy nhất nói gì cũng không bị đá giữ**, nên đó là nơi Lạc Nhi tập hát. |
| L6 | **Dấu vết Toái Chung Dạ** | Tiếng sập "chỉ giữ vài giờ" và năm ấy không ai còn sống để nghe. | Tiếng sập lọt vào mọi phiến đá trong đêm ấy và về theo D của *từng phiến*, thành những tiếng "cộc" đục. Hiện tượng này gọi là **Chuông Vọng**: thỉnh thoảng, từ một phiến nào đó, một tiếng cộc của ba trăm năm trước vang lên. Lịch sử *nghe được liên tục* mà không cần viết thêm nội dung. | Câu trả lời gốc mâu thuẫn với L1, và bỏ phí một hiện tượng hay. |

### 3.1 Lời Thứ Ba Trăm và lần đầu đặt chân

- **Về vật lý:** ngày lời trở về là **một ngày xác định**. Sổ Tiếng ghi "ba trăm năm, cộng trừ một mùa" vì người sống sót chỉ nhớ đêm sập thuộc mùa nào, không nhớ ngày. Sự bất định thuộc về **tri thức**, không thuộc về đá.
- **Ngày Neo (đề xuất):** đồng hồ của thung lũng được neo vào ngày người chơi **nghe tin** về thung lũng lần đầu, không phải ngày đặt chân. Vào Ngày Neo, Lão Bích đã ấm khoảng 85 ngày, và lời sẽ về vào hoàng hôn ngày N+25. Nếu người chơi nghe tin rồi để đó bốn mươi ngày mới đến, họ đến sau khi lời đã về hoặc đã rải, và họ sống trong hậu quả.
- **Nói thẳng về giới hạn:** trong một trò chơi một người chơi, mọi mốc thời gian rốt cuộc phải neo vào một sự kiện nào đó của hành trình. Ràng buộc đề xuất là **neo đúng một lần, không bao giờ dịch theo sự có mặt**. Sau Ngày Neo, không có gì chờ người chơi. Phương án thay thế là một lịch tuyệt đối theo ngày thật, chung cho mọi người. Xem quyết định mở Q1.
- Tiến trình của NPC tính từ Ngày Neo: giàn đá của Thạch Tam dựng từ ngày N+0 đến N+8 (khi người chơi tới, giàn đã có sẵn); hai họ cãi nhau ngày N+10; Thạch Tam định tách Bích Tử ngày N+20.

### 3.2 Bốn thứ dễ bị nhầm thành một

| | Bản chất | Ai có | Sai được không |
| --- | --- | --- | --- |
| **Tiếng vọng** | Một sự kiện vật lý: một lần, một chỗ, có giọng, hướng và âm sắc. | Chỉ người có mặt. Nghe rõ hay không tùy sương và tai người nghe. | Không. Nó là chính sự việc. |
| **Sổ Tiếng** | **Sách của Mạc Tịch.** Bà chép bằng chữ theo trí nhớ và đôi tai đã hỏng một bên. Mực đen cho điều nghe được, **mực son cho điều suy ra**. Có chữ "không rõ", có những dòng bà cố ý không chép (các cuộc cãi vã của chính nhà mình), và có chỗ chép sai. | Mạc Tịch. Họ Thạch không được xem. | **Có.** Người chơi đối chiếu sổ với những gì tự mình nghe sẽ tìm ra chỗ sai. Đó cũng là một cách khám phá. |
| **Vãn Phổ** (tên cũ Thanh Phổ) | Ghi chép của người chơi: điều họ đã nghe và cách họ sắp xếp. | Người chơi. | Game chỉ kiểm tra **thời điểm và nơi chốn** của một mẩu tiếng so với sự kiện có thật. Game không kiểm tra hay diễn giải nghĩa. |
| **Vãn Ca** | GR02 coi đây là "đoạn ghép âm thanh thật". **Sửa:** không ai phát lại được tiếng đã về, trừ Thu Thanh Bình, mà bình thì làm mất tính muộn. Vãn Ca là **Lạc Nhi bắt chước lại** những tiếng đã về khi người chơi vắng mặt, theo sổ của bà và trí nhớ của chính cô bé: có giọng nhại, có thêm thắt, có chỗ nhầm. | Lạc Nhi. | Có, và đó là điểm hay. |

**Hệ quả:** người chơi trở về sau hai tuần sẽ nhận lại thế giới **qua miệng một người đang sống**, không qua một hệ thống tóm tắt. Nếu Lạc Nhi đã rời thung lũng, Mạc Tịch đọc sổ cho người chơi nghe: khô khan, câu ngắn. Sự vắng mặt của Lạc Nhi tự nó thành một hệ quả *nghe được*.

### 3.3 Thế giới độc lập với người chơi

- **Chạy dù người chơi không có mặt:** lịch tiếng vọng, Chuông Vọng, tiến trình của NPC tính từ Ngày Neo, Lời Thứ Ba Trăm và việc tách Bích Tử theo kết cục mặc định.
- **Chỉ thay đổi vì người chơi:** hệ quả của chính hành động họ: phiến đá họ làm nứt, lời họ đáp vào đá, tin họ báo cho ai đó, khối đá họ tách bằng Khiếu.
- **Không bao giờ xảy ra:** sự kiện bị kích hoạt *vì người chơi bước vào*. Ví dụ "Nghe chưa?" trong GR02 vang lên ba giây sau khi người chơi đến. Câu đó vẫn hợp lệ: đó là phiến đá dạy học ba nhịp mà Mạc Tịch dùng với mọi đứa trẻ trong xóm, và bà dùng nó với người lạ theo cùng một cách.

### 3.4 Lời Rải (sửa theo L1)

Bản GR02 cho chín mảnh "về ở chín phiến khác nhau trong ba tháng". Như vậy sai Luật Trễ. **Bản sửa:** khi Bích Tử bị tách, mỗi mảnh giữ D của Lão Bích, nên **cả chín mảnh về cùng một hoàng hôn**, ở bất cứ nơi nào mảnh ấy đang nằm:

- bốn mảnh nằm trong thung lũng (thành bậc thang, chặn mái, chặn cửa);
- năm mảnh đã được bán ra ngoài (Quy Nguyên Các, các chợ dọc đường buôn).

Trong một hoàng hôn, lời cuối của chưởng môn cất lên từng mẩu ở chín nơi trên thế giới. Phần lớn những người nghe được không biết đó là gì. Tin đồn về sau trở thành **mạch nối sang các vùng khác của Thiên Mệnh**.

### 3.5 Lời của người chơi trong đá công cộng

GAME_VISION §5 quy định lời người chơi khắc được trình bày lại cho **chính người chơi**, và game không đọc nghĩa. Vì vậy, khi người chơi đáp vào phiến đá công cộng của Lạc Nhi: **NPC không bao giờ trích lại hay diễn giải câu chữ của người chơi.** Lạc Nhi chỉ phản ứng với **sự kiện** "có người đã đáp vào phiến của nó". Lời đáp có chữ hay để trống là một cờ đúng sai, không phải phân tích ngữ nghĩa, và giống ý gốc của GR02.

---

## 4. Khám phá một lần và giá trị quay lại

Hai mục tiêu khác nhau, nên đánh giá riêng.

| | Một chuyến khám phá đáng nhớ | Một vùng đất dùng lâu dài |
| --- | --- | --- |
| Vãn Thanh Cốc | **Mạnh.** Có bí mật, đồng hồ đang chạy, Hợp Hưởng, một gia đình đang rạn. | **Yếu.** Sau khi lời đã về, động cơ chính khép lại. |
| B3 Phù Thị Vô Định (bảo lưu) | Trung bình. Khó giữ mạch lạc. | **Mạnh.** Chợ trôi tới bến mới, gặp lại người quen ở chỗ khác: lặp lại một cách tự nhiên. |

**Đề xuất: chấp nhận Vãn Thanh Cốc là một chương hữu hạn, dài khoảng một mùa** (khoảng 25 ngày trước khi lời về, khoảng 60 ngày dư âm), rồi để thung lũng **tĩnh lại** thay vì kéo dài nó. Sau khi bí mật đã hé, những lý do quay lại chính đáng và không cần viết thêm hàng trăm tiếng vọng là:

1. **Thung lũng sau biến cố là một nơi khác.** Có những vết nứt người chơi đã để lại, giàn đá đã dỡ hoặc còn đó, Lạc Nhi đã đi hoặc ở lại, Sổ Tiếng có thêm dòng mực son. Người chơi về để *nhìn* những thay đổi ấy, không phải để làm thêm việc.
2. **Một cuộc hẹn rất xa.** Theo phong tục, mẹ của Lạc Nhi đã nói tên con vào một phiến đá trễ mười tám năm. Phiến ấy về khoảng mười tháng sau Ngày Neo. Game không nhắc, không đếm ngược, không có thưởng. Nó về dù người chơi có mặt hay không, và dù Lạc Nhi còn ở thung lũng hay không.
3. **Bãi đá mau** vẫn còn đó như một nhạc cụ để Hợp Hưởng. Đây là một chỗ chơi tĩnh, không có mục tiêu.
4. **Giá trị nằm bên ngoài thung lũng:** năm mảnh Lời Rải đã ra đi trở thành manh mối ở các vùng sau, và công pháp Thính Tận đi theo người chơi về đời thực (mục 6).

**Không đề xuất:** viết thêm tiếng vọng theo mùa không có điểm dừng. Bước "60 echo cho 30 ngày đầu" của GR02 được **thu lại thành khoảng 35 tiếng vọng viết tay cho cả chương**. Chất lượng của từng câu quan trọng hơn số lượng.

---

## 5. Nhân vật (đề xuất đối chứng)

### 5.1 Một gia đình, không phải hai phe

```
Mạc Tịch (71) ── chồng: Thạch Ngạn (thợ đá giọng to, mất 9 năm)
      │
  Mạc Hòa (mất 5 năm, mùa đói) ── chồng: Thạch Tam (44)
                    │
               Lạc Nhi (17)
```

Cuộc tranh chấp *giữ hay dùng* giữa hai họ trở thành chuyện trong một mái nhà. Mạc Tịch và Thạch Tam là mẹ vợ và con rể, cùng thương một đứa trẻ và cùng mất một người. **Lạc Nhi được đổi từ 15 lên 17 tuổi**, để phiến đá tên mười tám năm của cô bé về ngay trong mùa câu chuyện mở ra (mục 4).

### 5.2 Lạc Nhi (樂兒), 17 tuổi

- **Đời sống riêng:** chẻ vỏ cây lợp mái, việc nhẹ dành cho người trẻ. Cô bé thì thầm những câu đùa vào các mảnh đá sắp được bán ra ngoài, "cho người ngoài cười". **Tiếng của nó đã ra khỏi thung lũng trước nó.** Cô bé sợ độ cao và chưa từng leo quá bậc nghỉ thứ ba của Thiên Khẩu, mà con đường trốn đi lại phải leo qua đó.
- **Khát vọng học hát:** ở thung lũng này, hát là thứ duy nhất *không thể tồn tại*. Hát là tiếng kéo dài, đủ to, nên làm nứt đá, và bà gọi đó là "khiếu". Năm Lạc Nhi lên chín, phiến đá ở chợ trả về giọng một người phụ nữ hát, từ hai trăm năm trước, khi điều kiêng kỵ còn chưa khắt khe như bây giờ. Tiếng ấy về một lần. Lạc Nhi thuộc bài hát sau một lần nghe và hát nó từ đó tới nay **trong sương sớm**, nơi đá không giữ được gì. Cô bé không hiểu lời, vì lời quá cổ. **Bài hát ấy giờ chỉ còn tồn tại trong một người sống.** Quá khứ được giữ không phải bằng đá mà bằng một cơ thể, không hoàn hảo và có thể mất.
- **Mâu thuẫn:** ra đi thì được hát, nhưng sẽ vắng mặt khi phiến tên của mẹ cất tiếng. Ở lại thì nghe được mẹ, nhưng không bao giờ được hát thành tiếng. Cô bé nói rằng mình không quan tâm phiến đá ấy.
- **Năng khiếu và khuyết điểm:** bắt chước được giọng của mọi người, kể cả người đã chết mà cô bé từng nghe qua đá. Bà cho thế là bất kính. Cha thì đau mỗi khi cô bé nhại giọng mẹ. Lạc Nhi tưởng mình kín đáo, nên đã nói kế hoạch trốn đi vào đá công cộng. Cô bé dùng trò đùa để tránh những gì mình đang cảm thấy.
- **Giọng nói:** nhanh, hay nhại, cười giữa câu. **Không bao giờ nói "con muốn"** mà luôn nói "người ta muốn…".
- **Biết:** độ trễ của hơn năm mươi phiến đá mau (cô bé đoán ngày về giỏi nhất xóm), nhưng chưa nghĩ ra rằng phải gửi phiến dài trước. **Không biết:** hồi đi phu ở bên ngoài, cha từng hò rất to trên đường.

### 5.3 Mạc Tịch (莫寂), "Thính bà", 71 tuổi

- **Đời sống riêng:** muối tương măng để đổi gạo với nhà Thạch, dạy trẻ con nghe, mỗi chiều ghi sổ.
- **Điều bà giấu:** tai phải đang yếu dần. Bà đã phải nhờ Lạc Nhi kể lại những gì vừa về, và Lạc Nhi đôi khi bịa thêm một chi tiết nhỏ để bà cười. Bà biết, và để yên. **Lạc Nhi ra đi nghĩa là bà mất đôi tai của mình theo đúng nghĩa đen.** Bà cần Lạc Nhi ở lại cho Lời Thứ Ba Trăm. Đó là điều ích kỷ nhất của bà, và bà biết điều đó.
- **Phiến đá chưa ghi tên:** Thạch Ngạn đã nói vào một phiến mà chính bà cấm dùng. Bà không ghi phiến ấy vì tự ái. Lời của ông: *"Tịch, bà nói to lên một lần đi."* Không kịch bản nào bắt bà phải đáp lại lời ấy.
- **Giọng nói:** câu ngắn, hay hỏi lại "Nghe chưa?", không bao giờ khen. Khi xúc động, bà viết thay vì nói.

### 5.4 Thạch Tam (石三), 44 tuổi

- **Lai lịch:** sáu năm đi phu khuân đá ở bên ngoài. Anh là người duy nhất trong xóm biết rằng thế giới ngoài kia không quan tâm đến đá. Anh trở về vì Mạc Hòa. Mạc Hòa mất trong mùa đói năm năm trước, nên anh ám ảnh chuyện lương thực. Bán Bích Tử là gạo cho mùa mưa. Đó không phải lòng tham.
- **Giọng to:** đi trên đường thì hò, về xóm thì im. Giọng của Lạc Nhi là giọng của anh.
- **Đời sống riêng:** đẽo đồ chơi bằng đá mau cho trẻ con. Đó là những viên sỏi "biết trả lời", trễ hai nhịp. Anh gõ đục theo nhịp ba nhanh một chậm mà cha anh truyền lại, và tin rằng đó chỉ là thói quen.
- **Khuyết điểm:** quyết định thay người khác, không bao giờ xin lỗi.
- **Giọng nói:** ví von bằng nghề đá. Gắt khi phải nói khẽ.

### 5.5 Khâu Vô Ngôn (丘無言)

- **Lai lịch:** chấp sự ngoại môn của Quy Nguyên Các, ba lần phá Trúc Cơ thất bại, bị ù tai từ lần cuối. Anh được cử đến thung lũng, gần như một cuộc lưu đày. Thiên Lại Quyết là cơ hội cuối cùng của anh. Anh viết thư cho sư phụ đều đặn và không nhận được hồi âm nào.
- **Điều trớ trêu:** người cần nghe nhất lại là người nghe kém nhất. Thu Thanh Bình là cái nạng của anh: nó giữ tiếng để anh nghe lại nhiều lần. Tiếng trong bình mất độ ấm và mất hướng, nghe như người nói trong chum. Anh biết điều đó, và vẫn chọn chiếc bình, vì với anh, được nghe đã là đủ.
- **Đời sống riêng:** thuộc thủ ngữ của thung lũng giỏi hơn nhiều người trong xóm. Năm đói, anh trả giá đá sòng phẳng, một phần bằng tiền riêng.
- **Giọng nói:** văn hoa, nhiều chữ Hán, ít khi hỏi. Khi tiếng ù nặng lên, anh dừng giữa câu và chờ.

### 5.6 Kiểm tra rủi ro "nhân vật minh họa luận đề"

Cả bốn người đều mang tai hoặc giọng trong cơ thể mình. Đó là rủi ro thật. Cách chống:

- Âm thanh là *chất sống* của thung lũng, như nước với dân chài. Còn **những điều họ muốn** thuộc về đời thường: gạo, người đã mất, một đứa trẻ sắp đi xa, sự công nhận của sư môn.
- **Không nhân vật nào nói ra chủ đề.** Không ai nói "quá khứ và hiện tại".
- **Mỗi người có ít nhất một việc không liên quan đến đá:** tương măng, đồ chơi, vỏ cây, những lá thư không ai hồi âm.
- **Không ai đúng hoàn toàn.** Không có kết cục nào trao cho người chơi phần thưởng vì đã chọn phe đúng.

---

## 6. Kết nối Thiên Mệnh (điều chỉnh theo repository)

| GR02 đề xuất | CR01 | Lý do |
| --- | --- | --- |
| Gửi Lời cho mình (1, 7, 30 ngày) | **Rút khỏi phạm vi vùng.** | Hồi Âm đã làm đúng việc này với các mốc 7, 14, 30, 100 và 365 ngày [Repo]. Làm thêm sẽ thành hai cơ chế cùng một việc. |
| Ngồi Nghe gắn phiên tập trung | **Thu gọn:** một chỗ ngồi tên *Hốc Lặng* mở màn Bế quan sẵn có, như Hõm Tĩnh Vân. Âm cảnh giờ câm là tùy chọn trình bày. Phiên không cộng gì vào chỉ số của vùng. | Dùng lại luồng đã có. |
| Hòn Sỏi Vãn | **Rút.** | Ngắm đèn lúc 18 giờ đã là nghi thức cuối ngày. Thêm một nghi thức nữa là thêm gánh nặng. |
| Không có | **Mới: công pháp *Thính Tận* (聽盡, "Nghe trọn câu")** trong Tàng Kinh Các, gặp lần đầu ở Vãn Thanh Cốc. | Cây cầu đời thực của một thung lũng dạy nghe nên là **nghe người khác**, không phải viết cho mình. Không trùng với Hồi Âm. Dùng đúng khuôn công pháp có sẵn. |

**Bản nháp Thính Tận** (theo khuôn trong `cong-phap-content.js`, chờ chủ dự án duyệt):

- **Gặp:** trên phiến đá chợ của Đê Ngữ Thôn có hai lõm tròn mòn nhẵn, cao ngang tai người ngồi.
- **Người xưa:** người thung lũng nghe trọn một câu, rồi thêm một nhịp thở, mới đáp. Lời đáp vội sẽ chồng lên tiếng đang về.
- **Hiện đại [N]:** Weger, Castle Bell, Minei và Robinson (2014) cho 115 sinh viên trò chuyện khoảng 5 phút với người đã được huấn luyện đáp theo ba cách: lắng nghe chủ động (nhắc lại ý người nói bằng lời của mình), cho lời khuyên, hoặc chỉ gật đầu ghi nhận. Người được lắng nghe chủ động cảm thấy được hiểu hơn. Về mức hài lòng với cuộc trò chuyện, cách lắng nghe chủ động và cách cho lời khuyên đều nhỉnh hơn cách chỉ gật đầu, nhưng mức chênh lệch nhỏ. *(Cần giữ đúng mức chênh lệch nhỏ này khi viết lời công pháp, không thổi phồng.)*
- **Cách luyện:** trong một cuộc trò chuyện hôm nay, trước khi đáp, nói lại ý người kia bằng lời của bạn rồi hỏi xem mình hiểu đúng chưa. Ngày nào làm được một lần thì ghi một ngày luyện.
- **Điều kiện xuất hiện:** lần đầu người chơi nghe trọn một tiếng vọng ở Vãn Thanh Cốc.
- **Nguồn:** Weger, H., Castle Bell, G., Minei, E. M., & Robinson, M. C. (2014). The relative effectiveness of active listening in initial interactions. *International Journal of Listening, 28*(1), 13–31. https://doi.org/10.1080/10904018.2013.813234

**Các điểm nối khác (chủ dự án quyết):**

- **Lối vào và Ngày Neo:** tin đồn về "tiếng đến muộn". Một nguồn tin có thể là sổ bản đồ của Tạ Vân, người vẽ lại lối nước cũ, vì sông ngầm đưa nước vào hố sụt. GAME_VISION ghi vai trò của bản đồ ấy "thuộc lộ trình", nên tôi chỉ đề xuất, không quyết.
- **Đạo:** Hợp Hưởng là một *trận theo thời gian*, nên có thể là hạt giống cho **Trận đạo** (đã có trong lộ trình đường tu). Đây là câu hỏi mở. Tôi không đề xuất gắn vào ba đạo hiện có.
- **Vị trí:** giữ Phương án C, một chương truyện. Nó hợp với ưu tiên *Nhân sinh và cốt truyện trước* của GAME_VISION §3, và hợp với việc ROADMAP để bản đồ mới cho giai đoạn sau.

---

## 7. Lát cắt cho WORLD CREATION LAB 01: "Chiều ở Vách Thợ"

Thời lượng 12–15 phút: một buổi chiều nén thời gian, đến hoàng hôn, rồi một đoạn kết ngắn trong sương sớm. Toàn bộ chi tiết kỹ thuật nằm ở [WORLD_CREATION_HANDOVER.md](WORLD_CREATION_HANDOVER.md), mục 5–7.

### 7.1 Điều người chơi phải trực tiếp làm (chỉ ba việc)

1. **Nghe**, bằng cách giữ phím.
2. **Nói khẽ vào một phiến đá mau và nghe chính tiếng mình trở về.** Người chơi học Luật Trễ bằng cơ thể, không bằng chữ. Mạc Tịch làm mẫu trước bằng phiến dạy học ba nhịp: "Nghe chưa?".
3. **Ghé Lão Bích ít nhất một lần** trước khi nghỉ đêm. Lúc nào cũng được; thế giới không chờ.

### 7.2 Điều người chơi có thể tự phát hiện

- Độ trễ của từng phiến, bằng cách tự đếm nhịp.
- **Hợp Hưởng.** Không có hướng dẫn. Có ba manh mối trong môi trường: Lạc Nhi chơi trò làm hai câu đùa về cùng lúc (và thua); Thạch Tam gõ nhịp ba nhanh một chậm, vài nhịp sau khối đá tách gọn; ba lõm tai mòn dưới chân Lão Bích.
- **Khiếu:** giữ quá lâu thì thành tiếng hét, phiến đá nứt, và Thạch Tam quay lại nhìn.
- Kế hoạch trốn đi của Lạc Nhi trong đá công cộng, và một câu nói thoáng qua về "phiến của mẹ".
- **Chuông Vọng:** một tiếng cộc của ba trăm năm trước bất chợt vang lên.
- Dưới Lão Bích, nếu hợp được ba tiếng: một chữ nữa nằm dưới tiếng ầm, sau "…đừng gọi…".
- **Sương sớm (đoạn kết):** một tiếng hát rất khẽ, **không trễ**. Nếu người chơi tiến lại gần, tiếng hát dừng. Không có lời giải thích.

### 7.3 Khoảnh khắc mạnh nhất, và khoảnh khắc thể hiện bản sắc tu tiên

- **Khoảnh khắc tu đạo (bản sắc tiên hiệp):** ở Lão Bích lúc vãn, ba lời khẽ người chơi đã tự xếp thứ tự cùng về một lúc. Phiến đá ngân lên, sương mở một vòng tròn, và dưới tiếng núi gầm có một giọng người thì thầm. Đây là lĩnh ngộ một quy luật rồi vận dụng nó, không có con số nào trên màn hình.
- **Khoảnh khắc cảm xúc:** tiếng hát không trễ trong sương. Sau mười phút trong một thế giới mà mọi âm thanh đều đến muộn, một âm thanh đến *ngay lúc này*. Tôi đánh giá đây là khoảnh khắc dễ đọng lại nhất [SL, chưa kiểm chứng].
- **Lựa chọn có hệ quả quan sát được:** vẫn là bí mật của Lạc Nhi, nhưng được dựng lại thành **một sự kiện tự chạy của thế giới**. Lúc 18:00, phiến công cộng trả về kế hoạch trốn đi của cô bé, và Thạch Tam đang làm việc ngay cạnh đó. Nếu không ai làm gì, anh nghe thấy. Trước giờ ấy, người chơi có thể kể với anh, hoặc dùng Khiếu làm nứt phiến để lời về thành tiếng "cộc" (cái giá: một vết nứt vĩnh viễn và một lần giấu sự thật). Ba cách cho ba cảnh sương sớm khác nhau: không có tiếng hát và người cha ngồi chờ ở bậc nghỉ; có tiếng hát và người cha đứng nghe ở mép sương; có tiếng hát và không có ai. Lựa chọn "đáp vào đá" của GR02 không đưa vào lát cắt, vì phiến trễ một ngày sẽ trả lời đáp sau khi lát cắt đã kết thúc. Lựa chọn ấy vẫn được giữ trong đặc tả gốc. Ngoài ra, một bài Khiếu đúng nhịp ở cụm đá thợ sẽ khiến Thạch Tam hỏi một câu mở ra mạch tiếp theo: *"Ai dạy ngươi nhịp ấy?"*

### 7.4 Mỹ thuật và âm thanh tối thiểu phải đạt

**Bắt buộc:**

- **Chữ ký âm** "cốc… (lặng) …cốc" ở màn mở đầu.
- **Âm đá có phân âm không hài hòa** (tỷ lệ 1 : 2,756 : 5,404). Tiếng về phải thấp hơn, tối hơn và đến từ đúng hướng phiến đá.
- **Hợp Hưởng phải nghe ra sự khác biệt:** ba tiếng rời nhau phải nghe khác hẳn ba tiếng chồng lên nhau.
- **Lớp ầm trầm của Lão Bích** phải che được lời thì thầm khi không có đèn tai.
- **Sương:** tiếng nói trong sương bị nghẹt, và tiếng hát cuối không có hồi âm.
- **Hướng mỹ thuật "Mực Đá"**, khung dọc, một cột sáng từ Thiên Khẩu. Vòng sóng là nét đồng tâm mảnh.
- **Phụ đề và vòng sóng cho mọi âm, chơi được khi tắt tiếng.** Ở chế độ không âm, Hợp Hưởng hiện thành các vòng sóng trùng tâm.

**Phân biệt với Quyển II *Bậc Thạch Vệ*:** đá ở đó lạnh, khô và nặng, nghe bằng lòng bàn tay. Đá ở thung lũng **ướt, bóng và ấm dần**, nghe bằng tai, có hướng. Sương ở đó là Hắc Vụ, che đường. Sương ở đây **nuốt tiếng**. Không dùng vòng đồng trong thung lũng.

**Engineer's discretion:** mọi thứ còn lại.

### 7.5 Điều kiện bảo lưu hoặc bác bỏ

Chủ dự án tự chơi thử 15 phút. Tôi không tự nghiệm thu.

**Tiếp tục phát triển chương (Phương án C)** nếu đủ cả bốn điều:

1. Chủ dự án tự phát hiện Hợp Hưởng mà không cần chỉ dẫn. Hoặc khi được gợi ý, phản ứng là "à" chứ không phải "lại một câu đố".
2. Sau khi tắt nguyên mẫu, còn tò mò ít nhất một điều: Lão Bích nói gì, Lạc Nhi có đi không, ai hát trong sương.
3. Nhận ra thung lũng chỉ qua chữ ký âm hoặc một khung cảnh.
4. Không thấy mình bị dạy đạo lý.

**Bảo lưu ở mức D** (giữ nhân vật, luật và phương pháp; dừng vùng) nếu xảy ra một trong các trường hợp:

- Hợp Hưởng có cảm giác như một trò chơi nhịp điệu hoặc một việc phải làm.
- Không khí u trầm vượt quá điều chủ dự án muốn cho Thiên Mệnh lúc này.
- Ba lần thử Hợp Hưởng trên điện thoại thật đều gây bực bội.

**Bác bỏ Vãn Thanh Cốc làm vùng, chuyển sang B3** nếu:

- Chế độ tắt tiếng không chơi được, tức lõi trải nghiệm buộc phải có âm thanh.
- Hoặc chủ dự án xác định mình cần một vùng *dùng lâu dài* hơn là một chương.

---

## 8. Đối chiếu lại với ba ứng viên còn lại

Chủ dự án yêu cầu không cố bảo vệ Vãn Thanh Cốc. Sau vòng này:

- **Về chiều sâu tu đạo:** Vãn Thanh Cốc vượt rõ. Chỉ nó có một quy luật sinh ra được *một kỹ thuật tu luyện có hai cách dùng*. Cửa sổ triều của B2 sinh ra việc canh giờ, không sinh ra đạo. Luật "thời gian chỉ trôi khi không làm gì" của B4 gần với một nghi thức hơn là một kỹ thuật.
- **Về giá trị dùng lâu dài:** **B3 vượt Vãn Thanh Cốc.** Tôi không giấu điều này.
- **Kết luận:** giữ Vãn Thanh Cốc làm **chương khám phá**. Ghi B3 Phù Thị Vô Định là **ứng viên hàng đầu cho World Creation Lab 02** nếu chủ dự án cần một vùng để quay lại thường xuyên. Không ghép hai vùng.

---

## 9. Thay đổi so với GR02 (đối chứng)

| Hạng mục | GR02 gốc | CR01 đề xuất |
| --- | --- | --- |
| Tu luyện | Ngồi lâu thì tai mở rộng | Hợp Hưởng: Khiếu hoặc Thính. Hưởng khí tăng theo những lần hợp thành công. |
| Khiếu Nguyệt Tông | Tu tiếng hét | Tu *xếp thời gian*. Vạn Hưởng Chung là cỗ máy hợp 49 đêm. |
| Luật Khẽ | To thì giữ ngắn | To thì giữ được ít. Độ trễ không đổi. |
| Giờ vãn | Đá nhả tiếng buổi chiều | Phong tục nói vào đá buổi chiều |
| Toái Chung Dạ | Không để lại tiếng | Chuông Vọng: lịch sử nghe được liên tục |
| Lời Thứ Ba Trăm | Ngày 21–28 tính từ lần đầu vào | Ngày N+25 tính từ Ngày Neo (ngày nghe tin). Lời bị chôn dưới tiếng sập. |
| Lời Rải | 9 mảnh rải trong 3 tháng | 9 mảnh về cùng một hoàng hôn, ở 9 nơi |
| Sổ Tiếng | Bản ghi | Sách của một người: mực đen, mực son, có sai sót |
| Vãn Ca | Đoạn ghép âm thanh thật | Lạc Nhi nhại lại |
| Nhân vật | Hai họ | Một gia đình. Lạc Nhi 17 tuổi, hát trong sương. |
| Cầu nối đời thực | Gửi Lời, Ngồi Nghe, Hòn Sỏi Vãn | Công pháp Thính Tận và Hốc Lặng (Bế quan sẵn có). Gửi Lời và Hòn Sỏi Vãn được rút vì Hồi Âm và Ngắm đèn đã có. |
| Tên | Thanh khí, Thính Thôn, Thanh Phổ | Hưởng khí, Đê Ngữ Thôn, Vãn Phổ |
| Lát cắt Lab 01 | 6 cảnh, toàn thung lũng | 4 cảnh, tập trung vào Vách Thợ và Lão Bích |
| Quy mô nội dung | 60 echo cho 30 ngày | Khoảng 35 echo cho cả chương |

---

## 10. Giới hạn của vòng phản biện này

- **Nguyên mẫu chưa được dựng hay chạy.** Mọi nhận định về cảm giác là giả thuyết thiết kế.
- Phạm vi đã đọc trong repository được nêu ở mục 1. Tôi chưa xác minh cách Hồi Âm hiển thị trên thiết bị thật, và chưa đọc nhánh Tiểu Duyên.
- Nguồn Weger và cộng sự (2014) được kiểm qua bản tóm tắt của Đại học Central Florida và trang REACH (Đại học Minnesota), chưa qua toàn văn bài báo.
- Hợp Hưởng là cơ chế dựa vào việc canh thời điểm. Rủi ro về trợ năng vận động và về cảm ứng trên điện thoại là thật, xem handover mục 9.
