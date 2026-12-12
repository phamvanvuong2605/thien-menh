# QUALITY_ACCEPTANCE — Chuẩn chất lượng của "Chiều ở Vách Thợ"

> Tài liệu này phân biệt **đo được bằng máy** (đã chạy, có số), **kiểm được bằng mắt trên ảnh** (Claude đã xem ảnh chụp) và **chỉ chủ dự án mới nghiệm thu được** (cảm nhận khi chơi và khi nghe). Claude **không tự đánh giá đạt** thay chủ dự án.

---

## 1. Kết quả đo được (đã chạy)

| # | Tiêu chí | Ngưỡng | Kết quả | Bằng chứng |
| --- | --- | --- | --- | --- |
| M1 | Logic Hợp Hưởng | 14/14 kiểm thử | **14/14 qua** | `node --test tests/hophuong.test.js` |
| M2 | Rung đầu vào ±40 ms không phá hợp | 100 % | **500/500** | kiểm thử #11 |
| M3 | Độ trễ đầu ra không đổi kết quả | 0 khác biệt | **0** ở 0–400 ms | kiểm thử #10 (theo cấu trúc mô hình) |
| M4 | Không lỗi console trên mọi phòng thử | 0 | **0** | `tools/capture.mjs` |
| M5 | Đỉnh âm của mọi cảnh A | ≤ −3 dBFS | **−3,0 đến −7,7** | `evidence/lab04/metrics.json` |
| M6 | Nền: chênh giữa đỉnh và độ to | ≤ 18 dB | **khoảng 14 dB** (−27,5 / −41,9) | như trên |
| M7 | Năng lượng > 6 kHz (chỉ báo chói) | ≤ 1 % | **0–0,68 %** (bản thô: 2,9–4,0 %) | như trên |
| M8 | Hợp khít và rời phân biệt được qua đường bao | 1 đỉnh / 3 đỉnh | **1 / 3** | phân tích đường bao |
| M9 | Gần hợp có chập chờn riêng | khác hợp khít | **5,9 Hz / 2,3 Hz** | như trên |
| M10 | Chênh độ sáng nhân vật với nền (phép thử nheo mắt) | ≥ 30/255 | Lạc Nhi **61**, Thạch Tam **35** (vòng 1 chỉ 7) | `evidence/lab01/A-squint-t3.png` |
| M11 | Mức "bận mắt" của cảnh khi đứng yên | ≤ 1 % điểm ảnh đổi mỗi 0,1 s | **0,17 %** | `evidence/lab03-motion.json` |
| M12 | Thứ bậc chuyển động: nhân vật > chim > cỏ > nước > sương và ánh sáng | đúng thứ tự | Thạch Tam 0,056 % · chim 0,038 % · cỏ 0,020 % · Lạc Nhi 0,016 % · nước 0,007 % · sương, cột sáng, bụi < ngưỡng đo | như trên |
| M13 | Bốn nhát gõ hợp đúng nhịp 4 | 0 ms | **0** | kiểm thử #7 và nhật ký Lab 06 |

**Giới hạn của các số đo:** M11 và M12 dùng ngưỡng đổi màu 12/765 trên ảnh thu nhỏ 320 × 180. Sương, cột sáng và bụi chuyển động chậm hơn ngưỡng này. Số đo không nói được chúng có *cảm nhận được* hay không. Cần chủ dự án nhìn.

## 2. Đã kiểm bằng mắt trên ảnh (Claude), cần chủ dự án xác nhận

- Bố cục A đọc được ba mặt phẳng và hai vùng giá trị.
- Bậc chuông, dây vịn, mặt khai mới và Bích Tử đọc ra là dấu vết có chủ ý.
- Thạch Tam V2: đỉnh đòn có treo, cú giáng nhanh, thân đổ về trước lúc chạm, đứng nghe trước khi đá tách (`frame.mp4`).
- Lạc Nhi: cúi thì thầm, che miệng, ngừng đung đưa khi nghe.
- Khung dọc trên điện thoại 390 × 844: thấy bãi đá mau và Lạc Nhi; Thạch Tam ở ngoài khung, phải lia.

**Thiếu sót đã biết (không che):**
- Nhân vật chưa có bóng tiếp xúc.
- Bích Tử còn thô.
- Vách phải phía trên có những mảng phẳng hơi máy móc.
- Hồi Điểu nhỏ, khó thấy.
- Mọi hình là tài sản tạm vẽ bằng mã.
- Âm thanh chưa được tai người nào nghe.

## 3. Chỉ chủ dự án nghiệm thu được: buổi chơi thử khoảng 30 phút

**Chuẩn bị:** máy tính có tai nghe, và một điện thoại thật. Mở nhánh `research/gr02-vertical-slice-quality`, chạy `node design/research/gr02-vertical-slice/tools/serve-labs.mjs` (hoặc mở bản artifact nếu có).

| Bước | Làm | Câu hỏi cần trả lời (ghi Đạt / Khá / Chưa đạt) |
| --- | --- | --- |
| 1 | Mở **Lab 06** (bản chơi sạch). Không đọc gì thêm. Chơi 5 phút. | Q1. Không cần chữ hướng dẫn, anh có hiểu "đá trả lời sau một lúc" không? Sau bao lâu? |
| 2 | Tiếp tục tới khi tự hợp được ba tiếng, hoặc tới 15 phút. | Q2. Anh có tự tìm ra "phiến dài trước" không? Lúc hợp được, cảm giác là "à" hay "xong một câu đố"? |
| 3 | Đứng yên 60 giây. | Q3. Vách Thợ có sống không? Có chỗ nào rối mắt không? Thạch Tam đứng nghe trước khi đá tách, anh có để ý không? |
| 4 | Đeo tai nghe, mở **Lab 04**, nghe từng thẻ A rồi B. | Q4. Có âm nào khó chịu không? Tiếng về "nở" có đẹp không? Tremolo "gần hợp" có gắt không? Tiếng đục đá có thật không? |
| 5 | Mở **Lab 02**, chạy ở 0,25×, so V1 với V2. | Q5. V2 có đủ "trọng lượng" để làm chuẩn không? Phong cách bóng mực có hợp Thiên Mệnh không? |
| 6 | Mở **Lab 01**, xem A, B, C, cảnh tách lớp và nheo mắt; kéo thanh giờ tới 17:45. | Q6. Chọn bố cục nào? Chiều tà có đủ ấm không? |
| 7 | Mở **Lab 05** trên điện thoại. Thử C1 và C3; F1 và F2; giả lập trễ 250 ms; tắt tiếng máy. | Q7. Cảm ứng có bực không? F1 hay F2? Tắt tiếng vẫn chơi được không? |
| 8 | Tắt mọi thứ, chờ một lúc. | Q8. Anh còn nhớ điều gì? Có muốn quay lại không? |

## 4. Điều kiện để "Chiều ở Vách Thợ" thành chuẩn chất lượng mới

- **Chuẩn chất lượng được chấp nhận** khi Q1, Q2, Q3, Q4, Q7 đạt từ "Khá" trở lên, **và** chủ dự án chọn được hướng ở Q5, Q6.
- **Làm lại từng phần** nếu một phần cụ thể "Chưa đạt": ví dụ âm thanh chưa đạt thì làm lại theo SOUND_BIBLE mục 9 (ghi âm thật).
- **Chưa dùng làm chuẩn** nếu Q2 chưa đạt (Hợp Hưởng không cho cảm giác lĩnh ngộ). Khi đó quay về INTERACTION_AND_GAMEPLAY_SPEC trước khi đầu tư tranh.

## 5. Chuẩn chung đề xuất cho các cảnh sau của Thiên Mệnh

Rút ra từ lát cắt này:

1. **Chốt giá trị sáng tối trước, màu sau.** Phép thử nheo mắt: mỗi nhân vật chênh ít nhất 30/255.
2. **Đo âm thanh bằng số trước khi nghe:** đỉnh ≤ −3 dBFS; nền có chênh đỉnh và độ to ≤ 18 dB; năng lượng > 6 kHz ≤ 1 % trừ khi có chủ ý.
3. **Đo độ bận mắt:** ≤ 1 % điểm ảnh đổi mỗi 0,1 s khi người chơi đứng yên; nhân vật chiếm phần lớn chuyển động.
4. **Mọi cơ chế có logic thuần và kiểm thử**, tách khỏi hình và tiếng.
5. **Có bản đối chứng thô** cho mỗi thành phần, để biết công sức thêm vào có tạo khác biệt hay không.
6. **Quay video tất định** cho mỗi hoạt ảnh quan trọng, để chủ dự án xem ở 0,25×.
