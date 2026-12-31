# Khế Ước Tuần · thiết kế nguyên mẫu (a7)

Người chơi tự nguyện viết **một** câu "Khi…, ta sẽ…" cho bảy ngày. Kế thừa kho Thiên Tàng: TT-LT-002, TT-LT-101, TT-TT-111, TT-HD-006, TT-TT-002.

## 1. Căn cứ khoa học

| Nguồn | Dùng cho | Mức tin |
|---|---|---|
| Gollwitzer & Sheeran 2006, *Adv. Exp. Soc. Psychol.* 38:69–119 (94 phép thử, d = 0,65) | dạng nối tình huống với hành động | vừa: trung bình nhóm |
| Sheeran, Listrom & Gollwitzer 2025, *Eur. Rev. Soc. Psychol.* 36(1):162–194 (642 phép thử, d 0,27–0,66) | kỳ vọng nhỏ hơn | vừa |
| Dalton & Spiller 2012, *J. Consumer Research* 39(3):600–614 | **một** câu: lợi ích kế hoạch thường không mở rộng sang nhiều mục tiêu | vừa |
| Deci, Koestner & Ryan 1999, *Psychol. Bull.* 125(6):627–668 | không điểm, chuỗi, thưởng hoàn thành | cao về hướng |
| Breines & Chen 2012, *PSPB* 38(9):1133–1143 | lời sau lần lỡ: trắc ẩn, không trách | vừa: sinh viên |
| Dai, Milkman & Riis 2014, *Management Science* 60(10):2563–2582 | quay lại là "trang mới" | vừa |
| Carpenter 2013, *Communication Studies* 64(1):6–17; Fillon và cộng sự 2023, *Meta-Psychology* 7 | câu kết "quyền ở ngươi" | **thấp**: nhóm ít thiên lệch g = 0,11, khoảng tin cậy chứa 0 |

Vì vậy câu kết bằng quyền chọn là **nguyên tắc tôn trọng**, không phải đòn bẩy. Wang, Wang & Gai 2021 không làm căn cứ cho Nếu–Thì vì bài về MCII. Độ dài Khoảng Lắng **không có nguồn**.

## 2. Nguyên tắc

1. **Tự nguyện, một câu, lập lúc tỉnh.** Độ dài Khoảng Lắng chốt lúc lập: cam kết trước của chính người chơi.
2. **Bất đối xứng.** `doi-cach`, `doi-lich` áp dụng ngay, không giới hạn, rút lời xin bỏ đang chờ. Chỉ `bo-han` có ma sát.
3. **Ma sát không phải khóa.** Dời lịch thay tạm nghỉ, một chạm, không cần lý do. Xóa dữ liệu không phải chờ.
4. **Nhắc bằng lời người chơi** (`nhacLai`).
5. **Trượt là dữ liệu về câu, không về người.** Lần 1 một lời nhẹ, lần 2 im, lần 3 chẩn đoán kèm lối khép lại, nói một lần.
6. **Không chống gian lận.** Chỉnh đồng hồ thì qua được Khoảng Lắng; đây là ma sát tự đặt.

## 3. Tham số

| Tham số | Giá trị | Lý do |
|---|---|---|
| Khoảng Lắng | 6 giờ; 12 hoặc 18 chọn lúc lập | D-17 Luyện Tâm khóa tạm "6h/qua đêm"; 18 giờ phủ một đêm ngủ |
| Bấm bỏ lại | giữ mốc cũ | không phạt do dự |
| Lời xin bỏ | không hết hạn | quyết lúc nào là quyền họ |
| Hạn | 7 ngày; dời lịch lùi 1–7 ngày | đủ vài lần gặp dấu hẹn |
| Chẩn đoán | lần trượt thứ 3 kể từ lần đổi | TT-LT-002 |
| Vắng lâu | ≥ 7 ngày | đếm lại, lời đón về |
| Câu | ≤ 200 ký tự, mỗi vế ≥ 3 | `tu-hanh.js` giới hạn 160/trường |
| Góp ý câu | "khi rảnh…", ≥ 3 việc | chỉ góp ý, không chặn |
| Lịch sử | ≤ 60 mục | dữ liệu tối thiểu |

## 4. Rủi ro

- Khoảng Lắng bị cảm như bị giữ lại. Ngưỡng thất bại PA-02: từ 25% thấy khó chịu.
- Người kiệt sức (TT-HD-102): giao diện phải đặt "dời lịch" cạnh "bỏ" và tắt nhắc.
- Tự ghi trượt dễ thành tự giám sát; mô-đun không đòi ghi, giao diện không được nhắc ghi.
- Bộ lọc "khi mơ hồ" là danh sách cụm từ nên chỉ góp ý.
- Hiệu ứng nhóm không bảo đảm hiệu ứng trong game.

## 5. Quyền riêng tư và dữ liệu

- Chỉ dữ liệu chức năng (TT-TT-002): câu, mốc giờ, số lần trượt, loại sự kiện. Không lý do, cảm xúc, nhật ký; không mạng, không AI ngoài.
- Câu cũ giữ trong lịch sử để dòng cũ còn đọc được; đó là lời của chính người chơi.
- `xuatDuLieu` trả toàn bộ dạng JSON, nạp lại được. `xoaDuLieu` làm rỗng đối tượng, trả `null`; nơi lưu phải ghi đè.
- Không dùng để chấm cảnh giới, xếp hạng hay suy diễn tính cách.

## 6. Chứng thực

1. **Đã làm:** 25 ca `node --test` kiểm quy tắc, tính bất biến, khứ hồi dữ liệu, lời khớp LOI.md. Không chứng minh hiệu quả.
2. **Đọc lạnh:** 5–8 người Việt ngoài nhóm; đạt khi khó chịu ≤ 2/5 và phân biệt được "khép" với "đổi".
3. **ABAB** (6–10 người): 6 so với 18 giờ; đo tỷ lệ tự rút lời xin bỏ, khó chịu, rời ứng dụng lúc lắng.
4. **Hiệu quả:** ngẫu nhiên giữa người, tiêu chí khóa trước (TT-KM-008): câu Nếu–Thì so với chỉ ghi mục tiêu; đo số ngày tự báo đã làm và tỷ lệ còn dùng tuần 2, theo ý định điều trị. Với d = 0,3 cần khoảng 175 người mỗi nhóm; nhóm nhỏ chỉ đo được khó chịu.

Thất bại nếu: khó chịu ≥ 25%; Khoảng Lắng không tăng tỷ lệ tự rút; rời ứng dụng lúc lắng tăng.
