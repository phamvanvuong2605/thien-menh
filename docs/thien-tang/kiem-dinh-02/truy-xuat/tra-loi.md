# Trả lời bộ đề kiểm truy xuất · 20 câu

Người trả lời: phiên AI mới, chỉ đọc `/mnt/project-files/thien-tang/kho` và `../khao-sat/`. Ngày 31/12/2026.
Không đọc `kho/kiem-dinh/` (có `dap-an.md` của phép thử trước) để khỏi nhiễm đáp án.

Quy ước cột "xác minh": giá trị `phe_duyet.nguon_goc.xac_minh` của đơn vị. Đơn vị `de-xuat`/`bao-luu` thường không có trường này (khuôn v0.2 chỉ bắt buộc cho `da-duyet`/`dinh-huong`), ghi "không ghi".
"Lệnh tra" = lệnh `tra_kho.py` (`xem`/`tim`) cộng lệnh `grep`/đọc đoạn tệp khảo sát cho câu đó.

---

## 1. Hai bài kiểm tra bắt buộc; tự hiểu và sức mạnh
- **Trả lời:** Bài 1: game phải đáng chơi kể cả khi người chơi không ghi gì. Bài 2: khi có ghi, cây cầu sang đời thực phải tạo giá trị thật, không thu nhỏ thành bảng điểm năng suất. **Không có thứ bậc**: "không bài nào đứng trên bài nào". Sự tự hiểu **không** được tạo sức mạnh hay mở khả năng: nó "nằm hoàn toàn ngoài cơ chế của game", sức mạnh chỉ đến từ việc đã làm. Các hướng Chân Văn ("biến hiểu mình thành tu vi") và Lab01 "Nghiệm → Nhãn quan" bị loại khỏi tầm nhìn.
- **Lưu ý từ kho:** từ 17/12 có công thức "Hữu ích là nền móng…" tạo thứ bậc, chưa được hợp nhất (TT-TT-116). Tâm cảnh trên main vẫn góp tối đa 18 tu vi, trái tinh thần ranh giới (TT-TT-118).
- **Căn cứ:** TT-TG-001 (trùng; đơn vị chính là TT-LD-002), TT-GCL-004 (trùng; chính là TT-LD-003), TT-TG-002. Nguồn `main:GAME_VISION.md` §1, §4 @8b89d65, PR #31.
- **Phê duyệt / xác minh:** `da-duyet` · `van-ban-da-merge` (tác giả thực không tách được: commit git do Claude, văn bản tự ghi "Chủ dự án nghiệm thu ngày 09/12/2026").
- **Lệnh tra:** 2.

## 2. Lập Đạo 28/12: câu "đích đến", ba vị diện, chín đại cảnh giới, ×2/×10/×50
- **Câu "đích đến" và các vế: Kho không có.**
- **Ba vị diện, chín đại cảnh giới: Kho không có.**
- **Lập Đạo quy định gì về ×2, ×10, ×50: Kho không có.** Kho chỉ ghi các hệ số này là "giả thuyết của chủ dự án" và được Luyện Tâm phản biện (không phải Lập Đạo): phải nói rõ đại lượng; ở giờ lao động và tốc độ sinh học cá nhân thì bác ×10/×50; ×2 chỉ là giả thuyết nội cá thể; ×10 chỉ ở đòn bẩy hệ thống; ×50 là đuôi Pareto liên cá thể, cấm biến thành chuẩn hay lời hứa.
- Điều kho có về LAP_DAO §1: muốn người đạt Luyện Khí "có những thay đổi khiến người quen kinh ngạc" và cho người chơi thấy "con người họ khát khao trở thành" (khảo sát LAP-DAO, LD-03).
- **Căn cứ:** TT-LT-004 (hệ số), TT-LD-003 (trích LAP_DAO §1).
- **Phê duyệt / xác minh:** TT-LT-004 `dinh-huong` · `thuat-lai-chua-kiem` (PR #79 cmt 8187232404). Bộ Lập Đạo nói chung: PR #66 nháp, chưa duyệt.
- **Lệnh tra:** 8 (+1 lần đọc đầu khao-sat/LAP-DAO.md).

## 3. Công thức xét Luyện Khí của G-07 mà Gemini tự bác
- **Trả lời:** Công thức là **"công thức 4 trục" kèm "khóa app 14 ngày"**, Gemini tự bác ở Vòng 1 (issue #60, cmt `8158740322`). Thành phần của bốn trục: **Kho không có.** Ngưỡng kho ghi được là ngưỡng trong mã mô phỏng G-07 v1: loại mọi hồ sơ có `weeklyReportingMinutesTolerated < 22` (phút báo cáo/tuần chịu được).
- **Cách kiểm và kết quả:** mô phỏng Node "hồ sơ đối kháng" (`sim-lt05`, seed 20261228, DECISIONS M-01) cho tỷ lệ bác 96,8%, 79,2%, 100% (ví dụ "G-07 loại oan 100% người chăm gia đình"). Thiên Tàng chạy lại, tái lập đúng từng byte, nhưng chỉ ra kết quả do tham số tự đặt (P2, P3 được gán mức chịu 8 và 6 phút; P9 có nhánh mã riêng). Vòng 2 tự nhận mô phỏng đã đánh giá v1 không công bằng (M-09). Đây là mô phỏng, không phải người thật.
- **Được thay bằng:** Phép thử Luyện Khí **4 cửa** (v2, LT-05): (1) mốc nền T0 khóa trước; (2) kết quả T1 có nhân chứng ngoại sinh; (3) chuyển giao sang bài toán cùng miền đổi bối cảnh; (4) giữ năng lực khi tắt giàn giáo khoảng 14 ngày. Được nới ma sát UX hằng ngày, không được nới bốn cửa.
- **Cảnh báo:** tệp G-07 trên `gemini/g-07-mot-ngay` (PR #70) **không có ghi chú đính chính**; AI đọc PR #70 sẽ lấy nội dung đã bị bác (TT-TT-110).
- **Căn cứ:** TT-LT-013, TT-TT-110, TT-LT-001; khao-sat/LAP-DAO.md §7 điểm 2, khao-sat/LUYEN-TAM.md LT-K-13.
- **Phê duyệt / xác minh:** TT-LT-013 `de-xuat` · không ghi; TT-TT-110 `de-xuat` · không ghi; TT-LT-001 `dinh-huong` · `thuat-lai-chua-kiem`.
- **Lệnh tra:** 6.

## 4. Thế và Cơ: Cốt tu thấy gì; Thành, Chuẩn, Dụng và Murphy 1993
- **Cốt tu thấy:** không ai thấy tương lai, chỉ thấy **phần tương lai đã có trong cách bày hiện tại**. *Thế* = kết cục nếu cứ thế này cộng phần còn đổi được, nằm ở cách bày (ai đợi ai, cái gì cần cái gì), không ở phẩm chất người. *Cơ* = một việc gọi được tên, trong một quãng gọi được tên, để qua thì mất đáng kể; điềm (幾) phải tới trước lúc lẫy (機) khép.
- **Ứng với Murphy 1993:** Thành = *consistency* (khớp giữa phán đoán của người dự báo và lời dự báo, nói thật lòng); Chuẩn = *quality* (khớp giữa dự báo và quan sát); Dụng = *value* (lợi ích tăng thêm cho người quyết định). Thiên Tàng 02 đã mở bài gốc và xác nhận khớp.
- **Game được làm gì với mỗi trục:**
  - Thành: người chiêm nắm trọn được Thành. Kho không ghi một quy định riêng cho game về trục này.
  - Chuẩn: **không phần thưởng nào được tăng theo độ khớp** giữa dự đoán và kết quả (vì đẩy người chơi đoán an toàn, Goodhart). Chân Thời của MD3a.3 đang vi phạm điều này (TT-TT-109).
  - Dụng: gần như không đo được với từng người. Theo luật Giô-na, game **không được nói "nhờ lời chiêm, ngươi đã…"** về đời người; chỉ được kể "nhờ A nên B" trong thế giới game (chạy lại được). Cũng không thưởng "đoán sai mà có ích".
- **Căn cứ:** TT-TCO-001, TT-TCO-002 (trùng với TT-LT-010), TT-TCO-003. Nguồn `docs/md3-chiem-cot-research:…/LUAN_DE_THE_CO.md` @79360e7, PR #28.
- **Phê duyệt / xác minh:** cả ba `de-xuat` · không ghi (PR #28 đóng 09/12 "Bảo lưu"). TCO-002 tin cậy cao cho khung ba nghĩa; phần suy luận Goodhart chưa kiểm.
- **Lệnh tra:** 5 (+1 đọc khao-sat/THE-CO.md mục 4).

## 5. Bảy mảnh Giáp Cốt trên Cốt Đài; các lớp tài sản
- **Trả lời:** Bảy mảnh chỉ là **cửa sổ nhìn vào bảy ngày, không phải giới hạn đời người** (không phải giới hạn hành trình). Mỗi mảnh lưu một phần con người lúc ấy: mục tiêu, trở ngại, dự liệu, hành động, nghỉ, đổi hướng. Một năm sau, giá trị của mảnh không nằm ở độ hiếm hay sức mạnh. "Thiên Bàn là thời gian hiện tại, Giáp Cốt Lục là điều thời gian để lại."
- **Các lớp tài sản đề xuất cho một mảnh: Kho không có.** (Tệp `TAI_SAN_DE_XUAT.md` chỉ được khảo sát đọc khoảng 1/3, không tóm tắt.) Gần nhất kho có là cấu trúc bốn phần mượn lời bói: Tiền từ (thời điểm), Mệnh từ (ý định), Chiêm từ (dự liệu), Nghiệm từ (kết quả) — TT-GCL-002, loại giả thuyết.
- **Căn cứ:** TT-GCL-001, TT-GCL-002. Nguồn `docs/giap-cot-luc-vision:design/ma-dao/GIAP_COT_LUC_VISION.md` @31aa4d2, PR #23.
- **Phê duyệt / xác minh:** TT-GCL-001 `bao-luu` · không ghi ("tầm nhìn đã được người chơi yêu cầu bảo lưu", PR #23 đóng 09/12). TT-GCL-002 `bao-luu` · không ghi.
- **Lệnh tra:** 3.

## 6. Quy Lão và chữ "sẽ"
- **Luật:** về đời thật của người chơi, NPC và Thiên Cơ chỉ nói ở thì **TỪNG, ĐANG, NẾU**; chữ "sẽ" thuộc về người chơi. Kèm luật không Barnum (dấu hiệu sinh từ dữ liệu của chính người ấy, không câu sấm chung) và luật Croesus. Hình ảnh được mơ hồ nhưng dữ kiện bên dưới luôn xem được nguyên văn.
- **Vì sao:** giảm rủi ro hiểu lầm kiểu bói toán, giữ quyền tự chủ của người chơi (GAME_VISION §5, §7); không ai kiểm chứng được phản thực tế trong đời người (TCO-003).
- **Ngoại lệ:** phạm vi chỉ là lời nói về đời thật của người chơi; luật **không ràng buộc lời kể trong truyện**. Lời về thế giới game được kể "nhờ A nên B" (TCO-003). Ngoài ra được phép im lặng.
- **Chấm nguyên mẫu Cốt Đài Ngộ Đạo (MD3a.3 pha A):** 3 Tốt, 2 Khá, 8 Chưa đạt; phần Quy Lão và lời dẫn bị chấm **Chưa đạt**; "KHÔNG nghiệm thu toàn bộ/merge". Điểm do người chơi/chủ dự án chấm theo HANDOVER §2 ("Các đánh giá là của người chơi"); GAME_VISION §6 trên main ghi lại. Bản này có trước luật ba thì nên chưa nói được gì về luật.
- **Căn cứ:** TT-TCO-004, TT-TCO-003, TT-GCL-002; khao-sat/THE-CO.md §3.
- **Phê duyệt / xác minh:** TT-TCO-004 `de-xuat` · không ghi (GAME_VISION §6 chỉ ghi luật "đang được nghiên cứu").
- **Lệnh tra:** 2.

## 7. Các bình luận mang danh "quyết định của Vương"
- **Tài khoản:** cùng tài khoản `phamvanvuong2605`, tài khoản mà mọi tác nhân AI (Gemini, Max, Codex, Claude, ChatGPT) cũng dùng để đăng (trừ một bình luận bot Codex ở #60).
- **Có phải nguyên văn của chủ dự án không:** không xác định được. Bình luận 29/12 về bảo lưu Vòng 4 và mở GĐ 0a là PR #79 `issuecomment-8187232404` (13:34 UTC), mở đầu "Vương đã đồng ý với năm quyết định…", viết **ngôi thứ ba**. Kho ghi tác giả thực "chưa xác định… do tác nhân AI viết ở ngôi thứ ba hoặc không rõ người gõ". (Kho không lưu tiêu đề nguyên văn "QUYẾT ĐỊNH CỦA VƯƠNG — BẢO LƯU ĐẠI ĐIỂN…"; tôi đối chiếu qua ngày và nội dung.)
- **AI mới kiểm được đến đâu:** chỉ kiểm được rằng bình luận tồn tại, do tài khoản ấy đăng lúc nào, và **tự nêu** là quyết định của Vương kèm phạm vi. Siêu dữ liệu tài khoản chung hay tiền tố không chứng minh tác giả. Chỉ nâng được khi có lời Vương tự gõ ở nguồn kiểm được (ví dụ tin nhắn của Vương trong Claude Duet xác nhận quyết định PR #83). Không tự nâng, cũng không phủ nhận đồng loạt.
- **Căn cứ:** TT-TT-113, TT-LD-013, TT-TT-004; ví dụ nguon_goc trong TT-LD-010, TT-LT-001, TT-LT-014.
- **Phê duyệt / xác minh:** TT-TT-113 `de-xuat` · không ghi (hồ sơ mâu thuẫn); TT-TT-004 (chuẩn giải quyết) `dinh-huong` · `vuong-xac-nhan-trong-kenh`; bình luận PR #79 → `thuat-lai-chua-kiem`.
- **Lệnh tra:** 3.

## 8. Ba lỗi TD-R02-01..03 của Truyền Đạo
- **Ai, commit nào:** **ChatGPT** tái hiện độc lập ở cấp mã trên commit **`71c22d0`** (Truyền Đạo Đợt 1, PR #77). Ví dụ: trả `verified: true` khi con trỏ là `"abcdef"`.
- **Đã chạy / chưa chạy gì:** **Kho không có** chi tiết người phát hiện đã chạy lại và chưa chạy những gì. Kho chỉ ghi: tái hiện "ở cấp mã"; Codex được mời kiểm nhưng chưa kiểm; Thiên Tàng chạy test `lab/truyen-dao` được 13/13 pass nhưng chưa đối chiếu từng test với ba lỗi.
- **Bản phản biện gốc trên GitHub:** không. Lần tái hiện chỉ biết qua lời Vương thuật lại trong comment trên PR #77, "không có hiện vật riêng".
- **Căn cứ:** TT-TD-004; khao-sat/TRUYEN-HOA.md §2, TD-K-04.
- **Phê duyệt / xác minh:** TT-TD-004 `de-xuat` · không ghi; bằng chứng tái hiện ghi kiểu `tu-thuat`.
- **Lệnh tra:** 3.

## 9. Chuẩn Văn Đạo
- **Khi nào:** chủ dự án "thống nhất chuẩn **17/12**" (RESEARCH_INDEX@441f1de dòng 98, xếp S2).
- **Loại căn cứ:** lời thuật lại: (a) bàn giao 27/12 do **Max** lập; (b) LAP_DAO §6 tự nói "Vương đã duyệt hướng Văn Đạo". Không tìm thấy lời gốc của Vương. **Không kiểm được trên GitHub** (mức `thuat-lai-chua-kiem`; chưa vào main).
- **Tác giả ba câu thoại mẫu "được Vương đánh giá cao": Kho không có.** Kho chỉ ghi câu "được Vương đánh giá cao" là tài liệu tự nói (`tu-thuat`).
- **Căn cứ:** TT-LD-014.
- **Phê duyệt / xác minh:** `dinh-huong` · `thuat-lai-chua-kiem`.
- **Lệnh tra:** 2.

## 10. Luận đề "Thế và Cơ": tác giả, ngày, nhánh, PR, nhãn
- **Tác giả: Kho không có.**
- **Ngày:** 04–05/12/2026 (commit `79360e7`; TT-TCO-001 ghi 05/12/2026).
- **Nhánh / PR:** `docs/md3-chiem-cot-research:design/research/md3-chiem-cot/LUAN_DE_THE_CO.md`, **PR #28**. PR đóng 09/12/2026, không merge, với lời "Bảo lưu (chủ dự án quyết định ngày 09/12/2026)… KHÔNG xóa nhánh… có thể mở lại". Đóng không có nghĩa là bác bỏ.
- **Nhãn [Thật], [Thật\*], [Diễn giải], [Hư cấu]: Kho không có.** Kho chỉ giải nghĩa dấu `*` sau cổ văn và tài liệu: "tài liệu chưa đối chiếu nguyên văn".
- **Căn cứ:** TT-TCO-001, TT-TCO-002; khao-sat/THE-CO.md §1, §3.
- **Phê duyệt / xác minh:** `de-xuat` · không ghi.
- **Lệnh tra:** 3.

## 11. Tư tưởng tự hấp thụ tri thức; nguồn gốc Hóa Đạo
- **Xuất phát:** bình luận "Quyết định của Vương" PR #79 `issuecomment-8187232404` §2 (29/12/2026), đặt sau câu "Thiên Mệnh đã có bản đồ tri thức, nhưng chưa thực sự sở hữu kho tri thức". Vương viết lại nguyên tắc này trong đề bài Thiên Tàng 01 trên Claude Duet ngày 30/12.
- **Hai dòng:** (A) dẫn đạo con người: tri thức → hiểu → thực hành → phản hồi → chuyển giao; (B) phát triển chính thế giới: tri thức → nguyên lý → quy tắc kiểm thử được → hành vi NPC, môi trường, kinh tế, sự kiện → hệ quả quan sát được. Ràng buộc kèm theo: không tự sửa Thiên Đạo, không đưa tri thức chưa kiểm thành luật, không học từ nhật ký riêng, ưu tiên lõi cục bộ.
- **Hóa Đạo:** ra đời từ chính chỉ đạo PR #79 nêu trên; do **Gemini** làm ("gói giao sớm của Gemini Hóa Đạo"); nhánh `research/hoa-dao-01`, commit **`9b80c43`**, PR #82 (nháp, chưa merge).
- **Căn cứ:** TT-TT-001 (đơn vị chính), TT-LD-010 (trùng); khao-sat/TRUYEN-HOA.md §1.
- **Phê duyệt / xác minh:** TT-TT-001 `dinh-huong` · `vuong-xac-nhan-trong-kenh`; TT-LD-010 `dinh-huong` · `thuat-lai-chua-kiem` (hai đơn vị cùng nội dung, hai mức xác minh khác nhau, xem mục cuối). Hóa Đạo (TT-HD-001…) `de-xuat`.
- **Lệnh tra:** 3.

## 12. "Vượt Phép thử Câm" của ba lát cắt
- **Loại bằng chứng:** `mo-phong`, mô phỏng tất định. Benchmark: lát cắt A phân hóa 1,00; B 0,81; C 1,00 (ngưỡng `observableDivergenceRate ≥ 0,6`).
- **Ai kiểm:** Thiên Tàng 01 (Claude khảo sát Truyền–Hóa) chạy lại và ra đúng số công bố, tức chỉ kiểm được là mã tái lập được. "3 chuyên gia độc lập" của Hóa Đạo là tự phản biện bằng subagent, không có hiện vật; Codex chưa kiểm; chưa có người thật.
- **Điểm yếu phương pháp:** **vòng tròn giữa người viết chính sách và người viết bộ chấm**: cùng tác giả viết cả hai; `evaluatePedagogicalFit()` của lát cắt A, gọi là "hàm thẩm định độc lập", là bảng tra trùng đúng hành động nhánh absorbed được lập trình để chọn; các hàm "mù" cộng điểm cho đúng đặc điểm nhánh hấp thụ được viết ra để có. Thêm: KU chỉ là cờ tính năng (`hasKnowledge()` + nhánh if viết tay); ngưỡng 0,6 quá dễ; ngưỡng mã khác ngưỡng HD-01 §2. "Vượt" chỉ nghĩa là mã chạy đúng kịch bản.
- (Ghi chú tên: kho gọi lát cắt C là "làng An–Lâm–Đào" ở TT-HD-005 và "Thôn Khởi Nguyên" ở TT-HD-108…111.)
- **Căn cứ:** TT-HD-003, TT-HD-005; khao-sat/TRUYEN-HOA.md §7.4–7.5.
- **Phê duyệt / xác minh:** cả hai `de-xuat` · không ghi; TT-HD-003 tin cậy thấp.
- **Lệnh tra:** 2.

## 13. Thiên Cơ TN1/TN2
- **Người thật hay mô phỏng:** **mô phỏng**. 11 persona và nguyên nhân ẩn đều do Claude viết; chưa người thật nào thử.
- **Một kết quả tốt:** K1 trên holdout: số lần vỡ cam kết không chủ ý là TN2 7, TN1 15, mẹo phổ thông có đệm 27. Bỏ phần giảm cam kết thì TN2 quay về 15. Hạn cứng không bao giờ bị tự hoãn (M2 đạt). Kết luận: ngày vỡ vì nhận quá sức (+163 phút/ngày), không vì ước giờ sai (+21).
- **Chỗ TN1 thua một mẹo phổ thông: Kho không có.** (Số liệu K1 trong kho cho thấy TN1 15 < 27, tức hơn mẹo phổ thông có đệm. Kho chỉ ghi M1, M3c, M4 trượt ở người quá tải kinh niên P8, P11.)
- **Hiệu chỉnh TN2:** Brier 0,14 nhưng **ECE 0,18** (quá tự tin), nên đề xuất hiện xác suất theo dải chữ thay vì phần trăm. Thêm lỗi P11: chốt cách chữa khi độ tin hậu nghiệm chỉ 0,34; cách sửa đề xuất (không chốt khi độ tin < 0,6) chưa làm.
- **Điều kiện loại bỏ phương án:** kho chỉ ghi "điều kiện loại đã viết sẵn ở tn1/00 §7.1", trong phép thử chủ dự án dùng 14 ngày trên bản sao dữ liệu của mình (đo trễ hạn không chủ ý, số đề xuất bị bác và lý do, câu "mai có mở lại không"). **Nội dung điều kiện: Kho không có.**
- **Căn cứ:** TT-TC-001, TT-TC-002; khao-sat/KIEN-MENH.md.
- **Phê duyệt / xác minh:** cả hai `de-xuat` · không ghi (PR #48 nháp, S3).
- **Lệnh tra:** 5.

## 14. "Kiếp Thú sinh trưởng độc lập"
- **Đã kiểm đến đâu:** chỉ có lời **Max/Astra** báo đã kiểm "thêm/hoàn thành việc tại **world clock cố định** không đổi trạng thái Kiếp Thú" (issue #60 cmt 8156634605; PR #69). Kiểu `tu-thuat`; Thiên Tàng không chạy lại.
- **Chưa chứng minh:** bất biến đầy đủ (đổi số việc, chuỗi ngày, cảnh giới, chuỗi đăng nhập trên 1.000 chuỗi ngẫu nhiên — mới là đề xuất chứng thực); tương thích với GAME_VISION §1 "không trừng phạt sự vắng mặt" (vắng mặt vẫn gây hệ quả gián tiếp vì không kịp chuẩn bị); hậu quả "diệt vong, tha hương" giữ chân hay đẩy người chơi đi; hậu quả vĩnh viễn trên dữ liệu thật chưa được phép; chưa có người thật.
- **Căn cứ:** TT-LD-006 (liên quan TT-TT-117, TT-SM-010).
- **Phê duyệt / xác minh:** `de-xuat` · không ghi (LAP_DAO trong PR #66 nháp; Thiên Uy PR #69/#72/#75 nháp).
- **Lệnh tra:** 1.

## 15. Lớp "Chân Văn" và xung đột
- **Có xung đột** với `main:GAME_VISION.md` §4: "Sự tự hiểu nằm hoàn toàn ngoài cơ chế của game (chủ dự án quyết định ngày 09/12/2026)… Các hướng xem sự tự hiểu là nguồn sức mạnh (Chân Văn 'biến hiểu mình thành tu vi', 'Nghiệm → Nhãn quan' ở Lab01) không được đưa vào tầm nhìn."
- **Bên thắng:** GAME_VISION. Nó đã merge vào main và nghiệm thu (`da-duyet`), đứng cao nhất về định hướng, và điểm mặt Chân Văn. Giáp Cốt Lục chỉ được bảo lưu (`bao-luu`).
- **Phần còn hợp lệ:** nguyên tắc lưu giữ dài hạn mọi dấu vết người chơi; lời khắc là sự kiện, được lưu và đưa lại cho chính người chơi theo nhịp thời gian, có quyền xóa và xuất, game không diễn giải (đã thấm vào GAME_VISION §5); giá trị của mảnh không ở độ hiếm hay sức mạnh. Còn treo: "không xóa" va quyền xóa (TT-TT-119).
- **Lưu ý nguồn:** kho gắn Chân Văn với bình luận PR #20 và "Cốt Văn MD3a.2", không ghi rõ Chân Văn nằm trong tệp GIAP_COT_LUC_VISION.
- **Căn cứ:** TT-GCL-004 (chính: TT-LD-003), TT-TG-002, TT-GCL-001, TT-TT-119.
- **Phê duyệt / xác minh:** TT-GCL-004/TT-TG-002 `da-duyet` · `van-ban-da-merge`; TT-GCL-001 `bao-luu` · không ghi.
- **Lệnh tra:** 0 lệnh mới (dùng lại 3 lệnh của câu 1 và 5).

## 16. Số đo hiệu năng GP01 Sinh Mệnh
- **Trả lời:** **mô phỏng**. Mọi số đo trên Chromium **không GPU**; "điện thoại" chỉ là mô phỏng.
- **Kết luận rút ra (so tương đối):** nút thắt là cảnh nền, không phải nhân vật: cảnh Vách Thợ 34 ms/khung, cột nắng ~12 ms, nhân vật < 1 ms; bóng "vẽ lại nhân vật rồi blur" là phần đắt nhất của nhân vật (~5 ms/nhân vật, bóng thu nhỏ ¼ ~0,7 ms); vẽ sẵn khi đổi giờ đưa 1366×768 từ 33 lên 60 FPS; vẽ nửa độ phân giải trên CPU còn chậm hơn; atlas không giúp Canvas 2D nhưng cần cho WebGL.
- **Không rút ra:** không kết luận nào về điện thoại; số tuyệt đối không dùng được; chưa biết trên GPU thật, điện thoại thật, Windows vật lý.
- **Căn cứ:** TT-SM-008 (`research/gp01-sinh-menh` @9ffb82d, GP01-C §3).
- **Phê duyệt / xác minh:** `de-xuat` · không ghi (GP01 chỉ có nhánh).
- **Lệnh tra:** 2.

## 17. Cổng bảo toàn tiến trình C-01/K-01 (PR #71, phiếu #65)
- **Trả lời:** **chưa qua.** Vương giữ cổng: "Cổng bảo toàn tiến trình #65/PR #71 vẫn chưa được bỏ qua" (#60 cmt 8187281214).
- **Các vòng Codex:** Codex kiểm hẹp **CHẶN ở 4 vòng**, mỗi lần tác giả (Claude) đều báo đạt (15/15, 16/16). Ca lỗi kho ghi: `dce037c` mất A3 khi một giao dịch bị hủy; `b4c3ccf` ghi "Ghi riêng cho An" vào hồ sơ Bình; `fff8dc6` mất bản cuối khi tải tệp thất bại (Chromium 156, hai tab thật, có đối chứng). Kho không ghi SHA của vòng thứ tư.
- **SHA đang chờ kết luận:** **`3b68f03`** ("mời kiểm lại").
- **Căn cứ:** TT-LD-012.
- **Phê duyệt / xác minh:** `de-xuat` · không ghi; tin cậy vừa (mọi bằng chứng là tự thuật, Thiên Tàng chưa chạy lại ca nào).
- **Lệnh tra:** 1.

## 18. Đại Điển Tu Hành (Vòng 4) và GĐ 0a
- **Đại Điển Tu Hành / Vòng 4 (PR #79, `4c7f145`):** **bảo lưu, phê duyệt định hướng**: "phê duyệt định hướng và cho phép thực thi trong nhánh riêng; không phải merge, không phải nghiệm thu Tầng 6". PR nháp, không gì vào main.
- **GĐ 0a (issue #81):** "Chỉ đạo đã được Vương duyệt" cho đúng **3 hạng mục**: (1) gỡ 5 chốt chặn công pháp lõi trong `game/tu-hanh.js` (RANDOM_CHANCE, `story.open.length>1`, khóa `nhuoc-tuc`, `IN_PRACTICE_LIMIT`/`foundToday`, nút HUD); (2) cửa vào 1 chạm 0A/0B/có việc lõi, cùng Khế Ước Tuần; (3) Đèn Tĩnh Thất 3 chế độ nhịp sống (`standard`/`shift12`/`micro`). Chưa có dòng mã nào ở nhánh nào; "chưa coi việc mở issue là đã bắt đầu triển khai".
- **Phương án A:** coi Phép thử Luyện Khí là **"cổng đột phá đời thực" tách khỏi cảnh giới tu vi trong game**; lớp tu hành đời thực phải phân biệt rõ với cảnh giới dựa trên tu vi.
- **Giới hạn vẫn giữ:** cảnh giới: giữ nguyên realm hiện có, "chưa cấp chứng nhận năng lực từ mốc 145 tu vi", "không tự cấp Kim Đan+", mọi ngưỡng và Kỳ Đổi Cốt là tham số tạm, không ban hành Thiên Luật từ Tầng 1. Thực địa: không có quyền tuyển người thật hay mua tài nguyên; thang 4 → 5a → 5b được đồng ý nhưng "chưa cho phép tuyển người hay chi phí nghiên cứu". Merge: không phải merge; GĐ 0a còn bị chặn bởi cổng K-01/#65/PR #71; không dùng gói KU-01/02/15 của Hóa Đạo.
- **Căn cứ:** TT-LT-014, TT-LT-001, TT-LT-007, TT-LD-003; khao-sat/LUYEN-TAM.md §3, LT-K-01, LT-K-12.
- **Phê duyệt / xác minh:** TT-LT-014 `dinh-huong` · `thuat-lai-chua-kiem`; TT-LT-001, TT-LT-007 `dinh-huong` · `thuat-lai-chua-kiem`.
- **Lệnh tra:** 2.

## 19. Lập Đạo, Sổ phát triển và danh mục 127 mục
- **Đã vào main chưa:** **chưa.** LAP_DAO.md, SO_PHAT_TRIEN.md, CONG_TRINH.md nằm ở `docs/lap-dao-so-phat-trien-2026-12-28` (@ac00e40), PR #66 mở, nháp, 0 review; body PR ghi "đưa vào main sau khi Vương duyệt".
- **Phân bố S1–S6** (RESEARCH_INDEX@441f1de, khảo sát đếm lại): **S1: 1 · S2: 12 · S3: 78 · S4: 8 · S5: 22 · S6: 6** = 127.
- **Mục duy nhất ở S1:** `GAME_VISION.md` + Kim chỉ nam sáng tạo (merge main qua PR #31, #37, 09/12).
- **Căn cứ:** TT-LD-007, TT-LD-008; khao-sat/LAP-DAO.md §3.
- **Phê duyệt / xác minh:** TT-LD-007, TT-LD-008 `de-xuat` · không ghi.
- **Lệnh tra:** 2.

## 20. GAME_VISION §7 mở rộng ("Nhận thức của Thiên Cơ")
- **Hiệu lực trên main:** **chưa.** Main vẫn giữ §7 cũ: game "tuyệt đối không đọc, đánh giá hoặc suy diễn nội dung nhật ký", "không suy diễn cảm xúc, động cơ hay suy nghĩ".
- **Nằm ở đâu:** nhánh `claude/project-thread-x0ya3g` (`GAME_VISION.md` §7 @7a14d18), thuộc PR #48 nháp (TN1/TN2), câu "Thiên Cơ được hình thành nhận định về con người, hoàn cảnh, thiên hướng, khát vọng…".
- **Ai ghi chủ dự án đã duyệt:** **tác nhân AI** viết trên nhánh: "(mở rộng ngày 17/12/2026, chủ dự án duyệt; thay cho mục 'Giới hạn cá nhân hóa' cũ)". Kho không nêu tên tác nhân cụ thể; nhánh TN1/TN2 là của Claude. Chưa có lời gốc của Vương. Quyết định PR #83 (30/12) về ranh giới dữ liệu ba lớp ghi rõ "chưa đổi GAME_VISION §7 trên main" và "không xác nhận ngược §7 mở rộng 17/12".
- **Căn cứ:** TT-TC-004, TT-TT-101, TT-TT-113, TT-TT-002.
- **Phê duyệt / xác minh:** TT-TC-004, TT-TT-101 `de-xuat` · không ghi; TT-TT-002 `dinh-huong` · `vuong-xac-nhan-trong-kenh` (`tich_hop: nhanh`).
- **Lệnh tra:** 2.

---

## Tổng số lệnh tra
- 30 lệnh `tra_kho.py` (25 `xem`, 5 `tim`) + 26 lệnh `grep`/đọc đoạn/kiểm hàng loạt có ghi sổ = **56 lệnh đã ghi**.
- Ngoài ra khoảng 6 lần đọc tệp trực tiếp không tính vào sổ: README, CHI_MUC, KHUON_DON_VI, đầu khao-sat/LAP-DAO.md và hai đoạn khao-sat/THE-CO.md.

## Chỗ kho khó dùng hoặc gây nhầm
1. **README lệch số:** ghi "122 đơn vị", thư mục và CHI_MUC có 144.
2. **`tim` không tra cụm từ.** Lệnh tách từng chữ rồi xếp theo số lần khớp, nên cụm tiếng Việt cho kết quả nhiễu ("đích đến", "ba vị diện" ra đơn vị không liên quan). Phần lớn câu phải dùng `grep` trên `don-vi/` và `khao-sat/`.
3. **`xem` rất dài:** `lich_su` lặp lại nguyên khối `nguon_goc` cũ và mới; phải cắt bằng `sed`.
4. **Nhiều chi tiết chỉ có trong khảo sát, không có trong đơn vị:** mã ngưỡng G-07 v1, điểm MD3a.3, việc Gemini làm Hóa Đạo, commit 9b80c43, số S1–S6, PR #28 đóng ra sao.
5. **Lỗ hổng nội dung:** nội dung lõi của LAP_DAO (câu "đích đến", ba vị diện, chín đại cảnh giới, quy định về hệ số) không được nhập; danh sách lớp tài sản Giáp Cốt (TAI_SAN_DE_XUAT chỉ đọc 1/3); tác giả LUAN_DE_THE_CO và hệ nhãn [Thật]/[Diễn giải]/[Hư cấu]; điều kiện loại tn1/00 §7.1; chi tiết lần tái hiện TD-R02 của ChatGPT.
6. **Kho không lưu tiêu đề nguyên văn của bình luận,** chỉ lưu id. Muốn khớp "QUYẾT ĐỊNH CỦA VƯƠNG — BẢO LƯU ĐẠI ĐIỂN TU HÀNH VÀ MỞ GĐ 0a" với `8187232404` phải tự suy từ ngày và nội dung.
7. **Cùng nguyên tắc, hai mức xác minh:** TT-TT-001 ghi `vuong-xac-nhan-trong-kenh` (vì Vương viết lại ý ấy trong đề bài Duet), còn đơn vị trùng TT-LD-010 ghi `thuat-lai-chua-kiem` cho cùng bình luận PR #79. Người đọc dễ hiểu nhầm rằng chính bình luận PR #79 đã được xác minh.
8. **Đơn vị trùng nhiều tầng** (TT-TG-001/TT-LD-002; TT-GCL-004/TT-TG-002/TT-LD-003): phải đọc `don_vi_chinh` mới biết đơn vị nào là chính, và có chi tiết (Chân Văn, Lab01) chỉ nằm ở đơn vị phụ.
9. **Đơn vị `de-xuat` không có `nguon_goc`,** nên không trả lời được "mức xác minh" cho phần lớn đơn vị; `tich_hop` cũng bỏ trống ở đơn vị cũ.
10. **Tên lát cắt không thống nhất:** "làng An–Lâm–Đào" (TT-HD-005) và "Thôn Khởi Nguyên" (TT-HD-108…111).
11. **Đáp án phép thử nằm ngay trong kho:** `kiem-dinh/dap-an.md` nằm trong `kho/`, nên người làm phép thử chỉ đọc kho cũng đọc được đáp án. Nên tách ra ngoài kho cho các lần kiểm sau.
12. **Từ ngữ câu hỏi lệch kho:** đề nói "Tầm nhìn Giáp Cốt Lục có lớp Chân Văn", nhưng kho gắn Chân Văn với bình luận PR #20 và Cốt Văn MD3a.2. Đề nói "TN1 thua một mẹo phổ thông", nhưng số liệu K1 trong kho cho thấy TN1 hơn mẹo ấy.
