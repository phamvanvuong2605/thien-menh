# THIÊN MỆNH — Cổng chất lượng và quy trình tự hoàn thiện
Ngày 15/12/2026 · Đề xuất vận hành theo chỉ đạo của chủ dự án · Chưa nghiệm thu, không thay thế GAME_VISION.md.

## 1. Vấn đề cần giải quyết
Chủ dự án yêu cầu chấm dứt tình trạng nguyên mẫu hoạt động nhưng thiếu chất lượng nghệ thuật, trải nghiệm hoặc khả năng đưa vào sản phẩm; AI nhận ra thiếu sót mà vẫn chuyển sang chờ nghiệm thu. Không đo thành công bằng số nghiên cứu, số tài sản, số vòng chỉnh sửa hoặc lượng tài nguyên đã tiêu hao.

Tài liệu này điều chỉnh phương pháp làm việc, không tự quyết định cơ chế, cốt truyện, kiến trúc render, dữ liệu hay tài sản chính thức. Giữ nguyên mọi kết quả đã nghiệm thu, các mốc nghiên cứu và các câu hỏi mở. Theo GAME_VISION.md, la bàn sản phẩm là Thú vị — Hữu ích — Có chiều sâu; bốn giá trị trải nghiệm ngang hàng là Trưởng thành — Khám phá — Đồng hành — Chiêm nghiệm. Hai bài kiểm tra bắt buộc của tầm nhìn áp dụng cho sản phẩm/lát cắt phù hợp, không ép mọi tài sản riêng lẻ phải thực hiện cả hai.

## 2. Một nhiệm vụ, một kết quả có thể bác bỏ
Trước khi xây dựng, lập bản hợp đồng chất lượng ngắn:
- Vấn đề người chơi gặp phải, không phải danh sách tính năng.
- Trải nghiệm đích và bằng chứng cho thấy đã đạt; nêu cả trường hợp thất bại.
- Bản đang chơi làm mốc A; tác phẩm mỹ thuật tốt nhất phù hợp làm mốc B; ứng viên làm mốc C. Khóa phiên bản, camera, thiết bị và kịch bản khi cần đối chứng.
- Phạm vi áp dụng thực tế, tài nguyên được cấp, vùng cấm và các câu hỏi mở.
- Chọn một trở ngại quyết định để tập trung; không mở rộng đề tài chỉ vì phương pháp cũ khó.

Không hạ chuẩn đích sau khi nhìn thấy kết quả. Nếu mục tiêu sai, ghi rõ lý do và đề xuất đổi hướng; quyết định sản phẩm quan trọng vẫn thuộc chủ dự án.

## 3. Cổng bằng chứng
Mỗi cổng có trạng thái Đạt nội bộ / Chưa đạt / Chưa kiểm chứng / Không áp dụng (có lý do). Không lấy điểm trung bình bù trừ lỗi trọng yếu.

| Cổng | Câu hỏi quyết định | Bằng chứng tối thiểu |
| --- | --- | --- |
| Q0 — Đúng vấn đề | Có giải quyết một trở ngại thật của người chơi? | Kịch bản trước/sau; mục tiêu và đối chứng xác định trước. |
| Q1 — Bản sắc | Nếu bỏ tên, chữ và trang trí tiên hiệp, thành quả có còn mang logic riêng của thế giới? | Phân tích hình tượng, quy luật, ý nghĩa; đối chứng phương án phổ thông. |
| Q2 — Chất lượng cảm nhận | Có giữ hoặc nâng chuẩn của tác phẩm tốt nhất phù hợp khi trải nghiệm ở góc nhìn thực tế? | Ảnh/video cùng điều kiện; cảnh bình thường, cận cảnh, chuyển động; ghi cụ thể khuyết điểm. Với âm thanh, nghe cùng mức âm lượng; với gameplay, chơi luồng hoàn chỉnh. |
| Q3 — Sinh mệnh và điều khiển | Thế giới/nhân vật phản hồi nhất quán; người chơi có lý do tự nguyện tương tác? | Thao tác thật, các tình huống ngắt/chuyển trạng thái và lặp lại; phân biệt quan sát với suy đoán cảm nhận. |
| Q4 — Khả năng tích hợp | Có đường đưa vào hệ thống hiện hữu, không phải demo độc lập không thể tái sử dụng? | Một lát cắt chạy với API/định dạng tài sản/runtime đại diện của sản phẩm; chứng minh tương thích hoặc nêu rõ phần chưa kiểm chứng. |
| Q5 — An toàn và hồi quy | Thành quả có làm hỏng thứ đang tốt? | Test phù hợp; bản lưu giả lập; build; trình duyệt desktop/mobile, tải lại, hiệu năng, giảm chuyển động; ghi môi trường và giới hạn thiết bị. |
| Q6 — Phản biện | Một người đánh giá không xây dựng ứng viên có tìm được lỗi chặn nghiệm thu? | Hồ sơ đối chứng, phản biện riêng, quyết định sửa/đổi phương pháp và kiểm tra lại. Nếu không có người/phiên độc lập, ghi Chưa kiểm chứng; tự phản biện không được gọi là độc lập. |

Q2 không thể đạt chỉ bằng FPS, số tam giác, số khung hình hoặc hình ảnh quảng cáo. Q4 không thể đạt chỉ bằng một sơ đồ tích hợp. Q3 không thể kết luận người chơi thích chỉ từ một bài test logic. Nghiên cứu thuần kỹ thuật vẫn có thể là thành quả kỹ thuật đáng bảo lưu, nhưng không được gọi là ứng viên sản phẩm nếu các cổng liên quan còn thiếu.

## 4. Vòng làm việc tự chủ
1. Tái hiện hiện trạng và khóa đối chứng.
2. Xác định nguyên nhân, cân nhắc ít nhất hai hướng thực sự khác nhau khi vấn đề còn bất định.
3. Thử nghiệm có mục đích trong nhánh/phòng cô lập; lưu mã và tài sản có thể tái lập.
4. Tự chơi/quan sát kết quả thực, không dùng mô tả thay bằng chứng. Đánh giá theo cổng.
5. Với lỗi trọng yếu: sửa nguyên nhân, kiểm tra lại cổng liên quan; nếu hai vòng liên tiếp không cải thiện lỗi trọng yếu, xem lại giả thuyết hoặc đổi phương pháp, không tiếp tục chỉnh thông số mù quáng.
6. Mời phản biện độc lập khi khả dụng, ghi nhận bất đồng bằng bằng chứng, rồi tái kiểm chứng.
7. Chỉ trình ứng viên khi các cổng áp dụng đạt nội bộ và không có lỗi chặn đã biết. Chủ dự án vẫn là người nghiệm thu duy nhất.

Không có yêu cầu số vòng tối thiểu cứng nhắc và không có nghĩa vụ tiêu hết ngân sách. Tăng chiều sâu suy luận không phải tăng độ dài báo cáo. Không hứa chạy vô hạn, không dùng tài nguyên vượt quyền đã cấp. Khi môi trường/hạn mức/khả năng kỹ thuật chặn tiến trình, bảo lưu mốc tốt nhất, ghi rõ giới hạn và phép thử tiếp theo; không gán trạng thái hoàn thành.

## 5. Trạng thái và quyền quyết định
- Đang nghiên cứu: còn giả thuyết hoặc lỗi cần xử lý.
- Bảo lưu kỹ thuật: đã chứng minh một năng lực cụ thể, chưa chứng minh chất lượng sản phẩm.
- Chạm giới hạn: ghi nguyên nhân, phương pháp đã thử, bằng chứng, phần còn thiếu, nguồn lực cần thêm hoặc lý do đổi hướng. Không phải yêu cầu nghiệm thu.
- Ứng viên nghiệm thu: đủ bằng chứng cho các cổng áp dụng, không có lỗi chặn đã biết; chỉ còn lựa chọn nghệ thuật/sản phẩm của chủ dự án.
- Đã nghiệm thu: chỉ khi chủ dự án xác nhận.

Max/Astra/ChatGPT có thể phân vai sáng tạo, kỹ thuật, đánh giá và phản biện chéo, nhưng không giả định phiên khác đã nhận chỉ đạo hoặc thực hiện công việc. Chỉ ghi phản biện của phiên khác khi thực sự có phản hồi. Mỗi phiên tự đọc tài liệu và bàn giao bằng mốc Git, tệp, đường dẫn trải nghiệm, trạng thái cổng và lỗi còn tồn tại.

## 6. Phép thử đầu tiên — chuyển hóa Phá Giới / Thăng Hoa thành năng lực dùng được
Đề xuất áp dụng trước cho nghiên cứu đồ họa đang diễn ra, không mở dự án sáng tạo mới. Bảo toàn Phá Giới và mọi tài sản hiện có. Không mặc định full 3D, 2.5D hay một phương pháp lai là đích.

**Đối chứng:** A = cảnh/nhân vật hiện hành và bản kỹ thuật Phá Giới có thể tái hiện; B = tác phẩm hội họa Thiên Mệnh tốt nhất tương ứng về phong cảnh/nhân vật; C = ứng viên Thăng Hoa. Ghi mốc và nguồn cụ thể sau khi thu thập; không tự nhận B đã được chọn. Dùng cùng đường đi, camera, tỷ lệ nhân vật, thời điểm ánh sáng và độ phân giải khi so sánh A/C. B là chuẩn cảm nhận, không dùng ảnh tĩnh để tuyên bố chuyển động đã đạt.

**Kịch bản bắt buộc:** đứng ngắm; di chuyển theo đường; dừng và quay đầu; tiếp xúc mặt cầu/địa hình; khuất sau vật thể; quan sát gần mặt/tóc/tà áo; trở lại góc chơi; kiểm tra bóng tiếp xúc, chuyển động vải và sự thống nhất ánh sáng. Ghi các lỗi trượt chân, biến dạng, cắt lớp, đường viền và cảm giác tài sản ghép rời. Không dùng lớp hội họa đẹp chỉ để che lỗi hình học khi người chơi thao tác.

**Ba hướng có thể đối chứng:** 2.5D hội họa với atlas/rig nhất quán; hình học 3D chịu trách nhiệm tiếp xúc và chiều sâu kết hợp lớp hội họa theo camera; 3D phong cách hóa nếu thật sự duy trì chất lượng hình tượng. Không bắt buộc thực hiện cả ba nếu có bằng chứng bác bỏ sớm. Chọn theo chất lượng đích, không chọn vì đã mua công cụ.

**Phép thử chuyển giao:** sau khi chọn phương pháp, dùng lại nó cho một góc nhỏ của Thôn Khởi Nguyên với một nhân vật hiện hữu trên bản sao cô lập. Giữ điều khiển, điểm tương tác, tọa độ/va chạm và dữ liệu giả lập; kiểm tra chu trình mở cảnh, di chuyển, tương tác, rời và trở lại. Đối chiếu với runtime JS/Canvas hiện có; nếu cần renderer khác, chứng minh đường nối bằng bản chạy cô lập trước khi đề xuất đổi kiến trúc. Kiểm tra ngân sách tải, bộ nhớ/khung hình trên cùng môi trường, khả năng sản xuất thêm tài sản cùng phong cách và nguồn/giấy phép. Chưa đo được thiết bị thật thì ghi rõ. Không sửa main hoặc dữ liệu thật.

**Chặn nghiệm thu:** chất lượng hội họa giảm ở góc chơi, Thanh Vân thiếu khí chất hoặc sai hình thể nghiêm trọng, chuyển động/che khuất/tiếp xúc sai rõ rệt, chưa có bằng chứng áp dụng ngoài cảnh riêng, hồi quy kỹ thuật trọng yếu, hoặc thiếu phản biện độc lập. Nếu các cổng chưa đạt, tiếp tục xử lý hoặc báo cáo giới hạn có bằng chứng, không yêu cầu chủ dự án kiểm duyệt bản biết trước là chưa đạt.

## 7. Hồ sơ bàn giao gọn
- Mục tiêu đã khóa và SHA/mốc đối chứng; bản chạy có thể mở.
- Bảng cổng: trạng thái, bằng chứng, lỗi còn tồn tại, quyết định xử lý.
- Ảnh/video đối chứng cùng điều kiện; phạm vi kiểm thử và môi trường; chi phí thực tế.
- Tài sản/mã có thể tái lập, nguồn và giấy phép, đường tích hợp/hoàn nguyên.
- Kết luận: Đang nghiên cứu / Bảo lưu kỹ thuật / Chạm giới hạn / Ứng viên nghiệm thu. Không tự nhận Đã nghiệm thu.

## 8. Nguồn và phạm vi của tài liệu
Đối chiếu GAME_VISION.md, PROJECT_RULES.md, PROJECT_STATE.md, ART_DIRECTION.md, ROADMAP.md và AGENTS.md trên main ngày 15/12/2026. Các tài liệu này xác nhận nền tảng Web JS/Canvas, bảo vệ bản lưu, kiểm thử trình duyệt, trọng tâm Thôn Khởi Nguyên/Thanh Trúc Lâm và quyền nghiệm thu của chủ dự án. Chưa trực tiếp chạy các bản Phá Giới/Thăng Hoa trong phiên lập tài liệu này; không có kết luận chất lượng mới về chúng. Phép thử ở mục 6 là đề xuất ưu tiên, không phải kết quả đã thực hiện hay phê duyệt đổi renderer.
