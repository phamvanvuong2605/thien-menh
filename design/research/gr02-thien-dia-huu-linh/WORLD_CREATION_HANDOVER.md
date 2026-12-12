# WORLD_CREATION_HANDOVER.md — Vãn Thanh Cốc

## GR02 · World Creation Lab 01 · cập nhật sau Creative Review 01

> **Trạng thái:** ĐỀ XUẤT NGHIÊN CỨU, chưa nghiệm thu. Chủ dự án nghiệm thu trước khi bất kỳ phần nào được dựng.
> **Nhánh:** `research/gr02-thien-dia-huu-linh`. Không sửa `main`, không merge, không phát hành.
> **Hai lớp thiết kế:**
> - [WORLD_CREATION_HANDOVER_GR02_GOC.md](WORLD_CREATION_HANDOVER_GR02_GOC.md): đặc tả gốc của GR02, lưu nguyên văn, không sửa.
> - Tệp này: bản đối chứng của Creative Review 01 (CR01). Lý do của từng thay đổi nằm trong [CREATIVE_REVIEW_01.md](CREATIVE_REVIEW_01.md).
> - **Codex dựng theo tệp này**, trừ khi chủ dự án chọn đặc tả gốc (quyết định mở Q10).
>
> **Ký hiệu:** **MUST** là điều bắt buộc giữ để bảo toàn bản sắc. **DISCRETION** là phần kỹ sư được chủ động sáng tạo. **RISK** là vấn đề khả thi cần Codex và chủ dự án đánh giá.

---

## 0. Phạm vi kỹ thuật cho Codex

- **MUST:** nguyên mẫu là **một trang độc lập**, đặt tại `design/research/gr02-thien-dia-huu-linh/lab01/index.html`. Mọi CSS, JS, SVG và âm thanh tổng hợp nằm trong một tệp.
- **MUST:** không import gì từ `game/` hay `ui/`. Không sửa `game/`, `ui/`, `assets/`, `dist/`, `tools/` hay `tests/` của game.
- **MUST:** trạng thái chỉ nằm trong bộ nhớ, theo đúng cách bãi thử `combat-sandbox.html` đang dùng (AGENTS.md). **Không đọc và không ghi** `localStorage` hay `sessionStorage` của game. Nếu cần nhớ cài đặt trợ năng, chỉ dùng một khóa riêng có tiền tố `gr02-lab01:`, và bọc trong `try/catch`.
- **MUST:** không gọi mạng, không dùng tài sản ngoài, không phát sinh chi phí.
- **DISCRETION:** cách tổ chức mã, công cụ dựng (nếu có), cách viết kiểm thử.

---

## 1. Tầm nhìn sáng tạo

> *Ở đây, không lời nào mất đi; nó chỉ đến muộn.*

Vãn Thanh Cốc là một hố sụt đá vôi. Đá minh thạch ở đây giữ mọi âm thanh rồi trả lại sau một độ trễ cố định, riêng cho từng phiến: có phiến vài nhịp thở, có phiến ba trăm năm. Người chơi khám phá bằng tai, lĩnh ngộ cách **xếp thời gian** để nhiều tiếng cùng trở về một khoảnh khắc (Hợp Hưởng), và bước vào giữa một gia đình đang rạn vào đúng mùa lời cuối của một tông môn đã sụp sắp trở về.

Lát cắt Lab 01 cần cho chủ dự án cảm được ba điều: **(1)** luật của thung lũng học được bằng cơ thể, không bằng chữ; **(2)** tu đạo ở đây là lĩnh ngộ rồi vận dụng một quy luật của thiên địa; **(3)** thế giới vẫn chạy khi người chơi không làm gì.

---

## 2. Giá trị cốt lõi không được đánh mất

### MUST

1. **Luật Trễ là bất khả xâm phạm.** Độ trễ D của một phiến không bao giờ đổi, dù vì âm lượng, sương, kịch bản, sự có mặt của người chơi hay để tiện cho bất cứ điều gì.
2. **Thế giới chạy theo đồng hồ của nó.** Sự kiện có giờ (tiếng vọng, Chuông Vọng, hoàng hôn) xảy ra dù người chơi ở đâu. Không sự kiện nào bị kích hoạt vì người chơi bước vào.
3. **Học bằng làm.** Không có bảng hướng dẫn, không có mục "Luật Trễ là gì". Lần đầu người chơi hiểu luật phải là lúc nghe chính tiếng mình trở về.
4. **Không con số trước khi người chơi tự đo.** Độ trễ chỉ hiện trong Vãn Phổ sau khi người chơi đã tự đếm.
5. **Hợp Hưởng không được giải thích.** Không NPC nào nói "gửi phiến dài trước". Chỉ có manh mối trong môi trường (mục 6.5).
6. **Kết quả tu đạo là hiện tượng, không phải điểm.** Không thanh kinh nghiệm, không "+1", không lời khen. Game không bao giờ nói người chơi "đã hiểu" hay "đã ngộ" (GAME_VISION §4).
7. **Không ai nghe trọn Lời Thứ Ba Trăm.** Đèn tai chỉ cho thêm vài chữ.
8. **Tiếng Thứ Tư và tiếng hát trong sương không bao giờ được giải thích** trong lát cắt.
9. **Không NPC nào nói ra chủ đề.** Không ai nói về "quá khứ và hiện tại", "lắng nghe", "buông bỏ" như một bài học.
10. **Không có lựa chọn "đúng".** Ba hệ quả của lựa chọn về Lạc Nhi đều có cái được và cái mất. Không cái nào có thưởng.
11. **Trợ năng:** mọi âm có phụ đề và vòng sóng định hướng. Toàn bộ lát cắt, **kể cả Hợp Hưởng**, chơi được khi tắt tiếng.
12. **Không nhạc nền liên tục.** Không gian âm thanh được dựng từ tiếng đá, gió, nước và người.
13. **Chữ ký âm** "cốc… (lặng) …cốc" mở đầu trải nghiệm.
14. **Đá ở đây ướt, bóng và ấm dần, nghe bằng tai.** Không mượn hình ảnh đá lạnh, vòng đồng và "nghe bằng lòng bàn tay" của Quyển II *Bậc Thạch Vệ*.
15. **Lời người chơi gõ** (nếu có ô nhập) không bao giờ bị NPC trích lại hay diễn giải (GAME_VISION §5).
16. **Không thông báo, không chuỗi ngày, không câu trách sự vắng mặt.**

### DISCRETION

Bố cục chính xác, tỉ lệ khung hình, chuyển cảnh, easing, hình dạng vòng sóng, nét SVG, cách tổng hợp âm (miễn đạt các yêu cầu ở mục 9), cách điều khiển chi tiết, chế độ trợ năng bổ sung, thứ tự xuất hiện của các câu thoại không đánh dấu ★.

---

## 3. Quy luật thế giới (MUST)

| # | Luật | Nội dung | Hệ quả trong lát cắt |
| --- | --- | --- | --- |
| L1 | **Trễ** | Mỗi phiến có độ trễ D cố định. Phiến bị tách thì mỗi mảnh giữ D cũ và giữ phần tiếng nằm trong nó. | Tiếng về đúng `t_gửi + D` của phiến. |
| L2 | **Khẽ** | Âm lượng **không** đổi D. Âm lượng quyết định *độ trọn*: tiếng khẽ về nguyên vẹn, tiếng vừa về mờ, tiếng to về thành một tiếng "cộc" đục. Vượt ngưỡng thì phiến nứt vĩnh viễn. | Khiếu làm nứt phiến. Tiếng hét về đúng giờ nhưng chỉ còn là "cộc". |
| L3 | **Một Lần** | Tiếng về một lần, ở đúng phiến đó. | Bỏ lỡ là có thật. Không có nút phát lại. |
| L4 | **Ấm** | Phiến ấm lên trong khoảng một phần nghìn cuối của D. | Lão Bích ấm khi chạm vào. Đá mau không ấm. |
| L5 | **Sương** | Sương không làm tiếng về muộn. Sương nuốt tiếng: tiếng nói trong sương không tới được đá; tiếng về trong sương vẫn về đúng giờ nhưng gần như không nghe được. | Đoạn kết sương sớm: tiếng hát *không có hồi âm*. |
| L6 | **Chuông Vọng** | Tiếng sập núi đêm Toái Chung Dạ đã lọt vào mọi phiến đá, và vẫn đang về dần theo D của từng phiến, thành những tiếng "cộc" trầm. | Một tiếng cộc vang lên lúc 16:40 giờ thế giới. Cư dân không quay đầu lại, vì họ đã quen. |
| L7 | **Hợp Hưởng** | Khi các tiếng về từ những phiến gần nhau có thời điểm lệch nhau không quá một ngưỡng, chúng cộng hưởng. Hướng ra ngoài thì thành **lực**; hướng vào trong (gửi khẽ, quanh một phiến cổ) thì mở **đèn tai**. | Cơ chế tu đạo chính, mục 6.4. |
| L8 | **Đèn tai** | Trong vài nhịp, người ngồi ở tâm nghe rõ lớp tiếng *đang nằm* trong phiến cổ. Đèn tai không làm tiếng về sớm. | Ở Lão Bích: nghe thêm vài chữ dưới tiếng sập. |
| L9 | **Ngày Neo** *(chỉ ngoài lát cắt)* | Đồng hồ thung lũng neo vào ngày người chơi nghe tin. Lời Thứ Ba Trăm về vào hoàng hôn ngày N+25. Neo một lần, không bao giờ dịch. | Trong lát cắt, chỉ hiện qua thẻ kết: "theo sổ của bà Tịch, còn chừng hai mươi lăm hoàng hôn". |

**Thời gian trong nguyên mẫu (quy ước mô phỏng, ghi rõ trên thẻ kết):**

- **Thời gian vật lý của đá mau** chạy theo giây thật. 1 nhịp = 1 giây (DISCRETION: chỉnh trong khoảng 0,8–1,2 giây). Lịch phát tiếng **phải** dùng `AudioContext.currentTime`, không dùng `setTimeout`.
- **Đồng hồ thế giới** chạy nén: từ 14:00 đến 18:00 trong khoảng 9 phút thật (1 phút thế giới ≈ 2,25 giây). Người chơi có thể **Ngồi đợi** ở một chỗ để thời gian trôi nhanh gấp 6 lần. Đó là việc người chơi tự chọn chờ, không phải thế giới chiều theo người chơi.

---

## 4. Nhân vật và câu chuyện

### 4.1 Gia đình

```
Mạc Tịch (71) ── Thạch Ngạn (đã mất)
      │
  Mạc Hòa (đã mất) ── Thạch Tam (44)
                │
           Lạc Nhi (17)
```

Khâu Vô Ngôn là người ngoài, chấp sự của Quy Nguyên Các.

**MUST:** quan hệ gia đình này, cùng khát vọng, khuyết điểm và luật giọng nói ở bảng dưới. **DISCRETION:** dáng đi, tư thế đứng, chuyển động nhàn rỗi, trong giới hạn của phần mỹ thuật.

| Nhân vật | Đang làm trong lát cắt (không vì người chơi) | Muốn | Luật giọng nói |
| --- | --- | --- | --- |
| **Mạc Tịch** | Đến Vách Thợ mang tương măng đổi gạo, nhìn giàn đá, ghi sổ. | Nghe Lời Thứ Ba Trăm một lần, trong khi tai phải đang yếu dần (bà giấu). | Câu ngắn. Hay hỏi lại "Nghe chưa?". Không bao giờ khen. Xúc động thì viết thay vì nói. |
| **Thạch Tam** | Gõ đục theo nhịp ba nhanh một chậm, dựng giàn để tách Bích Tử. | Gạo cho mùa mưa. Không để mất thêm ai. | Ví von bằng nghề đá. Nói khẽ thì gắt. Không bao giờ xin lỗi. |
| **Lạc Nhi** | Chơi "ném tiếng" ở bãi đá mau. Cố làm hai câu đùa về cùng lúc mà chưa lần nào được. | Học hát ở bên ngoài, dù sợ độ cao. Nói mình không quan tâm phiến tên của mẹ. | Nói nhanh, hay nhại giọng, cười giữa câu. **Không bao giờ nói "con muốn"**, chỉ nói "người ta muốn…". Gọi người chơi là "khách". |
| **Khâu Vô Ngôn** | Ngồi trước Lão Bích với Thu Thanh Bình. Viết thư. | Thiên Lại Quyết, cơ hội cuối để phá Trúc Cơ. Bị ù tai. | Văn hoa, nhiều chữ Hán, **rất ít khi hỏi**. Gọi người chơi là "đạo hữu". Khi tiếng ù nặng lên, dừng giữa câu. |
| **Hồi Điểu** | Bay theo những phiến đang ấm. | — | Hót ngắn, ba nốt đi xuống. |

### 4.2 Câu thoại

Các câu đánh dấu ★ là **MUST**: được rút gọn nhưng không được đổi nghĩa hay đổi giọng. Các câu còn lại Codex được điều chỉnh trong giới hạn luật giọng nói.

**Mạc Tịch**

- ★ *(nói vào phiến dạy học, ba nhịp sau đá trả lại)* "Nghe chưa?"
- ★ *(với người chơi)* "Đá này ba nhịp. Nói đi."
- ★ *(sau khi tiếng của người chơi trở về)* "Nghe chưa?"
- *(nếu người chơi hét)* "Ở đây không ai hét. Đá nó nhớ." Bà ghi một dòng bằng mực son.
- *(với Thạch Tam, nhìn giàn đá)* "Cao thêm một tầng rồi."

**Thạch Tam**

- *(đáp Mạc Tịch)* "Mưa không đợi bà ghi sổ xong đâu."
- *(nếu được hỏi về nhịp gõ)* "Nhịp của cha tôi. Gõ thế thì đá nó nghe lời."
- ★ *(nếu người chơi dùng Khiếu tách một khối đá theo vân)* "…Ai dạy ngươi nhịp ấy?"
- *(nếu người chơi hét làm nứt một phiến, không tách được gì)* "Đá nào chẳng nứt. Nứt chỗ đó thì vô dụng."
- ★ *(nếu người chơi kể về phiến của Lạc Nhi; sau một khoảng lặng)* "…Nó nói vào phiến nào?" Rồi: "Để tôi tự nghe. Tôi muốn nghe chính nó nói."

**Lạc Nhi**

- ★ "Người ta đang thử cho hai câu đùa về cùng lúc. Chưa lần nào được. Haha— chậc."
- *(nhại giọng bà)* "'Nghe chưa?'"
- *(nếu được hỏi về phiến của mẹ)* "Phiến của mẹ á? Còn lâu. Người ta không đợi đâu."
- ★ *(nếu người chơi cho biết phiến kế hoạch là đá công cộng)* "Phiến đó… công à?" Rồi, rất nhỏ: "Có cách nào… làm nó im không, khách?"

**Khâu Vô Ngôn**

- "Đạo hữu cũng đến chờ?"
- *(về chiếc bình)* "Tiếng trong bình nghe như người nói trong chum. Nhưng nghe được."
- ★ *(nếu người chơi mở đèn tai trong tầm mắt anh)* "…Sương vừa mở một vòng. Đạo hữu vừa làm gì vậy?" Đây là câu hỏi hiếm hoi của anh, và là một sợi dây để tiếp nối.

**Những gì nằm trong đá**

- ★ Lão Bích, khi áp tai: *[tiếng ầm rất trầm, bị nghẹt]* … "…đừng gọi…"
- ★ Lão Bích, khi mở đèn tai: *[tiếng ầm lùi xuống]* "…đừng gọi tên ta nữa… hãy gọi…" *[tiếng ầm dâng lên và nuốt mất phần còn lại]*
- ★ Phiến công cộng ở Vách Thợ (của Lạc Nhi, nói từ hôm qua, về lúc 18:00): "…mai người ta đi. Đừng nói với cha. Lần này thật đấy…"
- E01 Thiên Khẩu: *[tiếng cười trẻ con, không có ai]*
- Tiếng Thứ Tư (tùy chọn, ở Lão Bích lúc vãn): *[một âm không lời]*. Phụ đề: "không người nói".

### 4.3 Bối cảnh câu chuyện (không kể trực tiếp trong lát cắt)

Lịch sử chỉ được biết qua cảnh vật và những mẩu tiếng: Khiếu Nguyệt Tông tu Hợp Hưởng; Vạn Hưởng Chung là cỗ máy hợp tiếng của 49 đêm; Toái Chung Dạ; Lão Bích giữ cùng lúc tiếng sập và lời thì thầm. Chi tiết đầy đủ ở CREATIVE_REVIEW_01, mục 2–3 và 5.

---

## 5. Thiết kế không gian của lát cắt

| Cảnh | Khung | Có gì | Thời gian dự kiến |
| --- | --- | --- | --- |
| **S0 Ngưỡng** | Màn đen | Chữ ký âm. Chữ mờ "Chạm để bước xuống" (cũng là cổng mở âm thanh). | 10 giây |
| **S1 Thiên Khẩu** | Dọc, cuộn xuống | Bậc thang làm từ mảnh chuông vỡ. Tiếng cười E01 vang lên theo đồng hồ thế giới. Cột sáng. | 40–60 giây |
| **S2 Vách Thợ** | Ngang rộng, có chiều sâu | **Không gian chính.** Bãi đá mau, giàn đá của Thạch Tam, khối Bích Tử ở phía trên, phiến công cộng của Lạc Nhi, Mạc Tịch đến lúc khoảng 14:30. Lối đi tới Lão Bích. Một chỗ **Ngồi đợi**. | 6–9 phút |
| **S3 Lão Bích** | Dọc, tối, mép hang | Bức vách đen bóng, ba phiến đá mau có lõm tai mòn ở chân vách, Khâu Vô Ngôn ngồi với chiếc bình. | 2–4 phút |
| **S4 Sương sớm** | Gần như trắng | Đoạn kết sau khi người chơi chọn Nghỉ đêm. Cảnh ghép từ các cờ hệ quả (mục 7.3). Thẻ kết. | 60–90 giây |

- **MUST:** điều hướng bằng những điểm vẽ trong cảnh (bậc đá, lối mòn). Không có thanh menu, không có hàng nút trình bày ý tưởng.
- **MUST:** S2 và S3 đi qua lại tự do. Lối Nghỉ đêm chỉ mở sau 18:10 giờ thế giới, và khi người chơi đã ghé S3 ít nhất một lần.
- **MUST:** mỗi cảnh có ít nhất một chỗ người chơi nhìn thấy sự sống tự diễn ra: Thạch Tam gõ, Lạc Nhi ném tiếng, Hồi Điểu bay, Khâu viết thư.
- **DISCRETION:** kích thước, góc máy, hiệu ứng chiều sâu.

---

## 6. Cơ chế tương tác

### 6.1 Điều khiển

| Hành động | Bàn phím | Cảm ứng | Ghi chú |
| --- | --- | --- | --- |
| **Nghe** | Giữ Space | Giữ nút tròn "Nghe" | Hình mờ đi khoảng 60%. Nguồn âm hiện thành vòng sóng có hướng. |
| **Nói** vào phiến đang chọn | Giữ E | Giữ lên phiến | **Thả trước 1,2 giây là nói khẽ, giữ từ 1,2 giây trở lên là Khiếu.** Từ 0,6 giây, vòng sóng đỏ dần. Không có cảnh báo bằng chữ. |
| **Áp tai** | Giữ F lên phiến | Giữ 1,5 giây (khi không ở chế độ Nói) | Nghe được mẩu tiếng đang nằm trong đá. Phiến càng ấm thì nghe càng rõ. |
| **Ngồi đợi** | Tương tác tại chỗ ngồi | Chạm | Đồng hồ thế giới chạy nhanh gấp 6 lần. Đứng dậy bất cứ lúc nào. |
| **Vãn Phổ** | Tab | Biểu tượng cuộn giấy | Chỉ ghi những gì người chơi đã tự nghe hoặc tự đo. |

**DISCRETION:** đổi phím, thêm hỗ trợ tay cầm, và khi người chơi chọn "Nói" trên cảm ứng thì cách phân biệt chạm giữ với áp tai.

### 6.2 Phiến dạy học (bắt buộc đi qua)

Mạc Tịch nói vào phiến TS (3 nhịp). Đúng ba nhịp sau, phiến trả về "Nghe chưa?" từ đúng hướng phiến. Bà nói: "Đá này ba nhịp. Nói đi." Lối sang bãi đá mau chỉ mở sau khi tiếng khẽ của người chơi đã trở về một lần. **MUST:** không có chữ hướng dẫn nào ngoài lời của bà và nhãn điều khiển.

### 6.3 Đo độ trễ

Gõ khẽ vào một phiến rồi chờ. Khi tiếng về, Vãn Phổ ghi *"〈tên phiến〉: 〈n〉 nhịp"*, với n làm tròn theo thời gian thật đã trôi. **MUST:** trước khi người chơi đo, độ trễ không hiện ở đâu cả.

### 6.4 Hợp Hưởng

**Đầu vào:** một chuỗi các lần gửi `{stone, t_send, loud}`.
**Mỗi lần gửi tạo một lần về:** `t_return = t_send + D[stone]`.
**Một cụm** là tập các phiến được khai báo cùng nhóm (`cluster`).

Trong mỗi cụm, khi có từ hai lần về trở lên mà `max(t_return) − min(t_return) ≤ τ`:

- `τ = 0,6` nhịp ở chế độ thường, `τ = 1,5` nhịp ở chế độ **Dấu nhịp** (trợ năng).
- **k** là số lần về hợp nhau, giới hạn bởi `huongKhi` (bắt đầu bằng 2, tăng lên 3 sau lần hợp đôi đầu tiên).
- **Toàn khẽ, k = 2:** một tiếng ngân (thêm một phân âm chung, ngân khoảng 2 giây).
- **Toàn khẽ, k ≥ 3, cụm thường:** sương quanh tâm mở thành vòng tròn trong khoảng 3 nhịp.
- **Toàn khẽ, k ≥ 3, cụm Lão Bích:** **mở đèn tai** khoảng 4 nhịp. Đúng lúc ấy, nếu người chơi đang Nghe hoặc đứng ở tâm, phát đoạn ★ "đèn tai" của Lão Bích.
- **Khiếu vào bất kỳ phiến nào:** phiến đó nứt (`cracks[]`). Tiếng về đúng giờ nhưng chỉ là "cộc". Thạch Tam, nếu đang ở S2, nói câu "Nứt chỗ đó thì vô dụng."
- **Ngoại lệ, toàn Khiếu, k ≥ 3, cụm K ở Vách Thợ:** lực dồn về một điểm nên vết nứt chạy **đúng theo vân** và một khối đá tách gọn (sự kiện `split`, không tính vào `cracks`). Thạch Tam nói câu ★ "Ai dạy ngươi nhịp ấy?" nếu anh đang ở S2. Nhịp gõ đục của anh (mức "tiếng vừa") cũng tạo ra `split` theo cùng luật này.
- **Gửi sai thứ tự hoặc lệch nhịp:** các tiếng về rời nhau. Không có hiệu ứng nào khác, **không có thông báo lỗi**.
- `huongKhi` tăng lên **4** sau lần hợp ba đầu tiên. Đó là toàn bộ "tu vi" của lát cắt, chỉ biểu hiện qua việc hợp được nhiều tiếng hơn. **MUST:** không hiện con số `huongKhi` cho người chơi.

**Manh mối trong môi trường (MUST có cả ba, không được nói thẳng):**

1. Lạc Nhi chơi trò cho hai câu đùa về cùng lúc, và lần nào cũng trượt vì gửi phiến ngắn trước.
2. Khoảng mỗi 90 giây thế giới, Thạch Tam gõ cụm K theo nhịp ba nhanh một chậm. Vài nhịp sau, một mảnh đá tách gọn.
3. Ba lõm tai mòn ở chân Lão Bích, cạnh ba phiến LB1, LB2, LB3.

### 6.5 Lựa chọn về Lạc Nhi

Theo đồng hồ thế giới, lúc **18:00** phiến công cộng PUB trả về kế hoạch trốn đi của Lạc Nhi. **Thạch Tam đứng làm việc ở S2 tới 18:10.** Nếu không ai can thiệp, anh nghe thấy.

Trước 18:00, người chơi có thể (không bắt buộc), kết hợp nhiều việc:

- **Không làm gì**, hoặc chỉ biết mà im lặng. Kết quả là `fatherHeard = 'stone'`.
- **Kể với Thạch Tam.** Kết quả là `fatherHeard = 'player'`. Anh ở lại đến 18:00 để tự nghe.
- **Khiếu vào PUB trước 18:00.** Phiến nứt, kế hoạch về thành "cộc". Nếu chưa kể, kết quả là `fatherHeard = null`. Mạc Tịch ghi vết nứt bằng mực son.
- **Kể với Lạc Nhi** rằng phiến đó là đá công cộng (nếu đã áp tai và nghe được mẩu tiếng). Cô bé nói câu ★ "Có cách nào… làm nó im không, khách?". Đây chỉ là thông tin, không có hệ quả riêng.

**Thay đổi so với GR02:** lựa chọn "đáp vào đá" được thay bằng Khiếu, vì lời đáp gửi vào phiến một ngày sẽ về sau khi lát cắt đã kết thúc. Lựa chọn gốc vẫn còn trong đặc tả GR02.

---

## 7. Dữ liệu và trạng thái

### 7.1 Trạng thái

```js
state = {
  scene: 'S0',                       // S0 | S1 | S2 | S3 | S4
  worldMin: 840,                     // 14:00 = 840 phút; 18:00 = 1080
  waiting: false,                    // đang Ngồi đợi (đồng hồ ×6)
  muted: false, assist: false, reducedMotion: false,
  heard: new Set(),                  // id tiếng đã nghe trực tiếp
  measured: {},                      // stoneId -> số nhịp người chơi đã đo
  sends: [],                         // {stone, tSend, loud, tReturn}
  huongKhi: 2,                       // 2 -> 3 -> 4; không bao giờ hiển thị
  convergences: [],                  // {cluster, k, kind:'ngan'|'suong'|'dentai'|'split', at}
  cracks: [],                        // stoneId
  told: { father: false, lacNhi: false },
  fatherHeard: undefined,            // 'stone' | 'player' | null (chốt lúc 18:00)
  log: []                            // sự kiện thật, dùng cho Vãn Phổ và kiểm thử
}
```

### 7.2 Các phiến đá

| id | Tên hiển thị | Nơi | D | Cụm | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| TS | Phiến dạy học | S2 | 3 nhịp | — | Mạc Tịch dùng. |
| VT1 | Gốc sung | S2 | 8 nhịp | V | Bãi đá mau. |
| VT2 | Đá mắt | S2 | 5 nhịp | V | |
| VT3 | Đá lưng | S2 | 3 nhịp | V | |
| VT4 | Sỏi trả lời | S2 | 2 nhịp | — | Đồ chơi Thạch Tam đẽo. Lạc Nhi dùng. |
| K1–K4 | Cụm vân | S2 | 4 / 3,5 / 3 / 1,5 nhịp | K | Nhịp gõ ba nhanh một chậm (t = 0; 0,5; 1; 2,5) hội tụ ở nhịp 4. |
| PUB | Phiến chợ con | S2 | 1 ngày | — | Giữ kế hoạch của Lạc Nhi. Về lúc 18:00. |
| LB1 | Lõm tai thứ nhất | S3 | 7 nhịp | LB | |
| LB2 | Lõm tai thứ hai | S3 | 4 nhịp | LB | |
| LB3 | Lõm tai thứ ba | S3 | 2 nhịp | LB | |
| LAO | Lão Bích | S3 | ~300 năm | — | Ấm. Áp tai và đèn tai. |

Lời giải cụm LB (không được hiện ra ở bất cứ đâu): gửi LB1 ở t = 0, LB2 ở t = 3, LB3 ở t = 5, ba tiếng cùng về ở t = 7. Cụm V có nhiều cách giải hợp lệ.

### 7.3 Dòng thời gian thế giới và đoạn kết

| Giờ thế giới | Sự kiện (xảy ra dù người chơi ở đâu) |
| --- | --- |
| 14:00 | Bắt đầu. Thạch Tam gõ ở S2. Lạc Nhi ném tiếng. Khâu ngồi ở S3. |
| 14:05 | E01, tiếng cười ở Thiên Khẩu (S1). |
| 14:30 | Mạc Tịch tới S2 mang tương. Nói câu về giàn đá. Dạy phiến TS nếu người chơi ở đó; nếu không, bà đợi ở TS. |
| 16:40 | **Chuông Vọng**: một tiếng cộc trầm, nghe khắp nơi, rõ nhất ở S3. Không cư dân nào phản ứng. |
| 17:30 | Lạc Nhi rời S2 lên mái nhà chẻ vỏ cây. |
| 18:00 | **PUB trả tiếng.** Chốt `fatherHeard`. Hồi Điểu bay tới S2. |
| 18:10 | Thạch Tam rời S2. Lối Nghỉ đêm mở. |
| 18:20 | Tiếng Thứ Tư (tùy chọn) ở S3. |

**Đoạn kết S4 ghép từ các cờ:**

| Điều kiện | Người chơi thấy và nghe |
| --- | --- |
| `fatherHeard === 'stone'` | Không có tiếng hát. Ở bậc nghỉ thứ ba của Thiên Khẩu, một bóng người to ngồi quay lưng, chờ. |
| `fatherHeard === 'player'` | Có tiếng hát rất khẽ, **không hồi âm**. Ở mép sương, Thạch Tam đứng nghe, không bước lại. Hơi thở của anh khẽ ngân theo một nốt rồi thôi. |
| `fatherHeard === null` | Có tiếng hát. Không có ai khác. Khi sương mỏng đi, nhìn thấy vết nứt trên PUB. |
| `cracks` có bất kỳ phiến nào | Vết nứt vẫn còn trong cảnh. Không ai nhắc tới. |
| Đã mở đèn tai | Thẻ kết có thêm một dòng: "Ở Lão Bích, đá vẫn ấm." |

**MUST:** người chơi tiến lại gần tiếng hát thì tiếng hát dừng. Không có lời giải thích. Thẻ kết: *"Theo sổ của bà Tịch, còn chừng hai mươi lăm hoàng hôn."* (Chữ "chừng" là MUST, vì sự bất định thuộc về tri thức của bà.) Dòng nhỏ bên dưới: *"Nguyên mẫu: thời gian được nén. Không có bản lưu."* Nút "Bước xuống lần nữa".

---

## 8. Ngoài lát cắt (định hướng cho giai đoạn sau, chưa dựng)

Phần này để Codex biết những gì **không** cần làm ở Lab 01, và nối vào đâu nếu chủ dự án duyệt.

| Hạng mục | Hướng nối vào repo (chờ duyệt) |
| --- | --- |
| Gửi Lời, Hòn Sỏi Vãn | **Không làm.** Hồi Âm (`game/tu-hanh.js`) và Ngắm đèn đã đảm nhiệm. Không sửa Hồi Âm. |
| Hốc Lặng | Một địa điểm mở màn Bế quan sẵn có, cùng cách Hõm Tĩnh Vân đang làm. Không cộng chỉ số riêng. |
| Công pháp *Thính Tận* | Một mục trong `game/cong-phap-content.js` theo khuôn có sẵn. Nội dung nháp và nguồn ở CREATIVE_REVIEW_01, mục 6. |
| Đồng hồ thung lũng | Mô-đun độc lập với DOM. Lưu `vanThanh: { neo, flags, cracks, convergences }` theo quy tắc lưu: kiểm tra dữ liệu và có đường cho bản lưu cũ. |
| Thiên Địa Ký | Ghi sự kiện bằng ID ổn định: đã gặp, đã nghe, đã hợp, đã làm nứt, đã kể. |
| Quy mô nội dung chương | Khoảng 35 tiếng vọng viết tay cho cả chương. Không có nội dung sinh vô hạn. |

---

## 9. Đặc tả mỹ thuật và âm thanh

### 9.1 Mỹ thuật (hướng 1 "Mực Đá")

- **MUST:**
  - Bảng màu: `#1E2124` đá ướt, `#3B4A4F` đá, `#8FA39B` rêu, `#D9D4C7` sương, `#C8A24A` ánh vãn, `#6E2F2A` son cũ (vết nứt, mực son, dấu tông môn).
  - Bố cục dọc theo tam viễn: ngước lên Thiên Khẩu, nhìn sâu vào sương, nhìn ngang bãi đá.
  - Một cột sáng từ Thiên Khẩu, nghiêng dần theo giờ thế giới. Lúc vãn, vách đá nhuộm hổ phách.
  - Đá có độ bóng ướt. Lão Bích đen bóng, ấm lên thành một vệt màu ánh vãn rất nhạt dưới con trỏ.
  - Vòng sóng là nét đồng tâm mảnh. Khi Hợp Hưởng, các vòng **trùng tâm**: đây là ngôn ngữ thị giác chính, và là toàn bộ cách chơi ở chế độ tắt tiếng.
  - Vết nứt màu son. Một khi đã nứt, vết nứt ở lại suốt nguyên mẫu.
  - Giao diện hòa vào thế giới: Vãn Phổ là một cuộn giấy dó, phụ đề viết tay mảnh, không có thanh chỉ số.
- **DISCRETION:** mức chi tiết, cách vẽ nhân vật (dáng đơn giản là đủ), hoạt ảnh nhàn rỗi, hiệu ứng sương.
- Hướng 2 "Đá Hát" của GR02 được bảo lưu để đối chiếu sau, không dựng trong Lab 01.

### 9.2 Âm thanh (WebAudio, tổng hợp hoàn toàn)

| Âm | Yêu cầu (MUST) | Gợi ý thực hiện (DISCRETION) |
| --- | --- | --- |
| **Chữ ký** | "cốc… lặng khoảng 1,5 giây… cốc". Tiếng sau thấp hơn khoảng một quãng ba và tối hơn. | Tiếng đá rồi qua DelayNode và lowpass. |
| **Đá** | Phân âm không hài hòa, tỷ lệ 1 : 2,756 : 5,404. Phân âm cao tắt nhanh hơn âm gốc. | Ba sin, mỗi sin có đường bao mũ riêng. |
| **Tiếng về** | Thấp hơn, tối hơn và **đến từ hướng phiến đá** so với tai người nghe. | StereoPanner theo vị trí x. Lowpass. |
| **Nói khẽ** | Hơi thở có cao độ, mềm. | Nhiễu dải hẹp với đường bao chậm. |
| **Khiếu** | Rõ ràng to hơn, thô hơn. Khi về chỉ còn một tiếng "cộc" trầm, ngắn. | Nhiễu qua waveshaper. Khi về: sin 60–80 Hz rất ngắn. |
| **Hợp Hưởng** | Ba tiếng chồng nhau phải nghe **khác hẳn** ba tiếng rời: có thêm tiếng ngân chung kéo dài. | Thêm một sin ở tần số chung, sustain khoảng 2 giây. |
| **Lão Bích** | Một lớp ầm rất trầm che được lời thì thầm. Khi mở đèn tai, lớp ầm lùi xuống đủ để nghe được lời. | Nhiễu nâu qua lowpass cộng sin 40–55 Hz. Đèn tai: hạ gain lớp ầm khoảng 12 dB trong 4 nhịp. |
| **Chuông Vọng** | Tiếng cộc trầm, xa, có hồi âm của hang. | Thump cộng convolver ngắn, tự tạo. |
| **Sương** | Mọi âm bị nghẹt. Tiếng hát cuối **không có hồi âm**. | Lowpass toàn cục, đường dry duy nhất cho tiếng hát. |
| **Giọng nhân vật** | Không lồng tiếng. Mỗi người một **nốt riêng** khi lời của họ xuất hiện hoặc trở về. | Mạc Tịch: nốt thấp, ngắn. Thạch Tam: nốt trầm, dày. Lạc Nhi: hai nốt nảy. Khâu: một nốt có rung nhẹ, dấu hiệu tiếng ù. |
| **Tiếng hát trong sương** | Một giai điệu ngũ cung ngắn, cao độ của giọng nữ trẻ, rất khẽ, **không lời**. | Sin hoặc formant đơn giản, có vibrato nhỏ. |

- **MUST:** không phát bất kỳ âm nào trước lần chạm đầu tiên (chính sách tự phát âm của trình duyệt). Không nhạc nền liên tục.
- **DISCRETION:** mọi tham số âm sắc, thời gian tắt và mức âm lượng. Tinh chỉnh bằng tai.

---

## 10. Tình huống kiểm thử

| # | Tình huống | Đạt khi |
| --- | --- | --- |
| T1 | Người mới, không đọc chữ hướng dẫn nào | Tới S2 và dùng Nghe trong vòng 3 phút. |
| T2 | Phiến dạy học | Tiếng khẽ của người chơi về đúng 3 nhịp (±50 ms theo đồng hồ âm thanh), từ đúng hướng, có phụ đề. Lối sang bãi đá mau mở. |
| T3 | Luật Trễ không đổi theo âm lượng | Nói khẽ và Khiếu vào cùng một phiến: hai tiếng về cùng D. Tiếng Khiếu chỉ còn là "cộc", và phiến nứt. |
| T4 | Hợp Hưởng | Cụm LB: theo lời giải ở 7.2 thì mở đèn tai. Gửi ngược thứ tự thì ba tiếng về rời nhau, không có hiệu ứng hay thông báo nào. Độ lệch thời điểm được tính từ thời điểm về thực tế. |
| T5 | Trợ năng Dấu nhịp | Với τ = 1,5, người chơi lệch 1 nhịp vẫn hợp được. |
| T6 | Thế giới độc lập | Người chơi đứng ở S3 suốt từ 17:50 đến 18:15: PUB vẫn trả tiếng lúc 18:00, `fatherHeard === 'stone'`, Chuông Vọng vẫn vang lúc 16:40. |
| T7 | Ba nhánh đoạn kết | Ba kịch bản (không làm gì / kể với cha / Khiếu vào PUB) cho ba cảnh S4 khác nhau theo bảng 7.3. Khi kết hợp nhiều việc, cảnh ghép đúng cờ. |
| T8 | Tắt tiếng | Hoàn thành toàn bộ lát cắt, kể cả Hợp Hưởng ở Lão Bích, chỉ nhờ vòng sóng và phụ đề. |
| T9 | Không con số trước khi đo | Trước khi tự đo, không có chỗ nào hiện độ trễ của phiến. Vãn Phổ chỉ chứa những gì đã nghe hoặc đã đo. |
| T10 | Không giảng giải | Rà toàn bộ chuỗi chữ hiển thị: không có các cụm như "giác ngộ", "ngộ ra", "bài học", "đã hiểu", "chúc mừng", "+", "điểm". |
| T11 | Không chạm bản lưu thật | Không có lệnh đọc hay ghi `localStorage`/`sessionStorage` nào ngoài khóa có tiền tố `gr02-lab01:`. Không có yêu cầu mạng nào. |
| T12 | Chặn tự phát âm | Mở trang không có âm thanh. Sau lần chạm đầu tiên, âm thanh hoạt động, không có lỗi trong console. |
| T13 | Bố cục | Dùng được ở 1366×768 và 390×844 (hai kích thước kiểm thử hiện có của repo). Nút Nghe và Nói đủ lớn cho ngón tay. |
| T14 | Giảm chuyển động | Khi bật `prefers-reduced-motion`, sương, cột sáng và vòng sóng vẫn truyền đủ thông tin nhưng không chuyển động mạnh. |
| T15 | Đèn tai không phá luật | Sau khi mở đèn tai, trạng thái của Lão Bích không đổi (không có tiếng nào "về sớm"). |

---

## 11. Tiêu chuẩn nghiệm thu (chủ dự án quyết)

Chủ dự án tự chơi 12–15 phút trên máy tính, rồi thử lại phần Hợp Hưởng trên điện thoại.

**Tiếp tục phát triển chương** khi đạt cả bốn điều:

1. Tự phát hiện Hợp Hưởng mà không cần chỉ dẫn, hoặc khi được gợi ý thì phản ứng là "à", không phải "lại một câu đố".
2. Sau khi tắt nguyên mẫu, còn tò mò ít nhất một điều: Lão Bích, Lạc Nhi, hay tiếng hát.
3. Nhận ra thung lũng chỉ qua chữ ký âm hoặc một khung cảnh.
4. Không thấy mình bị dạy đạo lý.

**Bảo lưu ở mức D** (giữ nhân vật, luật và phương pháp; dừng vùng) khi xảy ra một trong các điều sau: Hợp Hưởng có cảm giác như một trò chơi nhịp điệu hay một việc phải làm; không khí u trầm vượt quá mong muốn; ba lần thử trên điện thoại đều gây bực bội.

**Bác bỏ vai trò một vùng, chuyển sang ứng viên B3** khi: lõi trải nghiệm không sống được nếu tắt tiếng, hoặc chủ dự án cần một vùng dùng lâu dài hơn là một chương.

---

## 12. Khả thi và rủi ro (RISK)

| # | Rủi ro | Mức | Ghi nhận cho Codex và chủ dự án |
| --- | --- | --- | --- |
| R1 | Độ trễ cảm ứng và độ trễ âm thanh trên di động làm lệch Hợp Hưởng | Cao | Lấy mốc `t_send` theo `AudioContext.currentTime` ngay khi nhận sự kiện chạm. Đo `outputLatency` nếu trình duyệt có. Đã có τ rộng ở chế độ Dấu nhịp. **Cần thử trên máy thật.** |
| R2 | Trợ năng vận động: canh thời điểm khó với một số người | Trung bình | Chế độ Dấu nhịp. Không giới hạn số lần thử, không có hình phạt khi sai. Hướng phát triển sau: chế độ "xếp lời", đặt trước thời điểm gửi cho từng phiến. |
| R3 | iOS ở chế độ im lặng tắt WebAudio | Trung bình | Phát hiện và hiện gợi ý "Bật âm thanh hoặc chơi bằng vòng sóng". Chế độ tắt tiếng vẫn hoàn chỉnh. |
| R4 | Stereo không đủ để nghe hướng trên loa điện thoại | Trung bình | Vòng sóng có hướng là kênh chính. Âm thanh là kênh bổ trợ. |
| R5 | Âm thanh tổng hợp nghe rẻ tiền làm hỏng không khí | Trung bình | Ưu tiên ít âm và chỉnh kỹ, hơn là nhiều âm. Đây là phần cần chủ dự án nghe trực tiếp. |
| R6 | Câu thoại quá ít để nhân vật "sống" | Trung bình | Lát cắt dựa vào hành vi nhìn thấy được nhiều hơn lời thoại. Không thêm lời cho đủ. |
| R7 | Tông u trầm | Thấp–trung bình | Lạc Nhi, trò ném tiếng và đồ chơi của Thạch Tam là phần ánh sáng. Chủ dự án đánh giá. |
| R8 | Khi tích hợp vào game: đồng hồ theo ngày thật, múi giờ, Ngày Neo, bản lưu | Để sau | Không thuộc Lab 01. Xem mục 8 và Q1. |

---

## 13. Quyết định còn mở (chủ dự án)

| # | Câu hỏi | Đề xuất của CR01 |
| --- | --- | --- |
| Q1 | Neo đồng hồ thung lũng vào ngày người chơi nghe tin (mỗi người một Ngày Neo), hay dùng lịch tuyệt đối chung cho mọi người? | Ngày Neo. |
| Q2 | Rút Gửi Lời và Hòn Sỏi Vãn vì Hồi Âm và Ngắm đèn đã có? | Rút. |
| Q3 | Duyệt công pháp *Thính Tận* cùng nguồn Weger và cộng sự (2014)? | Duyệt sau khi đọc toàn văn bài báo. |
| Q4 | Đổi tên: Hưởng khí, Đê Ngữ Thôn, Vãn Phổ? | Đổi. |
| Q5 | Tin đồn dẫn vào thung lũng có đến từ sổ bản đồ của Tạ Vân không? | Chưa đề xuất dứt khoát. Vai trò của bản đồ thuộc lộ trình. |
| Q6 | Hợp Hưởng có phải hạt giống của Trận đạo? | Để mở. |
| Q7 | Nối quá khứ đi phu của Thạch Tam với tuyến *Phu Thạch Vệ* trong Quyển II? | Để mở. Cần đọc trọn Quyển II trước. |
| Q8 | Lồng tiếng hay chỉ phụ đề kèm nốt riêng? | Phụ đề và nốt riêng cho Lab 01. |
| Q9 | Lạc Nhi 17 tuổi thay vì 15? | 17. |
| Q10 | Lab 01 dựng theo lát cắt CR01 hay đặc tả gốc GR02? | Lát cắt CR01. |
| Q11 | *(ngoài phạm vi)* Hồi Âm đọc nguyên văn nhật ký, trong khi GAME_VISION §5 ghi "game không đụng tới nhật ký". Có cần làm rõ câu chữ trong GAME_VISION? | Chỉ ghi nhận. Vãn Thanh Cốc không đưa nội dung nhật ký vào thế giới. |
