# GP02 · Thiên Địa Khả Ngộ — Phản biện, phương án đối chứng và thiết kế chọn

> Nhánh `research/gp02-thien-dia-kha-ngo`, tách từ `research/gp01-sinh-menh`. GR01, GR02, Character Quality Master và GP01 giữ nguyên trạng: GP02 chỉ **đọc** `gr02-vertical-slice/labs/shared/*` (luật, âm thanh, khung phòng thử), không sửa một dòng nào.
> Phạm vi: chỉ cơ chế Hợp Hưởng trên **một gờ đá của Vách Thợ**, cùng Lạc Nhi và Thạch Tam. Không mở rộng Vãn Thanh Cốc. Không đụng mỹ thuật, rig, công nghệ sản xuất.
> Mọi con số dưới đây là mô phỏng hoặc kiểm chứng máy (xem [BAO_CAO_KIEM_THU.md](BAO_CAO_KIEM_THU.md)). **Chưa có người thật chơi.** Không câu nào ở đây khẳng định người chơi sẽ thích.

---

## 1. Phản biện Hợp Hưởng GR02

Tôi đặt Hợp Hưởng GR02 (Lab 05/06, `hophuong.js`) lên cùng gờ đá và cùng lớp hình với GP02 (chế độ **Đối chứng** trong Master Lab), rồi đo bằng `tools/mo-phong.mjs`.

| Câu hỏi | Trả lời | Bằng chứng |
| --- | --- | --- |
| **Tự hiểu luật mà không đọc hướng dẫn dài?** | **Luật Trễ: có khả năng.** Phiến dạy học, mống mắt và việc nghe chính tiếng mình về đều tốt. **Luật Hợp: chưa biết.** Bước nhảy "gửi phiến dài trước" chỉ có hai manh mối môi trường. Với F2 (mặc định đề xuất), mống mắt chỉ hiện khi giữ Nghe; người không biết giữ Nghe gần như không có công cụ để lập kế hoạch. | Phân tích. Cần người thật. |
| **Có quá phụ thuộc tốc độ phản xạ?** | **Không phải phản xạ, mà là canh khoảng.** Người chơi phải tự đếm 3 nhịp rồi 2 nhịp, sai không quá 0,35 s. Thành công phụ thuộc mạnh vào độ chính xác đếm thời gian của từng người. | Hợp ba tiếng khi sai số đếm w = 3 % / 6 % / 10 % / 15 %: **99 % / 86 % / 54 % / 31 %** (M1). w thật của người chơi chưa đo. |
| **Sau lần hợp ba tiếng đầu, còn gì đáng khám phá?** | **Gần như không còn gì.** Cụm V chỉ có một bộ ba, một trình tự. Cụm L có hai phiến. Cụm K của Thạch Tam là của NPC. Hưởng khí lên 4 nhưng không có bốn phiến nào để người chơi hợp. Việc còn lại là Khiếu (làm nứt đá). | Duyệt mọi bộ ba × khoảng gửi trên lưới nửa nhịp: **đúng 1 bộ ba hợp được, đúng 1 trình tự** (M2). |
| **Vận dụng quy luật hay làm theo trình tự định sẵn?** | **Làm theo trình tự.** Khi đã tìm ra "8 → chờ 3 → 5 → chờ 2 → 3", lần sau chỉ là lặp lại. Không có lựa chọn nào khác để vận dụng. | M2. |
| **Bỏ tên tiên hiệp, còn thú vị không?** | Còn lại: "ba đường trễ 8, 5, 3; gửi sao cho về cùng lúc". Đó là **một phép trừ**, giải một lần. Tôi đánh giá là mỏng. | Phân tích. |
| **Bỏ phần thưởng chỉ số, còn muốn thực nghiệm?** | Hưởng khí là động cơ duy nhất để hợp thêm lần nữa. Nó còn tạo một mâu thuẫn luật: trường đá **không cho người chơi hợp quá maxK**, nhưng cho thợ hợp bốn. Luật đổi theo người gửi, trái nguyên tắc "luật không đổi để chiều kịch bản". | `hophuong.js` dòng 50–52. |

**Phát hiện thêm:** bấm bừa mỗi giây một lần trong 60 giây vẫn tạo được hợp ba tiếng ở **24 %** số lượt (M3). Người không hiểu luật vẫn có thể "trúng", và GR02 không có cách nào phân biệt hợp do hiểu với hợp do may.

**Điều đáng giữ của GR02:** Luật Trễ bất khả xâm phạm; vòng mống mắt co cùng tốc độ ("vòng bằng nhau thì về cùng lúc"); gần hợp chập chờn 6 Hz; Khiếu đỏ dần không chữ; NPC dùng chung một trường; Vãn Phổ chỉ ghi điều người chơi tự đo. GP02 giữ tất cả những điều này.

---

## 2. Ba phương án đối chứng

Cả ba dùng **cùng một lõi luật** (`lab/luat.js`), cùng gờ 16 hốc, cùng Lạc Nhi và Thạch Tam, và đều chơi được trong Master Lab (`?pa=A|B|C`).

### A · Hòa Tiếng — thực nghiệm trực tiếp theo thời gian, không canh giờ

- **Ý:** một giọt nước rơi đều mỗi nhịp. Lời người chơi cất lên trong lúc một tiếng đang ngân (giọt, tiếng về) được **neo vào đúng khoảnh khắc ấy**, như hát theo một tiếng đang vang. Bài toán đếm trở thành bài toán đếm giọt.
- **Phép thử (M1, M3):**
  - Người chơi bám theo tiếng giọt: hợp ba tiếng đạt **77 % / 73 % / 70 % / 65 %** khi w = 3–15 %. Gần như không phụ thuộc w (GR02 rơi từ 99 % xuống 31 %).
  - Có trần khoảng 75 %, vì một lời có thể bị neo nhầm vào một tiếng khác đang ngân gần đó.
  - Bấm bừa: **45 %** lượt trúng hợp ba (GR02: 24 %). Neo vào tiếng làm cả bấm bừa cũng dễ trúng.
  - Không gian lời giải không đổi so với GR02: đá cố định, vẫn một bộ ba.
- **Kết luận:** sửa được phụ thuộc canh giờ, **không** sửa được chiều sâu. Giữ "Hòa tiếng" làm tùy chọn trong Master, không làm lõi.

### B · Xếp Đá — sắp đặt và dự liệu

- **Ý:** người chơi không nói. Năm phiến đá mau nằm rời trên gờ (đá thợ bỏ lại, đúng CR01), hai giọt nước rơi theo chu kỳ 4 và 6 nhịp. Người chơi **dời đá** vào hốc dưới giọt, cạnh nhau, rồi nhìn thế giới tự chạy. Số đường vân trên mặt đá bằng D (L1: "D do mật độ vân quyết định"), nên đọc được đá bằng mắt sau khi đã đo vài phiến.
- **Phép thử (M2):** duyệt **toàn bộ 15 120 cách đặt** năm phiến vào chín hốc, chạy 60 nhịp có NPC:
  - **49 bộ phiến khác nhau** tạo được hợp ≥ 3 tiếng, trong đó **14 bộ** cho hợp ba tiếng trọn, tức mở được Đèn tai (GR02: 1 bộ).
  - Chỉ **1,6 %** cách đặt ngẫu nhiên cho hợp ba tiếng trọn, và 3,4 % cho hợp ba tiếng bất kỳ. Không thể "đặt bừa mà trúng".
  - 7,5 % cách đặt làm Lạc Nhi đổi cách chơi; 4 % tách Đá vân; 11 % tạo hợp còn tự lặp sau nhịp 40, tức một "cỗ máy" tiếng.
  - Không có thao tác theo thời gian, nên không phụ thuộc w.
- **Rủi ro:** mất khoảnh khắc thân thể "nói vào đá và nghe tiếng mình về", vốn là cách GR02 dạy Luật Trễ. Có thể trôi về cảm giác giải đố kỹ thuật.
- **Kết luận:** mạnh nhất về hiểu biết, lựa chọn và sáng tạo. **Chọn làm lõi.**

### C · Trường Sống — vận dụng GR02 trong môi trường nhiều biến số

- **Ý:** giữ nguyên điều khiển GR02 (giữ để nói, canh giờ). Thêm một dải sương trôi qua lại (L5: lời nói trong sương không vào đá), Chuông Vọng (L6: tiếng cộc trăm năm về bất chợt) và NPC dùng chung trường.
- **Phép thử (M1, M3):** cùng lời giải GOC → MAT → LUNG, bắt đầu ở thời điểm ngẫu nhiên: hợp ba tiếng chỉ còn **28 % / 23 % / 13 % / 10 %** (w = 3–15 %). Biến số môi trường chủ yếu **trừng phạt** người chơi (sương nuốt lời, tiếng khác chen vào), không tạo thêm quyết định nào ngoài "chờ sương trôi qua".
- **Kết luận:** loại làm lõi. Giữ **sương** làm biến số tùy chọn trong Master (`Sương sớm`), vì ở đó nó tương tác với hợp (hợp ba tiếng vén sương) chứ không chỉ chặn.

### Bảng tổng

| | GR02 | A Hòa Tiếng | **B Xếp Đá** | C Trường Sống |
| --- | --- | --- | --- | --- |
| Hợp ba tiếng ở w = 10 % | 54 % | 70 % (bám giọt) | **tất định** | 13 % |
| Số bộ phiến hợp ≥ 3 được (trọn) | 1 (1) | 1 (1) | **49 (14)** | 1 (1) |
| Bấm/đặt bừa trúng hợp ba trọn | (24 % trúng hợp ba) | 0 % trọn / 45 % bất kỳ* | **1,6 %** | 0 % trọn / 17 % bất kỳ* |
| Cần canh giờ | có | ít | **không** | có, nặng hơn |

\* Sau khi thêm L-Đầy (mục 3.2). Trước L-Đầy, bấm bừa trong Master cho hợp ba trọn ở 73 % số lượt.

---

## 3. Thiết kế chọn: Master = B làm lõi + lời nói + hai hệ quả suy ra

Master Lab giữ khoảnh khắc thân thể của GR02 (nói vào đá, nghe tiếng mình về) làm **bài học đầu tiên**, và lấy Xếp Đá làm **nơi vận dụng**.

### 3.1 Luật đang dùng

| Luật | Nguồn | Trong Master |
| --- | --- | --- |
| L1 Trễ | CR01, nguyên văn | `tReturn = tSend + D`. Đá bị dời, bị nứt, bị tách, nằm trong sương: D không đổi (kiểm thử 1, 5). |
| L2 Khẽ | CR01, nguyên văn | Độ lớn chỉ đổi độ trọn: r = 1 trọn, r = 2 mờ, r ≥ 3 cộc và phiến nứt. Phiến vân thì tách theo vân. |
| L3 Một Lần | CR01 | Mỗi tiếng về một lần. Không có nút phát lại. |
| L5 Sương | CR01 | Lời trong sương không vào đá. Tiếng về trong sương vẫn đúng giờ nhưng gần như không nghe. |
| L7 Hợp | CR01 | Tiếng về từ các phiến cách nhau ≤ 2 hốc, lệch ≤ 0,35 s, chồng thành một tiếng độ lớn k. |

### 3.2 Hai hệ quả suy ra — **cần chủ dự án duyệt**

| Mã | Phát biểu | Suy ra từ | Vì sao cần |
| --- | --- | --- | --- |
| **L-Lan** | Một tiếng độ lớn s lọt vào phiến cách nó d hốc với độ lớn s − d. Lời khẽ chỉ vào phiến được nói vào. Tiếng về lẻ (s = 1) chỉ để nghe. **Một lần hợp k ≥ 2 đủ lớn để lọt sang phiến bên cạnh.** | "Đá minh thạch giữ mọi âm thanh" (handover §1) + Toái Chung Dạ "tiếng sập lọt vào mọi phiến" (L6). | Biến một lần hợp thành **nguồn tiếng mới**: hợp nối hợp, tiếng chuyền qua nhiều phiến. Đây là nguồn chiều sâu lớn nhất. Bỏ L-Lan, số lượt bấm bừa trúng hợp ba giảm từ 85 % xuống 59 %, nhưng chuỗi chuyền mất. |
| **L-Đầy** | Một phiến đang giữ một tiếng mà nhận thêm tiếng khác thì mọi tiếng trong nó về **mờ**. | L2 đọc lại của CR01: "tiếng to thì đá giữ được càng ít". | Tách **ồn** khỏi **hiểu**. Bấm bừa vẫn có thể tạo hợp, nhưng là hợp **đục** (ngân rè, không mở Đèn tai). Hợp ba tiếng trọn do bấm bừa giảm từ 73 % xuống **1 %** (M3). Thêm một đánh đổi tự nhiên: phiến dài đặt dưới giọt nhanh thì luôn đục. |

Hai quy ước nhỏ nữa, cũng cần duyệt: **Gộp** (hai tiếng vào cùng phiến ở cùng một khoảnh khắc là một tiếng, độ lớn cộng lại; nhờ vậy số tiếng bị chặn trên, kiểm thử 13: tối đa dưới 80 tiếng sau 200 thế × 300 nhịp) và **mảnh tách nằm vào hốc trống bên cạnh** (nếu không có hốc trống thì phiến nứt).

### 3.3 Bỏ khỏi Master

- **maxK / Hưởng khí như trần hợp.** Đá không biết ai gửi. Nếu cần một chỉ số tu luyện thân đo được, tôi đề xuất đo **điều người chơi đã làm được** (ví dụ "đã hợp bốn tiếng trọn") thay vì chặn vật lý. Đây là câu hỏi mở Q3 trong báo cáo.
- **Nhãn cụm (V, L, K).** Hợp do vị trí quyết định (≤ 2 hốc), không do nhãn. Nhờ vậy người chơi tạo được cụm của riêng mình.

---

## 4. Chiều sâu của Hợp Hưởng (mục V của nhiệm vụ)

Mọi mục dưới đây đến từ Luật Trễ + Hợp cùng hai hệ quả suy ra. Không có hệ thống mới nào khác.

| Yêu cầu | Trong Master | Bằng chứng |
| --- | --- | --- |
| **Nhiều lời giải hợp lệ** | Chỉ bằng cách dời đá: 49 bộ phiến tạo hợp ≥ 3, 14 bộ mở Đèn tai; cộng thêm lời nói. Ba con đường tới Đèn tai đã kiểm chứng: (1) **nói** Đá bạc → Đá mắt → Đá vân, như GR02 (nhịp 26); (2) **chỉ dời đá, mượn giọt nước và Lạc Nhi**: Đá vân hốc 4 dưới giọt G1, Đá mắt hốc 6 dưới G2, Đá bạc hốc 3. Hai giọt cho Đá vân và Đá mắt hợp mỗi 12 nhịp; hợp ấy chuyền sang Đá bạc; Lạc Nhi nghe thấy và đổi cách chơi; ở nhịp 38 Đá bạc về cùng lúc với hai câu của cô bé, cả ba trọn; (3) **một chuỗi chuyền khác**: Đá lưng hốc 2, Đá vân hốc 4, Gốc sung hốc 5, Đá mắt hốc 6: hợp của Lạc Nhi chuyền vào Đá lưng, hợp của hai giọt chuyền vào Gốc sung, và ở nhịp 52 Gốc sung, Đá vân, Đá lưng về cùng lúc. | M2 (`viDuHop3Tron`), kịch bản 3 |
| **Tự thử nghiệm** | Giọt nước theo chu kỳ biến gờ đá thành một bàn thí nghiệm lặp lại được. Đặt lại miễn phí. Vãn Phổ ghi độ trễ tự đo và từng lần hợp (thời điểm, phiến). | Kịch bản 1, 2 |
| **Bất ngờ nhưng nhất quán** | (a) Hai mảnh của một phiến bị tách **luôn về cùng lúc** (L1: mảnh giữ D). (b) Đá đặt gần chỗ thợ đục bắt được nhịp của Thạch Tam. (c) Hợp ở hốc 4–6 lọt sang Gốc sung, tám nhịp sau Gốc sung hợp với Đá lưng. (d) Nói hai lần vào một phiến thì cả hai lời về đục. | Kịch bản 6; mô phỏng nhanh |
| **Kết hợp hiện tượng** | Giọt + chuyền + nhịp thợ + sương: hợp ba tiếng vén sương 3 nhịp, hợp bốn tiếng vén 6 nhịp, và trong lúc sương vén, lời mới vào được đá. | Kiểm thử 7 |
| **Đánh đổi khi dùng sức mạnh** | Khiếu: một tiếng hét vào nhiều phiến cùng lúc (r = 3, 2, 1), **đổi lại** phiến bị hét vào nứt vĩnh viễn và không bao giờ còn dùng được cho Thính. Hợp bốn tiếng làm phiến kề nứt. Phiến dài dưới giọt nhanh luôn đục. Tiếng chuyền có thể làm đục kế hoạch khác của chính mình. | Kiểm thử 5, 6; kịch bản 5 |
| **Khiếu và Thính khác nhau** | **Khiếu** = độ lớn: tách, nứt, vén sương lâu, làm Thạch Tam dừng tay. **Thính** = hợp ba tiếng mà mọi tiếng đều trọn: mở **Đèn tai** 8 nhịp, nghe được lớp tiếng đang nằm trong đá, kể cả lời Lạc Nhi vừa thì thầm vào phiến của mình. Hai dụng của một đạo, đúng bảng CR01 §2.3. | Kiểm thử 8; kịch bản 3, 5 |
| **Thay đổi quan sát được trong thế giới** | Vết nứt, mảnh tách, sương vén, bụi trong nắng bừng lên, Thạch Tam dừng tay, Lạc Nhi đổi cách chơi rồi cười. | Kịch bản 2, 5 |

**Giới hạn, tôi chấp nhận:** gờ có 9 hốc và 5 phiến rời. Đây là một bàn thí nghiệm hữu hạn, không phải hệ thống để chơi mãi. Nó khớp với kết luận CR01: Vãn Thanh Cốc là **một chương hữu hạn**, và "bãi đá mau" là một nhạc cụ tĩnh để quay lại khi muốn. Tôi không biết bàn này giữ được người chơi bao lâu; chỉ người thật trả lời được.

---

## 5. Khoảnh khắc lĩnh ngộ (mục VI)

Đã dựng trong Master; video `evidence/02-hop-dau-tien.mp4` (người chơi dời Đá mắt xuống dưới giọt G2; tám nhịp sau, Đá mắt và Đá lưng về cùng lúc).

| Kênh | Lần hợp đầu tiên do người chơi gây ra | Các lần sau |
| --- | --- | --- |
| **Trước khoảnh khắc** | Không có gì báo trước. Thế giới không biết người chơi sắp "đúng". | Như vậy |
| **Âm thanh** | Hai tiếng về chồng thành một, kèm một âm trầm chỉ hợp mới có, ngân dài hơn tiếng về lẻ. Hợp đục thì rè và ngắn. | Như vậy |
| **Ánh sáng** | Các phiến thành viên ấm lên rồi nguội trong khoảng 4,5 s. Một vùng sáng mềm mở quanh tâm hợp; với k ≥ 3 có sợi khí bốc lên. | Như vậy |
| **Chuyển động** | Bụi trong cột nắng bừng lên rồi lắng. Với k ≥ 3, cảnh rung rất nhẹ (tắt khi giảm chuyển động). | Như vậy |
| **Rung** | `navigator.vibrate` 12 ms (k = 2), 14–50–22 ms (k = 3). iOS Safari không hỗ trợ. | Như vậy |
| **Khoảng lặng** | Sau khoảnh khắc, gió hạ xuống trong **3,2 s**. Thế giới lắng nghe cùng người chơi. | 1,2 s, để không thành "nhạc thưởng" |
| **Phản ứng môi trường** | Hợp lọt sang phiến kề (nếu có), thấy bằng gợn sáng dưới chân đá. | Như vậy |
| **NPC** | **Lạc Nhi quay đầu nhìn.** Lượt sau cô bé đổi thứ tự (gửi phiến dài trước) và lần đầu tiên hai câu của cô về cùng lúc; cô bé cười. Không ai nói một lời. Thạch Tam chỉ dừng tay khi có Khiếu hoặc đá tách. | Lạc Nhi chỉ nghiêng đầu |
| **Chữ** | Chỉ phụ đề mô tả âm thanh cho người tắt tiếng ("hai tiếng làm một — đá ngân"). Không có "+1", không lời khen, không câu nào nói người chơi đã hiểu. Vãn Phổ ghi một sự kiện: *"nhịp 8 · Đá mắt, Đá lưng · 2 tiếng về cùng lúc"*. | Như vậy |

**Nhìn thẳng vào giới hạn:** khoảnh khắc ở đây là hình khối tạm và âm tổng hợp của GR02. Nó chứng minh **cấu trúc** (thứ tự kênh, khoảng lặng, phản ứng NPC đến từ luật), chưa chứng minh **cảm xúc**. Lạc Nhi học từ người chơi là một lựa chọn kể chuyện tôi đề xuất; nó cần chủ dự án duyệt vì chạm vào nhân vật của CR01.

---

## 6. Điều không làm

- Không thêm công pháp, không thêm vùng, không thêm vật phẩm.
- Không sửa `hophuong.js`, Lab 05/06 hay bất cứ tệp nào của GR01, GR02, GP01.
- Không đụng mỹ thuật thật: Lạc Nhi và Thạch Tam trong Master là khối dáng để thử tư thế phản ứng.
