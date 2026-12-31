# Từ điển thuật ngữ Thiên Tàng (bản 0.1, 30/12/2026)

Mỗi dòng là **một nghĩa đang được dùng** của một thuật ngữ, kèm nơi dùng và trạng thái phê duyệt của chính nơi ấy. Một tên có nhiều dòng tức là tên ấy đang mang nhiều nghĩa.

> **Cột "Đề xuất tên phân biệt" chỉ là đề xuất của Thiên Tàng. Không tên nào trong cột đó đã được dùng chính thức. Mọi đổi tên cần chủ dự án duyệt.** Khi chưa duyệt, AI khác nên giữ tên gốc và ghi kèm định danh trong ngoặc (ví dụ "Thiên Luật (nghĩa b, Luyện Tâm)") để khỏi lẫn, chứ không tự dùng tên mới.

Nguồn: bảy tệp `khao-sat/*.md` (Giai đoạn I) và hồ sơ mâu thuẫn `don-vi/TT-TT-101…120`. Trạng thái dùng từ vựng của kho: `da-duyet` (đã merge vào main hoặc chủ dự án nói rõ là nghiệm thu), `dinh-huong`, `de-xuat`, `bao-luu`. Ghi "lời thuật lại" khi câu duyệt chỉ có trong tài liệu do tác nhân viết (xem TT-TT-113). Trạng thái ở đây là trạng thái **của văn bản dùng nghĩa ấy**, không phải của thuật ngữ.

Cách đọc nhanh: thuật ngữ nào có ô "Hồ sơ" khác rỗng là thuật ngữ đang tranh chấp; mở hồ sơ ấy để xem câu hỏi cần chủ dự án trả lời.

## 1. Tầng tư tưởng và vận hành

| Thuật ngữ | Nghĩa đang dùng | Nơi dùng | Trạng thái phê duyệt | Đề xuất tên phân biệt (chờ duyệt) | Hồ sơ |
| --- | --- | --- | --- | --- | --- |
| Thiên Đạo | (1) Luật vận hành thế giới, chạy độc lập với người chơi | `LAP_DAO.md` §3 (PR #66) | de-xuat (PR nháp; main không có chữ này) | "Thiên Đạo · thế giới", hoặc gọi thẳng "luật vận hành thế giới" | TT-TT-102, TT-LD-004 |
| Thiên Đạo | (2) Chuẩn tư tưởng cốt lõi mà Thiên Mệnh và mọi AI phải tuân, không được tự sửa | `LAP_DAO.md` §3 (cùng mục), chỉ đạo PR #79 ("không tự sửa Thiên Đạo", theo TT-TT-001), khung khảo sát Thiên Tàng ("tư tưởng (Thiên Đạo)") | dinh-huong cho chỉ đạo #79; de-xuat cho LAP_DAO | Giữ "Thiên Đạo" cho nghĩa này, vì chủ dự án dùng nó ở #79 | TT-TT-102 |
| Thiên Luật | (a) Tầng điều luật dưới Thiên Đạo: điều kiện, hậu quả, quyền hạn | `LAP_DAO.md` §3 (PR #66); câu "không được tự ý thay đổi tư tưởng cốt lõi" thêm ở `a1ba004` | de-xuat | Giữ "Thiên Luật" | TT-TT-102 |
| Thiên Luật | (b) Cơ chế cam kết người chơi tự ký, opt-in, có Khoảng Lắng; "Thiên Luật 3 Tầng"; `C_ThienLuat` | Luyện Tâm `LT-03/ky-luat-va-thien-luat.md`, `EVIDENCE.md:133` (PR #79) | de-xuat; Khế Ước Tuần và Khoảng Lắng được đồng ý vào GĐ 0a (#81) dưới tên Khế Ước | "Khế Ước" (tên đã có: Khế Ước Tuần) | TT-TT-102, TT-LT-002 |
| Thiên Luật | (c) Vùng dữ liệu cấm ghi `thien_luat` | Hóa Đạo `SP-06` (PR #82) | de-xuat | Tên kỹ thuật riêng, ví dụ "vùng luật khóa" | TT-TT-102 |
| Thiên Luật | (d) Văn bản được ban hành ("không ban hành Thiên Luật từ Tầng 1"; "không phải phê duyệt các tham số tạm thành Thiên Luật") | Lời Vương, PR #79, PR #76 | dinh-huong (lời tự nêu là quyết định của Vương) | Gộp với (a) nếu chủ dự án đồng ý | TT-TT-102 |
| Thiên Luật | (e) Ngụ ý người chơi là tác giả luật ("Ngươi có quyền viết lại thiên luật") | Câu mẫu Văn Đạo, tài liệu nói "được Vương khen" | lời thuật lại | Để là câu văn, không là thuật ngữ | TT-TT-102 |
| Thiên Cơ | (1) Tinh Bàn: phiến tinh đồ trong thế giới, tự so người chơi với chính họ 28 ngày | NC2 `exp/nc2-thien-co` (PR #44) | de-xuat (S3 nháp); chỉ trường `hour` vào main (PR #46) | "Tinh Bàn" (tên đã có) | TT-TT-103, TT-TC-003 |
| Thiên Cơ | (2) Engine lượng sức và sổ nhận định giả thuyết | TN1/TN2 `claude/project-thread-x0ya3g` (PR #48) | de-xuat (S3, PR nháp ghi "không merge") | "Tri Nhân Lục" cho phần sổ (tên đã có) | TT-TT-103, TT-TC-002 |
| Thiên Cơ | (3) Người hiểu người và mở tầm nhìn | Kiến Mệnh I/II `claude/peaceful-cannon-g3boju` | de-xuat (không PR) | — | TT-TT-103 |
| Thiên Cơ | (4) Tầng AI quan sát, luận giải, đề xuất, chất vấn và hành động trong quyền đã trao | `LAP_DAO.md` §3, bảy quyền can thiệp | de-xuat | "Thiên Cơ · tầng hành động" | TT-TT-103, TT-LD-005 |
| Thiên Cơ | (5) Năng lực hỗ trợ quyết định (Thành–Chuẩn–Dụng) | Luyện Tâm `LT-09`; Thế–Cơ; đề bài Thiên Tàng | de-xuat | — | TT-TT-103, TT-LT-010 |
| Thiên Cơ | (6) "Trí tuệ dẫn đường" trong công thức bốn vế | CREATIVE_STANDARD (ký Vương, không merge), `LAP_DAO.md` §1 | chỉ dẫn của chủ dự án theo #49; chưa vào main | — | TT-TT-116 |
| Thiên Mệnh | (1) Tên trò chơi / sản phẩm | main, mọi tài liệu | da-duyet | — | — |
| Thiên Mệnh | (2) Một chủ thể trong sản phẩm "có toàn quyền tự chủ", "được quyền bất đồng với chính người sáng tạo" | `LAP_DAO.md` §3 | de-xuat | Ghi rõ "trong sản phẩm"; AGENTS.md trên nhánh Lập Đạo nói quyền này không mở rộng quyền của AI phát triển | TT-LD-004 |

## 2. Các cụm, công trình và chức năng

| Thuật ngữ | Nghĩa đang dùng | Nơi dùng | Trạng thái phê duyệt | Đề xuất tên phân biệt (chờ duyệt) | Hồ sơ |
| --- | --- | --- | --- | --- | --- |
| Kiến Mệnh | (1) Đổi một quyết định trong ngày | TN1/TN2 (PR #48) | de-xuat | "Kiến Mệnh · ngày" | TT-TT-104 |
| Kiến Mệnh | (2) Con đường dài hạn; cuốn sổ trung thực, dựng "chỗ đứng" | Kiến Mệnh I/II (`claude/peaceful-cannon-g3boju`) | de-xuat; hồ sơ 11, 13 ghi "Đề xuất mới, chờ duyệt" | "Kiến Mệnh · đường" | TT-TT-104 |
| Quan Mệnh | (1) Hướng Thiên Cơ hiểu con đường phát triển của người chơi | `RESEARCH_INDEX.md:108` (S5), `UNFINISHED_WORK` ("Đang nghiên cứu"), `INDEPENDENT_ONBOARDING.md:24` (S4) | ba trạng thái mâu thuẫn trong cùng một hồ sơ bàn giao; không có lời duyệt | — | TT-LD-011 |
| Quan Mệnh | (2) Mã dist tuần: bốn hướng, bằng chứng chuyển giao do người chơi tự làm, rà lại sau 7 ngày | `review/…/pc/dist/game/quan-menh-week.js` | không có lời duyệt; chỉ ở dạng dist | "Bằng chứng chuyển giao" cho phần trùng với Transfer test của Luyện Tâm | TT-TT-120 |
| TN1 | (1) Thiên Cơ lượng sức và Tri Nhân Lục bản 1 (Claude) | `claude/project-thread-x0ya3g` (PR #48) | de-xuat (S3) | "TN1-Claude" | TT-TT-104 |
| TN1 | (2) "TN1 Tự biết sức" (Max/Astra), gói PC 23–27/12 | `RESEARCH_INDEX`@`441f1de` (ghi "Không gộp"); gói ngoài git | không rõ (Thiên Tàng không mở được) | "TN1-Max" | TT-TT-104 |
| Tri Nhân Lục | Sổ nhận định: mỗi hiểu biết về người chơi là giả thuyết có căn cứ, có thể bác | TN1/TN2; "Tri Nhân có đồng thuận" | de-xuat; Vương đồng ý về nguyên tắc "Tri Nhân có đồng thuận" (#77) | — | TT-TC-002 |
| Thế và Cơ | (1) Thế: kết cục nếu cứ thế này cộng phần còn đổi được, nằm ở cách bày; Cơ: một việc gọi được tên trong một quãng gọi được tên, để qua thì mất đáng kể | Chiêm Cốt `LUAN_DE_THE_CO.md`; Thế–Cơ I–III `claude/amazing-brown-glst8v` | bao-luu (PR #28 đóng, bảo lưu); vòng I–III nháp | Giữ nghĩa này làm nghĩa gốc | TT-TCO-001 |
| Thế và Cơ | (2) Cơ: điểm can thiệp nhỏ nhất và sớm nhất trước khi Thế đổi chiều, kèm "Last Responsible Moment" | Luyện Tâm `LT-09/the-va-co.md` | de-xuat; LT-09 tự viết "đã chốt", thực tế chưa duyệt | Ghi "Cơ (LT-09)" khi trích | TT-TT-109, TT-LT-010 |
| Thế | (3) Thứ người ta đứng lên được (tay nghề, người quen, uy tín…), đối lại "Bận" | Kiến Mệnh `10#4 H-Thế`, `11` | de-xuat | "Chỗ đứng" (tên đã có trong Kiến Mệnh) | TT-KM-005 |
| Đối Trinh | (1) Cặp lời khẳng/phủ, mặt Mệnh và mặt Thế của cùng một mảnh | Chiêm Cốt | bao-luu | Giữ làm nghĩa gốc | TT-TT-109 |
| Đối Trinh | (2) Hệ thống đặt hai sự kiện cạnh nhau, không suy nhân quả | Luyện Tâm `LT-09` | de-xuat | "Đặt cạnh" | TT-TT-109 |
| Luyện Tâm | (1) Tu luyện tâm: thuộc người chơi, nằm ngoài cơ chế, không đo, game không phán "đã hiểu ra" | `main:GAME_VISION.md` §4 | da-duyet (nghiệm thu 09/12) | "Tu tâm" | TT-TT-118, TT-TG-002 |
| Luyện Tâm | (2) Cụm nghiên cứu 煉心: động lực, ý chí, Khế Ước, cảnh giới đời thực, nghiệm thu (G-07, Vòng 1–4) | PR #70, #73, #74, #76, #79 | dinh-huong cho Vòng 4 ("phê duyệt định hướng… không phải merge"); không gì vào main | "Luyện Tâm (cụm nghiên cứu)" | TT-TT-118 |
| Truyền Đạo | Công trình dẫn đạo người học: cổng pha, mô hình người học 5 lớp, rút giàn giáo, đồ thị tri thức | `research/truyen-dao-0x` (PR #77, #78, #80) | bao-luu cho Đợt 1 (lời Vương trên #77); Đợt 2, 3 chưa nghiệm thu | — | TT-TT-112 |
| Hóa Đạo | Công trình đầu tiên trả lời chỉ đạo "Thiên Mệnh tự hấp thụ tri thức": khung 5 cấp, lược đồ KU, Phép thử Câm | `research/hoa-dao-01` (PR #82) | de-xuat (không có câu duyệt) | — | TT-TT-112 |
| Văn Đạo | (1) Chuẩn văn phong 8+8 chữ ("Sáng rõ mà thâm sâu…") | `LAP_DAO.md` §6, `PROJECT_VISION`, HS-056 | lời thuật lại ("Vương đã duyệt hướng"), S2, chưa vào main | "Chuẩn Văn Đạo" | TT-TT-107, TT-LD-014 |
| Văn Đạo | (2) Chương truyện và Hồi Âm dùng dữ kiện thật của ngày (văn cá nhân hóa theo dữ liệu) | Hội Thẩm 01 (`claude/pensive-brown-4mxjs7`, PR #71) | de-xuat (bản đánh giá) | "Văn theo ngày" | TT-TT-107 |
| Văn Đạo | (3) Hồ sơ sáng tác 9 tác phẩm, văn độc lập với dữ liệu và phần thưởng | `claude/modest-cori-9m8j5s` (không PR, commit mồ côi) | de-xuat ("chưa có gì là chính sử cho tới khi chủ dự án duyệt") | "Văn Đạo · tuyển tác phẩm" | TT-TT-107, TT-TT-105 |
| Văn Đạo | (4) Vế trong công thức "Văn Đạo là linh hồn" | CREATIVE_STANDARD, `LAP_DAO.md` §1 | chỉ dẫn của chủ dự án theo #49, chưa vào main | — | TT-TT-116 |
| Vấn Đạo | Bảng chọn đường tu Kiếm/Pháp/Thể | `CULTIVATION_PATHS.md` | khảo sát không ghi trạng thái | Giữ nguyên; lưu ý khi tìm bằng máy: bỏ dấu thì trùng "Van Dao" với Văn Đạo | TT-TT-107 |

## 3. Kho, sổ và ký ức

| Thuật ngữ | Nghĩa đang dùng | Nơi dùng | Trạng thái phê duyệt | Đề xuất tên phân biệt (chờ duyệt) | Hồ sơ |
| --- | --- | --- | --- | --- | --- |
| Giáp Cốt Lục | (1) Tầm nhìn Cốt tu: thời gian khắc cốt, kho ký ức nhiều năm | `docs/giap-cot-luc-vision` (PR #23) | bao-luu ("tầm nhìn đã được người chơi yêu cầu bảo lưu") | Giữ "Giáp Cốt Lục" | TT-TT-119, TT-GCL-001 |
| Giáp Cốt Lục | (2) Sổ ghi quyết định Thủ Xả trong Thiên Cơ, tối đa 60 dấu | `review/cho-duyet-2026-12-26` (issue #49) | "Chưa xác nhận" trong sổ kiểm duyệt 26/12 | "Sổ Thủ Xả" | TT-TT-119, TT-GCL-003 |
| Giáp Cốt Lục | (3) Lớp 1 của cảnh giới: thành tựu lịch sử có năm chứng thực, "không bao giờ xóa" | Luyện Tâm `LT-21 §6`, `LT-25`, `SP-01` | de-xuat; Vương đồng ý kiến trúc hai lớp (PR #76, #79) nhưng không nói về tên | "Lớp thành tựu" | TT-TT-119, TT-LT-006 |
| Tàng Kinh Các | (1) Thư viện công pháp và nội dung trong game | main (`game/cong-phap-content.js`; PR #40 → #42 → #45) | da-duyet (đã merge 10/12) | Giữ "Tàng Kinh Các" | TT-TT-112 |
| Tàng Kinh Các | (2) Lược đồ nút tri thức 6 chiều, 18 nút `tkc.*`, các hàm truy xuất ("Tàng Kinh Các v1") | Truyền Đạo `TD-12`, `knowledge-graph.js` | de-xuat; Vương đồng ý về nguyên tắc "Tàng Kinh Các 4 lớp" (#77) | "Đồ thị tri thức Truyền Đạo" | TT-TT-112, TT-TD-007 |
| Thiên Tàng | Kho tri thức của dự án (công trình này): đơn vị có nguồn, lịch sử, quan hệ | `thien-tang/kho` | de-xuat (Thiên Tàng 01, chưa nghiệm thu) | Lớp chỉ mục, không phải kho nội dung thứ tư | TT-TT-112 |
| Hồi Âm | (1) Nhật ký người chơi hiện lại nguyên văn sau thời gian, không đánh giá | main (PR #45) | da-duyet (đã merge) | — | TT-TT-101 |
| Hồi Âm | (2) "Hồi Âm Dấu Xưa"; lề sách người chơi viết đi qua Hồi Âm 7/14/30 ngày; Hồi Âm dùng dữ kiện thật của ngày | NS1 Hướng 3; Văn Đạo *Tức Kinh*; Hội Thẩm 01 | de-xuat | Ghi kèm nguồn khi dùng nghĩa mở rộng | TT-TT-107 |

## 4. Cảnh giới, tu vi và trạng thái

| Thuật ngữ | Nghĩa đang dùng | Nơi dùng | Trạng thái phê duyệt | Đề xuất tên phân biệt (chờ duyệt) | Hồ sơ |
| --- | --- | --- | --- | --- | --- |
| Cảnh giới | (1) Bậc tu vi của nhân vật trong game (Luyện Khí, Trúc Cơ…), tính bằng tu vi | main `game/realms.js` (mốc 145) | da-duyet (mã trên main); Vương 29/12: chưa cấp chứng nhận năng lực từ mốc 145 tu vi | "Cảnh giới tu vi" | TT-TT-118 |
| Cảnh giới | (2) Cổng đột phá đời thực: Phép thử Luyện Khí 4 cửa, hai lớp, Kim Đan → Hóa Thần đa nhánh | Luyện Tâm (PR #70–#79), G-07 | dinh-huong cho Vòng 4; Vương: "không mặc định số kỳ hay tiêu chuẩn đã được khoa học xác nhận" (PR #76) | "Cổng đời thực" (Luyện Tâm đã dùng "cổng đột phá đời thực") | TT-TT-118, TT-LT-001 |
| Cảnh giới | (3) Các bậc tu hành riêng trong từng truyện (Nặng/Nhẹ/Lặng/Không, kết anh, ba tiếng sét) | Văn Đạo `claude/modest-cori-9m8j5s` | de-xuat; Văn Đạo tự ghi không khớp nhau và không khớp game | "Bậc truyện" | TT-TT-118 |
| Cảnh giới | (4) Bảng năng lực dẫn đạo 16 hàng theo cảnh giới | Truyền Đạo `BANG-NANG-LUC-DAN-DAO.md` | de-xuat; mâu thuẫn với tuyên bố của chính Đợt 3 | Đánh dấu lỗi thời (đề xuất cho người phụ trách nhánh) | TT-TT-110 |
| Tâm cảnh | Góp tối đa 18 tu vi | main `SYSTEM_CONNECTIONS`, `BALANCE#Cảnh giới 0.3.3` | đang chạy; vai trò Tâm cảnh là câu hỏi mở của GAME_VISION | — | TT-TT-118 |
| Tầng (0–6) | Thang nghiệm thu: tài liệu, nguyên mẫu, kiểm mã, thử 5–10 người, pilot, RCT, quyết định của Vương | Luyện Tâm `SP-09`, `HO-SO-TIEU-CHUAN-NGHIEM-THU.md` | dinh-huong (Vương dùng "Tầng 6" ở #79) | Ghi "Tầng LT" khi trích; không lẫn với "Cấp" | TT-TT-115, TT-LT-012 |
| Cấp (1–5) | Mức hấp thụ tri thức; Cấp 5 chỉ sinh phiếu ứng viên | Hóa Đạo | de-xuat | Ghi "Cấp hấp thụ" | TT-TT-115, TT-HD-001 |
| S1–S6 | Trạng thái công trình (S1 duyệt và tích hợp … S6 chưa xác minh) | handover `CURRENT_STATE.md` §3, `RESEARCH_INDEX` | tài liệu nói "do chủ dự án quy định"; không thấy lời gốc | Đề xuất làm trục chính (theo LD-07) | TT-TT-115, TT-LD-007 |

## 5. Hiện tượng và cơ chế thế giới

| Thuật ngữ | Nghĩa đang dùng | Nơi dùng | Trạng thái phê duyệt | Đề xuất tên phân biệt (chờ duyệt) | Hồ sơ |
| --- | --- | --- | --- | --- | --- |
| Khí chất, khí thế, khí tràng, thần vận | Hiện tượng xã hội có thật, tách ba lớp: hiện tượng, diễn giải văn hóa, cơ chế đã kiểm (uy tín chứ không thống trị, tin cậy, điều tiết cảm xúc, tín hiệu khó giả); khí chất là hệ quả của năng lực, không gán siêu nhiên | Luyện Tâm `LT-08`, `LT-29` | de-xuat | Giữ cho lớp người và NPC | TT-LT-009 |
| Uy áp, trường lực | Cơ chế thế giới của sinh linh mạnh: đổi điều người chơi làm được, không chỉ đổi đường đi | Thiên Uy, Hạo Kiếp, Nghịch Thiên (cụm Sinh Mệnh) | de-xuat (PR #69/#72/#75 nháp) | Giữ "uy áp" cho cơ chế thế giới, tách khỏi "khí chất" của người | TT-TT-117 |
| Thiên Uy | (1) Chuỗi công trình Kiếp Thú của Max/Astra | PR #69 → #72 → #75 | de-xuat; "Vương nghiệm thu… tạm đạt" chỉ có trong tài liệu nhóm làm (lời thuật lại) | — | TT-TT-117 |
| Thiên Uy | (2) Kính sợ trước sức mạnh lớn như một đối tượng nghiên cứu (kính sợ đe dọa sinh bất lực) | Luyện Tâm `LT-11`, `LT-15` | de-xuat | Ghi "kính sợ" khi nói về hiện tượng tâm lý | TT-TT-117, TT-LT-011 |
| Kiếp Thú | Sinh linh lớn dần theo thời gian thế giới, độc lập với đăng nhập và số việc | `LAP_DAO.md` §5; Thiên Uy `GROWTH.md` | de-xuat; Vương: "không tự ý sửa tọa độ hoặc phá kỳ ngộ/đồng hồ Kiếp Thú" (#79) | — | TT-TT-117 |

## 6. Ghi chú dùng

- Khi một AI gặp thuật ngữ có nhiều dòng, nó nên ghi rõ nghĩa đang dùng bằng nguồn (ví dụ "Thiên Cơ (Tinh Bàn, PR #44)") thay vì đoán.
- Bảng này không định nghĩa thay chủ dự án. Nó ghi lại cách dùng có thật để chủ dự án chọn.
- Thêm dòng mới khi gặp nghĩa mới, kèm nguồn. Không xóa dòng cũ; khi chủ dự án chốt, đổi cột trạng thái và ghi ngày, nguồn quyết định ở cuối tệp.
- Câu hỏi đang chờ chủ dự án, xếp theo mức gấp: TT-TT-101 (nhật ký), TT-TT-102 (Thiên Luật, trước khi GĐ 0a viết mã), TT-TT-118 (cảnh giới), TT-TT-103 (Thiên Cơ), TT-TT-107 (Văn Đạo), TT-TT-104 và TT-TT-119 (đổi tên).

## Lịch sử

- 2026-12-30 · Tạo bản 0.1 · Claude (Thiên Tàng 01).
