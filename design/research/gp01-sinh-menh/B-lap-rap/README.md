# GP01 · Luồng B — Character Assembly Lab và quy trình tài sản

> **Tài sản trong thư mục này là TÀI SẢN THỬ vẽ bằng mã** (có chữ "THỬ" trên từng lớp), **không phải tranh Thạch Tam chính thức**. Không thay đổi tạo hình Thạch Tam.
> Không sửa tệp nào ngoài thư mục này. Rig V3 (`../../gr02-vertical-slice/labs/shared/tt3.js`), Lab 07 và mọi kết quả cũ được **đọc trực tiếp, giữ nguyên**.

## Chạy

```
node design/research/gp01-sinh-menh/B-lap-rap/tools/serve.mjs
```

Mở `http://127.0.0.1:5178/gp01-sinh-menh/B-lap-rap/`. Máy chủ phục vụ `design/research/` để lab dùng thẳng rig V3 mà không sao chép.

| Trang | Làm gì |
| --- | --- |
| [`index.html`](index.html) — **Character Assembly Lab** | Nạp PNG/WebP trong suốt (chọn tệp hoặc thả vào), tự gắn đúng xương theo tên tệp. Kéo pivot và khớp con trên ảnh xem trước. Tỷ lệ đều (không méo). Thứ tự lớp ▲▼. Lớp xa tối 18 %. Khung thay thế theo trạng thái. Xem chồng lấp, khe hở khớp, xương, pivot, khối dựng tạm V3 làm đối chứng. Nền trung tính, cảnh Vách Thợ 15:00 và 17:45. Chạy hoạt ảnh V3 (chỉ gõ, đời sống, giữ từng trạng thái), tốc độ 1/0,5/0,25/0,1×, lùi và tới từng khung. Quét khe hở + ánh sáng 60 s. Atlas. Xuất/nạp JSON, xuất gói kèm ảnh. Tự lưu (IndexedDB riêng của lab). |
| [`xuong.html`](xuong.html) — **Xưởng bộ phận** | Model sheet đã duyệt hoặc ảnh bộ phận rời: tách nền phẳng, vẽ viền cắt, đặt hoặc tự tìm pivot, chuẩn hóa (giữ hướng hoặc duỗi trục x), kiểm tra, so tỷ lệ cơ thể với rig, gửi sang Lab. Có "Model sheet thử" dựng từ khối dựng tạm V3. |

Bắt đầu nhanh: Lab → tab **Tệp** → "Bộ thử: vẽ theo tư thế nghỉ" → tab **Kiểm tra** → "Quét". Hoặc thả cả thư mục [`test-assets/`](test-assets/) vào khung nhân vật.

Tài liệu: [CONFIG_FORMAT.md](CONFIG_FORMAT.md) (định dạng JSON, cách Luồng A/C nạp) · [PIPELINE.md](PIPELINE.md) (model sheet → nhân vật, lời nhắc, danh mục kiểm tra, bàn giao Codex).

## Kiểm thử và bằng chứng

- `node --test design/research/gp01-sinh-menh/B-lap-rap/tests/*.test.js` → **15/15 đạt**: định dạng, phép đặt, khung thay thế, atlas, kiểm tra ảnh, chuẩn hóa.
- `node design/research/gp01-sinh-menh/B-lap-rap/tools/verify.mjs`: chạy Lab và Xưởng trong Chromium không giao diện, đồng hồ tất định, 0 lỗi console.
  - Ghi [`evidence/verify.json`](evidence/verify.json), ảnh chụp `evidence/*.png`, mẫu cấu hình [`evidence/mau-cau-hinh.assembly.json`](evidence/mau-cau-hinh.assembly.json).
  - Tạo lại `test-assets/`.
- Các bài của GR02 (`tt3.test.js`, `hophuong.test.js`) vẫn đạt: không đụng tới rig.
- **Chưa có:** kiểm thử trên điện thoại thật, kiểm thử với tranh thật, và người dùng thật thao tác giao diện. Giao diện chỉ được lái bằng mã trong trình duyệt.

## Phát hiện chính (đo trên tài sản thử)

1. **Gắn ảnh lên xương chính xác và không méo.** Trục ảnh suy từ pivot → khớp con, nên lớp vẽ ngang, đứng hay nghiêng đều gắn đúng.
   - Trong 60 s × 3 tạo hình: pivot trùng gốc xương, khớp con trùng đầu xương, sai số < 10⁻⁶ đơn vị, không biến dạng cắt.
   - Lùi/tới khung, nạp lại gói: hình giống hệt từng điểm ảnh.
2. **Ánh sáng vẽ sẵn là giới hạn lớn nhất của cắt lớp, và quy ước hiện tại làm nó tệ hơn.** Đo góc giữa hướng sáng vẽ trong ảnh (sau khi xoay theo xương) và nguồn sáng cảnh:

   | Quy ước | Chỉ gõ 60 s: lệch TB / khung lệch > 45° | Đời sống 120 s |
   | --- | --- | --- |
   | Duỗi trục x (PRODUCTION_PACK mục 2) | 69° / 77 % | 73° / 73 % |
   | Giữ hướng như tư thế nghỉ (đề xuất) | 51° / 50 % | 45° / 46 % |

   - Lớp thân, đùi, đầu đạt 15–40° với quy ước tư thế nghỉ.
   - **Cẳng tay gần, bàn tay cầm búa và búa vẫn lệch rất lớn với cả hai quy ước** (p95 > 140°) vì chúng xoay gần nửa vòng khi giơ búa.
   - Đề xuất, **chờ chủ dự án duyệt**:
     - Vẽ lớp theo hướng trong model sheet: tự nhiên hơn cho cả họa sĩ lẫn công cụ tạo ảnh.
     - Vẽ sáng tối mềm, chỉ diễn khối.
     - Để ánh sáng có hướng và viền sáng cho hệ kết xuất (Luồng C), hoặc dùng khung thay thế cho tay ở pha giơ búa.
3. **Khe hở khớp:** với đầu khớp tròn, chồng lấp 30 %, mọi khớp tay, chân, eo đều **0 % khe hở**.
   - **Cổ trên** (cổ → đầu) có khe 1,7–1,8 % (chỉ gõ) đến 5,2 % (đời sống) trong khoảng 17–20 % số khung, khi đầu quay xa. Hai quy ước cho cùng kết quả.
   - Cách sửa: lớp cổ phải nhô lên trong đầu, hoặc đáy đầu vẽ tròn quanh pivot.
4. **Tái dùng rig:** cùng bộ lớp A trên rig B và C, khe hở lớn nhất qua 30 s:

   | | Theo chiều dài xương (đều) | Tỷ lệ cố định | Kéo giãn |
   | --- | --- | --- | --- |
   | Rig B · Gân | 0 % | 8 % (cổ tay) | 0 % nhưng **méo tranh** |
   | Rig C · Gốc cây | 4,3 % (cổ trên) | 0 % | 0,3 % |

   Co đều theo chiều dài xương là mặc định đúng. Kéo giãn chỉ để so sánh.
5. **Kiểm tra tài sản bắt đủ 4 lỗi điển hình của ảnh AI** trong `test-assets/loi/`, mỗi lỗi kèm cách sửa:
   - nền đặc;
   - quầng trắng (98 % điểm mép);
   - ảnh bị kéo ngang 35 % (lệch tỷ lệ khung, đầu khớp thiếu);
   - mất đầu khớp (phủ 57 %).

   Bộ thử đúng chỉ còn 1 cảnh báo nhỏ ở đục. Tách nền phẳng dùng phép chiếu màu tiền cảnh: sau khi tách, mép sạch, không còn quầng.
6. **Model sheet chỉ dùng để kiểm tỷ lệ, không cắt ra làm lớp được.**
   - Trên model sheet thử, tự tìm pivot sai 0,3–3 px trên xương dài 112–164 px, và tỷ lệ đo đúng 4,00 px/đơn vị ở cả 8 chi.
   - Nhưng mọi lớp cắt từ sheet đều **dính phần thân hay tay khác che lên hoặc nằm sau**, và thiếu phần bị che.
   - Lớp thật phải được vẽ hoặc sinh riêng, vẽ trọn phần bị che (PIPELINE bước 3).
   - Quy ước duỗi trục x còn làm vùng cắt tràn khung chuẩn: 6/8 chi bị cắt mép với viền cắt rộng 44 px quanh xương. Quy ước giữ hướng: 0/8.
7. **Atlas:** 19 lớp gói được vào 1024 × 512, lấp đầy 66 %.
   - PNG 303 KB; WebP chất lượng 0,9 là 38 KB. Con số WebP **không đại diện cho tranh thật**, vì tài sản thử mịn nên nén rất tốt.
   - Vẽ từ atlas và từ ảnh lẻ khác nhau 0 điểm ảnh (ngưỡng 6/765).
8. **Bảng bộ phận V3 có hai chỗ cần chủ dự án biết** (không sửa, chỉ ghi lại):
   - `tt_belly` dành 14 đơn vị dư ở phía ngực, trong khi vạt áo cần thòng **xuống dưới hông**.
   - Pivot bàn tay chỉ cách mép ảnh 0,4 × bàn tay, nên cổ tay phải do cẳng tay che. Kiểm tra đã tính đúng điều này.
9. **Lab 07 (chỉ ghi lại, không sửa):** nút "◂ khung" đưa nhân vật về đầu chuỗi chứ không lùi một khung. Lý do: `reset()` rồi `sim(t)` nhưng đồng hồ không lùi, nên không bước lại. Lab này dùng đồng hồ mô phỏng riêng, nên lùi đúng một khung.

## Thất bại và giới hạn đã ghi

- Ước lượng hướng sáng bằng hồi quy độ sáng **không tin được** với lớp nhiều chất liệu (ống chân: quần sẫm + da sáng) hoặc lớp quá nhỏ (dưới 3.000 điểm đục). Hai loại này bị loại khỏi phép đo; bàn chân và đục vẫn có thể báo sai nhẹ.
- Cách tách nền đầu tiên (ngưỡng mềm cố định) **để lại quầng ở 29 % điểm mép**. Đã thay bằng phép chiếu màu tiền cảnh.
- Kiểm tra quầng báo nhầm nhẹ ở vật mảnh và sáng (đục: 13–22 %, mức cảnh báo).
- Không tự kiểm được nhận dạng gương mặt hay nếp vải. Phải có người xem.
- Hiệu năng không đo ở đây (thuộc Luồng C). Thời gian vẽ trên HUD chỉ để tham khảo, trên Chromium không giao diện.

## Tệp

```
index.html, xuong.html          hai trang
js/format.js                    định dạng, kiểm tra, cấu hình mặc định từ partList() V3
js/bones.js                     bộ chuyển rig V3 → xương; danh sách khớp đo khe hở
js/runtime.js                   phép đặt ảnh, khung thay thế, vẽ (dùng chung cho Luồng A/C)
js/imgqa.js                     kiểm tra ảnh, tìm pivot, tách nền (thuần, chạy cả trong node)
js/normalize.js                 chuẩn hóa bộ phận, so tỷ lệ cơ thể
js/atlas.js                     đóng gói MaxRects + vẽ atlas có lặp mép
js/testparts.js                 tài sản THỬ vẽ bằng mã
js/app.js, js/xuong.js, js/store.js   giao diện, tự lưu IndexedDB riêng
tests/lap-rap.test.js           15 bài node
tools/serve.mjs, tools/verify.mjs
test-assets/                    19 lớp thử + 4 ảnh lỗi (loi/)
evidence/                       verify.json, ảnh chụp, mẫu cấu hình
```
