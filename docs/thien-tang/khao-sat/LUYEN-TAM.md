# KHẢO SÁT CỤM LUYEN-TAM — Luyện Tâm · 煉心 (động lực, ý chí, kỷ luật & Thiên Luật, tiềm năng, khí chất, Thế và Cơ, cảnh giới, phương pháp tu luyện, nghiệm thu)

Người khảo sát: Claude (Thiên Tàng 01, Giai đoạn I). Ngày khảo sát: 30/12/2026. Chỉ đọc, không sửa kho.
Mã đơn vị: `LT-K-NN`. Mã gốc của tài liệu (`LT-xx`, `SP-xx`, `E-xx`, `D-xx`) luôn được ghi trong mục Nguồn.

Quy ước: **[TL tự nói]** = tài liệu tự khẳng định; **[Tôi kiểm]** = tôi tự đối chiếu (đọc mã, chạy lại, tính lại, hoặc WebSearch/WebFetch).

---

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Commit / ngày | Mức đọc | Ghi chú |
|---|---|---|---|
| `research/luyen-tam-vong-4:docs/luyen-tam/README.md`, `RESEARCH-MAP.md` | `4c7f145`, 29/12/2026 11:31 UTC | Toàn văn | Điểm vào; bản đồ 30 nhánh LT-01..LT-30 |
| `…vong-4:docs/luyen-tam/EVIDENCE.md` (E-01..E-33, 81 KB) | `4c7f145` | Toàn văn E-01..E-32, lướt E-33 | Sổ chứng cứ, 8–9 trường mỗi cụm |
| `…vong-4:docs/luyen-tam/DECISIONS.md` (Phần A–F, D-01..D-24, M-01..M-10) | `4c7f145` | Toàn văn | Nhật ký sai lầm và quyết định qua 4 vòng |
| `…vong-4:docs/luyen-tam/OPEN-QUESTIONS.md` | `4c7f145` | Đọc mục 6, lướt mục 1–5 | |
| `…vong-4:docs/luyen-tam/EXPERIMENTS.md` + `experiments/sim-lt05-luyen-khi.mjs`, `sim-lt03-thien-luat.mjs`, 2 tệp JSON | `4c7f145` | Toàn văn, đọc mã đánh giá | **[Tôi kiểm]** chạy lại hai mô phỏng trên bản sao ở /tmp: JSON trùng từng byte |
| `…vong-4:docs/luyen-tam/dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md` | `4c7f145` | Toàn văn | Đơn hàng GĐ 0a |
| `…/dai-dien-tu-hanh/SP-02`, `SP-03` (§1–2), `SP-09` (§1–3) | `4c7f145` | Toàn văn SP-02; các mục chính SP-03, SP-09 | Bảng khoảng cách và hệ số; 5 tầng chứng thực; thang nghiệm thu |
| `…vong-4:LT-03`, `LT-08`, `LT-09` | `4c7f145` | Đọc các mục chính | Thiên Luật; khí chất; Thế và Cơ |
| `…vong-4:LT-24`, `LT-27` (§3–4), `LT-29` (§1–2) | `4c7f145` | Các bảng và mục chính | 10 yếu tố; 4 chỉ báo nỗ lực; Stieger 2021 |
| `…vong-4:PRODUCT-APPLICATIONS.md` (PA-02), `LT-19` (bảng), `DAI-BANG-CANH-GIOI.md`, `BANG-KHOANG-CACH-CANH-GIOI.md`, `BANG-HE-SO-…` | `4c7f145` | Đọc qua grep các dòng tham số | Để so tham số giữa các vòng |
| `git diff` vòng 1→2→3→4 trên `docs/luyen-tam` (stat + toàn bộ dòng bị xóa) | `426be93`→`a2e6ece`→`21b0f11`→`4c7f145` | Toàn bộ | **[Tôi kiểm]** cả ba lần chuyển vòng đều **chỉ thêm, 0 dòng bị xóa** (trừ README/MAP) |
| `gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md` | `c75e228` (PR #70) | Đọc các tiêu đề và §3 Phép thử 4 cửa | Gốc của "Bộ 4 Cổng Luyện Khí" |
| PR #70, #73, #74, #76, #79: body; comments; reviews; review comments | GitHub API, đọc 30/12 | Toàn văn | Chỉ #76 và #79 có comment; không PR nào có review |
| Issue #81: body và comment | 29/12/2026 | Toàn văn | Đơn thực thi GĐ 0a |
| `main:ui/app.js`, `game/cong-phap-content.js`, `game/tu-hanh.js`, `game/content.js` | `8b89d65` | Đối chiếu vài dòng | **[Tôi kiểm]** các khẳng định về mã nguồn trong LT-30 và Brief |
| Tìm mã thực thi GĐ 0a trên **mọi** nhánh remote (`rhythmMode`, `shift12`, `checkIfThenCue`, `Khoảng Lắng`, `Khế Ước Tuần`, `Đèn Tĩnh Thất`) | 30/12 | grep | **[Tôi kiểm]** không nhánh nào có mã trong `game/` hoặc `ui/` |

Trích dẫn khoa học tôi đã kiểm bằng WebSearch/WebFetch: Macnamara & Maitra 2019 (PMC6731745); Stieger et al. 2021 (PMC7923371); Tatel & Ackerman 2025 (PMID 40455501); Singh et al. 2024 (PMID 39685110); Wang, Wang & Gai 2021 (PMC8149892); Lockwood & Kunda 1997 (chỉ xác nhận bài tồn tại). Kết quả ở mục 5(3).

## 2. Nguồn chỉ được nhắc đến (chưa đọc hoặc không mở được)

- **PR #77 Truyền Đạo Đợt 1** (`research/truyen-dao-01`), **PR #80 Truyền Đạo Đợt 3**, **PR #82 Hóa Đạo** (`research/hoa-dao-01`, tệp `docs/hoa-dao/SP-09-…`, `HD-06`, `GOI-CHUYEN-GIAO-81-GD0a.md`). Được nhắc trong LT-30, SP-07, PR #79 comment 8188554111 và issue #81. Thuộc cụm khác. Tôi chỉ đọc lời bàn giao trong comment.
- **PR #71 Khai Nguyên 01** (`claude/pensive-brown-4mxjs7`, bản sửa `3b68f03`, K-01/#65): được nhắc là nền schema của GĐ 0a. Không đọc.
- Các nhánh mà Vòng 1 kế thừa (`exp/nc2-thien-co`, `docs/md3-chiem-cot-research`, `docs/giap-cot-luc-vision`, `handover/thien-menh-2026-12-27`, TN1/TN2, PR #69, PR #72, PR #75 Thiên Uy). Có tồn tại trên remote, nhưng tôi không đọc. Chúng được nhắc trong `RESEARCH-MAP.md`, `LT-09`, PR #73.
- `G-07/01-doi-chung-mot-ngay.md` và `02-luyen-tam-khoa-hoc.md`: chỉ biết qua body PR #70.
- Nguồn mà chính tài liệu gắn nhãn `[Trích dẫn thứ cấp]`, tức Gemini cũng không đọc trực tiếp: Bloom 1985; Bereiter & Scardamalia 1993; Hatano & Inagaki 1986; Ericsson, Chase & Faloon 1980; Chi et al. 1981; De Groot 1965 (E-29, E-30, LT-24).
- `https://pmc.ncbi.nlm.nih.gov/articles/PMC8671722/`, là liên kết mà E-05 ghi cho Wang et al. 2021. Tôi thử hai lần nhưng không mở được vì dịch vụ fetch hết hạn mức truy cập PMC (giới hạn của dịch vụ fetch, không phải trang từ chối). Bài tôi tìm được qua tìm kiếm có mã PMC8149892.

## 3. Trạng thái phê duyệt

| Công trình | Trạng thái GitHub | Câu phê duyệt tìm thấy (nguyên văn ngắn, nguồn) |
|---|---|---|
| G-07 (PR #70, `c75e228`, base `integration/02-3`) | PR mở, chưa merge | Không có comment hay review |
| Vòng 1 (PR #73, `426be93`) | PR mở, chưa merge | Không có comment hay review |
| Vòng 2 (PR #74, `a2e6ece`) | PR mở, chưa merge | Không có comment hay review |
| Vòng 3 (PR #76, `21b0f11`) | PR mở, chưa merge | Comment 8177228385: *"Vương đồng ý bảo lưu thành quả G-07 và Vòng 1–3… Đây là quyết định mở công trình tiếp theo, **không phải nghiệm thu hiệu quả thực địa, không phải phê duyệt các tham số tạm thành Thiên Luật, không phải lệnh merge PR.**"* Cùng comment chấp nhận D-12 *"làm khung nghiên cứu tạm"*, đồng ý D-16 và D-14, và nói Lát cắt 1 *"đồng ý hướng xây dựng nguyên mẫu… Chưa nghiệm thu tác dụng"*. |
| Vòng 4 (PR #79, `4c7f145`) | PR mở (Draft), chưa merge | Comment 8187232404: *"Vương đã đồng ý với năm quyết định…"*; *"Mọi ngưỡng và Kỳ Đổi Cốt vẫn là tham số tạm, không ban hành Thiên Luật từ Tầng 1. Không tự cấp Kim Đan+."*; *"Đây là phê duyệt định hướng và cho phép thực thi trong nhánh riêng; không phải merge, không phải nghiệm thu Tầng 6, không có quyền tuyển người thật hay mua tài nguyên."* |
| GĐ 0a (issue #81) | Issue mở; chưa có mã ở nhánh nào ([Tôi kiểm]) | Tiêu đề phần đầu: *"Chỉ đạo đã được Vương duyệt"*; *"chưa coi việc mở issue là đã bắt đầu triển khai."* |

Lưu ý về độ xác thực: mọi PR, mọi comment "QUYẾT ĐỊNH CỦA VƯƠNG" và cả comment bàn giao của Gemini đều đăng từ cùng một tài khoản `phamvanvuong2605`. GitHub vì vậy không cho phép tách tác giả. Tôi chỉ ghi được rằng các comment *tự nêu* là quyết định của Vương. **Không có gì đã merge vào `main`** (`main` vẫn ở `8b89d65`, ngày 10/12). Nhãn "Tầng 1 — Đã hoàn thành nghiên cứu" trong RESEARCH-MAP và SP-09 là **tự gán**, không phải nghiệm thu.

## 4. Đơn vị tri thức

### LT-K-01 · Phép thử Luyện Khí 4 cửa và nguyên tắc "ma sát hằng ngày ≠ độ nghiêm đột phá"
- **Luận điểm:** Cảnh giới đầu tiên có ý nghĩa đời thực chỉ được công nhận khi đủ bốn cửa: (1) mốc nền `T0` khóa trước; (2) kết quả `T1` có nhân chứng ngoại sinh; (3) chuyển giao sang bài toán cùng miền nhưng đổi bối cảnh; (4) giữ được năng lực khi tắt giàn giáo của app khoảng 14 ngày. Để giảm thao tác hằng ngày thì được nới ma sát UX, nhưng không được nới bốn cửa này.
- **Nguồn:** `gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md#3` (PR #70); `…vong-4:LT-05/tieu-chuan-luyen-khi-v2.md`; `BANG-TIEU-CHUAN-THONG-NHAT.md` (Hàng 18); `DECISIONS.md` M-08, D-07, D-08; `DOI-CHUNG-G07-V1-VS-V2.md`.
- **Loại:** quyết định thiết kế, dựa trên nguyên lý có căn cứ.
- **Bằng chứng:** chuyển giao gần/xa (Barnett & Ceci 2002; Sala 2019: chuyển giao xa g≈0); rút giàn giáo (van de Pol 2010); E-16, E-23 (Mastery Learning d≈0.52, Kulik 1990). **Phản chứng/giới hạn:** chưa thử trên người thật. "14 ngày" là tham số tạm. Vòng 1 từng vô tình hạ chuẩn bốn cửa vì chiều UX, và Vòng 2 tự phát hiện điều này (M-08).
- **Độ tin cậy:** vừa–cao cho nguyên lý (đây là mô thức đánh giá chuẩn: baseline, ngoại kiểm, transfer, fading), thấp cho tham số. Đây là trục **nhất quán nhất qua cả 5 mốc** (G-07 → V4).
- **Trạng thái:** chưa merge. Vương chấp nhận "khung Vòng 4 làm nền nghiên cứu" (PR #79).
- **Liên hệ:** Truyền Đạo (readiness gates, SP-07); Giáp Cốt Lục; `game/realms.js` (cảnh giới hiện tính bằng tu vi 145).
- **Chuyển hóa / chứng thực:** dùng làm "cổng đột phá đời thực" tách khỏi cảnh giới tu vi trong game (Phương án A). Có thể chứng thực bằng Tầng 4: đo tỷ lệ người hiểu và nộp được `T0` trong ≤5 phút. Hiệu quả thật thì phải chờ Tầng 5b.

### LT-K-02 · Thiên Luật nhẹ: tách "đổi cách/dời lịch" khỏi "bỏ hẳn", có Khoảng Lắng và BYAF
- **Luận điểm:** Muốn bảo vệ cam kết mà không gây phản kháng hay xấu hổ thì chỉ đặt một khoảng chờ (Khoảng Lắng) khi người chơi muốn **bỏ hẳn**. Đổi cách và dời lịch luôn mở ngay. Mọi lời nhắc kết thúc bằng quyền tự quyết. Khi trượt lặp từ 3 lần trở lên thì chuyển sang chẩn đoán và giải phóng, cấm tăng áp lực.
- **Nguồn:** `LT-03/ky-luat-va-thien-luat.md`; `PRODUCT-APPLICATIONS.md` PA-02; `EVIDENCE.md` E-11, E-12, E-13; `DECISIONS.md` M-02, M-05, D-03, D-17.
- **Loại:** quyết định thiết kế, dựa trên căn cứ khoa học.
- **Bằng chứng:** Bénabou & Tirole 2004 (lý thuyết); Bryan, Karlan & Nelson 2010 (cam kết); Rains 2013 và Carpenter 2013 (phản kháng tâm lý, BYAF); Tangney 2007, Kluger & DeNisi 1996 (phản hồi đánh vào bản ngã: d=0.41, hơn 1/3 số hiệu ứng là âm). Theo tài liệu, ablation TN2 cho thấy nhận quá tải cố ý (+163 phút/ngày) lớn gấp khoảng 8 lần sai số ước lượng; tôi không kiểm số này. **Giới hạn:** độ dài Khoảng Lắng **không có nguồn**. E-11 và E-12 viết "Cửa sổ Hạ Nhiệt **18h**", LT-03 dòng 101 vẫn ghi 18h, trong khi D-17 "khóa" 6h/qua đêm. Mâu thuẫn này chưa được sửa. Các con số "giữ chân 60,2%", "đuổi 84,7%" đến từ mô phỏng có tham số tự đặt (xem LT-K-13).
- **Độ tin cậy:** vừa cho nguyên lý BYAF, không xấu hổ và tách bỏ hẳn khỏi điều chỉnh; thấp cho mọi con số.
- **Trạng thái:** Vương đồng ý đưa vào GĐ 0a: *"Khế Ước Tuần tự nguyện và Khoảng Lắng chỉ cho bỏ hẳn. Không cản quyền dừng, đổi cách, dời lịch"* (issue #81). Chưa có mã.
- **Liên hệ:** NPC `elder`/`board`; Truyền Đạo; văn phong Văn Đạo (INV-03).
- **Chuyển hóa / chứng thực:** Khế Ước Tuần ở `elder`/`board`. Thiết kế thử ABAB 6h so với qua đêm đã có (EXPERIMENTS §3). Lưu ý: chính SP-09 Vòng 4 bỏ ABAB cho *kỹ năng*, nhưng ABAB vẫn hợp lý cho *ma sát UX* vì ma sát UX đảo ngược được.

### LT-K-03 · Động lực tự chủ, ý chí như thiết kế môi trường, Nếu–Thì tối giản
- **Luận điểm:** Không dùng điểm, phạt chuỗi hay sợ mất mặt để điều khiển hành vi. Ý chí bền đến từ sắp xếp môi trường và thói quen chứ không từ "gồng". Kế hoạch Nếu–Thì hữu ích nhưng hiệu ứng thực địa nhỏ, nên giới hạn ở 1 câu cho mỗi mục tiêu. Thói quen cần nhiều tháng chứ không phải 21 ngày.
- **Nguồn:** `LT-01/dong-luc-va-y-chi.md`; `EVIDENCE.md` E-01 đến E-06.
- **Loại:** có căn cứ khoa học.
- **Bằng chứng:** Deci, Koestner & Ryan 1999; Howard et al. 2021; Hagger 2016 (d=0.04) và Vohs 2021 (d=0.06) bác ego depletion; Credé 2017 về Grit; Gollwitzer & Sheeran 2006 (d=0.65); Curran 2015 về đam mê hài hòa và ám ảnh. **Lỗi [Tôi kiểm]:** E-05 ghi "Wang, Wang & Gai 2021: 21 nghiên cứu, N=15.907, g=0.336" là phân tích tổng hợp về *Nếu–Thì*. Thực ra đó là phân tích về **MCII** (Mental Contrasting **+** Implementation Intentions): 24 nghiên cứu từ 21 bài, trim-and-fill hạ g xuống 0.242, và mã PMC trong E-05 không khớp. Lỗi này **lan sang Vòng 4** (LT-24 bảng 10 yếu tố ghi "Nếu–Thì g=0.336 thực địa"). E-03 ghi thói quen "trung vị 59–66 ngày (biên độ 2–5 tháng)". Singh 2024 cho trung vị 59–66 ngày nhưng chỉ từ 4 nghiên cứu, trung bình 106–154 ngày, khoảng 4–335 ngày, nên "2–5 tháng" là thu hẹp.
- **Độ tin cậy:** cao cho hướng thiết kế (không thưởng/phạt kiểm soát, không ego depletion); vừa cho các hiệu ứng cụ thể.
- **Trạng thái:** chưa merge. `on-co`, `if-then`, `woop` đã có trong `game/cong-phap-content.js` trên `main` ([Tôi kiểm]); các công pháp này nằm ngoài cụm nhưng trùng ý.
- **Liên hệ:** công pháp `nhuoc-tuc`/`if-then` (Tàng Kinh Các); cụm Truyền Đạo/Hóa Đạo (`checkIfThenCue`).
- **Chuyển hóa / chứng thực:** đã gần thành sản phẩm. Cần sửa E-05 trước khi trích tiếp.

### LT-K-04 · Giả thuyết hệ số ×2 / ×10 / ×50: phải phân rã đại lượng, cấm ngụy biện ergodic
- **Luận điểm:** "Mạnh hơn N lần" vô nghĩa nếu chưa nói rõ đại lượng nào. Ở giờ lao động thì bác (Pencavel: trên 49–55 giờ/tuần sản lượng biên ≈0). Ở tốc độ sinh học cá nhân thì bác ×10/×50. ×2 chỉ là giả thuyết **nội cá thể** trên bài kiểm neo không trần. ×10 chỉ có thể xuất hiện ở đòn bẩy hệ thống trong ngành không trần, sau khi tách công cụ, vốn và đội ngũ. ×50 là hiện tượng đuôi Pareto liên cá thể, cấm biến thành chuẩn hay lời hứa.
- **Nguồn:** `LT-19`, `BANG-HE-SO-NO-LUC-VA-NANG-LUC.md` (V3); `LT-27`, `SP-02 §2` (V4); `EVIDENCE.md` E-09, E-24; `DECISIONS.md` M-04, D-13, D-19.
- **Loại:** phát hiện độc đáo (phản biện chính giả thuyết của chủ dự án), có căn cứ.
- **Bằng chứng:** O'Boyle & Aguinis 2012 cùng phản chứng Beck, Beatty & Sackett 2014; Hunter, Schmidt & Judiesch 1990 (SDp 19/32/48% là **liên cá thể**); Nichols 2019; Brynjolfsson et al. 2025 (+14%, người mới +34%); Dell'Acqua 2023 (−19 điểm % ngoài biên AI). **Phản chứng/giới hạn:** ngưỡng bác bỏ bị đổi qua các vòng: V3 (LT-19) bác ×2 nếu tăng dưới 20%; V4 (D-19) bác nếu dưới 1,5× và bác thực dụng nếu dưới +30%. V4 tự gọi lỗi cũ là *Motte-and-Bailey*. Dải kỳ vọng Luyện Khí là "1.5×–2.5×" ở V3 (DAI-BANG, BANG-KHOANG-CACH) và "1.5×–2×" ở V4 (SP-02). **Không con số nào có nguồn thực nghiệm**; tất cả mang nhãn `[Tham số tạm]`. DECISIONS M-04 (Vòng 1) vẫn còn "Luyện Thể ~1.3–2.0×, Luyện Khí ~2–5×" không nguồn và chưa được đánh dấu là đã thay.
- **Độ tin cậy:** cao cho phần phản biện (tách liên cá thể khỏi nội cá thể, tách giờ khỏi giá trị); thấp cho mọi dải số.
- **Trạng thái:** Vương chấp nhận "Thước Đo Kép Đa Sóng" làm nền nghiên cứu. Ngưỡng vẫn là tham số tạm.
- **Liên hệ:** lore cảnh giới (Max/Astra), Thiên Cơ, kinh tế game.
- **Chuyển hóa / chứng thực:** xem hồ sơ 6.3. Kết luận: không đưa con số nào vào luật.

### LT-K-05 · Thước Đo Kép Đa Sóng và 4 chỉ báo nỗ lực chống Goodhart
- **Luận điểm:** Tiến bộ phải đo trên **bài kiểm neo cố định**, ít nhất 3 mốc (`T0→T_mid→T1`), **đồng thời** so với chuẩn tiêu chí của miền, để chặn việc chọn `T0` thấp hoặc nhiệm vụ dễ. Nỗ lực đo bằng hành vi chứ không bằng giờ hay cảm giác khổ: khối thực hành nhắm lỗ hổng, tỷ suất sửa lỗi sau phản hồi ngoại sinh, độ dốc thử thách có pha củng cố, và nhịp bền có sàn giấc ngủ. Mỗi chỉ báo có chốt chống "tick giả".
- **Nguồn:** `LT-27 §3–4`; `SP-02`; `EVIDENCE.md` E-31; D-19.
- **Loại:** có căn cứ khoa học (tâm trắc kinh điển) kết hợp thiết kế.
- **Bằng chứng:** Cronbach & Furby 1970; Rogosa, Brandt & Zimowski 1982; Glaser 1963. Cả ba chỉ được đọc tóm tắt và tài liệu ghi rõ điều này. Urbach 2014 (bảng kiểm hình thức) dùng làm cảnh báo. **Giới hạn:** "vùng lỗi 15–30%" không có nguồn; Wilson 2019 chỉ cho 15,87% trên bài phân loại nhị phân (E-18 tự cảnh báo). Chưa có bài kiểm neo hay rubric T3 thật cho miền nào.
- **Độ tin cậy:** cao cho nguyên lý đo; thấp cho khả thi trong app cục bộ.
- **Trạng thái:** chấp nhận làm nền nghiên cứu (PR #79). Chưa có hiện vật.
- **Liên hệ:** Truyền Đạo (rubric, nút tri thức); Thiên Tàng (cách ghi bằng chứng).
- **Chuyển hóa / chứng thực:** Tầng 5a đo độ tin cậy liên người chấm của rubric. Đây là điều kiện bác bỏ do chính E-31 đặt ra.

### LT-K-06 · Kiến trúc hai lớp cảnh giới, đồng hồ suy giảm đa tốc độ
- **Luận điểm:** Tách **Lớp 1** (Giáp Cốt Lục: thành tựu lịch sử có năm chứng thực, không bao giờ xóa) khỏi **Lớp 2** (Khí Mạch hiện hành: Sung mãn, Dưỡng thương, Mạch lắng, Mạch đứt, và ở V4 thêm "Chưa đối chiếu gần đây"). Mỗi loại năng lực có đồng hồ khác nhau. Thiếu dữ liệu trong app chỉ là "chưa đối chiếu", không chứng minh suy giảm.
- **Nguồn:** `LT-21 §6` (V3); `LT-25`, `SP-01` (V4); `EVIDENCE.md` E-27; D-14, D-20.
- **Loại:** quyết định thiết kế, dựa trên căn cứ.
- **Bằng chứng:** **[Tôi kiểm]** Tatel & Ackerman 2025 (Psychological Bulletin, 1.344 hiệu ứng từ 457 báo cáo): suy giảm 0,08 SD/tháng về độ chính xác (nửa đời ~6,5 tháng), 0,06 SD/tháng về tốc độ/hỗn hợp (~13 và ~11 tháng). Khớp đúng với E-27. Mujika & Padilla 2000; Bahrick 1984 (V3 tự sửa: đây là nghiên cứu cắt ngang). **Giới hạn:** các mốc "thể chất 2–4 tuần, thực thi 4–8 tuần, chuyên môn 3–6 tháng" là ngoại suy, không đo.
- **Độ tin cậy:** vừa–cao cho kiến trúc (vừa giữ phẩm giá thành tựu cũ, vừa trung thực về hiện tại); thấp cho mốc thời gian.
- **Trạng thái:** Vương đồng ý ở V3 (*"Thời gian thiếu dữ liệu chỉ có thể gợi ý nhu cầu kiểm tra lại, không chứng minh suy giảm"*, PR #76). V4 giữ "hai lớp cảnh giới, gồm trạng thái chưa đối chiếu gần đây" (PR #79).
- **Liên hệ:** **rất gần với nguyên tắc của Thiên Tàng**: tri thức mới không ghi đè nguồn cũ, và trạng thái hiện hành tách khỏi lịch sử.
- **Chuyển hóa / chứng thực:** UI hai lớp. Chứng thực: E-27 điều kiện 9 (người dùng có phân biệt được các trạng thái và có lạm dụng Dưỡng thương không).

### LT-K-07 · Cảnh giới cao (Kim Đan → Hóa Thần): đa nhánh bình đẳng, không cấp tự động
- **Luận điểm:** Kim Đan có hai nhánh ngang nhau: Sáng tạo Pro-c **hoặc** Độ tin cậy cực hạn (phẫu thuật, hàng không, nghệ nhân). Nguyên Anh có hai nhánh: Thể chế/Trường phái **hoặc** Nền tảng tri thức/công trình độc lập. Hóa Thần "chưa đủ căn cứ để lập tiêu chuẩn". App không tự cấp từ Kim Đan trở lên.
- **Nguồn:** `LT-25`, `SP-01`, `SP-02 §1` hàng 4–6; D-12 (V3), D-18 (V4); E-30.
- **Loại:** tư tưởng/quyết định thiết kế; giả thuyết dài hạn.
- **Bằng chứng:** Bereiter & Scardamalia, Hatano & Inagaki (đều trích thứ cấp); Jaques 1986 (lý thuyết tổ chức). **Không có dữ liệu thực nghiệm nào xác định ngưỡng**, và tài liệu tự thừa nhận điều này.
- **Độ tin cậy:** thấp với tư cách tiêu chuẩn. Giá trị chính là *chống thiên lệch nghề nghiệp* (không ép mọi người làm lãnh đạo hay chủ doanh nghiệp).
- **Trạng thái:** **đảo ngược giữa hai vòng**. D-12 (V3) "đóng băng tầm nhìn ngoài phạm vi app"; Vương đáp *"không đóng băng cảnh giới cao"* (PR #76); D-18 (V4) mở lại nghiên cứu. Bảng V3 (`DAI-BANG-CANH-GIOI.md`) vẫn giữ nguyên bản đóng băng và chỉ được ghi là "lưu trữ lịch sử".
- **Liên hệ:** lore thế giới (Max/Astra); LT-K-08.
- **Chuyển hóa / chứng thực:** chỉ nên làm nội hàm thế giới (NPC tiền bối mỗi người một nhánh). Không thể chứng thực trong app.

### LT-K-08 · Đạo chung × Đạo riêng và ma trận 5 tầng chứng thực A · B1 · B2 · C · D
- **Luận điểm:** Mọi người cùng một nền chung (6 trụ, C1–C6: tự chủ, thực thi, học, phán đoán, trách nhiệm, thích nghi). Đầu ra cảnh giới thì theo ít nhất 6 miền (kỹ thuật, nghệ nhân, nghiên cứu, kinh doanh, giáo dục, người có hoàn cảnh hạn chế), với độ nghiêm được cân chuẩn ngang nhau. Bằng chứng tách thành 5 tầng: A (cục bộ, nhất quán của người trung thực), B1 (tự khai có cấu trúc hoặc ẩn danh), B2 (link công khai chưa thẩm định), C (thẩm định độc lập), D (chưa thể đo). Cho phép RPL: định vị tạm ngay Ngày 1, xác nhận sau một chu kỳ thật.
- **Nguồn:** `LT-26`, `SP-03 §1–2`; D-10, D-20, D-21; Vương ở PR #79: *"Sổ Dấu Ấn Đời Thực luôn mở; phân biệt tự khai, chứng cứ và kiểm chứng."*
- **Loại:** quyết định thiết kế, kèm phát hiện độc đáo (thang chứng thực trung thực với giới hạn `localStorage`, "Gương Soi Danh Dự" D-16).
- **Bằng chứng:** chủ yếu là lập luận nhận thức luận; Urbach 2014. **Giới hạn:** cân chuẩn 6 miền là phán đoán của tác giả, chưa ai kiểm. RPL từng có kẽ hở cho nhảy thẳng Trúc Cơ (V4 tự sửa). D-17 (V3) "khóa RPL = 7 ngày" mâu thuẫn với D-20 (V4) "0 ngày chờ".
- **Độ tin cậy:** cao cho thang 5 tầng như một khung trung thực; thấp cho bảng tiêu chuẩn từng miền.
- **Trạng thái:** đã được chấp nhận về định hướng (PR #79).
- **Liên hệ:** **Thiên Tàng có thể dùng lại trực tiếp** thang A/B1/B2/C/D để gắn nhãn độ chứng thực của từng đơn vị tri thức. Liên hệ Truyền Đạo (readiness gates).
- **Chuyển hóa / chứng thực:** Sổ Dấu Ấn Đời Thực ("Tự chứng ngoài cõi"). Điều kiện bác bỏ: B1 tự phóng đại hơn B2/C trên 15 điểm % (SP-03).

### LT-K-09 · Khí chất, khí thế, khí tràng, thần vận: ba lớp hiện tượng, diễn giải, cơ chế
- **Luận điểm:** Các khái niệm tu tiên này mô tả hiện tượng xã hội có thật nhưng phải tách thành ba lớp: hiện tượng quan sát được, diễn giải văn hóa, và cơ chế đã kiểm chứng. Cơ chế gồm uy tín (Prestige) chứ không phải thống trị (Dominance), tin cậy ABI, điều tiết cảm xúc, và tín hiệu khó giả. Khí chất là *hệ quả* của năng lực và độ tin cậy tích lũy, không phải kỹ thuật tạo dáng. Tuyệt đối không gán năng lượng siêu nhiên.
- **Nguồn:** `LT-08/khi-chat-khi-the-than-van.md §2–3`; `LT-29`; E-14; M-06.
- **Loại:** có căn cứ khoa học để tách tư tưởng khỏi khoa học; đây là mẫu tốt về cách làm.
- **Bằng chứng:** Cheng et al. 2013; Henrich & Gil-White 2001; Mayer, Davis & Schoorman 1995; Antonakis 2011 (CLTs, tài liệu ghi d≈0.62, tôi không kiểm); Ranehill 2015 và Simmons & Simonsohn 2017 bác hiệu ứng hormone của power posing. **Giới hạn:** "khoảng lặng 2 giây" là đề xuất sáng tạo không nguồn. Stieger 2021 (LT-29) chỉ là RCT 1 tháng, tự báo cáo.
- **Độ tin cậy:** vừa–cao cho phân tầng và lệnh cấm; thấp cho mọi bài tập "rèn khí chất".
- **Trạng thái:** chưa merge; chưa vào GĐ 0a.
- **Liên hệ:** Thiên Uy (Kiếp Thú "uy áp tĩnh tại"); hành vi NPC; Văn Đạo.
- **Chuyển hóa / chứng thực:** tốt nhất là chuyển thành **quy luật thế giới**: NPC kính trọng người có thành tích được kiểm chứng, sợ kẻ đe dọa nhưng không kính trọng. Không nên thành bài tập cho người chơi.

### LT-K-10 · Thế và Cơ: Thành · Chuẩn · Dụng, điều kiện của trực giác, chống "resulting"
- **Luận điểm:** Giá trị của phán đoán không nằm ở việc dự đoán đúng (Chuẩn) mà ở việc quyết định cải thiện kết quả (Dụng). Nếu thưởng cho độ chính xác, người chơi sẽ chọn dự đoán an toàn vô dụng. Trực giác chỉ đáng tin trong môi trường có quy luật và phản hồi nhanh. Phải tách chất lượng quyết định khỏi kết quả (ma trận 4 ô). Hệ thống chỉ đặt hai sự kiện cạnh nhau ("Đối Trinh"), không tự suy nhân quả. "Cơ" là điểm can thiệp nhỏ nhất và sớm nhất trước khi Thế đổi chiều, kèm mốc "Last Responsible Moment".
- **Nguồn:** `LT-09/the-va-co.md §1–3`; E-20; kế thừa `md3-chiem-cot` và `nc2-thien-co` (chưa đọc).
- **Loại:** có căn cứ khoa học, cộng tư tưởng Thiên Đạo đã có từ trước.
- **Bằng chứng:** Kahneman & Klein 2009; Mellers et al. 2015 (Good Judgment Project); Denrell 2003; khung Murphy 1993 về ba loại "goodness" của dự báo (consistency/quality/value ↔ Thành/Chuẩn/Dụng). Ánh xạ này đúng với bài gốc theo hiểu biết của tôi; tôi không kiểm lại bằng web. **Giới hạn:** V3 tự rút Brier score khỏi vòng lặp tuần vì gây gánh nặng.
- **Độ tin cậy:** cao.
- **Trạng thái:** chưa merge.
- **Liên hệ:** **Thiên Cơ** (năng lực hỗ trợ quyết định), Quy Lão "Từng / Đang / Nếu" (D-03).
- **Chuyển hóa / chứng thực:** xem hồ sơ 6.2.

### LT-K-11 · Kiếp nạn và Thiên Uy: kính sợ đe dọa sinh bất lực; khó khăn chỉ tôi luyện khi có nguồn lực
- **Luận điểm:** Đặt người chơi trước một Kiếp Thú khổng lồ không tự sinh ra khát vọng. Kính sợ mang tính đe dọa và thiếu kiểm soát sẽ sinh ra bất lực, nên phải cho người chơi phát hiện sớm quyền làm chủ, có bậc thang khả thi và thước đo bất biến. Nghịch cảnh vừa phải tốt hơn cả không có và quá nhiều (đường chữ U). "Trưởng thành sau sang chấn" do tự khai không phản ánh thay đổi thật. Không bao giờ tạo khổ để tôi luyện.
- **Nguồn:** `LT-11`, `LT-15`; E-15, E-22; M-03; PA-05, PA-06.
- **Loại:** có căn cứ khoa học (cảnh báo), ứng dụng là giả thuyết.
- **Bằng chứng:** Gordon et al. 2017; Maier & Seligman 2016 (V1 tự rút tuyên bố "bật mạch vmPFC" vì dữ liệu gốc từ gặm nhấm); Lockwood & Kunda 1997 (bài tồn tại; con số "50% so với 6%" tôi không kiểm được); Seery, Holman & Silver 2010; Frazier 2009; Bakker & Demerouti 2017 (JD-R).
- **Độ tin cậy:** vừa–cao cho các lệnh cấm; thấp cho cơ chế game cụ thể.
- **Trạng thái:** chuyển giao cho Max/Astra (Thiên Uy 02/03). Vương: *"không tự ý sửa tọa độ hoặc phá kỳ ngộ/đồng hồ Kiếp Thú"* (PR #79).
- **Liên hệ:** Thiên Uy, Kiếp Thú, dân làng phản ứng theo pha.
- **Chuyển hóa / chứng thực:** quy luật thế giới (làng phản ứng theo pha 7, 30, 90 ngày). Chứng thực: đo "chai sạn" ở ngày 30 và 90 (EXPERIMENTS §3, giai đoạn 2).

### LT-K-12 · Thang nghiệm thu Tầng 0–6, công suất thống kê, điều kiện bác bỏ "HOẶC", an toàn lâm sàng
- **Luận điểm:** Tách rõ các tầng: tài liệu (1), nguyên mẫu (2), kiểm mã (3), thử 5–10 người cho khả dụng (4), pilot khả thi N=20–40 (5a), RCT đủ công suất có đối chứng chủ động, ITT, phân tích độ nhạy MNAR, người quan sát được làm mù và thang tác dụng phụ (5b), và quyết định của Vương (6). Test mã không phải bằng chứng phát triển con người. Điều kiện bác bỏ dùng logic HOẶC. Trước bài vượt né tránh thì sàng lọc PC-PTSD-5, nếu từ 3/5 trở lên thì dừng cứng và chuyển chuyên gia.
- **Nguồn:** `SP-09 §1–3`; `HO-SO-TIEU-CHUAN-NGHIEM-THU.md` (V3); D-17, D-24; E-32, E-33.
- **Loại:** có căn cứ phương pháp luận, kèm quyết định thiết kế.
- **Bằng chứng / [Tôi kiểm]:** tôi tính lại cỡ mẫu cho RCT hai nhánh với α=0,05 hai phía, power 0,8: d=0,30 cần ~175 mỗi nhánh; d=0,20 cần **~393** mỗi nhánh. Như vậy "n ≥ 175–350/nhánh" ứng với d≈0,30–0,21 và **thiếu so với chính dải d≈0,20–0,30 mà SP-09 nêu**. Mức "tuyển ~250–500/nhánh" với rơi mẫu 35–50% cũng sai số học: 350/(1−0,5)=700. Lời chỉ đạo ở PR #79 bắt đúng lỗi này (*"còn 350/nhánh nếu rơi 50% phải tuyển 700/nhánh"*). PR #82 được nói là đã sửa thành ≥394, nhưng tôi chưa đọc PR #82. PC-PTSD-5 (Prins 2016) là công cụ thật, ngưỡng 3 là chuẩn sàng lọc, nhưng chưa có bản tiếng Việt được thẩm định (tài liệu tự ghi).
- **Độ tin cậy:** cao cho cấu trúc thang; số liệu công suất có lỗi như trên.
- **Trạng thái:** Vương đồng ý thang 4 → 5a → 5b nhưng *"chưa cho phép tuyển người hay chi phí nghiên cứu"* (PR #79).
- **Liên hệ:** Codex (INV-01..08, TD-INV); **Thiên Tàng** (trường "trạng thái nghiệm thu" của đơn vị tri thức).
- **Chuyển hóa / chứng thực:** dùng nguyên văn làm trường `trạng thái` trong kho tri thức.

### LT-K-13 · Mô phỏng "hồ sơ đối kháng" là kiểm thử quy tắc, kết quả do tham số tự đặt
- **Luận điểm:** Hai mô phỏng Node (`sim-lt05`, `sim-lt03`) chỉ cho thấy một bộ quy tắc phản ứng thế nào với những hồ sơ giả định. Kết quả gần như hoàn toàn do xác suất mà tác giả tự gán cho mỗi hồ sơ.
- **Nguồn:** `EXPERIMENTS.md §1–2`; `experiments/*.mjs`; `DECISIONS.md` M-01, M-05, M-07, M-09; `DOI-CHUNG-G07-V1-VS-V2.md`.
- **Loại:** phát hiện phương pháp (cảnh báo).
- **[Tôi kiểm]:** chạy lại thì tái lập đúng từng byte (seed 20261228). Đọc mã: G-07 v1 loại mọi hồ sơ có `weeklyReportingMinutesTolerated < 22`. Hồ sơ P2 và P3 được đặt mức chịu đựng 8 và 6 phút, nên "G-07 loại oan 100% người chăm gia đình" là **hệ quả của cách đặt tham số**, không phải phát hiện. P9 có nhánh mã riêng (`p.id === 'P9_SlowGestationDomain' && horizonDays === 90 ? 1.42`). P6 (phụ thuộc AI) bị lọc vì tác giả gán `reproduceWithoutAIProb` thấp, đúng cái mà quy tắc v2 kiểm. Tài liệu có cảnh báo "không phải bằng chứng người thật", và Vòng 2 tự thừa nhận mô phỏng đã đánh giá v1 không công bằng (M-09). Tuy vậy **DECISIONS Phần A (M-01) vẫn để các tỷ lệ 96,8%, 79,2%, 100% ở cột "Bằng chứng bác bỏ"**, và LT-03 vẫn dẫn bảng 60,2% và 84,7%. Vì các vòng chỉ cộng thêm, lời đính chính và lời khẳng định cũ cùng tồn tại.
- **Độ tin cậy:** cao (đọc mã trực tiếp).
- **Trạng thái:** không ai phê duyệt các con số này.
- **Liên hệ:** Thiên Tàng phải gắn nhãn "mô phỏng, tham số tự đặt" để con số không trôi sang cụm khác như một bằng chứng.
- **Chuyển hóa / chứng thực:** giữ làm *bộ test hồi quy cho quy tắc* (Tầng 3). Cấm dùng làm căn cứ chọn thiết kế.

### LT-K-14 · Lát cắt Ngày 1 (GĐ 0a) và kiểm toán mã nguồn
- **Luận điểm:** Người mới phải được đồng hành ngay Ngày 1 mà không chờ RNG hay chờ tới ngày thứ 2. Có ba hạng mục: (1) gỡ 5 chốt chặn công pháp lõi trong `game/tu-hanh.js` (RANDOM_CHANCE, `story.open.length>1`, khóa `nhuoc-tuc`, `IN_PRACTICE_LIMIT`/`foundToday`, nút HUD); (2) cửa vào 1 chạm 0A/0B/có việc lõi, cùng Khế Ước Tuần; (3) Đèn Tĩnh Thất 3 chế độ nhịp sống (`standard`/`shift12`/`micro`). Giữ nguyên realm hiện có.
- **Nguồn:** `dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md`; `LT-30`; D-23; issue #81.
- **Loại:** quyết định thiết kế đã được duyệt để thực thi.
- **[Tôi kiểm] trên `main` (`8b89d65`):** `IN_PRACTICE_LIMIT=2`, `RANDOM_CHANCE=.25`, `FIND_GAP=3` có ở `game/tu-hanh.js:12`; điều kiện `t.story.open.length>1` ở dòng 111; `on-co` có `tool:{type:'spacing'}` (ở dòng 105, Brief ghi 98–108, lệch nhẹ) và ba cuộn `tool:{type:'none'}`; `game/realms.js` tồn tại; Luyện Khí Sơ kỳ ở mốc 145 (`game/content.js:123`). Nói chung khẳng định mã nguồn của V4 đúng.
- **Độ tin cậy:** cao về hiện trạng mã; hiệu quả với người dùng chưa có dữ liệu.
- **Trạng thái:** duyệt thực thi trên nhánh riêng (PR #79, issue #81). Chưa có mã ở nhánh nào. Bị chặn bởi cổng K-01/#65 và PR #71.
- **Liên hệ:** Truyền Đạo/Hóa Đạo (gói KU-01/02/15 ở PR #82); Codex; Claude (chủ schema).
- **Chuyển hóa / chứng thực:** INV-01 (thao tác dưới 30–60 giây/ngày, phiên đầu ≤5 phút) và TD-INV-06; sau đó Tầng 4 trên 5–10 người.

## 5. Đánh giá thực chất theo bảy câu hỏi

**(1) Giá trị nhất.** Có bốn thứ. Thứ nhất, *kỷ luật nhận thức luận* của cụm: tách rõ tiêu chuẩn năng lực, phương pháp tu luyện và phương pháp chứng thực; thang Tầng 0–6; thang chứng thực A/B1/B2/C/D (LT-K-08, LT-K-12). Thứ hai, *phép thử 4 cửa* (LT-K-01). Thứ ba, *kiến trúc hai lớp* (LT-K-06). Thứ tư, *các lệnh cấm có căn cứ*: không phạt chuỗi, không xấu hổ, không lấy thiếu ngủ hay số giờ làm thước đo, không chấm "tâm" bằng AI, không suy diễn nhật ký (D-04, E-09, E-13, E-21). Đây là thứ Thiên Mệnh dùng được ngay mà không cần thêm nghiên cứu. **[TL tự nói]** "33 cụm chứng cứ, 13 phiên phản biện"; **[Tôi kiểm]** phần lớn trích dẫn Vòng 1–2 mà tôi biết đều đúng tác giả, năm và chiều hiệu ứng (Hagger 2016, Vohs 2021, Credé 2017, Sinha & Kapur 2021, Pencavel 2015, Brynjolfsson 2025, Kluger & DeNisi 1996, Hunter 1990, Macnamara 2014).

**(2) Độc đáo.** Có ba điểm. (a) Phản biện chính giả thuyết ×2/×10/×50 của chủ dự án bằng cách phân rã 10–12 đại lượng và chỉ ra ngụy biện ergodic (LT-K-04). Tôi đánh giá đây là đóng góp trí tuệ thật của cụm. (b) Ánh xạ Thành/Chuẩn/Dụng sang mô hình Murphy, và quy tắc "Đối Trinh không suy nhân quả" (LT-K-10). (c) "Gương Soi Danh Dự": thừa nhận app `localStorage` không chống được gian lận chủ đích, nên bỏ bảng xếp hạng thay vì giả vờ kiểm chứng (D-16, M-07).

**(3) Có căn cứ khoa học: những gì tôi kiểm và thấy.**
- **Đúng:** Macnamara & Maitra 2019. Mỗi nhóm 13 người; giờ luyện một mình mỗi tuần là 22,69 (best), 30,65 (good), 9,58 (less); best luyện ít hơn good, p=0,024, d=−1,03. V4 đã sửa đúng lỗi "giờ tuần ≠ giờ tích lũy". Tatel & Ackerman 2025 khớp hoàn toàn. Stieger 2021: N=1.523, 875 người bắt đầu (rơi 42,5%), nhóm chờ chỉ 1 tháng, so sánh RCT ở 1 tháng là d=0,44/−0,41 so với −0,12/−0,02, quan sát viên do người tham gia tự đề cử. V4 sửa đúng việc nhầm nội nhóm với RCT.
- **Lệch nhẹ (V4):** trong LT-29 và E-32, "Neuroticism d=−0,22 n.s. theo người quan sát" là ghép sai. Bài gốc (theo bản tóm tắt tôi đọc qua WebFetch) cho d=−0,22 n.s. là hiệu ứng quan sát viên **gộp mọi mục tiêu giảm**, còn Neuroticism −0,22 là *tự báo cáo* từ posttest đến follow-up. Kết luận rút ra ("đừng suy diễn từ khác biệt p-value") vẫn đúng, nhưng đem 0,22 của Conscientiousness so với −0,22 của nhóm gộp là so khập khiễng. Độ chắc của tôi: vừa, vì đọc qua bản tóm tắt tự động.
- **Sai:** E-05 gán phân tích MCII cho Nếu–Thì, và lỗi lan sang LT-24 (LT-K-03). E-03 thu hẹp khoảng hình thành thói quen.
- **Không có căn cứ:** mọi tham số thời lượng và tỷ lệ (6h/18h, 14 ngày, 4–6 tuần và ≥12–18 buổi, 15–30% lỗi, ≥80% đêm kiểm soát được, 1,5–2,5×, +30%, +5 điểm %, +15 điểm %). Phần lớn có gắn nhãn `[Tham số tạm]`, và đó là điểm trung thực. Nhưng SP-02 hàng 1 gắn `[Có bằng chứng tương đối vững về nguyên lý]` cho cả một bậc cảnh giới, nên dễ đọc thành bậc ấy có căn cứ.
- **Tách khoa học khỏi ẩn dụ:** tốt ở LT-08 (bảng 3 lớp) và LT-29 (cấm gán siêu nhiên). Yếu ở toàn bộ trục cảnh giới. "Luyện Thể → Luyện Khí → Trúc Cơ → Kim Đan" là **tư tưởng/khung trò chơi** được dán nhãn khoa học từng phần. Ánh xạ sang Fischer 1980, Jaques 1986 hay Bereiter là tương tự gợi ý, không phải bằng chứng cho các bậc. Vương đã nói rõ: *"không mặc định số kỳ hay tiêu chuẩn đã được khoa học xác nhận"* (PR #76).

**(4) Giả thuyết cần kiểm chứng.** Có năm. (a) Khoảng Lắng có giảm "bỏ hẳn bốc đồng" mà không tăng bỏ app không. (b) Phép thử 4 cửa có hiểu và làm được trong ≤5 phút cho bước đầu không. (c) Thang Phản hồi 4 Bậc $0 có tạo giá trị hơn "ghi chú + AI miễn phí" cho người tự học ngoài ngành IT ở Việt Nam không. Chính OPEN-QUESTIONS §6.2(b) gọi đây là câu hỏi sống còn, và tôi đồng ý. (d) ×2 nội cá thể trên bài kiểm neo. (e) Đèn Tĩnh Thất 3 chế độ có công bằng thật với người làm ca không.

**(5) Thành quả quan trọng chưa được kế thừa.** (a) **Không gì vào `main`**; GĐ 0a chưa có dòng mã nào ([Tôi kiểm]). (b) Bộ bất biến INV-01..08 và chuỗi "lệnh cấm có căn cứ" chưa thành test thật. (c) LT-K-09 (khí chất làm quy luật NPC) và LT-K-10 (Thế và Cơ cho Thiên Cơ) chưa được nối vào hướng "thế giới tự hấp thụ tri thức" mà Vương đặt ra ở PR #79 §2. Đây là chỗ cụm này có giá trị nhất cho dòng (B) "phát triển chính thế giới" nhưng gần như chưa được khai thác. (d) Cụm có quá nhiều tài liệu so với độ sâu: khoảng 1,1 MB qua 4 vòng trong khoảng 18 giờ (`426be93` lúc 28/12 17:34 đến `4c7f145` lúc 29/12 11:31). Vương đã chặn hướng này: *"Không mở thêm vòng nghiên cứu đại cảnh giới chung chỉ để tăng khối lượng tài liệu"* (PR #79).

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.**
- *Giữa các vòng ([Tôi kiểm] bằng git diff):* mọi vòng chỉ cộng thêm, nên lời khẳng định cũ và lời đính chính cùng sống. Cụ thể: M-01 (mô phỏng bác G-07) so với M-09 (mô phỏng không công bằng); D-12 đóng băng Kim Đan+ so với D-18 mở lại; D-14 có 4 trạng thái so với D-20 có 5; D-17 RPL 7 ngày so với D-20 0 ngày; ngưỡng bác ×2 là dưới 20% (LT-19) so với dưới 1,5× / dưới +30% (D-19); dải 1,5–2,5× so với 1,5–2×; M-04 1,3–2× / 2–5× không nguồn; 18h (E-11, E-12, LT-03:101) so với 6h/qua đêm (D-17, PA-02). README gọi các bảng V3 là "lưu trữ lịch sử", nhưng chính *tài liệu gốc* (LT-xx, EVIDENCE) không có dấu "đã bị thay bởi D-xx", nên AI khác đọc lẻ một tệp sẽ lấy nhầm số cũ.
- *Tự gán nhãn:* "Tầng 1 — Đã hoàn thành nghiên cứu", "đã qua 13 phiên phản biện độc lập". Các phản biện là agent AI do cùng chủ trì điều phối. Tài liệu có thừa nhận điều này ở DECISIONS Phần B, nhưng README trình bày như một con dấu chất lượng.
- *Với cụm khác:* Luyện Tâm, Truyền Đạo (#77, #80) và Hóa Đạo (#82) chồng lấn mạnh: cùng nút tri thức, cùng readiness gates, cùng gói GĐ 0a. Hóa Đạo sửa tiếp SP-09 của Luyện Tâm trên nhánh khác. Nguồn của một tham số vì vậy đã bị tách khỏi tài liệu gốc.
- *Văn phong:* tài liệu dùng nhiều chữ in đậm, "tuyệt đối", "100%", "khớp 100% mã nguồn". Riêng chữ "khớp 100%" bị chính mã phủ nhận nhẹ (on-co ở dòng 105, Brief ghi 98–108). Kiểu viết này làm giảm độ tin của những khẳng định thật.

**(7) Vấn đề đã phát hiện nhưng chưa giải quyết.** Có sáu việc. (a) Cỡ mẫu 5b (SP-09) sai số học; Vương đã chỉ ra, có thể đã sửa ở PR #82 nhưng chưa sửa tại chỗ. (b) Chưa có bản tiếng Việt thẩm định của PC-PTSD-5 và các thang ISI, OLBI. (c) "Vietnamese cold-reader test" được đề xuất từ Vòng 1, đến nay chưa chạy. (d) Bất đồng giọng điệu "Thiên Cơ Trực Ngôn" (Truyền Đạo) với "Văn phong Tĩnh lặng" vẫn để ngỏ. (e) Lỗi `Tạ Vân` bị bỏ lỡ ở 3/4 nhánh `stream` (LT-30) mới có đề xuất đường dự phòng, chưa sửa. (f) E-05 và các con số mô phỏng chưa được đính chính trong tệp gốc.

## 6. Ứng viên hồ sơ chuyển hóa

### 6.1. Khế Ước Tuần có Khoảng Lắng (từ LT-K-02 và LT-K-03) → nên thực thi (đã duyệt cho GĐ 0a)
- **Tri thức:** phản kháng tâm lý khi mất tự chủ (Rains 2013); BYAF làm tăng sự đồng ý tự nguyện (Carpenter 2013); xấu hổ dẫn tới che giấu (Tangney 2007); Nếu–Thì có hiệu ứng nhỏ nhưng thật.
- **Nguyên lý:** bảo vệ ý định dài hạn trước quyết định bốc đồng, nhưng không bao giờ khóa quyền điều chỉnh.
- **Năng lực Thiên Mệnh:** Trưởng lão hoặc bảng làng nhận một khế ước tuần gồm 1 câu "Khi…, ta sẽ…". Đổi cách hoặc dời lịch chỉ cần 1 chạm. Muốn bỏ hẳn thì chờ qua đêm, sau đó được nhắc lại đúng lý do mà người chơi tự ghi. Trượt từ 3 lần trở lên thì NPC đề nghị đổi cách, không trách.
- **Trải nghiệm người chơi:** tôn trọng, không bị phán xét, giữ thể diện.
- **Giá trị thực tế:** giảm việc bỏ cam kết vì cảm xúc nhất thời, không tạo vòng xấu hổ.
- **Chứng thực:** Tầng 3 qua INV-01, INV-03, INV-05. Tầng 4 ABAB 6h so với qua đêm trên 6–10 người ngoài nhóm: đo tỷ lệ tự đổi ý giữ cam kết, điểm khó chịu và thời gian thao tác (EXPERIMENTS §3). Trước đó phải thống nhất 6h hay 18h.

### 6.2. Thế và Cơ cho Thiên Cơ: "Đối Trinh" và mốc đổi hướng (từ LT-K-10) → nên nghiên cứu nguyên mẫu nhỏ, chưa đưa vào 0a
- **Tri thức:** trực giác chỉ đáng tin khi có quy luật và phản hồi (Kahneman & Klein); tỷ lệ nền và cập nhật nhỏ (Mellers); Chuẩn khác Dụng (Murphy); thiên lệch sống sót (Denrell).
- **Nguyên lý:** hệ thống không phán nhân quả. Nó chỉ đặt hai sự kiện cạnh nhau và nhắc mốc đổi hướng do chính người chơi đặt.
- **Năng lực Thiên Mệnh:** khi lập một việc lớn, Thiên Cơ hỏi 1 câu: "Nếu đến [ngày] mà [điều kiện] chưa xảy ra, ta sẽ đổi hướng thế nào?". Đến ngày đó, Thiên Cơ chỉ đưa ra lại đúng câu ấy. Không chấm Brier, không suy đoán.
- **Trải nghiệm người chơi:** cảm giác được một bậc thầy tĩnh lặng nhắc "Cơ" đúng lúc, giữ chất tu tiên.
- **Giá trị thực tế:** chống chi phí chìm, giúp xoay hướng sớm.
- **Chứng thực:** E-20 điều kiện 9 (nếu tăng gánh nặng mà không cải thiện quyết định sau hơn 10 lần đối chiếu thì bác). Tầng 4 đo tỷ lệ người tự đặt mốc và tỷ lệ thật sự xoay hướng hoặc dừng đúng mốc. Hiệu quả thật cần đối chứng nên ít nhất phải tới Tầng 5a.

### 6.3. Hệ số ×10/×50 và cảnh giới Kim Đan+ làm tiêu chuẩn người chơi (từ LT-K-04 và LT-K-07) → **chưa nên thực thi** dưới dạng luật hay chỉ số
- **Tri thức:** đuôi Pareto là hiện tượng liên cá thể và chịu chi phối của vốn, may mắn, thời điểm (O'Boyle 2012 cùng phản chứng Beck 2014); không có dữ liệu cho ngưỡng cá nhân.
- **Kết luận:** mọi con số (×2, 1,5–2,5×, +30%) và mọi ngưỡng Kim Đan+ đều không có căn cứ. Biến chúng thành điều kiện cảnh giới sẽ thưởng cho việc chọn `T0` thấp hoặc khoe vốn và đội ngũ. Vương cũng đã chốt *"không ban hành Thiên Luật từ Tầng 1. Không tự cấp Kim Đan+."*
- **Hướng thay thế an toàn:** chuyển thành **nội hàm thế giới** (dòng B ở PR #79). Ví dụ: tiền bối Kim Đan theo hai nhánh bình đẳng (một nghệ nhân bậc thầy có độ tin cậy cực hạn, một người sáng tạo), và lore nói rõ rằng đòn bẩy hệ thống khác với sức người. Như vậy giữ được chất tu tiên mà không hứa hệ số. Chứng thực chỉ ở mức cold-reader test: người đọc có hiểu nhầm thành lời hứa "mạnh gấp 10 lần" không.

---

*Ghi chú cho Thiên Tàng:* ba thứ của cụm này nên được dùng lại làm khung cho cả kho: thang trạng thái Tầng 0–6, thang chứng thực A/B1/B2/C/D, và nguyên tắc hai lớp (lịch sử không xóa, hiện hành có trạng thái). Bài học ngược lại cũng quan trọng: vì các vòng chỉ cộng thêm mà không có liên kết "bị thay bởi", tri thức cũ và tri thức đính chính cùng tồn tại ngang hàng. Kho Thiên Tàng phải có trường `thay_bởi`/`đính_chính` gắn vào chính đơn vị gốc.
