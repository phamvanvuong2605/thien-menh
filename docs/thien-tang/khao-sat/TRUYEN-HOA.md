# Khảo sát cụm TRUYEN-HOA — Truyền Đạo (Đợt 1–3) và Hóa Đạo

Người khảo sát: Claude (subagent Thiên Tàng 01, Giai đoạn I) · Ngày 30/12/2026 · Chỉ đọc, không sửa repo.

Quy ước: "**TL nói**" là điều tài liệu tự khẳng định. "**Tôi kiểm thấy**" là điều tôi tự chạy mã, đọc mã hoặc tra web để xác nhận.

---

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Commit / ngày | Mức đọc | Ghi chú |
|---|---|---|---|
| PR #77 (body, reviews, comments) | `71c22d0` · 29/12 | toàn văn | Draft, mở. 0 review. Có 2 comment: chỉ đạo Đợt 2 của Vương, và bình luận đối chiếu PR #79 |
| PR #78 (body, reviews, comments) | `c8c8279` · 29/12 | toàn văn | Draft, mở. 0 review, 0 comment |
| PR #80 (body, reviews, comments) | `985cf9e` · 29/12 | toàn văn | Draft, mở. 0 review. 2 comment: "Bổ sung chỉ đạo Truyền Đạo" và lời tiếp nhận kèm link #82 |
| PR #82 (body, reviews, comments) | `9b80c43` · 29/12 | toàn văn | Draft, mở. 0 review, 0 comment |
| Issue #81 (body + 1 comment) | 29/12 | toàn văn | Phiếu GĐ 0a. Comment là gói giao sớm của Gemini Hóa Đạo |
| PR #79 comment `#issuecomment-8187232404` ("QUYẾT ĐỊNH CỦA VƯƠNG") | 29/12 | toàn văn | Nguồn gốc của Hóa Đạo |
| `research/hoa-dao-01:docs/hoa-dao/` — README, HD-01, HD-02, HD-05, HD-07, SP-01, SP-02, SP-06, DECISIONS, EVIDENCE, OPEN-QUESTIONS, GOI-CHUYEN-GIAO-81-GD0a | `9b80c43` | toàn văn | Cốt lõi của mục 7 |
| `hoa-dao-01:` HD-03, HD-04, HD-06, SP-03, SP-04, SP-05, SP-07, SP-08, SP-09, SP-10 | `9b80c43` | đọc lướt (đề mục, bảng chính) | |
| `hoa-dao-01:lab/hoa-dao/engine/` knowledge-base.js, silence-benchmark.js, npc-agent.js, slice-b-artisan.js (1–140), slice-a-teacher.js (một phần) | `9b80c43` | đọc mã | Có chạy benchmark (mục 7.5) |
| `hoa-dao-01:lab/hoa-dao/tests/hoa-dao.test.mjs` | `9b80c43` | đọc lướt | Chưa chạy được vì cần gói `linkedom`, mà quy tắc không cho cài |
| `hoa-dao-01:lab/hoa-dao/` app.js, slice-c-village.js, hoa-dao-standalone.html (136 KB), style.css, index.html, build-standalone.mjs, mo-tren-windows.bat | `9b80c43` | liệt kê bằng ls-tree, gần như không đọc | |
| `truyen-dao-03:docs/truyen-dao/dot-3/` README, I-SO-CHUNG-CU (E01, E14, E21, E33, E34, Phần II–IV) | `985cf9e` | toàn văn các phần nêu | |
| `truyen-dao-03:` dot-3/H (bảng TDD), dot-3/D (§1–5), C, F (grep) | `985cf9e` | đọc lướt | |
| `truyen-dao-03:docs/truyen-dao/` TD-12 (§1–3), TD-03, TD-14..17 (đề mục), EVIDENCE.md (TDE-07, TDE-12), BANG-NANG-LUC-DAN-DAO | `985cf9e` | đọc lướt | |
| `truyen-dao-03:lab/truyen-dao/engine/knowledge-graph.js` (lược đồ và các hàm) | `985cf9e` | đọc mã | Có chạy test |
| `truyen-dao-03:lab/truyen-dao/tests/truyen-dao.test.mjs` | `985cf9e` | chạy | **Tôi kiểm thấy: 13/13 pass** (Node 22, bản trích ra /tmp) |
| `truyen-dao-01`, `truyen-dao-02` | `71c22d0`, `c8c8279` | so sánh danh sách tệp qua ls-tree | Mỗi nhánh là 1 commit trên `main@8b89d65`. Đợt 3 chứa trọn Đợt 2 (cộng thêm `dot-3/`). Đợt 2 chứa trọn Đợt 1 (cộng thêm TD-12..17 và các engine mới) |
| `research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-05`, `SP-06` (đầu tệp) | PR #79 | đọc phần nêu | Để truy nguồn gốc lỗi trích dẫn |
| `claude/peaceful-cannon-g3boju:docs/kien-menh/README.md`, `02` (bảng), `03` (đề mục) | `d3d8562` · 30/12 | đọc lướt | Để đối chiếu trùng lặp |
| `main:game/tu-hanh.js`, `main:game/cong-phap-content.js` | `8b89d65` | grep | Kiểm lời TD-01/TD-12 nói về `main` |

## 2. Nguồn chỉ được nhắc đến (không tìm thấy hoặc chưa mở)

- **Kiểm định Tầng 3 của Codex** cho `lab/truyen-dao` và `lab/hoa-dao`. Nơi nhắc: PR #77, #78, #82, HD-07. Tôi không thấy review hay comment nào của Codex trên 4 PR.
- **"Phản biện độc lập 4 góc nhìn" (Đợt 1–2), "3 subagent/5 góc nhìn" (Đợt 3), "3 chuyên gia độc lập" (Hóa Đạo).** Nơi nhắc: DECISIONS, NHAT-KY. Không có hiện vật riêng ngoài biên bản do chính tác giả viết. Đây là tự phản biện bằng subagent, không phải kiểm định bên ngoài. Kiểm định bên ngoài duy nhất có dấu vết là lần ChatGPT tái hiện lỗi trên `71c22d0`, do Vương thuật lại trong comment ở PR #77.
- **Vietnamese cold-reader test.** Nơi nhắc: HD-06 §3, comment PR #77. Chưa tồn tại.
- `IMPLEMENTATION-BRIEF-GD0.md` (@`4c7f145`), `docs/LAP_DAO.md` §6, Issue #60, PR #76 `DAI-BANG-CANH-GIOI.md`, K-01/#65. Được nhắc nhiều lần, tôi chưa mở.
- **PMC8671722** (trích làm nguồn Wang, Wang & Gai 2021). Đường dẫn mở được nhưng là bài khác hẳn (xem mục 5.6).

## 3. Trạng thái phê duyệt

| Công trình | Trạng thái Git | Câu phê duyệt có thật (trích ngắn) |
|---|---|---|
| Truyền Đạo Đợt 1 (#77) | Draft PR mở, chưa merge | Vương, comment trên #77: "Đợt 1 được bảo lưu như hồ sơ nghiên cứu và nguyên mẫu cô lập; chưa quyết định nghiệm thu nguyên mẫu, chưa phê duyệt tiêu chuẩn cảnh giới hoặc tích hợp vào main." Cùng comment đồng ý **về nguyên tắc** với các hướng: Cổng năng lực hệ thống, Tàng Kinh Các 4 lớp ("Không đánh đồng chi phí API bằng 0 với tổng chi phí bằng 0"), Tri Nhân có đồng thuận |
| Truyền Đạo Đợt 2 (#78) | Draft PR mở, chưa merge | Không có câu duyệt nào |
| Truyền Đạo Đợt 3 (#80) | Draft PR mở, chưa merge | Comment "Bổ sung chỉ đạo" trên #80: "chưa coi #80 là đã nghiệm thu" và "Đây là định hướng bổ sung đã duyệt, không phải yêu cầu nghiệm thu Đợt 3." |
| Hóa Đạo (#82) | Draft PR mở, chưa merge | Không có. README §1 "trình Vương" 4 quyết định (duyệt gói #81, hợp nhất Tam Trụ, khung 5 cấp, chọn lát cắt). Tôi không thấy câu trả lời nào |
| Định hướng "Thiên Mệnh tự hấp thụ tri thức" | Chỉ đạo, không phải mã | Comment #79: "Thiên Mệnh đã có bản đồ tri thức, nhưng chưa thực sự sở hữu kho tri thức." … "Đây là phê duyệt định hướng và cho phép thực thi trong nhánh riêng; không phải merge, không phải nghiệm thu Tầng 6" |
| GĐ 0a (#81) | Issue mở | "Chỉ đạo đã được Vương duyệt" cho đúng 3 hạng mục. Gói KU-01/02/15 của Hóa Đạo **chưa** được duyệt dùng |

Lưu ý về tác giả: mọi comment đều đăng từ tài khoản chủ repo. Có comment rõ ràng là lời agent ("Gemini đã kiểm toán…", "Tiếp nhận chỉ đạo…"). Tôi chỉ tính là lời Vương những comment tự xưng là quyết định hoặc chỉ đạo của Vương. Comment "Bổ sung chỉ đạo" trên #80 viết ở ngôi thứ ba ("Vương đã đồng ý…"), nên người soạn chưa rõ.

**Kết luận:** không có thành phần nào của cụm này được nghiệm thu. Mọi KU, nút, bất biến và quyết định TDD/HD đều là đề xuất Tầng 1–2.

## 4. Đơn vị tri thức

### TD-K-01 · Cổng pha: tường minh ở P0, gợi mở từ P1+
- **Luận điểm:** Người mới ở tri thức tương tác cao cần ví dụ đã giải, cặp tương phản và gợi ý rút dần. Truy vấn kiểu Socrates, học xen kẽ và *productive failure* chỉ có lợi khi đã có nền. Văn Đạo "gợi mà không nói hộ" phải mở khóa theo pha.
- **Nguồn:** `truyen-dao-03:dot-3/A`, `dot-3/README §1–2`, `I#E01–E03,E08,E10`. Hóa Đạo mã hóa lại thành `CONFLICT-01` (`knowledge-base.js`).
- **Loại:** có căn cứ khoa học. Ranh giới P0/P1 là quyết định thiết kế.
- **Bằng chứng:** Sweller, van Merriënboer & Paas 2019; Kirschner, Sweller & Clark 2006; Kalyuga 2007; Renkl 2014. Phản chứng có ghi: Sinha & Kapur 2021 (PS-I thắng khi đã có nền và có pha hợp nhất). Không có thử nghiệm nào trên người dùng Thiên Mệnh.
- **Độ tin cậy:** cao cho nguyên lý, thấp cho cách đo "P0" trong sản phẩm (chưa có bộ đo).
- **Phê duyệt:** chưa.
- **Liên hệ:** Luyện Tâm (Chùy Luyện, Văn Đạo), HD-K-02, KU-03/KU-16.
- **Chuyển hóa:** bộ định tuyến chọn kiểu nút Tàng Kinh Các theo pha. Chứng thực: so sánh tỷ lệ hoàn thành bài chuyển giao giữa nhánh "mẫu trước" và "hỏi trước" ở Pilot 4a.

### TD-K-02 · Kind/Wicked ở cấp tiểu kỹ năng; Chùy Luyện chỉ cho tiểu kỹ năng "kind"
- **Luận điểm:** Luyện tập có chủ đích giải thích phần lớn biến thiên ở miền có luật ổn định và phản hồi nhanh, rất ít ở nghề mở. Mỗi nghề phải tách ra thành tiểu kỹ năng. Phán đoán "wicked" đi qua pre-mortem, nhật ký quyết định và quỹ đệm.
- **Nguồn:** `dot-3/B`, `01-DOI-CHUNG`, `I#E14,E18`. Hóa Đạo: KU-05/KU-09, `CONFLICT-03`.
- **Loại:** có căn cứ khoa học (phần phân tách là giả thuyết H2).
- **Bằng chứng:** Macnamara, Hambrick & Oswald 2014 kèm corrigendum 2018; Macnamara & Maitra 2019; Kahneman & Klein 2009. **Giới hạn tôi kiểm thấy:** cùng nhánh có hai bộ số mâu thuẫn. `EVIDENCE.md#TDE-12` ghi "giáo dục ~4%, nghề <1%" (số 2014). `I#E14` ghi "~14% tổng, giáo dục ~5%, nghề ~1%" (số sau đính chính), và không có liên kết thay thế giữa hai mục. Tôi xác nhận corrigendum có tồn tại (DOI 10.1177/0956797618769891) nhưng chưa kiểm từng con số.
- **Độ tin cậy:** cao cho hướng kết luận, vừa cho con số.
- **Phê duyệt:** chưa.
- **Liên hệ:** Kiến Mệnh 02 cũng dẫn Macnamara 2014. Luyện Tâm E-29. HD-K-05 (lát cắt B).
- **Chuyển hóa:** gắn nhãn kind/wicked cho từng tiểu kỹ năng trong Con đường chuyên môn. Chứng thực: chuyên gia ngành chấm độ hợp lý của việc phân rã.

### TD-K-03 · AI hai chiều và chứng thực phân tầng không kỳ thị AI
- **Luận điểm:** AI không rào chắn làm giảm năng lực khi rút AI. AI có rào chắn sư phạm có thể tăng hiệu quả ngắn hạn. Vì vậy cần giữ "sàn kiểm chứng của con người" (biến thể rút AI, săn lỗi pha mẫu sạch, bảo vệ quyết định khi đổi dữ kiện) chứ không cấm AI.
- **Nguồn:** `dot-3/C §5`, `I#E21,E33`, TDD-18. Hóa Đạo KU-14.
- **Loại:** bằng chứng có thật cộng giả thuyết thiết kế H3.
- **Bằng chứng:** Bastani et al. 2025 (PNAS, RCT), Kestin et al. 2025 (Sci Rep, RCT), Budzyń et al. 2025 (quan sát, 1.443 ca nội soi). **Tôi kiểm thấy:** cả ba bài đều tồn tại. Số liệu Budzyń khớp với thông cáo EurekAlert: ADR 28,4% (226/795) → 22,4% (145/648), 4 trung tâm ở Ba Lan, thiết kế quan sát. Khoảng tin cậy (CI) tôi chưa kiểm. Tài liệu ghi đúng đây là nghiên cứu quan sát.
- **Độ tin cậy:** vừa–cao cho cảnh báo. Thấp cho hệ thống chứng thực 4 tầng (chưa chạy trên người, chi phí vận hành chưa ước lượng).
- **Phê duyệt:** chưa.
- **Liên hệ:** Kiến Mệnh 02 (Bastani, Otis, Schimpf). Luyện Tâm. HD KU-14.
- **Chuyển hóa:** mỗi chứng nhận năng lực kèm một biến thể rút AI ngắn. Chứng thực: đo độ lệch giữa điểm có AI và không AI trong pilot.

### TD-K-04 · Tách trạng thái kết quả và hợp đồng T0 bất biến có phiên bản
- **Luận điểm:** Hoàn tất luồng mô phỏng, tự khai thành quả, bằng chứng chờ thẩm và năng lực đã chứng thực là bốn trạng thái khác nhau (`OUTCOME_STATES`). Khi cam kết thay đổi, hệ thống phải tạo phiên bản mới (`contractHistory[]`, `parentContractId`) và vô hiệu kết luận cũ, không được ghi đè.
- **Nguồn:** `truyen-dao-02/03:docs/truyen-dao/EXPERIMENTS.md §1`, PR #78 §I, TDD-15/16. Nguồn gốc là 3 lỗi TD-R02-01..03 do ChatGPT tái hiện (comment của Vương trên #77).
- **Loại:** quyết định thiết kế, rút ra từ lỗi thật.
- **Bằng chứng:** lỗi tái hiện độc lập ở cấp mã ("verified: true" khi con trỏ là "abcdef"). Đợt 2 có test hồi quy. Tôi kiểm thấy 13/13 test của `lab/truyen-dao` pass, nhưng chưa đọc từng test hồi quy.
- **Độ tin cậy:** cao. Đây là bài học kỹ thuật có tái hiện độc lập, hiếm trong cụm này.
- **Phê duyệt:** chưa. Vương yêu cầu sửa và mời Codex kiểm, Codex chưa kiểm.
- **Liên hệ:** **trực tiếp với Thiên Tàng.** Vương yêu cầu "Tri thức mới không được ghi đè hoặc làm mất nguồn gốc của tri thức cũ", đúng mẫu `contractHistory`.
- **Chuyển hóa:** dùng làm máy trạng thái phê duyệt của Thiên Tàng (xem mục 6, hồ sơ 3).

### TD-K-05 · Mô hình người học 5 lớp nhận thức luận
- **Luận điểm:** Tách năm lớp: dữ liệu quan sát; tự báo cáo (người chơi ghi đè 1 chạm); nhận định có ≥2 bằng chứng độc lập (khác thời điểm ≥48 giờ, khác định dạng); giả thuyết (có hạn, bị bác thì khóa 30 ngày); điều chưa biết. Mỗi lớp có tốc độ phân rã theo thời gian riêng. Luôn hiển thị cả bằng chứng ủng hộ lẫn trái chiều.
- **Nguồn:** `dot-3/D §4.1–4.2` (H5).
- **Loại:** giả thuyết thiết kế, dựa trên Buçinca 2021 và Sharma 2023 về tin mù/xu nịnh.
- **Bằng chứng:** không có thử nghiệm. Các ngưỡng 48 giờ, 30 ngày, 14–45 ngày là tham số tự đặt.
- **Độ tin cậy:** vừa (hợp lý, chưa kiểm).
- **Phê duyệt:** chưa.
- **Liên hệ:** Thiên Cơ/Tri Nhân, Luyện Tâm (Giáp Cốt Lục). Đợt 1 dùng "Tri Nhân 3 tầng", Đợt 3 thay bằng 5 lớp mà không ghi rõ bản nào thay bản nào.
- **Chuyển hóa:** chính bộ lớp này dùng được làm **trường độ tin cậy cho mỗi đơn vị tri thức của Thiên Tàng** (quan sát / tự khai / có ≥2 nguồn độc lập / giả thuyết / chưa biết).

### TD-K-06 · Rút giàn giáo hai trục và hai nhánh tốt nghiệp
- **Luận điểm:** Rút bắt buộc giàn giáo nhận thức (Trục A) khi người học đạt độc lập. Cấu trúc điều hành tự chọn (Trục B, như nhắc nhịp, checklist) không bị ép rút, để bảo vệ người ADHD, người bận, người kiệt sức. Rời app tự lập và chuyển sang truyền thừa ngang hàng đều tính là thành công.
- **Nguồn:** `dot-3/D §5` (H4). Hóa Đạo KU-12.
- **Loại:** giả thuyết (van de Pol 2010 cho phần A; phần B là thiết kế).
- **Độ tin cậy:** vừa.
- **Phê duyệt:** chưa.
- **Liên hệ:** Luyện Tâm D-15; triết lý "Thiên Mệnh không giữ chân người chơi".
- **Chuyển hóa:** chỉ số thành công của Danh sư là mức rút giàn giáo, không phải số phiên. Chứng thực: thử "randomized fading" ở Khung 5 của G (chưa chạy).

### TD-K-07 · Lược đồ nút tri thức thực dùng 6 chiều và hàm truy xuất (Tàng Kinh Các v1)
- **Luận điểm:** Một nút dùng được phải có: vấn đề, đối tượng, dấu hiệu kích hoạt; nguyên lý, nguồn, phạm vi bằng chứng, điều chưa chắc, phản chứng; giao thức luyện có thang 3 mức, tín hiệu phản hồi, cách xử khi tắc, luật dừng lỗ; bài thử chuyển giao; cờ an toàn 0A cùng `reviewed_at` và `review_ttl_days`; ba giọng (Cổ thư, Kim thư, Cách luyện).
- **Nguồn:** `truyen-dao-02/03:docs/truyen-dao/TD-12 §2–3`, `lab/truyen-dao/engine/knowledge-graph.js`: 18 nút, `KB_SCHEMA_VERSION='2.0'`, các hàm `validateKnowledgeGraph`, `prerequisiteChain`, `retrieveKnowledge`, `fallbackFor`, `searchKnowledgeBase`.
- **Loại:** quyết định thiết kế, có hiện vật chạy được.
- **Bằng chứng:** tôi kiểm thấy test pass, DAG được kiểm. Nội dung nút do Gemini tự tổng hợp, có dẫn nguồn đầy đủ (tác giả, năm, tạp chí).
- **Giới hạn:** cả 18 nút đều ghi `status: 'active'` dù chưa nút nào được duyệt. Mục tiêu TDD-03 là "80–150 nút", hiện mới có 18.
- **Độ tin cậy:** cao về cấu trúc, vừa về nội dung (chưa có chuyên gia duyệt).
- **Phê duyệt:** chưa.
- **Liên hệ:** **trùng chủ đề với 7/16 KU của Hóa Đạo** (mục 5.6). Nối vào 12 công pháp trên `main`.
- **Chuyển hóa:** lược đồ "phần dùng" (practice/trial/stop-loss) bổ sung đúng chỗ thiếu của lược đồ KU Hóa Đạo. Thiên Tàng nên hợp nhất hai lược đồ.

### HD-K-01 · Khung 5 cấp hấp thụ; Cấp 5 chỉ được sinh phiếu ứng viên
- **Luận điểm:** Tri thức đi qua 5 cấp: Tàng tri (lưu, có nguồn), Minh tri (mã hóa điều kiện biên và mâu thuẫn), Dụng tri (thành hàm định tuyến dẫn đạo), Hóa tri (thành hành vi NPC hoặc quy luật thế giới), Sinh tri (phát hiện bất thường). Sinh tri **chỉ** được tạo phiếu `candidate_pending_human_review`, không bao giờ tự vào lõi, để tránh vòng lặp tự khẳng định.
- **Nguồn:** `hoa-dao-01:HD-01 §2–4`, `SP-01`, `knowledge-base.js` (`ABSORPTION_LEVELS`, `proposeCandidateInsight`, `enforceGovernanceGuards`).
- **Loại:** quyết định thiết kế, tư tưởng quản trị.
- **Bằng chứng:** có test chặn `autoPromote`, `targetSystem: 'thien_dao'` và `readsDiary`. Tôi đọc mã thấy đúng như mô tả.
- **Độ tin cậy:** cao về nguyên tắc. Hiện thực mới ở mức hàng rào từ khóa.
- **Phê duyệt:** chưa (quyết định số 3 đang "trình Vương").
- **Liên hệ:** chỉ đạo #79 ("không tự đưa tri thức chưa kiểm chứng thành luật"). Thiên Tàng Giai đoạn IV.
- **Chuyển hóa:** thành luật cửa ngõ của Thiên Tàng. Mọi đóng góp của AI vào kho đều đi qua phiếu ứng viên. Chứng thực: test hồi quy cố tình đẩy thẳng vào lõi.

### HD-K-02 · Lược đồ KU có `contradicts[]` và luật phân xử mâu thuẫn
- **Luận điểm:** Kho tri thức thật phải ghi lại chỗ hai nguyên lý đúng va nhau, kèm điều kiện và luật phân xử: P0 ưu tiên KU-03 hơn KU-16; 0A ưu tiên KU-02 hơn KU-01; Kind đi qua KU-05, Wicked đi qua KU-08/09. Cặp mới chưa có luật thì bị đánh dấu `unresolved_needs_rule`.
- **Nguồn:** `HD-02 §3`, `SP-01 §2`, `knowledge-base.js` (`KNOWN_CONFLICT_RESOLUTIONS`, `detectContradictions`).
- **Loại:** phát hiện độc đáo kèm quyết định thiết kế.
- **Bằng chứng:** tôi kiểm thấy `auditCoreKnowledgeBase()` trả về đúng 3 CONFLICT.
- **Giới hạn:** hàm không *phát hiện* mâu thuẫn. Nó chỉ đọc các cặp tác giả đã khai báo.
- **Độ tin cậy:** cao về thiết kế.
- **Phê duyệt:** chưa.
- **Liên hệ:** Truyền Đạo `I` Phần II (Sổ mâu thuẫn học thuật). Hai bên làm cùng một việc ở hai định dạng khác nhau.
- **Chuyển hóa:** trường bắt buộc trong đơn vị tri thức của Thiên Tàng.

### HD-K-03 · Phép thử Câm (Silence Test)
- **Luận điểm:** Muốn nói NPC hay thế giới "đã hấp thụ" một tri thức thì phải tắt hết lời thoại, mã hành động và nhãn KU mà vẫn quan sát được khác biệt hành vi, và khác biệt đó phải theo hướng tốt hơn.
- **Nguồn:** `HD-01 §2` (Cấp 4), `HD-07 §1`, `silence-benchmark.js`.
- **Loại:** phát hiện độc đáo (phương pháp). Phần hiện thực có lỗ hổng lớn (mục 7.4).
- **Độ tin cậy:** ý tưởng: cao. Kết quả "đạt" hiện có: thấp.
- **Phê duyệt:** chưa.
- **Liên hệ:** chỉ đạo #79 ("không biến NPC thành… loa đọc sách"). Max/Astra.
- **Chuyển hóa:** chuẩn nghiệm thu "Hóa tri" của Thiên Tàng, với điều kiện bộ chấm do agent khác viết trước (mục 6, hồ sơ 1).

### HD-K-04 · Vòng đời 4 trạng thái, hạn rà soát và hoàn tác
- **Luận điểm:** Bốn trạng thái: `candidate_pending_human_review` → `sandbox_verified` → `active_core` (chỉ khi Vương duyệt, có semver) → `deprecated_rolled_back` (giữ bản ghi lịch sử). Hạn rà soát 180 ngày cho tri thức về AI/công cụ, 730 ngày cho nền tâm lý–sư phạm. Mỗi lần hoàn tác phải sinh thêm một test hồi quy.
- **Nguồn:** `SP-06 §1,3`, `HD-05 §2`.
- **Loại:** quyết định thiết kế, phần lớn còn trên giấy (mục 7.4).
- **Độ tin cậy:** cao về mô hình.
- **Phê duyệt:** chưa.
- **Liên hệ:** TD-K-04 (cùng tinh thần), TD-12 có `reviewed_at`.
- **Chuyển hóa:** làm nền cho máy trạng thái của Thiên Tàng.

### HD-K-05 · Ba lát cắt "tri thức thành hành vi"
- **Luận điểm:** Ba lát cắt minh họa. A: Tạ Vân đổi vật cụ trên bàn luyện theo pha và lỗi của học viên. B: thợ rèn Đào phát hiện bình cảnh, cô lập từng biến, ghi Sổ Lò, nghỉ khi mệt, truyền nghề. C: An, Lâm, Đào thương lượng 12 công lao động theo nút cổ chai, theo quy tắc Ostrom, và ghi Thôn Chí.
- **Nguồn:** `HD-07`, `SP-08`, `engine/slice-*.js`.
- **Loại:** thiết kế cơ chế (mô phỏng tất định).
- **Bằng chứng:** tôi chạy lại và ra đúng số tài liệu công bố (mục 7.5). Đây là demo kịch bản, không phải thực nghiệm.
- **Độ tin cậy:** cao rằng mã chạy như mô tả. Thấp rằng nó chứng minh "hấp thụ".
- **Phê duyệt:** chưa.
- **Liên hệ:** `ui/world/layout.js`, NPC Đào/Lâm/An/Tạ Vân, Max/Astra. Có thể dính tới các nhánh `gemini/g-03-tho-ren-dao` (chưa đối chiếu).
- **Chuyển hóa:** lát cắt B có giá trị nhất làm mẫu. Chưa nên đưa vào game (mục 6, hồ sơ 1).

### HD-K-06 · Gói giao sớm #81: `checkIfThenCue` và 6 ca test tiếng Việt
- **Luận điểm:** Gói đề xuất một hàm kiểm cấu trúc Nếu–Thì dùng chung cho `nhuoc-tuc` và Khế Ước Tuần (không nhân đôi form), 3 tiêu chí minh bạch, nhãn "chưa phải đánh giá năng lực" và 6 ca biên (có ca chữ "và" đơn lẻ, ca làm ca 12 giờ).
- **Nguồn:** `GOI-CHUYEN-GIAO-81-GD0a.md`, comment Issue #81.
- **Loại:** quyết định thiết kế, sẵn dùng.
- **Bằng chứng:** tôi kiểm thấy trên `main` có `RANDOM_CHANCE=.25`, `FIND_GAP=3` (`game/tu-hanh.js:12`), công pháp Nếu–Thì dùng trường `when/then`, và 3 công pháp `tool:{type:'none'}`. Các mô tả mã của gói và của TD-01/TD-12 khớp ở những điểm này.
- **Giới hạn:** nguồn khoa học của KU-01 sai một phần (mục 5.6).
- **Độ tin cậy:** cao về kỹ thuật, vừa về căn cứ.
- **Phê duyệt:** chưa duyệt dùng.
- **Liên hệ:** Luyện Tâm E-05, #81, Claude/Codex.
- **Chuyển hóa:** mục 6, hồ sơ 2.

### HD-K-07 · Hai rủi ro hệ thống: thế giới hấp dẫn thành nơi trốn việc; ba kho tri thức song song
- **Luận điểm:** Rủi ro 1: thế giới mô phỏng càng sống, người chơi càng dễ tối ưu thế giới ảo để né việc thật. Rủi ro 2: repo đang có 3 kho tri thức song song (`game/cong-phap-content.js`, `lab/truyen-dao/.../knowledge-graph.js`, `lab/hoa-dao/.../knowledge-base.js`), phải chốt một nguồn sự thật duy nhất trước GĐ 1.
- **Nguồn:** `hoa-dao-01:OPEN-QUESTIONS.md #1–2`.
- **Loại:** phát hiện, vấn đề mở.
- **Độ tin cậy:** cao. Tôi kiểm thấy còn tệ hơn: có ít nhất 4 sổ chứng cứ với hệ mã va nhau (mục 5.6).
- **Phê duyệt:** chưa.
- **Liên hệ:** **đây chính là bài toán Thiên Tàng phải giải.**
- **Chuyển hóa:** Thiên Tàng làm lớp chỉ mục hợp nhất có ánh xạ ID, chưa vội thay kho nào.

## 5. Đánh giá thực chất theo bảy câu hỏi

**(1) Giá trị nhất.**
- TD-K-04: bài học kỹ thuật duy nhất có tái hiện độc lập, và áp thẳng được vào chống ghi đè nguồn gốc.
- HD-K-01 và HD-K-02: luật cửa ngõ Cấp 5, mâu thuẫn có luật phân xử.
- TD-K-05: thang lớp nhận thức luận.
- Lược đồ "phần dùng" của TD-12.

Bốn thứ này cộng lại gần thành sẵn bộ khung cho Thiên Tàng. Phần nội dung khoa học (A–I, E01–E34) là thư mục tổng quan tốt, có trường phản chứng và điều kiện bác bỏ. Tôi đánh giá bằng cách lấy mẫu E01, E14, E21, E33, E34; chưa kiểm toàn bộ.

**(2) Độc đáo.**
- Phép thử Câm (HD-K-03).
- Hai dòng chuyển hóa A/B (`worldHooks.guidance/world`).
- Mâu thuẫn tri thức như một thực thể có điều kiện và luật.
- Hai trục rút giàn giáo, hai nhánh tốt nghiệp.

Tôi chưa thấy ở các cụm khác cách diễn đạt "tri thức phải sống trong hành vi khi tắt lời". Đây là tiêu chuẩn đáng giữ.

**(3) Có căn cứ khoa học.** TD-K-01, TD-K-02, TD-K-03 (phần bằng chứng), KU-03/04/05. Tôi kiểm thấy Bastani, Kestin, Budzyń có thật và Budzyń được trích đúng số và đúng thiết kế quan sát. Ngược lại, Hóa Đạo ghi 14/16 KU là `[Trích dẫn thứ cấp]`, 1 KU `[Đã đọc toàn văn]`, 2 KU là cảm hứng văn hóa (tôi kiểm thấy qua `auditCoreKnowledgeBase`). Kho lõi vì thế phần lớn dựa trên nguồn chưa đọc gốc. Mỗi KU chỉ ghi nguồn bằng chuỗi văn bản, không có DOI hay URL, còn E01–E34 của Truyền Đạo có.

**(4) Giả thuyết cần kiểm chứng.**
- Truyền Đạo tự đánh dấu H1–H6 (định tuyến P×K×G×C, Kind/Wicked, chứng thực phân tầng, hai trục, mô hình 5 lớp, Metaphor Kill Switch) và có điều kiện bác bỏ ở `00 §3`. Đây là điểm trung thực tốt.
- Hóa Đạo tự ghi giả thuyết then chốt "chứng kiến NPC áp dụng nguyên lý giúp người chơi áp dụng ngoài đời" là chưa có bằng chứng (OPEN-QUESTIONS #7). Đúng.
- Mọi ngưỡng (Kỳ Đổi Cốt 4–6 tuần, TTL, 48 giờ…) là tham số tự đặt.

**(5) Thành quả quan trọng chưa được kế thừa.**
- Lược đồ 6 chiều và các hàm truy xuất `retrieveKnowledge`, `fallbackFor` của TD-12 không được Hóa Đạo dùng. Hóa Đạo lập kho riêng, không có ánh xạ nào sang ID `tkc.*`: tôi grep "tkc." trong toàn bộ `docs/hoa-dao` và `knowledge-base.js` được 0 kết quả.
- `EVIDENCE.md` (TDE-01..32) của Đợt 1–2 bị Đợt 3 thay bằng E01–E34 mà không có bảng ánh xạ.
- `BANG-NANG-LUC-DAN-DAO.md` (16 hàng theo cảnh giới) vẫn nằm nguyên trong nhánh Đợt 3, trong khi Đợt 3 tuyên bố "cắt đứt 100% vỏ cảnh giới" khỏi đo lường. Bảng không được sửa, cũng không được đánh dấu lỗi thời.
- Bài học TD-R02 (không ghi đè, có phiên bản) chưa được áp vào chính kho tri thức. KU của Hóa Đạo không có trường lịch sử.

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.** Tôi kiểm thấy:
- **Trùng lặp TD-12 và KU.** HD-02 §1 nói "KHÔNG sao chép lại 18 nút". Thực tế 7 KU trùng chủ đề với nút TD-12: Nếu–Thì (KU-01 / `k03.implementation-intentions`), sàn hồi phục (KU-02 / `k01.recovery-floor`), truy hồi (KU-04 / `k02.retrieval-active`), luyện có chủ đích (KU-05 / `k02.deliberate-practice`), pre-mortem (KU-08 / `k06.inversion-premortem`), nút cổ chai (KU-10 / `k08.bottleneck-leverage`), AI có kiểm (KU-14 / `k10.audited-ai-leverage`). Hai bên khác lược đồ và không trỏ sang nhau.
- **Lỗi trích dẫn lan truyền qua 3 công trình.** Luyện Tâm `E-05` dẫn "Wang, Wang & Gai (2021)… PMC8671722… 21 nghiên cứu có đối chứng, g = 0,336". Hóa Đạo chép lại và đổi thành "**21 RCT**". Tôi kiểm thấy:
  - (a) PMC8671722 là một bài về miR-145-5p trong ung thư tuyến tiền liệt, không liên quan.
  - (b) Bài Wang, Wang & Gai 2021 thật là PMC8149892 (Frontiers in Psychology 12:565202). Bài này là meta-analysis về **MCII** (đối chiếu tinh thần kết hợp ý định thực thi, tức WOOP), không phải ý định thực thi đơn thuần.
  - (c) 21 bài báo, 24 cỡ hiệu ứng, N = 15.907, g = 0,336, có thiên lệch công bố (trim-and-fill còn g = 0,242). Tác giả nói rõ không phải tất cả là RCT.

  Hệ quả: số liệu đúng nhưng gắn sai can thiệp. Nó hợp với công pháp `kinh-mong` (WOOP đã có trên `main`) hơn là `nhuoc-tuc`, và chữ "RCT" là phóng đại.
- **Mã tham chiếu chéo sai.** Hóa Đạo dẫn Budzyń là "`E33` PR #80". Trong `I` của #80, Budzyń là **E21**, còn E33 là về xu nịnh LLM.
- **Hai bộ số Macnamara** cùng nhánh (TD-K-02).
- **Bốn văn bản "hợp nhất" chồng nhau:** Luyện Tâm `LT-30` và `SP-07` (#79), Hóa Đạo `HD-06` và `SP-07` (#82). Trung bình cứ mỗi vòng lại thêm một tầng hợp nhất, tự nó tạo ra thêm bản cần đồng bộ.
- **Ngưỡng Phép thử Câm không nhất quán:** HD-01 §2 ghi "≥50% hành động & ≥60% tham số", còn mã chỉ có một ngưỡng `observableDivergenceRate ≥ 0.6` tính theo bước.
- **Từ vựng trạng thái lệch nhau:** TD-12 ghi cả 18 nút `active`. SP-06 của Hóa Đạo nói `active_core` cần Vương duyệt.
- **Trùng với Kiến Mệnh** (`claude/peaceful-cannon-g3boju`, 30/12): cùng dẫn Macnamara 2014, Bastani 2025, Gray & Lindstedt 2017, xu nịnh AI. Cùng nguyên tắc "chạy được không cần AI", "khóa tiêu chí trước". Kiến Mệnh có "cuốn sổ trung thực" tương ứng với hợp đồng T0/OUTCOME_STATES của Truyền Đạo. Chưa bên nào dẫn bên nào.

**(7) Vấn đề đã phát hiện nhưng chưa giải quyết.**
- Codex Tầng 3 chưa kiểm cả hai lab.
- Chưa chốt một nguồn sự thật duy nhất (HD-K-07).
- Cơ chế "quên hoặc hạ cấp quy tắc cũ" của Thôn Chí (OPEN-Q #6) chưa có.
- Mâu thuẫn Trực Ngôn với Văn phong Tĩnh lặng (chờ cold-reader test).
- Giá trị ròng của chế độ $0 so với AI Study Mode (chờ Pilot 4a).
- Tầng 5b cần 1.400–2.625+ người, vượt nguồn lực $0.
- Rủi ro trốn việc khi thế giới quá hấp dẫn chưa có rào chắn cụ thể.

## 6. Ứng viên hồ sơ chuyển hóa

**Hồ sơ 1: Phép thử Câm thành chuẩn nghiệm thu "Hóa tri" của Thiên Tàng** (thay vì đưa lát cắt vào game)
- **Tri thức:** cô lập một biến, luyện có chủ đích theo tiểu khâu, ghi sổ quy trình (KU-05/07/13). Phép thử Câm.
- **Nguyên lý:** tri thức đã chuyển hóa thì phải làm hành vi khác đi theo hướng có lợi, ngay cả khi tắt hết lời.
- **Năng lực Thiên Mệnh:** mỗi đề xuất "tri thức thành NPC/thế giới" nộp vào Thiên Tàng phải kèm một bộ chấm câm do **agent khác** viết trước khi có hành vi, cùng chỉ số khóa trước và một nhánh đối chứng "biết luật vật lý ẩn nhưng không có KU".
- **Trải nghiệm người chơi (về sau):** Sổ Lò của Đào đổi một cột mỗi mẻ, không có lời giảng.
- **Giá trị:** chặn kiểu "dán câu thoại triết lý rồi gọi là đã hấp thụ". Chuẩn này cũng giữ giá trị khi không còn tín dụng Duet.
- **Chứng thực:**
  - (a) Codex hoặc agent độc lập viết bộ chấm.
  - (b) Cold-reader test trên người thật: xem dấu vết câm, đoán xem NPC áp dụng nguyên lý nào.
- **Kết luận:** dùng ngay làm *chuẩn kiểm*. **Chưa nên** thực thi lát cắt vào game cho tới khi có (a), (b) và rào chắn chống trốn việc.

**Hồ sơ 2: Dấu hẹn Nếu–Thì cho #81, sau khi sửa căn cứ**
- **Tri thức:** ý định thực thi (Gollwitzer & Sheeran 2006). Bỏ Wang 2021 khỏi KU-01 và chuyển nó sang `kinh-mong`/WOOP với nhãn MCII.
- **Nguyên lý:** gắn tín hiệu chắc chắn xảy ra với một bước nhỏ hơn 5 phút; tối đa 1–2 dấu hẹn.
- **Năng lực:** `checkIfThenCue` cùng 6 ca test, phản hồi 3 tiêu chí có nhãn trung thực.
- **Trải nghiệm:** đặt một dấu hẹn trong dưới 5 phút ngày đầu. Hôm sau được hỏi "dấu hẹn có kịp xuất hiện không".
- **Giá trị:** một bước có ích thật ngay ngày 1.
- **Chứng thực:** unit test (Codex). Pilot 4a đo tỷ lệ "đã nhấc tay" trong 7 ngày (chỉ khả dụng, không phải hiệu quả).
- **Kết luận:** sẵn sàng về kỹ thuật, chờ Vương duyệt.

**Hồ sơ 3: Máy trạng thái phê duyệt và độ tin cậy của Thiên Tàng** (từ TD-K-04, TD-K-05, HD-K-01, HD-K-04)
- **Tri thức:** lỗi "chứng thực giả" và "T0 bị ghi đè" đã được tái hiện thật. Mô hình 5 lớp nhận thức luận. Cửa ngõ Cấp 5.
- **Nguyên lý:** đơn vị tri thức có hai trục:
  - *Trạng thái phê duyệt:* ứng viên → đã kiểm trong sandbox → đã duyệt → bị thay/bác.
  - *Độ tin cậy:* quan sát / tự khai / có ≥2 nguồn độc lập đã đọc gốc / giả thuyết / chưa biết.

  Mọi chỉnh sửa tạo phiên bản mới với `parent_id`, không ghi đè.
- **Năng lực:** sổ phiên bản cho Thiên Tàng.
- **Trải nghiệm:** người chơi không thấy trực tiếp. AI và Vương thấy lịch sử của từng luận điểm.
- **Giá trị:** sửa được đúng các lỗi tôi tìm thấy (Wang 2021, hai bộ số Macnamara, `status: active` tự phong).
- **Chứng thực:** bộ test tấn công theo mẫu TD-R02: nạp KU mới trùng ID, thử nâng trạng thái không có phiếu duyệt, thử xóa nguồn cũ. Tất cả phải bị chặn.
- **Kết luận:** nên làm ngay ở nguyên mẫu Thiên Tàng.

## 7. Di sản kho tri thức của Hóa Đạo: mô tả và đánh giá chi tiết

### 7.1 Định dạng đơn vị tri thức (`KnowledgeUnit v1.0`, mã `KB_VERSION 1.1.0`)
Nguồn: `SP-01 §2` và `validateKnowledgeUnit()` trong `knowledge-base.js`. Các trường **bắt buộc theo mã**:
- Định danh: `id`, `group` (1 trong 8 nhóm), `title`, `version` (semver), `status`.
- Bằng chứng: `confidence`, `readDepth` (1 trong 4 nhãn: `[Đã đọc toàn văn]`, `[Chỉ đọc tóm tắt]`, `[Trích dẫn thứ cấp]`, `[Cảm hứng văn hóa — không phải bằng chứng thực nghiệm]`), `reviewTtlDays` (30..1095), `sources[]` (chuỗi), `limits`, `counterEvidence`.
- Nội dung và vận dụng: `corePrinciple`, `applicationMethod`, `realExample`, `applicability` (object, ví dụ `{phases, requiresEnergyFloor, maxConcurrent}`).
- Chuyển hóa và quan hệ: `absorptionLevel` (1..4; Cấp 5 bị cấm trong lõi), `contradicts[]`, `worldHooks.guidance` (dòng A) và `worldHooks.world` (dòng B).

Trường phụ: `groupLabel`, `readDepthNote`, `forIssue81`. Tài liệu gọi đây là "7 thành phần" khi trình bày cho người đọc.

### 7.2 Mười sáu KU
Hai KU cho mỗi nhóm. Tôi kiểm thấy cấp và nhãn trong mã:

| Nhóm | KU |
|---|---|
| Nhân học | KU-01 Nếu–Thì (Cấp 2) · KU-02 Ngưỡng hồi phục và tự chủ (Cấp 4) |
| Truyền thụ | KU-03 Ví dụ mẫu → rút dần / đảo ngược chuyên môn · KU-04 Truy hồi trễ và phản hồi theo loại lỗi |
| Phát triển | KU-05 Luyện có chủ đích cấp tiểu kỹ năng (KU duy nhất `[Đã đọc toàn văn]`) · KU-06 Nhận diện bình cảnh và đổi chiến lược |
| Trí tuệ | KU-07 Cặp tương phản / cô lập một biến (CVS) · KU-08 Pre-mortem |
| Thế và Cơ | KU-09 Kind/Wicked · KU-10 Lý thuyết nút cổ chai |
| Xã hội | KU-11 Quản trị tài nguyên chung kiểu Ostrom · KU-12 Hỗ trợ tự chủ, giữ thể diện |
| Kiến tạo | KU-13 Sổ quy trình (PDCA) · KU-14 Nghịch lý tự động hóa, sàn năng lực con người (TTL 180 ngày) |
| Văn hóa | KU-15 Tiết độ (Cấp 3, cảm hứng văn hóa) · KU-16 Thẩm mỹ Văn Đạo và biên giới im lặng (Cấp 4, cảm hứng văn hóa) |

Toàn bộ 16 KU có `status: 'sandbox_verified'` và `version: '1.1.0'`.

### 7.3 Cơ chế tích lũy, kiểm chứng, cập nhật: phần đã có mã và phần chỉ trên giấy
- **Đã có mã và test:**
  - `validateKnowledgeUnit`: kiểm trường, nhãn, semver, TTL.
  - `enforceGovernanceGuards`: chuẩn hóa Unicode, duyệt đệ quy, chặn từ khóa `thien_dao`, `thien_luat`, `core_values`, `*diary*`, `personal_pii`, chặn `autoPromote`, chặn Cấp 5.
  - `detectContradictions`: ghép cặp từ `contradicts[]`, gắn luật đã biết hoặc đánh `unresolved_needs_rule`.
  - `proposeCandidateInsight`: trả về phiếu với `promotedToCore:false`, `requiresHumanApproval:true`.
  - `auditCoreKnowledgeBase`.
  - Quét tĩnh: cấm `fetch`, `localStorage` và đọc `.diary` trong lab.
- **Chỉ trên giấy** (SP-06, HD-05): chuyển trạng thái `active_core` và `deprecated_rolled_back`, changelog, "rollback 1 bước", sinh test hồi quy khi hoàn tác, ngày hết hạn rà soát. Trong mã không có trường lịch sử, `supersedes`, `reviewed_at` hay nơi lưu phiếu. Phiếu ứng viên chỉ là giá trị trả về, không được ghi lại ở đâu. Thiếu `reviewed_at` nên TTL không tính được ngày hết hạn (TD-12 thì có trường này).

### 7.4 Phép thử Câm: là gì, và đã chứng minh được gì
**Định nghĩa:** mỗi lát cắt chạy hai hoặc ba chế độ (`baseline`, `absorbed`, và đối chứng phụ). Chúng dùng chung "hàm vật lý" và chuỗi biến cố. Bộ đánh giá lấy `muteTrace`, chỉ gồm trạng thái quan sát được như `workbenchSlots`, `scaffoldingLevel`, `quenchMedium`, `defect`, `labor`, `resources`, rồi tính:
- (1) `observableDivergenceRate`: tỷ lệ bước có trạng thái khác nhau, ngưỡng ≥ 0,6.
- (2) "Bộ phân loại mù" `blindDiscriminateSliceA/B/C`: chấm điểm hai dấu vết vô danh và chọn bên điểm cao hơn.
- (3) Một điều kiện chất lượng theo hướng (ví dụ chất lượng nửa sau của bản hấp thụ hơn baseline > 15).

**Lỗ hổng tôi kiểm thấy khi đọc mã:**
1. **Vòng tròn giữa người viết chính sách và người viết bộ chấm.**
   - `evaluatePedagogicalFit()` ở lát cắt A, được giới thiệu là "hàm thẩm định độc lập", thực chất là bảng tra lỗi → hành động đúng. Bảng đó trùng với chính hành động mà nhánh `absorbed` được lập trình để chọn.
   - Các hàm "mù" cộng điểm cho đúng đặc điểm mà nhánh hấp thụ được viết ra để có: `fadedBonus`, `distinctSlots*6`, `processChanged ? 15`, `restCount > 0 ? 5`, `distinctLabor*4`.

   Vì vậy kết quả "chọn Y" là chắc chắn theo cấu tạo.
2. **KU là cờ tính năng.** `hasKnowledge()` chỉ kiểm ID có nằm trong danh sách hay không. Hành vi "hấp thụ" là nhánh `if` viết tay. Ở lát cắt B, chuỗi thí nghiệm `hyp1_folds → hyp2_quench → hyp3_temper` được kịch bản hóa bởi chính người viết luật vật lý ẩn (dầu ấm +11, ram +12). Vì vậy "thử một giả thuyết sai trước" vẫn là thứ tự đã biết đáp án. Test "Ablation" chỉ chứng minh tắt cờ thì tắt nhánh.
3. **Ngưỡng phân hóa quá dễ.** Hai chính sách bất kỳ khác nhau ở 60% số bước đều đạt, và ngưỡng trong mã không khớp ngưỡng trong HD-01.
4. Hóa Đạo tự ghi đúng rằng đây là Tầng 2–3 "cơ chế phần mềm" và không phải hiệu quả trên người. Nhưng ngay cả tuyên bố Tầng 2–3 "vượt Phép thử Câm" cũng chỉ có nghĩa là **mã chạy đúng kịch bản**, chưa phải tri thức được "hấp thụ".

### 7.5 Kết quả thực chứng: có thật, chạy được, nhưng là mô phỏng tất định
Tôi chạy `runFullComparisonBenchmark()` và `auditCoreKnowledgeBase()` bằng Node 22 trên bản trích ra `/tmp`. Số khớp từng con số với PR #82 và HD-07:

| Lát cắt | Phân hóa | Điểm "mù" X/Y | Chỉ số chính (baseline → hấp thụ) |
|---|---|---|---|
| A | 1,00 | −10,1 / 167,0 | chuyển giao 16 → 100; giàn giáo 2,5 → 0 |
| B | 0,81 | −28,6 / 94,0 | chất lượng nửa sau 19,4 → 90,0; lưỡi tốt/phôi 0 → 0,62; nứt 12 → 4 |
| C | 1,00 | −96,0 / 94,5 | khủng hoảng Năm 2: 5 → 0; đáy nước/lương/công cụ Năm 2: 9/0/66 → 40/39/43 |

`allValid: true`, 3 mâu thuẫn, các KU cho #81 là KU-01, KU-02, KU-15. Bộ test 11 ca tôi **không** chạy được (thiếu `linkedom`), nên con số "11/11 PASS" là tài liệu tự nói. Tôi chạy được 13/13 test của `lab/truyen-dao`.

### 7.6 Điểm mạnh
- Lược đồ buộc khai phản chứng, giới hạn, điều kiện áp dụng đọc được bằng máy và hai dòng chuyển hóa.
- Mâu thuẫn là thực thể có luật phân xử.
- Bốn nhãn độ sâu đọc trung thực: tự hạ KU-01 xuống Cấp 2, gắn nhãn văn hóa cho KU-15/16.
- Đường đỏ được mã hóa và test: không sửa Thiên Đạo, không đọc nhật ký, không tự thăng cấp.
- Chạy hoàn toàn ngoại tuyến.
- Tự nhận đúng hai rủi ro hệ thống (HD-K-07).

### 7.7 Lỗ hổng Thiên Tàng phải vá khi kế thừa
1. Nguồn gốc mỏng: 14/16 trích thứ cấp, không có DOI/URL. Có lỗi PMC và lỗi đổi can thiệp (Wang 2021). Có lỗi mã chéo (E33 thay vì E21).
2. Không có lịch sử phiên bản, cũng không có `supersedes` hay `reviewed_at`.
3. `status` tự phong `sandbox_verified` cho cả KU văn hóa.
4. Trùng lặp với TD-12 mà không có ánh xạ ID.
5. Phép thử Câm vòng tròn: bộ chấm phải do bên khác viết trước.
6. "Phát hiện mâu thuẫn" chỉ là khai báo tay.
7. Quy mô: 16 KU cộng 18 nút, so với mục tiêu 80–150 nút; chưa có chuyên gia ngành nào duyệt.

**Kết luận kế thừa:** Thiên Tàng nên giữ nguyên các thành phần sau:
- khung 5 cấp và luật Cấp 5;
- lược đồ KU cộng thêm phần "dùng" của TD-12 (thang luyện, bài thử, dừng lỗ);
- `contradicts[]` cùng luật phân xử;
- 4 nhãn độ sâu đọc;
- đường đỏ;
- Phép thử Câm như tiêu chuẩn.

Thiên Tàng nên bổ sung: lịch sử phiên bản, DOI/URL, ánh xạ ID `KU-xx ↔ tkc.* ↔ E-xx/Exx/TDE-xx/HD-Exx`, và bộ chấm độc lập. Không nên làm lại 16 KU từ đầu. Nên rà nguồn từng KU, bắt đầu từ KU-01.

---
**Đã kiểm bằng web (WebSearch/WebFetch):** Wang, Wang & Gai 2021 (sai PMC, là MCII, không toàn RCT); PMC8671722 (bài khác); Budzyń 2025 (đúng số, đúng thiết kế quan sát; CI chưa kiểm); Bastani 2025 PNAS (có thật); Kestin 2025 Sci Rep (có thật, PMC12179260); corrigendum Macnamara 2018 (có thật, chưa kiểm số). Các trích dẫn khác: chưa kiểm.
