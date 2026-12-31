# Khế Ước Tuần — thiết kế nguyên mẫu

Người chơi tự nguyện lập một câu "Khi…, ta sẽ…" cho bảy ngày, Trưởng làng An (`elder`) giữ hộ. `khe-uoc.js` thuần: không DOM, không mạng, không tự đọc đồng hồ.

## 1. Căn cứ khoa học

| Nguồn | Phát hiện | Dùng vào đâu |
|---|---|---|
| Gollwitzer & Sheeran (2006), *Adv. Exp. Soc. Psychol.* 38:69–119; Wang, Wang & Gai (2021), *Front. Psychol.* 12:565202 | "Nếu–thì": d ≈ 0,65 (94 nghiên cứu); gộp MCII chỉ g = 0,336 | Khuôn bắt buộc; kỳ vọng khiêm tốn |
| Bryan, Karlan & Nelson (2010), *Annu. Rev. Econ.* 2:671–698 | Tự cam kết có tác dụng, nhưng ít người chọn loại cứng, phạt nặng | Tự nguyện, không phạt, ràng buộc mềm |
| Loewenstein (2005), *Health Psychol.* 24(4S):S49–S56 | Lúc đang "nóng", người ta đoán sai mong muốn của chính mình lúc bình tâm | Khoảng Lắng trước khi **bỏ hẳn** |
| Lally và cs. (2010), *Eur. J. Soc. Psychol.* 40(6):998–1009 | Lỡ một lần không làm hỏng đáng kể việc hình thành thói quen | Trượt lần đầu: lời đỡ |
| Dai, Milkman & Riis (2014), *Manage. Sci.* 60(10):2563–2582 | Mốc "khởi đầu mới" tăng hành vi hướng mục tiêu | Quay lại sau vắng = "tuần mới" |
| Carpenter (2013), *Commun. Stud.* 64(1):6–17 | Nhắc "quyền vẫn ở bạn" tăng chấp thuận tự nguyện | Câu có lựa chọn kết bằng quyền tự quyết |
| Tangney, Stuewig & Mashek (2007), *Annu. Rev. Psychol.* 58:345–372 | Xấu hổ (nhắm vào con người) dẫn tới trốn tránh | Lời chỉ nói về cách làm |

Mô phỏng LT-03 chỉ kiểm quy tắc, không phải bằng chứng người thật.

## 2. Nguyên tắc

1. **Chỉ bỏ hẳn mới phải chờ.** `doi-cach`, `doi-lich` luôn `da-ap-dung` ngay, kể cả khi đang lặng (và rút yêu cầu bỏ).
2. **Dừng là dừng ngay.** Xin bỏ → `dang-lang` tức thì: không nhắc, không đếm trượt. Chỉ việc *gạch bỏ* phải chờ.
3. **Xoá dữ liệu không bao giờ bị chặn**, kể cả khi đang chờ.
4. **Không xoá thành quả** khi bỏ.
5. **Gợi ý thưa:** chỉ ở lần trượt 1, 3, 6, 9…; không bao giờ gợi bỏ.
6. **Mơ hồ thì gợi, không chặn** (`goiYLap`).

## 3. Tham số và lý do

| Tham số | Giá trị | Lý do |
|---|---|---|
| Khoảng Lắng | 6 giờ; tự chọn 6–18 giờ **lúc lập** | D-17 [tạm]; chọn lúc bình tâm, không phải lúc muốn bỏ |
| Tuần | 7 ngày | Nhịp xem lại |
| Vắng lâu | ≥ 7 ngày | Vắng mặt không phải chuỗi trượt |
| Chống bấm lặp | 60 giây | Lỡ tay không thành "lần hai" |
| Mỗi vế | 3–160 ký tự | Khớp trần 160/trường của `validTuHanh()` |
| Nhật ký | ≤ 100 mục, chỉ `{loai, luc}` | Đủ để đo, không lưu nội dung riêng |
| Đồng hồ | Đơn điệu (`mocCuoi`) | Đồng hồ lùi không hỏng trạng thái |

GAP: "qua đêm" chưa làm vì cần múi giờ và giờ ngủ (`rhythmMode`); tạm dùng 12–18 giờ.

## 4. Rủi ro

- **Lách được** bằng chỉnh đồng hồ tới hoặc xoá dữ liệu. Chấp nhận: đây là gương soi, không phải khoá; khoá cứng đuổi người chơi đi.
- **Tự khai trượt** nên `demTruot` thấp hơn thực tế; không dùng để chấm năng lực.
- **Chờ gây khó chịu** cho người quá tải; giảm nhẹ bằng dừng nhắc ngay. Ấn Dưỡng Thương (0A) phải đi đường riêng, không qua Khoảng Lắng.
- **Lọc mơ hồ theo từ khoá** có thể sót/nhầm, nên chỉ gợi ý.
- **Giọng lời** chưa thử với người thật; câu trượt lần ba vẫn có thể nghe như trách.
- Đếm trượt theo cách làm hiện hành, không theo tuần lịch.

## 5. Quyền riêng tư và dữ liệu

Chỉ lưu trên máy; không mạng, không AI ngoài, không đọc `state.diary`. Lưu: câu, hai vế, mốc thời gian, số lần trượt, nhật ký loại sự kiện; không lưu lý do hay cảm xúc. `xuatDuLieu` trả bản sao JSON đầy đủ (`phienBan: 1`), nạp lại dùng tiếp được; `xoaDuLieu` trả `null` ngay. Tích hợp vào `storage.js` bằng trường tuỳ chọn (additive), không đụng `realm`/`calmJade`.

## 6. Chứng thực hiệu quả

- **Tầng 3 (đã làm):** 30 test `node --test` (đổi không bao giờ chờ, xác nhận đúng mốc, đồng hồ lùi, tính thuần, khứ hồi JSON, lời không hạ nhục, LOI.md khớp mã); 7 lỗi cấy thủ công đều bị bắt. Test mã **không** phải bằng chứng hiệu quả.
- **Tầng 4 (cần Vương duyệt; 5–10 người, có người làm ca):** đo
  - thời gian lập (mục tiêu ≤ 60 giây);
  - tỉ lệ rút yêu cầu bỏ trong Khoảng Lắng so với xác nhận bỏ;
  - trượt lần ba → đổi cách hay bỏ;
  - tỉ lệ quay lại sau vắng;
  - một câu tự báo "Dấu hẹn có kịp xuất hiện không?";
  - phỏng vấn: Khoảng Lắng có gây cảm giác bị cản không.

  Ngưỡng dừng định trước: ≥ 1/3 thấy bị cản → Khoảng Lắng chỉ còn là lời nhắc. n nhỏ chỉ để mô tả.
- **Sau đó:** thử ngẫu nhiên 0 giờ so với 6 giờ, phân tích ITT, cỡ mẫu tính trước; chỉ khi ấy mới được nói Khoảng Lắng "có tác dụng".
