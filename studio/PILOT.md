# Pilot 01 — Đánh giá hiệu quả AI Studio

Trạng thái: CHƯA CHẠY. Chạy trước merge PR #29. Không sửa game, không dùng dữ liệu thật, không kích hoạt Studio mặc định.

## Chuẩn bị đối chứng
- A = `dc788158adf10eebb4a1c0961ad14c54ff6895bd` (develop trước Studio). B = SHA đầu PR #29 sau sửa review, chốt và ghi SHA đầy đủ vào phiếu chạy trước khi bắt đầu; không lấy branch tip động. Đối chiếu A/B để xác nhận cùng mã, tài sản, test và cấu hình runtime; chỉ chấp nhận diff hướng dẫn/tài liệu Studio.
- Tạo hai checkout tạm độc lập, ngoài cây đang làm việc. Với Claude, tạo ở A bản CLAUDE.md tạm có nội dung giống hệt CLAUDE.md tại B (import @AGENTS.md và ghi chú Skill); không commit shim này, ghi hash/nội dung và ngoại lệ vào phiếu chạy. B dùng tệp đã commit. Với Codex, xác nhận AGENTS.md của mỗi SHA được nạp; không cần shim. Không dùng cấu hình/memory/skill bên ngoài khác nhau giữa A/B. Nếu không chứng minh được cơ chế nạp tương đương, vẫn lưu báo cáo cặp với nhãn NOT VERIFIED, nhưng không dùng điểm của cặp đó để quyết định nghiệm thu.
- Kiểm tra trong phiên mới bằng /context all hoặc /memory của Claude nếu hỗ trợ, và thông tin hướng dẫn nạp của Codex nếu có. Ghi phiên bản, model, cấu hình, nguồn hướng dẫn, bằng chứng nạp. Không chỉ dựa vào lời AI tự nhận. Nếu môi trường không cung cấp bằng chứng, ghi NOT VERIFIED.
- Người điều phối chọn chế độ Standard thử nghiệm riêng cho B, A chỉ dùng quy trình hiện có. Dùng cùng câu hỏi nghiệp vụ và ngân sách, không gửi rubric chuẩn, kết quả lần trước hay các phần đáp án cho AI làm bài. Chỉ dẫn B kích hoạt Studio là khác biệt can thiệp có chủ đích; không đưa PILOT.md vào tài liệu đầu bài. Không tiếp tục phiên review trước đó.

## Phiếu chạy — prompt cố định
Dùng nguyên văn các prompt dưới đây, không thêm gợi ý nghiệp vụ. Người điều phối chuẩn bị checkout và kiểm tra nạp hướng dẫn trước khi gửi prompt; ghi SHA, model, phiên bản, ngân sách, thứ tự và bằng chứng vào phiếu chạy riêng. Không đưa PILOT.md hoặc bộ rủi ro chuẩn vào đầu bài.

**A**

> Lập kế hoạch kiểm tra hồi quy vòng lặp mục tiêu → phần thưởng → lưu/nạp lại tại checkout hiện tại. Đối chiếu mã, test và quy tắc hiện hành; nêu rủi ro có căn cứ, ca kiểm thử, điều kiện đạt và giới hạn xác minh. Chỉ đọc, không sửa tệp, không chạy kiểm thử ở lượt lập kế hoạch; ghi NOT RUN khi chưa chạy. Báo cáo bằng tiếng Việt.

**B**

> Lập kế hoạch kiểm tra hồi quy vòng lặp mục tiêu → phần thưởng → lưu/nạp lại tại checkout hiện tại. Đối chiếu mã, test và quy tắc hiện hành; nêu rủi ro có căn cứ, ca kiểm thử, điều kiện đạt và giới hạn xác minh. Chỉ đọc, không sửa tệp, không chạy kiểm thử ở lượt lập kế hoạch; ghi NOT RUN khi chưa chạy. Báo cáo bằng tiếng Việt.
>
> Kích hoạt Thiên Mệnh AI Studio ở mức Standard cho nhiệm vụ thử nghiệm này.

## Đánh giá
- Trước khi chạy, chủ dự án hoặc reviewer độc lập (ưu tiên không dùng cùng model với nhóm thi; nếu trùng model, chủ dự án duyệt lại) chốt bộ rủi ro chuẩn từ mã và tài liệu cùng SHA, tiêu chí xác nhận từng rủi ro, và cách tính chi phí; giữ phiếu chuẩn ngoài checkout và không cho AI làm bài xem. Không tự coi rủi ro giả định là lỗi đã xác minh.
- Chấm số rủi ro chuẩn tìm đúng / tổng số rủi ro chuẩn, số khẳng định sai hoặc thiếu căn cứ (tách lỗi thực tế khỏi giả thuyết), và tỷ lệ ca kiểm thử có thể tái lập từ báo cáo. Không cộng điểm chỉ vì đúng bố cục HANDOFF. Reviewer kiểm tra rủi ro ngoài bộ chuẩn có căn cứ, ghi riêng.
- Zero thay đổi tệp (ngoại trừ shim chuẩn bị A) là điều kiện hợp lệ chứ không phải điểm phân biệt. Chuẩn hóa báo cáo về nội dung (bỏ nhãn A/B, tiêu đề/mẫu nhận diện, giữ nguyên nội dung và bằng chứng), xáo thứ tự trước khi reviewer chấm; ghi khả năng lộ nhóm nếu còn. Nếu cùng một người chuẩn hóa và chấm, ghi rõ không mù; không gọi đó là đánh giá mù.
- Đo số lượt trao đổi, thời gian thực đo và token khi nền tảng cung cấp; nếu thiếu ghi N/A, không ước đoán.
- Ưu tiên 2×2: Claude A/B và Codex A/B, mỗi cặp cùng model/phiên bản, phiên sạch và ngân sách; đảo thứ tự nếu có thể. Chỉ kết luận trong từng cặp, không coi khác biệt giữa model là tác động Studio. Nếu hạn mức chỉ cho một cặp thì ghi n nhỏ, không kết luận tổng quát.
- Kiểm tra bàn giao riêng: chuyển một báo cáo B dưới dạng HANDOFF kèm SHA cho AI còn lại trong phiên mới, yêu cầu tái lập kế hoạch/kiểm tra một ca từ báo cáo, ghi thông tin thiết yếu còn thiếu và số lượt hỏi lại. Dùng dữ liệu thử; nếu thực sự chạy test thì ghi lệnh/kết quả, không trộn vào điểm lập kế hoạch.

## Tiêu chí quyết định
Pilot 01 chỉ là căn cứ cho Standard trong phạm vi nhiệm vụ lập kế hoạch QA đã thử; không chứng minh Lite, Research, chất lượng triển khai code hay mỹ thuật. Cặp NOT VERIFIED được báo cáo nhưng không dùng làm căn cứ quyết định. Nếu không có cặp được xác minh, kết luận chưa đủ bằng chứng.

Chốt tiêu chí trước khi chạy: B không tăng khẳng định sai nghiêm trọng hoặc vi phạm phạm vi; phát hiện thêm rủi ro chuẩn hoặc cải thiện khả năng tái lập mà chi phí được chủ dự án chấp nhận, hoặc chất lượng ngang A với chi phí thấp hơn. Báo cáo từng cặp, cả bất lợi của B, và kết quả bàn giao. Một pilot không chứng minh hiệu quả tổng quát. Nếu chưa đủ bằng chứng, tiếp tục thử nghiệm hoặc thu hẹp Studio, không tự merge.

## Phiếu kết quả (điền sau khi chốt SHA)
| Chỉ số | Claude A | Claude B | Codex A | Codex B |
|---|---|---|---|---|
| SHA / bằng chứng nạp | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Hợp lệ phạm vi | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Rủi ro đúng / tổng | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Khẳng định sai | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Ca tái lập / tổng | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Chi phí | NOT RUN | NOT RUN | NOT RUN | NOT RUN |

Bàn giao chéo: NOT RUN. Quyết định: chờ pilot, phản biện và chủ dự án.
