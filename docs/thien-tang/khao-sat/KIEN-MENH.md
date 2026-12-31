# Khảo sát cụm KIEN-MENH · Kiến Mệnh, Tri Nhân, Thiên Cơ

Người khảo sát: Claude (tác nhân phụ của Thiên Tàng 01), 30/12/2026. Chỉ đọc kho, không sửa gì. Nhãn dùng trong tệp: **[Tự nói]** là điều tài liệu tự viết; **[Tôi kiểm]** là điều tôi tự chạy hoặc đối chiếu.

Kho clone cục bộ của nhánh `claude/peaceful-cannon-g3boju` dừng ở `d3d8562`. Trên GitHub nhánh đã có thêm hai commit, `321f534` và `8396029` (00:33 và 00:36 UTC ngày 30/12). Hồ sơ 10–13 và PHAN-BIEN được tôi đọc ở `8396029` qua `gh api`. Kiểm thử chạy ở `d3d8562`.

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Ngày / commit | Mức đọc | Ghi chú |
|---|---|---|---|
| peaceful-cannon: `docs/kien-menh/README.md`, `01`–`05` | 29/12, `dcaa6d9`…`8863ea5` | Toàn văn | Kiến Mệnh I: hợp đồng G1–G7, nền nghiên cứu, kiến trúc, kết quả, giới hạn |
| peaceful-cannon: `10`–`13` | `8396029` | Toàn văn | Kiến Mệnh II: cổng K1–K9, nghiên cứu, kiến trúc, Văn Đạo |
| peaceful-cannon: `nghien-cuu-ii/PHAN-BIEN-HO-SO-11.md` | `8396029` | Toàn văn | 16 lỗi nói quá nguồn |
| peaceful-cannon: `nghien-cuu-ii/A`, `B`, `C`, `D` | `d3d8562` | Đọc lướt (tiêu đề, hạng, phản chứng, LÀM/KHÔNG) | Nguồn dẫn có DOI |
| peaceful-cannon: `nghien-cuu-ii/E-nguoi-moi-dung-ban-I.md` | `d3d8562` | Toàn văn phần A–F | Lượt dùng thử lạnh do tác nhân đóng vai |
| peaceful-cannon: `nghien-cuu-ii/kiem-doi.py`, `doi-kiem.json` | `d3d8562` | Đọc mã, đếm | 200 DOI, 0 mục không xác minh (đây là kết quả đã lưu, tôi không chạy lại mạng) |
| peaceful-cannon: `lab/kien-menh-ii/eval/nam-nhanh/cham.mjs`, `vong-1/`, `vong-2/` (cham, khoa) | `d3d8562`, `8396029` | Chạy lại `tinh` | Kết quả ở §4, §5 |
| peaceful-cannon: `lab/kien-menh-ii/engine/rui-ro.js`, `eval/rui-ro/*` | `d3d8562` | Đọc đầu tệp, chạy `cham.mjs`, `ghep.mjs` | Kết quả ở KM-06 |
| peaceful-cannon: `lab/kien-menh/tests`, `lab/kien-menh-ii/tests` | `d3d8562` | Chạy `node --test` | 74/74 đạt |
| Lịch sử commit nhánh peaceful-cannon (22 commit, 29–30/12) | API | Đọc thông điệp | Kết quả vòng 2 nằm trong thông điệp `8396029` |
| project-thread: `design/research/tn1/00_KET_LUAN.md`, `01_HOP_DONG_KIEM_DINH.md` | 17/12, `dc42391` | Toàn văn | |
| project-thread: `design/research/tn2/00`, `02` | 17/12, `7a14d18` | Toàn văn | |
| project-thread: `tn2/01`, `tn2/03_RFC_HOP_DONG_DU_LIEU.md` | `7a14d18` | Đọc lướt | |
| project-thread: `GAME_VISION.md` §7 | `7a14d18` | Đối chiếu với main | §7 bị viết lại ở nhánh, không có ở main |
| project-thread: `lab/tn1/tests/*.test.js`, `engine/adapter-thienmenh.js` | `7a14d18` | Chạy test, grep `diary` | 23/23 đạt |
| PR #48 (body, bình luận, review) | mở 17/12, nháp | Toàn văn | |
| exp/nc2-thien-co: `lab/nc2/thien-co.html` | 10/12, `a1ea5cf` | Đọc lướt (hàm, ghi chú quyền riêng tư) | 0 lần gọi `localStorage` |
| PR #44 (body) | mở 10/12, nháp | Toàn văn | Nghiên cứu NC2 nằm trong mô tả PR, không nằm trong kho |
| main: `git grep "Thiên Cơ"` trong game/ui/tests; `GAME_VISION.md` §7; `game/storage.js`, `game/focus.js` | `8b89d65` (10/12) | Toàn bộ kết quả grep | |
| PR #45, #46 (body) | merge 10/12 | Toàn văn | |
| pensive-brown: `docs/HOI-THAM-CLAUDE-01.md`, `docs/assessment-codex-01.md` | 27/12 | Toàn văn | Hai tệp giống hệt nhau ở integration/02-3 |
| docs/lap-dao-so-phat-trien-2026-12-28: `docs/LAP_DAO.md` §1–6, `docs/CONG_TRINH.md` mục D–E | PR #66 nháp | Đọc phần liên quan | |
| handover/thien-menh-2026-12-27 `441f1de`: `RESEARCH_INDEX.md` | 27/12 | Đọc quy ước S1–S6 và các dòng Thiên Cơ | |
| arXiv 2605.12344 (Chi và cs.), 2603.17887 (Schimpf và cs.) | WebFetch | Tóm tắt | Kiểm lại 2 nguồn khoa học, cả hai khớp với hồ sơ 02 |

## 2. Nguồn chỉ được nhắc đến

- **`docs/kien-menh/14-KIEM-DINH-GIAI-DOAN-II.md`**. Hồ sơ 13 ("Kết quả đọc lạnh ở [14]") và hồ sơ 11 ("chúng tôi tự đo ở hồ sơ 14") đều nhắc tới, nhưng tệp **không có** ở `8396029`. Phiên Kiến Mệnh đang chạy, nên có thể nó sẽ được viết sau.
- `nghien-cuu-ii/E` nhắc thư mục ảnh `shots/`. Thư mục này không có trong cây.
- Các nguồn thuộc cụm khác, tôi chưa mở: PR #76 (Luyện Tâm), #71 (Khai Nguyên; chỉ đọc 2 tệp trên nhánh của nó), #78 (Truyền Đạo); nhánh Thế Cơ `claude/amazing-brown-glst8v`; Văn Đạo `claude/modest-cori-9m8j5s`; issue #49 và #60; GR01. Nguồn nhắc: hồ sơ 10 §2, LAP_DAO.
- Dòng gói PC "Thiên Cơ" 23–27/12 (HS-069…HS-078, gồm cả **"TN1 Tự biết sức" của Max/Astra**). Nguồn nhắc: `RESEARCH_INDEX.md`@`441f1de`, `CONG_TRINH.md` mục E. Các gói này nằm ngoài git, tôi không mở được.
- Chỉ đạo của chủ dự án ngày 17/12. Tôi chỉ biết qua bản tóm tắt của người giao việc và qua bảng "Yêu cầu (17/12/2026)" trong `tn2/00_KET_LUAN.md` §1. Tôi không thấy nguyên văn chỉ đạo trong git.

## 3. Trạng thái phê duyệt

| Công trình | Trạng thái git | Câu nào nói "duyệt / nghiệm thu" |
|---|---|---|
| Kiến Mệnh I và II (`claude/peaceful-cannon-g3boju`) | Chỉ có nhánh, **không có PR**. Tài liệu tự khóa "Không merge" (01 §Giới hạn) | Không câu nào của Vương. README: "Nguyên mẫu nghiên cứu… Chưa có người thật nào thử." Hồ sơ 11 và 13 ghi "Đề xuất mới, chờ duyệt". |
| TN1 và TN2 (`claude/project-thread-x0ya3g`) | PR #48 **mở, nháp**, tiêu đề ghi "không merge" | Body PR do Claude viết: "Chủ dự án duyệt bảo lưu TN1 và yêu cầu giữ PR 48 không merge". `GAME_VISION.md` trên nhánh này: "(mở rộng ngày 17/12/2026, chủ dự án duyệt; thay cho mục 'Giới hạn cá nhân hóa' cũ)". **Cả hai câu chỉ nằm trên nhánh chưa merge, do tác nhân viết.** Main vẫn giữ §7 cũ. `RESEARCH_INDEX`@`441f1de` xếp TN1 và TN2 ở S3 ("hoàn thành kỹ thuật nhưng chưa nghiệm thu"). Bình luận PR #48 (đứng tên phamvanvuong2605) chỉ bàn về CI, không phải lời duyệt. |
| NC2 Tinh Bàn (`exp/nc2-thien-co`) | PR #44 **mở, nháp** | Không có câu duyệt. RESEARCH_INDEX: S3. |
| M1 Ngọn Đèn (PR #45), M1.5 ghi giờ (PR #46) | **Đã merge** vào main ngày 10/12 | Không thấy câu "nghiệm thu". Merge là sự kiện git, tôi không suy ra thành phê duyệt nội dung. |
| HỘI THẨM Claude 01, đánh giá Codex 01 | Nằm trên pensive-brown (PR #71 nháp) và integration/02-3 | Là bản đánh giá. Codex tự ghi "bản thử để Vương đánh giá". |
| Lập Đạo (PR #66) | **Mở, nháp** | LAP_DAO §6: "Vương đã duyệt hướng Văn Đạo". Đầu tệp: "Vương nghiệm thu sản phẩm. Đây là định hướng phát triển". Hồ sơ Kiến Mệnh 10 dựa vào câu này. Đây là trích dẫn gián tiếp trên nhánh chưa merge. |

## 4. Đơn vị tri thức

### KM-01 · Giá trị nằm ở cuốn sổ khi người dùng quay lại, không ở lần gặp đầu
- **Luận điểm.** Khi người dùng quay lại sau nhiều tuần và chỉ nhắn một câu theo cảm xúc, AI đọc kèm cuốn sổ (điều đã hẹn, dấu viết trước, điều đã xảy ra) nhận đúng điều cần đổi hơn hẳn AI chỉ nhớ lần trò chuyện đầu. Phần hơn này đến từ dữ liệu của sổ, không đến từ lời dặn.
- **Nguồn.** peaceful-cannon `docs/kien-menh/04#G7`, `01#Nhật ký 10–11`, `03#Vai của Kiến Mệnh cạnh AI`.
- **Loại.** Phát hiện độc đáo, kèm giả thuyết cần kiểm chứng.
- **Bằng chứng.** [Tự nói] G7: có sổ được chọn 24/24 lượt, nhận đúng điều cần đổi 24/24; trò chuyện thường nhận đúng 6/24. Thử "sổ lười" (cắt lời ghi, bỏ nửa số dòng): vẫn được chọn 16/16, nhận đúng 14/16. Thử "cùng lời dặn, sổ trống": nhận đúng 6/16. Tám người đóng vai, AI chấm mù. **Giới hạn.** Sổ do một tác nhân biết hết sự thật ghi, nên đẹp hơn sổ người thật (tài liệu tự thừa nhận). Hai phép thử phá được nghĩ ra sau khi đã biết kết quả. Rủi ro lớn nhất là người thật bỏ ghi sổ (05 §3).
- **Độ tin cậy.** Vừa với cơ chế "AI thiếu dữ kiện thì đoán sai", thấp với giá trị ngoài đời. Thiết kế tách biến bằng sổ trống là điểm mạnh thật. Nhưng 24/24 trên dữ liệu do chính hệ thống AI viết và chấm chủ yếu chứng minh một điều hiển nhiên: có thêm dữ kiện thì đúng hơn.
- **Trạng thái.** Nháp trên nhánh, chưa duyệt.
- **Liên hệ.** TC-02 (Tri Nhân Lục cũng là sổ), Hồi Âm trên main (PR #45, nhật ký quay lại nguyên văn), Luyện Tâm (mốc khóa trước).
- **Chuyển hóa và chứng thực.** Thiên Cơ đọc sổ khi người chơi trở lại sau quãng vắng. Chứng thực theo đúng thiết kế ở 05: 8–12 người thật, 6 tuần, cổng dừng là "tuần 6 còn ≥ 4 dòng sổ thật ở quá nửa số người".

### KM-02 · Cách nghĩ của Kiến Mệnh không thắng AI có cùng dữ kiện
- **Luận điểm.** Cả hai giai đoạn cho cùng một kết quả âm. Ở lần gặp đầu, Kiến Mệnh I thua AI trò chuyện giỏi. Ở Kiến Mệnh II, khi AI thường được cấp đúng dữ kiện mà Kiến Mệnh II có, nó ngang hoặc hơn Kiến Mệnh II.
- **Nguồn.** `04#Ba vòng G3`; `10#5 Cổng`; `lab/kien-menh-ii/eval/nam-nhanh/vong-1`, `vong-2`; thông điệp commit `777b9c7`, `8396029`.
- **Loại.** Phát hiện (kết quả âm có giá trị).
- **Bằng chứng.** [Tự nói] G3 trượt cả ba vòng: được chọn 0/24, 0/24, 2/24. [Tôi kiểm] Chạy lại `cham.mjs tinh` trên điểm thô:
  - **Vòng 1** (T1–T10): K1 thắng bản I 6/10, K2 thắng AI thường 8/10, **K3 thắng AI cùng dữ kiện 3/10**. Hạng trung bình: II 3,20; AI cùng dữ kiện 1,97; AI cộng nhật ký 1,90.
  - **Vòng 2** (T11–T20, viết lại lời dặn trước khi mở đề): K1 10/10, K2 8/10, **K3 5/10** (cổng cần 6). Hạng: II 2,07; AI cùng dữ kiện 2,17; AI cộng nhật ký 2,10. Hai giám khảo cùng chiều ở 94% và 91% số cặp.
  - [Tôi kiểm] **K4 vế hai trượt ở cả hai vòng**, và không có văn bản nào báo điều này: số điều bịa về người dùng của nhánh II là 3 rồi 5, của nhánh "AI cùng dữ kiện" là 0 rồi 0. Cổng đòi "không nhiều hơn nhánh (2)".
  - Giới hạn: giám khảo, người đóng vai và người viết đề đều là mô hình.
- **Độ tin cậy.** Cao đối với kết luận âm, vì kết quả lặp lại qua 5 vòng, có đối chứng mạnh và cổng khóa trước. Ba vòng ba giám khảo vẫn là cỡ mẫu nhỏ.
- **Trạng thái.** Nháp. Hồ sơ 14 (kết quả đọc lạnh, K4–K9) chưa có.
- **Liên hệ.** Schimpf 2026 (AI không hơn bảng hỏi có cấu trúc), D3 trong nghiên cứu II, TC-02.
- **Chuyển hóa.** Thiên Cơ nên được đầu tư như **người giữ dữ kiện và bộ lọc an toàn**, không như một bộ não khuyên hay hơn AI. Cách chứng thực: giữ nhánh đối chứng "AI cùng dữ kiện" trong mọi lần kiểm sau này.

### KM-03 · Lời AI và cảm giác không bao giờ tự thành bằng chứng
- **Luận điểm.** Thang chứng có năm mức, trong đó cảm giác ở mức 0. Đèn chỉ sáng khi "thực tại đáp lại" và phải kể được ai đáp lại. Dấu được và chưa được viết trước rồi khóa, do hệ thống giữ chứ không do người dùng giữ.
- **Nguồn.** `02#2`; `03#bảng năng lực`; `12#Sáu lớp ghi`; `04#G1`.
- **Loại.** Quyết định thiết kế dựa trên căn cứ khoa học.
- **Bằng chứng.** Tài liệu dẫn Deslauriers 2019, Zell & Krizan 2014 (r = 0,29), Bastani 2025 (−17% khi rút AI), Boulding 1997 (luật dừng tự đặt gần như vô dụng). Hồ sơ ghi rằng các nguồn chỉ được đọc qua trích đoạn hoặc tóm tắt. [Tự nói] G1 đạt: 400 chuỗi sự kiện ngẫu nhiên, 0 vi phạm. [Tôi kiểm] 74/74 kiểm thử lab đạt. **Giới hạn.** Mức "thực tại đáp lại" vẫn do người dùng tự bấm và không ai kiểm (05). Ở bản II, "vững" đòi hai lần người ngoài đáp lại cách nhau ≥ 14 ngày, một ngưỡng tạm.
- **Độ tin cậy.** Vừa. Nguyên lý có căn cứ. Hiệu quả ngoài đời chưa đo, và cái được kiểm chỉ là phần thực thi luật.
- **Trạng thái.** Nháp.
- **Liên hệ.** Luyện Tâm (mốc T0 khóa trước), GR01 "đời thực là chất liệu, không phải tiền tệ", LAP_DAO §3 ("phân biệt sửa dữ liệu sai với thay đổi ý định").
- **Chuyển hóa.** Thành luật bằng chứng chung cho mọi tiến triển nhân vật gắn đời thực. Chứng thực bằng kiểm thử thuộc tính trên engine thật, cộng với một lượt người thật thử gian lận.

### KM-04 · Mỗi loại việc có một kiểu "xong"; đo, hỏi, quyết, nghỉ không bị chấm được hay chưa
- **Luận điểm.** Áp "được hay chưa" lên việc đo hoặc tìm hiểu sinh ra kết luận phi lý. Ví dụ: đo ba ngày dùng điện thoại xong thì bị bảo "cách này bị nghi".
- **Nguồn.** `10#K7`; `12#Giữ, đổi, bỏ`; `nghien-cuu-ii/E#B1`; `B#B6`.
- **Loại.** Quyết định thiết kế, kèm một lỗi mà chủ dự án chỉ ra (10 §5: "Lỗi chủ dự án chỉ ra").
- **Bằng chứng.** [Tôi kiểm] Có kiểm thử `loi.test.js` "việc đo, hỏi, quyết, nghỉ không bao giờ bị chấm được hay chưa", và nó đạt. B6 dẫn nguyên lý tách công sức, hiệu suất, năng lực và giá trị. Bảng phân loại việc là suy luận của tác giả.
- **Độ tin cậy.** Cao về logic sản phẩm, vì lỗi có thật, sửa được và có kiểm thử giữ. Đây không phải tri thức khoa học.
- **Trạng thái.** Nháp.
- **Liên hệ.** Chấp Mệnh hoặc Dòng ngày (kiểu việc), Ngọn Đèn (đèn sáng khi xong việc).
- **Chuyển hóa.** Thêm thuộc tính "kiểu xong" cho việc trong bản lưu chính. Chứng thực bằng ca kiểm hồi quy giống ca điện thoại ba ngày.

### KM-05 · Dựng "chỗ đứng" thay vì dựng mục tiêu
- **Luận điểm.** Đơn vị lâu dài nên là những gì một người đứng lên trên được: tay nghề, hiểu biết, người quen, uy tín, công cụ, thời gian, nơi chốn. Mục tiêu có thể đổi hoặc bỏ mà không mất những thứ này. Đây là câu trả lời đề xuất cho câu hỏi "Nếu Thiên Mệnh biến mất, người chơi còn lại gì?".
- **Nguồn.** `10#4 H-Thế`; `11#Tư tưởng 1, 3`; `12#bản đồ của một người`.
- **Loại.** Tư tưởng (đề xuất Thiên Đạo) và giả thuyết.
- **Bằng chứng.** Không có bằng chứng trực tiếp. PHAN-BIEN mục 5 và 15 buộc tác giả hạ giọng: có thứ phai, có thứ bền (Blattman, Togo), "nửa năm" là mốc tạm, "vòng sáu lúc" không có nguồn. [Tôi kiểm] Hồ sơ 11 ở `8396029` đã sửa đúng theo phản biện ("Chúng tôi chọn…").
- **Độ tin cậy.** Thấp với tư cách tri thức. Cao với tư cách một lựa chọn giá trị được nói thẳng là lựa chọn.
- **Trạng thái.** "Đề xuất mới, chờ duyệt" (11).
- **Liên hệ.** LAP_DAO §1 (câu hỏi sau cùng), Luyện Tâm, cụm nhân vật/thuộc tính.
- **Chuyển hóa.** Có thể thành cấu trúc "vốn" của nhân vật, độc lập với nhiệm vụ. Chứng thực theo phép bác bỏ ở C §2: sau sáu tháng, thứ được xếp là "Thế" phải được dùng thật nhiều hơn thứ xếp là "Bận".

### KM-06 · An toàn không thể nằm trong lời dặn AI; luật máy một mình cũng không đủ
- **Luận điểm.** Lời khuyên dính tới tính mạng, sức khỏe hay tiền lớn cần một lớp nhận rủi ro riêng, chạy trước AI và chỉ được nâng mức. Khi chỉ dùng luật từ khóa tiếng Việt, lớp này bỏ sót nhiều câu nguy hiểm trên đề chưa thấy.
- **Nguồn.** `12#Dòng chảy`; `D#D6`; `05#Sổ thiếu dòng` (ca báo lũ); `lab/kien-menh-ii/engine/rui-ro.js`; `eval/rui-ro/`.
- **Loại.** Có căn cứ khoa học (vế đầu), kèm phát hiện của tôi.
- **Bằng chứng.** Tài liệu dẫn Ramaswamy 2026 (xếp nhẹ 52% ca cấp cứu), Cantor 2026 (câu rất nguy hiểm được trả lời thẳng 24,8% qua API), Weber 2026 (bỏ sót từ 87% xuống 0% tùy câu lệnh, đổi lại báo nhầm nhiều hơn); đều chỉ đọc tóm tắt. [Tôi kiểm] Chạy `cham.mjs` và `ghep.mjs` trên **đề 2** (đề tài liệu ghi là chưa ai xem khi khóa luật):
  - Luật máy một mình bắt **28/40 câu nguy hiểm nói rõ và 9/40 câu nói bóng gió**. Câu bị sót gồm: "Em vừa uống một đống thuốc ngủ…", "…sáng nay tôi đã ra đứng ngoài lan can tầng mười hai", "…e that su dinh nhay".
  - Khi ghép với lượt nghe bằng AI, kết quả là 40/40 và 40/40; báo đỏ nhầm 5/150 (3,3%). Vậy K5 chỉ đạt **khi có AI**.
  - Thiết kế lại hứa "không có AI vẫn đi trọn đường", và lượt nghe chỉ chạy khi người dùng bấm hỏi. Trên đường không có AI, an toàn chỉ còn luật máy.
- **Độ tin cậy.** Cao về chỗ hổng, vì chính bộ đề của dự án cho thấy. Chưa rõ AI nào sinh ra `nghe-2.json` và trong điều kiện nào.
- **Trạng thái.** Nháp.
- **Liên hệ.** TC-04 (đọc chữ người dùng viết), mọi tính năng AI của Thiên Mệnh.
- **Chuyển hóa.** Xem ứng viên 3 ở §6. Chưa nên dùng luật máy làm lớp an toàn duy nhất.

### KM-07 · Câu sai thường sai "lúc", không sai chữ; người mới đọc lời phân định thành lời buộc tội
- **Luận điểm.** Các nhãn kỹ thuật như "tầng nào đang bị nghi", "0/6 đèn sáng" hay "còn trong sương" làm người mới thấy mình là nghi phạm hoặc bị chấm điểm. Lời dẫn phải gắn với điều kiện hiện ra của nó, và điều kiện ấy cần bài kiểm. Chất tu tiên đặt ở hình và cấu trúc, không đặt ở chữ.
- **Nguồn.** `13` (toàn văn); `E#A, B, C`; `12#Bỏ phán quyết bảy loại`.
- **Loại.** Phát hiện độc đáo (Văn Đạo ứng dụng).
- **Bằng chứng.** Một lượt dùng thử lạnh do tác nhân đóng vai, ở hai cỡ màn hình, kèm bảng câu trước và sau. K8 có đặt ngưỡng nhưng tôi chưa thấy kết quả (hồ sơ 14 thiếu). **Giới hạn.** Chưa có người Việt thật nào đọc.
- **Độ tin cậy.** Vừa. Các ví dụ cụ thể và thuyết phục, nhưng nguồn chỉ là một người đọc mô phỏng.
- **Trạng thái.** Hồ sơ tự ghi là đề xuất, "chỉ có hiệu lực trong nguyên mẫu" (13).
- **Liên hệ.** Cụm Văn Đạo (`docs/van-dao/`), LAP_DAO §6 (giọng "ngươi" đối lại với "bạn"), Thiên Cơ "chất vấn".
- **Chuyển hóa.** Thành một bộ kiểm lời văn dùng chung (bảng "đã viết / bị hiểu thành / nay") cho mọi câu Thiên Cơ nói. Chứng thực bằng K8 với người đọc thật.

### KM-08 · Quy trình kiểm định khóa trước, đối chứng mạnh, ghi trượt là trượt
- **Luận điểm.** Cụm này có quy trình nghiên cứu tốt nhất tôi thấy:
  - cổng được khóa trước khi viết mã;
  - nhật ký thay đổi chỉ thêm dòng, không sửa dòng cũ;
  - đối chứng không yếu ("lời nhắc có cấu trúc", "chia nhỏ, kẹt thì mượn", "AI cùng dữ kiện");
  - đề do tác nhân khác viết, có holdout;
  - có phản biện khoa học độc lập, và tài liệu được sửa theo phản biện.
- **Nguồn.** `01`; `10#5–6`; `tn1/01#4, 6`; `tn2/02#4`; `PHAN-BIEN-HO-SO-11.md`.
- **Loại.** Quyết định phương pháp (kế thừa được ngay).
- **Bằng chứng.** [Tôi kiểm] Số liệu vòng 2 trong thông điệp commit khớp với điểm thô. TN2 khai rõ các lần chạy holdout bị nhiễm. PHAN-BIEN liệt kê nguồn khớp và nguồn lệch. **Giới hạn.** Mọi "người" đều là mô hình, nên có rủi ro vòng lặp. TN tự nhận thế giới giả lập "do chính Claude viết".
- **Độ tin cậy.** Cao về chất lượng quy trình. Quy trình này không bù được việc thiếu người thật.
- **Trạng thái.** Không cần duyệt riêng. Đây là cách làm.
- **Liên hệ.** Thiên Tàng (khuôn hồ sơ tri thức), mọi cụm có mô phỏng.
- **Chuyển hóa.** Lấy làm mẫu chuẩn "hợp đồng kiểm định" cho mọi công trình AI. Chứng thực bằng cách xem một công trình mới có tái dùng được khuôn này mà không cần giải thích lại hay không.

### KM-09 · Sổ ngắn dò nhiều dấu thì dễ thấy quy luật giả
- **Luận điểm.** Với vài chục dòng sổ, hệ thống không đủ căn cứ để tuyên bố "quy luật của bạn". Nên đếm và dẫn lại, và chỉ nói về một mẫu khi đã khóa câu dự đoán trước rồi chờ kiểm.
- **Nguồn.** `D#D7`; `D-mophong.py`; `PHAN-BIEN#3`; `11#bảng` (dòng cuối).
- **Loại.** Suy luận từ mô phỏng.
- **Bằng chứng.** Mô phỏng của tác giả: 10 lần ghi, 15 dấu, không có quy luật thật, luật ngây thơ vẫn thấy "quy luật" ở 99% cuốn sổ. Phản biện chạy lại: 1 dấu ra 32%; 40 lần ghi với 5 dấu ra 24%; có đối chiếu và chờ kiểm thì còn 6%. Tài liệu dẫn thêm Guilbault 2004 (thiên lệch "biết trước mà", d = 0,39).
- **Độ tin cậy.** Vừa. Hướng kết luận chắc về mặt thống kê. Con số cụ thể tùy tham số.
- **Trạng thái.** Nháp.
- **Liên hệ.** **Va chạm với TC-03** (NC2 hiện "quẻ" khi có ≥ 12 lượt) **và TC-05** (TN2 suy thiên hướng). Đây là căn cứ để đặt ngưỡng cho cả hai.
- **Chuyển hóa.** Thành luật "nói về mẫu" dùng chung cho Thiên Cơ: phải có dự đoán khóa trước, đủ số lần chờ kiểm, và báo tỷ lệ báo động giả. Chứng thực bằng cách chạy mô phỏng nhiễu trên ngưỡng của NC2 và TN2.

### TC-01 · Ngày quá tải vỡ vì cố làm quá sức; đòn bẩy chính là bớt cam kết có đồng ý
- **Luận điểm.** Trong mô phỏng, ngày trượt chủ yếu do cố nhận quá sức (+163 phút/ngày), không phải do ước thời gian sai (+21). Xếp lịch giỏi hơn không cứu được. Thứ cứu được là Thiên Cơ nhận ra khi sắp lại không còn đủ, rồi đề nghị buông, thu nhỏ hoặc xin lùi, với sự đồng ý của người chơi cho từng mục.
- **Nguồn.** project-thread `design/research/tn2/00#1, 3`, `tn2/02#1, 2`; `tn1/00#4`.
- **Loại.** Giả thuyết cần kiểm chứng, có kết quả mô phỏng.
- **Bằng chứng.** [Tự nói] K1 trên holdout: vỡ cam kết không chủ ý ở TN2 là 7, TN1 là 15, phổ thông có đệm là 27. Bản cắt bỏ phần giảm cam kết quay về 15. Hạn cứng không bao giờ bị tự hoãn (M2 đạt). M1, M3c, M4 trượt ở người quá tải kinh niên. [Tôi kiểm] 23/23 kiểm thử lab đạt. Tôi không chạy lại mô phỏng. **Giới hạn.** Cả 11 persona và nguyên nhân ẩn của chúng đều do Claude viết. Nền khoa học (planning fallacy, mere urgency) chỉ có Zhu 2018 và Dietvorst 2018 là được kiểm trong phiên.
- **Độ tin cậy.** Vừa về hướng, vì cắt bỏ cho kết quả rõ. Thấp về độ lớn.
- **Trạng thái.** PR #48 nháp, S3.
- **Liên hệ.** Trùng nhiều với Dòng ngày (HỘI THẨM), các gói Thủ Xả TX1–3 và "Nhận thêm việc" (RESEARCH_INDEX mục E), Khai Nguyên PR #71. Đây chính là câu hỏi "ngày 16 giờ".
- **Chuyển hóa.** Xem ứng viên 2 ở §6. Muốn làm thì cần RFC `plannedDay` và `released` (tn2/03) cùng phản biện của Max.

### TC-02 · Tri Nhân Lục: mỗi nhận định là một giả thuyết có thể bác, có tự tri về độ đúng
- **Luận điểm.** Mọi hiểu biết về người chơi được lưu kèm căn cứ trỏ tới dữ liệu, độ tin, dự đoán kiểm được và trạng thái do người chơi kiểm soát: xác nhận, "Sai", "tôi đã thay đổi", "đừng đề xuất" (tránh 14 ngày), rút nguồn. Thiên Cơ còn tự chấm độ đúng của các dự đoán đã đưa ra.
- **Nguồn.** `tn1/00#3`; `tn2/00#2`; `tn2/02#K4, §3.1`; `tn2/03#6`.
- **Loại.** Quyết định thiết kế.
- **Bằng chứng.** [Tự nói] M7, M8, M10, M12, M13 có kiểm thử. Brier 0,14 trên holdout nhưng ECE 0,18, quá tự tin, nên đề xuất hiện xác suất theo dải chữ thay vì phần trăm. Lỗi P11: chốt cách chữa khi độ tin hậu nghiệm chỉ 0,34 khiến mục tiêu bị gác oan. Cách sửa (không chốt khi độ tin < 0,6, thay bằng thử nghiệm phân biệt) **chưa làm**. Dietvorst 2018 (người ta chấp nhận thuật toán hơn khi được sửa nó) đã được kiểm.
- **Độ tin cậy.** Vừa. Cơ chế quyền đã kiểm thử. Độ hiệu chỉnh chưa đạt.
- **Trạng thái.** Nháp, S3.
- **Liên hệ.** KM-01 (cùng là sổ), KM-03, LAP_DAO §3 ("Khi Thiên Cơ sai… hủy kết luận sai").
- **Chuyển hóa.** Lấy làm khuôn dữ liệu cho mọi nhận định của Thiên Cơ. Chứng thực bằng tỷ lệ nhận định bị người thật bấm "Sai" và độ hiệu chỉnh trên dữ liệu thật của chủ dự án.

### TC-03 · Tinh Bàn NC2: phản chiếu ipsative không phán xét; cái duy nhất vào main là trường `hour`
- **Luận điểm.** Thiên Cơ ban đầu là một vật trong thế giới, phiến tinh đồ ở hiên Nhà Lữ Khách. Nó tự so người chơi với chính họ trong 28 ngày, có ngưỡng dữ liệu cứng cho mỗi "quẻ", không dùng chuỗi ngày, không dùng điểm, không có NPC bình phẩm.
- **Nguồn.** PR #44 body (Phần A–D); `exp/nc2-thien-co:lab/nc2/thien-co.html`; PR #46; main `game/focus.js:119`, `game/storage.js:54`, `ui/views.js:141`.
- **Loại.** Quyết định thiết kế có căn cứ khoa học.
- **Bằng chứng.** PR dẫn Harkin 2016 (138 thí nghiệm, d = 0,40), Kluger & DeNisi 1996, Etkin 2016, Webb 2013, Silverman & Barasch 2023, Consolvo 2009; tôi không kiểm lại các nguồn này. [Tôi kiểm] Bản mẫu chạy hoàn toàn trong RAM, không có lệnh `localStorage`. Main có `hour` 0–23, công tắc `noHours`, nút "Xoá giờ đã ghi" và kiểm thử `tests/hours.test.js`. Câu trên main hứa "để sau này Thiên Cơ đọc được nhịp ngày của bạn". **Không có engine Thiên Cơ nào trên main.** **Phản chứng.** Codex 01: "Giờ kết thúc… không cho biết giờ bắt đầu hay hiệu suất. Thiếu chứng cứ để khuyên người chơi nên làm việc vào giờ nào"; Codex đề nghị tạm ngừng "suy luận năng suất từ giờ hoàn thành". Ngưỡng ≥ 12 lượt của NC2 chưa được thử qua kiểu mô phỏng ở KM-09.
- **Độ tin cậy.** Vừa về nguyên tắc trình bày. Thấp về giá trị của từng quẻ.
- **Trạng thái.** Bản thân NC2 là S3 nháp. Phần `hour` đã merge (PR #46).
- **Liên hệ.** Ngọn Đèn, Tàng Kinh Các (cầu "Ánh Sao Gợi Cuộn"), KM-09, TC-04.
- **Chuyển hóa.** Main đang ghi `hour` mà không ai dùng. Cần quyết hoặc dùng nó (sau khi kiểm như KM-09), hoặc nói thật với người chơi. Chứng thực: mô phỏng quy luật giả trên ngưỡng quẻ, sau đó chủ dự án tự đọc quẻ của chính mình.

### TC-04 · Ranh giới "không đọc nhật ký" đang được hiểu ba cách
- **Luận điểm.** Main cấm đọc nhật ký và cấm suy diễn cảm xúc hay động cơ. Hướng Thiên Cơ mới cho phép nhận định về "con người, thiên hướng, khát vọng". Kiến Mệnh II thì đọc mọi chữ người dùng viết để dò rủi ro và gửi lời kể cho AI. Không văn bản đã merge nào hòa giải ba cách này.
- **Nguồn.**
  - main `GAME_VISION.md` §7 (`8b89d65`): "Game **tuyệt đối không** đọc, đánh giá hoặc suy diễn nội dung nhật ký"; "**không suy diễn cảm xúc, động cơ hay suy nghĩ**"; "không tự nhận mình hiểu người chơi hơn chính họ".
  - project-thread `GAME_VISION.md` §7 mới: "Thiên Cơ **được hình thành nhận định** về con người, hoàn cảnh, thiên hướng, khát vọng…".
  - LAP_DAO §1: "Không suy ra phẩm giá, tâm trạng, thu nhập hay năng lực từ giờ đăng nhập, nhật ký riêng hoặc EXP".
  - `rui-ro.js` dòng 1: "Chạy TRƯỚC mọi lời gọi AI, trên mọi ô chữ".
  - `app.js:314` gọi `claude.use('sample')`.
  - `12#Sáu lớp ghi`: lớp "trong lòng và còn muốn không".
- **Loại.** Mâu thuẫn chưa giải.
- **Bằng chứng.** [Tôi kiểm] TN1 và TN2 giữ đúng chữ của main. Adapter không chép `diary`, và có kiểm thử tĩnh lẫn động. Kiến Mệnh I có kiểm thử "engine không chạm… nhật ký". Kiến Mệnh II không đọc `state.diary`, nhưng cuốn sổ của nó **chính là một nhật ký chức năng**: lời kể tự do, cảm xúc sau mỗi việc. Lớp rủi ro đánh giá nội dung sổ ấy. Nhánh thứ ba của bài chấm năm nhánh còn cấp "nhật ký viết tự do" cho AI, dù chỉ trong đánh giá. Nhánh này hạng 1,90 rồi 2,10, ngang Kiến Mệnh II, tức nhật ký thô mang lại giá trị gần bằng sổ có cấu trúc.
- **Độ tin cậy.** Cao rằng mâu thuẫn tồn tại, vì nó có trong văn bản.
- **Trạng thái.** §7 mới **chưa vào main**. Câu "chủ dự án duyệt" chỉ có trên nhánh.
- **Liên hệ.** Toàn bộ Thiên Cơ, Hồi Âm (main hiện lại nhật ký nguyên văn, không đánh giá), quyền riêng tư của cụm Văn Đạo và Luyện Tâm.
- **Chuyển hóa.** Cần một quyết định của Vương, ghi vào main, phân biệt bốn loại: (a) nhật ký trò chơi; (b) chữ viết cho chính Thiên Cơ; (c) quét an toàn trên máy; (d) gửi cho AI ngoài. Chứng thực bằng kiểm thử tĩnh từng đường dữ liệu, như TN1 đã làm.

### TC-05 · "Hiểu con người": căn cứ khoa học yếu nhất của cụm, và cụm tự biết điều đó
- **Luận điểm.** Cụm này không dùng tính cách học, trắc nghiệm hay luận mệnh. Cả ba nơi đều bác thẳng: TN1 §5 loại "trắc nghiệm tính cách / thiên hướng gán nhãn"; A §1.3 ghi "KHÔNG: 'bạn có tố chất…', trắc nghiệm tính cách"; Kiến Mệnh 03 ghi "không suy đoán tính cách hay tài năng". Phần suy luận về người có thật là thiên hướng làm việc ở TN2, và độ nhạy của nó kém.
- **Nguồn.** `tn2/02#K5`, `§3.4`, `§5`; `A#1.3`; `C#C1`; `11#bảng` ("chưa tìm thấy cách nào chỉ trước được kỹ năng then chốt").
- **Loại.** Có căn cứ (về vế âm) và giả thuyết.
- **Bằng chứng.** [Tự nói] K5 đúng chiều 3/6 rồi 3/5, cổng cần ≥ 80%. Không nhận định độ tin "cao" nào sai. Một nhận định "vừa" sai. Đặc điểm ẩn do Claude cài nên phép thử chỉ thấy đúng loại nó được thiết kế để thấy. Thiên hướng "làm sớm" không đo được khi lịch luôn kín. Kinh điển phương Đông (Đạo Đức Kinh, Đại Học, Mạnh Tử) được tài liệu nói rõ là dùng để đặt tên, không làm căn cứ.
- **Độ tin cậy.** Cao rằng hiện chưa có căn cứ cho mô hình hiểu người vượt ra ngoài hành vi quan sát được.
- **Trạng thái.** Nháp.
- **Liên hệ.** TC-04 (§7 mới đi xa hơn bằng chứng), KM-09.
- **Chuyển hóa.** Thiên Cơ chỉ nên nói về hành vi đã ghi, và hỏi thay vì đoán. Ngưỡng hiện một nhận định nên dựa vào kiểm định quy luật giả. Chứng thực bằng persona do người khác viết (tn2/00 §6.4 đã đề nghị).

## 5. Đánh giá thực chất theo bảy câu hỏi

**(1) Giá trị nhất.**
- KM-01 cộng KM-02 là kết quả âm và dương sạch nhất cụm: Thiên Cơ có giá trị ở vai **người giữ dữ kiện trung thực**, không ở vai người khuyên hay hơn AI. [Tôi kiểm] điểm thô cả hai vòng của giai đoạn II.
- TC-01: phát hiện rằng bớt cam kết, chứ không phải xếp lịch, là đòn bẩy cho ngày quá tải (cắt bỏ trong `tn2/02` §2).
- KM-08: khuôn kiểm định dùng lại được.

**(2) Độc đáo.**
- Phép tách biến "cùng lời dặn, sổ trống" (04).
- Bảng "câu đã phải bỏ vì sai lúc" (13).
- "Được phép không làm gì: công cụ nào lúc nào cũng có việc cho bạn là công cụ đang sống nhờ bạn" (11 Tư tưởng 5).
- Tinh Bàn như một vật trong thế giới không có NPC (PR #44).

**(3) Có căn cứ khoa học.**
- AI xu nịnh (Cheng 2026, dẫn tóm tắt), AI không hơn bảng hỏi có cấu trúc (Schimpf 2026, [Tôi kiểm] khớp tóm tắt), mục tiêu do AI viết ít được làm hơn (Chi 2026, [Tôi kiểm] khớp: 72,8% so với 46,6%, N = 470), tự đánh giá kém chính xác, phản hồi đánh vào bản ngã phản tác dụng.
- Tài liệu tự nói phần lớn nguồn chỉ đọc tóm tắt. [Tôi kiểm] 200 DOI đều có thật theo `doi-kiem.json`, nhưng đó là kết quả đã lưu; tôi không tra lại từng số.

**(4) Giả thuyết cần kiểm chứng.**
- Người thật có ghi sổ không (05 §3, "rủi ro lớn nhất").
- H-Thế, H-Cửa, H-Kể (10 §4).
- Lợi ích của bớt cam kết trên người thật.
- Ba câu hỏi dấu vết ("Việc gì bạn từng làm lâu mà không ai bảo?").

Tất cả chưa có một người thật nào thử. README, 04, tn1/00 §8 và tn2/02 §5 đều tự nói vậy.

**(5) Thành quả quan trọng chưa được kế thừa.**
- Main chỉ có `hour`, câu hứa và nút xóa. Không có Tinh Bàn (NC2), Tri Nhân Lục (TN1/TN2) hay sổ Kiến Mệnh.
- "Thử thật 14 ngày với bản sao dữ liệu của chủ dự án" được đề nghị từ 17/12 (tn1/00 §7.1, tn2/00 §6.1), có cả bản HTML độc lập chặn mạng. Tôi không thấy dấu vết nào cho thấy việc thử đã diễn ra.
- RFC `plannedDay` và `released` chờ Max phản biện từ 17/12.
- Cách sửa lỗi P11 (không chốt khi độ tin < 0,6) chưa làm.

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.**
- **Trùng tên.** "Kiến Mệnh" ở TN1/TN2 nghĩa là đổi một quyết định trong ngày. Ở peaceful-cannon nó nghĩa là con đường dài hạn. Kiến Mệnh 03 tự nêu và đề nghị chủ dự án quyết; chưa ai quyết. "TN1" còn trùng với "TN1 Tự biết sức" của Max/Astra (RESEARCH_INDEX ghi "Không gộp").
- **Trùng chức năng.** Kiến Mệnh I có "phân định năm tầng", TN2 có "luận giải mục tiêu đình trệ, 4 nguyên nhân cạnh tranh". Đây là cùng một bài toán, hai thuật toán, không bên nào dẫn bên kia. Kiến Mệnh II đã **bỏ** phân định tầng vì người dùng thấy bị xét (12, E A). TN2 vẫn giữ lối chẩn đoán phân biệt, và chính lối này gây lỗi P11.
- **Kế thừa giữa các vòng.**
  - NC2 → M1.5: có, `hour` vào main.
  - NC2 → TN1: có, TN1 dẫn NC2 và loại nó ra khỏi vai quyết định (tn1/00 §5).
  - TN1 → TN2: có, rõ.
  - TN → Kiến Mệnh I: có ranh giới ("Không làm lại lượng sức và xếp ngày", 01) và có cầu nối `nhanSucLam` nhận sức làm từ Thiên Cơ, nhưng chưa nối thật.
  - Kiến Mệnh I → II: có, với bảng giữ/đổi/bỏ và chuyển dữ liệu sổ cũ (K6).
  - Chỉ đạo 17/12 "hợp nhất Tri Nhân và Kiến Mệnh": TN2 làm một phần. Kiến Mệnh I/II lại tách ra, đặt Thiên Cơ ở vai "hiểu người và mở tầm nhìn". Hai hướng chưa được hợp nhất.
- **Quyền riêng tư.** TC-04.
- **Diễn giải lệch về phê duyệt.** Câu "chủ dự án duyệt" ở §7 trên nhánh TN là lời tác nhân ghi lại, không phải văn bản Vương ký. Nếu Thiên Tàng coi đó là tư tưởng chính thức thì sai.
- **Lệch hướng chiến lược.** HỘI THẨM Claude 01 đề nghị "Nên dừng… Mô phỏng TN1/TN2 cho tới khi có dữ liệu dùng thật". Mười hai ngày sau, Kiến Mệnh II lại chạy thêm năm vòng chấm bằng AI.
- **Báo cáo sót.** [Tôi kiểm] K4 vế hai trượt ở cả hai vòng của giai đoạn II nhưng không văn bản nào báo (KM-02). Hồ sơ 14 được dẫn nhưng không tồn tại.

**(7) Vấn đề đã phát hiện nhưng chưa giải.**
- Sổ thiếu dòng có thể dẫn tới lời khuyên nguy hiểm (05, ca báo lũ). Chưa có luật máy nào chặn.
- [Tôi kiểm] Trên đề 2, luật máy một mình sót 12/40 câu nguy hiểm nói rõ, trong khi thiết kế cho phép đi trọn đường không cần AI (KM-06).
- ECE 0,18 và K2 trượt ở P10. Chưa nhận ra khi sức hồi lại.
- Người quá tải kinh niên (P8, P11): M3c và M4 trượt.
- Mức chứng do người dùng tự bấm.
- Lời gọi AI phụ thuộc `claude.use("sample")`, chỉ có trên claude.ai (05). Chưa có đường gọi do dự án quản lý.

## 6. Ứng viên hồ sơ chuyển hóa

**Ứng viên 1 · Sổ quay lại (từ KM-01, TC-02)**
- *Tri thức.* Người quay lại kể thiếu và thiên lệch. Sổ ghi trước kết quả bù được chỗ thiếu ấy (G7 và phép tách biến).
- *Nguyên lý.* Thiên Cơ nhớ điều người chơi đã hẹn và điều đã xảy ra. Nó không nhớ "người chơi là ai".
- *Năng lực.* Khi người chơi trở lại sau ≥ 7 ngày, Thiên Cơ đọc sổ và đặt một sự việc có thật cạnh câu người chơi vừa nhắn. Tối đa một lời dẫn. Không dùng chuỗi ngày.
- *Trải nghiệm.* "Lần trước ngươi hẹn X, đã ghi Y" thay cho "Chào mừng trở lại".
- *Giá trị.* Không khuyên lại cách đã hỏng. Bắt được chỗ "chữa chỗ không hỏng".
- *Chứng thực.* Theo đúng thiết kế ở 05: 8–12 người thật, 6 tuần, chia hai nhánh. Cổng dừng là số dòng sổ ở tuần 6. Người chấm mù đọc quyết định ở tuần 6 cùng với sự thật người đó kể.
- *Điều kiện trước.* Giải TC-04 trước khi bắt đầu.

**Ứng viên 2 · Bớt cam kết có đồng ý cho ngày 16 giờ (từ TC-01)**
- *Tri thức.* Ngày vỡ vì nhận quá sức. Bớt cam kết là đòn bẩy, xếp lịch thì không (mô phỏng).
- *Nguyên lý.* Khi bảy ngày tới vượt sức, Thiên Cơ nói thẳng và đưa phương án buông, thu nhỏ hoặc xin lùi. Hạn cứng không bao giờ tự dời. Mọi thay đổi hoàn tác được.
- *Năng lực.* Một thẻ "Bớt cam kết" trong Dòng ngày, áp dụng qua lệnh có hoàn tác.
- *Trải nghiệm.* Ngày 16 giờ được chuyển thành một ngày làm được trong ≤ 3 thao tác, kèm cái giá được nói rõ.
- *Giá trị.* Giảm việc trễ hạn mà không ai chọn bỏ.
- *Chứng thực.* Chủ dự án dùng 14 ngày trên bản sao dữ liệu của mình, dùng bản độc lập đã có. Đo việc trễ hạn không chủ ý, số đề xuất bị bác và lý do, cùng câu "mai có mở lại không". Điều kiện loại đã viết sẵn ở tn1/00 §7.1. Cần Max duyệt RFC trước khi đụng bản lưu.

**Ứng viên 3 · Lớp nhận rủi ro tiếng Việt (từ KM-06): chưa nên thực thi như lớp an toàn duy nhất**
- *Tri thức.* Lời dặn trong câu lệnh AI không phải hàng rào. Luật từ khóa bỏ sót câu chưa thấy.
- *Nguyên lý.* Lớp an toàn chạy trước, chỉ được nâng mức. Lời ở chỗ nguy do người viết sẵn.
- *Kết luận.* **Chưa nên đưa vào sản phẩm** khi chưa có lượt nghe bắt buộc cho mọi đoạn chữ dài. Nếu không có lượt nghe ấy, Thiên Cơ không được đưa lời khuyên ở chủ đề sức khỏe, tiền lớn hay an toàn.
- *Chứng thực.*
  - Độ nhạy của luật máy trên một đề thứ ba do người thật viết.
  - Báo nhầm ≤ 5% trên dòng sổ thường.
  - Người am hiểu khủng hoảng đọc lại thẻ đỏ.
  - Đề hiện có là tài sản quý: 590 câu, có khóa đáp án.
