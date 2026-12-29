# SP-02 — KHO TRI THỨC LÕI ĐÃ BIÊN SOẠN VÀ KIỂM DUYỆT (`KU-01` → `KU-16`)

> **Phiên bản:** `KB v1.1.0` · **Đồng bộ về mã, siêu dữ liệu, nguyên lý và biên giới với mã thực thi:** [`lab/hoa-dao/engine/knowledge-base.js`](../../lab/hoa-dao/engine/knowledge-base.js) (`auditCoreKnowledgeBase().allValid === true`, chuẩn hóa đúng 4 nhãn `VALID_READ_DEPTH_TAGS` và `reviewTtlDays`).
> **Quy ước trung thực:** Mỗi đơn vị trình bày đủ **7 thành phần bắt buộc** (Nguyên lý · Nguồn & Giới hạn · Điều kiện áp dụng · Phương pháp vận dụng · Ví dụ thực tế · Phản chứng · Chuyển hóa 2 dòng A/B vào Thiên Mệnh). Phân biệt tuyệt đối bằng chứng khoa học với cảm hứng văn hóa.

---

## Nhóm 1 — Nhân học (Nhận thức · Hành vi · Động lực · Ý chí)

### `KU-01` — Ý định Thực thi Nếu–Thì (*Implementation Intentions*) · `[Cấp 2 · Minh tri · Giao sớm #81]`
- **Nguyên lý cốt lõi:** Gắn sẵn một tín hiệu bối cảnh cụ thể (*“Nếu X xảy ra”*) với một hành động nhỏ định trước (*“Thì làm Y ngay”*) chuyển việc khởi động từ tiêu tốn ý chí sang phản xạ nhận diện bối cảnh.
- **Nguồn gốc, bằng chứng & giới hạn:** Gollwitzer & Sheeran (2006, 94 nghiên cứu, $d \approx 0.65$) đối chứng **Wang, Wang & Gai (2021, `PMC8671722`, 21 RCT, $N=15.907$, $g = 0.336$, có dấu hiệu sai lệch công bố — kế thừa `E-05` PR #79)** `[Trích dẫn thứ cấp]`. *Mức tin cậy:* Có bằng chứng tương đối vững. *Giới hạn:* Giảm mạnh hiệu quả khi ôm > 2–3 kế hoạch cùng lúc, mục tiêu mâu thuẫn, hoặc đang kiệt sức sinh học (`0A`). *(Ghi chú trung thực: giữ ở Cấp 2 vì chưa chạy trong 3 lát cắt sandbox; lên Cấp 3 khi Claude nối mã thật ở `#81`.)*
- **Điều kiện áp dụng:** Pha `P0–P2`, còn sàn năng lượng tối thiểu, tối đa 1–2 Khế Ước/tuần.
- **Phương pháp vận dụng:** Chọn 1–2 điểm hay trì hoãn nhất trong tuần → viết 1 câu Nếu–Thì gắn dấu hiệu chắc chắn xảy ra + bước đầu `<= 5 phút` → gắn Khoảng Lắng `6h` chỉ cho hành vi bỏ hẳn.
- **Ví dụ thực tế:** *“Nếu vừa đặt ly nước sáng xuống bàn, thì mở ngay 1 bài tập 5 phút trước khi cầm điện thoại.”*
- **Phản chứng:** Wang et al. (2021) cho thấy hiệu ứng khiêm tốn hơn nhiều trong RCT lớn; không sửa được mục tiêu sai hướng hay thiếu kỹ năng nền; ép quá nhiều luật dễ gây phản kháng tâm lý (*Brehm 1966*).
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A (`#81`):** Công pháp *Nhược Tức* & Khế Ước Tuần dùng chung hàm kiểm 3 tiêu chí cấu trúc. **Dòng B (Nhịp 2):** NPC giữ thói quen kích hoạt theo tín hiệu môi trường thay vì đồng hồ cứng.

### `KU-02` — Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ · `[Cấp 4 · Hóa tri · Giao sớm #81]`
- **Nguyên lý cốt lõi:** Thiếu ngủ kéo dài và áp lực kiểm soát làm suy giảm chức năng điều hành và động lực nội tại; bảo vệ sàn hồi phục là điều kiện tiên quyết của tự chủ lâu dài.
- **Nguồn gốc, bằng chứng & giới hạn:** Thuyết Tự Quyết (Ryan & Deci 2000, kế thừa `E-01` PR #79) & **Lim & Dinges (2010, *Psychological Bulletin*, meta-analysis suy giảm chú ý & chức năng điều hành do thiếu ngủ)** `[Trích dẫn thứ cấp]`. *Giới hạn:* Không có một khung giờ ngủ cứng áp cho mọi nghề (đặc biệt công nhân ca xoay 12h, người chăm con nhỏ).
- **Điều kiện áp dụng:** Toàn bộ pha (`0A` và `P0–P3`), ưu tiên tuyệt đối khi phát hiện kiệt sức (`CONFLICT-02`).
- **Phương pháp vận dụng:** Chọn đúng 1 trong 3 nhịp sống (Hành chính · Ca xoay 12h với 2 lịch ngủ neo · Vi mô 15–20p); bật *Ấn Dưỡng Thương (`0A`)* tắt 100% nhắc áp lực và đóng băng suy giảm chuỗi.
- **Ví dụ thực tế:** Kỹ thuật viên trực ca đêm dùng 2 khung ngủ neo theo lịch ca và tính đều theo chu kỳ tuần thay vì phạt đứt chuỗi từng ngày.
- **Phản chứng:** Tự do không cấu trúc gây lạc hướng cho người mới `P0` hoặc người suy giảm chức năng điều hành (cần giữ cấu trúc Trục B tự chọn).
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A (`#81`):** Đèn Tĩnh Thất 3 chế độ tại `shrine` (`ui/app.js:472–473`) + Ấn Dưỡng Thương `0A`. **Dòng B:** Lát cắt A (cất bài nghỉ `0A`) & Lát cắt B (mệt mỏi thật trừ chất lượng búa trong hàm vật lý → Đào tự tắt bễ nghỉ).

---

## Nhóm 2 — Truyền thụ (Học tập · Hình thành Năng lực · Phản hồi)

### `KU-03` — Đảo ngược Hiệu ứng Chuyên gia & Giàn giáo Mờ dần · `[Cấp 4 · Lát cắt A]`
- **Nguyên lý cốt lõi:** Người mới (`P0`) học nhanh và chắc nhất qua Ví dụ Mẫu tường minh rồi rút dần từng bước (*Worked Example → Fading*); cùng mức hướng dẫn chi tiết ấy lại gây thừa tải nhận thức cho người đã thành thạo (`P2+`).
- **Nguồn gốc, bằng chứng & giới hạn:** Kalyuga (2007, `E03` PR #80); Renkl (2014, `E08` PR #80); Sweller, van Merriënboer & Paas (2019) `[Trích dẫn thứ cấp]`. *Giới hạn:* Đòi hỏi nhận diện đúng mức nền hiện tại để rút giàn giáo đúng lúc.
- **Điều kiện áp dụng:** `P0 → P2`, bắt buộc có lịch mờ dần giàn giáo (*fading*).
- **Phương pháp vận dụng:** `P0`: mẫu giải trọn → `P0.5`: khuyết 1 bước cuối → `P1`: khuyết nửa bài → `P2`: bài trống.
- **Ví dụ thực tế:** Học việc rèn quan sát trọn 1 mẻ gập thép mẫu, mẻ kế tự thao tác công đoạn cuối, rồi mới tự nung cả mẻ.
- **Phản chứng:** Khi đã có nền `P1+`, để người học tự vật lộn với bài khó trước rồi mới hợp nhất (*Productive Failure*, Kapur 2016) có thể tăng chuyển giao khái niệm sâu hơn.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Định tuyến `H1` trong PR #80 (khóa Socrates ở `P0`). **Dòng B:** Lát cắt A — Tạ Vân tự đổi vật cụ bàn luyện theo trạng thái học viên động.

### `KU-04` — Truy hồi Chủ động Trễ & Phản hồi Trúng Nguyên nhân Lỗi · `[Cấp 4 · Lát cắt A · GĐ 0b tu-van]`
- **Nguyên lý cốt lõi:** Tự tái dựng kiến thức trên trang trắng sau khoảng trễ kết hợp phản hồi phân biệt đúng loại lỗi (thiếu nền vs sai khái niệm vs sơ suất) phá ảo giác hiểu biết hiệu quả hơn nhiều so với đọc lại.
- **Nguồn gốc, bằng chứng & giới hạn:** Adesope et al. (2017, `E04` PR #80); Wisniewski, Zierer & Hattie (2020, `E11` PR #80); bổ sung thứ cấp Shute (2008) `[Trích dẫn thứ cấp]`. *Giới hạn:* Truy hồi khi chưa có nền `P0` gây thất bại rỗng; phản hồi dài hoặc chấm điểm cảm tính gây quá tải.
- **Điều kiện áp dụng:** `P1–P3` (sau khi đã mã hóa nền cơ bản).
- **Phương pháp vận dụng:** Gấp tài liệu, tự viết 1 nguyên lý/ví dụ sau 24–72h → đối chiếu theo tiêu chí minh bạch để phân loại đúng nguyên nhân sai.
- **Ví dụ thực tế:** Ở `GĐ 0b`, công pháp *Tự Vấn Kiếm* (`tu-van`, Roediger & Karpicke) nhắc tự tái dựng ý cốt lõi trước khi mở lại ghi chú *(trong `#81`, giữ nguyên `on-co` spacing không viết lại)*.
- **Phản chứng:** Phản hồi tức thì cho mọi sơ suất nhỏ của người đã vững (`P2`) có thể cản trở năng lực tự kiểm lỗi dài hạn (Shute 2008).
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** `GĐ 0b` nâng cấp `tu-van` & định tuyến phản hồi PR #80. **Dòng B:** Lát cắt A — Tạ Vân phân nhánh 7 hành vi khác nhau theo từng mã lỗi.

---

## Nhóm 3 — Phát triển (Luyện tập · Thích nghi · Bình cảnh · Đột phá)

### `KU-05` — Luyện tập Có chủ đích Cấp Tiểu kỹ năng · `[Cấp 4 · Lát cắt B]`
- **Nguyên lý cốt lõi:** Tách kỹ năng lớn thành tiểu thao tác đo lỗi được, luyện tập trung ngay rìa năng lực với vòng phản hồi nhanh đem lại tiến bộ vượt trội so với lặp lại toàn bài tự động.
- **Nguồn gốc, bằng chứng & giới hạn:** Macnamara & Maitra (2019, `PMC6731745`) `[Đã đọc toàn văn]`; Ericsson & Harwell (2019, `PMC6824411`) & Ullén et al. (2016) `[Chỉ đọc tóm tắt]` *(kế thừa `E-29` PR #79)*. *Giới hạn:* Mạnh nhất ở tiểu kỹ năng môi trường thuận (*Kind*); phương sai giải thích giảm ở miền *Wicked* và chịu ảnh hưởng tương tác gen–môi trường ($rGE$).
- **Điều kiện áp dụng:** Tiểu kỹ năng *Kind* có tiêu chí lỗi quan sát rõ.
- **Phương pháp vận dụng:** Chia kỹ năng thành 3–5 tiểu thao tác → xác định 1 nút nghẽn yếu nhất → luyện khối 25–45 phút tập trung sửa đúng nút đó.
- **Ví dụ thực tế:** Thợ rèn tách riêng tiểu khâu nung–gấp–tôi–ram để khoanh vùng nguyên nhân vết nứt thay vì đập thêm nhát búa.
- **Phản chứng:** Luyện lặp mù 10.000 giờ không đổi chiến lược dẫn tới đình trệ (*arrested development*) và chấn thương.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Giới hạn Chùy Luyện về tiểu kỹ năng *Kind*. **Dòng B:** Lát cắt B — Cổng `hasKnowledge('KU-05')` tách đánh giá khuyết tật theo 4 tiểu khâu vật lý.

### `KU-06` — Nhận diện Bình cảnh & Tái cấu trúc Chiến lược · `[Cấp 4 · Lát cắt B]`
- **Nguyên lý cốt lõi:** Khi đầu tư thêm công sức theo phương pháp cũ không còn giảm lỗi, đột phá đòi hỏi tái cấu trúc mô hình tinh thần và đổi chiến lược (*Adaptive Expertise*) thay vì tăng giờ làm.
- **Nguồn gốc, bằng chứng & giới hạn:** Hatano & Inagaki (1986); Bereiter & Scardamalia (1993) `[Trích dẫn thứ cấp]`. *Giới hạn:* Khó phân biệt sớm giữa "chưa đủ thời gian tích lũy" với "bình cảnh thật" — cần ngưỡng kép thời gian + số lượt thử.
- **Điều kiện áp dụng:** Cùng một dạng lỗi lặp lại `>= 3` chu kỳ dù cường độ/thao tác đã ổn định.
- **Phương pháp vận dụng:** Dừng tăng cường độ → viết ra giả định ẩn của quy trình hiện tại → thử 1 nhánh chiến lược mới có đối chứng.
- **Ví dụ thực tế:** Cơ chế *Kỳ Đổi Cốt* (`4–6 tuần` & `>= 12–18 buổi`) buộc đổi cách học khi kết quả đi ngang.
- **Phản chứng:** Đổi chiến lược quá sớm khi mới qua 1–2 lần lúng túng ban đầu gây "nhảy cóc phương pháp", không kịp tích lũy chiều sâu.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Kích hoạt *Kỳ Đổi Cốt* trong Luyện Tâm V4 / PR #80. **Dòng B:** Lát cắt B — Đào tự nhận diện bình cảnh sau 3 mẻ nứt liên tiếp (tại mẻ #4) và chuyển pha thử nghiệm.

---

## Nhóm 4 — Trí tuệ (Logic · Phản biện · Giải quyết Vấn đề)

### `KU-07` — Cặp Tương phản & Thí nghiệm Cô lập Một Biến (*CVS*) · `[Cấp 4 · Lát cắt A & B]`
- **Nguyên lý cốt lõi:** Đặt cạnh nhau hai trường hợp chỉ khác nhau đúng một biến cốt lõi giúp nhận diện quan hệ nhân quả nhanh và chuẩn hơn nhiều so với đọc lý thuyết hay đổi đồng thời nhiều biến.
- **Nguồn gốc, bằng chứng & giới hạn:** Bransford & Schwartz (1999, `E29` PR #80); bổ sung thứ cấp Schwartz et al. (2011) & Chen & Klahr (1999) `[Trích dẫn thứ cấp]`. *Giới hạn:* Nếu 2 mẫu khác quá nhiều chi tiết bề mặt, người mới bị nhiễu và nhận sai biến nguyên nhân.
- **Điều kiện áp dụng:** `P0–P2` khi cần phân biệt khái niệm hay tìm nguyên nhân khuyết tật.
- **Phương pháp vận dụng:** Giữ cố định mọi tham số khác, chỉ thay đổi đúng 1 biến giữa mẫu A và B rồi ghi nhận chênh lệch; nếu không giảm lỗi thì hoàn tác trước khi thử biến kế.
- **Ví dụ thực tế:** Đào thử tăng gấp `6→8` trước (vẫn nứt → hoàn tác về 6), rồi mới đổi duy nhất bể tôi từ nước lạnh sang dầu ấm.
- **Phản chứng:** Trong hệ phi tuyến có tương tác bậc hai mạnh giữa nhiều biến, cô lập đơn biến có thể bỏ sót hiệu ứng cộng hưởng.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Chuẩn `TDD-03` bắt buộc mỗi nút Tàng Kinh Các có cặp tương phản. **Dòng B:** Lát cắt A (Cặp Tương phản) & Lát cắt B (thử giả thuyết sai rồi hoàn tác trước khi cô lập đúng biến).

### `KU-08` — Tiền Kiểm Thất Bại (*Pre-mortem*) & Phản chứng Giả thuyết · `[Cấp 4 · Lát cắt C]`
- **Nguyên lý cốt lõi:** Đặt giả định rằng kế hoạch đã thất bại rồi truy ngược nguyên nhân (*prospective hindsight*) giúp cắt giảm thiên lệch lạc quan và xây trước ngưỡng cảnh báo sớm.
- **Nguồn gốc, bằng chứng & giới hạn:** Mitchell, Russo & Pennington (1989); Klein (2007, *HBR*) `[Trích dẫn thứ cấp]`. *Giới hạn:* Bằng chứng thực địa tổ chức còn hạn chế hơn phòng lab; lạm dụng gây tê liệt phân tích.
- **Điều kiện áp dụng:** Chu kỳ có rủi ro lặp lại hoặc hệ quả lớn; giới hạn tối đa 2–3 kịch bản gãy nặng nhất.
- **Phương pháp vận dụng:** Trước mùa/dự án, liệt kê 2–3 cách thất bại nặng nhất → gắn trước 1 tín hiệu cảnh báo sớm + 1 hành động đổi phân bổ ngay khi tín hiệu xuất hiện.
- **Ví dụ thực tế:** Sau khi nước tụt sâu ở hạn Năm 1, thôn ghi ngưỡng cảnh báo vào *Thôn Chí* để chủ động tích nước sớm khi gió khô trở lại ở Năm 2.
- **Phản chứng:** Với biến cố chưa từng xuất hiện (VD dịch bệnh mới ở Năm 2), Pre-mortem cũ không đủ — phải đi kèm quỹ dự phòng đa dụng (`KU-09`).
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Phiếu tiền kiểm 1 trang cho kế hoạch Trúc Cơ. **Dòng B:** Lát cắt C — *Thôn Chí* ghi theo sự kiện sụt giảm thực tế và kích hoạt phòng ngừa sớm Năm 2.

---

## Nhóm 5 — Thế và Cơ (Phán đoán · Chiến lược · Thời cơ)

### `KU-09` — Phân biệt Môi trường Thuận (*Kind*) vs Nghịch (*Wicked*) · `[Cấp 4 · Lát cắt C]`
- **Nguyên lý cốt lõi:** Trực giác chuyên gia chỉ đáng tin trong môi trường lặp lại có phản hồi nhanh–đúng (*Kind*); ở miền biến động, nhiễu và phản hồi trễ (*Wicked*), trực giác dễ sinh tự tin giả.
- **Nguồn gốc, bằng chứng & giới hạn:** Kahneman & Klein (2009, PR #80 B/C); bổ sung thứ cấp Hogarth (2001) `[Trích dẫn thứ cấp]`. *Giới hạn:* Đa số nghề thực tế pha trộn cả hai ở cấp tiểu kỹ năng; cấm dán nhãn cứng cả ngành.
- **Điều kiện áp dụng:** Định tuyến chiến lược học và ra quyết định dưới bất định.
- **Phương pháp vận dụng:** Kiểm 2 câu: *"Quy luật có ổn định không?"* và *"Phản hồi có nhanh và chính xác không?"* Nếu không → chuyển sang biên độ dự phòng đa dụng & Nhật ký Quyết định.
- **Ví dụ thực tế:** Quỹ dự phòng chung cứu được cả hạn hán lẫn dịch bệnh mới Năm 2 vì không đánh cược vào một kiểu biến cố duy nhất.
- **Phản chứng:** Chuyên gia ghi chép phản hồi kỷ luật nhiều năm vẫn xây được trực giác hữu ích một phần trong miền bán-*Wicked*.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Nền tảng `H2` của PR #80. **Dòng B:** Lát cắt C — Cổng `hasKnowledge('KU-09')` giải ngân quỹ dự phòng `1:1` cứu bất kỳ nguồn lực nào chạm đáy.

### `KU-10` — Điểm Nghẽn Hệ Thống & Đòn Bẩy Nguồn Lực (*Theory of Constraints*) · `[Cấp 4 · Lát cắt C]`
- **Nguyên lý cốt lõi:** Năng lực của cả hệ thống bị chặn bởi đúng nút cổ chai hẹp nhất; đổ thêm công vào các khâu không phải cổ chai không cứu được toàn cục và còn gây lãng phí.
- **Nguồn gốc, bằng chứng & giới hạn:** Goldratt & Cox (1984); Meadows (1999) `[Trích dẫn thứ cấp]`. *Giới hạn:* Ngay khi tháo được nút cổ chai hiện tại, cổ chai lập tức dịch chuyển sang khâu khác — nếu không đo lại sẽ làm sập khâu vừa bị rút nguồn lực!
- **Điều kiện áp dụng:** Phân bổ nguồn lực hữu hạn theo từng chu kỳ.
- **Phương pháp vận dụng:** Đo lại tất cả khâu mỗi chu kỳ → dồn phần nguồn lực linh hoạt vào đúng nút thấp nhất → kiểm tra biên an toàn để khâu bị rút không tụt thành cổ chai mới.
- **Ví dụ thực tế:** Khi nước đang nguy cấp thì dồn công cho thủy lợi (tạm hạ lửa lò); khi đệm nước đã an toàn thì lập tức trả công về lương thực và nông cụ.
- **Phản chứng:** Tối ưu quá hẹp vào cổ chai ngắn hạn mà cắt sạch bảo trì nền sẽ gây đứt gãy dây chuyền ở chu kỳ sau.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Chọn đúng 1–2 việc tạo thay đổi lớn mỗi tuần thay vì dàn trải 10 việc vụn. **Dòng B:** Lát cắt C — Cổng `hasKnowledge('KU-10')` điều phối cổ chai động trong bước hòa giải 3 NPC.

---

## Nhóm 6 — Xã hội (Giao tiếp · Hợp tác · Xung đột · Niềm tin)

### `KU-11` — Quản trị Tài nguyên Chung Đa Tầng (*Ostrom Commons Governance*) · `[Cấp 4 · Lát cắt C]`
- **Nguyên lý cốt lõi:** Cộng đồng nhỏ tránh được *Bi kịch Tài nguyên Chung* mà không cần độc tài khi có ranh giới rõ, quy tắc phân chia gắn điều kiện địa phương, sổ sách minh bạch, chế tài bậc thang và cơ chế hòa giải lợi ích.
- **Nguồn gốc, bằng chứng & giới hạn:** Elinor Ostrom (1990, *Governing the Commons*, giải Nobel Kinh tế 2009) `[Trích dẫn thứ cấp]`. *Giới hạn:* Dễ vỡ nếu mất minh bạch sổ chung, chênh lệch quyền lực cực đoan hoặc cú sốc ngoại sinh vượt ngưỡng tự gánh.
- **Điều kiện áp dụng:** Quản trị nguồn lực dùng chung quy mô nhóm/thôn nhỏ.
- **Phương pháp vận dụng:** Ba bên công khai đề xuất riêng và mực kho chung → chốt hạn mức & nhượng bộ công khai theo nút cổ chai thay vì mạnh ai nấy kéo.
- **Ví dụ thực tế:** An, Lâm và Đào đưa 3 đề xuất mâu thuẫn (tổng 14–16 > 12 công) rồi hòa giải công khai, ghi rõ nhượng bộ từng bên.
- **Phản chứng:** Nếu có thành viên trục lợi không chịu giám sát hoặc không có cơ chế hòa giải xung đột, quy ước tự quản nhanh chóng tan rã.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Khung niềm tin cho phản biện ngang hàng (*Calibrated Peer Review*). **Dòng B:** Lát cắt C — Cổng `commonsRuleActive` hòa giải thật 3 đề xuất của An, Lâm, Đào.

### `KU-12` — Hỗ trợ Tự chủ Hiệu chuẩn & Giữ Thể diện Không Làm Hộ · `[Cấp 4 · Lát cắt A & B]`
- **Nguyên lý cốt lõi:** Trao quyền tự sửa sai tương xứng năng lực hiện có — không làm hộ phần người học đã tự làm được, và nhắm phản hồi vào vật phẩm/quy trình để giữ thể diện trong bối cảnh văn hóa Á Đông.
- **Nguồn gốc, bằng chứng & giới hạn:** van de Pol et al. (2010, `E26` PR #80); Shulman (1986, PR #80); bổ sung thứ cấp Wood, Bruner & Ross (1976) `[Trích dẫn thứ cấp]`. *Giới hạn:* Rút hỗ trợ quá sớm ở `P0` gây nản; giữ quá lâu ở `P2` sinh lệ thuộc tâm lý (*parasocial*).
- **Điều kiện áp dụng:** Hướng dẫn `P1–P3` và bối cảnh truyền nghề/phản biện trực tiếp.
- **Phương pháp vận dụng:** Chỉ đúng vị trí lỗi trên sản phẩm, chờ 1 nhịp để người học tự sửa trước khi gợi thêm; giao hẳn lượt tự làm độc lập khi đã nắm quy trình.
- **Ví dụ thực tế:** Thợ rèn Đào giao học việc tự rèn trọn 1 mẻ theo Sổ Lò, chỉ gõ kiểm phôi khi ra lò.
- **Phản chứng:** Trong tình huống mất an toàn vật lý hoặc khủng hoảng sức khỏe, phải can thiệp trực tiếp ngay lập tức.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Chống làm hộ + *Anti-Parasocial* + Rút Trục A (PR #80). **Dòng B:** Lát cắt A (chỉ dấu không nói hộ) & Lát cắt B (lượt học việc tự rèn).

---

## Nhóm 7 — Kiến tạo (Kỹ nghệ · Sáng tạo · Công cụ · Nguồn lực)

### `KU-13` — Sổ Quy trình Thực nghiệm & Vòng Lặp Cải tiến (*PDCA*) · `[Cấp 4 · Lát cắt B]`
- **Nguyên lý cốt lõi:** Lưu 3–4 tham số quy trình then chốt cùng mã khuyết tật quan sát được giúp tách chất lượng tay nghề khỏi cảm tính nhất thời và tái lập kết quả ổn định.
- **Nguồn gốc, bằng chứng & giới hạn:** Shewhart (1939); Deming (1986) `[Trích dẫn thứ cấp]`. *Giới hạn:* Nếu biểu mẫu ghi chép rườm rà (> 1 phút/lượt), người làm thực tế sẽ bỏ ghi hoặc điền đối phó.
- **Điều kiện áp dụng:** Thủ công, kỹ nghệ, lập trình, quy trình lặp cần ổn định chất lượng; tối đa 3–4 trường ghi.
- **Phương pháp vận dụng:** Ghi nhanh 4 biến cốt lõi + 1 mã khuyết tật sau mỗi mẻ → đối chiếu để tránh lặp giả thuyết đã thất bại.
- **Ví dụ thực tế:** Sổ Lò 4 cột của Đào ghi cả mẻ thử sai (gấp 8 vẫn nứt) lẫn mẻ thành công (dầu ấm + ram vàng rơm).
- **Phản chứng:** Đóng cứng quy trình chuẩn quá sớm có thể hạn chế thử nghiệm vật liệu hoàn toàn mới nếu không tách ngân sách thử nghiệm.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Nhật ký thực hành nhẹ `< 30–60s` theo nghề. **Dòng B:** Lát cắt B — `episodicLog` của Đào là Sổ Lò thật trực tiếp lái mẻ rèn kế tiếp.

### `KU-14` — Nghịch lý Tự động hóa & Giữ Sàn Năng lực Con người · `[Cấp 4 · TTL 180 ngày · Lát cắt A & B]`
- **Nguyên lý cốt lõi:** Giao toàn bộ khâu thực thi cho công cụ/AI có nguy cơ làm suy giảm kỹ năng chẩn đoán và kiểm lỗi của con người đúng lúc công cụ gặp ngoại lệ nghiêm trọng.
- **Nguồn gốc, bằng chứng & giới hạn:** **Budzyń et al. (2025, *Lancet Gastroenterology*, `E33` PR #80 — nghiên cứu quan sát đa trung tâm không ngẫu nhiên, 1.443 ca, tỷ lệ phát hiện u tuyến ADR giảm `28.4% → 22.4%`, KHÔNG khẳng định nhân quả tuyệt đối)**; bổ sung thứ cấp Bainbridge (1983) `[Trích dẫn thứ cấp]`. *Giới hạn:* Bằng chứng thực địa AI còn ở dạng quan sát/ngắn hạn; bài trừ công cụ cực đoan làm mất năng suất.
- **Điều kiện áp dụng:** Mọi công việc có sử dụng AI hoặc tự động hóa; hạn rà soát ngắn **`180 ngày`**.
- **Phương pháp vận dụng:** Duy trì định kỳ lượt thực hành rút công cụ / đổi vỏ tình huống 3 phút / kiểm định thủ công các điểm trọng yếu.
- **Ví dụ thực tế:** Khi học viên nộp lời giải mượt nhưng thiếu lập luận bước nối, Tạ Vân đổi vỏ bài rút mẫu; Đào vẫn gõ kiểm phôi thủ công trước xuất lò.
- **Phản chứng:** Với công cụ tất định ổn định gần như tuyệt đối (như máy tính số học cơ bản), giữ kỹ năng thủ công không tạo giá trị tương xứng.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Chứng thực phân tầng `H3` + Tự vấn 3 phút không AI. **Dòng B:** Lát cắt A (`VARIANT_NO_AI_DEFENSE`) & Lát cắt B (kiểm phôi thủ công trước cấp đạt học việc).

---

## Nhóm 8 — Văn hóa (Triết học · Mỹ học · Tư tưởng · Hệ giá trị)

### `KU-15` — Tu dưỡng Tiết độ & Nhịp Bền (*Dục tốc bất đạt ↔ Hồi phục*) · `[Cấp 3 · Giao sớm #81]`
- **Nguyên lý cốt lõi:** Tư tưởng cổ điển Á Đông *"Dục tốc bất đạt"*, *"Trương thỉ hữu độ"* cung cấp ngôn ngữ văn hóa tự nhiên tương hợp với quy luật sinh học về quá tải và hồi phục.
- **Nguồn gốc, bằng chứng & giới hạn:** Di sản tư tưởng Á Đông `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]` đối chiếu `KU-02` (Lim & Dinges 2010). *Giới hạn:* Dễ bị diễn giải lệch thành ngại khó nếu tách khỏi kỷ luật thực hành.
- **Điều kiện áp dụng:** Diễn đạt giới hạn sinh học và nhịp nghỉ bằng bản sắc Văn Đạo.
- **Phương pháp vận dụng:** Dùng hình ảnh *"giữ dầu cho đèn"*, *"tắt bễ nghỉ tay"* thay vì cảnh báo khô cứng như app y tế.
- **Ví dụ thực tế:** Tạ Vân nói: *"Đêm nay cất bút trước. Khi dầu cạn, ép lửa chỉ làm cháy tim đèn"* khi bật nhánh nghỉ `0A`.
- **Phản chứng:** Các đợt nước rút ngắn có kế hoạch hồi phục chủ động sau đó vẫn hữu ích trong đời thực, miễn không trượt thành thiếu ngủ kéo dài.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A (`#81`):** Giữ chất Văn Đạo cho `0A` và Đèn Tĩnh Thất. **Dòng B:** Lát cắt A & B giữ giọng Văn Đạo cho trạng thái nghỉ hồi phục.

### `KU-16` — Thẩm mỹ Văn Đạo & Biên giới của Im lặng Sư phạm · `[Cấp 4 · Lát cắt A]`
- **Nguyên lý cốt lõi:** Tư tưởng *"Dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ"* chỉ đạt đỉnh hiệu quả khi người học đã có nền (`P1+`); ở pha `P0` trắng nền, im lặng gợi mở gây quá tải và phải nhường chỗ cho hướng dẫn sáng rõ.
- **Nguồn gốc, bằng chứng & giới hạn:** [`docs/LAP_DAO.md`](../LAP_DAO.md) §6 `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]` hiệu chuẩn biên giới khoa học `P0` qua Kirschner, Sweller & Clark (2006) trong PR #80 `H:14`. *Giới hạn:* Áp dụng máy móc ở Ngày 1 sẽ khiến người mới bỏ cuộc vì quá tải nhận thức.
- **Điều kiện áp dụng:** Chỉ kích hoạt im lặng sư phạm khi `phase !== 'P0'` và gặp lỗi sơ suất hoặc cần tự đối chiếu (`CONFLICT-01`).
- **Phương pháp vận dụng:** Cổng điều kiện cứng trong mã nguồn chặn im lặng ở `P0`; ở `P1/P2` chỉ đặt dấu vị trí lỗi và chờ 2 nhịp để người học tự nhận ra.
- **Ví dụ thực tế:** Tạ Vân đặt thẻ dấu đỏ ngay bước sai rồi giữ im lặng 2 nhịp sau khi học viên đã qua `P0` và từng làm đúng dạng đó.
- **Phản chứng:** Với người học `P1` đang lo âu cao, im lặng kéo dài không kèm chỉ dấu trực quan có thể bị hiểu nhầm là lạnh nhạt.
- **Chuyển hóa vào Thiên Mệnh:** **Dòng A:** Hòa giải triệt để Văn Đạo và Khoa học Truyền thụ. **Dòng B:** Lát cắt A — Cổng cứng `p0SilenceViolations === 0` và vượt trội so với nhánh đối chứng `baseline_socratic`.
