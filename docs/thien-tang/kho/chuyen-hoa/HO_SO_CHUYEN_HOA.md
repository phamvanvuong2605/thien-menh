# Hồ sơ chuyển hóa tri thức · Thiên Tàng 01 (sản phẩm E)

Sáu hồ sơ hoàn chỉnh và hai kết luận "chưa nên thực thi". Mỗi hồ sơ đi đủ chuỗi
Tri thức → Nguyên lý → Năng lực Thiên Mệnh → Trải nghiệm người chơi → Giá trị thực tế → Phương pháp chứng thực,
ghi dòng chuyển hóa A (dẫn đạo người) hay B (phát triển thế giới) theo nguyên tắc 29/12 (TT-TT-001).
Không hồ sơ nào là quyết định: tất cả là đề xuất chờ chủ dự án. Không hồ sơ nào đụng main.

Thứ tự là thứ tự đề nghị làm: rẻ và chắc trước, cần người thật sau.

---

## HSCH-01 · Ngữ pháp lời nói "Từng · Đang · Nếu" cho Thiên Cơ và NPC (dòng A và B)

- **Tri thức gốc:** TT-TCO-003, TT-TCO-004 (luật ba thì của Quy Lão; cấm kể công "nhờ A nên B" về đời người vì phản thực tế trong đời người không kiểm được), TT-GCL-004 và TT-TG-002 (GAME_VISION đã duyệt: sự tự hiểu nằm ngoài cơ chế, game không phán "ngươi đã hiểu ra"), TT-VD-002 (bí ẩn phải có chủ), TT-KM-006 (luật máy một mình bắt thiếu).
- **Nguyên lý:** về đời thật của người chơi, Thiên Cơ chỉ nói điều đã ghi, điều đang diễn ra, hoặc mệnh đề có điều kiện. Chữ "sẽ" về đời người thuộc về người chơi. Được im lặng. Trong thế giới game, nơi game hiểu trọn luật, NPC được kể nhân quả (HSCH-06).
- **Năng lực Thiên Mệnh:** một hợp đồng lời nói gắn vào mọi nơi sinh câu (Thiên Cơ, NPC, lời dẫn đột phá). Câu nói về người chơi phải là một trong ba khuôn có chỗ trống lấy từ dữ kiện: `Từng: <sự việc đã ghi, ngày>`, `Đang: <trạng thái hiện tại>`, `Nếu <điều kiện> thì <hệ quả trong thế giới>`. Câu ngoài khuôn chỉ dành cho lời trong thế giới.
- **Trải nghiệm người chơi:** lời dẫn đặt dữ kiện trước mặt rồi lùi lại; không tiên tri, không chấm điểm con người.
- **Giá trị thực tế:** chặn kiểu hiểu lầm bói toán (TT-TCO-007) và kiểu AI nịnh hoặc bịa về người dùng (TT-KM-002 ghi Kiến Mệnh II bịa 3 rồi 5 điều).
- **Bằng chứng đã có trong lần này (kiểu `kiem-lai`):** tôi viết nguyên mẫu luật `cong-cu/soat_loi.py` và chạy trên mã thật.
  - `main` (`8b89d65`), thư mục `game/`: 453 chuỗi tiếng Việt, 5 lần đánh dấu. Thư mục `ui/`: 539 chuỗi, 2 lần. Đọc tay cả 7: không câu nào tiên tri về đời người chơi. Năm câu là "ta sẽ" do chính người chơi viết trong kế hoạch hoặc NPC hứa việc của mình sau "Nếu"; một câu là trích dẫn khoa học. Câu đáng chú ý duy nhất là `ui/views.js:62` "Mỗi việc ngươi hoàn thành ngoài đời sẽ thắp thêm ánh sáng cho thôn": không phải tiên tri, nhưng đúng là chỗ mâu thuẫn "đời thực là tiền tệ" (TT-TT-106).
  - Lab Kiến Mệnh (`claude/peaceful-cannon-g3boju:lab/`): 9 lần đánh dấu, đọc tay đều là báo nhầm. Chữ "nhờ" trong tiếng Việt vừa là "nhờ có" vừa là "nhờ ai làm giúp", nên luật R2 báo nhầm cả ba lần.
  - Kết luận từ số liệu: lời viết tay hiện có đã giữ luật tốt; bộ soát bằng từ khóa có độ chính xác 0/16 trên ba tập này. Vì vậy năng lực đúng là **khuôn câu ở phía sinh** chứ không phải bộ soát từ khóa ở phía sau. Bộ soát chỉ đáng giữ làm cảnh báo cho câu do AI sinh.
- **Phương pháp chứng thực:** (1) Kỹ thuật: Codex viết 60 câu thử (30 vi phạm, 30 hợp lệ) trước khi thấy khuôn; khuôn phải không sinh được câu vi phạm nào. (2) Người thật: đọc to 20 câu mẫu theo hai cách (có khuôn và tự do), đo cảm giác "bị phán xét", "huyền bí", "muốn hành động"; nếu quá nửa thấy gượng thì sửa khuôn, không bỏ nguyên lý (theo TT-TCO-004).
- **Điều kiện trước:** chủ dự án duyệt luật ba thì (GAME_VISION §6 ghi là "đang được nghiên cứu").
- **Kết luận:** nên làm trước tiên. Rẻ, không đụng dữ liệu người chơi.

## HSCH-02 · Bớt cam kết có đồng ý cho ngày quá tải, với dữ kiện đúng chỗ (dòng A)

- **Tri thức gốc:** TT-TC-001 (mô phỏng TN2: ngày 16 giờ vỡ vì nhận quá sức +163 phút/ngày, không vì ước sai +21; bớt cam kết có đồng ý giảm vỡ cam kết không chủ ý 27 → 15 → 7 trên holdout), TT-TCO-009 (OULAD: cửa người khép trước cửa luật; màn hình thiếu đúng ba chữ "Mai là hạn"), chỉ đạo 17/12 trong Project Tri Nhân · Kiến Mệnh (ngày 16 giờ là phép kiểm định nền tảng).
- **Nguyên lý:** trước khi thêm một tiếng nói mới, đưa dữ kiện đúng chỗ. Khi bảy ngày tới vượt sức, nói thẳng một lần và đưa ba cách: buông, thu nhỏ, xin lùi. Hạn cứng không tự dời. Mọi thay đổi hoàn tác được.
- **Năng lực Thiên Mệnh:** (a) hàng việc sát hạn ghi "Mai là hạn" và lên đầu; (b) một thẻ "Bớt cam kết" chỉ hiện khi tổng ước tính vượt sức khai báo, áp dụng bằng lệnh có hoàn tác.
- **Trải nghiệm người chơi:** một ngày không làm nổi trở thành ngày làm được trong ba thao tác, cái giá nói rõ, không ai trách.
- **Giá trị thực tế:** giảm việc trễ mà người chơi không hề chọn bỏ.
- **Độ tin cậy hiện có:** vừa với cơ chế, thấp với hiệu quả. Mọi người chơi trong TN2 do Claude viết; chưa có người thật.
- **Phương pháp chứng thực:** (a) rẻ nhất: tung đồng xu theo từng lần đủ điều kiện "Mai là hạn" (TT-TCO-009), so tỷ lệ xong trước hạn. (b) Chủ dự án dùng 14 ngày trên bản sao dữ liệu của mình (thiết kế sẵn ở `tn1/00 §7.1`), đo việc trễ không chủ ý, số đề xuất bị bác và lý do.
- **Điều kiện trước:** Max duyệt RFC bản lưu; giải TT-TT-101 (ranh giới đọc dữ liệu) vì thẻ này cần đọc ước tính thời gian.
- **Kết luận:** nên làm phần (a) ngay; phần (b) sau khi người thật dùng thử.

## HSCH-03 · Khế Ước Tuần có Khoảng Lắng, dấu hẹn Nếu–Thì với căn cứ đã sửa (dòng A)

- **Tri thức gốc:** TT-LT-002, TT-LT-003 (phản kháng tâm lý khi mất tự chủ; "nhưng bạn được tự do" tăng đồng ý; xấu hổ dẫn tới che giấu; ý định thực thi Nếu–Thì có hiệu ứng nhỏ nhưng thật), TT-HD-006 (gói GĐ 0a #81 `checkIfThenCue`), TT-TT-111 (trích dẫn Wang, Wang & Gai 2021 bị gắn sai can thiệp).
- **Nguyên lý:** bảo vệ ý định dài hạn trước quyết định bốc đồng, không bao giờ khóa quyền điều chỉnh. Đổi cách hoặc dời lịch: một chạm. Bỏ hẳn: chờ qua Khoảng Lắng, rồi được đọc lại đúng lý do mình đã ghi.
- **Năng lực Thiên Mệnh:** khế ước tuần một câu "Khi…, ta sẽ…", tối đa hai dấu hẹn; trượt ba lần thì NPC đề nghị đổi cách, không trách.
- **Trải nghiệm người chơi:** được tôn trọng, giữ thể diện, không bị khóa.
- **Giá trị thực tế:** ít bỏ cam kết vì cảm xúc nhất thời mà không tạo vòng xấu hổ.
- **Sửa căn cứ trước khi làm (bắt buộc):** bỏ Wang 2021 khỏi căn cứ Nếu–Thì (bài đó về MCII/WOOP, mã PMC đúng là PMC8149892); dùng Gollwitzer & Sheeran 2006 như Hóa Đạo đề xuất; chốt một độ dài Khoảng Lắng (tài liệu ghi cả 18 giờ và 6 giờ/qua đêm, không mức nào có nguồn, TT-TT-110) và ghi rõ đó là tham số tạm.
- **Phương pháp chứng thực:** Tầng 3 theo bất biến INV-01/03/05 của Luyện Tâm (Codex kiểm). Tầng 4 ABAB 6 giờ so với qua đêm trên 6–10 người ngoài nhóm, đo tỷ lệ tự đổi ý mà giữ cam kết, điểm khó chịu, thời gian thao tác. Không gọi kết quả Tầng 4 là hiệu quả.
- **Trạng thái:** đã có phê duyệt định hướng cho GĐ 0a (bình luận PR #79, 29/12); chưa có mã trên nhánh nào.
- **Kết luận:** nên làm, sau khi sửa căn cứ.

## HSCH-04 · Sổ quay lại: Thiên Cơ nhớ điều đã hẹn, không nhớ "người là ai" (dòng A)

- **Tri thức gốc:** TT-KM-001, TT-KM-002 (Kiến Mệnh II không thắng AI cùng dữ kiện về "cách nghĩ"; nhưng AI đọc sổ khi người dùng quay lại nhận đúng điều cần đổi 24/24, so với 6/16 khi sổ trống), TT-LD-003 (ranh giới cá nhân hóa đã duyệt), TT-TT-101.
- **Nguyên lý:** giá trị nằm ở dữ kiện ghi trước kết quả, vì người quay lại kể thiếu và thiên lệch. Thiên Cơ giữ sự việc, không giữ chân dung tính cách.
- **Năng lực Thiên Mệnh:** khi người chơi trở lại sau ít nhất bảy ngày, Thiên Cơ đặt một sự việc có thật ("Lần trước ngươi hẹn X, đã ghi Y") cạnh điều người chơi vừa nói; tối đa một lời; không dùng chuỗi ngày; câu theo khuôn HSCH-01.
- **Trải nghiệm người chơi:** thay "Chào mừng trở lại" bằng một dữ kiện dùng được.
- **Giá trị thực tế:** không khuyên lại cách đã hỏng; bắt được chỗ "chữa chỗ không hỏng".
- **Độ tin cậy hiện có:** thấp tới vừa. Mọi số là AI chấm AI trên đề mô phỏng.
- **Phương pháp chứng thực:** 8–12 người thật, 6 tuần, hai nhánh (theo `docs/kien-menh/05`); người chấm mù đọc quyết định tuần 6 cạnh sự thật người đó kể. Cổng dừng: số dòng sổ tuần 6 quá ít thì dừng.
- **Điều kiện trước:** giải TT-TT-101. Sổ chỉ chứa điều người chơi chủ động ghi; không quét nhật ký tự do (GAME_VISION §7 đã duyệt).
- **Kết luận:** nên làm sau HSCH-01, khi ranh giới dữ liệu đã chốt.

## HSCH-05 · Thiên Cơ nhận sai (dòng A, kỷ luật hệ thống)

- **Tri thức gốc:** TT-LD-005 và LD hồ sơ 1 (LAP_DAO §3 về xử lý sai), TT-LD-012 (K-01 của Codex chặn lỗi mất hoặc ghi nhầm tiến trình qua bốn vòng, dù tác giả mỗi lần báo 16/16 đạt), PROJECT_RULES trên main (giao dịch có nguồn cố định, ghi thưởng một lần).
- **Nguyên lý:** hệ thống chịu trách nhiệm về lỗi của nó bằng hành động kiểm toán được, không bằng lời xin lỗi hay quà bù. Sửa dữ liệu sai khác với thay đổi ý định.
- **Năng lực Thiên Mệnh:** lệnh "Đây là lỗi của ta" khi người chơi phản đối một kết luận hay thao tác: đóng băng hệ quả, hiện sự kiện gốc, hoàn tác đúng phần do hệ thống gây ra, ghi một dòng lịch sử, sinh ca hồi quy. Không thưởng bù.
- **Trải nghiệm người chơi:** công cụ không cãi, không trách, và lỗi ấy không lặp lại.
- **Giá trị thực tế:** nhắm đúng loại lỗi đã gặp nhiều nhất (đọc sai lịch, #55, #63, G-05).
- **Phương pháp chứng thực:** tiêm 20 kết luận sai có chủ đích; kiểm 100% hoàn tác đúng phạm vi, không mất sự kiện hợp lệ, không cộng thưởng (Codex kiểm hẹp). Đọc lạnh lời báo lỗi trên 5 người ngoài nhóm.
- **Kết luận:** nên làm. Dựa trên lỗi thật, không chạm tư tưởng.

## HSCH-06 · Thế giới tự vận hành theo thời gian thế giới, kể nhân quả chỉ nơi chạy lại được (dòng B)

- **Tri thức gốc:** TT-SM-010 (bốn công trình độc lập cùng đi tới "sinh linh độc lập với người chơi"), TT-LD-006 và LD hồ sơ 2 (Kiếp Thú: áp lực đến từ luật thế giới, không đếm đăng nhập), TT-TCO-010 (Kiến Cơ trong thế giới: chỉ kể "nhờ A nên B" khi đã chạy lại thế giới thiếu đúng việc A), TT-SM-011 (Hạo Kiếp tự bác: vật cản chỉ làm dài tuyến), TT-TT-117 (căng thẳng với "không trừng phạt vắng mặt").
- **Nguyên lý:** sự kiện tự nhiên là hàm của thời gian thế giới và điều kiện thiên địa; điều đổi theo người chơi chỉ là phạm vi hành động. Thế giới chỉ kể công khi có phép đối chứng chạy lại.
- **Năng lực Thiên Mệnh:** (a) hàm sinh trưởng thuần cho Kiếp Thú và sinh linh, kèm bộ kiểm bất biến công khai: đổi số việc, chuỗi ngày, cảnh giới thì quỹ đạo không đổi; (b) mô-đun phản thực tế nhỏ (`engine/the.js` của Thế và Cơ III, khoảng 90 dòng) để thôn kể đúng việc nào của người chơi đã làm nên.
- **Trải nghiệm người chơi:** vắng 14 ngày, quay lại thấy Kiếp Thú lớn hơn, có dấu báo trước, không bị phạt; nhiều tháng sau nghe thôn kể một việc mình thật sự góp phần.
- **Giá trị thực tế:** cho thế giới sức nặng (bài kiểm tra 1 của GAME_VISION) mà giữ quyền vắng mặt. Đây là ví dụ rõ nhất của dòng B: tri thức về nhân quả và dự báo thành luật thế giới, không thành bài giảng.
- **Phương pháp chứng thực:** (a) kiểm thuộc tính trên 1.000 chuỗi hành vi ngẫu nhiên; (b) 8–12 người chơi hai đến ba năm trong game, đo tỷ lệ tự ghép đúng so với nền bấm bừa, phỏng vấn "bạn thấy mình kiến tạo hay làm theo lời nhờ".
- **Chưa nên:** phần hậu quả "diệt vong, tha hương" cho tới khi chủ dự án giải căng thẳng với GAME_VISION §1. Đồng hồ thế giới cần nguồn tin cậy hơn UTC máy người chơi (TT-SM-010 tự ghi chưa đủ tin cậy để phát hành).
- **Kết luận:** nên làm phần (a) bất biến; phần (b) chỉ thử có kiểm soát.

---

## KẾT LUẬN CHƯA NÊN THỰC THI

### KN-01 · Hệ số ×10/×50 và cảnh giới Kim Đan+ làm luật cho người chơi
Tri thức: đuôi Pareto là hiện tượng giữa người với người, không cho ngưỡng cá nhân (TT-LT-004, TT-LT-007). Không con số nào có nguồn thực nghiệm. Chủ dự án đã chốt "không ban hành Thiên Luật từ Tầng 1. Không tự cấp Kim Đan+." Biến chúng thành điều kiện sẽ thưởng cho việc khai mốc thấp hoặc khoe vốn. Hướng thay: nội hàm thế giới (dòng B), kiểm bằng người đọc lạnh xem có hiểu nhầm thành lời hứa "mạnh gấp mười" không.

### KN-02 · Lớp nhận rủi ro bằng luật máy làm hàng rào an toàn duy nhất
Tri thức: luật máy một mình bắt 28/40 câu nguy hiểm nói rõ và 9/40 câu nói bóng gió trên đề chưa ai xem (TT-KM-006). Chạy bộ soát lời nói ở HSCH-01 cũng cho thấy luật từ khóa tiếng Việt báo nhầm nặng ("nhờ"). Không đưa vào sản phẩm khi chưa có lượt nghe bắt buộc cho mọi đoạn chữ dài; khi chưa có, Thiên Cơ không đưa lời khuyên về sức khỏe, tiền lớn hay an toàn. Đề 590 câu có khóa đáp án là tài sản cần giữ.
