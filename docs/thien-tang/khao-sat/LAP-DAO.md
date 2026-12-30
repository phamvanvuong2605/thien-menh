# Khảo sát cụm LAP-DAO — Tư tưởng cốt lõi, quyền quyết định, điều phối và trạng thái phê duyệt

Người khảo sát: Claude (Thiên Tàng 01, Giai đoạn I) · Ngày 30/12/2026 · Chỉ đọc kho `/home/claude/thien-menh` (clone nông: `main` chỉ có 1 commit `8b89d65`, nên lịch sử merge tôi tra qua GitHub API, không qua `git log`).

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Ngày / commit | Mức đọc | Ghi chú |
|---|---|---|---|
| `docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md` | `ac00e40`, 28/12 | Toàn văn | Bộ tư tưởng Lập Đạo |
| `…lap-dao…:docs/CONG_TRINH.md` | `ac00e40` | Toàn văn | 127 mã HS trỏ về `RESEARCH_INDEX@441f1de` |
| `…lap-dao…:SO_PHAT_TRIEN.md`, diff `README.md`, `AGENTS.md` | `ac00e40` | Toàn văn | Sổ phát triển, bảng cập nhật để trống |
| PR #66 (body, 8 commit, reviews) | mở, nháp, chưa merge | Toàn văn | Không có review nào |
| Issue #60 (body + 11 bình luận) | 28–29/12 | Toàn văn | Body issue **thiếu** hai câu in đậm ở §3 của LAP_DAO.md (thêm ở commit `a1ba004`, 15:15 28/12) |
| `main:GAME_VISION.md` | `8b89d65` | Toàn văn | Nghiệm thu 09/12 |
| `main:PROJECT_RULES.md`, `PROJECT_STATE.md`, `ROADMAP.md`, `AGENTS.md`, `README.md` | `8b89d65` | Toàn văn (README phần đầu) | |
| `main:CHANGELOG.md` | `8b89d65` | Lướt tiêu đề | Không có nội dung tư tưởng |
| PR #31, #37 (body) | merge 09/12 | Toàn văn | GAME_VISION, Kim chỉ nam |
| `docs/chuan-nghe-nhan-2026-12-27:CREATIVE_STANDARD.md` | `62fe352`, 27/12 | Toàn văn | Ký "Vương Phạm" |
| `handover/thien-menh-2026-12-27`: `START_HERE`, `PROJECT_VISION`, `UNFINISHED_WORK`, `LESSONS_LEARNED`, `CURRENT_STATE` | `441f1de`, 27/12 | Toàn văn | Bàn giao do Max lập |
| `…handover…:RESEARCH_INDEX.md` | `441f1de` | Toàn văn mục A–B, G; lướt C–F | Tôi đếm lại 127 dòng và phân bố trạng thái |
| `…handover…:VERIFICATION.md` | `441f1de` | Lướt phần A | |
| `review/cho-duyet-2026-12-26:review/2026-12-26/01-LUAN-DE-VA-CONG-BAO.md`, `05-MOC-KIEM-DUYET.md`, `README.md`, `03-DONG-THOI-GIAN.md` (đầu) | `03a14b2`, 26/12 | Toàn văn (03 lướt) | `05` là bảng **chưa điền** |
| `…review…/pc/dist/game/quan-menh-week.js`, `quan-menh-review.js` | `03a14b2` | Đọc phần đầu | Mã Quan Mệnh chỉ có ở dạng dist |
| `claude/pensive-brown-4mxjs7:docs/HOI-THAM-02.md`, `HOI-THAM-02-3.md` (nửa đầu), `DOI-CHUNG-SAN-PHAM.md`, `THU-TU-PHAT-TRIEN.md`, `TIEP-QUAN.md` | `3b68f03`, 29/12 | Toàn văn (02-3 một nửa) | `KHAI-NGUYEN-01.md` chỉ grep |
| `gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md` | `c75e228`, 28/12 | Mục 1–4 | Không có thư mục `docs/lap-dao/` khác |
| `docs/thien-menh-research-handover:design/research/THIEN_MENH_HANDOVER.md` | `f24224f`, 03/12 | Toàn văn | PR #27 không merge |
| Issues #61–#65 (body), #65 (bình luận cuối), #61–#64, #81 (bình luận) | 28–29/12 | Body toàn văn; bình luận đọc 220–700 ký tự đầu | K-01 có 25 bình luận |
| Issue #81 (body), #49 (body + bình luận `8110753016`) | | Toàn văn | #49 có 124 bình luận, tôi **không** đọc hết |
| Bình luận PR #79 `8187232404` (Quyết định của Vương 29/12) | 29/12 | Toàn văn | Quyết định quản trị rõ nhất trong cụm |
| Danh sách PR #46–#82 (trạng thái) | 30/12 | Toàn bộ | |
| grep "Thiên Đạo / Thiên Luật / Quan Mệnh" trên **toàn bộ 100 nhánh** | | Đếm + đọc dòng khớp | Kết quả ở LD-04, LD-11 |
| `claude/amazing-brown-glst8v:design/research/the-co/00_KET_LUAN.md` | `f1bb60c`, 29/12 | Đầu + mục Quan Mệnh | |
| `research/hoa-dao-01`, `research/luyen-tam-vong-4`, `research/truyen-dao-03` | | Chỉ các dòng khớp grep | Không đánh giá nội dung các cụm này |

## 2. Nguồn chỉ được nhắc đến (không mở được hoặc không tìm thấy)

- Gói ZIP `Ngã rẽ` (Quan Mệnh, 11 narrow tests) — nhắc ở `RESEARCH_INDEX.md` dòng 108; chỉ nằm trong ChatGPT Library, không có trên GitHub.
- Gói nguồn `Thien-Menh-Hop-nhat-26-12-2026-PC-Windows.zip` và mọi gói Library khác — nhắc ở `review/2026-12-26/README.md`, `VERIFICATION.md`; không truy cập được. Mã Quan Mệnh vì vậy chỉ đọc được ở bản dist.
- `docs/giao-viec/README.md`, `NOP-VIEC.md` trên `integration/02-3` — nhắc ở #61–#65, SO_PHAT_TRIEN; không mở.
- `IMPLEMENTATION-BRIEF-GD0.md` (`4c7f145`) — nhắc ở #81 và PR #79; thuộc cụm Luyện Tâm, không mở.
- Quyết định của Vương về chuyển bản lưu sang IndexedDB (29/12) — chỉ thấy Claude thuật lại ở #61, #65 và `KHAI-NGUYEN-01.md` dòng 62; không tìm thấy lời gốc.
- Kết quả "bảy ngày Vương dùng thử `49f1ba3`" — nhắc ở `HOI-THAM-02.md`, `TIEP-QUAN.md`; không tìm thấy bản ghi kết quả nào.
- Hướng UX 26/12 (#49 `8072349157`), bàn giao 25/12 (#49 `8050785808`) — không mở.

## 3. Trạng thái phê duyệt

| Công trình | Trạng thái Git | Lời phê duyệt tìm thấy (nguyên văn ngắn · nguồn) |
|---|---|---|
| GAME_VISION.md + Kim chỉ nam sáng tạo | **Merge vào main** (PR #31, #37, 09/12) | "Chủ dự án nghiệm thu ngày 09/12/2026" · `main:GAME_VISION.md` dòng 3; PR #31 body "Chủ dự án đã nghiệm thu nội dung". Là mục **S1 duy nhất** trong 127 mục. |
| PROJECT_RULES, PROJECT_STATE, ROADMAP, AGENTS | Trong main | Không có câu "đã duyệt" riêng; là quy tắc vận hành có hiệu lực vì nằm ở main. |
| CREATIVE_STANDARD (Chuẩn Nghệ Nhân) | Nhánh riêng, **không merge** (chủ ý) | "Chỉ dẫn của Vương… đây là chỉ dẫn trực tiếp của chủ dự án… không cần merge" · #49 `8110753016`. RESEARCH_INDEX xếp S2. |
| Lập Đạo (LAP_DAO, SO_PHAT_TRIEN, CONG_TRINH) | **PR #66 mở, nháp**, 0 review | PR body: "Đề xuất đưa… vào main **sau khi Vương duyệt**". Tiêu đề tài liệu "Vương nghiệm thu sản phẩm" là phân vai (Vương nghiệm thu các sản phẩm tương lai), không phải lời duyệt chính tài liệu. Riêng §6: "Vương đã duyệt hướng Văn Đạo" (tài liệu tự nói). |
| Hồ sơ bàn giao 27/12 | Nhánh `handover/…`, chỉ đọc | "hồ sơ bàn giao chỉ đọc, không phải ủy quyền" · START_HERE. Không có lời duyệt. |
| Hồ sơ phản biện 26/12 | Nhánh `review/…`, không merge | "Chưa được chủ dự án nghiệm thu" · README. Bảng `05-MOC-KIEM-DUYET` mọi cột trống, "Chưa xác nhận". |
| Bàn giao Cốt đạo 03/12 (PR #27) | Đóng, không merge | Được GAME_VISION dẫn chiếu làm nguồn kế thừa; nội dung là bộ nhớ thiết kế, không phải canon. |
| Hội Thẩm 02 / C-01..03 (PR #71) | Mở, nháp | Codex K-01: "CHẶN" ở 4 vòng (#65); vòng cuối `3b68f03` "mời kiểm lại", chưa có kết luận. |
| Định hướng 29/12 (bảo lưu Vòng 4, mở GĐ 0a, nguyên tắc hấp thụ tri thức) | Bình luận PR #79 | "Vương đã đồng ý với năm quyết định… **Đây là phê duyệt định hướng… không phải merge, không phải nghiệm thu Tầng 6**" · PR #79 `8187232404`. |
| Quan Mệnh | Không có PR riêng; mã trong dist 26/12; PR #48 (TN1/TN2) nháp | Không có lời duyệt. Ba trạng thái mâu thuẫn (xem LD-11). |

Cảnh báo nguồn gốc: mọi issue, PR và bình luận tôi đọc đều do **cùng một tài khoản `phamvanvuong2605`** đăng, kể cả báo cáo của Gemini, Max, Codex, Claude (trừ một bình luận bot Codex). Chỉ có thể phân biệt lời Vương qua tiêu đề như "Quyết định của Vương", không qua tác giả. Tôi không suy ra phê duyệt từ việc tài khoản chủ dự án đăng bài.

## 4. Đơn vị tri thức

**LD-01 · Quyền quyết định: sáng tác AI là đề xuất, chỉ chủ dự án chuyển sang "Đã thống nhất"**
- **Luận điểm**: Tầm nhìn là la bàn, không phải giấy phép triển khai. AI tự do nghiên cứu, sáng tác, bác bỏ giả định, nhưng không tự trả lời câu hỏi mở và không chuyển trạng thái. GAME_VISION đứng cao nhất về định hướng nhưng không ghi đè kết quả nghiệm thu đã có.
- **Nguồn**: `main:GAME_VISION.md#Cách dùng tài liệu này`; PR #31 quyết định 8–9.
- **Loại**: tư tưởng (Thiên Đạo) — quy tắc quản trị.
- **Bằng chứng / giới hạn**: Quyết định trực tiếp, không cần bằng chứng khoa học. Giới hạn: chưa có cơ chế ghi "ai đã nói" ngoài văn bản (xem LD-13).
- **Độ tin cậy**: cao — đã merge, được mọi tài liệu sau dẫn lại (START_HERE, CREATIVE_STANDARD, LAP_DAO §7, #81).
- **Trạng thái**: Đã merge main, nghiệm thu 09/12.
- **Liên hệ**: mọi cụm; Hóa Đạo `HD-INV-03` (`promotedToCore=false`) là bản mã hóa của nguyên tắc này.
- **Chuyển hóa / chứng thực**: Thành trường `trạng_thái` + `người_duyệt` + `nguồn_quyết_định` bắt buộc trong mỗi đơn vị Thiên Tàng. Chứng thực: một AI mới, chỉ đọc kho, phân loại đúng 20 mục chọn ngẫu nhiên giữa "đề xuất" và "đã duyệt".

**LD-02 · Hai bài kiểm tra ngang nhau và la bàn ba giá trị**
- **Luận điểm**: Thiên Mệnh phải (1) đáng chơi khi không ghi gì và (2) khi có ghi thì cây cầu sang đời thực tạo giá trị thật; "không bài nào đứng trên bài nào". La bàn sản phẩm là Thú vị — Hữu ích — Có chiều sâu; bốn giá trị trải nghiệm (Trưởng thành, Khám phá, Đồng hành, Chiêm nghiệm) nằm dưới la bàn.
- **Nguồn**: `main:GAME_VISION.md#1`, `#2`; kế thừa THIEN_MENH_HANDOVER §0.
- **Loại**: tư tưởng (Thiên Đạo).
- **Bằng chứng / giới hạn**: Quyết định chủ dự án. Phản chứng nội bộ: từ 17/12 xuất hiện công thức "Hữu ích là nền móng. Tu tiên là động lực. Văn Đạo là linh hồn. Thiên Cơ là trí tuệ dẫn đường" (`review/…/01`, CREATIVE_STANDARD, LAP_DAO §1) và la bàn **bốn** phẩm chất "Thú vị — Hữu ích — Có chiều sâu — Chiêm nghiệm" (CREATIVE_STANDARD §I, LAP_DAO §1). Tôi kiểm tra thấy hai chỗ lệch: (a) "nền móng" tạo thứ bậc, trái với "ngang nhau"; (b) Chiêm nghiệm bị đẩy từ tầng giá trị trải nghiệm lên tầng la bàn. PROJECT_VISION (handover) tự nói các công thức mới "không phủ định hai bài kiểm tra" và cấm "dùng khác biệt từ ngữ để tự thay đổi canon", nhưng không có văn bản nào được duyệt hợp nhất hai cách nói.
- **Độ tin cậy**: cao cho bản GAME_VISION; vừa cho bản công thức mới (Chuẩn Nghệ Nhân là chỉ dẫn Vương ký, nhưng chưa vào main).
- **Trạng thái**: GAME_VISION đã merge; công thức mới là chỉ dẫn S2 / đề xuất PR #66.
- **Liên hệ**: Thiên Cơ, Văn Đạo, Luyện Tâm (dùng "Hữu ích là nền móng" làm tiền đề).
- **Chuyển hóa / chứng thực**: Không cần mã. Cần Vương chốt một câu hợp nhất; Thiên Tàng nên ghi cả hai cách nói kèm nguồn và đánh dấu "chưa hợp nhất".

**LD-03 · Ranh giới tu luyện tâm và cá nhân hóa**
- **Luận điểm**: Tu luyện thân đo được, tu luyện tâm không đo. Game và AI không bao giờ tự xác nhận người chơi đã trưởng thành hay giác ngộ; sự tự hiểu nằm ngoài cơ chế; không đọc nhật ký; không suy diễn cảm xúc, động cơ từ dữ liệu hoạt động.
- **Nguồn**: `main:GAME_VISION.md#4`, `#7`; PR #31 quyết định 3–4.
- **Loại**: tư tưởng (Thiên Đạo).
- **Bằng chứng / giới hạn**: Quyết định. Căng thẳng tôi kiểm tra thấy: LAP_DAO §1 muốn người đạt Luyện Khí "có những thay đổi khiến người quen kinh ngạc" và ưu tiên cho người chơi thấy "con người họ khát khao trở thành"; G-07 §2 biến điều này thành bảng 10 câu với "4 dấu hiệu thấy bằng mắt thường", Thiên Cơ "chấm hiệu chuẩn dự đoán". Cách G-07 tránh vi phạm là chuyển xác nhận ra ngoài (tạo tác T0/T1, người xác nhận ngoài đời). Quyết định Vương 29/12 khóa lại: "lớp tu hành đời thực phải phân biệt rõ với cảnh giới dựa trên tu vi (chưa cấp chứng nhận năng lực từ mốc 145 tu vi)" (PR #79 `8187232404`). TD-01 của Truyền Đạo cũng tự ghi LAP_DAO "còn căng thẳng chưa hợp nhất với `main:GAME_VISION.md` §1, §5, §7" (`research/truyen-dao-03:docs/truyen-dao/TD-01…md:129`).
- **Độ tin cậy**: cao (đã merge, được Vương nhắc lại 29/12).
- **Trạng thái**: Đã merge main.
- **Liên hệ**: Luyện Tâm (Cổng Luyện Khí), Thiên Cơ, Hóa Đạo `HD-INV` cấm đọc `state.diary`.
- **Chuyển hóa / chứng thực**: Thành bất biến kiểm được: không hàm nào đọc `diary`; không chuỗi văn bản nào khẳng định trạng thái nội tâm. Chứng thực: test tĩnh và đọc lạnh lời thoại.

**LD-04 · Thiên Đạo — Thiên Luật — Thiên Cơ: phân tầng đề xuất, chưa có định nghĩa thống nhất**
- **Luận điểm**: LAP_DAO §3 đề xuất ba tầng: Thiên Đạo "vận hành thế giới độc lập"; Thiên Luật "quy định điều kiện, hậu quả và quyền hạn" và "không được tự ý thay đổi những tư tưởng cốt lõi"; Thiên Cơ "quan sát, luận giải, đề xuất, chất vấn và hành động trong quyền đã trao". Thiên Mệnh "có toàn quyền tự chủ, miễn là tuân theo Thiên Đạo và tư tưởng cốt lõi" và "được quyền bất đồng với chính người sáng tạo".
- **Nguồn**: `docs/lap-dao-so-phat-trien-2026-12-28:docs/LAP_DAO.md#3`; issue #60.
- **Loại**: tư tưởng (đề xuất).
- **Bằng chứng / giới hạn** (tôi kiểm tra thấy):
  1. `main` **không có** một lần xuất hiện nào của "Thiên Đạo", "Thiên Luật" hay "Quan Mệnh" trong mọi tệp `.md`. Khái niệm này chưa có trong văn bản đã duyệt.
  2. Hai câu then chốt ("Thiên Luật không được tự ý thay đổi…", "Thiên Mệnh có toàn quyền tự chủ…") **không có trong body issue #60**; chúng được thêm vào nhánh ở commit `a1ba004` ("Xác lập giới hạn Thiên Luật và quyền tự chủ", 15:15 28/12), sau khi issue được đăng. Không tìm thấy lời Vương duyệt riêng hai câu này.
  3. "Thiên Đạo" mang hai nghĩa trong cùng §3: luật vận hành thế giới, và chuẩn mà Thiên Mệnh phải tuân theo cùng "tư tưởng cốt lõi". Thiên Tàng (khung khảo sát) lại dùng "Thiên Đạo" = tư tưởng cốt lõi.
  4. "Thiên Luật" có ít nhất **bốn nghĩa** trên các nhánh: (a) tầng điều luật dưới Thiên Đạo (LAP_DAO); (b) cơ chế cam kết người chơi tự ký, opt-in, Khoảng Lắng 6h, "Thiên Luật 3 Tầng", chính sách mô phỏng `C_ThienLuat` (Luyện Tâm, ví dụ `research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md:133`, `LT-03/ky-luat-va-thien-luat.md`); (c) vùng dữ liệu cấm ghi `thien_luat` (Hóa Đạo `SP-06`); (d) văn bản ban hành ("không ban hành Thiên Luật từ Tầng 1", Vương 29/12). Câu Văn Đạo được Vương khen "Ngươi có quyền viết lại thiên luật" lại ngụ ý người chơi là tác giả Thiên Luật, gần nghĩa (b) hơn (a).
  5. "Thiên Mệnh được quyền bất đồng với chính người sáng tạo" chạm vào LD-01 (chỉ chủ dự án chuyển canon). Hai điều này hòa được nếu hiểu là bất đồng **trong sản phẩm** (Thiên Mệnh nói thẳng với người chơi), không phải AI phát triển bất đồng với chủ dự án. AGENTS.md trên nhánh Lập Đạo tự nói: "Quyền tự chủ của Thiên Mệnh trong sản phẩm không mở rộng quyền truy cập hay phát hành của AI phát triển."
- **Độ tin cậy**: vừa với ý đồ tổng thể; thấp với tính nhất quán thuật ngữ.
- **Trạng thái**: PR #66 mở, nháp. Bình luận #60 ghi việc kế tiếp "Claude đặc tả Thiên Luật, ranh giới can thiệp và sửa sai" **chưa kích hoạt**.
- **Liên hệ**: Luyện Tâm (LT-03), Hóa Đạo (HD-INV-01), Truyền Đạo (TD-01 mục 13), Thiên Uy (Kiếp Thú tuân "luật riêng").
- **Chuyển hóa / chứng thực**: Chưa nên mã hóa trước khi có bảng thuật ngữ được duyệt. Đề xuất Thiên Tàng giữ một mục "Thuật ngữ đang tranh chấp: Thiên Luật" liệt kê bốn nghĩa kèm nguồn, để Vương chọn.

**LD-05 · Bảy quyền can thiệp và giao thức khi Thiên Cơ sai**
- **Luận điểm**: Bảy hành động tự chủ (tự xếp lại việc linh hoạt, bảo vệ khung giờ trọng yếu, tạm chặn ứng dụng giải trí, yêu cầu cân nhắc trước khi bỏ cam kết, giảm tải việc ít giá trị, tăng độ khó khi đủ bằng chứng, đề xuất trải nghiệm đối diện điểm yếu) đều phải có "căn cứ, phạm vi, giải thích, thử nghiệm, đường dừng ngay và phục hồi". Khi Thiên Cơ sai: xác minh độc lập, hủy kết luận sai, hoàn trả đúng thiệt hại do hệ thống gây ra, giữ sự kiện hợp lệ, thêm ca hồi quy; không tặng thưởng bù cảm tính; chưa đủ bằng chứng thì chưa quy lỗi cho người chơi.
- **Nguồn**: `LAP_DAO.md#3`; được G-07 kế thừa thành "Khiếu nại Thiên Cơ" (`gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md#4.2` bước 8).
- **Loại**: quyết định thiết kế (đề xuất).
- **Bằng chứng / giới hạn**: Không có thử nghiệm nào trên chính bảy quyền. Luyện Tâm báo mô phỏng chính sách cam kết (tôi không kiểm). Giới hạn tôi thấy: quyền 3 (chặn ứng dụng) vượt phạm vi một web app cục bộ, chính văn bản thừa nhận "không có ủy quyền trực tiếp cho thiết bị". Quyền 6–7 phụ thuộc LD-03 (không được tự xác nhận năng lực).
- **Độ tin cậy**: vừa — giao thức sửa sai là phần chắc nhất, khớp tinh thần PROJECT_RULES ("giao dịch có nguồn cố định… giữ dữ liệu cũ").
- **Trạng thái**: Đề xuất (PR #66).
- **Liên hệ**: Thiên Cơ (TX, Điểm Xoay, Dòng ngày đã làm quyền 1–2 ở mức không tự dời hẹn), Luyện Tâm PA-02.
- **Chuyển hóa / chứng thực**: Xem hồ sơ chuyển hóa 1 ở mục 6.

**LD-06 · Kiếp Thú sinh trưởng độc lập với hành vi đăng nhập**
- **Luận điểm**: Với cùng điều kiện thiên địa, số việc, cảnh giới, chuỗi đăng nhập hay thất hứa không được đổi quỹ đạo sinh trưởng của Kiếp Thú; chỉ chuẩn bị, phòng thủ, phong ấn, chiến đấu đổi kết quả đối đầu. Chưa cho phép hậu quả vĩnh viễn trên dữ liệu thật; phân biệt mất mát trong truyện với mất bản lưu.
- **Nguồn**: `LAP_DAO.md#5`.
- **Loại**: quyết định thiết kế (đề xuất) — có tính độc đáo: một áp lực thế giới thật nhưng không dùng làm roi cho thói quen.
- **Bằng chứng / giới hạn**: Max/Astra báo đã kiểm "thêm/hoàn thành việc tại world clock cố định không đổi trạng thái Kiếp Thú" (#60 `8156634605`, PR #69) — bằng chứng kỹ thuật, tài liệu tự nói, tôi không chạy lại. Luyện Tâm đưa thành `INV-06`. Phản chứng: GAME_VISION §1 "Game không trừng phạt sự vắng mặt… không biến việc quay lại thành món nợ". Kiếp Thú lớn lên cả khi vắng mặt; người vắng không chuẩn bị được. Như vậy vắng mặt vẫn gây hệ quả gián tiếp, kể cả khi quỹ đạo không phụ thuộc đăng nhập. "Diệt vong, tha hương" là thay đổi lớn so với "thế giới không bỏ rơi họ".
- **Độ tin cậy**: vừa cho bất biến kỹ thuật; thấp cho tính tương thích với GAME_VISION.
- **Trạng thái**: Đề xuất; Thiên Uy PR #69/#72/#75 nháp, chưa nghiệm thu.
- **Liên hệ**: Thiên Uy (Max/Astra), Luyện Tâm (PA-05 "Thước đo Vách đá Bất biến").
- **Chuyển hóa / chứng thực**: Xem hồ sơ chuyển hóa 2.

**LD-07 · Sáu trạng thái S1–S6: "merge, có file, test pass" không phải nghiệm thu**
- **Luận điểm**: Mỗi công trình nhận đúng một trong sáu trạng thái (S1 duyệt và tích hợp … S6 chưa xác minh được). "Đã merge", "có file", "test pass" là thuộc tính chứng cứ riêng; duyệt hướng không phải duyệt toàn công trình; thiếu chứng cứ thì giữ S6/S4, không nâng.
- **Nguồn**: `handover/…:CURRENT_STATE.md#3`, `RESEARCH_INDEX.md#Quy ước`; CONG_TRINH dùng lại.
- **Loại**: quyết định thiết kế (quản trị).
- **Bằng chứng / giới hạn**: Tôi kiểm tra thấy: phân bố trong `RESEARCH_INDEX@441f1de` đúng là 1 S1 / 12 S2 / 78 S3 / 8 S4 / 22 S5 / 6 S6 = 127, khớp với SO_PHAT_TRIEN. Ngay M0, M1, M1.5 đã merge vào main vẫn là S3. Giới hạn: hiện có **ít nhất ba thang song song**: S1–S6 (handover), chuỗi sáu bước "đã giao, đã nhận, đã chạy, đã kiểm độc lập, đã nghiệm thu, đã tích hợp" (LAP_DAO §7), Tầng 0–6 (Luyện Tâm `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`), cộng "Cấp 1–5 hấp thụ" (Hóa Đạo, là thang khác loại). Chưa có bảng quy đổi nào. Gemini tự gắn công trình mình "Tầng 1 — Đã hoàn thành nghiên cứu" dựa trên "phản biện chéo độc lập đa vai trò" do chính Gemini chạy.
- **Độ tin cậy**: cao cho S1–S6 (rõ, đã được dùng nhất quán trên 127 mục).
- **Trạng thái**: CURRENT_STATE nói sáu trạng thái "do chủ dự án quy định" (tài liệu tự nói, không thấy lời gốc).
- **Liên hệ**: mọi cụm.
- **Chuyển hóa / chứng thực**: Thiên Tàng nên dùng S1–S6 làm trục chính, ánh xạ Tầng và bước LAP_DAO thành trường phụ. Chứng thực: hai AI độc lập gán trạng thái cho cùng 30 mục, đo tỷ lệ khớp.

**LD-08 · Danh mục 127 mục với mã cố định: cơ chế đúng, đã dừng ở 27/12**
- **Luận điểm**: CONG_TRINH gán mã HS-001…127 trỏ về đúng dòng của RESEARCH_INDEX tại SHA bất biến `441f1de`, giữ ảnh chụp lịch sử, ghi thay đổi sau trong Sổ. Đây là mầm của Thiên Tàng.
- **Nguồn**: `…lap-dao…:docs/CONG_TRINH.md`, `SO_PHAT_TRIEN.md#Cập nhật sau mỗi lần bàn giao`.
- **Loại**: phát hiện độc đáo (cơ chế truy xuất).
- **Bằng chứng / giới hạn**: Tôi kiểm 10 neo dòng (L26, 27, 48, 66, 98, 108, 118, 160, 167, 181): tất cả khớp mục được đặt tên. Giới hạn: bảng cập nhật Sổ chỉ có một dòng "… | Chưa duyệt | …"; mọi công trình sau 27/12 (Luyện Tâm 4 vòng, Truyền Đạo 3 đợt, Hóa Đạo, Thiên Uy 01–03, Thế Cơ III, Khai Nguyên 01) **không có mã HS** và chỉ đề xuất "dòng cập nhật Sổ" trong bình luận #60 mà không ai ghi vào. Sổ tự thừa nhận "các bảng Markdown cần cập nhật thủ công".
- **Độ tin cậy**: cao (tôi kiểm trực tiếp).
- **Trạng thái**: PR #66 nháp.
- **Liên hệ**: Thiên Tàng (mọi sản phẩm A–C).
- **Chuyển hóa / chứng thực**: Thiên Tàng nối tiếp mã HS-128 trở đi, giữ neo SHA + dòng. Chứng thực: một AI mới tìm lại 10 công trình sau 27/12 trong ≤ 5 lượt tra.

**LD-09 · Bài học toàn dự án: khối lượng không phải giá trị**
- **Luận điểm**: Nhiều vòng tối ưu kỹ thuật (3D, rig, test, mô phỏng, phổ âm) không tạo khác biệt cảm nhận tương xứng; công trình mở quá rộng không có đường về sản phẩm; Vương "phản ánh công sức nhiều, khác biệt ít". Quy tắc rút ra: chọn phép thử nhỏ nhất có thể bác bỏ giả định, đo trên một ngày thật hoặc một chuỗi chơi thật trước khi mở rộng.
- **Nguồn**: `handover/…:LESSONS_LEARNED.md`; `RESEARCH_INDEX.md#G` mục 5; CREATIVE_STANDARD §II–III; THIEN_MENH_HANDOVER §5.6.
- **Loại**: phát hiện (tự đánh giá quá trình) có căn cứ vết.
- **Bằng chứng / giới hạn**: Bằng chứng vết: 78/127 mục dừng ở S3; nhạc Cầm Tâm bị loại dù "số liệu đẹp"; Nhân Kiếm R3 đúng chân nhưng không đẹp hơn. Đây là tự đánh giá của Max, không có sổ chi phí. Tôi kiểm thấy bài học **chưa được áp dụng đều**: sau 27/12, Luyện Tâm ra 4 vòng và 24 tệp ở vòng cuối, Truyền Đạo 3 đợt, Hóa Đạo, Thiên Uy 3 bản, đều nháp, trong 2 ngày. Vương phải nhắc 29/12: "Không mở thêm vòng nghiên cứu đại cảnh giới chung chỉ để tăng khối lượng tài liệu" (PR #79 `8187232404`).
- **Độ tin cậy**: cao (vết rõ, lặp lại ở nhiều nguồn độc lập về tác giả).
- **Trạng thái**: CREATIVE_STANDARD là chỉ dẫn Vương (S2); LESSONS_LEARNED là bàn giao.
- **Liên hệ**: mọi cụm; Thiên Tàng phải tránh lặp chính lỗi này (không trở thành thêm một tầng tài liệu).
- **Chuyển hóa / chứng thực**: Thành chỉ số của Thiên Tàng: tỷ lệ đơn vị được một công trình sau trích dẫn, không phải số đơn vị.

**LD-10 · Nguyên tắc 29/12: Thiên Mệnh tự hấp thụ tri thức theo hai dòng**
- **Luận điểm**: Tri thức không được chỉ tồn tại dưới dạng đường dẫn hay bài NPC đọc. Hai dòng song hành: (A) dẫn đạo con người: tri thức → hiểu → thực hành → phản hồi → chuyển giao; (B) phát triển chính thế giới: tri thức → nguyên lý → quy tắc kiểm thử được → hành vi NPC, môi trường, kinh tế, sự kiện → hệ quả quan sát được. Ràng buộc: không tự sửa Thiên Đạo, không đưa tri thức chưa kiểm chứng thành luật, không học từ nhật ký riêng; đề xuất có phiên bản, nguồn truy xuất, quyền kiểm duyệt; ưu tiên lõi cục bộ, không bắt buộc AI ngoài.
- **Nguồn**: bình luận PR #79 `8187232404` §2; #60 `8187281214`.
- **Loại**: tư tưởng (định hướng đã được đồng ý).
- **Bằng chứng / giới hạn**: Quyết định. Vương tự ghi đây là "ví dụ thiết kế, không phải yêu cầu nhồi thêm tính năng hay khẳng định hiệu quả khoa học của mô phỏng game". Hóa Đạo (PR #82) là phản hồi đầu tiên; tôi không đánh giá nó.
- **Độ tin cậy**: cao về ý chí chủ dự án; về khả thi thì chưa có bằng chứng.
- **Trạng thái**: "phê duyệt định hướng và cho phép thực thi trong nhánh riêng". Chưa vào main, chưa có trong LAP_DAO.md (PR #66 chưa cập nhật).
- **Liên hệ**: Thiên Tàng (là nền trực tiếp), Truyền Đạo, Hóa Đạo, Max/Astra.
- **Chuyển hóa / chứng thực**: Xem hồ sơ chuyển hóa 3.

**LD-11 · Quan Mệnh: chưa có công trình định danh, trạng thái mâu thuẫn, có mã chưa được kế thừa**
- **Luận điểm**: "Quan Mệnh" là hướng Thiên Cơ hiểu con đường phát triển của người chơi. Trên GitHub không có tệp thiết kế Quan Mệnh nào; chỉ có (a) dòng danh mục, (b) mã dist trong snapshot PC 26/12, (c) kết luận Thế Cơ III.
- **Nguồn**: `RESEARCH_INDEX.md:108` (S5, "Astra chặn gộp vì suy diễn từ ID dấu vết không đủ ngữ nghĩa"); `UNFINISHED_WORK.md` dòng P1 ("Đang nghiên cứu"); `INDEPENDENT_ONBOARDING.md:24` ("Quan Mệnh S4"); `PROJECT_VISION.md#Câu hỏi còn mở`; `review/…/pc/dist/game/quan-menh-week.js`, `quan-menh-review.js`; `claude/amazing-brown-glst8v:design/research/the-co/00_KET_LUAN.md#Với Chiêm Cốt, Quan Mệnh…`.
- **Loại**: giả thuyết cần kiểm chứng + phát hiện (mâu thuẫn trạng thái).
- **Bằng chứng / giới hạn** (tôi kiểm tra thấy): Cùng một hồ sơ bàn giao ghi Quan Mệnh ở ba trạng thái (S5 / S4 / "Đang nghiên cứu" P1). Mã dist có: bốn "hướng" tuần (giúp người khác hiểu, tìm hướng mới, tiến bộ một kỹ năng, tổ chức công việc), hai dạng **bằng chứng chuyển giao** (cho người mới xem một lượt không gợi ý; so hai cách trên cùng phần việc), rà lại sau đúng 7 ngày, hết hạn 14 ngày, chỉ một việc có đồng thuận, "không lưu kết luận, nhật ký, tên việc, câu trả lời chủ quan". Thế Cơ III (29/12) kết luận: "Dấu vết không chứa thứ quyết định… Điều nên bỏ là hy vọng nhìn đủ lâu vào nhật ký thì Cơ hiện ra." Mô phỏng Thế Cơ: 63,5 vs 60,9 điểm trên 40 chuyện dựng, chưa có người thật (tài liệu tự nói).
- **Độ tin cậy**: thấp về giá trị (chưa có người thật nào, chưa so với trợ lý thường); cao về việc trạng thái đang mâu thuẫn.
- **Trạng thái**: Không có lời duyệt; câu hỏi mở được bảo lưu ("Quan Mệnh có thể tạo lợi ích khác trợ lý thông thường hay không").
- **Liên hệ**: Thiên Cơ (TN1/TN2 PR #48), Luyện Tâm (Transfer test, Cửa 3 của G-07), Truyền Đạo. Grep cho thấy **không nhánh Luyện Tâm nào nhắc Quan Mệnh**, dù "bằng chứng chuyển giao không gợi ý" của Quan Mệnh trùng ý với Transfer test và Kỳ Tĩnh Mạch của G-07.
- **Chuyển hóa / chứng thực**: Chưa nên thực thi Quan Mệnh như một hệ "đọc người". Phần đáng kế thừa là mẫu "bằng chứng chuyển giao do người chơi tự làm" (xem mục 5.5).

**LD-12 · Cổng kiểm độc lập hẹp có tác dụng thật: chuỗi C-01 / K-01**
- **Luận điểm**: Tách người sửa (Claude) khỏi người kiểm hẹp (Codex) trên đúng SHA đã tìm ra bốn vòng lỗi P0 mất hoặc ghi nhầm tiến trình, dù mỗi lần nộp tác giả đều báo vòng kiểm đầy đủ đạt (15/15, 16/16).
- **Nguồn**: #65 bình luận 29/12 (`dce037c` mất A3 khi một giao dịch bị hủy; `b4c3ccf` ghi "Ghi riêng cho An" vào hồ sơ Bình; `fff8dc6` mất bản cuối khi tải tệp thất bại); `TIEP-QUAN.md` ("hai lời khuyên sai gần nhất đều lọt qua mọi bài kiểm"); `HOI-THAM-02-3.md`.
- **Loại**: phát hiện có căn cứ thực nghiệm (kỹ thuật).
- **Bằng chứng / giới hạn**: Ca tái hiện cụ thể trên Chromium 156, hai tab thật, có đối chứng không lỗi (tài liệu tự nói; tôi không chạy lại). Giới hạn: kiểm hẹp chỉ lưu trữ; chưa có Windows vật lý (G-04 #53 còn mở). Ngược lại, "phản biện độc lập" của Gemini trong Luyện Tâm là các vai do cùng mô hình đóng; không có ca nào tương đương mức tái hiện của K-01.
- **Độ tin cậy**: cao.
- **Trạng thái**: PR #71 nháp; vòng 4 CHẶN; bản `3b68f03` chờ kiểm lại. Cổng này được Vương giữ: "Cổng bảo toàn tiến trình #65/PR #71 vẫn chưa được bỏ qua" (#60 `8187281214`).
- **Liên hệ**: cụm Dòng ngày / kỹ thuật; mọi công trình muốn tích hợp.
- **Chuyển hóa / chứng thực**: Thành quy tắc Thiên Tàng: một đơn vị chỉ được gắn "đã kiểm độc lập" khi người kiểm khác tác giả, kiểm trên SHA ghi rõ, và có ca tái hiện công khai.

**LD-13 · Lỗ hổng nguồn gốc phát ngôn**
- **Luận điểm**: Mọi phiếu, PR, bình luận đều đăng qua một tài khoản chủ dự án. Lời Vương, lời AI tường thuật lời Vương, và báo cáo AI không tách được qua siêu dữ liệu.
- **Nguồn**: tôi kiểm qua API: #60, #61–#65, #81 đều `phamvanvuong2605` (trừ một bình luận bot Codex ở #60); hồ sơ 26/12 tự cảnh báo: "Không đánh dấu người dùng đã duyệt dựa trên bình luận cùng tài khoản mà không xác định được nguồn phát biểu" (`review/…/01-LUAN-DE-VA-CONG-BAO.md`).
- **Loại**: phát hiện.
- **Bằng chứng / giới hạn**: Ví dụ cụ thể: quyết định chuyển bản lưu sang IndexedDB chỉ thấy Claude thuật lại ("Vương đã duyệt…", #61, #65). Hai câu mới ở LAP_DAO §3 được thêm sau issue mà không có lời duyệt kèm.
- **Độ tin cậy**: cao.
- **Trạng thái**: Chưa giải quyết.
- **Liên hệ**: Thiên Tàng (trường "nguồn quyết định"), mọi cụm.
- **Chuyển hóa / chứng thực**: Quy ước tối thiểu: mỗi quyết định có dòng đầu "Quyết định của Vương · ngày · phạm vi" và liên kết; lời thuật lại phải dẫn tới lời gốc. Chứng thực: đếm tỷ lệ quyết định trong Thiên Tàng có liên kết tới lời gốc.

**LD-14 · Chuẩn Văn Đạo (đã duyệt hướng)**
- **Luận điểm**: "Sáng rõ mà thâm sâu, bình dị mà có thần, huyền bí mà không tối nghĩa, hùng vĩ mà không sáo rỗng. Dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ, ngộ mà không định trước." Thiên Mệnh có chính kiến, nghiêm khắc, biết im lặng; chất vấn phải đúng sự kiện.
- **Nguồn**: `LAP_DAO.md#6`; `PROJECT_VISION.md#Thế giới / Văn Đạo`; `RESEARCH_INDEX.md:98` (HS-056, S2, "chủ dự án thống nhất chuẩn 17/…").
- **Loại**: tư tưởng (Thiên Đạo).
- **Bằng chứng / giới hạn**: Ba câu mẫu "được Vương đánh giá cao" (tài liệu tự nói). Căng thẳng với GAME_VISION "NPC không… áp đặt bài học" được giải bằng vế "dạy mà không giảng"; nhưng "nghiêm khắc", "chạm tới lòng tự trọng" là bước mới chưa có trong main. Cụm Văn Đạo nên kiểm sâu hơn.
- **Độ tin cậy**: cao về chuẩn 8+8 chữ; vừa về giọng "nghiêm khắc".
- **Trạng thái**: S2 (duyệt, chưa vào main).
- **Liên hệ**: Văn Đạo, Luyện Tâm (INV cấm ngôn từ xấu hổ), G-07 "4 chuẩn chất vấn".
- **Chuyển hóa / chứng thực**: Đọc lạnh (cold-reader) trên người Việt ngoài nhóm, như Luyện Tâm và LESSONS_LEARNED đề xuất.

## 5. Đánh giá thực chất theo bảy câu hỏi

**(1) Giá trị nhất.**
- Tôi kiểm thấy: GAME_VISION (LD-01–03) là văn bản tư tưởng **duy nhất** đã qua cả merge lẫn lời nghiệm thu; mọi tài liệu sau đều dẫn về nó.
- Thang S1–S6 kèm danh mục 127 mục có neo SHA (LD-07, LD-08) là hạ tầng kế thừa tốt nhất hiện có. Tôi kiểm thấy nó chính xác.
- Quyết định 29/12 (LD-10) là văn bản quản trị rõ ràng nhất sau GAME_VISION, có phạm vi, giới hạn và nói rõ "không phải nghiệm thu".

**(2) Độc đáo.**
- Kiếp Thú tách khỏi hành vi đăng nhập (LD-06): áp lực thế giới thật mà không thành roi cho thói quen.
- Giao thức "khi Thiên Cơ sai" (LD-05): hệ thống tự nhận lỗi, hoàn trả đúng thiệt hại, không bù cảm tính. Tôi chưa thấy hệ tương tự trong các tài liệu khác của dự án.
- Mẫu bằng chứng chuyển giao do người chơi tự làm trong mã Quan Mệnh (LD-11).

**(3) Có căn cứ khoa học.** Cụm này chủ yếu là quyết định, không phải nghiên cứu. Căn cứ thực nghiệm chắc nhất là kỹ thuật (LD-12, ca tái hiện). G-07 dẫn nhiều công trình, ví dụ Pencavel (2015), Seijts & Latham (2005), Barnett & Ceci (2002), van de Pol et al. (2010), Kluger & DeNisi (1996), Sitkin et al. (2011). Tôi **không kiểm lại** các trích dẫn này; chúng thuộc cụm Luyện Tâm.

**(4) Giả thuyết cần kiểm chứng.**
- Bảy quyền can thiệp có giúp hay gây phản kháng (LD-05)? Chưa có thử nghiệm.
- Kiếp Thú với hậu quả "diệt vong, tha hương" có giữ chân người chơi hay đẩy họ đi (LD-06)?
- Quan Mệnh có vượt trợ lý thường không (LD-11)?
- "Phép thử Luyện Khí" có đo được trưởng thành mà không vi phạm LD-03 không?

**(5) Thành quả quan trọng chưa được kế thừa.**
- Danh mục HS dừng ở 27/12. Không công trình nào sau đó có mã; bảng cập nhật Sổ trống (LD-08).
- Mã Quan Mệnh tuần (bằng chứng chuyển giao, rà lại sau 7 ngày, quyền riêng tư chặt) chỉ có ở dist 26/12. Luyện Tâm thiết kế lại Transfer test mà không dẫn tới nó (LD-11).
- Bảng kiểm duyệt `05-MOC-KIEM-DUYET.md` dành cho Claude điền chưa có một ô nào. Gánh "phản biện độc lập toàn bộ đề tài PC" (26/12) không có dấu vết hoàn tất; chỉ có `THU-TU-PHAT-TRIEN.md` đề nghị khép hoặc chờ một số gói.
- Bài học "đo bằng một ngày thật" (LD-09) được chuyển thành phiếu G-07 với 6 tình huống, nhưng đó vẫn là dữ liệu giả. Kết quả "bảy ngày Vương dùng thử" không được ghi ở đâu tôi tìm được.
- Quyết định 29/12 (LD-10) chưa được đưa vào LAP_DAO.md. AI nào chỉ đọc PR #66 sẽ không biết.

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.**
- GAME_VISION ↔ LAP_DAO: "ngang nhau" vs "Hữu ích là nền móng"; la bàn 3 vs 4 phẩm chất (LD-02). "Không trừng phạt vắng mặt" vs Kiếp Thú lớn khi vắng, có diệt vong (LD-06). "Không tự xác nhận trưởng thành" vs "người quen kinh ngạc", Thiên Cơ "chấm hiệu chuẩn" (LD-03). TD-01 của Truyền Đạo tự phát hiện cùng nhóm căng thẳng §1, §5, §7; như vậy có hai nguồn độc lập về tác giả cùng thấy.
- "Thiên Luật" có bốn nghĩa (LD-04). Luyện Tâm đã xây hẳn "Thiên Luật 3 Tầng" như một cơ chế cam kết, trong khi LAP_DAO dùng Thiên Luật như tầng luật của thế giới, và việc "Claude đặc tả Thiên Luật" chưa kích hoạt. Nếu không chốt, Thiên Luật sẽ được định nghĩa ngược từ mã Luyện Tâm.
- Quan Mệnh ở ba trạng thái trong cùng một hồ sơ bàn giao (LD-11).
- Vai trò điều phối: CREATIVE_STANDARD (27/12) giao "Max chịu trách nhiệm về chất lượng tổng thể… Max điều phối". LAP_DAO §7 (28/12) giao "Claude phụ trách sản phẩm và hợp nhất… Max và Astra giữ chuyên môn mỹ thuật khi có nhiệm vụ riêng". Chưa có văn bản nói bản sau thay bản trước. Thực tế 28–29/12, Max vẫn nhận công trình trực tiếp từ Vương (Thiên Uy).
- Ba, bốn thang trạng thái song song (LD-07).
- `main:AGENTS.md` vẫn ghi "Giữ vòng lặp mục tiêu thực tế dẫn tới sức mạnh nhân vật". Quyết định 29/12 tách tu vi game khỏi năng lực thật. Không mâu thuẫn trực tiếp (sức mạnh nhân vật ≠ chứng nhận năng lực), nhưng AGENTS chưa phản ánh ranh giới mới.

**(7) Vấn đề đã phát hiện nhưng chưa giải quyết.**
- P0 bảo toàn tiến trình: 4 vòng CHẶN, chưa có kết luận trên `3b68f03` (#65). Mọi đóng gói và GĐ 0a phụ thuộc vào nó.
- Bản phát hành Site chưa xác minh khớp main (`UNFINISHED_WORK` P0).
- Tài sản gốc chỉ nằm trong ChatGPT Library, chưa có bản thứ hai (`THU-TU-PHAT-TRIEN.md`, LESSONS_LEARNED). Đây là rủi ro mất di sản lớn nhất ở cấp dự án.
- Windows vật lý và Firefox chưa kiểm ở bất kỳ vòng nào (#53, G-04).
- Lỗ hổng nguồn gốc phát ngôn (LD-13).
- Câu hỏi mở của GAME_VISION (nối thành quả ngoài đời với cảnh giới; vai trò Tâm cảnh; quan hệ Tạ Vân, Vô Danh Lão Nhân, Quy Lão) vẫn mở. Lập Đạo trả lời một phần câu đầu mà không đánh dấu là đang trả lời một câu hỏi mở. GAME_VISION yêu cầu AI không tự trả lời câu hỏi mở.

**Quy trình đa AI: lỗ hổng kế thừa (trọng tâm e).**
1. Không có kho tri thức chung. Kế thừa đi qua bình luận #60 và #49 (124 bình luận). Mỗi AI tự đề xuất "dòng cập nhật Sổ" nhưng không ai có quyền ghi.
2. Nhánh "bảo lưu nguyên vẹn 100%" mà không có đính chính: Gemini tự bác bỏ công thức 4 trục và khóa app 14 ngày của G-07 ở Vòng 1 (#60 `8158740322`). Tôi kiểm thấy tệp G-07 trên `gemini/g-07-mot-ngay` không có ghi chú đính chính nào. AI chỉ đọc PR #70 sẽ nhận nội dung đã bị bác.
3. Phản biện "độc lập" thường là cùng mô hình đóng nhiều vai. Chỉ cặp Claude/Codex có độc lập thật về tác giả và có ca tái hiện (LD-12).
4. Quyền truy cập không đồng đều: Library chỉ Max có; Claude, Gemini, Codex phải nhờ Vương chuyển tệp (START_HERE §3).
5. Phân vai chồng lấn (Max vs Claude) và luật "chủ sở hữu duy nhất `game/storage.js`" chỉ do Gemini đề xuất (#60 `8184067339`).

## 6. Ứng viên hồ sơ chuyển hóa

**Hồ sơ 1 — Giao thức "Thiên Cơ nhận sai" (từ LD-05)**
- *Tri thức*: LAP_DAO §3 về xử lý sai của Thiên Cơ; PROJECT_RULES (giao dịch có nguồn cố định, ghi một lần); bài học K-01 (hệ thống báo "đã ghi" sai).
- *Nguyên lý*: Hệ thống chịu trách nhiệm về lỗi của chính nó bằng hành động có thể kiểm toán, không bằng lời xin lỗi hay quà bù. Sửa dữ liệu sai khác thay đổi ý định.
- *Năng lực Thiên Mệnh*: Khi một kết luận hoặc thao tác của Thiên Cơ bị người chơi phản đối (ví dụ: đọc sai giờ hẹn, dời nhầm việc), có lệnh "Đây là lỗi của ta": đóng băng hệ quả, hiện sự kiện gốc, hoàn tác đúng phần do hệ thống gây ra, ghi một dòng vào lịch sử, sinh ca hồi quy nội bộ. Không thưởng bù.
- *Trải nghiệm người chơi*: Người chơi thấy công cụ không cãi, không trách, và lỗi ấy không lặp lại. Câu Văn Đạo ngắn, đúng sự kiện.
- *Giá trị thực tế*: Giảm "sai lịch im lặng", loại lỗi đã thấy nhiều nhất ở #55, #63, G-05, và giữ niềm tin.
- *Chứng thực*: (a) Kỹ thuật: tiêm 20 kết luận sai có chủ đích; kiểm 100% được hoàn tác đúng phạm vi, không mất sự kiện hợp lệ, không cộng thưởng (Codex kiểm hẹp). (b) Trải nghiệm: đọc lạnh lời báo lỗi trên 5 người ngoài nhóm. Giữ phạm vi trong quyền 1–2 (xếp lịch). **Nên làm**, vì dựa trên lỗi thật đã ghi nhận và không chạm LD-03.

**Hồ sơ 2 — Bất biến Kiếp Thú độc lập hành vi (từ LD-06)**
- *Tri thức*: LAP_DAO §5; kiểm thử Max (#69); INV-06 Luyện Tâm.
- *Nguyên lý*: Áp lực thế giới phải đến từ luật thế giới, không từ việc đếm đăng nhập. Nếu không, nó thành cơ chế gây tội lỗi mà GAME_VISION cấm.
- *Năng lực*: Một hàm sinh trưởng thuần theo thời gian thế giới và điều kiện thiên địa, kèm bộ test bất biến công khai: đổi số việc, chuỗi ngày, cảnh giới thì quỹ đạo không đổi.
- *Trải nghiệm*: Người chơi thấy Kiếp Thú lớn dần, có dấu báo trước. Quay lại sau 14 ngày thì Kiếp Thú lớn hơn, nhưng không bị phạt vì đã vắng.
- *Giá trị thực tế*: Cho thế giới sức nặng (bài kiểm tra 1) mà không vi phạm quyền vắng mặt.
- *Chứng thực*: Test thuộc tính (property-based) trên 1.000 chuỗi hành vi ngẫu nhiên. Riêng **phần hậu quả "diệt vong, tha hương": chưa nên thực thi** cho tới khi Vương giải căng thẳng với GAME_VISION §1. Văn bản LAP_DAO cũng tự cấm hậu quả vĩnh viễn trên dữ liệu thật.

**Hồ sơ 3 — Thiên Tàng tuân nguyên tắc hấp thụ 29/12 (từ LD-10 + LD-01 + LD-08 + LD-13)**
- *Tri thức*: Quyết định 29/12; S1–S6; mã HS neo SHA; lỗ hổng nguồn gốc.
- *Nguyên lý*: Tri thức vào kho với phiên bản, nguồn, trạng thái và người duyệt; không đơn vị nào tự thăng thành luật.
- *Năng lực*: Mỗi đơn vị Thiên Tàng có trường `mã` (nối tiếp HS-128), `neo` (nhánh@SHA:tệp#dòng), `trạng_thái_S`, `nguồn_quyết_định` (liên kết lời gốc hoặc "chưa có"), `thuật_ngữ_tranh_chấp`, `thay_thế_bởi` (đính chính mà không xóa bản cũ).
- *Trải nghiệm (cho AI phát triển)*: Phiên mới tra một câu ("Thiên Luật nghĩa là gì?") và nhận bốn nghĩa kèm nguồn, thay vì chọn nhầm một nghĩa.
- *Giá trị thực tế*: Giảm nghiên cứu trùng (ví dụ Transfer test vs Quan Mệnh) và giữ dấu đính chính (ví dụ G-07).
- *Chứng thực*: Một AI không có ngữ cảnh trả lời 15 câu hỏi kiểm (trạng thái, nguồn, mâu thuẫn) chỉ từ kho. Đo tỷ lệ đúng so với đáp án do người khảo sát khóa trước. Lặp lại sau khi thêm 10 đơn vị mới, để đo kho có giữ nguồn khi mở rộng hay không.
