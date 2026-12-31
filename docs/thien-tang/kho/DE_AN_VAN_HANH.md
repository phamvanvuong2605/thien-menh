# Đề án vận hành và sinh trưởng của Thiên Tàng (sản phẩm F)

Mục tiêu: các công trình sau kế thừa được thành quả đã có, ít nghiên cứu trùng, không thất lạc tri thức quan trọng,
mà không biến kho thành thủ tục làm chậm hay giới hạn sáng tạo. Đây là đề xuất, chờ chủ dự án duyệt.

## 1. Ba điều Thiên Tàng là và không là

- **Là** một tầng mỏng các đơn vị tri thức có nguồn, trạng thái và lịch sử, trỏ về công trình gốc. Công trình gốc (nhánh, PR, tài liệu) vẫn là nơi chứa toàn văn.
- **Không là** nơi chép lại báo cáo. Một công trình 300 KB nộp 3–10 đơn vị cốt lõi, không hơn.
- **Không là** cổng duyệt cho sáng tạo. Thêm đơn vị không cần ai duyệt (vào với trạng thái `de-xuat`). Chỉ hai việc cần chủ dự án: nâng lên `da-duyet`/`dinh-huong`, và tạo đơn vị `tu-tuong`.

## 2. Vòng đời đơn vị

`de-xuat` → (`dinh-huong` | `da-duyet`) → `loi-thoi` (có `thay_the_boi`) · nhánh phụ: `bao-luu`, `bi-bac`.
Không trạng thái nào xóa nội dung. Sửa = thêm dòng `lich_su`. Đổi luận điểm = đơn vị mới + `thay_the_cho`.
Bộ kiểm chặn: đơn vị biến mất, lịch sử bị rút ngắn, phê duyệt không bằng chứng, liên kết hỏng.

### Bảng quy đổi đề xuất giữa các thang đang dùng (giải TT-TT-115)

| Thang gốc | Mức | Thiên Tàng |
| --- | --- | --- |
| RESEARCH_INDEX S1 | Đã thống nhất (merge + lời nghiệm thu) | `da-duyet` |
| RESEARCH_INDEX S2 | Chủ dự án đồng ý hướng | `dinh-huong` |
| RESEARCH_INDEX S3–S4 | Đề xuất, nháp | `de-xuat` |
| RESEARCH_INDEX S5 | Đang nghiên cứu | `de-xuat` + nhãn `dang-nghien-cuu` |
| RESEARCH_INDEX S6 | Bỏ | `bi-bac` |
| PR đóng ghi "Bảo lưu" | | `bao-luu` |
| Luyện Tâm Tầng 0–6 | mức kiểm chứng, không phải mức duyệt | ghi trong `bang_chung` và `do_tin_cay`, không ghi vào `phe_duyet` |

Điểm chính: "đã kiểm đến tầng nào" và "đã được duyệt chưa" là hai trục khác nhau. Các tài liệu cũ trộn hai trục này.

## 3. Sáu dòng nạp tri thức

| Khi | Ai nộp | Nộp gì | Kiểu bằng chứng |
| --- | --- | --- | --- |
| Gemini xong nghiên cứu | Gemini | 3–10 đơn vị `khoa-hoc`/`gia-thuyet`, nguồn có DOI hoặc URL đã mở | `tai-lieu-khoa-hoc`, nhãn độ sâu đọc theo Hóa Đạo |
| Claude xong công trình | Claude | đơn vị `phat-hien`/`quyet-dinh-thiet-ke`, kèm số đo tái lập được | `mo-phong`, `ai-cham-ai` ghi đúng kiểu |
| Codex thấy giới hạn kỹ thuật | Codex | đơn vị `bai-hoc` | `kiem-lai` |
| Max/Astra có thành quả sáng tạo | Max/Astra | `quyet-dinh-thiet-ke` trỏ tới tài sản, và `bai-hoc` cho điều đã loại | tùy |
| Người chơi phản hồi thật | người nhận phản hồi | `phat-hien` | `nguoi-that`, chỉ khi có đồng ý; không chép nội dung nhật ký |
| Bằng chứng mới phủ định | bất kỳ ai | đơn vị mới `thay_the_cho` + đổi đơn vị cũ sang `loi-thoi` | bằng chứng mới |

## 4. Bốn thói quen thay cho thủ tục

1. **Tra trước khi nghiên cứu.** Mọi bản giao việc mở đầu bằng `tra_kho.py tim <chủ đề>` và ghi vào mô tả PR một dòng "Đã tra: <các id>". Không có kết quả liên quan thì ghi "Đã tra: không có".
2. **Nộp khi đóng.** PR nghiên cứu nào cũng thêm đơn vị vào kho trong cùng PR và chạy `kiem_kho.py`. Chưa nộp thì PR chưa xong.
3. **Đính chính có dấu.** Sửa một số liệu, trích dẫn hay kết luận đã có thì tạo `thay_the_cho`. Đây là thói quen giải trực tiếp TT-TT-110 và TT-TT-111.
4. **Quyết định của Vương có đầu dòng riêng.** Mỗi quyết định mở bằng "Quyết định của Vương · ngày · phạm vi". Lời AI thuật lại phải dẫn tới lời gốc. Đây là cách rẻ nhất để giải TT-TT-113 khi mọi tác nhân dùng chung một tài khoản.

## 5. Chuẩn cho mọi lời tuyên bố "tri thức đã được hấp thụ"

Kế thừa Phép thử Câm của Hóa Đạo, vá lỗ hổng vòng tròn mà khảo sát tìm ra (TT-HD-003): bộ chấm câm phải do một tác nhân khác viết trước khi có hành vi; có nhánh đối chứng "biết luật thế giới nhưng không có đơn vị tri thức"; chỉ số khóa trước. Không đạt chuẩn này thì đơn vị chỉ được ghi `chuyen_hoa.kha_nang`, không được ghi là đã chuyển hóa.

## 6. Đo sức khỏe kho

| Chỉ số | Cách đo | Mức hiện tại (30/12/2026) |
| --- | --- | --- |
| Tìm lại được | AI không ngữ cảnh trả lời bộ câu hỏi khóa trước chỉ từ kho | 15/15 (`kiem-dinh/`) |
| Kế thừa | tỷ lệ PR nghiên cứu mới có dòng "Đã tra" | chưa đo (thói quen chưa có) |
| Trùng lặp | số cặp `trung-lap` mới mỗi tháng | 2 cặp đã biết |
| Đính chính | số đơn vị `loi-thoi` có `thay_the_boi` / số đính chính phát hiện | 0 / 3 lỗi trích dẫn đã biết |
| Gánh nặng | thời gian một tác nhân nộp 5 đơn vị | chưa đo; mục tiêu dưới 15 phút |

Chạy lại phép thử tìm lại sau mỗi lần kho thêm 20 đơn vị, với câu hỏi mới do một tác nhân khác viết.

**Đo lại ở Thiên Tàng 02 (31/12/2026).** Bảng trên giữ nguyên để truy vết.

| Chỉ số | Mức 31/12/2026 |
| --- | --- |
| Tìm lại được | **15/20** với đề và đáp án do tác nhân không đọc kho viết (`../../kiem-dinh-02/truy-xuat/`). Mức 15/15 của TT01 dùng câu hỏi do chính người dựng kho viết, nên đã đánh giá quá cao |
| Kế thừa | 2/2 nhánh có kho trong thí nghiệm TT02 dẫn đơn vị kho (7 và 9 đơn vị); PR nghiên cứu ngoài Thiên Tàng: chưa đo |
| Trùng lặp | 5 cặp được đánh dấu `don_vi_chinh` khi hợp nhất Hóa Đạo |
| Đính chính | 2 đơn vị `loi-thoi` có `thay_the_boi` (TT-LT-003, TT-TD-002) / 3 lỗi trích dẫn đã biết; thêm 3 nhận định sai của TT01 và 2 lần sửa TT-LT-001, đều có lịch sử |
| Chống ghi đè | 11/11 cách phá luật bị chặn (`cong-cu/thu_tan_cong.py`) |
| Gánh nặng | chưa đo |

## 7. Để kho sống khi không còn tín dụng Duet

- Định dạng là Markdown và YAML thuần; công cụ là hai tệp Python chỉ cần `pyyaml`. Mọi AI, mọi trình soạn thảo đều đọc được.
- **Kho nằm trên GitHub** để Gemini, Codex, Max và Astra cùng dùng: nhánh `research/thien-tang-01`, thư mục `docs/thien-tang/`, PR nháp, không đụng `main` (chủ dự án đồng ý ngày 30/12/2026). Bản trên nhánh là bản chính.
- Không phụ thuộc cơ sở dữ liệu, RAG hay đồ thị tri thức. Ở quy mô vài trăm đơn vị, `grep` và chỉ mục sinh tự động là đủ (phép thử tìm lại cho thấy vậy). Xét lại khi kho vượt khoảng 1.000 đơn vị hoặc phép thử tìm lại tụt dưới 12/15.

## 8. Việc tiếp theo, theo thứ tự

1. Xong 30/12: kho đã lên nhánh `research/thien-tang-01`. Còn lại: quyết khi nào và có gộp vào `main` hay không.
2. Chủ dự án trả lời các câu hỏi trong hồ sơ mâu thuẫn quan trọng nhất: TT-TT-101 (ranh giới đọc dữ liệu), TT-TT-102 (Thiên Luật), TT-TT-113 (dấu quyết định).
3. Sửa ba lỗi trích dẫn đã biết bằng đơn vị `thay_the_cho` (Wang 2021, hai bộ số Macnamara, Budzyń E33/E21).
4. Rà nguồn 16 KU của Hóa Đạo, bắt đầu KU-01; nhập vào kho thành đơn vị riêng thay vì giữ kho song song (TT-TT-112).
5. Đưa HSCH-01 (khuôn lời nói) cho Codex viết bộ câu thử trước.
