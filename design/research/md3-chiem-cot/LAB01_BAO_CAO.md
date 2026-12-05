# Lab 01 · Báo cáo — Ba mươi ngày vấn mệnh

**Claude · 05/12/2026 (Quý Sửu)** · Phản hồi đề bài "Research Lab 01" của người chơi và năm vấn đề phản biện của ChatGPT. Chỉ thêm tài liệu: không sửa game, schema, bản lưu, tài sản đã nghiệm thu; không merge.
**Kế thừa:** `THIEN_MENH_HANDOVER.md`, `DINH_HUONG.md` (v2), `COT_KINH.md`, `QUY_LAO_KHONG_NOI_SE.md` và thư viện Chiêm Cốt. Không nhắc lại những gì các tệp đó đã viết, trừ chỗ cần sửa.
**Phòng thí nghiệm:** [LAB01_BA_MUOI_NGAY.md](LAB01_BA_MUOI_NGAY.md). Mọi "N" trong báo cáo này là ngày trong hành trình ấy.

Nhãn: **[Thật]** có nguồn, đã đối chiếu trong phiên · **[Thật\*]** có nguồn, chưa đối chiếu toàn văn · **[Diễn giải]** · **[Hư cấu]**.

---

## 0. Một trang

**Kết luận.** "Giản ở tay, sâu ở dấu" đứng được qua ba mươi ngày đời thật bừa bộn. Nhưng bản v2 có ba lỗi nền, và mô phỏng làm lộ cả ba:
1. **"Ba chạm cố định mãi mãi" nhầm sàn với trần.** Sàn phải cố định và nhỏ; trần phải mở. Người muốn hoạch định cần chỗ để hoạch định, và nghịch lý là: *khi có chỗ lập kế hoạch tuần, thao tác hằng ngày của họ giảm* (N11–N13: 2–4 chạm, không gõ chữ nào).
2. **"Mỗi ngày một mảnh" chọn sai đơn vị.** Đơn vị của hành động là **lời**; ngày chỉ là nơi treo. Hạ có ba ngày khắc hai lời (N03, N04, N15). Tiền từ ghi lúc khắc, lửa nứt vào lời kể cả qua nửa đêm: lỗi "khấn 23:45, bắt đầu 00:20" của MD3a.3 không còn chỗ để xảy ra.
3. **"Thế gãy" tự động là một lời nói dối dịu dàng.** Ở v2, một đêm Hạ ngủ sớm vì sốt cũng được ăn mừng là phá Thế. Game chỉ được vẽ điều đã đo hoặc người chơi đã nói; *diễn giải* là việc của người chơi, viết bằng mực lam.

**Bảy phát hiện đáng giữ nhất**
1. **MD3a.3 đã từng làm "dự liệu trước", và nó Chưa đạt.** Mã có sẵn danh mục trở ngại *Phân tâm / Mệt mỏi / Việc chen ngang / Ngại bắt đầu*, danh mục cách đáp, và lời đáp "Đến, đã đáp" khắc Chân Văn (`game/cot-dai.js`). Vậy vấn đề B không phải *có hay không* dự liệu, mà là *hình thức*: lời của chính mình, gắn vào một khoảnh khắc, nằm trên xương như chữ khắc dở, không thưởng theo lời đáp.
2. **Sáu trong tám quyết định ngoài đời đổi trước khi trở ngại xảy ra.** Giá trị mạnh nhất của Chiêm Cốt nằm ở **thang tuần**: dự liệu mùa quyết toán khiến Hạ chọn *hốc nông* thay vì bỏ hẳn (N20).
3. **Hiểu biết lớn nhất tháng đến từ hai câu của chính người chơi nằm cạnh nhau** (N10), không từ Quy Lão hay Cốt Kinh. Thế giới chỉ cần biết đặt đúng hai mảnh cạnh nhau, đúng lúc.
4. **Chí hướng kết tinh từ việc làm, không đến trước.** Hạ khắc chí ở N27 và nối ngược về ba tuần trước. Bả cốt phải đứng sẵn, im lặng, chờ.
5. **Quy Lão sống bằng nhịp, không bằng lời.** Sáu câu tự nói trong 30 ngày, nhưng ông có mặt mỗi ngày: ngủ đúng giờ Tý (một tấm gương không lời cho người đang thức khuya), để lại vệt nước khi người chơi ốm, và mang trên mai một hốc chưa ai đọc.
6. **Cốt Kinh cần mặt thứ ba: Nghiệm.** Tri thức đi một vòng Hiện → Đọc → Thử → Nghiệm. Hạ đọc Kinh đúng ba ngày, cả ba là ngày Quý; mỗi lần đều vì một thắc mắc của chính mình.
7. **Lịch thật là một món quà.** Ba mươi ngày từ 06/12/2026 là đúng ba tuần can chi; Đông chí gắn với quẻ Phục (trở về) và câu 「先王以至日閉關」 (*bế quan* vào ngày chí); mảnh đầu trở về đúng Lập Xuân.

**Đề nghị:** duyệt quy hoạch v3 (§2) như *giả thuyết* cho nguyên mẫu **Lab01** (`?khac=5`, §4), chưa hợp nhất vào `DINH_HUONG.md`. Mười quyết định cần người chơi ở §6.

---

## 1. Phản biện năm vấn đề

### A. Giản ở tay nhưng không giới hạn khả năng — *đồng ý, và sửa chính bản v2*
**Chỗ sai của v2.** Luật "ba chạm không bao giờ tăng" đúng về *gánh nặng bắt buộc*, nhưng lại bị đọc thành *trần khả năng*. Kết quả: v2 không có chỗ cho kế hoạch nhiều ngày; Bốc Tuần chỉ để đọc.
**Đề xuất: sàn cố định, trần mở, một ngữ pháp.** Sàn là *khắc một lời, việc thật làm nứt, đọc một chạm*. Trần mở bằng **chính ba động từ ấy ở thang lớn hơn** (mai tuần, bả cốt chí) và bằng vài cử chỉ tùy chọn trên vật thể, không qua trình đơn. Mỗi lớp tùy chọn phải thỏa ba điều kiện:
1. Tìm thấy bằng tay, ngay trên vật (lật mảnh, kéo trên vành, ấn giữ).
2. Không cần để nhận giá trị cốt lõi.
3. Bỏ qua thì không bị nhắc, không đậm lên, không chấm đỏ.

**Bằng chứng từ mô phỏng.** Hạ lập mai tuần ở N10; ba ngày sau, mỗi ngày chỉ bấm giờ và đọc (2–4 chạm, không gõ chữ). Người hoạch định *nhiều* thì ngày thường *nhẹ* hơn.
**Rủi ro thật.** Bảy cử chỉ tùy chọn (§2.3) là nhiều. Tùy chọn vẫn tốn sự chú ý ("có nên viết vào đây không?"). Phải đo bằng cảm nhận ở nghiệm thu (E4), không suy luận.

### B. Giá trị trước khi hành động — *đồng ý; tôi rút lại việc gác Tiền Nghiệm trong v2*
**Bằng chứng quan trọng nhất không nằm trong nghiên cứu mà trong mã MD3a.3.** Nghi thức v2 đã có dự liệu trở ngại trước khi làm, dạng danh mục bốn loại, kèm danh mục bốn cách đáp, và Chân Văn khắc khi người chơi báo "Đến, đã đáp". Người chơi chấm Gieo/Luyện/Khai và giá trị quản lý mục tiêu là Chưa đạt. Tôi đọc lý do như sau [Diễn giải]:
- Danh mục là **Barnum**: "Phân tâm", "Mệt mỏi" đúng với mọi người, nên không bắt ai nghĩ.
- Danh mục không gắn vào **khoảnh khắc**. Thứ có tác dụng trong ý định "khi… thì…" là tín hiệu cụ thể về lúc và chỗ (`LUAN_DE_THE_CO.md` §3.4).
- Hỏi mỗi lần thành **biểu mẫu**.
- Thưởng dấu theo lời đáp làm việc **báo cáo đẹp** có giá.

**Đề xuất: dự liệu là khoan hốc, bằng lời của mình, trên xương.**
| Loại lời | Chữ mờ trên mặt sau | Gốc |
|---|---|---|
| Việc mới, việc có hạn | *Nếu không thành, vết nứt bắt đầu từ…* | Nhìn lại từ tương lai giả định: giải thích một sự kiện tương lai như thể nó đã xảy ra (Mitchell, Russo & Pennington 1989) [Thật] |
| Việc có giờ, lặp lại | *Nếu cứ như mọi {buổi}…* | Chiêm Thế (`LUAN_DE_THE_CO.md` §3.2) |
| Đã viết một trong hai dòng trên | *Khi…, ta…* | Ý định thực thi |
| Lửa dừng trước hốc, đọc Khác | *Vết dừng ở…* (ở mép) | Cơ |
| Mai tuần | *Nếu tuần này không thành, vết nứt bắt đầu từ…* | Tiền nghiệm ở thang tuần |

Chữ mờ chỉ hiện trên mảnh đầu của một mạch mới, hoặc khi người chơi tự lật. Khi đã có xương cũ, **Lệ thay chỗ câu hỏi**: dự liệu dựa trên dữ kiện của chính mình chắc hơn tưởng tượng.
**Bằng chứng từ mô phỏng.** 6/8 quyết định đổi xảy ra trước trở ngại (N01, N04, N10b, N15, N20a, N27). Bốn trong số đó không có chỗ dưới v2.
**Không dùng** con số "nhìn lại từ tương lai làm tăng 30% lý do tìm ra" thường được trích: tôi không đối chiếu được trong phiên.

### C. Mục tiêu và chí hướng — *một ngày một mảnh là không đủ, nhưng câu trả lời không phải "nhiều mảnh hơn"*
**Tách hai thứ v2 gộp làm một.** *Ngày* là đơn vị của ký ức (Giáp Cốt Lục, móc chuông). *Lời* là đơn vị của hành động. Một lời có thể sống nhiều ngày (báo cáo N04→N06); một ngày có thể chứa nhiều lời (N03, N04, N15).
**Bốn loại mạch, cùng một ngữ pháp:**
| Mạch | Trên xương | Điều riêng |
|---|---|---|
| **Việc** | Một mảnh, mở đến khi đọc | Có hạn thì có tiền nghiệm |
| **Nếp** | Nhiều mảnh cùng lời → Lệ, rồi trụ cốt | Thế; ngày nghỉ không làm đứt gì |
| **Năng** | Mạch luyện, thường trên mai tuần | Khác ở mép là dữ kiện tốt; **Dụng** khi luyện thành dùng (N25) |
| **Chí** | Bả cốt dựng sau đài | Khắc muộn, nối ngược bằng chỉ đỏ |

**Phát hiện:** chí hướng kết tinh từ việc làm. O'Keefe, Dweck & Walton (2018), năm thí nghiệm với 470 người tham gia: người tin rằng hứng thú là thứ *có sẵn để tìm* thì kém cởi mở với lĩnh vực mới và dễ bỏ khi gặp khó, so với người tin hứng thú *được phát triển* [Thật]. Game không nên đòi khắc chí ở ngày đầu; bả cốt đứng sẵn, im lặng.
**Mối nối mạnh nhất trong tháng** là khi luyện tập được đặt **vào chính bối cảnh công việc** (SQL trên dữ liệu thật của công ty lúc 17:10). Năng lực, thói quen và việc hằng ngày gặp nhau ở cùng một chỗ ngồi. Game không thể bày ra điều này; nó chỉ đặt hai câu của Hạ cạnh nhau.
**Nền không cản đường dài hạn:** §2.9.

### D. Tính trung thực của dấu — *đồng ý hoàn toàn; đây là lỗi của chính tôi*
Hình "vết Mệnh cắt đứt vệt Thế" (`MO_PHONG_SAU_TINH_HUONG.md` tình huống 2) và tầng 4 của v2 khẳng định một quan hệ nhân quả mà game không biết. Luật Giô-na tôi tự viết ("không nhận công") bị chính hình ảnh vi phạm, dù lời thoại tuân thủ.
**Đề xuất: bốn lớp sự thật, mỗi lớp một chất liệu, và chỉ người chơi được diễn giải** (§2.5). Bảng hốc × quả thay cho "Thế gãy" tự động:
| | Đọc Quả | Đọc Khác |
|---|---|---|
| **Hốc đã làm** | Vết nứt mọc từ hốc (N17 sáng) | Vết nứt từ hốc nhưng dừng sớm (N02, N09) |
| **Hốc chưa làm** | Nhánh lệch: quả đến, lửa từ chỗ khác (N20, đêm sốt) | Hốc nguyên (N27, mảnh ngủ N23) |
| **Không rõ** (mặc định) | Không vẽ quan hệ nào giữa hốc và vết nứt | Như trên |

Vệt Thế **không bao giờ tự gãy**. Người chơi có thể ấn giữ để bẻ; chỗ gãy viền mực lam, nghĩa là "đây là cách ta đọc". Chưa đọc là một trạng thái đàng hoàng (*để ngỏ*); đọc trễ được ghi như dữ kiện. Lửa đo bằng giờ và lửa ghi tay trông khác nhau.
**Một sự trùng khớp xác nhận hướng này:** bộ Cốt Văn đã nghiệm thu ở MD3a.2 vốn có đúng các lớp cần thiết: Mệnh Ấn (ý), Hành Văn (hành), Chân Văn (hiểu mình, tức lời giải), Vân Nghỉ (nghỉ), Linh Văn (chuyển hóa, tức Dụng). Không cần vẽ thêm lớp nào.

### E. Cốt Kinh — *đồng ý; bản v0.1 có cả hai nguy cơ*
**Nguy cơ thật trong v0.1.** Thẻ mở theo tầng là phần thưởng sưu tầm. Mặt Văn 140 chữ với hai, ba nghiên cứu là bài giảng. Phép thử chỉ là chữ, không nối vào vòng chơi.
**Đề xuất: tri thức đi một vòng.**
| Bước | Điều xảy ra | Trong mô phỏng |
|---|---|---|
| **Hiện** | Thẻ hiện khi người chơi vừa *trải qua* điều nó nói; dây bó thẻ lỏng ra, không thông báo | Thẻ I, II ở N02; Hạ không để ý |
| **Đọc** | Khi muốn: từ dấu liên quan (chạm dấu → thẻ) hoặc ở Bốc Tuần | N10, N20, N30, cả ba là ngày Quý |
| **Thử** | Một chạm: phép thử thành dòng *Khi…, ta…* của lời kế tiếp | N10, thẻ II |
| **Nghiệm** | Mặt thứ ba của thẻ giữ kết quả của chính người chơi, ấn 驗 màu ngọc. Kết quả được phép *trái* với thẻ | N20 |
| **Dùng** *(về sau)* | Điều đã nghiệm thành một cách nhìn trong thế giới (§2.8) | — |

Mặt Nghiệm là cách trả lời mong muốn "không bị giới hạn bởi sự hiểu của bất kỳ ai": thẻ nói điều nghiên cứu thấy *trung bình*; mặt Nghiệm nói điều *người chơi* thấy.
**Rút mặt Văn còn một thí nghiệm kể như chuyện, dưới 90 chữ.** Ví dụ thẻ II:
> Người quen ăn bỏng ngô ở rạp được phát bỏng ngô ôi một tuần. Họ vẫn ăn gần như bình thường, nhưng chỉ khi ngồi trong rạp. Ở phòng họp, họ bỏ dở. Đổi sang tay không thuận, họ cũng ăn ít đi. *(Neal, Wood và cộng sự, 2011.)*
> Biết bỏng ngô dở không đổi được tay. Đổi chỗ ngồi thì đổi được.
> **Thử:** với một việc bạn hay lỡ, tìm khoảnh khắc ngay trước lúc lỡ. *Khi [khoảnh khắc ấy], tôi [một việc nhỏ].*

---

## 2. Quy hoạch tư tưởng v3

### 2.1 Một câu
> **Ngươi khắc điều mình định. Việc thật làm nứt xương. Ngươi đọc dấu của chính mình. Thế giới giữ dấu theo nhịp thời gian thật, chỉ ra dấu chứ không nói thay, và biến những gì ngươi đã làm, đã thấy, đã kiểm chứng thành sức mạnh tu tiên.**

Mục đích sâu không đổi: một công cụ phản chiếu đời thực lý thú, ly kỳ và có chiều sâu, giúp người chơi quản lý thời gian, cải thiện bản thân và theo đuổi điều đáng giá.

### 2.2 Bảy luật (thay cho "Năm luật" của v2)
1. **Sàn cố định, trần mở.** Bắt buộc chỉ có: một lời, một chạm đọc. Lửa là việc thật, bấm giờ hoặc ghi tay.
2. **Mỗi lời một mảnh, mỗi ngày một móc.** Tiền từ ghi lúc khắc. Lửa nứt vào lời, không bị cắt ở nửa đêm.
3. **Bốn lớp sự thật, một người diễn giải.** Game vẽ điều đã đo và điều người chơi đã nói. Chỉ người chơi được giải (mực lam).
4. **Dự liệu là khoan hốc.** Bằng lời của mình, gắn vào khoảnh khắc, nằm trên xương. Không thưởng theo độ khớp, không thưởng theo lời đáp.
5. **Lời một lần, dấu mãi mãi.** Quy Lão nói một điều ở lần đầu; về sau chính xương mang câu hỏi. Ông chỉ nói TỪNG/ĐANG/NẾU, tự nói tối đa một câu mỗi ngày, im lặng sau Quả.
6. **Trải nghiệm trước, gọi tên sau, thử sau nữa.**
7. **Lửa cho lực, dấu cho tính, Dụng cho binh, mạch cho căn.** Không đo độ chính xác, không đếm chuỗi, Quả và Khác đẹp ngang nhau.

### 2.3 Tay: sàn và trần
| | Cử chỉ | Bắt buộc? | Lần đầu trong mô phỏng |
|---|---|---|---|
| Sàn | **Khắc** một lời (hoặc một chạm khắc lại) | Có | N01 |
| Sàn | **Nung**: bấm giờ, hoặc ghi tay việc ngoài game | Là việc thật | N02, N05 |
| Sàn | **Đọc**: Quả / Khác, có thể trễ | Có, khi muốn khép | N02 |
| Trần | **Lật** mảnh, viết vào chữ mờ | Không | N01 |
| Trần | **Khoan**: kéo hốc trên vành Thiên Bàn hoặc ô mai tuần | Không | N01, N10 |
| Trần | **Nối**: kéo mảnh, mai lên bả cốt chí | Không | N27 |
| Trần | **Bẻ** vệt Thế (ấn giữ) | Không | N17 |
| Trần | **Trát** son (ấn giữ một mạch) = Thu Mệnh | Không | N20 |
| Trần | **Đóng ấn Dụng** khi luyện thành dùng | Không | N25 |
| Trần | **Thử** một phép thử Cốt Kinh | Không | N10 |

### 2.4 Ba thang xương, ba nhịp thời gian (thay cho "bảy tầng")
Bố cục MD3a.2 đã nghiệm thu khớp sẵn: **bả cốt giữa vòng Thiên Bàn** là mảnh đang cầm đọc; **bảy Nguyên Cốt trên xà** là bảy móc ngày gần nhất; sau đài cần thêm một **bả cốt chí** đứng trong bóng.

| Nhịp | Xương | Mở khi | Điều hiện ra | Trong mô phỏng |
|---|---|---|---|---|
| **Ngày** | Mảnh trên móc | Ngày đầu | Vết nứt theo giờ thật; chữ mờ mặt sau; hốc; Quy Lão theo giờ | N01 |
| | | Lần Khác đầu có hốc | Câu hỏi mép (một lần), rồi chữ mờ *"Vết dừng ở…"* | N02, N09 |
| | | Mạch có ≥ 3 mảnh cũ | Lệ trồi lên với số phút thật (ngưỡng cần thử) | N08 |
| **Tuần** (10 ngày) | Mai tuần | Ngày Quý đầu có ≥ 2 mảnh | Bốc Tuần; mai tuần khắc và khoan trước; Thu Mệnh; Cốt Kinh dễ thấy | N10, N20, N30 |
| **Giáp** (60 ngày) | Bả cốt chí, mọi mảnh | 60 ngày sau một mảnh | Hồi Giáp; chí trở về; câu hỏi "mạch này đã thành xương chưa"; binh ở quy mô lớn | N61 |
| **Theo đời** | — | Khi đời người chơi tạo ra | Trở về sau gián đoạn; Dụng; Chí; Truyện | N20, N25, N27, N29 |

Bảy móc và tuần mười ngày không mâu thuẫn [Diễn giải]: bảy móc là gió của những ngày vừa qua (quẻ Phục: 「七日來復」, bảy ngày thì trở lại); mười ngày là nhịp đọc của người Thương.
**Điều mô phỏng cho thấy về nhịp khai mở:** theo v2, bốn trong bảy tầng mở trước N10, phần còn lại của tháng không có gì mới ngoài Bốc Tuần. Theo v3, khoảnh khắc mới đến chừng ba ngày một lần, và nhiều cái đến từ **đời người chơi** (ốm rồi về, việc gấp thành công, năm mới) chứ không từ bộ đếm.

### 2.5 Bốn lớp sự thật trên xương
| Lớp | Chất liệu | Ai viết | Khi nào | Cốt Văn MD3a.2 |
|---|---|---|---|---|
| **Ý** | Chữ khắc lõm | Người chơi | Trước | Mệnh Ấn |
| **Chiêm** (Thế, Chướng, tiền nghiệm) | Vệt tro, vết nứt tro vẽ sẵn | Người chơi | Trước | — |
| **Hành** | Vết nứt 卜; nét sắc nếu đo bằng giờ, nét mềm nếu ghi tay | Thế giới đo / người chơi ghi | Trong | Hành Văn |
| **Quả** | Chu sa hoặc mực thấm vào chữ | Người chơi | Sau, có thể trễ | — |
| *Giải* | **Mực lam**: câu trả lời, chỗ bẻ Thế | Chỉ người chơi | Bất cứ lúc nào | Chân Văn |
| *Nghỉ* | Vân Nghỉ | Người chơi tuyên bố | Trước hoặc sau | Vân Nghỉ |
| *Dụng* | Linh Văn | Người chơi đóng ấn | Sau | Linh Văn |
| *Thu* | Đất son trát kín | Người chơi | Bất cứ lúc nào | — |

Màu mực lam trên xương trùng màu ấn **解 Giải** trên Cốt Kinh. Người chơi học, không cần ai nói, rằng *lam là lời đọc của một người*, kể cả của chính mình.

### 2.6 Quy Lão: sống bằng nhịp, nói bằng dấu
1. **Nhịp riêng theo giờ thật:** ngủ dưới nước giờ Tý–Dần, phơi nắng giờ Ngọ, ngóc đầu khi có người khắc. Ông ngủ cả trong chế độ Đầy đủ; không có nút đánh thức. (N15, N28: một con rùa ngủ là tấm gương không lời cho người đang thức lúc nửa đêm.)
2. **Làm việc khi người chơi vắng:** đẩy mảnh còn để ngỏ ra mép trước, để lại vệt nước trên đá (N18–N20). Sự quan tâm hiện bằng hành động, không bằng "đã lâu không gặp".
3. **Khoảng cách đổi dần:** sau mỗi Bốc Tuần ông nằm gần các mảnh của người chơi hơn một chút.
4. **Trí nhớ:** câu TỪNG luôn mang dữ kiện hoặc lời của người chơi.
5. **Một mong muốn của riêng ông:** trên mai có một hốc chưa nứt, lần nung thứ bảy trăm lẻ một mà người khoan đi xa trước khi lửa đến (N29). Nó giải thích vì sao ông trân trọng mảnh *để ngỏ*, và vì sao ông không bao giờ nói "sẽ". Câu đầu tiên ông nói (*"Đã lâu không ai khắc lên xương"*, N01) được trả lời sau 28 ngày.
6. **Lời một lần, dấu mãi mãi:** ông dạy mỗi điều một lần; về sau xương tự hỏi.
7. **Chế độ Im lặng** tắt lời, không tắt nhịp sống.

Mô phỏng: 6 câu tự nói, 2 câu khi được chạm, 0 câu có "sẽ" về đời người chơi, im lặng sau mọi Quả.
**Tài sản cần:** Quy Lão là chỗ thiếu lớn nhất (§5, mục 5).

### 2.7 Cốt Kinh ba mặt và thẻ ẩn 復 Phục
Ba mặt **Thần / Văn / Nghiệm**; bốn ấn **史 Sử** (son), **解 Giải** (lam), **話 Truyện** (nâu), **驗 Nghiệm** (ngọc). Bảy thẻ và ba thẻ ẩn của `COT_KINH.md` giữ nguyên ý; mặt Văn rút gọn như ví dụ ở §1.E; điều kiện "Hiện" theo trải nghiệm (§1.E). Thêm một thẻ ẩn:

**復 Phục** · hiện lần đầu người chơi trở lại sau một quãng vắng (N20)
- **Mặt Thần.** 史 「反復其道，七日來復」 — *Chu Dịch*, quẻ Phục: đi rồi trở lại trên đường của mình, bảy ngày thì trở lại. 史 《象》: 「先王以至日閉關」 — vua xưa vào ngày chí đóng cửa ải. 解 Quy Lão: *"Lửa có lúc lui vào đất. Đất vẫn ấm."*
- **Mặt Văn.** 史 Lally và cộng sự (2010) theo dõi 96 người lặp lại một hành vi mỗi ngày trong mười hai tuần: bỏ lỡ một lần không ảnh hưởng đáng kể đến việc hình thành thói quen. 解 Trở lại sớm quan trọng hơn không bao giờ lỡ. **Thử:** lần tới biết trước phải dừng vài ngày, hãy khắc sẵn ngày quay lại.
- [Diễn giải] Quẻ Phục từ lâu được gắn với Đông chí: âm cực, dương bắt đầu sinh. Chữ 閉關 (*bế quan*) mà game đang dùng cho phiên tập trung, trong lời Tượng của quẻ này lại là *dừng mọi đi lại vào ngày chí*. Một hướng là lui vào để làm sâu, một hướng là lui vào để nghỉ; cả hai đều là rút khỏi thế gian một lúc. Đáng để người chơi tự khám phá, không cần game giải thích.

### 2.8 Từ đời thực sang tu tiên
| Chuyển hóa | Điều đời thật để lại | Trở thành | Trạng thái |
|---|---|---|---|
| **Lửa → Lực** | Thời gian làm việc thật | Tu vi qua hệ thưởng hiện có | Đã có |
| **Dấu → Tính** | Hình dấu trên mảnh (Khác, Chướng, nghỉ, Thế bị bẻ) | *Loại* Cốt Binh, không phải *độ mạnh*. Quả và Khác ngang giá, khác tính | Hướng, chưa làm |
| **Dụng → Binh** | Lúc luyện tập được dùng vào việc thật (người chơi đóng ấn) | Cốt Binh đứng dậy từ chính mảnh ấy (N25 là mầm) | Hướng, chưa làm |
| **Mạch → Căn** | Một mạch giữ qua nhịp Giáp (≥ 60 ngày) | Người chơi được hỏi một lần; nếu nhận, mạch thành một nét Căn Cốt mang lời của chính họ | Hướng, chưa làm |
| **Nghiệm → Nhãn quan** | Điều người chơi đã *trải qua* trong đời (không phải đã đọc) | Thế: thấy vệt đà của đòn lao. Cơ: khoảnh khắc khởi chiêu, cửa sổ phản đòn. Lệ: xương địch cũ kể chiêu lần trước | Hướng dài hạn |
| **Chí → Đạo** | Bả cốt chí | Đạt: đột phá. Rút có suy xét: chuyển đạo, không phải thất bại | Hướng dài hạn |

Dòng "Nghiệm → Nhãn quan" là chỗ tôi thấy hứa hẹn nhất cho chiến đấu: Thế, Cơ, Lệ là **cùng một cách nhìn** trong đời và trong trận. Theo bàn giao, K2 (nối sức mạnh vào trận) chưa được xác nhận; mọi dòng trừ dòng đầu cần duyệt riêng ở Bước 3. **Rủi ro:** ấn Dụng do người chơi tự đóng; nếu Dụng cho binh *mạnh hơn* thì sẽ có lý do để đóng ấn bừa. Giữ nguyên tắc: Dụng đổi *loại*, không đổi *lực*.

### 2.9 Nền dữ liệu không cản đường dài hạn (nguyên tắc, chưa phải schema)
1. Đơn vị là **lời**; ngày là nhãn thời gian lấy từ lúc khắc.
2. Lửa gắn vào lời bằng tham chiếu, có mốc thời gian thật, cờ *đo* hay *ghi tay*.
3. Bốn lớp sự thật lưu tách; trống thì để trống, không suy diễn.
4. Liên kết là dữ liệu hạng nhất (lời → mạch, lời → mai tuần, mai → chí), ghi ai tạo và khi nào.
5. Mạch do người chơi xác nhận (giữ Lệ = xác nhận; hất đi = không cùng mạch).
6. Không lưu điểm, chuỗi, độ chính xác.
7. Lời của người chơi giữ lâu dài (nhỏ); chi tiết phiên có thể nén. Xóa trọn một mảnh luôn được ("trở về đất"); xuất toàn bộ luôn được.
8. Lịch (can chi, tuần, tiết khí) là hàm thuần của ngày, không lưu.

Giới hạn 120 ngày chi tiết của nghi thức v2 đủ cho Bốc Tuần và Hồi Giáp, chưa đủ cho bả cốt một năm. Không quyết ở giai đoạn này.

### 2.10 So với `DINH_HUONG.md` v2
| | |
|---|---|
| **Giữ** | Gánh nặng nhỏ, chiều sâu do thế giới mang; tri thức ở Luật–Dấu–Kinh; Thế–Cơ–Lệ; luật ba thì; không đo Chuẩn; Quả và Khác ngang nhau; trát son; Bốc Tuần; Hồi Giáp; lộ trình ba bước; ba ấn |
| **Sửa** | Ba chạm → sàn cố định, trần mở · một mảnh một ngày → một móc một ngày · bảy tầng → ba nhịp và theo đời · Thế gãy tự động → chỉ người chơi bẻ · câu hỏi Cơ sau lần Khác → chữ mờ từ ngày đầu · Thành binh theo ngưỡng → Dụng · Cốt Kinh hai mặt → ba mặt |
| **Thêm** | Mai tuần để lập kế hoạch; bả cốt chí đứng sẵn; hốc ba trạng thái; mực lam; ấn Dụng; nhịp sống của Quy Lão và hốc chưa nứt; thẻ Phục |
| **Bỏ khỏi v2, chưa có chỗ** | Chiêm Định (Lệ đã làm phần việc tự hiểu mà không cần ô riêng) |
| **Vẫn gác** | Hiển Căn ở quy mô đầy đủ, Hoán Cốt, nhạc nền Cốt Đài |

---

## 3. Sáu câu hỏi ưu tiên

**1. Điều gì có giá trị ngay trong ngày đầu tiên?**
Theo thứ tự đóng góp trong N01: (1) một **hốc** cụ thể trên Thiên Bàn (lúc nào làm); (2) **một dòng tiền nghiệm** bằng lời của mình, đủ để đổi một thói quen nhỏ (học trước khi tắm); (3) **không khí** đã nghiệm thu của MD3a.2 và một câu của Quy Lão có quá khứ; (4) vết nứt đúng giờ lửa chạm ngày hôm sau. Không có giá trị ở ngày đầu: Cốt Kinh, thống kê, Bốc Tuần. Rủi ro: nếu chữ mờ bị cảm như ô biểu mẫu, giá trị ngày đầu chỉ còn không khí. Đây là E1–E2 của nghiệm thu.

**2. Chiêm Cốt có giúp thực hiện mục tiêu tốt hơn không?**
Mô phỏng không chứng minh được hiệu quả (phản thực tế không có nhân chứng). Nó cho thấy **cơ chế đặt đúng chỗ**: tám quyết định đổi, mỗi cái tốn một hoặc hai dòng tùy chọn; dự liệu thang tuần ngăn kiểu "hỏng một ngày là bỏ cả tuần". Nó cũng cho thấy chỗ Chiêm *không* giúp: đi bộ (rút lời), hai ngày hốc nguyên, ốm. Cách duy nhất để biết là dùng thật ở Cửa riêng.

**3. Thế giới mang chiều sâu mà không tăng thao tác như thế nào?**
Trong 30 ngày và hậu ký, các chiều sâu không tốn một chạm nào: ánh sáng và nhịp sống của Quy Lão theo giờ thật; Lệ tự trồi; ba Bốc Tuần đúng ngày Quý; Đông chí trên Thiên Bàn; vệt nước khi vắng; đất bám theo tuổi mảnh; bả cốt chí đứng chờ; Hồi Giáp trùng Lập Xuân. Nguyên tắc chung: **thế giới chỉ cần biết đặt hai thứ cạnh nhau đúng lúc** (hai dòng mép N10, ba tuần N30, mảnh đầu và mảnh Dụng N30).

**4. Khi nào người chơi thực sự muốn đọc Cốt Kinh?**
Trong mô phỏng: chỉ ở ngày Quý, và mỗi lần vì một thắc mắc của chính mình ("lửa tắt ở đâu", "đêm sốt có tính là phá Thế không", "bóng binh là gì"). Không đọc khi thẻ vừa hiện (N02). Hệ quả: đường vào chính của Kinh là **từ dấu** và **ở Bốc Tuần**; không bao giờ là cửa sổ bật lên. Cần thử với người thật: giả định này dễ sai nhất trong cả báo cáo.

**5. Điều gì khiến Quy Lão có sức sống?**
Nhịp riêng không phụ thuộc người chơi, hành động khi người chơi vắng, khoảng cách đổi dần, trí nhớ bằng lời người chơi, và một mong muốn của riêng ông (hốc chưa nứt). Ít lời không làm ông nhạt; *ít lời mà không có nhịp sống* mới làm ông thành cái máy hỏi.

**6. Thành tựu đời thực chuyển thành trải nghiệm tu tiên như thế nào?**
Ở mầm: N25, luyện tập được dùng vào việc thật, Hạ đóng ấn Dụng, Linh Văn tụ, một bóng Cốt Binh đứng dậy rồi tan; N27, chí được khắc và nối ngược. Ở hướng dài hạn: bảng §2.8. Điều quan trọng nhất: **tu tiên không đến từ con số của việc đã làm, mà từ khoảnh khắc việc đã làm trở thành một phần của mình** (dùng được, thành nếp, thành cách nhìn).

---

## 4. Phương án nguyên mẫu Lab01 — chờ duyệt, chưa lập trình

> **Cập nhật 05/12/2026:** đã duyệt và dựng cả hai cửa trên nhánh `claude/lab01-ba-muoi-ngay` (Mốc A và B). Bằng chứng và giới hạn: [PROGRESS.md · Lab01](../../../PROGRESS.md#lab01--ba-mươi-ngày-khac5). Cổng trải nghiệm §4.6 chờ người chơi chấm.

### 4.1 Mục tiêu
Cho người chơi **trải qua** quy hoạch v3 trong 20 phút bằng dữ liệu giả lập, đủ để chấm sáu câu hỏi ưu tiên; và (nếu duyệt) dùng thật vài ngày với việc của mình.

### 4.2 Hai cửa
**Cửa Hạ (bắt buộc).** Hành trình 30 ngày và hậu ký, mười cảnh then chốt. Giữa các cảnh, Thiên Bàn quay và các mảnh tích lại (vài giây). Ở mỗi cảnh, người chơi **tự làm** thao tác: khắc (lời Hạ điền sẵn, sửa được), lật, kéo hốc, đọc, bẻ, trát, thử. Thế giới đáp như trong mô phỏng. Có dải lịch can chi ở mép dưới để nhảy tới bất kỳ ngày nào. Trạng thái trong bộ nhớ, đóng trang là mất.

| Cảnh | Ngày | Kiểm chứng |
|---|---|---|
| 1 · Tối đầu tiên | N01–N02 | Giá trị ngày đầu; chữ mờ; Quy Lão thức dậy; lần Khác đầu |
| 2 · Việc có hạn | N04–N06 | Tiền nghiệm; hai lời một móc; sẹo trắng; mảnh nghỉ |
| 3 · Xương nhớ | N08–N09 | Lệ; câu hỏi một lần rồi thành chữ mờ |
| 4 · Bốc Tuần I | N10 | Hai mép cạnh nhau; Cốt Kinh; Thử; mai tuần |
| 5 · Rùa ngủ, Đông chí | N15–N17 | Nhịp sống Quy Lão; Thế; người chơi bẻ Thế |
| 6 · Trở về | N18–N20 | Vệt nước; ca đêm sốt (trung thực); Phục; Thu Mệnh; hốc nông |
| 7 · Dụng | N25 | Linh Văn; bóng binh |
| 8 · Chí | N27 | Bả cốt; "cốt để làm gì"; nối ngược |
| 9 · Truyện, Bốc Tuần III | N29–N30 | Hốc chưa nứt; mảnh đầu và mảnh Dụng |
| 10 · Hậu ký | N61 | Hồi Giáp, Lập Xuân |

**Cửa riêng (đề xuất, cần duyệt).** Cùng bộ máy, ngày thật, việc thật. Lưu ở một khóa riêng của nguyên mẫu. Có nút "Trả xương về đất" xóa toàn bộ và nút xuất. Nếu bắt đầu trong tuần này, Bốc Tuần đầu là **Quý Hợi 15/12**, kế tiếp **Quý Dậu 25/12**.

### 4.3 Phạm vi
| Trong | Ngoài |
|---|---|
| Cảnh Cốt Đài MD3a.2, Thiên Bàn có hốc, chấm chu sa, chấm tro; xà bảy móc | Chiến đấu, cơ chế Cốt Binh, tu vi, phần thưởng |
| Mảnh: mặt trước, mặt sau, chữ mờ, bốn lớp sự thật, hốc ba trạng thái, mực lam, bẻ Thế, trát son, ấn Dụng | Bản lưu chính, schema, nghi thức v2, phiên tập trung của game chính |
| Lệ (đoán theo chữ, người chơi giữ hoặc hất); mai tuần 10 ô; bả cốt chí và chỉ đỏ | Nhạc nền, Hoán Cốt |
| Quy Lão: các tư thế theo giờ, luật lời (lint ba thì), chế độ Đầy đủ / Im lặng | 12 biểu tượng thời thần (dùng chữ) |
| Cốt Kinh: thẻ I–VII, Phục, Chỉ; ba mặt; Thử; Nghiệm | Thẻ Phàm, Thị |
| Lịch can chi, tuần, Đông chí, Lập Xuân tính bằng hàm | Âm thanh, trừ khi có bản thu CC0 được người chơi nghe duyệt |

### 4.4 Cô lập
- Lối vào `?khac=5`: thêm một nhánh trong `ui/boot.js` như bốn nguyên mẫu trước. `?khac=3` và `?khac=4` giữ nguyên làm đối chứng.
- Mã mới trong `game/lab01/` (lịch, mô hình mảnh, suy ra dấu, luật lời Quy Lão, Cốt Kinh, dữ liệu mẫu; không phụ thuộc DOM) và `ui/cot-dai/lab01/`. Chỉ *nhập* các mô-đun cảnh đã nghiệm thu, không sửa chúng.
- Cửa Hạ không đọc, không ghi bất kỳ khóa lưu nào. Cửa riêng chỉ dùng một khóa riêng có phiên bản và kiểm dữ liệu; không đọc khóa bản lưu chính, khóa nghi thức v2 hay khóa giao diện MD3a.3.
- Kiểm thử mới trong `tests/lab01.test.js`.

### 4.5 Dữ liệu mẫu
Chuyển `LAB01_BA_MUOI_NGAY.md` §4–7 thành một mô-đun dữ liệu. Tên ngày, thứ, ngày Quý, tiết khí **không lưu** mà tính; kiểm thử đối chiếu bảng §2 của tài liệu mô phỏng. Các ngày không mở (N07, N14, N18, N19, N22, N24, N26) không có bản ghi nào.

### 4.6 Tiêu chí nghiệm thu
**Cổng bảo toàn** (Claude kiểm, báo cáo bằng chứng riêng cho logic, DOM, Canvas, trình duyệt):
| ID | Đạt khi |
|---|---|
| B1 | Không khóa lưu nào ngoài khóa riêng của Lab01 bị đọc hay ghi (kiểm bằng test theo dõi bộ nhớ) |
| B2 | Không tệp nào của `?khac=3`, `?khac=4` và tài sản đã nghiệm thu bị sửa |
| B3 | `npm test` xanh, gồm kiểm thử Lab01 |
| B4 | Lint lời Quy Lão: không câu "sẽ" về đời người chơi; ≤ 1 câu tự nói mỗi ngày; im lặng sau Quả; câu có biến phải đủ dữ liệu, không thì im |
| B5 | Mọi dấu chạm vào đều hiện dữ kiện nguyên văn; không dấu nào nối hốc với kết quả khi hốc *không rõ*; vệt Thế không tự gãy |
| B6 | Lịch: kiểm can chi, ngày Quý, Đông chí 22/12/2026, Lập Xuân 04/02/2027 |

**Cổng trải nghiệm** (người chơi chấm Tốt / Khá / Chưa đạt / Chưa đánh giá):
| ID | Câu hỏi |
|---|---|
| E1 | Sau cảnh 1, có muốn thử với việc thật của mình không? |
| E2 | Chữ mờ ở mặt sau: gợi tò mò hay giống ô biểu mẫu? So với Gieo của MD3a.3 thì sao? |
| E3 | Cảnh 6 (đêm sốt): có dấu nào nói thay mình, hoặc giấu mình không? |
| E4 | Thế giới có "biết nhiều" mà mình không phải làm nhiều không? Các cử chỉ tùy chọn có làm rối không? |
| E5 | Quy Lão có sống không? (giấc ngủ giờ Tý, vệt nước, hốc chưa nứt) |
| E6 | Có lúc nào muốn đọc Cốt Kinh không? Thẻ nào nghe như bài giảng? |
| E7 | Cảnh 7–9: có cảm giác việc thật đã thành tu luyện không? |
| E8 | Khắc một lời dưới 30 giây; trọn Cửa Hạ dưới 20 phút |
| E9 | Mỹ thuật có giữ được chuẩn MD3a.2 không? |
| E10 | Nếu là người chơi thật, muốn mở lại vào ngày Quý tới không? |

### 4.7 Hai điểm dừng trong một phiên
- **Mốc A:** bộ máy + cảnh 1–6 + Cửa riêng (nếu duyệt). Đủ để chấm E1–E6, E8.
- **Mốc B:** cảnh 7–10. Đủ để chấm E7, E10.
Nếu phiên thiếu hạn mức, dừng ở Mốc A, bàn giao đủ để chơi được.

### 4.8 Rủi ro
- Quy Lão tạm (chưa có tài sản thật) có thể khiến E5 chỉ chấm được *hành vi*, không chấm được hình.
- Lời mẫu của Hạ có thể làm người chơi cảm thấy đang đọc truyện của người khác. Cho sửa lời ở mọi cảnh để giảm khoảng cách.
- Bản dựng canvas của bả cốt giữa hiện chưa nhận albedo (theo manifest). Chữ khắc, chu sa, mực, mực lam phải vẽ chồng mà vẫn đọc được ở khung hẹp 390 px.
- Không lấy kết quả CPU SwiftShader làm số đo hiệu năng máy thật.

---

## 5. Tài sản số thật sự cần và phân công

| # | Tài sản | Hiện trạng | Cho Lab01 | Người làm |
|---|---|---|---|---|
| 1 | Cảnh Cốt Đài MD3a.2 (`nen-xa`, `nen-gan`, `san-da`, `dai`, `thien-ban`, `xa`) | Có, đã nghiệm thu | Dùng nguyên | Claude ghép |
| 2 | Bả cốt giữa (`xuong-albedo`, `xuong-cao`) và trình dựng | Có | Mảnh đang cầm | Claude |
| 3 | Nguyên Cốt 01–07 | Có | Móc ngày, Lệ, Bốc Tuần | Claude |
| 4 | Cốt Văn: Mệnh Ấn, Hành Văn, Chân Văn, Linh Văn, Vân Nghỉ | Có | Bốn lớp sự thật, nghỉ, Dụng | Claude |
| 5 | **Quy Lão**: sáu tư thế cùng tỷ lệ, cùng ánh sáng trung tính; vệt nước | **Thiếu** (SVG tạm, Chưa đạt) | Cần cho E5; tạm thời dùng hình thay thế | **ChatGPT** vẽ gốc; Claude kiểm alpha, neo, sắc giờ |
| 6 | Mai tuần (mai lớn mười ô) | Thiếu | Nên có; tạm xếp Nguyên Cốt quanh đài | ChatGPT |
| 7 | Bả cốt chí đứng sau đài | Thiếu | Tạm: bả cốt giữa thu nhỏ, sắc lạnh | ChatGPT (sau) |
| 8 | Bó thẻ Cốt Kinh (dây chặt, dây lỏng), một thẻ ba mặt, bốn ấn | Thiếu | Nên có; tạm: thẻ ngà dựng bằng CSS | ChatGPT |
| 9 | Bộ con chữ Hán Noto Serif CJK, khoảng 50 chữ (卜 兆 幾 例 勢 旬 甲 骨 止 復 驗 史 解 話 用 命…) | Thiếu (chỉ có Noto Serif Việt/Latin) | Cần | Claude tạo bộ con, ghi giấy phép OFL |
| 10 | Âm thu thật: mõ, tách, chấm son, mài mực, ting, khánh đá | Thiếu | Tắt mặc định; thêm khi có bản CC0 rõ giấy phép | Claude tìm, ghi `ASSET_LICENSES.md`; người chơi nghe duyệt |
| 11 | Dữ liệu mẫu Hạ | Có ở dạng tài liệu | Cần | Claude |
| 12 | Lời: năm chữ mờ, lời Quy Lão v3, thẻ rút gọn và mặt Nghiệm | Bản thảo (tài liệu này, `COT_KINH.md`, `CHIEM_TU_MAU.md`) | Cần | Claude viết; ChatGPT đọc to, phản biện |
| 13 | Đối chiếu nguồn \* cho các thẻ dùng trong Lab01 | Chưa | Bắt buộc trước khi gắn ấn Sử | Claude tra; ChatGPT đối chiếu độc lập |
| 14 | 12 biểu tượng thời thần | Thiếu | Không cần (dùng chữ) | ChatGPT, sau |
| 15 | Ba khung hình chủ đạo (T8) | Thiếu | Không cần. Đổi brief "Thế gãy" thành "Ai bẻ Thế": vệt tro nguyên vẹn bên cạnh vết nứt chu sa, và một phiên bản có chỗ gãy viền mực lam | ChatGPT, sau |

**Brief Quy Lão cho ChatGPT.** Rùa cổ, chuẩn bán hiện thực 2.5D của MD3a.2 (ngà, ngọc, đồng cổ), không ma quái, không phát sáng. Mai phủ những vết 卜 cũ đã mờ, đan như vân đá; **một hốc bầu dục chưa xém** nằm lẫn trong đó, chỉ thấy khi nhìn kỹ. Mắt già, ấm, hơi hóm. Sáu tư thế cùng tỷ lệ, cùng ánh sáng trung tính (để tô theo giờ), nền trong suốt, neo giữa đáy: (1) ngủ dưới nước, chỉ thấy mép mai và bọt; (2) ngủ trên đá, đầu rụt; (3) ngóc đầu nhìn; (4) rụt nửa cổ (im lặng sau Quả); (5) phơi nắng, duỗi cổ; (6) kể chuyện, mắt khép. Thêm một vệt nước trên đá. Giữ ảnh gốc nguyên bản như thư mục `originals` của MD3a.2.

**Việc của ChatGPT ngoài mỹ thuật**
1. **Người chơi giả lập thứ hai, viết độc lập:** một người khó tính hơn Hạ (làm ca không đều, đang mệt mỏi kéo dài, ít viết, dễ cảm thấy bị chấm điểm). Cho đi qua luật v3, tìm chỗ gãy. Đây là cách sửa thiên vị lớn nhất của Lab 01.
2. **Một câu phản biện:** *"Có dấu nào trên xương đang nói thay người chơi, hoặc đang giấu người chơi không?"*, áp riêng vào bảng §2.5 và ấn Dụng.
3. **Đọc to** năm chữ mờ (§1.B) và các lời Quy Lão của mô phỏng; đánh dấu câu nào giống biểu mẫu, câu nào giống lời trách.
4. **Đối chiếu độc lập** các nguồn còn dấu \*.

**Việc của Claude:** sau khi được duyệt, làm Lab01 trong một phiên với hai điểm dừng; tra nguồn cho thẻ trước khi gắn ấn Sử; tạo bộ con font; tìm âm CC0; kiểm tài sản ChatGPT ở cấp tệp mà không chuẩn hóa làm mất chất ảnh gốc.
**Việc của người chơi:** quyết §6; chơi Cửa Hạ nguyên trạng trước khi yêu cầu chỉnh; nếu duyệt Cửa riêng, dùng qua ít nhất một ngày Quý.

---

## 6. Cần người chơi quyết định

| # | Quyết định | Đề xuất của Claude |
|---|---|---|
| 1 | **Sàn cố định, trần mở** thay cho "ba chạm cố định mãi mãi" | Đồng ý |
| 2 | **Mỗi lời một mảnh, mỗi ngày một móc** (tối đa ba mảnh một móc; nhiều hơn thì dùng mai tuần) | Đồng ý |
| 3 | **Dự liệu từ ngày đầu**, dạng chữ mờ trên xương, không chờ lần Khác | Đồng ý; nghiệm thu đối chiếu trực tiếp với Gieo của MD3a.3 (E2) |
| 4 | **Game không tự vẽ Thế gãy.** Chỉ người chơi bẻ, viền mực lam. Phương án khác: không có bẻ, vệt tro luôn nguyên | Có bẻ: giữ được niềm vui *ting* mà không nói dối |
| 5 | **Nhịp đọc:** Bốc Tuần mười ngày theo can chi, bảy móc là những ngày gần nhất. Phương án khác: tuần bảy ngày theo lịch làm việc | Mười ngày, vì Bốc Tuần là để đọc, không để xếp lịch làm việc. Nhưng đây là điều dễ cảm nhận nhất khi dùng thật; nên để Cửa riêng trả lời |
| 6 | **Quy Lão:** lai lịch hốc chưa nứt; ông ngủ theo giờ thật kể cả khi người chơi mở; "lời một lần, dấu mãi mãi" | Đồng ý |
| 7 | **Cốt Kinh ba mặt** (thêm Nghiệm), nút Thử, thẻ ẩn Phục, mặt Văn dưới 90 chữ | Đồng ý |
| 8 | **Hướng dài hạn** Dụng → binh và Thế/Cơ/Lệ thành nhãn quan chiến đấu: chỉ ghi làm hướng, duyệt riêng ở Bước 3 | Ghi làm hướng |
| 9 | **Nguyên mẫu:** Cửa Hạ (bắt buộc) + Cửa riêng (tùy chọn); lối vào `?khac=5`; làm ngay với Quy Lão tạm, hay chờ tài sản của ChatGPT | Làm cả hai cửa; không chờ tài sản, đến đâu thay đến đó |
| 10 | **Xóa dữ liệu ở Cửa riêng:** "trả về đất" xóa trọn mảnh, không để dấu | Đồng ý |

---

## 7. Nguồn mới dùng trong vòng này
- [Thật] O'Keefe, P. A., Dweck, C. S., & Walton, G. M. (2018). Implicit theories of interest: Finding your passion or developing it? *Psychological Science*, 29(10), 1653–1664. ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6180666), [Stanford](https://news.stanford.edu/stories/2018/06/find-passion-may-bad-advice))
- [Thật] Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed. *European Journal of Social Psychology*, 40, 998–1009: 96 người, 12 tuần; bỏ lỡ một lần không ảnh hưởng đáng kể. [Thật\*] trung vị 66 ngày, chưa đối chiếu toàn văn. ([Surrey](https://openresearch.surrey.ac.uk/esploro/outputs/99783513802346), [BPS](https://bps.org.uk/research-digest/how-form-habit))
- [Thật] Mitchell, D. J., Russo, J. E., & Pennington, N. (1989). Back to the future: Temporal perspective in the explanation of events. *Journal of Behavioral Decision Making*, 2(1), 25–38. Chỉ dùng khái niệm; **không** dùng con số "30%" vì chưa đối chiếu được. ([DOI](https://colab.ws/articles/10.1002%2Fbdm.3960020103))
- [Thật] *Chu Dịch*, quẻ Phục: 「反復其道，七日來復，利有攸往」; Thoán: 「七日來復，天行也」; Tượng: 「先王以至日閉關」. Quẻ Phục gắn với Đông chí (nhất dương lai phục). [Thật\*] phần sau của lời Tượng 「商旅不行，后不省方」 cần đối chiếu bản in. ([CSSN](https://www.cssn.cn/zx/zx_rdkx/202312/t20231222_5720551.shtml), [Lâm Quế Trăn](https://www.rujiazg.com/article/17857))
- [Thật, tính trong phiên] Can chi theo mốc 01/01/2000 = Mậu Ngọ. Đông chí 22/12/2026 03:49, Lập Xuân 04/02/2027 08:43 (giờ Việt Nam), tính kinh độ Mặt Trời bằng công thức độ chính xác thấp của Meeus; sai số vài phút, không ảnh hưởng ngày.
- [Thật] `game/cot-dai.js` (MD3a.3): `OBSTACLES`, `ANSWERS`, `VERDICTS` là bằng chứng cho phản biện B.
