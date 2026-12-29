# Hợp đồng kiểm định

**Khóa ngày 29/12/2026, trước khi viết động cơ.** Sai khác về sau ghi ở cuối tệp, không sửa phần trên.

## Luận đề

> Người chơi không cần kể thêm. Dòng chữ họ đã ghi, ngày họ định làm và thứ họ sắp buông đã đủ để Thiên Mệnh thỉnh thoảng nói được một câu đúng lúc, và biết im trong những lúc còn lại.

Luận đề sai nếu các ngưỡng dưới đây trượt.

## Đối chứng

- **Không gợi ý.**
- **Nhắc hạn:** nhắc việc còn từ hai ngày trở xuống tới hạn. Đây là thứ mọi ứng dụng đều có.
- **Trợ lý AI** đọc cùng cuốn sổ, cùng quyền im lặng.
- **Có và không có** phần Thế Cơ, trên cùng một thế giới mô phỏng.

## Ngưỡng

| Mã | Câu hỏi | Đạt khi |
|---|---|---|
| K1 | Đọc tên việc có biết việc nào phải đợi người khác không? | Trên tên việc do tác nhân khác viết, chưa thấy trước: trong các việc máy cho là *chắc*, đúng ≥ 85%; bắt được ≥ 60% |
| K2 | Câu nói ra có đáng nói không? | Trên cảnh sổ do tác nhân khác viết: ≥ 70% câu được giám khảo mù cho là nên nói, và hơn *Nhắc hạn* ≥ 20 điểm |
| K3 | Biết im không? | Ở cảnh người viết cho là không có gì đáng nói: lên tiếng ≤ 15% |
| K4 | Có đổi được kết cục không? | Mô phỏng nhiều tuần: số việc hỏng vì đợi người giảm ≥ 25% so với *Nhắc hạn*, với số lần lên tiếng không nhiều hơn. Người vốn đã sắp tốt: không hại, ≤ 1 câu mỗi 14 ngày |
| K5 | Có thành gánh nặng không? | ≤ 3 câu mỗi tuần, ≤ 1 câu hỏi mỗi 10 ngày, không thêm màn hình, không thêm ô nhập |
| K6 | Chạy thật không? | Chạy trên bản lưu v2, có và không có Dòng ngày; 2.000 trạng thái ngẫu nhiên không lỗi; 200 việc dưới 30 ms; không sửa bản lưu, không đọc nhật ký, không gọi mạng; tắt AI vẫn đủ mọi năng lực Tầng 1 |
| K7 | Có giọng riêng không? | Người phê bình đọc 12 câu: không quá 2 câu bị coi là rỗng, máy móc hoặc lên lớp |

**Luật cắt.** Con mắt nào có tỉ lệ câu đáng nói dưới 60% thì bị bỏ khỏi bản giao, không sửa cho vừa bài kiểm.

**Trung thực.** Người viết cảnh, người chấm đều là mô hình AI. Kết quả chỉ nói ý này đáng đem thử với người, không nói nó giúp được ai.

## Sai khác

**S1 · Bản 1 trượt (29/12/2026).** Động cơ khóa ở `73c3120`, sau đó mới mở bộ đề A–D (mã băm trong `lab/the-co-ii/eval/de-mu.sha256`).
- K1: khi nói *chắc* thì đúng 44/51 (86%, đạt), nhưng chỉ bắt được 44/93 (47%, **trượt** ngưỡng 60%).
- Cảnh: lên tiếng ở 4/28 cảnh nên im (14%, đạt sát ngưỡng). Trong 32 cảnh nên nói, chỉ khoảng 5 câu trúng ý.
- Con mắt *Đợi*, đoán người khác mất bao lâu từ tên việc, trúng khoảng 1 trên 5 câu. **Bỏ theo luật cắt.**
- Bộ đề cho thấy lý do: 30/32 điều đáng nói chỉ vào từ hai dòng trở lên. Người viết đề gần như không đoán, họ nối những gì người ta đã tự ghi.

**S2 · Bản 2 là động cơ khác, không phải bản 1 chỉnh ngưỡng.** Không đoán thời gian, không hỏi. Bộ A–D trở thành bộ học nên mọi điểm số trên đó **không được tính**. Bản 2 khóa bằng một commit, rồi mới giao người khác viết bộ mù E–H. Các ngưỡng K2–K7 giữ nguyên.
- K1 không còn áp dụng cho bản 2 vì nó không phân loại "đợi người". Kết quả K1 vẫn là *trượt*.
- K4 vẫn chạy, kể cả khi thiết kế mới có thể không đạt.
- Thêm phép đo mới: sổ thường ngày do người viết không biết mục đích, chạy từng ngày, để đo số lần lên tiếng ngoài đời hơn là trong đề.

**S3 · Bản 2 và bản 3 trượt (29/12/2026).** Bản 3 khóa ở `9530020`. Hai giám khảo mù chấm 72 câu trộn kín nguồn (`eval/khoa-cham.json`, `gk1.json`, `gk2.json`; đồng ý nhau 92%, kappa 0,83).

| Nguồn | Số câu | Giám khảo 1 cho đáng nói | Giám khảo 2 |
|---|---|---|---|
| Luật bản 3 | 14 | 4 (29%) | 4 (29%) |
| Nhắc hạn | 18 | 0 | 1 |
| AI nhỏ đọc sổ | 19 | 17 (89%) | 18 (95%) |
| AI lớn đọc sổ | 21 | 21 (100%) | 21 (100%) |

- K2: hơn nhắc hạn trên 20 điểm nhưng không tới 70%. **Trượt.**
- K7: 13/14 câu bị coi là máy móc, rỗng hoặc lên lớp. **Trượt nặng.**
- K3 trên cảnh E–F: 0/15 lần lỡ lời. Đạt, nhưng chỉ vì gần như không nói: 3/15 cảnh nên nói.
- K4: ở tỉ lệ dòng có ghi khoảng chờ gần với sổ thật (0 đến 10%), số việc hỏng giảm 0 đến 4%. **Trượt.**
- **Luật cắt:** *Chảy* 0/6, *Cửa* 0/2, *Thiếu* 0/1, *Viết lại* 0–1/1 đều bỏ. *Khoảng, Sau, Bỏ, Hẹn, Gặp, Đè, Dồn, Sát* không lên tiếng lần nào trên bộ mới nên không có bằng chứng; bỏ luôn, vì cùng họ với *Cửa*, con mắt đúng trên bộ học mà sai 2/2 trên bộ mới. *Nhịp* được 4/4 và 3/4: giữ.
- Ba bản liền cùng hỏng một chỗ: muốn nối hai dòng thì phải hiểu nghĩa, mà luật chỉ nhìn được mặt chữ. Dừng hướng này, không làm bản luật thứ tư.

**Bản 4, khóa trước khi viết bộ đề K–L.**
- Phần đứng một mình chỉ còn hai con mắt không cần hiểu nghĩa: *Đà* (kế thừa Nhịp, nay nói kết cục nếu cứ thế này) và *Lỡ* (sát hạn mà ngày tự định đã trôi qua). *Lỡ* rút ra từ năm câu AI nói trên sổ đời thường, nên G–J là bộ học của nó.
- Phần nối các dòng chỉ thuộc tầng AI, qua bộ soát. Bộ soát được sửa vì đã bỏ oan F07 (mùng 1 Tết) và E03 (ngày suy ra được, kèm đúng thứ).
- Đối chứng mới, quan trọng nhất: **cùng một mô hình, có và không có cách nhìn Thế Cơ trong lời mời.**

| Mã | Đạt khi, trên K (cảnh) và L (sổ đời thường), hai giám khảo mù |
|---|---|
| M1 | Phần đứng một mình: ≥ 70% câu đáng nói theo từng giám khảo, hơn nhắc hạn ≥ 20 điểm |
| M2 | AI có Thế Cơ, sau bộ soát: ≥ 70% câu đáng nói; lỡ lời ≤ 15% cảnh nên im; trúng ≥ 60% cảnh nên nói |
| M3 | Cách nhìn Thế Cơ có ích thật: số câu đáng trừ số câu thừa hoặc sai cao hơn cùng mô hình với lời mời thường. Không cao hơn thì ghi là không có ích, dùng lời mời thường |
| M4 | Giọng: ≤ 2/12 câu bị cả hai giám khảo coi là máy móc, rỗng hoặc lên lớp, tính riêng phần đứng một mình và phần AI |

**S4 · Bản 4 trên bộ mù K–L (29/12/2026).** Khóa ở `22180a0`; sau đó, trước khi mở đề, chỉ đổi nhãn một nút. Người viết đề là mô hình khác với AI lớn được thử. 138 câu, hai giám khảo mù, đồng ý nhau 96%, kappa 0,92.

| Mã | Kết quả | |
|---|---|---|
| M1 | Phần đứng một mình 24/26 câu đáng nói theo cả hai giám khảo (92%); nhắc hạn 4/23 (17%). *Lỡ* 21/21, *Đà* 3/5 | **Đạt** |
| M2 | AI có Thế Cơ: 11/11 (lớn) và 8/8 (nhỏ) câu đáng nói; lỡ lời 0/12; trúng 11/12 và 8/12 | **Đạt** |
| M3 | AI lớn: phần hơn 11 so với 30 và 24 của lời mời thường. **Trượt.** AI nhỏ: 8 so với −20 và −16. **Đạt** | **Trượt ở mô hình mạnh** |
| M4 | Phần đứng một mình: 5/26 câu bị cả hai chê giọng (19%, ngưỡng 17%). **Trượt sát.** AI: 0/11, 1/8, và 0/30 với lời mời thường. Đạt | **Nửa đạt** |

- Theo M3, lời mời mặc định nay là lời mời thường; ba câu tự hỏi chỉ dành cho mô hình nhỏ.
- *Đà* đứng đúng ngưỡng cắt 60% với năm câu. Hai câu sai đều do làm tròn "mỗi ngày 1" khi chỉ cần hai ngày một. Đã sửa và có kiểm thử riêng. Giữ, nhưng bằng chứng còn mỏng.
- Năm câu bị chê giọng: ba câu tên việc bị cụt đuôi, hai câu làm tròn. Đã sửa bốn; câu thứ năm ("Vay ngân hàng đáo") do bộ đọc của Dòng ngày cắt chữ "đáo hạn". **Sửa sau khi chấm nên không tính lại điểm.**

**S5 · Tách "ba câu tự hỏi" khỏi "lời dặn im" (khóa trước khi chạy, 29/12/2026).** Người phản biện chỉ ra: lời mời Thế Cơ vừa đưa ba câu tự hỏi, vừa dặn "phần lớn cuốn sổ đáng nhận null, đừng nhắc việc chỉ vì sắp tới hạn". S4 không nói được phần nào có tác dụng. Chạy thêm lời mời thứ ba: giữ nguyên lời dặn im và cách nói, **bỏ ba câu tự hỏi** (`goi.mjs`, nhánh `im`), trên đúng 48 sổ K–L, với cả AI nhỏ lẫn AI lớn.

- Ba câu tự hỏi được ghi công ở một mô hình chỉ khi *số câu đáng trừ số câu thừa hoặc sai* của bản có Thế Cơ cao hơn bản chỉ dặn im, theo cả hai giám khảo.
- Không cao hơn: kết luận là "lời dặn im đủ giải thích", và bỏ ba câu tự hỏi khỏi lời mời.
- Chấm cùng lượt: các câu *Đà* đã sửa phép đếm ngày (S6), để điểm của *Đà* không dựa vào câu cũ.

**Kết quả S5 (hai giám khảo mới, 64 câu, đồng ý 88%).**

| | Câu | Đáng, giám khảo 1 / 2 | Đáng trừ không đáng |
|---|---|---|---|
| AI nhỏ, ba câu tự hỏi | 8 | 7 / 6 | **+6 / +4** |
| AI nhỏ, chỉ dặn im | 20 | 5 / 7 | −10 / −6 |
| AI lớn, ba câu tự hỏi | 11 | 11 / 11 | +11 / +11 |
| AI lớn, chỉ dặn im | 12 | 12 / 12 | +12 / +12 |

Ba câu tự hỏi **được ghi công ở mô hình nhỏ, không được ghi công ở mô hình lớn**. Mô hình lớn dùng lời mời thường, không ba câu, không dặn im. Ở vòng này một câu của AI nhỏ có Thế Cơ bị cả hai coi là sai, trong khi S4 cho 8/8: chấm lại thì điểm có xê dịch.

**S6 · Bản 5 và những điều phải rút lại sau phản biện độc lập (29/12/2026).**

1. **Phép đếm của Đà sai một ngày ở bản 3 và 4.** Sáng sớm chưa ghi gì, máy bỏ quên hôm nay. Câu "còn 113 bài trong năm ngày, tức mỗi ngày 23" thật ra là sáu ngày, mỗi ngày 19, và người ấy đang đủ sức. Hai giám khảo đã cho câu ấy là *đáng nói*. Vậy giám khảo AI không bắt được lỗi số học, và điểm Đà ở S3, S4 không còn giá trị.
2. **Chấm lại Đà đã sửa:** 8/13 và 13/13. Năm câu bị chê đều vì đã ngoài tầm hoặc sai lúc. Bản 5 bỏ các câu ngoài tầm; mười câu còn lại được 8/10 và 10/10, nhưng đây là **chọn sau khi biết điểm**, không phải kết quả mù.
3. **Lỡ (21/21) là đồng ý với một quy tắc, không phải 21 bằng chứng.** Quy tắc rút từ câu AI rồi AI chấm. Trong bộ sổ L, 20/21 việc ấy đằng nào cũng xong kịp. Và Dòng ngày vốn đã bày chúng, chỉ thiếu cái hạn. Đối chứng ấy đáng lẽ phải có từ đầu.
4. **Luận đề gốc của hợp đồng này đã sai** theo đúng điều khoản của nó: K1, K4 trượt. Thứ còn lại là giả thuyết hẹp hơn, nêu ở `00_KET_LUAN.md`.
5. **M4 nới hơn K7.** K7 đếm câu bị chê; M4 đòi cả hai giám khảo cùng chê. Đổi trước khi mở K–L nhưng sau khi bản 3 trượt. Tính theo từng giám khảo, phần tự đứng bị chê giọng 5 và 6 trên 26, AI nhỏ có Thế Cơ 3 và 1 trên 8: phần tự đứng trượt theo cả hai người, AI nhỏ trượt theo một người.
6. **E–F không mù với bản 3**, vì đã nằm sẵn trong commit khóa bản ấy. Dòng "K3 đạt" trên E–F không được tính.
7. **S2 hứa chạy tiếp K4 rồi bản 4 không chạy.** Lý do nêu trong báo cáo có trước hay sau thì cũng là một lời hứa không giữ.
8. **Mô hình đã dùng:** đề K–L do một AI cỡ vừa viết; "AI lớn" và giám khảo thứ nhất là cùng một mô hình với người dựng hệ này; giám khảo thứ hai là mô hình cỡ vừa. Tất cả cùng một nhà cung cấp.
