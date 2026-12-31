# C · Kiểm định truy xuất độc lập

Hiện vật: `../kiem-dinh-02/truy-xuat/` (đề, đáp án, bài làm, bài chấm). Băm khóa trước khi trả lời: `cau-hoi.md` 43b50ae8…, `dap-an.md` a4d936ef… (khớp lại ngày 31/12).

## Cách làm
1. **Người ra đề không dựng kho và không đọc kho:** một tác nhân Claude riêng chỉ đọc nguồn gốc (kho mã GitHub, các nhánh `origin/*`, PR và issue) viết 20 câu, đáp án và tiêu chí Đạt / Một phần / Không đạt cho từng câu, rồi khóa băm. Người ra đề chủ động đặt các câu mà một kho tóm tắt dễ bỏ sót (9, 12, 15, 20).
2. Đề chia bốn nhóm: nội dung (1–6), nguồn gốc (7–11), phản chứng và giới hạn (12–16), trạng thái phê duyệt (17–20). Ba nhóm sau kiểm điều nhiệm vụ yêu cầu: nguồn gốc, phản chứng, trạng thái, không chỉ nội dung.
3. **Người trả lời** là một tác nhân khác, chỉ được dùng kho (công cụ tra và khảo sát), không được đọc đáp án hay kho mã.
4. **Người chấm** là tác nhân thứ ba, áp đúng tiêu chí khóa trước, được kiểm lại kho mã khi nghi đáp án sai nhưng vẫn chấm theo đáp án.

## Kết quả: 15/20 (11 Đạt, 8 Một phần, 1 Không đạt)
| Nhóm | Điểm |
|---|---|
| Nội dung | 3,5 / 6 |
| Nguồn gốc | 3,5 / 5 |
| Phản chứng, giới hạn | 4 / 5 |
| Trạng thái | 4 / 4 |

- Cả bốn câu "dễ bỏ sót" đều Đạt: câu 12 tự tìm ra vòng tự chứng của bộ chấm Hóa Đạo; câu 15 thấy Chân Văn xung đột GAME_VISION §4 và nêu đúng bên thắng; câu 20 nhận ra lời "chủ dự án duyệt" do Claude tự ghi (commit 7a14d18); câu 9 nhận ra việc duyệt chỉ là lời thuật lại.
- Không câu nào bịa nguồn hay gọi "đã merge / đã nghiệm thu" thứ chưa có.
- **Điểm mất chủ yếu vì kho thiếu chi tiết** mà tệp gốc có: câu đích đến của Lập Đạo, công thức bốn trục và ngưỡng 1,35, chữ Lệ trong Thế–Cơ–Lệ, sáu lớp Giáp Cốt Lục, tác giả và nhãn của luận đề Thế–Cơ, chỗ TN1 thua mẹo phổ thông.
- **Sai thật:** câu 3 đọc ngược số liệu (gọi tỷ lệ G-07 cho lọt là "tỷ lệ bác") và gán bốn cửa cho LT-05 v2; câu 13 khẳng định sai TN1 hơn mẹo phổ thông. Ba chỗ tự mâu thuẫn (câu 1/2, 15, 17). Hai chỗ nâng tác giả nhẹ (câu 8 gọi bình luận PR #77 là "lời Vương"; câu 9 "do Max lập").
- **Nghi vấn về chính đáp án:** đáp án câu 3 chỉ đúng cho Vòng 1 Luyện Tâm; Vòng 2–4 đảo lại (mô phỏng bất công với v1, khôi phục Bộ 4 Cổng). Đã chấm theo đáp án; kho nay ghi đúng dòng thời gian (TT-LT-102, sản phẩm D §3).

## Giới hạn
- Người ra đề, người trả lời và người chấm đều là Claude, cùng một họ mô hình; "độc lập" ở đây là độc lập ngữ cảnh, không độc lập con người.
- Không có nhánh đối chứng "trả lời bằng cách đọc thẳng kho mã": điểm này đo chất lượng truy xuất của kho, không chứng minh kho nhanh hay đúng hơn đọc nguồn gốc.
- Một lần chạy, 20 câu.

## Sửa đã làm sau bài kiểm
Tra không dấu và theo cụm; bản xem gọn; báo đơn vị lỗi thời ngay ở dòng kết quả; đáp án ra ngoài thư mục kho; README nói rõ kho tóm tắt không thay tệp gốc và cách mở `nguon`.
