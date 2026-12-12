# GP02 · Báo cáo kiểm thử và những vấn đề chưa đạt

> Ba lớp bằng chứng, ghi riêng theo AGENTS.md: **logic** (`node --test`), **mô phỏng** (`tools/mo-phong.mjs`, không trình duyệt), **trình duyệt** (`tools/kiem-chung.mjs`, Chromium không giao diện, đồng hồ bước tất định).
> **Chưa có người thật chơi. Chưa thử trên điện thoại thật.** Không mục nào dưới đây cho biết người chơi có thích hay không.

## 1. Chạy lại

```
node --test design/research/gp02-thien-dia-kha-ngo/tests/*.test.js      # 13/13
node design/research/gp02-thien-dia-kha-ngo/tools/mo-phong.mjs          # ≈ 20 s → evidence/mo-phong.json
node design/research/gp02-thien-dia-kha-ngo/tools/kiem-chung.mjs        # ≈ 3 phút → evidence/kiem-chung.json, *.png, *.mp4
node design/research/gp02-thien-dia-kha-ngo/tools/serve.mjs             # mở http://127.0.0.1:5188/gp02-thien-dia-kha-ngo/lab/
```

Kiểm thử GR02 vẫn qua nguyên trạng: `tests/hophuong.test.js` 14/14 (GP02 không sửa tệp nào của GR02).

## 2. Kết quả theo yêu cầu mục VIII

| Kiểm tra | Cách làm | Kết quả |
| --- | --- | --- |
| **Tính nhất quán của Luật Trễ** | Kiểm thử 1: tiếng về đúng `t + D` khi đổi âm lượng, người gửi, dời đá giữa chừng, đá nằm trong sương. Kiểm thử 5, 6: nứt, tách không đổi D, mảnh tách giữ D. Kiểm thử 11: bất biến D nhỏ nhất > τ + LOOKAHEAD ở cả năm cấu hình. M4: cùng kịch bản chạy hai lần cho cùng nhật ký (SHA-1 trùng). | **Đạt** |
| **Nhiều lời giải hợp lệ** | M2 duyệt toàn bộ 15 120 cách đặt (phương án B / lõi Master) và mọi bộ ba × khoảng gửi của GR02. | GR02: **1** bộ ba, 1 trình tự. Master (chỉ dời đá): **49** bộ phiến hợp ≥ 3, **14** bộ mở Đèn tai. Ba lời giải Đèn tai khác nhau đã kiểm chứng ([PHUONG_AN_DOI_CHUNG.md](PHUONG_AN_DOI_CHUNG.md) §4). |
| **Những trường hợp thử sai** | Kiểm thử 2 và kịch bản 4: gửi phiến ngắn trước → ba tiếng rời, **không có sự kiện lỗi, không âm báo lỗi**. Gần hợp → chập chờn. Nói vào sương → phụ đề "(sương nuốt lời)". Nói hai lần vào một phiến → cả hai về mờ. | **Đạt.** Ghi chú: ở kịch bản 4, Đá vân (hốc 9) hợp đục với khối đá của thợ, vì hốc 9 nằm trong tầm chuyền của Thạch Tam. Đúng luật nhưng có thể gây khó hiểu (V4). |
| **Độ trễ thao tác** | Thời điểm gửi = lúc ngón tay chạm xuống (như C1 của GR02), đọc từ đồng hồ khung gần nhất. Độ trễ loa cộng đều nên không đổi kết quả hợp (kế thừa GR02 kiểm thử #10); có công tắc giả lập 0/120/250 ms. Chi phí khung: trung vị 0,2 ms, p95 0,6 ms (1600 px) và 0,1/0,4 ms (390 px × 3). | **Đạt một phần.** Sai số đọc đồng hồ tối đa một khung (≈ 17 ms) < τ = 350 ms. Số chi phí khung chỉ đo thời gian JavaScript ghi lệnh vẽ trên SwiftShader, không phải thời gian khung thật; khung đầu tiên mất 600–750 ms (nạp phông, dựng gradient). **Chưa đo trên máy thật** (V2). |
| **Chơi không cần âm thanh** | Kịch bản 8 (`?muted`): mọi sự kiện đều có kênh hình (vòng nở, vòng cộc, chập chờn, vùng sáng hợp, gợn chuyền, đường tách, vết nứt, sương) và phụ đề theo đồng hồ mô phỏng ("hai tiếng làm một — đá ngân"). Rung trên Android cho lần hợp. | **Đạt về kênh tín hiệu.** Chưa có người tắt tiếng chơi thử. |
| **Lặp lại và khám phá** | M2: 11 % cách đặt tạo hợp tự lặp sau nhịp 40; 7,5 % làm Lạc Nhi đổi cách chơi; 4 % tách Đá vân. Đặt lại tức thì, Vãn Phổ giữ dấu. | **Đạt về không gian khả năng.** Việc người chơi có muốn khám phá tiếp hay không là câu hỏi cho buổi thử. |
| **Khai thác làm mất ý nghĩa** | M3: bấm bừa 60 giây. Cắt bỏ từng thành phần để tìm nguyên nhân. | Xem mục 3. |
| **Chuột, cảm ứng, bàn phím** | Kịch bản đầu vào thật qua Playwright: chạm nhanh = khẽ; giữ 1,5 s = khiếu (tự phát ở 1,2 s, vòng đỏ dần); kéo phiến rời sang hốc trống = dời; ← → chọn hốc, Enter nói, M nhấc/đặt, giữ Space = Nghe; chạm trên 390 × 844 (DPR 3, `hasTouch`). | **Đạt.** Khoảng cách hốc trên điện thoại: **57 px CSS** (≥ 44 px). |
| **Lỗi console** | Mọi kịch bản trên, cả năm cấu hình và chế độ Trần. | **0 lỗi** (chỉ 404 favicon). |

## 3. Khai thác: bấm bừa

Tỉ lệ lượt 60 giây bấm ngẫu nhiên (trung bình 1 lần/giây, phiến ngẫu nhiên) tạo được hợp ≥ 3 tiếng:

| Cấu hình | Hợp ≥ 3 bất kỳ | Hợp ≥ 3 trọn (Đèn tai) |
| --- | --- | --- |
| GR02 | 24 % | (không phân biệt) |
| A Hòa Tiếng | 45 % | 0 % |
| C Trường Sống | 17 % | 0 % |
| **Master** | **85 %** | **1 %** |
| Master, bỏ L-Đầy | 81 % | **73 %** |
| Master, bỏ Hòa tiếng | 76 % | 1 % |
| Master, bỏ L-Lan | 59 % | 1 % |
| Master, hợp chỉ khi kề nhau (≤ 1 hốc) | 33 % | 1 % |

**Đọc kết quả:** thế giới Master nhiều nguồn tiếng (giọt, Lạc Nhi, tiếng chuyền), nên bấm bừa rất dễ tạo **tiếng đục**. L-Đầy là thứ duy nhất ngăn bấm bừa chạm tới hiện tượng có ý nghĩa: thiếu nó, Đèn tai mở ở 73 % số lượt bấm bừa. Có nó, 1 %. **Vấn đề còn lại (V1):** hợp đục vẫn chuyền và vẫn tạo ánh sáng, chỉ yếu hơn. Nếu người thử thấy hợp đục "cũng đủ vui" thì ý nghĩa bị pha loãng.

## 4. Phụ thuộc canh giờ (M1)

Mô hình người chơi: mỗi khoảng tự đếm sai w × độ dài khoảng, thêm rung tay 40 ms mỗi lần chạm. Tác vụ: tự gửi ba tiếng cho hợp ba.

| w | GR02 | C Trường Sống | A (bám giọt) | Master (nói) |
| --- | --- | --- | --- | --- |
| 3 % | 99 % | 28 % | 77 % | 75 % |
| 6 % | 86 % | 23 % | 73 % | 66 % |
| 10 % | 54 % | 13 % | 70 % | 61 % |
| 15 % | 31 % | 10 % | 65 % | 42 % |

Master không làm lời nói dễ hơn GR02 khi người chơi đếm chính xác. Thế giới của Master đông tiếng hơn: Đá lưng nằm dưới giọt G1, và tiếng giọt về trước chiếm chỗ của lời người chơi trong nhóm hợp. Con đường không phụ thuộc canh giờ trong Master là **dời đá**. Lời nói là để học Luật Trễ và để thử, không phải con đường duy nhất. **w thật của người chơi chưa đo**, nên bảng này chỉ cho thấy hình dạng của rủi ro.

## 5. Những vấn đề chưa đạt

| # | Vấn đề | Mức | Đề xuất |
| --- | --- | --- | --- |
| V1 | Bấm bừa vẫn tạo hợp đục ở 85 % số lượt. | Cao | Thử với người: hợp đục có đọc thành "ồn" không? Nếu không, giảm hình của hợp đục xuống chỉ còn tiếng rè, bỏ vùng sáng. |
| V2 | Chưa đo độ trễ chạm-ra-tiếng và rung trên điện thoại thật; chi phí khung chỉ là thời gian JS. iOS Safari không có `navigator.vibrate`. | Cao | Một buổi trên 2 máy Android + 1 iPhone, ghi bằng camera 240 fps. |
| V3 | Âm "mờ" chỉ là giảm âm lượng và tăng vang (dùng lại bộ tổng hợp GR02). Có thể không đủ khác "trọn" để tai nhận ra. | Trung bình | Thêm lọc thông thấp cho tiếng mờ; thử A/B tai. |
| V4 | Hốc 9–10 nằm trong tầm chuyền nhịp đục của Thạch Tam. Đá đặt ở đó nhận tiếng lạ, dễ gây khó hiểu. | Trung bình | Giữ (nhất quán, có thể thành phát hiện), hoặc dời mặt đục xa thêm hai hốc. Chờ người thử. |
| V5 | Hòa tiếng có thể neo lời vào nhầm tiếng đang ngân. A chỉ đạt trần khoảng 75 %. | Trung bình | Chỉ neo vào tiếng ở chính phiến đang nói hoặc phiến kề. Chưa dựng. |
| V6 | Hét vào Đá vân tách đá ngay, rẻ hơn nhiều so với hợp bốn tiếng. | Thấp | Câu hỏi thiết kế: Khiếu trực tiếp có nên chỉ làm nứt, còn tách theo vân chỉ đến từ hợp? |
| V7 | Đèn tai in chữ đè lên hình Lạc Nhi; chưa có đọc màn hình cho tên phiến và số tiếng đang giữ. | Thấp | Lớp chữ có né; `aria-live` cho phiến đang chọn bằng bàn phím. |
| V8 | Mô hình nhóm tham lam: một phiến chỉ góp một tiếng vào mỗi nhóm hợp. | Thấp | Đúng trực giác "một phiến, một tiếng một lúc"; ghi vào luật nếu duyệt. |
| V9 | Lạc Nhi học từ người chơi là thay đổi hành vi nhân vật của CR01. | Cần duyệt | Chủ dự án quyết. |

## 6. Tiêu chí bác bỏ (nếu chỉ hấp dẫn trong tài liệu)

Buổi thử đề xuất: 5 người chưa biết dự án, nói to suy nghĩ, mỗi người 15 phút Master và 10 phút Đối chứng GR02 (đảo thứ tự giữa các người), một người chơi tắt âm, một người chơi trên điện thoại, một người chơi chế độ **Trần** (`?tran`, bỏ NPC và tên gọi). Xuất nhật ký bằng nút "Xuất nhật ký".

**Bác bỏ Master (giữ GR02, hoặc quay về thiết kế khác) nếu có bất kỳ điều nào sau đây:**

1. Ít hơn 3/5 người tự tạo được một lần hợp do mình gây ra trong 10 phút đầu mà không được gợi ý.
2. Người đã hợp được **không dự đoán được** lần hợp kế tiếp: hỏi "lần tới hai phiến nào sẽ về cùng lúc, khi nào?" trước khi nó xảy ra. Ít hơn một nửa trả lời đúng.
3. Sau lần hợp đầu, ít hơn một nửa **tự** thử một cách sắp đặt khác trong 5 phút.
4. Ở chế độ Trần, người thử mô tả là "giải đố", "việc phải làm" hoặc "nhạc cụ hỏng", và ở chế độ đầy đủ cũng vậy.
5. Nhật ký cho thấy hơn một nửa số lần Đèn tai mở đến sau ≥ 10 lần chạm trong 20 giây trước đó (thắng nhờ bấm bừa).
6. Người tắt âm không tự tạo được lần hợp đầu.
7. Trên điện thoại thật, 3 lần thử liên tiếp đều gây bực bội (theo CR01).
8. Người thử thích hợp đục ngang hợp trọn (V1), tức L-Đầy không tách được ồn khỏi hiểu.

**Giữ hướng Master nếu:** đạt 1–3, và ít nhất 2/5 người tự nói ra một câu kiểu "nếu thế thì mình có thể…" (dấu hiệu của mục X trong nhiệm vụ), mà không cần ai hỏi.

## 7. Câu hỏi mở cho chủ dự án

- **Q1.** Duyệt L-Lan và L-Đầy là hệ quả của L2/L6 hay coi là luật mới?
- **Q2.** Hòa tiếng mặc định bật hay tắt? (Bật giúp người đếm kém; tắt làm bấm bừa khó trúng hơn một chút: 76 % so với 85 %.)
- **Q3.** Hưởng khí: bỏ vai trò "trần hợp" (đá không biết ai gửi). Nếu cần chỉ số tu luyện thân, đo thành tựu đã đạt (đã hợp bốn tiếng trọn) thay vì chặn vật lý?
- **Q4.** Lạc Nhi học từ người chơi (V9)?
- **Q5.** Khiếu trực tiếp có được tách theo vân không (V6)?
