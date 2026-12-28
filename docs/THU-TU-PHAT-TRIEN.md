# Thứ tự phát triển đề xuất

Lập 27/12/2026 trong lúc Vương dùng thử `49f1ba3`. Đây là đề xuất, Vương quyết. Trạng thái chi tiết từng công trình: `UNFINISHED_WORK.md` và `RESEARCH_INDEX.md` ở nhánh `handover/thien-menh-2026-12-27`.

## Làm ngay, không cần chờ hết bảy ngày
| Thứ tự | Việc | Vì sao trước | Ai |
|---|---|---|---|
| 1 | Đưa bản sửa phục hồi dữ liệu thay bản đang thử | Lỗi duy nhất còn biết có thể làm mất dữ liệu | Claude, Codex kiểm hẹp |
| 2 | Bộ câu ghi việc mới do bên độc lập viết (G-01) | Đọc sai câu là lỗi người dùng gặp mỗi ngày, và bộ hiện có do Claude tự viết | Gemini, **đã nhận 28/12** |
| 2b | Bộ câu mù thứ hai, chấm bộ đọc sau khi sửa (G-05) | G-01 đã nhận, nhưng điểm sau khi sửa không còn độc lập | Gemini |
| 3 | Nối bản sửa đi lại trong thôn, PR 47 (G-02) | Trong 642 tuyến thử, mã hiện nay dừng sai chỗ 65 tuyến, bản sửa 0. Đã có từ 15/12 mà chưa vào | Gemini, Claude nhận |
| 4 | Hai câu thoại Thợ rèn Đào, PR 33 (G-03) | Câu chữ Vương đã duyệt 09/12, chưa có trong mã | Gemini |
| 5 | Kiểm trên Windows thật và Firefox (G-04) | Khoảng trống lớn nhất của mọi vòng kiểm | Gemini nếu có máy, không thì Vương |

## Sau bảy ngày dùng thử
6. Sửa những câu và những lúc gợi ý sai mà Vương gặp. Mỗi ca thành một bài thử trước khi sửa.
7. Lặp hằng tháng. Hiện câu "ngày 5 hàng tháng" được ghi một lần và báo chưa hiểu "hàng tháng".
8. Đưa Dòng ngày vào main sau khi Vương nghiệm thu.
9. Tính lối gỡ nhanh hơn khi một ngày có trên 60 việc, hiện chừng 0,7 giây. Ít người gặp nên để sau.

## Rồi chọn một mạch sâu
Đề xuất **Thôn Khởi Nguyên có lý do để ở lại**: cư dân phản hồi theo việc đã làm ngoài đời, chuyện nối tiếp từ manh mối cũ. Nó nối thẳng với Dòng ngày và đúng trọng tâm của `ROADMAP.md`. Nhân Kiếm R5 đứng thứ hai vì cần Vương chấm mỹ thuật và mới có một hướng nhìn. Không mở hai mạch cùng lúc.

## Đề nghị khép lại, không xóa gì
| Công trình | Đề nghị | Căn cứ |
|---|---|---|
| Nhất Bút R2 | Khép, Dòng ngày thay | Năm câu từng bị lỗi hoặc dùng để thử ở issue 49 đều đọc đúng ở nhánh này, riêng "Họp 9h-10h, 15p" ghi 60 phút và báo chưa hiểu "15p" |
| Bàn Hôm nay, N8, Thủ Xả | Chờ hết bảy ngày rồi quyết | Cùng giải một nhu cầu với Dòng ngày, chưa đối chiếu từng gói |
| PR 36, 38, 39, 41, 44 | Đóng PR, giữ nhánh | Nháp từ 09 và 10/12, không ai đang làm |
| PR 47 | Đóng khi G-02 được nhận | Nội dung đã nằm trong bản hợp nhất |
| PR 48 (Tri Nhân, Kiến Mệnh) | Giữ mở, không làm tiếp lúc này | Cần dữ liệu dùng thật, bảy ngày này mới bắt đầu có |
| Nghịch Thiên II, Cốt đạo, Cầm Tâm | Bảo lưu | Không có việc nào ở trên phụ thuộc vào chúng |

Có một rủi ro ngoài mã: nhiều tài sản gốc chỉ nằm trong thư viện ChatGPT của Vương. Nên giữ thêm một bản ở nơi thứ hai trước khi mở mạch mỹ thuật mới.
