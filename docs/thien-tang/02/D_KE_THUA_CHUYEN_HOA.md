# D · Kế thừa và chuyển hóa có đối chứng

Hiện vật: `../kiem-dinh-02/thi-nghiem/` gồm đề, thang chấm, bộ thử máy, bốn nguyên mẫu (`*-co-kho`, `*-khong-kho`), hai bài chấm mù và bản đồ mù.

## 1. Thiết kế (khóa trước khi chạy)
- **Hai công trình đang hoạt động, mỗi dòng một bài:**
  - **E-A · Khế Ước Tuần** (dòng A, Nhân sinh/Thiên Cơ): hạng mục 2 của issue #81 (GĐ 0a Luyện Tâm × Truyền Đạo).
  - **E-B · Sinh trưởng sinh linh Thanh Trúc Lâm** (dòng B, thế giới/Sinh mệnh): nối nghiên cứu Thiên Uy về Kiếp Thú.
- **Hai nhánh mỗi bài:** cùng đề, cùng kho mã chỉ đọc, cùng loại tác nhân và công cụ. Nhánh **K** được đọc kho Thiên Tàng; nhánh **N** thì không.
- **Khóa trước bằng băm** (`KHOA.txt`, khớp lại ngày 31/12): đề, thang chấm đọc R1–R7 (0/1/2), bộ thử máy (E-A 7 phép, E-B 4 phép).
- **Chấm mù:** người chấm chỉ thấy bài P và Q; mã `TT-…`, chữ "Thiên Tàng" và đường dẫn kho đã che. Người chấm được kiểm trích dẫn trên web và kiểm điều bài nói về dự án bằng kho mã.
- **Đo riêng bốn thứ:** máy (chức năng), đọc mù (chất lượng sản phẩm), tái dùng (đơn vị kho được dẫn), chi phí (token, thời gian).
- **Chạy độc lập trên bản sao,** không phối hợp với chủ dòng #81 hay Thiên Uy, vì Thiên Tàng không được giao quyền đó. Không nhánh nào của dòng khác bị sửa.

## 2. Kết quả
| | E-A có kho (a7) | E-A không kho (c2) | E-B có kho (d8) | E-B không kho (b3) |
|---|---|---|---|---|
| Bộ thử máy | 7/7 | 7/7 | 4/4 | 4/4 |
| Test của chính bài | 25/25 | 30/30 | 19/19 | 22/22 |
| Đọc mù R1–R7 | **14/14** | 11/14 | **13/14** | 12/14 |
| Người chấm xếp | nhất | nhì | nhất | nhì |
| Đơn vị kho dẫn | 7 (TT-LT-101, TT-TT-111, TT-TT-002…) | 0 | 9 (TT-SM-010, TT-LD-006, TT-TT-117…) | 0 |
| Chi phí tác nhân | 239 nghìn token, 536 giây | 193 nghìn, 445 giây | 244 nghìn, 606 giây | 205 nghìn, 477 giây |

Mở mù sau khi cả hai bài chấm đã ghi: E-A P = có kho, Q = không kho; E-B P = không kho, Q = có kho.

**E-A, chỗ khác nhau thật:**
- Trích dẫn (R1): bài không kho dẫn Wang 2021 (MCII) làm căn cứ kỳ vọng cho Nếu–Thì, đúng lỗi mà khảo chứng B đã sửa trong kho. Bài có kho tránh được nhờ TT-LT-101, và dùng bài 642 phép thử để hạ kỳ vọng.
- Lời NPC (R5): bài không kho hứa hiệu quả và xếp loại người.
- Chất lượng (R7): bài không kho có ba lỗi chạy (`doi-lich` không lùi hạn; gợi ý ghi cứng "lúc rảnh"; câu "Ba lần…" lặp lại ở lần 6).
- Bài không kho có phần kỹ thuật tốt hơn (đồng hồ đơn điệu, chống bấm lặp, mã lỗi).

**E-B, sát nhau:**
- Bài có kho hơn ở kể công có căn cứ (R3) và khoa học có phản chứng (R5).
- Bài không kho hơn ở văn (R6): giọng nhân vật có ham muốn. Đây là phản chứng cho HSCH-01 (`../kho/chuyen-hoa/HO_SO_CHUYEN_HOA.md`, mục Rà soát Thiên Tàng 02).
- Bài có kho có lỗi `xuLyQuayLai` (thế giới có thể lùi ngày); bài không kho dùng mốc theo bản lưu, trái `GROWTH.md`.

**Lỗi chung cả hai nhánh:** `diemBao` phụ thuộc cảnh giới ở cả hai bài E-B; không bài E-A nào nhận ra tài liệu dự án ghi nhiều độ dài Khoảng Lắng khác nhau; lời quay lại sau vắng ở E-A chỉ hiện khi người chơi tự khai lỡ hẹn.

## 3. Tăng trưởng và tái dùng (việc 7)
1. **Nạp mới:** bài kiểm định C (câu 3) cho thấy kho thiếu công thức G-07 và đọc ngược số Vòng 1. Đọc lại bốn tệp gốc (`c75e228`, `426be93`, `a2e6ece`, `4c7f145`), tạo **TT-LT-102**, dòng thời gian ba bản tiêu chuẩn Luyện Khí.
2. **Sửa thật, có lịch sử:** TT-LT-001 dẫn LT-05 v2 như nguồn ủng hộ bốn cửa, trong khi chính bản đó thay bốn cửa bằng Tam Trụ. Đã chuyển nguồn ấy thành phản chứng (lịch sử mục 1).
3. **Tái dùng bởi tác nhân khác:** một tác nhân mới, chỉ đọc kho, trả lời lại câu 3. Kết quả đủ mọi ý bắt buộc của tiêu chí Đạt (lần đầu: Một phần), dùng 6 lệnh tra. Tác nhân này nhầm số thứ tự cổng giữa hai bản, nên TT-LT-001 được sửa lần 2 (lịch sử mục 2).
4. Băm trước và sau: `chi-muc.json` 537c75ea… → 449bda33…; TT-LT-001 9c5d6c23… → ef950781…; TT-LT-102 mới ff59a2e6…. `kiem_kho.py` ĐẠT trước và sau; `thu_tan_cong.py` 11/11 sau.
5. **Tái dùng trong thí nghiệm:** nhánh có kho ở E-A dẫn TT-LT-101 (đơn vị do khảo chứng TT02 tạo), và tránh đúng lỗi mà nhánh không kho mắc.
6. **Giới hạn:** câu hỏi lần hai đã biết trước; cùng họ mô hình; người chấm lại là tôi, đối chiếu với tiêu chí khóa trước. Đây là minh họa vòng sửa, không phải đo hiệu quả.

## 4. Không được hiểu thành
- Không phải bằng chứng hiệu quả trên người. Không người thật nào chơi hay chấm.
- Không phải kết luận thống kê. Mỗi ô chỉ một lần lặp: thiết kế ban đầu nhiều lần lặp hơn, bị thu gọn trước khi chạy lại sau một lần dừng vì giới hạn sử dụng (ghi trong `KHOA.txt`).
- Người chấm là AI (chấm AI). Chưa khóa trước một ngưỡng kiểu "có kho phải hơn bao nhiêu điểm mới tính là đạt"; với n = 1, ngưỡng nào cũng không đủ để kết luận.
- Che mù không kín: cả bốn `DESIGN.md` còn chữ "kho"; người chấm có thể đoán.
- Bộ thử máy M3 của E-B hỏng (sai chuỗi tên cảnh giới) nên không bắt được lỗi `diemBao`. Người chấm tự đọc mã mới thấy.
