# MD3a.3 — Cốt Đài Ngộ Đạo | Tài sản lập luận số v1.0

**Mục đích:** nguyên liệu thiết kế có thể thi công, không phải code runtime. Đọc tệp này trước; chỉ mở tài sản liên quan. Tinh thần: Thú vị — Hữu ích — Có chiều sâu.

Nền đã nghiệm thu: MD3a.2, commit c83cd6a20ae70ab0fc7a0fc63f29458402c885f4, PR #24. Người chơi đánh giá 7 Tốt, 5 Khá, không Chưa đạt; ưu tiên khả năng sử dụng, tùy chỉnh, lời dẫn cuốn hút, nhạc nền. 23% hạn mức; ngữ cảnh 330,2k/400k, không đồng nhất hai chỉ số.

## Bản đồ tài sản
| Tệp | Khi nào đọc |
|---|---|
| [DAO_LUAN.md](DAO_LUAN.md) | Tầm nhìn, nguyên tắc, phạm vi |
| [DAO_TRINH.json](DAO_TRINH.json) | Luồng thao tác, trạng thái, quyền tự do, kịch bản |
| [KHAC_COT.json](KHAC_COT.json) | Dữ liệu → dấu ấn, điều kiện, ca biên |
| [QUY_LAO.json](QUY_LAO.json) | Nhân vật, lời dẫn sử dụng trực tiếp |
| [AM_VAN.json](AM_VAN.json) | Âm nhạc, chuyển trạng thái, điều khiển |
| [NGHIEM_DAO.md](NGHIEM_DAO.md) | Cổng kiểm duyệt và ca nghiệm thu |

JSON dùng ID và nội dung để làm tài liệu tham khảo hoặc seed nội dung sau khi kiểm tra; không phải schema lưu trữ, API hay kiến trúc bắt buộc. Đọc code hiện hành để nối đúng luồng. Không nhập JSON trực tiếp vào bản lưu người chơi.

## Quyết định và phạm vi
- Bảo toàn chất lượng cảnh, Thiên Bàn/Triệu tinh, ánh sáng theo giờ, chuông gió, Cốt Văn, tiến trình và bản lưu. Giữ ?khac=3 (và bản cũ) để đối chứng; đề xuất ?khac=4. Không làm lại tài sản mỹ thuật đã đạt.
- Pha A đề xuất ưu tiên: Đạo Trình linh hoạt, Lời Khấn dựa trên dữ liệu v2, lời dẫn theo ngữ cảnh, kết quả dễ hiểu, tùy chỉnh và thử nhạc. Không đổi schema nghi thức hay bản lưu chính. Có thể dùng khóa thiết lập UI riêng, không chứa tiến trình.
- Pha B (lời tự viết, Sổ Hóa Giải nâng cao, phản hồi nhiều ngày) có giá trị cao; chưa phê duyệt migration nghi thức v2→v3. Trình phương án tương thích và xin thống nhất riêng. Không đưa dữ liệu thật lên GitHub. Đại Chiêm, nhân vật Quy Lão hoàn chỉnh, lịch sử nhiều năm là hướng mở, không ép hoàn thành cùng lúc.
- Ưu tiên Quy Lão, giữ Cốt Linh cho hướng Vạn Cốt Sinh Linh. Có thể dùng hiện diện/lời dẫn tối giản trước, không đòi thêm asset art. Nhạc nguyên bản bằng Web Audio là ứng viên, đánh giá bằng tai; nguồn có quyền sử dụng phù hợp là phương án khác.
- Claude tự chọn bố cục, kỹ thuật, cử chỉ và lời văn; có quyền cải tiến/phản biện, miễn giữ giá trị và cổng an toàn. Không cần một vòng nghiên cứu toàn bộ từ đầu.

## Quy trình thực thi sau khi người chơi chốt
1. Đọc chỉ mục, mở tài sản cần cho pha A và đối chiếu các module hiện có (game/cot-dai.js, game/cot-van.js, ui/cot-dai/linh-canh/page.js, ui/audio.js; đường dẫn nếu thay đổi thì tìm theo tên). Tập trung điểm nối thực, không đọc lại toàn bộ tranh.
2. Tạo nhánh thử từ nhánh chứa bộ tài sản này, giữ nguyên nền MD3a.2; triển khai vòng trải nghiệm tối thiểu có thể chơi, không tách thành hàng loạt hệ thống độc lập.
3. Chạy kiểm thử, trực quan và âm thanh; báo cáo Test kết quả – Nêu đề xuất, ghi điểm chưa kiểm thật. Không merge trước nghiệm thu. Ghi quyết định quan trọng vào PR/tài liệu để tránh mất khi nén ngữ cảnh.

## Nguồn nội bộ
- [Nghiệm thu và hướng ChatGPT](https://github.com/phamvanvuong2605/thien-menh/pull/24#issuecomment-7366150910)
- [Đề xuất độc lập Claude](https://github.com/phamvanvuong2605/thien-menh/pull/24#issuecomment-7366243176)
- [Tầm nhìn Giáp Cốt Lục](https://github.com/phamvanvuong2605/thien-menh/pull/23)
- [Logic Cốt Đài v2](https://github.com/phamvanvuong2605/thien-menh/blob/c83cd6a20ae70ab0fc7a0fc63f29458402c885f4/game/cot-dai.js)
Nguồn lịch sử/tâm lý trong đề xuất Claude là cảm hứng, chưa được kiểm chứng độc lập trong bộ này; không biến chúng thành tuyên bố khoa học về hiệu quả sản phẩm. Quyết định cụ thể trong tài sản là đề xuất thiết kế, không tự nhận đã được người chơi phê duyệt.