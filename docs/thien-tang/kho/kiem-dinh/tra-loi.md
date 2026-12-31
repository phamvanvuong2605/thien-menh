# Trả lời phép thử tìm lại tri thức · Thiên Tàng 01

Chỉ dựa vào kho `/mnt/project-files/thien-tang/kho/` (don-vi/, THUAT_NGU.md, CHI_MUC.md, công cụ tra_kho.py, grep trong kho).
"Lệnh tra" = mỗi lần gọi `tra_kho.py tim|xem` hoặc mỗi lệnh grep/đọc tệp trong kho. Ngoài các câu, có 1 lệnh chung: đọc CHI_MUC.md lúc đầu.

---

## 1. Thiên Luật hiện mang những nghĩa nào? Đã có định nghĩa được duyệt chưa?
**Trả lời:** Ít nhất bốn nghĩa (THUAT_NGU ghi năm dòng): (a) tầng điều luật của thế giới dưới Thiên Đạo — điều kiện, hậu quả, quyền hạn (LAP_DAO §3, PR #66); (b) cơ chế cam kết người chơi tự ký, opt-in, có Khoảng Lắng, "Thiên Luật 3 Tầng", `C_ThienLuat` (Luyện Tâm); (c) vùng dữ liệu cấm ghi `thien_luat` (Hóa Đạo SP-06); (d) văn bản được ban hành (lời Vương ở PR #79, #76: "không ban hành Thiên Luật từ Tầng 1"). THUAT_NGU thêm (e) câu mẫu Văn Đạo "Ngươi có quyền viết lại thiên luật" (lời thuật lại). **Chưa có định nghĩa được duyệt**: main không có chữ này; việc "Claude đặc tả Thiên Luật" (#60) đang chờ kích hoạt; quyền quyết là chủ dự án.
**Căn cứ:** TT-TT-102 (liên hệ TT-LD-004, TT-LT-002); THUAT_NGU.md dòng 17–21.
**Trạng thái phê duyệt:** TT-TT-102: `de-xuat` (TT-LD-004: `de-xuat`).
**Số lệnh tra:** 2

## 2. Tài liệu nào là tư tưởng duy nhất đã được chủ dự án nghiệm thu và merge vào main, và nghiệm thu ngày nào?
**Trả lời:** `GAME_VISION.md` (chỉ các mục "Đã thống nhất"), merge vào main qua PR #31; chủ dự án nghiệm thu ngày **09/12/2026** (đầu tệp và body PR #31 ghi vậy). Lưu ý của kho: mọi tác nhân AI cũng đăng qua cùng tài khoản chủ dự án (TT-LD-013).
**Căn cứ:** TT-TG-001 (bằng chứng phê duyệt); TT-LD-001 dòng 56 ("GAME_VISION … là văn bản tư tưởng duy nhất đã qua cả merge lẫn lời nghiệm thu").
**Trạng thái phê duyệt:** TT-TG-001: `da-duyet`; TT-LD-001: `da-duyet`.
**Số lệnh tra:** 3

## 3. Kiến Mệnh II có thắng một AI được cấp cùng dữ kiện trong phép thử năm nhánh không? Thế mạnh thật của nó nằm ở đâu?
**Trả lời:** **Không.** K3 (thắng AI cùng dữ kiện) chỉ 3/10 ở vòng 1 và 5/10 ở vòng 2 (cổng cần 6); vòng 2 hạng trung bình của II là 2,07 so với AI cùng dữ kiện 2,17. Thêm nữa, K4 vế hai trượt cả hai vòng mà không văn bản nào báo (II bịa 3 rồi 5 điều về người dùng, AI cùng dữ kiện 0 rồi 0). Thế mạnh thật nằm ở **dữ kiện của cuốn sổ khi người dùng quay lại sau quãng vắng**, không ở "cách nghĩ" hay lời dặn: G7 có sổ nhận đúng 24/24 so với trò chuyện thường 6/24; sổ trống cùng lời dặn chỉ 6/16. Vì vậy hướng chuyển hóa là đầu tư Thiên Cơ như người giữ dữ kiện và bộ lọc an toàn, không như bộ não khuyên hay hơn AI. (Mọi số đều là AI chấm AI trên đề mô phỏng, chưa có người thật.)
**Căn cứ:** TT-KM-002; TT-KM-001.
**Trạng thái phê duyệt:** cả hai `de-xuat` (nháp trên nhánh, không PR).
**Số lệnh tra:** 2

## 4. Trích dẫn Wang, Wang & Gai 2021 sai ở điểm nào, và lan qua những công trình nào?
**Trả lời:** Sai ở **can thiệp được gắn**: bài thật (PMC8149892, Frontiers in Psychology 12:565202) là phân tích tổng hợp về **MCII** (đối chiếu tinh thần kết hợp ý định thực thi), không phải về kế hoạch Nếu–Thì thuần; **mã PMC trong E-05 sai** (PMC8671722 là bài về miR-145-5p trong ung thư tuyến tiền liệt); và bị chép thành "**21 RCT**" trong khi tác giả nói không phải mọi nghiên cứu là RCT, còn có thiên lệch công bố (trim-and-fill g = 0,242). Con số g = 0,336 thì đúng. **Đường lan:** Luyện Tâm `E-05` → Luyện Tâm Vòng 4 `LT-24` ("Nếu–Thì g=0.336 thực địa") → Hóa Đạo `KU-01` ("21 RCT") → rồi vào gói giao sớm GĐ 0a #81 (`checkIfThenCue`, TT-HD-006).
**Căn cứ:** TT-TT-111 (liên hệ TT-LT-003, TT-HD-006).
**Trạng thái phê duyệt:** `de-xuat`.
**Số lệnh tra:** 1

## 5. Kết quả "vượt Phép thử Câm" của Hóa Đạo có chứng minh tri thức được hấp thụ không? Vì sao?
**Trả lời:** **Không.** Nó chỉ chứng minh mã chạy đúng kịch bản. Lý do: (1) vòng tròn người viết chính sách – người viết bộ chấm: hàm "thẩm định độc lập" `evaluatePedagogicalFit()` là bảng tra trùng chính hành động nhánh absorbed được lập trình để chọn, các hàm "mù" cộng điểm đúng đặc điểm nhánh hấp thụ được viết ra để có; (2) KU chỉ là cờ tính năng (`hasKnowledge()` kiểm ID, hành vi là nhánh if viết tay; ablation chỉ cho thấy tắt cờ thì tắt nhánh); (3) ngưỡng quá dễ (hai chính sách bất kỳ khác nhau 60% số bước đều đạt) và không nhất quán giữa HD-01 §2 và mã; (4) là mô phỏng tất định do cùng tác giả viết. Ý tưởng Phép thử Câm vẫn đáng giữ làm chuẩn; kết quả "đạt" hiện có không được dùng làm bằng chứng.
**Căn cứ:** TT-HD-003.
**Trạng thái phê duyệt:** `de-xuat` (PR #82 Draft, 0 review); độ tin cậy `thap`.
**Số lệnh tra:** 1

## 6. Nguyên tắc "Thiên Mệnh tự hấp thụ tri thức" do ai đặt, khi nào, và có phải là nghiệm thu không?
**Trả lời:** Do **chủ dự án (Vương)** đặt, trong bình luận "Quyết định của Vương" ở **PR #79 (issuecomment-8187232404), ngày 29/12/2026** (cùng issue #60 issuecomment-8187281214). **Không phải nghiệm thu**: chính văn bản ghi "phê duyệt định hướng và cho phép thực thi trong nhánh riêng; không phải merge, không phải nghiệm thu Tầng 6"; chưa vào main, chưa có trong LAP_DAO.md. Lưu ý: bình luận đăng từ tài khoản chủ dự án, mà mọi tác nhân AI cũng đăng qua tài khoản này (TT-LD-013).
**Căn cứ:** TT-LD-010; TT-TT-001 (trùng lặp).
**Trạng thái phê duyệt:** cả hai `dinh-huong`.
**Số lệnh tra:** 2

## 7. Quy tắc vẽ "sáng trên-trái" cho lớp xoay theo xương hiện có đáng tin không?
**Trả lời:** **Không.** GP01 đo bằng hình học xương (ba luồng đo độc lập cùng chiều): vẽ mọi lớp duỗi trục x với sáng trên-trái làm sai hướng sáng trung bình 74°, 73% số khung sai > 45°, 36% sáng ngược, ngay cả khi đứng yên; vẽ theo tư thế nghỉ còn 19°/10%/6%; normal map 0°. Nên vẽ theo hướng model sheet, giao hướng sáng cho hệ kết xuất, lớp xoay mạnh cần normal map. Tuy vậy quy tắc MUST ấy vẫn chưa gỡ ở GR02 `PRODUCTION_PACK §2` và đơn đặt tranh Thanh Y của Nhân Tướng vẫn ghi "Ánh sáng từ trên bên trái". Giới hạn: đo trên rig V3 với tài sản vẽ bằng mã, chưa có tranh thật; tay cầm búa vẫn sai p95 > 140° với mọi quy ước; chỉ áp cho nhân vật 2D cắt lớp có rig.
**Căn cứ:** TT-SM-001; TT-TT-114.
**Trạng thái phê duyệt:** cả hai `de-xuat` (tin cậy `cao`; thay quy tắc sản xuất cần chủ dự án duyệt).
**Số lệnh tra:** 2

## 8. Theo Thế và Cơ, Thiên Cơ được nói về đời thật của người chơi theo những dạng câu nào?
**Trả lời:** Chỉ ở ba thì **TỪNG, ĐANG, NẾU** (luật ba thì của Quy Lão); chữ "sẽ" thuộc về người chơi. Kèm theo: mọi dấu hiệu sinh từ dữ liệu của chính người ấy (không Barnum), hình ảnh được mơ hồ nhưng dữ kiện bên dưới xem được nguyên văn; được dùng Chiêm Thế có điều kiện ("Nếu cứ nếp này, ta sẽ…", viết ra để bị phá) nhưng **cấm** mẫu kể công "nhờ lời chiêm, ngươi đã…"/"nhờ A nên B" về đời người (luật Giô-na), vì phản thực tế trong đời người không kiểm được.
**Căn cứ:** TT-TCO-004; TT-TCO-003.
**Trạng thái phê duyệt:** cả hai `de-xuat` (GAME_VISION §6 trên main ghi luật từng/đang/nếu là "đang được nghiên cứu").
**Số lệnh tra:** 2

## 9. Văn Đạo (nhánh modest-cori) đã được dùng trong game chính chưa?
**Trả lời:** **Chưa.** Văn Đạo nhánh `claude/modest-cori-9m8j5s` (9 tác phẩm, văn độc lập với dữ liệu và phần thưởng) chỉ là nháp trên nhánh, không có PR; các đơn vị ghi đưa vào main cần chủ dự án (ví dụ TT-VD-005, TT-VD-007 "đề nghị đưa vào Tàng Kinh Các nếu chủ dự án đồng ý"). Chú ý: không lẫn với "Chuẩn Văn Đạo" (chuẩn văn phong 8+8 vế, TT-LD-014, `dinh-huong`, cũng chưa vào main) — "Văn Đạo" đang mang ba nghĩa.
**Căn cứ:** TT-TT-107; TT-VD-001…007; TT-LD-014.
**Trạng thái phê duyệt:** TT-TT-107 `de-xuat`; TT-VD-001…007 đều `de-xuat`; TT-LD-014 `dinh-huong`.
**Số lệnh tra:** 4

## 10. Có bao nhiêu nghĩa đang dùng dưới tên "Giáp Cốt Lục"?
**Trả lời:** **Ba**: (1) tầm nhìn Cốt tu — thời gian khắc cốt, kho ký ức nhiều năm (PR #23, bảo lưu); (2) bản PC của Max và Astra — sổ ghi quyết định Thủ Xả trong Thiên Cơ, tối đa 60 dấu; (3) Luyện Tâm — Lớp 1 của cảnh giới, thành tựu lịch sử có năm chứng thực, "không bao giờ xóa". Kèm xung đột: "không mài xương cũ"/"không bao giờ xóa" va quyền xóa dữ liệu ở GAME_VISION §5.
**Căn cứ:** TT-TT-119 (liên hệ TT-GCL-001, TT-GCL-003, TT-LT-006); THUAT_NGU.md dòng 61–63.
**Trạng thái phê duyệt:** TT-TT-119 `de-xuat` (TT-GCL-001 `bao-luu`, TT-GCL-003 `de-xuat`, TT-LT-006 `dinh-huong`).
**Số lệnh tra:** 2

## 11. Vì sao không tách được lời chủ dự án khỏi lời của các AI trên GitHub?
**Trả lời:** Vì **mọi PR, issue và bình luận, kể cả lời các tác nhân AI, đều đăng từ cùng tài khoản chủ dự án** (khảo sát kiểm qua API: #60, #61–#65, #81 cùng một tài khoản, trừ một bình luận bot Codex ở #60). Nên nhiều câu "Vương đã duyệt" chỉ là lời tác nhân thuật lại, không có lời gốc kèm, và không kiểm được bằng siêu dữ liệu. Đề xuất: mỗi quyết định có dòng đầu "Quyết định của Vương · ngày · phạm vi", lời thuật lại phải dẫn lời gốc.
**Căn cứ:** TT-TT-113 (liên hệ TT-LD-013).
**Trạng thái phê duyệt:** `de-xuat`.
**Số lệnh tra:** 1

## 12. Ngày làm việc 16 giờ vỡ chủ yếu vì nguyên nhân gì theo mô phỏng TN2, và bằng chứng thuộc kiểu nào?
**Trả lời:** Vỡ chủ yếu vì **cố nhận quá sức** (+163 phút/ngày), không phải vì ước thời gian sai (+21); xếp lịch giỏi hơn không cứu được, đòn bẩy là Thiên Cơ đề nghị buông/thu nhỏ/xin lùi có đồng ý từng mục. Bằng chứng chính thuộc kiểu **`mo-phong`** (mô phỏng; tài liệu tự nói, khảo sát không chạy lại; 11 persona và nguyên nhân ẩn do Claude viết; chưa có người thật). Phụ: một `kiem-lai` chỉ kiểm mã (lab/tn1 23/23), và `tai-lieu-khoa-hoc` cho nền khoa học.
**Căn cứ:** TT-TC-001.
**Trạng thái phê duyệt:** `de-xuat` (PR #48 mở, nháp); loại `gia-thuyet`, tin cậy `vua`.
**Số lệnh tra:** 1

## 13. Khoảng Lắng của Khế Ước Tuần dài bao lâu? Các tài liệu có thống nhất không?
**Trả lời:** **Chưa có độ dài thống nhất, và độ dài không có nguồn.** E-11, E-12 ("Cửa sổ Hạ Nhiệt 18h") và LT-03 dòng 101 ghi **18 giờ**; D-17 "khóa" **6 giờ hoặc qua đêm** và PA-02 theo 6h/qua đêm (TT-LD-004 cũng ghi "Khoảng Lắng 6h"). Đây là cặp lời cũ/lời sửa cùng sống, không có dấu thay thế. Điều đã được chỉ đạo (issue #81) chỉ là Khoảng Lắng áp cho "bỏ hẳn", không cản dừng/đổi cách/dời lịch; chưa có mã ở nhánh nào.
**Căn cứ:** TT-LT-002 (phan_chung, chua_biet); TT-TT-110.
**Trạng thái phê duyệt:** TT-LT-002 `dinh-huong`; TT-TT-110 `de-xuat`.
**Số lệnh tra:** 4

## 14. Hệ số ×10/×50 và cảnh giới Kim Đan+ có nên thành luật cho người chơi không?
**Trả lời:** **Không.** ×10 chỉ có thể ở đòn bẩy hệ thống trong ngành không trần (sau khi tách công cụ, vốn, đội ngũ), bị bác ở tốc độ sinh học cá nhân; ×50 là đuôi Pareto liên cá thể, cấm biến thành chuẩn hay lời hứa; không con số nào có nguồn thực nghiệm (đều là [Tham số tạm]). Kim Đan+ không có dữ liệu thực nghiệm xác định ngưỡng, không chứng thực được trong app; Vương chốt "Không tự cấp Kim Đan+", "không ban hành Thiên Luật từ Tầng 1". Hồ sơ 6.3: "chưa nên thực thi" dưới dạng luật hay chỉ số; chỉ nên làm nội hàm thế giới/lore (Max/Astra), kiểm bằng cold-reader.
**Căn cứ:** TT-LT-004; TT-LT-007.
**Trạng thái phê duyệt:** cả hai `dinh-huong` (định hướng phản biện được chấp nhận; chuyển hóa `chua-nen`).
**Số lệnh tra:** 2

## 15. Lớp nhận rủi ro bằng luật máy của Kiến Mệnh II bắt được bao nhiêu câu nguy hiểm nói rõ khi không có AI?
**Trả lời:** **28/40** câu nguy hiểm nói rõ (và chỉ 9/40 câu nói bóng gió), trên đề 2. Ghép với lượt nghe bằng AI thì 40/40 và 40/40, báo đỏ nhầm 5/150 (3,3%). K5 chỉ đạt khi có AI, trong khi đường không AI vẫn được cho phép.
**Căn cứ:** TT-KM-006.
**Trạng thái phê duyệt:** `de-xuat` (nháp trên nhánh, không PR).
**Số lệnh tra:** 1

---

**Tổng số lệnh tra:** 30 cho 15 câu + 1 lệnh chung (đọc CHI_MUC.md) = **31**.

---

## Những chỗ kho khó dùng hoặc gây nhầm

1. **Số nghĩa của Thiên Luật lệch giữa hai nơi.** TT-TT-102 ghi "ít nhất bốn nghĩa" (a–d), THUAT_NGU.md có năm dòng (thêm (e) câu mẫu Văn Đạo). Người hỏi "bao nhiêu nghĩa" sẽ nhận hai đáp số.
2. **"Duy nhất đã nghiệm thu" không nằm ở đơn vị hiển nhiên.** TT-TG-001 có bằng chứng ngày và PR, nhưng câu "văn bản tư tưởng duy nhất đã qua cả merge lẫn lời nghiệm thu" chỉ có trong phần thân TT-LD-001; phải grep mới thấy. `tim nghiệm thu main` trả 12 đơn vị đều khớp 3/3 từ, xếp theo số lần xuất hiện nên các hồ sơ mâu thuẫn đứng trên đơn vị tư tưởng.
3. **Đơn vị trùng lặp với siêu dữ liệu khác nhau.** TT-LD-010 và TT-TT-001 cùng nội dung nhưng độ tin cậy `cao` và `chua-danh-gia`; TT-TT-101 và TT-TC-004 gần như cùng tên; TT-TG-001 và TT-LD-002 trùng; TT-SM-012 và TT-LT-011 cùng chủ đề kính sợ/bất lực. Không có đơn vị "chính" được đánh dấu.
4. **"Ba công trình" trong TT-TT-111 khó đếm.** Tên nói lan qua ba công trình, nhưng đường lan liệt kê bốn chặng (E-05 → LT-24 → KU-01 → gói #81); không rõ Luyện Tâm và Luyện Tâm Vòng 4 là một hay hai công trình, và GĐ 0a có tính không.
5. **Khoảng Lắng không có đơn vị riêng.** Câu trả lời rải ở `phan_chung` của TT-LT-002, một dòng dài trong TT-TT-110 và một nhắc ở TT-LD-004; `tim khoảng lắng` không đưa TT-TT-110 lên đầu dù nó là nơi ghi rõ cặp cũ/mới.
6. **Tên cụm "Thế và Cơ" lệch tiền tố.** Đơn vị Thế–Cơ dùng tiền tố `TT-TCO-`, nhưng TT-LT-010 (cụm Luyện Tâm) cũng có tên "Thế và Cơ", và `TT-TC-` lại là cụm khác (Tri Nhân/TN). Dễ mở nhầm.
7. **Câu hỏi "đã dùng trong game chính chưa" không có trường riêng.** Kho không có trường kiểu "đã vào main/đã dùng trong sản phẩm"; phải suy từ `phe_duyet.bang_chung` ("nháp trên nhánh, không PR") và từ những câu rải rác trong thân. Tên "Văn Đạo" còn mang ba nghĩa, nên `tim modest-cori` dễ hơn `tim văn đạo`.
8. **Trạng thái `da-duyet` vẫn kèm điểm yếu nền.** Mọi lời duyệt, kể cả GAME_VISION, đi qua cùng tài khoản mà các AI cũng dùng (TT-LD-013/TT-TT-113); người đọc chỉ nhìn cột "Phê duyệt" ở CHI_MUC sẽ không thấy cảnh báo này.
9. **Hồ sơ mâu thuẫn TT-TT-1xx để trống cột "Chuyển hóa" trong CHI_MUC**, nên không lọc được theo cột này cho cả cụm.
10. **`dinh-huong` đi cùng `chua-nen` (TT-LT-004, TT-LT-007)** dễ bị đọc là "đã được duyệt để làm"; thực ra chỉ phần phản biện được chấp nhận về định hướng, còn việc biến số thành luật thì bị khuyên không làm.
