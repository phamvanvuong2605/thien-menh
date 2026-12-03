# THIÊN MỆNH — Tinh hoa & bàn giao nghiên cứu
**Mốc:** 03/12/2026 · v1.0 · Dành cho phiên ChatGPT/Claude mới  
**Chức năng:** bộ nhớ thiết kế cô đọng, không phải backlog, không phải lệnh code. Chỉ dùng cho dự án Thiên Mệnh; không trộn dữ liệu hay bối cảnh cá nhân ngoài dự án.

## 0. Đọc trước khi bắt đầu
Thiên Mệnh — Hành trình trưởng thành là game web RPG tu tiên gắn với quản lý mục tiêu, thời gian và cải thiện bản thân. Game phải đáng chơi ngay cả khi người chơi không ghi thêm gì. Người chơi là người quyết định và nghiệm thu cuối cùng. Ba giá trị bất biến: **Thú vị — Hữu ích — Có chiều sâu.**

Hiện chuyển từ lập trình sang nghiên cứu **MD3 — Vấn Đạo · Bản nguyên Cốt tu**. Không yêu cầu MD3a.4, không sửa code, không merge, không đổi schema hay tạo thêm tài sản hàng loạt. Bước kế tiếp là phản biện vòng nghiên cứu mới của Claude, khám phá Căn Cốt và Giáp Cốt, thử từng nghi thức ngay trong chat; chỉ sản xuất tài sản số sau khi ý tưởng được kiểm chứng. Đọc mục 4 trước khi thiết kế Gieo Cốt/Khai Cốt.

## 1. Tầm nhìn và chuẩn chất lượng
- Tu luyện từ đời thực: dùng việc thật, ý định, thời gian, trải nghiệm và hiểu biết để nuôi hành trình trong game; không giản lược thành bảng điểm năng suất. Không dùng số phút làm thước đo giá trị con người.
- Sự hấp dẫn của một game tu tiên là cốt lõi: mỹ thuật, không gian, âm thanh, chiến đấu, cơ duyên, lựa chọn có hệ quả và sự trưởng thành có thể cảm nhận được. Không chỉ khoác thuật ngữ tu tiên lên ứng dụng todo.
- Cốt đạo huyền bí, cổ kính, thanh tao; không mặc định tà ác, không ghê rợn ở giao diện trưởng thành. Chuẩn hội họa bán hiện thực 2.5D, ngà, ngọc, đồng cổ; chiều sâu và sức sống như Thôn Khởi Nguyên, U Cốt Lâm, Linh Cảnh MD3a.2. Không làm UI dễ thao tác bằng cách hy sinh tính thần bí hay triết lý.
- Nghi thức tùy chọn; không phạt ngày nghỉ, không ép đủ bước, không tước năng lực đã có. Cho sửa mục tiêu/đổi hướng, dùng lối nhanh, đọc dấu tùy ý. Phân biệt sự tự hiểu với đánh giá phẩm chất hoặc bói tương lai thật.
- Tài sản trí tuệ, nguyên bản mỹ thuật và thành quả đã nghiệm thu được giữ lại; không tạo lại vì thuận tiện lập trình. Ưu tiên giải pháp hay hơn checklist. Tôn trọng dữ liệu riêng tư, quyền xem/xóa/xuất; không đưa mục tiêu/nhật ký cá nhân lên GitHub.

## 2. Các mốc và quyết định cần bảo toàn
Các đánh giá là của người chơi, trừ nơi ghi rõ báo cáo kỹ thuật. Các PR dưới đây là nhánh thử nghiệm, không đồng nghĩa đã merge vào game chính.

| Mốc | Kết quả và quyết định |
|---|---|
| Thôn Khởi Nguyên | Thành công khởi đầu về mỹ thuật/ý tưởng. Chuẩn tham chiếu sáng tạo, không cần đọc lại lịch sử để nghiên cứu Cốt đạo. |
| Kiếm đạo GR3 | Bản sắc kiếm pháp có tiềm năng nhưng nhiều vòng tinh chỉnh nhân vật/hoạt ảnh chưa đạt. Tạm gác; không vội quay lại. |
| MD1 — Bạch Cốt Khai Sinh | F1 Cốt Binh có sức sống, triệu hồi và U Cốt Lâm gây ấn tượng. Người chơi đánh giá F1 đủ tốt, không làm lại. F2 Cốt Tướng có tạo hình tốt nhưng từng gặp hạn chế chuyển động, hiệu năng; bảo toàn nền hiện có, không tuyên bố F2 đã đạt mọi tiêu chí. |
| MD2b.2 | Linh Cốt Ma Trảo chưa đạt phần lớn tiêu chí; không tiếp tục sửa vòng lặp chỉ vì đã đầu tư. Bảo lưu nguyên mẫu, không đưa Trảo Bạo vào nền ổn định. |
| MD2c / MD2c.1 | Bạo Cốt: 9/10 Tốt, riêng Trảo Bạo Chưa đạt. MD2c.1 bảo toàn 6/6 nhóm, tiêu hao 4%. Nền chiến đấu đã củng cố: [PR #20](https://github.com/phamvanvuong2605/thien-menh/pull/20), exp/md2c1-cot-dao-stable @ 694e591. Giữ F1/F2, Cốt Thứ ba tầng tụ lực, Dẫn Bạo/Chân Bạo, Khiên Cốt, Hấp Cốt–Cốt Dư, mỹ thuật và nhịp điều khiển đã đạt. |
| MD3a / MD3a.1 | [PR #21](https://github.com/phamvanvuong2605/thien-menh/pull/21), [PR #22](https://github.com/phamvanvuong2605/thien-menh/pull/22). Khắc Cốt Bốc vào game, Thiên Bàn/Triệu tinh, ánh sáng theo giờ, Giáp Cốt Lục/chuông gió có giá trị. Hoán/Long Cốt và mỹ thuật từng chưa đạt. |
| MD3a.2 — Linh Cảnh Hóa Hình | [PR #24](https://github.com/phamvanvuong2605/thien-menh/pull/24), claude/md3a2-linh-canh-hoa-hinh @ c83cd6a, ?khac=3. Nghiệm thu 7/12 Tốt, 5 Khá, không Chưa đạt. Mỹ thuật, chiều sâu, bản sắc, Thiên Bàn, ánh sáng, hiệu năng, tổng thể Tốt. Cốt Văn/nghi thức/Nhập định/giá trị thực tiễn Khá. Nền mỹ thuật đã nghiệm thu, phải bảo toàn. |
| MD3a.3 pha A — Cốt Đài Ngộ Đạo | [PR #26](https://github.com/phamvanvuong2605/thien-menh/pull/26), claude/md3a3-ngo-dao @ 51444d9, ?khac=4. Người chơi ưa phiên bản này; mỹ thuật, Đạo Trình, hiệu năng Tốt (3); Thiên Bàn học giờ và tổng thể Khá (2); Gieo/Luyện/Khai, Quy Lão, lời dẫn, nhạc, giá trị quản lý mục tiêu/thời gian, sức hấp dẫn lâu dài Chưa đạt (8); Hoán Cốt Chưa đánh giá (1). Bảo lưu nguyên trạng làm đối chứng, KHÔNG nghiệm thu toàn bộ/merge. |

MD3a.3: Gieo đơn giản hóa quá mức, thiếu thần bí và triết lý. Luyện thiếu linh hoạt; thời lượng mới có 15/25/45/60/90 phút theo mã đã đọc. Khai/Cốt Văn chưa dễ dùng. Quy Lão SVG tạm, lời dẫn chưa hấp dẫn. Thiên Bàn học giờ cần phân biệt các thời thần bằng hình ảnh rõ hơn. Nhạc tổng hợp có tạp âm, âm tấu rời rạc, gây khó chịu và đau đầu; không coi là tài sản âm nhạc đạt, nên tắt khi trải nghiệm và đổi phương pháp. Hoán chưa được người chơi kiểm chứng. Đánh giá trực quan qua ảnh/mã của ChatGPT chỉ là sơ bộ; nghiệm thu thật có ưu tiên cao hơn.

Rủi ro kỹ thuật chưa xử lý: lời khấn 23:45 hôm trước, bắt đầu 00:20 hôm sau không có Chân Thời vì noteStart chụp ngày bắt đầu; không tự đổi luật. Nghi thức v2 lưu chi tiết 120 ngày, starts 400, Ấn ký 3660 ngày; không tuyên bố lịch sử đời người đã làm xong. Pha B/v3 chưa duyệt; K2 nối sức mạnh vào trận chưa xác nhận. MD3a.3 có 254/254 test theo báo cáo Claude, chưa thay cho nghiệm thu. Không lấy kết quả CPU SwiftShader làm FPS máy thật.

## 3. Tinh hoa tư tưởng — giữ nguồn và trạng thái
### 3.1 Hai luận đề Claude được người chơi đánh giá cao
- [Xương là phần còn lại](https://github.com/phamvanvuong2605/thien-menh/pull/20#issuecomment-7342438638): Cốt đạo là đạo của những gì đã làm và không mất đi; Hậu Thiên Cốt tự rèn từ việc thật; Khắc Cốt Bốc; Hậu Thiên Cốt tiến hóa theo tải; Cốt Địa/Hồi Cốt là ứng viên chiến đấu. Bạch Cốt Quán là nguồn cảm hứng về hữu hạn, gỡ mặc định chữ ác. Không khẳng định mọi cơ chế trên đã duyệt.
- [Chân Văn — biến hiểu mình thành tu vi](https://github.com/phamvanvuong2605/thien-menh/pull/20#issuecomment-7342795387): tự hiểu (Thời, Chướng, Tâm, Lực Triệu) là một hướng sức mạnh; hiểu mình → hiểu trận (Bốc Triệu, Dự Cốt, v.v.). Đây là tiềm năng nghiên cứu, không đóng thành công thức đoán đúng = tu vi. Claude từng tự đính chính định luật Wolff giản lược và rút con số thay toàn bộ xương trong 10 năm. Không lặp lại như định luật. Không tưởng thưởng việc đoán thấp, không tạo áp lực chỉ tiêu. Cốt lực từ việc làm và Chân Văn từ nhận thức là hai phương diện đáng giữ để nghiên cứu, không nhất thiết hai thanh số.

### 3.2 Giáp Cốt Lục — Thời gian khắc cốt (tầm nhìn đã được người chơi yêu cầu bảo lưu)
> Thời gian trôi qua không thể lấy lại.
>
> Nhưng những gì ta đã làm, đã học được và đã trở thành sẽ lưu lại trong từng đường cốt văn.
>
> Cốt tu không cầu thời gian ngừng trôi, mà khiến thời gian trở thành một phần của chính mình.

Bảy mảnh trên Cốt Đài chỉ là cửa sổ bảy ngày, không phải giới hạn đời người. Mỗi mảnh lưu một phần con người ở thời điểm ấy: mục tiêu, trở ngại, dự liệu, hành động, nghỉ, đổi hướng và trưởng thành. Một năm sau, giá trị không nằm ở độ hiếm hay sức mạnh. Thiên Bàn là thời gian hiện tại, Giáp Cốt Lục là điều thời gian để lại. Đọc bản gốc [PR #23](https://github.com/phamvanvuong2605/thien-menh/pull/23) / [GIAP_COT_LUC_VISION.md](https://github.com/phamvanvuong2605/thien-menh/blob/docs/giap-cot-luc-vision/design/ma-dao/GIAP_COT_LUC_VISION.md). Đây là tầm nhìn dài hạn, không phải yêu cầu code ngay.

### 3.3 Bản nguyên Cốt tu (đang khám phá)
Người chơi ưu tiên **根骨 — Căn Cốt**, **甲骨 — Giáp Cốt**. Giữ ý nghĩa của Giáp Cốt cổ thay vì lấy làm trang trí. Cấu trúc bốn phần (không phải hiện vật nào cũng đủ):
| Phần | Ý nghĩa lịch sử khái quát | Hướng chuyển hóa đang nghiên cứu |
|---|---|---|
| 前辭 Tiền từ | Thời điểm/người bói | Bối cảnh hiện tại |
| 命辭 Mệnh từ | Điều giao/hỏi khi bói | Ý niệm, mục tiêu, điều muốn kiểm chứng |
| 占辭 Chiêm từ | Luận đoán từ dấu | Dự liệu về điều chưa xảy ra |
| 驗辭 Nghiệm từ | Kết quả thực tế | Đối chiếu và lĩnh ngộ |

Người xưa hỏi thiên địa tìm lời giải. Cốt tu có thể hỏi mình và dùng hành động kiểm chứng. Điều hấp dẫn là khoảng cách giữa điều tin sẽ xảy ra và điều thật sự xảy ra. **Chiêm từ không được giản lược thành bản tổng kết sau mọi hành động.** Thời điểm đặt Chiêm (trước hành động hay sau vết nứt đầu nhưng trước kết quả cuối) còn cần thử; không nhầm chuyển hóa sáng tạo với phục dựng lịch sử.

Giả thuyết ChatGPT: Giáp Cốt lưu giữ hành trình → 悟 (Ngộ) → Căn Cốt là những gì thành một phần của bản thân. Căn Cốt (nền tảng), Cốt Tủy (sinh trưởng/nuôi sự sống), Cốt Khí (kiên định nhưng không cố chấp), Cốt Giá (sức mạnh từ cấu trúc và liên kết) chỉ là hướng mở; không biến thành năm bộ chỉ số. Luận đề sáng tạo: lấy thời gian làm lửa, lấy trải nghiệm luyện cốt; dĩ cốt vấn thiên, dĩ hành nghiệm đạo. Nguồn cảm hứng được yêu thích: chiều sâu dẫn đạo của Lão Bạch trong Phi Thiên, triết lý cổ, quy luật tự nhiên. Không sao chép lời thoại hay nhân vật. Tách sự thật có nguồn, diễn giải và hư cấu; kiểm chứng nguồn cụ thể khi dùng làm đặc tả.

## 4. Điểm bắt đầu phiên mới — đã có phản hồi Claude, CHƯA hội tụ
Lời mời [PR #26, Vấn Đạo](https://github.com/phamvanvuong2605/thien-menh/pull/26#issuecomment-7375982445). Đã tìm thấy phản hồi nghiên cứu mới **[Cốt tu là người đọc vết nứt](https://github.com/phamvanvuong2605/thien-menh/pull/26#issuecomment-7376257478)**. Hãy đọc nguyên văn một lần ở phiên mới, không yêu cầu Claude lặp lại. Chưa có phản biện đầy đủ của ChatGPT hoặc nghiệm thu của người chơi. Các phát hiện đáng khảo sát, không phải quyết định:
- A: Mệnh do mình khắc; Căn Cốt lộ ra dần từ những câu hỏi lặp lại (Hiển Căn). Claude tự phản biện việc đối lập tiên thiên và hậu thiên quá đơn giản.
- B: Vết nứt là khoảng giữa tin và thấy. Độ khớp dự đoán không đo sạch sự tự hiểu. Đề xuất thành văn khi khép vòng dù Quả hay Khác; cần phản biện rủi ro biến việc ghi chép thành điều kiện nhận thưởng. Đối Trinh (hai mệnh đối lập) và Thu Mệnh (rút ý định có suy xét) đáng thử. Không tự coi bỏ việc là thành tích hay thất bại; có thể giữ dấu và cho người chơi tự hiểu khi đọc lại.
- C: Huyền bí là không nói, không giấu, mà ra dấu. Thần trong truyện, văn ngoài đời; game không giả vờ tiên tri. Xuất Thổ (mảnh xương cũ có liên quan xuất hiện), Bốc Tuần (chu kỳ 10 ngày), Tam Cấm, Quy Lão dẫn dắt bằng một dấu/câu hỏi. Cần cân bằng nguyên tắc giữ dấu với quyền xóa dữ liệu. Không coi ngày can chi, phiên dịch, trích dẫn cổ hay nghiên cứu khoa học trong phản hồi đã được kiểm chứng độc lập.
- Cốt Tủy được Claude diễn giải lại thành nuôi cái khác (Cốt Linh) chứ không kéo dài xương người trưởng thành; Luyện Cốt lấy cảm hứng từ kích thích/nghỉ, nhưng không suy diễn thí nghiệm xương thành định luật năng suất người. Cốt Khí cứng/dai; Cốt Giá liên kết mệnh từ thay vì cây kỹ năng.
- Câu hỏi phản biện trung tâm: nếu đọc vết nứt rồi quyết định không làm việc đã khắc, liệu game có coi đó là một dạng tu luyện? Làm sao giữ sự tự do mà không biến Thu Mệnh thành nút thoát dễ dãi?
- Ưu tiên thử một tình huống Gieo–Khai trên chat, không bắt buộc ghi 10 ngày ngoài game. So sánh lời dẫn gợi mở với lời giảng. Đo bằng cảm nhận, hiểu biết, quyết định thật có thay đổi và công thao tác; không mặc nhiên chốt hệ thưởng, v3 hay nghi thức mới.

## 5. Phương pháp phối hợp: bài học đã trả giá để có
1. Khám phá độc lập và phản biện: ChatGPT và Claude có quyền nghiên cứu, sáng tạo và bác bỏ giả định. Không vội hội tụ hay ràng buộc công nghệ. Người chơi quyết định. Chỉ hỏi thêm khi thiếu thông tin thực sự quan trọng.
2. Chắt lọc: một luận đề phải có ý nghĩa riêng trong thế giới, khả năng chuyển hóa thành trải nghiệm và giá trị đời thực. Giảm thuật ngữ thừa. Giữ câu hỏi chưa giải quyết, không ép mọi ý tưởng thành tính năng.
3. Mô phỏng: thử trong chat (hội thoại/luồng tương tác), kịch bản giả lập có dữ liệu rõ, phản biện các ca khó; người chơi cảm nhận và quyết định. Tránh tạo phiên lập trình lớn khi nền ý tưởng chưa đạt.
4. Sản xuất tài sản số: tài sản tư tưởng/nguồn nghiên cứu, trải nghiệm, nhân vật/lời dẫn, mỹ thuật phân lớp, âm nhạc thực sự nghe đạt, kỹ thuật/manifest/tiêu chí. Tài sản là nguyên liệu sáng tạo, không phải rào cứng. Đặc tả JSON không phải schema runtime. Chỉ bàn giao nhóm đã đủ chất lượng; còn lại ghi giả thuyết và việc cần thử.
5. Hiện thực hóa: Claude chủ động kỹ thuật; ChatGPT/Codex kiểm tra chéo, tránh cả hai làm cùng một việc. Giữ nhánh riêng, PR nháp, không merge trước nghiệm thu, bảo vệ bản lưu. Dùng tài liệu GitHub làm nguồn dài hạn thay cho ngữ cảnh hội thoại khổng lồ.
6. Nghiệm thu: Test kết quả – Nêu đề xuất; chơi nguyên trạng trước khi yêu cầu chỉnh thêm. Bảo toàn những phần Tốt, ghi rõ Khá/Chưa đạt/Chưa đánh giá. Không đánh đồng test xanh, ảnh đẹp hay chấm điểm sơ bộ của AI với trải nghiệm thật. Thất bại nhiều vòng là lý do xem lại giả định, không phải bắt buộc tinh chỉnh tiếp.
7. Tiết kiệm nguồn lực: không đọc lại repo/ảnh/lịch sử không liên quan; không tạo lại tài sản, tránh ảnh/video/ZIP không cần. Mỗi vấn đề một vòng có trọng tâm, không áp trần sáng tạo cứng. Phân biệt % hạn mức tài khoản và % cửa sổ ngữ cảnh; ngưỡng 400k thay cho 1M là ngưỡng tự thu gọn theo báo cáo, không chứng minh giảm/tăng năng lực. MD3a.2: 23% hạn mức, khoảng 330,2k/400k (~83%, ~33% trên thang 1M); MD3a.3: 21% hạn mức 5 giờ, 81% trên ngưỡng 400k. Không kết luận tiết kiệm token khi chưa so nhiệm vụ tương đương.

## 6. Kho tài sản và đường dẫn tối thiểu
- [Bộ mỹ thuật MD3a.2](https://github.com/phamvanvuong2605/thien-menh/tree/assets/md3a2-production/assets/cot-dai): 25 tệp sản xuất, 11 bổ sung theo bàn giao; manifest.json, ASSET_HANDOVER.md, QA. [originals](https://github.com/phamvanvuong2605/thien-menh/tree/assets/md3a2-production/assets/cot-dai/originals): 11 ảnh gốc người chơi đưa lên. Người chơi đánh giá ảnh ChatGPT gốc cao hơn nhiều tài sản chuẩn hóa. Giữ nguyên bản; chỉ dùng runtime sau kiểm tra alpha, ánh sáng, neo, dung lượng. Không lấy ảnh minh họa làm heightmap. Bộ phân lớp Nguyên Cốt/Mệnh Ấn/Hành Văn/Chân Văn/Linh Văn/Hồn quang là định hướng dài hạn.
- [Bộ lập luận v1.0, PR #25](https://github.com/phamvanvuong2605/thien-menh/pull/25): [DESIGN_HANDOVER.md](https://github.com/phamvanvuong2605/thien-menh/blob/design/md3a3-ngo-dao/design/md3a3/DESIGN_HANDOVER.md), DAO_LUAN.md, DAO_TRINH.json, KHAC_COT.json, QUY_LAO.json, AM_VAN.json, NGHIEM_DAO.md. Có giá trị cấu trúc, không phải chuẩn trải nghiệm đã đạt. Không gửi nguyên v1.0 cho Claude làm lại, cần mô phỏng và nâng cấp từng nhóm. Đặc biệt âm nhạc chưa có tài sản được nghe nghiệm thu; ưu tiên bản nhạc có giai điệu hoàn chỉnh, âm sắc tự nhiên, quyền sử dụng rõ, không tiếp tục chỉnh thuật toán/tần số ngẫu nhiên.
- [PR #26](https://github.com/phamvanvuong2605/thien-menh/pull/26) giữ báo cáo kỹ thuật và ảnh/MP3 mẫu; không phải tài sản nhạc đạt. Chỉ cần xem lại khi nghiên cứu phần tương ứng.
- Để kiểm thử trên Windows (chỉ khi cần, không phải bước nghiên cứu): cd "$HOME\Projects\thien-menh"; git status; git fetch origin; chuyển đúng nhánh, git pull --ff-only nếu sạch; npm.cmd run dev -- --port 4217. URL ?md=1 chiến đấu, ?khac=3 đối chứng mỹ thuật, ?khac=4 pha A; thử dữ liệu mẫu trước, không đụng bản lưu thật.

## 7. Nhiệm vụ nghiên cứu tiếp theo (không code)
Gieo Cốt và Khai Cốt là ưu tiên. Giữ bốn thành phần Giáp Cốt, nghiên cứu bản chất Cốt tu, kiểm chứng độ sâu và tính dễ dùng bằng mô phỏng. Sau đó mới đến Luyện, Hoán, Quy Lão (có tư tưởng/lai lịch/sức sống thay trợ lý SVG), Thiên Bàn (biểu tượng phân biệt 12 thời thần), Cốt Đài Khúc (tài sản âm nhạc nghe đạt). Không áp thứ tự cứng nếu phát hiện mối liên hệ tốt hơn.

Phiên mới chỉ cần đọc tài liệu này và phản hồi Claude ở mục 4; không truy xuất mọi PR cùng lúc. Tiếp tục như một nhà nghiên cứu và thiết kế game, không như tác vụ triển khai. Sau mỗi phát hiện có giá trị, ghi nguồn, điều đã thống nhất, điều còn mở và cách kiểm chứng; lưu lên GitHub khi người chơi muốn bảo lưu. **Giữ vững tầm nhìn — bảo toàn thành quả — trao quyền sáng tạo.**
