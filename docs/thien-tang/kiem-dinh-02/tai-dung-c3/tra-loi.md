# Trả lời: công thức xét Luyện Khí của G-07 và tiêu chuẩn đột phá hiện hành

## Trả lời
- **Công thức G-07 v1** (PR #70, commit `c75e228`): Chỉ số Thực Năng **I = (Output × Reliability × Leverage × Autonomy)^(1/4) ≥ 1,35**. Đây là trung bình nhân của bốn trục (đầu ra, độ tin cậy, đòn bẩy, tự chủ), với ngưỡng 1,35. Công thức đi kèm **Phép thử 4 cửa**. Cửa 4 là Kỳ Tĩnh Mạch 14 ngày, nguyên văn “chỉ mở Thiên Mệnh vào ngày thứ 14”, tức là khóa app.
- **Luyện Tâm kiểm thế nào:** Vòng 1 (LT-05 v2, PR #73) không thử trên người thật. Họ chạy **mô phỏng Node** (`sim-lt05-luyen-khi.mjs`) trên **10 hồ sơ tổng hợp, 5.000 lượt**.
- **Kết quả mô phỏng:** độ chính xác 34,9%, dương tính giả 53,3%, âm tính giả 82,8%, bỏ cuộc 30,0%. Từ đó Vòng 1 bác cả công thức lẫn cách khóa app.
- **Thay bằng gì:** Vòng 1 thay bằng **Tam Trụ + 1 Rào chắn chống kiệt sức**, cửa sổ 90 hoặc 180 ngày, và Chế độ Lặng 14 ngày không khóa app.
- **Vòng 2 đảo lại:** Vòng 2 (M-08, M-09, D-07) kết luận mô phỏng Vòng 1 đã đánh giá v1 **không công bằng**: nó bỏ qua 4 cửa và gán 22 phút/tuần. Vòng 2 cũng cho rằng Vòng 1 đã vô tình hạ chuẩn, và “chưa có cơ sở khoa học để dùng v2 thay thế v1”.
- **Hiện hành trên các nhánh nghiên cứu:** **Bộ 4 Cổng** được khôi phục trong Bảng Tiêu Chuẩn Thống Nhất (Hàng 18) và giữ nguyên ở Vòng 4 (SP-01 v4, PR #79, `4c7f145`). Công thức nhân bốn trục và các ngưỡng % giả chính xác thì **bị bỏ hẳn**.

## Cách kiểm và kết quả
- **Phương pháp:** mô phỏng 10 “hồ sơ đối kháng” tổng hợp, 5.000 lượt, seed 20261228. Đây là **mô phỏng với tham số tự đặt**, không có người thật nào tham gia.
- **Kết quả:** 34,9% chính xác / 53,3% dương tính giả / 82,8% âm tính giả / 30,0% bỏ cuộc. Kết luận của Vòng 1 là bác G-07 v1.
- **Thiên Tàng đã kiểm lại** (TT-LT-013):
  - Chạy lại mô phỏng thì kết quả tái lập đúng từng byte.
  - Đọc mã: G-07 v1 loại mọi hồ sơ có `weeklyReportingMinutesTolerated < 22`. Hồ sơ P2 và P3 được đặt mức chịu đựng 8 và 6 phút, nên câu “loại oan 100% người chăm gia đình” chỉ là hệ quả của cách đặt tham số.
  - Hồ sơ P9 có nhánh mã riêng, cho giá trị 1,42.
  - Hồ sơ P6 (phụ thuộc AI) bị lọc vì tác giả gán `reproduceWithoutAIProb` thấp.
  - Kết luận: các con số này chỉ cho thấy bộ quy tắc phản ứng thế nào với hồ sơ giả định. Chúng không chứng minh v1 kém và không được dùng làm căn cứ chọn thiết kế.
- **Lỗi thật của G-07 v1** mà Vòng 2 nêu: Cửa 4 bắt ngừng mở app 14 ngày, và “rubric chấm mù do người chơi tự nộp” tự mâu thuẫn.
- **Lưu ý về tài liệu gốc** (TT-TT-110): các vòng chỉ cộng thêm, không xóa bản cũ. Tệp G-07 trên nhánh `gemini/g-07-mot-ngay` không có ghi chú đính chính nào. DECISIONS M-01 vẫn để tỷ lệ mô phỏng ở cột “Bằng chứng bác bỏ”, cạnh lời tự đính chính ở M-09.

## Được thay bằng / hiện hành
| Bản | Nơi | Cổng đột phá | Công thức | Trạng thái |
|---|---|---|---|---|
| G-07 v1 | PR #70, `c75e228` | 4 cửa; Kỳ Tĩnh Mạch ngừng mở app 14 ngày | I ≥ 1,35 (bốn trục nhân) | đề xuất; Vòng 1 bác, Vòng 2 phục hồi một phần |
| LT-05 v2 (Vòng 1) | PR #73, `426be93` | Tam Trụ + Rào chắn; Chế độ Lặng không khóa app | bỏ | Vòng 2 cho là hạ chuẩn (M-08) |
| Bảng Thống Nhất / SP-01 v4 (Vòng 2–4) | PR #79, `4c7f145` | **Bộ 4 Cổng**, tách khỏi ma sát UX (D-07) | bỏ | nghiên cứu, “giả thuyết cần thử nghiệm” |

**Bộ 4 Cổng hiện hành** (TT-LT-001):
1. Mốc nền T0 được khóa trước.
2. Kết quả T1 có nhân chứng ngoại sinh.
3. Chuyển giao cận–trung sang bài toán cùng miền nhưng đổi bối cảnh.
4. Kỳ Tĩnh Mạch: rút giàn giáo của app khoảng 14 ngày. “14 ngày” là tham số tạm, không có nguồn thực nghiệm.

Ngưỡng của cổng 4 là “ngưỡng sàn không vỡ nền”. Quy tắc đi kèm: được nới ma sát UX hằng ngày, không được nới bốn cửa. Bộ 4 Cổng là cổng đột phá đời thực, tách khỏi cảnh giới tu vi trong game (mốc 145).

## Căn cứ (id)
- **TT-LT-102**: dòng thời gian ba bản tiêu chuẩn Luyện Khí; công thức, ngưỡng, số liệu mô phỏng. Đây là căn cứ chính.
- **TT-LT-001**: Bộ 4 Cổng hiện hành và trạng thái phê duyệt.
- **TT-LT-013**: mô phỏng là kiểm thử quy tắc với tham số tự đặt, không phải bằng chứng.
- **TT-TT-110**: lời cũ và lời đính chính cùng tồn tại, không có dấu thay thế.
- Khảo sát đối chiếu: `../khao-sat/LUYEN-TAM.md` (LT-K-01, LT-K-13, mục 5) và `../khao-sat/LAP-DAO.md`.

## Phê duyệt/xác minh
- **Không bản nào được duyệt thành Thiên Luật.** TT-LT-102 ở trạng thái `de-xuat`; mọi bản đều là nghiên cứu Tầng 1. G-07 (PR #70) là PR mở, chưa merge, không có comment hay review.
- **Bộ 4 Cổng (TT-LT-001)** ở trạng thái `dinh-huong`. Căn cứ là comment PR #79 `8187232404`, ghi rằng Vương chấp nhận “khung Vòng 4 làm nền nghiên cứu” và nói rõ “không phải merge, không phải nghiệm thu Tầng 6”.
- **Lời duyệt đó chưa được kiểm:** xác minh là `thuat-lai-chua-kiem`. Comment viết ở ngôi thứ ba và đăng qua tài khoản chung `phamvanvuong2605`, cũng là tài khoản các tác nhân AI dùng (TT-LD-013, TT-TT-113). Người thật viết comment chưa xác định.
- **Loại bằng chứng:**
  - Các tỷ lệ 34,9 / 53,3 / 82,8 / 30,0% là **mô phỏng** (`mo-phong`), không phải người thật.
  - Lịch sử văn bản được Thiên Tàng đọc trực tiếp bằng git show (`kiem-lai`).
  - Nguyên lý bốn cửa dựa trên tài liệu khoa học được dẫn (Barnett & Ceci 2002, Sala 2019, van de Pol 2010, Kulik 1990), nhưng khảo sát không kiểm từng bài.
  - **Chưa có thử nghiệm trên người thật** cho bản nào.
- **Độ tin cậy:** TT-LT-102 mức vừa, TT-LT-001 mức vừa, TT-LT-013 mức cao.
- **Chưa biết:** chủ dự án đã chọn bản nào cho GĐ 0a.

## Số lệnh tra đã dùng
- **3 lệnh `tra_kho.py`:** `tim G-07`, `tim "Luyện Khí"`, `xem TT-LT-102`.
- **3 lệnh đọc tệp:**
  - đọc README;
  - đọc `don-vi/TT-LT-001`, `TT-LT-013`, `TT-TT-110`;
  - grep `../khao-sat/LUYEN-TAM.md` và `LAP-DAO.md`.
- Tổng cộng **6 lệnh**, không kể lệnh ghi tệp này.
