# Phản biện độc lập · Sơn Hà Cảm Ứng · V2 (ứng viên nghiên cứu)
**Phán quyết:** V2 tạo bước tiến về sinh mệnh và hệ quả trong thế giới so với R2, đặc biệt có đường đi thật thay đổi, nhưng **chưa đủ sức thuyết phục để công nhận Thiên Uy/động lực/chiều sâu đã đạt Chuẩn Nghệ Nhân**. Đề nghị bảo lưu bản nghiên cứu chơi được, không gọi là nghiệm thu của Vương. Đây là nhận định AI, không phải dữ liệu người chơi thật.

## Phạm vi và phương pháp
- Đọc brief 338 dòng, PR #69 head a0b7b1d, tự thử lại R2: Chromium 158 Linux, 1366×768 và 1920×1080, hồ sơ nhân vật giả, WASD/click/nhả phím/reload, 0 lỗi page/HTTP.
- Phản biện mù V1 trước khi đọc lý giải thiết kế. V1 quá tiết chế, mắt và cảnh không khác R2 đủ rõ; yêu cầu sửa (INITIAL-REVIEW.md). V2 đã sửa mắt/đầu/mang, tương phản môi trường, dấu vết, HUD, debug, route.
- Bản candidate V2 builder thông báo khóa: 351 file trong final-manifest.txt, SHA-256 danh sách 51b0c7438035e4afa1c8e2bcf8d351446aebb0df7e1dd91bfa86cd429489ae0d. Kiểm từng file trên dist không sai. Không sửa mã nguồn; máy cloud Linux, Chromium 158, không Windows vật lý, không hồ sơ thật, không Meshy.
- Chụp ở camera mặc định, ngày/clear (đối chiếu t5/18/33/40/60/100); screenshot cố định chỉ để so trạng thái; demo liên tục mặc định thời gian địa phương (ban đêm) t5→100 có kiểm tra chuyển động tại 14/43s. Không đánh đồng ảnh tĩnh với cảm nhận người thật.

## Điểm mới và điểm còn yếu
- So ảnh V2 1366/1920: t33 đám tối hướng từ khu đầu Kiếp Thú, sương dồn ở chân núi và làng; t40 đầu hạ rõ, đồng tử và mắt rộng hơn. Không rung/chớp đỏ/phô trương. Nhãn demo và test đọc ở hai cỡ. Nền R2 vẫn rất có bản sắc.
- Vẫn còn nhược điểm chính: tại t5 mắt đang mở như R2; t40 giống sinh linh chỉnh ánh nhìn và cúi đầu hơn là một lần Khai Mục có sức áp bách. Không thấy dân làng buộc phải phản ứng một cách đọc rõ ở tỉ lệ normal; dữ liệu hành vi có nhưng ý nghĩa không tự hiển hiện như mong muốn.
- Bụi và đá mới ở gần cầu thực sự có, nhưng so crop cùng vị trí seed (scar-comparison.jpg) phần lớn khu cản chìm trong cây và mái sạp, dấu sau dọn rất khó thấy nếu không nhìn kỹ. Không nên gọi dấu vết mỹ thuật đã mạnh chỉ vì đã có thông số hoặc cản đường.
- Cảm nhận AI: khí tức V2 mạnh hơn R2, nhưng không đến mức thúc đẩy tôi nhất định phải làm gì hoặc nhìn ra cảnh giới mới. Không tự chấm đạt động lực hay khai mở nhận thức.

## Kỹ thuật đã kiểm chứng độc lập
1. Native 1366 và 1920: 0 JS errors, 0 failed HTTP/asset; bốn WASD đổi vị trí, nhả phím giữ tọa độ; camera Ngắm cảnh/thoát; click Canvas 1920 từ (13.876,15.802) tới (10.020,10.249). Save chính trước/sau reload giống nhau ở cả hai cỡ. Lượt 1366 click đầu tiên đi rất ngắn do vị trí gần vật cản; mouse route chi tiết ở 1920 chứng minh được.
2. Natural Date.now khóa epoch+40s, chỉ ?sonha-debug=1, không test/demo override: task/grant 0/0 → 1/0 → 1/1 → reload 1/1 bằng UI Ghi nhanh/Hoàn thành. Event t40/cycle0 giữ nguyên, không phát sinh key Kiếp Thú/Sơn Hà. Sau tăng đồng hồ tới epoch+245s: cycle1,t5, oldTrace=true,newTrace=false, nhiệm vụ và grant giữ nguyên. 0 JS errors.
3. Route Canvas 1920, seed giả (6.0,14.45), một click cùng đích (4.1,14.45): t5 tới (4.068,14.444); t40/t60 đi vòng (mẫu trung gian lần lượt 4.673,13.606 / 4.489,13.862) và cùng đích; t100 lại tới đích không cản. Click ngay tâm đá t40 có thông báo, chỉ trượt nhỏ giữ ngoài radius .82. Egress từ (5.15,14.45) click thoát tới (5.882,13.633), phím W thoát tới (4.106,12.939), không bị nhốt. 0 JS errors. Đây là tương tác Canvas native, không gọi route/move hàm để giả lập.
4. NPC debug: t18 thợ rèn prepare, thương nhân shelter, trưởng làng alert, người giữ đèn still; t33/40 listen/shelter/observe/still; t60 thợ rèn walk clear-road, trưởng làng inspect; t100 return-forge/return-hall. Từng nhân vật hành động khác nhau, có dấu chuyển trạng thái, nhưng tác dụng cảm xúc chưa có người chơi thật.
5. Demo liên tục không reload, mặc định Đêm trăng 1366: 11 mẫu t5.04→100.00s, ordinary→premonition→inhale→opening→impact→aftermath→recovery; native phím A ở 14s đi (11.5,13.5)→(8.168,16.832), phím D ở 43s quay về (11.5,13.5), trong lúc event chạy. Block xuất hiện 38/43/50/65, bỏ block 85/100 vẫn còn trace. 0 JS errors. Ở ban đêm đồng tử rất khó thấy; bụi sáng nhẹ gần cầu có thể nhận ra. Cảm nhận AI chưa đạt áp bách.
6. Audio Cài đặt: mặc định mute=true/0 AudioContext, bấm Bật mới có context running, chọn nền thiên nhiên chạy, tắt âm => suspended/mute=true. 0 errors. Đây là kiểm quyền lựa chọn âm thanh, không phải đánh giá chất lượng âm thanh nghe thật.

## 12 tiêu chí (phạm vi ứng viên, không thay quyền nghiệm thu)
| Tiêu chí | Đánh giá độc lập |
|---|---|
| Thần hình | Kế thừa R2 tạm đạt trước đó; V2 giữ bản sắc, không suy giảm rõ |
| Sinh mệnh | Tiến bộ (đầu/mang/mắt); tạm có bằng chứng, chưa trọng lượng xuất sắc |
| Thiên uy | Chưa đạt cảm nhận mục tiêu về áp bách |
| Tương phản | Có cải thiện về chuyển động, ánh sáng; tỉ lệ đối lập vẫn dựa nhiều vào R2 |
| Tác động môi trường | Có nguyên nhân/nhịp liên kết và thay đổi nhìn thấy; cần đọc mạnh hơn |
| Tác động gameplay | Đạt bằng chứng kỹ thuật hẹp: chặn, đi vòng, thoát, mở lại |
| Thế giới sống | Có nhiều vai trò và phản ứng khác nhau; chưa dễ nhận ra ý nghĩa ở normal |
| Động lực | Chưa chứng minh, AI chưa thấy đủ động lực trưởng thành |
| Chiều sâu | Có quy luật theo clock và chọn phản ứng không cùng một hướng; còn đơn giản/lặp, chưa mở nhận thức |
| Hậu quả | Có cản thật, dấu vết sau dọn và chu kỳ sau; đọc thị giác còn yếu |
| Mỹ thuật | Hình tĩnh R2 đẹp, V2 thống nhất palette/không phô; cảnh sự kiện chưa xuất sắc |
| Kỹ thuật | Pass các ca tương tác đã thử cloud Chromium; không tuyên bố FPS chuẩn, không Windows vật lý |

## Bằng chứng
- final-manifest.txt, final-review/report.json + ảnh normal/scenic từng phase hai cỡ; final-review/compare1920.jpg.
- final-clock/clock-report.json + next-cycle-old-trace.png.
- final-route/route-report.json + ảnh trước/sau, scar-comparison.jpg.
- final-audio/audio-report.json.
- final-demo/demo-report.json + 11 ảnh liên tục; demo-night-contact.jpg. Hoàn tất.
- Script độc lập: sonha_independent.py, clock_invariance.py, route.py, audio_preference.py, demo.py. Không cần dùng dữ liệu thật.
