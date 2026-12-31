# Ẩn Lân · quy luật sinh trưởng (nguyên mẫu, đề xuất)

Ẩn Lân là tên làm việc, chưa canon. Sinh linh có vảy dưới vực đầu nguồn suối Thanh Trúc. Thân nó lớn thì nước dưới cầu dâng, và An khắc một vạch lên phiến đá (tục ghi lượt nước, WORLD_LORE). Không phải Kiếp Thú, không chạm đồng hồ Kiếp Thú (PR #79), nhưng chung bất biến.

## Quy luật

- L(τ) = 1 − (1 − L0)·e^(−Kτ)
- τ(d) = d + (C·Y/2π)·[sin(2π(d − P)/Y) − sin(−2πP/Y)] + Σ xung các sự kiện thiên địa có ngày ≤ d

Bậc là số ngưỡng L đã vượt. Đường cong có trần. Mùa Hạ lớn nhanh gấp 4 lần mùa Đông. Xung `linh-trieu` +6, `mua-lu` +3, không có xung âm, nên bậc không lùi.

| Bậc | Tên | Ngày (lịch rỗng) | Lịch thôn |
| --- | --- | ---: | --- |
| 0 | Ẩn tức | 0 | ngày 1 mùa Đông |
| 1 | Động lân | 15,01 | ngày 16 mùa Đông |
| 2 | Xuất uyên | 69,15 | ngày 70 mùa Đông |
| 3 | Lâm chủ | 147,67 | ngày 58 mùa Xuân |
| 4 | Hóa giao | 344,72 | ngày 75 mùa Thu (bậc cuối) |

## Căn cứ

- Phương trình von Bertalanffy (von Bertalanffy 1938, *Human Biology* 10:181–213), dạng dao động theo mùa của Somers (Somers 1988, *Fishbyte* 6(1):8–11).
  - Bài Somers mới được xác nhận là có tồn tại qua RePEc; chưa đọc toàn văn bài nào.
  - Khoa học chỉ cho một hình dạng hợp lý. Nó không chứng minh cảm nhận của người chơi.
- Kế thừa từ kho:
  - TT-LD-006, TT-SM-010: không lớn theo số việc, chuỗi ngày, cảnh giới, đăng nhập.
  - GROWTH.md: ngày đầu đã đáng sợ; epoch bất biến; tính thẳng, không mô phỏng lại.
  - TT-LT-011: áp lực có trần, có đường lui.
  - TT-TCO-001: điềm tới trước lẫy.
  - TT-TG-003, TT-VD-005: nhớ sự kiện, không bịa, không thưởng.
  - TT-SM-013: mạnh lên là thấy thêm điều vốn có.

## Tham số

Y = 360. P = 225. C = 0,6. K = 1/180. L0 = 0,30. Ngưỡng: 0,33 / 0,41 / 0,575 / 0,90. Điềm báo xa 9 ngày, gần 4, sát 1; dư chấn 2 ngày.

## Thời gian và đồng hồ

- Mô-đun không đọc đồng hồ. 1 ngày thật bằng 1 ngày thế giới.
- Mốc là 00:00 UTC 28/12/2026 (kịch bản thử Thiên Uy). Không đổi mốc sau khi phát hành, không lấy ngày tạo hồ sơ làm mốc.
- `xuLyQuayLai` cộng số ms nguyên và sinh mọi sự kiện thế giới trong khoảng (cũ, mới]. Kết quả không phụ thuộc đường đi: vắng một lần 400 ngày bằng nghìn lần đăng nhập lẻ.
- Đồng hồ lùi hoặc giá trị hỏng: thế giới đứng yên. Quá 50 năm: không cộng, ghi `dong-ho-nghi-ngo`.
- Sản phẩm thật lấy ms từ máy chủ. Chỉnh đồng hồ không đem lại gì, nên không có động cơ gian lận.
- `theGioi.mua` bị bỏ qua. Mùa suy ra từ ngày, để mọi người có chung quá khứ.
- Lịch thiên địa phải định trước ít nhất 10 ngày và quá khứ của lịch không được sửa.

## Người chơi tác động thế nào

- Người chơi không đổi được quỹ đạo, chỉ đổi được câu chuyện của thôn: kê đá, khắc vạch, báo tin, dẫn người về. `keLai` ghi công đúng người và gộp người cùng làm ("ngươi cùng Đào").
- Thôn tự chuẩn bị trước mỗi lần lên bậc, có người chơi hay không cũng vậy.
- Khi người chơi vắng, lời kể không nhắc tới họ. Khi họ về, chỉ nói số ngày và số vạch đã lên.
- Cảnh giới chỉ thêm đúng một điều cảm nhận trong cửa sổ điềm. Không ai bị bớt điềm.
- Chưa có hệ quả vật chất. Phần này chờ chủ dự án quyết câu 1 của TT-TT-117.

## Rủi ro

1. Sinh linh lớn cả khi vắng, nên vắng vẫn có hệ quả gián tiếp (TT-TT-117). Đã giảm nhẹ bằng: trần, không mất mát, thôn tự lo, lời không trách. Cảm nhận của người thật chưa biết.
2. Người vắng lỡ điềm; vạch nước và `keLai` kể bù.
3. Thêm cảm nhận theo cảnh giới có thể bị đọc thành phần thưởng. Tắt được.
4. Sau bậc 4 chưa thiết kế.
5. Lời thoại do AI viết, chưa có người đọc lạnh.

## Chứng thực

**Đã làm.** `node --test` chạy 19 phép thử:

- Bất biến trên 1.000 trạng thái người chơi.
- Độc lập đường đi trên 1.000 chuỗi đăng nhập.
- Đối chiếu với một bản công thức viết lại độc lập.
- Lên bậc nào cũng có điềm báo trước 9 ngày; dưới 15% số ngày có điềm.
- Mọi loại sự kiện thế giới đều được kể.
- Quét từ cấm trong lời sinh ra suốt hai năm.
- LOI.md khớp nguyên văn với mô-đun.

Chỉ là bằng chứng kỹ thuật.

**Chưa làm.** Thử với 5–8 người, nhóm chứng là bản sinh linh không lớn. Mỗi người quay lại sau 14 ngày thật, rồi được hỏi gián tiếp: "Bạn thấy gì khác? Lần tới muốn làm gì?". Đo tỉ lệ "thế giới sống" so với "bị phạt", và đếm số người tự tìm tới phiến đá. Cần chủ dự án cho phép.
