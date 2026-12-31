# Khảo chứng 02 · Thiên Tàng 02 (30/12/2026)

Người làm: Claude khảo chứng (Thiên Tàng 02). Mọi sửa đơn vị có sẵn đi qua `cong-cu/sua_don_vi.py` (tự thêm `lich_su`). Hai đơn vị mới viết theo khuôn. Không xóa gì, không sửa nhánh nào, không ghi lên GitHub.

Cách đọc nguồn web: mỗi trang được mở bằng công cụ đọc web, công cụ này trả bản tóm lược tự động kèm trích ngắn nguyên văn, không phải toàn văn. Vì thế mọi "đã mở bài gốc" ở đây có nghĩa là đã mở trang tóm tắt hoặc toàn văn qua lớp tóm lược đó. Nguồn trong repo được đọc bằng `git show`/`git grep` trên bản sao chỉ đọc, ở các commit đã neo.

## Cảnh báo của bộ kiểm

| Lúc | Kết quả `kiem_kho.py` |
| --- | --- |
| Trước (30/12, đầu phiên) | ĐẠT: 126 đơn vị, 285 liên kết, **26 cảnh báo** (7 "độ tin cậy cao nhưng không có bằng chứng người thật hay kiểm lại", 19 "chưa ghi nguon_goc") |
| Sau Việc 1 | ĐẠT: 144 đơn vị, 372 liên kết, 26 cảnh báo (tăng đơn vị là do tác nhân khác thêm TT-HD-101…116 và do hai đơn vị đính chính) |
| Sau Việc 2a | 19 cảnh báo |
| Sau Việc 2b, cuối phiên | **ĐẠT: 144 đơn vị, 372 liên kết, 0 cảnh báo** |

## Việc 1 · Lỗi trích dẫn đã biết, kiểm ở bài gốc

### (a) Wang, Wang & Gai 2021 và nguồn đúng cho Nếu–Thì
- PMC8149892 = Wang, Wang & Gai 2021, *Frontiers in Psychology* 12:565202, doi 10.3389/fpsyg.2021.565202. Chủ đề: **MCII** (đối chiếu tinh thần + ý định thực thi). 21 nghiên cứu thực nghiệm, 24 cỡ hiệu ứng độc lập, N = 15.907; g = 0,336 (95% CI 0,229–0,443); trim-and-fill (bỏ 8) còn 0,242 (0,143–0,342). Can thiệp do người thực hiện g = 0,465, qua văn bản g = 0,277.
- **Về RCT:** bài không nói gì về ngẫu nhiên hóa. Không có chữ RCT hay quasi; mục Giới hạn chỉ nêu số nghiên cứu ít. Tiêu chí nhận: có nhóm can thiệp và nhóm chứng, nghiên cứu thực địa (loại nghiên cứu chỉ trong phòng thí nghiệm). Vậy "21 RCT" của Hóa Đạo không có căn cứ, và câu "tác giả nói rõ không phải tất cả là RCT" mà Thiên Tàng 01 ghi ở ba đơn vị cũng không có trong bài. **Đây là lỗi của chính Thiên Tàng 01, nay đính chính.**
- Chữ "thực địa" ở LT-24 đúng (Wang chỉ nhận nghiên cứu thực địa), chỉ can thiệp bị gắn sai.
- Nguồn đúng cho Nếu–Thì: Gollwitzer & Sheeran 2006, *Advances in Experimental Social Psychology* 38:69–119, doi 10.1016/S0065-2601(06)38002-1: **94 phép thử độc lập, d = 0,65**, khớp con số ở E-05 và TT-TCO-005. Trang không cho số người tham gia. Bổ sung: Sheeran, Listrom & Gollwitzer 2025, *European Review of Social Psychology* 36(1):162–194: 642 phép thử, 0,27 ≤ d ≤ 0,66 theo loại kết cục.
- Hệ quả cho luận điểm TT-LT-003: vế "Nếu–Thì hữu ích nhưng hiệu ứng thực địa nhỏ" chỉ dựa vào Wang 2021, nên mất căn cứ. Đã tạo **TT-LT-101** thay TT-LT-003.

### (b) Hai bộ số Macnamara
- Bài gốc 2014 (PMID 24986855): 26% trò chơi, 21% âm nhạc, 18% thể thao, 4% giáo dục, dưới 1% nghề nghiệp.
- Đính chính 2018 (*Psychological Science* 29(7), doi 10.1177/0956797618769891): lỗi là dùng sai công thức hiệu chỉnh và áp cho từng cỡ hiệu ứng. Số đúng: r̄ = .38 (95% CI .33–.42), 14% phương sai (11–18%); trò chơi 24%, âm nhạc 23%, thể thao 20%, giáo dục 5%, nghề nghiệp 1% (p = .377). Tác giả nói đính chính không đổi thực chất kết luận.
- Trên nhánh `research/truyen-dao-03@985cf9e`: TDE-12 dùng số 2014; I#E14 và dot-3/B dòng 71 dùng số đính chính. Cả hai bộ đều có thật; bộ đúng để trích là bộ 2018.
- Lỗi mới tìm ra: luận điểm TT-TD-002 viết luyện tập "giải thích phần lớn biến thiên ở miền có luật ổn định". Con số cao nhất ở cả hai bộ là 26%. Tài liệu nguồn viết "tỷ trọng đáng kể", nên lỗi do Thiên Tàng 01 ghi. Đã tạo **TT-TD-101** thay TT-TD-002.

### (c) Budzyń 2025: E21 hay E33
- `research/truyen-dao-03@985cf9e`, `docs/truyen-dao/dot-3/I-SO-CHUNG-CU-VA-VAN-DE-MO.md`: Budzyń nằm ở **E21** (dòng 268–277, cùng Bastani và Kestin). E33 (dòng 425) là Sharma 2023 (xu nịnh LLM) và Buçinca 2021. Dòng 457 của chính sổ ghi "`E21` Bastani/Budzyń; `E33` Sharma/Buçinca". Không tệp nào trên nhánh gán Budzyń cho E33.
- `research/hoa-dao-01@9b80c43` ghi "E33" ở 5 chỗ: `docs/hoa-dao/EVIDENCE.md:22`, `docs/hoa-dao/SP-02-kho-tri-thuc-loi.md:153`, `lab/hoa-dao/engine/knowledge-base.js:498, 501`, `lab/hoa-dao/hoa-dao-standalone.html:724, 727`. **Mã đúng là E21.** Sửa các tệp này là việc của người phụ trách nhánh Hóa Đạo.

### (d) Singh 2024 và Stieger 2021
- Singh, Murphy, Maher & Smith 2024, *Healthcare* 12(23):2488: 20 nghiên cứu, N = 2.601; 4 nghiên cứu báo thời gian; trung vị 59–66 ngày, trung bình 106–154 ngày, cá nhân 4–335 ngày. **Phần Kết luận của tác giả viết "typically require 2–5 months to develop".** Vậy nhận định "‘2–5 tháng’ là thu hẹp" của Thiên Tàng 01 sai; E-03 chép đúng lời tác giả, chỉ thiếu ghi rằng mới có 4 nghiên cứu và dải cá nhân rất rộng.
- Stieger et al. 2021 (PMC7923371): N = 1.523, 875 người bắt đầu, nhóm chờ 1 tháng: khớp. −0,22 xuất hiện ở hai chỗ: người quan sát, gộp mọi mục tiêu giảm, không có ý nghĩa; và tự báo cáo, Neuroticism, từ posttest tới follow-up, có ý nghĩa. +0,22 là người quan sát, Conscientiousness, chỉ ở mẫu Starters. Nhận định "ghép sai" của Thiên Tàng 01 đúng. Thêm một sắc thái: 0,44/−0,41 và −0,12/−0,02 là d trong từng nhánh, không phải d giữa nhóm.

## Bảng mọi thay đổi

| id | Trước → sau | Lý do | Nguồn đã mở |
| --- | --- | --- | --- |
| TT-LT-101 (mới) | — → đơn vị `khoa-hoc`, `cao`, `de-xuat`, `thay_the_cho: TT-LT-003`, liên hệ `thay-the` | Luận điểm Nếu–Thì và thói quen viết lại theo nguồn đúng; nguồn chính của từng vế đã mở (Deci 1999, Gollwitzer & Sheeran 2006, Singh 2024; Hagger/Vohs đã được khảo sát kiểm) | https://pure.ewha.ac.kr/en/publications/a-meta-analytic-review-of-experiments-examining-the-effects-of-ex/ · https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f · https://kops.uni-konstanz.de/handle/123456789/69905 · https://pubmed.ncbi.nlm.nih.gov/39685110/ · https://www.mdpi.com/2227-9032/12/23/2488 · https://pmc.ncbi.nlm.nih.gov/articles/PMC11641623/ |
| TT-LT-003 | `de-xuat` → `loi-thoi`; thêm `thay_the_boi: TT-LT-101`; +3 bằng chứng `kiem-lai`; +3 dòng `[ĐÍNH CHÍNH 30/12]` | Vế "hiệu ứng thực địa nhỏ" mất căn cứ; hai nhận định của Thiên Tàng 01 sai (câu về RCT, "thu hẹp") | https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/ · https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.565202/full · các URL Gollwitzer, Sheeran, Singh ở trên |
| TT-TD-101 (mới) | — → `khoa-hoc`, `vua`, `de-xuat`, `thay_the_cho: TT-TD-002` | Luận điểm dùng số đính chính 2018, bỏ chữ "phần lớn" | https://journals.sagepub.com/doi/10.1177/0956797618769891 · https://pubmed.ncbi.nlm.nih.gov/24986855/ |
| TT-TD-002 | `de-xuat` → `loi-thoi`; `thay_the_boi: TT-TD-101`; +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]` | "Phần lớn biến thiên" sai so với cả hai bộ số | như trên |
| TT-HD-006 | +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]`; +liên hệ `ke-thua` → TT-LT-101 | Câu "tác giả nói rõ không phải tất cả là RCT" không có trong bài | https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/ · https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f |
| TT-TT-111 | +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]`; +liên hệ `lam-ro` → TT-LT-101 | Như trên; thêm ghi chú chữ "thực địa" ở LT-24 là đúng | PMC8149892, Frontiers, hai trang kops ở trên |
| TT-TD-003 | +1 `kiem-lai` (mã E21/E33, 5 chỗ sai ở Hóa Đạo); mức tin cậy giữ `vua` | Xác nhận E21 đúng, E33 sai | `git grep` trên `research/truyen-dao-03@985cf9e`, `research/hoa-dao-01@9b80c43` |
| TT-LT-009 | +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]` (d trong-nhánh, không phải d giữa nhóm); mức giữ `vua` | Xác nhận nhận định ghép sai −0,22 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7923371/ |
| TT-LD-012 | `cao` → `vua` | Chỉ có tự thuật; không chạy lại được ca hai tab Chromium | — |
| TT-SM-001 | `cao` → `vua`; +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]` | Đối chiếu README với tệp đo: khớp 5/6 số, ô "sáng ngược" ghi 36% trong khi tệp đo 33,6%; chưa chạy lại (không có trình duyệt) | `research/gp01-sinh-menh@9ffb82d` `…/C-ket-xuat-anh-sang-hieu-nang/evidence/light-error-rotation.json` |
| TT-SM-005 | `cao` → `vua` | Chỉ có tự thuật | — |
| TT-SM-014 | `cao` → `vua` | Chỉ có mô phỏng và AI chấm AI | — |
| TT-SM-006 | `cao` → `vua` (Việc 3) | Cùng kiểu bằng chứng với TT-SM-005; bằng chứng `kiem-lai` chỉ xác nhận hai công trình nói cùng một điều | — |
| TT-TCO-002 | giữ `cao`; +1 `kiem-lai`; `ly_do` viết lại | Khung ba nghĩa khớp Murphy 1993; hai câu Goodhart ghi rõ là suy luận chưa kiểm | https://scispace.com/papers/what-is-a-good-forecast-an-essay-on-the-nature-of-goodness-5773bc5c0f |
| TT-TCO-005 | `cao` → `vua`; +1 `kiem-lai` | Bốn điều kiện là tổng hợp sáu nguồn; mới mở một (Gollwitzer & Sheeran 2006) và phân nhóm của Wang 2021 | kops (Gollwitzer & Sheeran) · Frontiers (Wang) |
| TT-TCO-011 | `cao` → `vua`; +1 `kiem-lai`; +1 `[ĐÍNH CHÍNH 30/12]` | Ba trong sáu nguồn khớp; khung "bốn chỗ" chưa kiểm đủ; "rõ hơn" là nói quá (r 0,313 so với 0,259–0,262, tương quan) | https://pubmed.ncbi.nlm.nih.gov/16536643/ · https://ideas.repec.org/a/nat/nature/v600y2021i7889d10.1038_s41586-021-04128-4.html · https://pmc.ncbi.nlm.nih.gov/articles/PMC7799745 |
| TT-TG-006 | giữ `cao`; +1 `kiem-lai`; `ly_do` viết lại (Việc 3) | Đọc mã main xác nhận hai vế cơ chế khóa; "10–15 phút" ghi là chưa kiểm | `main@8b89d65`: `game/character.js:20`, `game/realms.js:50`, `game/exploration.js` |
| TT-GCL-004, TT-LD-001, TT-LD-002, TT-TG-001, TT-TG-002, TT-TG-003 | `nguon_goc`: thiếu → `xac_minh: van-ban-da-merge` | Nội dung nằm trong GAME_VISION.md đã merge (PR #31 `a09e0a7`, PR #37 `d50a203`). `tac_gia_thuc` ghi "không tách được": mọi commit 09/12 vào tệp có tác giả git là Claude | `git log main -- GAME_VISION.md` |
| TT-LD-003 | `nguon_goc`: thiếu → `van-ban-da-merge` + `ghi_chu` | Trạng thái `da-duyet` dựa trên GAME_VISION; phần thêm của quyết định 29/12 ghi riêng là thuật lại chưa kiểm | như trên; `gh api` bình luận 8187232404 |
| TT-LD-010, TT-LT-001, TT-LT-004, TT-LT-005, TT-LT-008, TT-LT-012 | `nguon_goc`: thiếu → `thuat-lai-chua-kiem` | Nguồn là PR #79 issuecomment-8187232404: đăng bởi tài khoản chung lúc 29/12 13:34 UTC, viết ở ngôi thứ ba ("Vương đã đồng ý…") | `gh api repos/…/issues/comments/8187232404` (chỉ đọc) |
| TT-LD-009 | `nguon_goc` → `thuat-lai-chua-kiem` | CREATIVE_STANDARD ký "Vương Phạm" nằm trên nhánh, đăng qua tài khoản chung; #49, #79 là AI thuật lại | — |
| TT-LT-002, TT-LT-014 | `nguon_goc` → `thuat-lai-chua-kiem` | Issue #81, đăng qua tài khoản chung | — |
| TT-LT-006, TT-LT-007 | `nguon_goc` → `thuat-lai-chua-kiem` | PR #76 và #79, đăng qua tài khoản chung | — |
| TT-LD-014 | `nguon_goc` → `thuat-lai-chua-kiem`, người chuyển ghi: Max | RESEARCH_INDEX do Max lập; khảo sát không tìm thấy lời gốc | — |

Không đơn vị nào được nâng mức xác minh lên `truc-tiep-cua-vuong` hay `vuong-xac-nhan-trong-kenh`: phiên này không có nguồn kiểm được chứa lời Vương tự gõ.

## Việc 3 · Chuẩn hóa thang tin cậy

Quy tắc đã áp, để mọi tác nhân dùng cùng một cách:
1. `cao` cho `khoa-hoc`/`gia-thuyet`/`phat-hien`/`bai-hoc` chỉ khi nguồn chính của **mỗi vế** trong luận điểm đã được mở ở bài gốc, chạy lại hay đo lại (`kiem-lai`), hoặc có `nguoi-that`. Phần còn lại phải ghi trong `ly_do` là suy luận chưa kiểm.
2. Một `kiem-lai` chỉ xác nhận rằng "nguồn nói vậy" hay "hai công trình nói cùng một điều" không đủ để giữ `cao` cho một phép đo.
3. Chỉ có `tai-lieu-khoa-hoc` "theo tài liệu dẫn", `mo-phong`, `ai-cham-ai` hay `tu-thuat` thì tối đa `vua`.

Rà 54 đơn vị thuộc bốn loại trên (không tính 16 đơn vị TT-HD-101…116 của tác nhân khác, đều ở `vua`/`thap`). Lệch thấy rõ: cụm Sinh Mệnh và cụm Thế–Cơ cho `cao` khi chỉ có tự thuật, mô phỏng hay tài liệu dẫn, trong khi Luyện Tâm, Truyền Đạo, Kiến Mệnh, Văn Đạo cho `vua` với cùng kiểu bằng chứng. Đã sửa: TT-SM-001, 005, 006, 014, TT-TCO-005, 011, TT-LD-012 (xuống `vua`). Giữ `cao` có lý do đã ghi: TT-TCO-002, TT-TG-006, TT-LT-101. Các đơn vị `cao` còn lại (TT-HD-007, TT-KM-002, TT-KM-006, TT-LD-008, 009, 011, 013, TT-LT-012, 013, TT-TC-005, TT-TD-004) đều có `kiem-lai` chạy lại mã, đếm lại hoặc đọc trực tiếp đúng thứ luận điểm khẳng định, nên giữ nguyên.

## Kết quả âm (không kiểm được hoặc không xác nhận được)

1. Budzyń 2025: khoảng tin cậy −6,0 điểm % (−10,5 đến −1,6) ghi trong sổ I#E21 chưa kiểm ở bài gốc. Tìm kiếm chỉ ra trang kho Warwick, và công cụ đọc web bị từ chối hai lần (không đọc được robots.txt).
2. Gollwitzer & Sheeran 2006: không kiểm được số người tham gia (trang tóm tắt không ghi) và không tách được hiệu ứng thực địa với phòng thí nghiệm.
3. Sheeran, Listrom & Gollwitzer 2025: chỉ đọc tóm tắt; không có một d gộp.
4. Macnamara 2014: con số "88 nghiên cứu" của TDE-12 chưa kiểm (tóm tắt PubMed không ghi số nghiên cứu).
5. Deci 1999: trang PubMed trả trang trống; đọc được tóm tắt qua trang của Ewha. Howard 2021 chưa mở.
6. TT-TCO-005: Fischhoff & Beyth 1975, Neal 2011, Buehler 1994, Wohl 2010, Oettingen & Mayer 2002 chưa mở. TT-TCO-011: Buyalskaya 2023, Dunlosky 2013, Ghibellini & Meier 2025 chưa mở. TT-TCO-002: FitzRoy 1863 chưa mở.
7. TT-SM-001: không chạy lại được bench (không có trình duyệt trong môi trường); chỉ đối chiếu báo cáo với tệp đo.
8. TT-LD-012, TT-SM-005, TT-SM-014: không chạy lại được ca nào; chỉ hạ mức.
9. Không tìm thấy nguồn kiểm được nào chứa lời Vương tự gõ cho 12 đơn vị `dinh-huong`; tất cả để `thuat-lai-chua-kiem`.
10. Stieger 2021 và Wang 2021 được đọc qua bản tóm lược tự động của toàn văn; Thiên Tàng 01 cũng đọc theo cách tương tự. Chưa ai đọc PDF từng dòng.

## Việc còn lại, không thuộc quyền của phiên này

- Sửa 5 chỗ "E33" thành "E21" trên `research/hoa-dao-01`, bỏ "21 RCT" ở KU-01, chuyển Wang 2021 sang `kinh-mong`/WOOP: người phụ trách nhánh Hóa Đạo.
- Ghi dấu thay thế cho TDE-12 trên `research/truyen-dao-03`: người phụ trách nhánh Truyền Đạo.
- Sửa ô 36% → 33,6% ở README luồng C của GP01: người phụ trách nhánh.
- Chỉ số "Đính chính" ở `DE_AN_VAN_HANH.md` §6 nay là 2 đơn vị `loi-thoi` có `thay_the_boi` / 3 lỗi đã biết, cộng 3 nhận định sai của chính Thiên Tàng 01 được đính chính bằng dòng `[ĐÍNH CHÍNH 30/12]`. Phiên này không sửa tệp đề án.
- Điểm yếu công cụ: `sua_don_vi.py` chỉ đặt cả trường, nên muốn nối một mục vào `bang_chung` phải đặt lại cả danh sách, và dòng `lich_su` chép nguyên danh sách cũ lẫn mới (TT-LT-003 nay dài khoảng 20 KB). Nên thêm tùy chọn `--noi khoa=GIA_TRI` chỉ ghi phần thêm vào lịch sử.
