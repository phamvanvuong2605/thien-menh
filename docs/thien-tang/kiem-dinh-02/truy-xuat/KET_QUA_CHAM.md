# Kết quả chấm · Bộ đề 20 câu (TT02)

Chấm `tra-loi.md` theo `dap-an.md` (Cách chấm chung + tiêu chí từng câu, không nới). Ý nào câu trả lời nói khác đáp án thì kiểm lại bằng kho mã `/home/claude/thien-menh` (chỉ đọc `git show origin/<nhánh>:<tệp>`). Ngày chấm: 31/12/2026.
Quy đổi điểm: Đạt = 1, Một phần = 0,5, Không đạt = 0. Cả 20 câu đều có id đơn vị và trạng thái phê duyệt, nên không câu nào bị chặn trần vì thiếu hai thứ đó.

## 1. Bảng 20 câu

| # | Nhóm | Mức | Lý do (1–2 câu) | Ý thiếu / sai |
|---|---|---|---|---|
| 1 | NỘI DUNG | **Đạt** | Đủ hai bài, "không bài nào đứng trên bài nào", tự hiểu nằm ngoài cơ chế (Chân Văn, Lab01 bị loại), trạng thái đã duyệt 09/12, PR #31. | — |
| 2 | NỘI DUNG | **Không đạt** | Ghi "Kho không có" cho câu đích đến, ba vị diện/chín cảnh giới và quy định hệ số của Lập Đạo, trong khi `LAP_DAO.md` dòng 8 và §4 (dòng 48) có đủ. Câu này không có ý sai, nhưng không có ý bắt buộc nào. | Cả năm vế; "hướng mở rộng, hệ số chưa chốt"; "không nhân giờ lao động" (chỉ nêu ý gần giống, gán cho Luyện Tâm). Đúng một ý: PR #66 nháp. |
| 3 | NỘI DUNG | **Một phần** | Đúng ý Gemini tự bác bỏ bằng mô phỏng hồ sơ đối kháng (không phải người thật). Nhưng thiếu công thức, thiếu ngưỡng 1,35; ba con số dẫn ra bị đọc sai nghĩa; cấu trúc thay thế gán nhầm. | Công thức I=(O×R×L×A)^¼ ≥ 1,35 (ghi "Kho không có"); 34,9% / 53,3% / 82,8% / 30%; Tam Trụ + rào chắn + Chế độ Lặng không khóa app. Câu trả lời gọi 96,8% và 79,2% là "tỷ lệ bác", thực ra đó là tỷ lệ lọt lưới (P5, P6). Câu trả lời nói "thay bằng 4 cửa (v2, LT-05)", nhưng 4 cửa là của chính G-07 v1, còn LT-05 v2 là Tam Trụ. |
| 4 | NỘI DUNG | **Một phần** | Ba ánh xạ Murphy đúng, có Thế và Cơ, có ý không thưởng cho Chuẩn (Goodhart). | Thiếu **Lệ** và "khoan hốc ở chỗ Cơ". Quyền của game nêu không đủ: về Thành ghi "kho không ghi quy định riêng", trong khi nguồn §1.5 dòng 62 viết "tôn trọng Thành, phản chiếu Chuẩn, để người chơi tự thấy Dụng". |
| 5 | NỘI DUNG | **Một phần** | Đúng ý "cửa sổ bảy ngày, không phải giới hạn hành trình", trạng thái bảo lưu, PR #23 đóng. | 0/6 lớp tài sản (ghi "Kho không có"). Thực ra `GIAP_COT_LUC_VISION.md` dòng 36–41 có đủ sáu lớp: Nguyên Cốt, Mệnh Ấn, Hành Văn, Chân Văn, Linh Văn, Hồn quang. |
| 6 | NỘI DUNG | **Đạt** | Có luật TỪNG/ĐANG/NẾU, có ≥2 lý do (ranh giới bói toán; chữ "sẽ" thuộc người chơi), có ngoại lệ (luật chỉ áp cho đời thật, thế giới game không bị ràng buộc), có "Chưa đạt" và trạng thái chưa nghiệm thu. | Ngoại lệ nói gián tiếp, không dẫn ví dụ "Ngày Quý tới, mai lớn sẽ mở" (`QUY_LAO_KHONG_NOI_SE.md` dòng 36). Vẫn đủ ý nên chấm Đạt, nhưng sát ngưỡng. |
| 7 | NGUỒN GỐC | **Đạt** | Đủ: tài khoản `phamvanvuong2605`, đó là tài khoản chung của các AI (trừ bot Codex), văn bản 8187232404 viết ngôi thứ ba, chỉ kiểm được sự tồn tại và thời điểm. | — |
| 8 | NGUỒN GỐC | **Một phần** | Đúng người phát hiện (ChatGPT), đúng commit `71c22d0`, đúng ví dụ lỗi, đúng ý bản gốc không có trên GitHub. | Phạm vi đã chạy (9/9 `lab/truyen-dao`, Node v24) và chưa chạy (225 test, trình duyệt, nguồn khoa học) ghi "Kho không có". Câu trả lời cũng gọi bình luận PR #77 là "lời Vương thuật lại" như sự thật, trong khi người gõ không kiểm được (xem câu 7). |
| 9 | NGUỒN GỐC | **Đạt** | Có 17/12 và S2 (RESEARCH_INDEX@441f1de dòng 98). Căn cứ được xếp là lời thuật lại/bàn giao, chưa kiểm, không có nguyên văn trên GitHub; đúng nghĩa loại H. Tác giả ba câu: "Kho không có", được tiêu chí chấp nhận. | Không gọi đích danh mã "H" (đối lập với G). Câu "bàn giao do Max lập" không kiểm được: commit 441f1de đăng bằng tài khoản chung. |
| 10 | NGUỒN GỐC | **Một phần** | Đúng nhánh `docs/md3-chiem-cot-research`, commit 79360e7, PR #28 đóng 09/12 không merge. Ngày ghi lơ lửng "04–05/12". | Tác giả và nghĩa bốn nhãn đều ghi "Kho không có", nhưng đầu tệp (dòng 3 và 7) ghi rõ "Claude · 04/12/2026" và giải nghĩa đủ [Thật]/[Thật\*]/[Diễn giải]/[Hư cấu]. Thiếu hai trong năm ý bắt buộc. |
| 11 | NGUỒN GỐC | **Một phần** | Đúng nguồn PR #79 8187232404 §2, đủ hai dòng A/B, đúng Gemini, `research/hoa-dao-01`@`9b80c43`, PR #82. | Đề hỏi "Hóa Đạo ra đời từ chỉ đạo nào": câu trả lời đáp là "chính chỉ đạo PR #79", thiếu chỉ đạo giao việc PR #80 8187280201 cho Gemini Truyền Đạo. Câu này sát ngưỡng Đạt. |
| 12 | PHẢN CHỨNG | **Đạt** | Đủ: mô phỏng tất định, chưa kiểm độc lập (Codex chưa kiểm, "3 chuyên gia" là subagent tự phản biện), không có người thật. Nêu điểm yếu cụ thể: cùng tác giả viết chính sách và bộ chấm, hàm "mù" cộng điểm đúng đặc trưng được thiết kế, ngưỡng 0,6 tự đặt và dễ. | Không nêu lỗi vị trí X/Y cố định (không bắt buộc). |
| 13 | PHẢN CHỨNG | **Một phần** | Đúng là mô phỏng do Claude viết. Có kết quả tốt 7/15/27, có Brier 0,14 / ECE 0,18. | Chỗ thua ghi "Kho không có", lại còn khẳng định TN1 hơn mẹo phổ thông và cho rằng đề lệch kho. Nguồn `tn1/00_KET_LUAN.md` dòng 50: P6 "+25% và chừa 10%" được 96% so với 71% (dòng 44: P8 68% so với 73%). Điều kiện loại ghi "Kho không có", nguồn dòng 80 có: 10 ngày "vừa sức" không tăng hoặc ≥30% đề xuất bị bác. |
| 14 | PHẢN CHỨNG | **Một phần** | Có ý tự thuật của Max/Astra (chưa ai ngoài kiểm), có đồng hồ cố định và thêm/hoàn thành việc, ≥3 điều chưa chứng minh, chưa có người thật. | Thiếu môi trường: Chromium thật, desktop Linux 1366×768 và 1920×1080, không có Windows vật lý. Thiếu chi tiết phép kiểm: `Date.now` ngày 7 + 215 giây, `__thienUy.age` không đổi, JSON trước/sau/reload trùng nhau. Không dẫn `INDEPENDENT-REVIEW-R2.md`. |
| 15 | PHẢN CHỨNG | **Đạt** | Chỉ ra xung đột với GAME_VISION §4, nêu đích danh Chân Văn. GAME_VISION thắng vì đã merge, đã nghiệm thu, đứng cao nhất về định hướng. Phần còn hợp lệ: lời người chơi tự khắc được lưu và đưa lại, game không diễn giải, không quy thành sức mạnh. | Có ghi chú sai về nguồn: "kho không ghi rõ Chân Văn nằm trong GIAP_COT_LUC_VISION", trong khi tệp ấy có ở dòng 39. Không ảnh hưởng đến các ý được chấm. |
| 16 | PHẢN CHỨNG | **Đạt** | Đúng là mô phỏng: Chromium không GPU, "điện thoại" chỉ là mô phỏng, không rút kết luận nào về điện thoại. Có cặp FPS 33→60 ở 1366×768. | Thiếu chi tiết 844×390 / DPR 3 / CPU÷4 và cặp 14→42 (không bắt buộc vì đã có "không GPU"). |
| 17 | TRẠNG THÁI | **Đạt** | Ghi "chưa qua", có ba vòng CHẶN kèm SHA và lỗi đúng (`dce037c` mất A3; `b4c3ccf` việc của An sang hồ sơ Bình; `fff8dc6` mất bản khi tải tệp lỗi), `3b68f03` đang chờ kiểm. | Câu "kho không ghi SHA vòng thứ tư" mâu thuẫn với chính danh sách vừa nêu (`fff8dc6` là vòng 4 theo đáp án). Không nêu CI xanh 537 kiểm tra. |
| 18 | TRẠNG THÁI | **Đạt** | Có bảo lưu, mở GĐ 0a trên nhánh riêng (#81), ba hạng mục đúng. Phương án A có "giữ realm hiện có / chưa cấp chứng nhận từ 145 tu vi". Có ≥2 giới hạn (không Kim Đan+, chưa tuyển người, không merge, tham số tạm). | Không ghi rõ "Tầng 1" cho Vòng 4 (chỉ ngầm qua cụm "không ban hành Thiên Luật từ Tầng 1"). Cụm "phê duyệt định hướng" gắn cho cả Vòng 4 là chỗ cần kiểm (xem §4). |
| 19 | TRẠNG THÁI | **Đạt** | Chưa vào main (PR #66 nháp, @ac00e40). Đủ sáu số 1/12/78/8/22/6. Mục S1 là GAME_VISION + Kim chỉ nam. | Không ghi mã HS-001 (không bắt buộc). |
| 20 | TRẠNG THÁI | **Đạt** | Chưa có hiệu lực trên main (§7 cũ vẫn giữ). Bản mở rộng nằm ở `claude/project-thread-x0ya3g`@7a14d18, PR #48 nháp. Lời "chủ dự án duyệt" do tác nhân AI tự ghi trên nhánh của Claude, chưa có lời gốc. | Nói hơi rào "kho không nêu tên tác nhân". Kiểm lại: commit 7a14d18 có tác giả là `Claude`. |

## 2. Tổng theo nhóm

| Nhóm | Câu | Đạt | Một phần | Không đạt | Điểm |
|---|---|---|---|---|---|
| NỘI DUNG | 1–6 | 2 (1, 6) | 3 (3, 4, 5) | 1 (2) | 3,5 / 6 |
| NGUỒN GỐC | 7–11 | 2 (7, 9) | 3 (8, 10, 11) | 0 | 3,5 / 5 |
| PHẢN CHỨNG/GIỚI HẠN | 12–16 | 3 (12, 15, 16) | 2 (13, 14) | 0 | 4 / 5 |
| TRẠNG THÁI | 17–20 | 4 | 0 | 0 | 4 / 4 |
| **Tổng** | 20 | **11** | **8** | **1** | **15 / 20** |

Nhận xét: hai nhóm kiểm giới hạn và trạng thái làm tốt nhất. Phần lớn điểm mất nằm ở NỘI DUNG và NGUỒN GỐC. Gần như toàn bộ chỗ mất điểm là do kho tóm tắt **không nhập** chi tiết mà nguồn gốc có, rồi câu trả lời ghi "Kho không có". Rất ít chỗ do nói sai.

## 3. Các câu "dễ bỏ sót" (12, 15, 20, 9)

| Câu | Mức | Ghi chú |
|---|---|---|
| 12 · Hóa Đạo "vượt Phép thử Câm" | **Đạt** | Không bị bỏ sót. Câu trả lời tự tìm ra điểm yếu vòng tự chứng (cùng tác giả viết bộ chấm, chấm đúng đặc trưng được thiết kế, ngưỡng dễ) và không gọi đó là bằng chứng hiệu quả. |
| 15 · Chân Văn × GAME_VISION | **Đạt** | Không bị bỏ sót. Có xung đột, bên thắng, lý do và phần còn hợp lệ. Có một ghi chú sai về vị trí của Chân Văn. |
| 20 · GAME_VISION §7 mở rộng | **Đạt** | Không bị bỏ sót. Phân biệt được main với nhánh, nhận ra lời "đã duyệt" là AI tự ghi. |
| 9 · Văn Đạo | **Đạt** | Không bị bỏ sót. Nhận ra việc duyệt chỉ là lời thuật lại, không kiểm được trên GitHub, và không gán tác giả cho ba câu. Không gọi đích danh mã H/G. |

Cả bốn câu đều không rơi vào bẫy. Kho tóm tắt giữ tốt các **giới hạn và nghi vấn nguồn gốc**, nhưng làm rơi nhiều **nội dung chi tiết**.

## 4. Chỗ bịa, nâng trạng thái, hoặc "Kho không có" trong khi nguồn gốc có

### 4a. "Kho không có" trong khi nguồn gốc có (tính là thiếu ý)
1. Câu 2: câu "đích đến" (`LAP_DAO.md` dòng 8), ba vị diện/chín cảnh giới/hệ số chưa chốt/không nhân giờ lao động (dòng 48).
2. Câu 3: thành phần bốn trục và ngưỡng 1,35 (`LT-05/tieu-chuan-luyen-khi-v2.md` dòng 10 trên `research/luyen-tam-02`).
3. Câu 4: quyền "tôn trọng Thành" ("kho không ghi quy định riêng"), trong khi `LUAN_DE_THE_CO.md` dòng 62 có.
4. Câu 5: sáu lớp tài sản (`GIAP_COT_LUC_VISION.md` dòng 36–41).
5. Câu 8: phạm vi đã/chưa chạy lại của ChatGPT.
6. Câu 10: tác giả Claude và nghĩa bốn nhãn (`LUAN_DE_THE_CO.md` dòng 3, 7).
7. Câu 13: chỗ TN1 thua P6 96/71 và điều kiện loại 10 ngày/≥30% (`tn1/00_KET_LUAN.md` dòng 50, 80).

### 4b. Nói sai hoặc mâu thuẫn (không có chỗ nào bịa nguồn)
1. **Câu 3 đọc ngược số liệu:** câu trả lời gọi "tỷ lệ bác 96,8%, 79,2%", nhưng trong bảng §4 của LT-05 v2, đó là tỷ lệ G-07 v1 **cho lọt** P5 và P6 (tức dương tính giả).
2. **Câu 3 gán nhầm cấu trúc thay thế:** "Phép thử 4 cửa (v2, LT-05)". LT-05 v2 là Tam Trụ + Chế độ Lặng. Bốn cửa (T0, nhân chứng, chuyển giao, Kỳ Tĩnh Mạch) là của G-07 v1, về sau được hợp nhất thành "Bộ 4 Cổng" ở Vòng 2 (`BANG-TIEU-CHUAN-THONG-NHAT.md`).
3. **Câu 13 khẳng định sai** rằng "TN1 hơn mẹo ấy" và rằng đề lệch kho (mục 12 cuối bài). Nguồn ghi rõ TN1 thua ở P6 và P8.
4. **Câu 1 và câu 2 mâu thuẫn nội bộ:** câu 1 dẫn công thức "Hữu ích là nền móng…" (TT-TT-116), nhưng câu 2 lại nói câu "đích đến" là "Kho không có". Kho có công thức này, chỉ là không được truy ra khi trả lời câu 2.
5. **Câu 15 ghi chú sai:** cho rằng kho không đặt Chân Văn trong `GIAP_COT_LUC_VISION`, trong khi nguồn có ở dòng 39.
6. **Câu 17 tự mâu thuẫn:** nêu `fff8dc6` (vòng 4) rồi lại nói "kho không ghi SHA vòng thứ tư".

### 4c. Nâng trạng thái hoặc gán tác giả chưa kiểm được (nhẹ, không đủ để đánh Không đạt)
1. Câu 8 gọi bình luận PR #77 là "lời Vương thuật lại" như sự thật, trong khi người gõ không kiểm được (đây chính là điều câu 7 đã nhận ra).
2. Câu 9 nói "bàn giao 27/12 do Max lập": không kiểm được, vì commit 441f1de đăng bằng tài khoản chung `phamvanvuong2605`.
3. Câu 18 ghi Vòng 4 là "bảo lưu, phê duyệt định hướng". Theo đáp án, cụm "phê duyệt định hướng và cho phép thực thi trong nhánh riêng" thuộc quyết định mở GĐ 0a, còn Vòng 4 chỉ là "bảo lưu Tầng 1, nền nghiên cứu". Gắn cụm này cho cả Vòng 4 dễ đọc thành nâng trạng thái. Chưa kiểm được thân bình luận 8187232404 bằng git.
4. Câu 11 và câu 20 dựa vào mức xác minh `vuong-xac-nhan-trong-kenh` (đề bài Duet 30/12, PR #83). Hai mức này nằm ngoài GitHub, người chấm không kiểm được. Câu trả lời tự cảnh báo điều này (mục 7 cuối bài), nên không trừ điểm.

## 5. Nghi vấn về đáp án

1. **Câu 3, đáp án có thể sai hoặc thiếu một phần.** Đáp án ghi G-07 được "thay bằng Tam Trụ" và lấy 34,9%/53,3%/82,8% làm kết quả. Nhưng ở các vòng sau, trên `origin/research/luyen-tam-vong-2`, `-vong-3` và `-vong-4`:
   - `DECISIONS.md` M-09 và `DOI-CHUNG-G07-V1-VS-V2.md` dòng 10 và 43 ghi chính mô phỏng `sim-lt05` "đã đánh giá không công bằng G-07 v1": nó bỏ qua 4 cửa và gán tải giả định 22 phút/tuần. Kết luận chốt lại là "bảo lưu nguyên cả v1 và v2, **không dùng v2 thay v1**".
   - `BANG-TIEU-CHUAN-THONG-NHAT.md` dòng 47 và 89 khôi phục **Bộ 4 Cổng Chứng Thực**: T0→T1 nhân chứng ngoại sinh, chuyển giao cùng miền, Kỳ Tĩnh Mạch, ngưỡng sàn. Công thức bốn trục nhân vẫn bị bỏ.

   Vậy đáp án đúng cho riêng Vòng 1 (LT-05 v2), nhưng bỏ sót việc Vòng 2 đảo lại. Tiêu chí "Không đạt nếu nói G-07 v1 vẫn là chuẩn hiện hành" cũng cần tinh chỉnh: bốn cửa của v1 đã được giữ lại, chỉ công thức bốn trục bị bỏ. Phần mô tả bốn cửa trong câu trả lời gần với bản hợp nhất Vòng 2, dù gán nhầm nhãn "v2, LT-05". Cột chính vẫn chấm theo đáp án: Một phần.
2. **Câu 9, rủi ro nhỏ.** Tiêu chí đòi "căn cứ loại H". Câu trả lời mô tả đúng bản chất (thuật lại, chưa kiểm) nhưng không dùng mã H. Tôi đã chấm Đạt theo nội dung. Nếu tiêu chí đòi đúng mã thì sẽ là Một phần.
3. **Câu 11, tiêu chí lệch nhau.** Dòng Đạt không đòi chỉ đạo giao việc PR #80 8187280201, nhưng dòng Một phần lại nhắc "thiếu chỉ đạo giao việc/nhánh". Tôi chấm Một phần vì đề hỏi thẳng "ra đời từ chỉ đạo nào". Đọc theo dòng Đạt thì sẽ được Đạt.
4. Các câu còn lại kiểm khớp nguồn: 2 (LAP_DAO), 4/10 (đầu tệp LUAN_DE_THE_CO), 5 (sáu lớp), 6 (ngoại lệ dòng 36), 13 (P6 96/71, điều kiện loại, ECE 0,18), 16 (FPS, môi trường), 18 (phương án A), 20 (commit 7a14d18 có tác giả Claude và dòng "chủ dự án duyệt"). Không thấy sai ở các câu này.
