# GP01 · D — Phòng thử tích hợp Sinh Mệnh

> Gộp những giải pháp **đã chứng minh giá trị** ở ba luồng A, B, C thành một phòng thử chạy được, rồi hoàn thiện theo **Decision Gate 01** (12/12/2026).
> Mọi mã của A, B, C, rig V3 và cảnh Vách Thợ được **import**, không sửa. Không tệp nào ngoài thư mục này bị thay đổi.
> Nhân vật là **tài sản thử vẽ bằng mã, không phải tranh Thạch Tam chính thức**. Không dùng phòng thử này để đánh giá nghệ thuật cuối cùng.
> Trạng thái: **GP01 kết thúc, chờ nghiệm thu bằng tài sản mỹ thuật thật.**

## Mở

```
node design/research/gp01-sinh-menh/D-tich-hop/tools/serve.mjs          # thêm --lan để mở từ điện thoại cùng mạng
# mở http://127.0.0.1:5198/gp01-sinh-menh/D-tich-hop/
```

| Việc | Lệnh |
| --- | --- |
| Kiểm thử phần ghép (9 bài, không cần trình duyệt) | `node --test design/research/gp01-sinh-menh/D-tich-hop/tests/d.test.js` |
| Kiểm chứng trên Chromium thật → `evidence/` (khoảng 10 phút) | `node design/research/gp01-sinh-menh/D-tich-hop/tools/verify.mjs [all\|shots\|sep\|perf]` |

Tham số URL: `view=split|scene|neutral`, `cmp=paint|khop|nrm|bong|thucap|tachnen|moitruong`, `paintL=`/`paint=live|x|rest`, `nonrm`, `sep=giu|tuongPhan|phoiSang|nenToi|nenSang`, `q=cao|vua|thap`, `cast=moi|cu|tat`, `cond=14h|15h|16h30|17h|17h45|18h30` hoặc `minute=`, `zoom=all|khuyu|tay|goi|mat`, `source=mesh|asm`, `method=C|B|A`, `pose=life|dung|cui|xoay|nangBua|goNang`, `grid`, `n=1..4`, `off=tho,chop,…`, `rim`, `noao`, `nokey`, `nobounce`, `nodeb`.

## Đối chứng trực tiếp (Gate 01, mục 4)

Chế độ mặc định **"Trái / phải"**: trái là đối chứng, phải là cấu hình đang chọn. Chọn mục ở ô "So":

| Mục so | Trái | Phải | Ảnh trong `evidence/` |
| --- | --- | --- | --- |
| Quy chuẩn ánh sáng cũ / mới | Vẽ sẵn sáng trên-trái, duỗi trục x (chọn được cả "trung gian") | Màu gốc + sắc độ mềm, sáng theo giờ | `doi-chung-quy-chuan-sang-*.png` |
| Layer cứng / biến dạng mềm | Xoay cứng | Lưới lai quanh khớp | `doi-chung-khop-cung-mem-*.png` (có lưới kiểm tra) |
| Normal map tắt / bật | Bàn tay, búa sáng không hướng | Bàn tay (pháp tuyến dải), búa (normal map) | `doi-chung-normal-map-*.png` |
| Bóng đổ cũ / mới | Lab 07: vẽ lại nhân vật + blur, mọi giờ | Tiếp xúc + bóng dáng ¼ chỉ khi có nắng | `doi-chung-bong-*.png` |
| Thứ cấp tắt / bật | V3 gốc | Bộ "vừa phải", 7 công tắc riêng | `doi-chung-thu-cap.png` |
| Tách nền | Gốc | Phương án đang chọn | `doi-chung-tach-nen-*.png` |
| Môi trường | Chất lượng cao (gốc gr02) | Mức đang chọn | `doi-chung-moi-truong-cao-vua.png` |

Hiệu năng trước / sau: HUD hiện thời gian khung; bảng đo ở mục "Hiệu năng". Phát: từng khung tới và lùi, 0,1–1×, năm tư thế của brief, cận khuỷu/vai, bàn tay/búa, hông/gối, mặt.

## Quyết định của Gate 01 và cách phòng thử thực hiện

### 1. Quy chuẩn layer (thử trong GP01, cũ giữ làm đối chứng)

Quy chuẩn mới là mặc định của phòng thử. Normal map chỉ cho bàn tay và búa, bật/tắt được. Cách tạo normal map (`js/normalmap.js`, xem NHAP_TRANH.md §8): thổi phồng bóng dáng (búa), cộng chi tiết từ độ sáng (bàn tay), hoặc từ bốn ảnh chiếu sáng. Búa thử theo quy chuẩn mới vẽ trong `js/testsprites.js`.

### 2. Khả năng đọc hình (không tăng sáng toàn thân, không viền nhân tạo)

Phương án "Tương phản cục bộ + ánh dội từ sân": khi đứng giữa nắng, phía khuất sáng nhận ít ánh trời hơn (vách hố che), ánh dội ấm từ mặt sân lên mặt dưới. Không đổi phơi sáng, không chạm nền, viền sáng mặc định tắt. Chỉ có tác dụng khi có nắng và với quy chuẩn mới (lớp vẽ sẵn sáng không tính lại được).

Đo ("Đo tách nền"): **TB** = chênh độ sáng trung bình nhân vật so với đúng phần nền sau lưng; **mép** = chênh ở dải 3 điểm ảnh sát mép bóng dáng; **trong** = độ lệch chuẩn độ sáng bên trong nhân vật (khối đọc được hay bệt). Âm = nhân vật tối hơn nền. 30/255 chỉ là tham chiếu.

| 17:05, dải A, quy chuẩn mới | TB | Mép | Trong |
| --- | --- | --- | --- |
| Gốc | −37,6 | −33,7 | 18,0 |
| **Tương phản cục bộ + ánh dội** | **−41,7** | **−36,0** | **19,5** |
| Đối chứng: hạ phơi sáng toàn thân | −46,1 | −39,6 | 17,0 (khối bệt hơn) |
| Đối chứng: làm tối đá sau lưng | −29,3 | −26,4 | 15,6 (**xấu đi**) |
| Đối chứng: làm sáng đá sau lưng | −54,8 | −44,2 | 20,7 (sửa tranh nền gr02) |

17:45 cho cùng thứ tự (−38,9 → −42,7, mép −34,4 → −36,5, trong 15,9 → 17,4). Trong bóng vách (14:00–16:30, 18:30) mọi phương án như nhau và đều vượt tham chiếu.

Với lớp lắp ráp thử của B (sáng ảnh ghép Canvas của C, tranh sáng hơn): gốc chỉ −22,6, mép −17,7 ở 17:05. Tương phản cục bộ **chưa có** ở đường vẽ Canvas này; chỉ các phương án đối chứng đạt tham chiếu. **Kết quả phụ thuộc độ sáng thật của tranh: phải đo lại trên tranh chính thức.**

### 3. Hiệu năng: xử lý nút thắt cảnh nền

`js/scene-opt.js` vẽ lại cảnh Vách Thợ bằng chính các hàm của gr02 (import), ba mức:

| Mức | Làm gì | Khác hình so với gốc |
| --- | --- | --- |
| Cao | Gọi thẳng `V.render` của gr02 | — |
| **Cân bằng** (mặc định) | Lớp xa, sân, tiền cảnh vẽ sẵn cỡ màn hình; cột nắng lọc blur **một lần** khi đổi giờ; vignette vẽ sẵn | trung bình 0,42/255, 0 % điểm ảnh lệch > 8 |
| Thấp | Thêm: bụi và sương gần cập nhật 30 lần/s | như trên |

Đã thử và bỏ: vẽ cột nắng và khí quyển ở ½ độ phân giải. Trên Canvas 2D raster bằng CPU, bước phóng to khi dán đắt hơn phần tiết kiệm (cột nắng 1,06 → 2,55 ms, bụi + sương 1,06 → 2,44 ms). Cờ `HALF_RES` giữ lại để đo trên GPU thật. Mức "Thấp" gần như không nhanh hơn "Cân bằng" ở đây.

Thời gian mỗi khung (ms, trung bình / p95, đã ép vẽ xong, `evidence/verify.json`). **Chromium không giao diện trên máy chủ đám mây, không GPU thật; "điện thoại" là mô phỏng khung nhìn 844×390, DPR 3, CPU ÷4.**

| Cảnh Vách Thợ | 1366×768 | 1920×1080 | điện thoại mô phỏng |
| --- | --- | --- | --- |
| Cao (gốc), 1 nhân vật | 34,0 / 47,2 | 64,1 / 78,6 | 14,0 / 17,7 |
| **Cân bằng**, 1 nhân vật | **10,5 / 11,4** | **22,3 / 25,2** | 10,5 / 20,5 |
| Thấp, 1 nhân vật | 11,1 / 15,9 | 21,2 / 24,1 | 9,8 / 13,2 |
| Cân bằng + bóng cũ (Lab 07) | 17,2 / 20,2 | | |
| Cân bằng, tắt bóng đổ | 10,9 / 13,6 | | |
| Cao, 4 nhân vật | 44,5 / 59,8 | 89,0 / 104,6 | 32,6 / 44,2 |
| Cân bằng, 4 nhân vật | 24,4 / 31,0 | 40,8 / 44,5 | 31,1 / 48,7 |

FPS thụ động (`requestAnimationFrame`, 6 s): 1366×768 **33 → 60**; 1920×1080 **14 → 42**; điện thoại mô phỏng 47 → 57. Trái/phải 12 FPS (hai cảnh cỡ lớn, chỉ để so bằng mắt). Bộ nhớ JS 8–23 MB.

Một khung ở mức cân bằng, 1366×768 (ms): nhân vật 4,7 · lớp xa + sương đáy + sân 1,8 · chỉnh màu 1,8 · cột nắng 0,95 · bụi, chim, sương gần 0,95 · giàn, đá, nước 0,8 · còn lại dưới 0,5. **Sau tối ưu, nhân vật thành phần đắt nhất**; phần lớn là bước chép canvas WebGL sang Canvas 2D, sẽ mất khi vẽ nhân vật thẳng vào lớp WebGL (BAN_GIAO_CODEX.md §3).

Kết luận: 60 FPS trên máy tính đạt ở 1366×768, chưa đạt ở 1920×1080 **trong môi trường không GPU này**. Không có kết luận nào về điện thoại: số "điện thoại" thấp chỉ vì khung vẽ nhỏ. Mục tiêu ≥ 30 FPS trên điện thoại cấu hình thấp phải đo trên máy thật (BAN_GIAO_CODEX.md §6).

## Kết quả các giai đoạn trước của D (vẫn đúng)

- Lưới lai (A) kín khớp ở 5 tư thế của brief (kiểm thử D); xoay cứng hở rõ ở khuỷu khi gõ nặng (ảnh đối chứng).
- Gói của Assembly Lab (B) nạp được; phép đặt ảnh của B nhận đúng đầu ra đời sống của A (kiểm thử D).
- Hồ sơ kỹ thuật xuất → nạp → xuất giống hệt (verify).

## Bàn giao

**Nhánh:** `research/gp01-sinh-menh`. Commit của D: `454a957` (tích hợp), `0b9773d` (kiểm chứng, tài liệu), `1895979` (Decision Gate 01), và commit cập nhật tài liệu này. Không merge, không sửa `main`.

**Tệp:**
```
index.html                 giao diện
js/app.js                  vòng lặp, đối chứng trái/phải, đo tách nền, đo chi phí, xuất/nạp hồ sơ kỹ thuật
js/light.js                ánh sáng theo giờ (C) + quy chuẩn layer + phương án tách nền (thuần, kiểm thử được)
js/glchar.js               shader WebGL2: hình học của A, công thức sáng của C, normal map, tương phản cục bộ
js/scene-opt.js            cảnh Vách Thợ ba mức chất lượng (import hàm vẽ của gr02)
js/normalmap.js            ba cách tạo normal map (thuần)
js/testsprites.js          búa thử theo quy chuẩn mới + normal map
js/assembly.js             nạp cấu hình lắp ráp B (JSON + ảnh)
tests/d.test.js            9 bài node
tools/serve.mjs, tools/verify.mjs
evidence/                  verify.json + 17 ảnh đối chứng
QUY_TRINH.md               quy trình model sheet → nhân vật trong cảnh
NHAP_TRANH.md              tiếp nhận tranh thật: ảnh đầu tiên, góc nhìn, tỷ lệ, định dạng, tách nền, pivot, normal map, 3 layer đầu
BAN_GIAO_CODEX.md          hồ sơ bàn giao Codex
```

**Chưa giải quyết:**
1. Chưa có tranh thật. Méo tranh ở khớp, nếp vải, thần thái, độ tách nền đều phải đo và nhìn lại trên tranh chính thức.
2. Lưới lai (A) cần tranh dải liền theo chuỗi xương; định dạng B là bộ phận rời. Chưa có bộ chuyển. Là quyết định sản xuất, chờ tranh thật.
3. Chưa đo trên GPU thật và điện thoại thật. Mục tiêu 60 / 30 FPS chưa được xác nhận.
4. Tương phản cục bộ mới có ở đường WebGL; đường Canvas 2D của lớp B chưa có.
5. Cẳng tay gần chưa có normal map (chỉ pháp tuyến dải); thêm nếu tranh thật cho thấy cần.
6. Mắt, khăn của Life2 chỉ gắn ở dải lưới A; định dạng B chưa có lớp riêng cho chúng.
7. Chớp mắt, ánh mắt, phản lực: phép đo vị trí không thấy được giá trị; chờ chủ dự án xem trên tranh thật.
8. Vẽ sẵn cột nắng mới nằm trong phòng thử; đưa vào gr02 cần được giao riêng.
