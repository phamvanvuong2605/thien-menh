# GP01 · D — Phòng thử tích hợp Sinh Mệnh

> Gộp những giải pháp **đã chứng minh giá trị** ở ba luồng thành một phòng thử chạy được. Không ép dùng mọi công nghệ đã thử.
> Mọi mã của A, B, C, rig V3 và cảnh Vách Thợ được **import**, không sửa. Không tệp nào ngoài thư mục này bị thay đổi.
> Nhân vật là **tài sản thử vẽ bằng mã, không phải tranh Thạch Tam chính thức**. Số đo là hình học và thời gian, không phải đánh giá thẩm mỹ.

## Mở

```
node design/research/gp01-sinh-menh/D-tich-hop/tools/serve.mjs          # thêm --lan để mở từ điện thoại cùng mạng
# mở http://127.0.0.1:5198/gp01-sinh-menh/D-tich-hop/
```

| Việc | Lệnh |
| --- | --- |
| Kiểm thử phần ghép (6 bài, không cần trình duyệt) | `node --test design/research/gp01-sinh-menh/D-tich-hop/tests/d.test.js` |
| Kiểm chứng trên Chromium thật → `evidence/` (khoảng 8 phút) | `node design/research/gp01-sinh-menh/D-tich-hop/tools/verify.mjs [all\|shots\|sep\|perf]` |

Tham số URL: `view=split|scene|neutral`, `paintL=` và `paint=x|rest|live`, `sep=giu|phoiSang|nenToi|nenSang`, `cond=14h|15h|16h30|17h|17h45|18h30` hoặc `minute=`, `zoom=all|khuyu|goi|mat`, `source=mesh|asm`, `method=C|B|A`, `pose=life|dung|cui|xoay|nangBua|goNang`, `grid`, `n=1..4`, `off=tho,chop,…`, `noao`, `nocast`, `nokey`, `nobounce`, `norim`, `nodeb`.

## Trong phòng thử có gì

| Phần | Chọn gì | Vì sao (luồng, số đo) |
| --- | --- | --- |
| Khớp | **Lưới chỉ quanh khớp, trộn góc, dải 0,5·r** (WebGL2). Xoay cứng và chồng lấp còn trong danh sách để đối chứng | A: xoay cứng hở 16 % ở khuỷu khi gõ nặng; lai: khe 0–0,04 %, méo tranh 7–16 % tập trung phía trong khớp |
| Chuyển động thứ cấp | Bộ "vừa phải" của A, trộn chéo 0,28 s của V3. Bảy công tắc riêng | A: chuyển trọng tâm đáng giá nhất (−13 điểm "sống" khi tắt), rồi khăn/vạt (−6), thở (−2). Chớp mắt, ánh mắt, phản lực: phép đo không thấy, **chủ dự án xem** (cận "Mặt", 0,25×) |
| Ánh sáng | Mô hình theo giờ của C, chạy trong shader | Nhân vật và cảnh đọc cùng cột nắng |
| Bóng | Bóng tiếp xúc luôn có; bóng đổ dùng lại bóng dáng thu nhỏ ¼, **chỉ khi có nắng** | C: cách vẽ lại nhân vật của Lab 07 tốn ≈ 5 ms/nhân vật, cách mới ≈ 0,7 ms; trong bóng vách không thể có bóng đổ rõ |
| Nguồn hình | (1) dải lưới thử của A; (2) **cấu hình lắp ráp JSON của B** (nút "Nạp cấu hình B…", nhận `.json` xuất từ Assembly Lab và ảnh PNG/WebP) | Chứng minh gói của B chạy trong cảnh, cùng nguồn sáng |
| Hồ sơ kỹ thuật | "Xuất cấu hình phòng thử" → `sinh-menh.profile.json`; nạp lại qua cùng nút | Ghi lựa chọn để Codex bật đúng; xuất → nạp → xuất cho kết quả giống hệt (verify) |
| Không đưa vào | Vẽ từng khung (A: 1,4 GB so với 5 MB của rig), quán tính thay trộn chéo (A: giật hơn 19 %), LBS (A: xẹp khuỷu 13,5 %), bóng lọc `blur()` mỗi khung (C) | Đã đo và thua |

Phát: tạm dừng, từng khung tới và **lùi** (mô phỏng lại tất định), tốc độ 1 / 0,5 / 0,25 / 0,1×, năm tư thế thử của brief (đứng, cúi, xoay người, nâng búa, gõ nặng), cận khuỷu/vai, hông/gối, mặt, lưới kiểm tra.

## Hai quyết định đang chờ chủ dự án: phòng thử chỉ trình bày, không chọn thay

### 1. Quy tắc vẽ lớp

Chế độ mặc định **"Trái / phải trong cảnh"**: trái là quy tắc hiện hành (PRODUCTION_PACK §2: vẽ sẵn sáng trên-trái, lớp duỗi trục x), phải là đề xuất (màu gốc + khối mềm, hướng sáng do hệ thống). Đổi giờ để thấy nắng đi qua. Có thêm phương án trung gian (vẽ sẵn sáng nhưng giữ hướng model sheet).

Ảnh: `evidence/so-sanh-quy-tac-ve-15h00.png`, `…-17h05.png`, `…-17h45.png`. Ở 17:05, nắng đến từ phải; lớp vẽ sẵn vẫn sáng phía trên-trái.

Giới hạn: đầu, bàn chân, búa, đục là lớp cứng vẽ sẵn sáng ở **cả hai** ô (tài sản thử của A). Theo A, B, C, búa và tay cầm búa là chỗ có thể cần normal map nếu duyệt đề xuất.

### 2. Tách nền khi đứng giữa nắng (phép thử nheo mắt, ngưỡng 30/255)

Bốn phương án trong ô chọn. Bấm **"Đo tách nền"** để đo ở giờ đang xem. Kết quả `evidence/verify.json` (chênh độ sáng nhân vật so với đúng phần nền phía sau; âm = nhân vật tối hơn nền):

| Giờ | Nguồn hình | Giữ nguyên | Hạ phơi sáng (×0,8 khi nắng đủ) | Làm tối đá sau lưng | Làm sáng đá sau lưng |
| --- | --- | --- | --- | --- | --- |
| 17:05 | Dải A, quy tắc hiện hành | −41 | −49 | −32 | −59 |
| 17:05 | Dải A, đề xuất | −36 | −44 | **−28 (chưa đạt)** | −53 |
| 17:45 | Dải A, đề xuất | −37 | −45 | **−29 (chưa đạt)** | −54 |
| 17:05 | Lớp B (sáng ảnh ghép của C) | **−18 (chưa đạt)** | −34 | **−4 (chưa đạt)** | −39 |
| 17:45 | Lớp B | **−21 (chưa đạt)** | −35 | **−8 (chưa đạt)** | −41 |
| 15:00 | Cả hai | đạt (−38 đến −58), phương án không tác động vì không có nắng | | | |

Điều rút ra:
- **Kết quả phụ thuộc độ sáng thật của tranh.** Dải thử của A tối hơn nên đạt ngay; lớp thử của B sáng hơn nên trượt (−18, còn tệ hơn −24 của C). Phải đo lại trên tranh chính thức.
- **Nhân vật đang tối hơn nền** (≈ 50–78 so với ≈ 95/255). Vì vậy "làm tối mặt đá phía sau" (một phương án C nêu) **làm xấu đi**. Ghi lại như một kết quả thất bại.
- **Hạ phơi sáng khi đứng trong nắng là phương án duy nhất đạt ở cả hai bộ tranh** mà không sửa tranh nền. Làm sáng đá phía sau cũng đạt nhưng là sửa tranh nền gr02, ngoài phạm vi.
- Chọn phương án nào vẫn là việc của chủ dự án. Mặc định "Giữ nguyên".

## Hiệu năng (Chromium không giao diện, máy chủ đám mây, **không GPU thật**)

Thời gian mỗi khung đo đồng bộ (`LAB.cost`, đã ép vẽ xong), ms, trung bình / p95. "Nhân vật" là phần vẽ nhân vật (WebGL + chép sang cảnh + bóng).

| | 1366×768 | 1920×1080 | "điện thoại" mô phỏng 844×390, DPR 3, CPU ÷4 |
| --- | --- | --- | --- |
| Nền trung tính, 1 nhân vật | 8,2 / 11,9 (nhân vật 6,3) | 16,6 / 19,5 | 7,0 / 8,6 |
| Nền trung tính, 4 nhân vật | 30 / 34 | 57 / 73 | 25 / 34 |
| Cảnh Vách Thợ, 1 nhân vật | 21,9 / 23,9 (nhân vật 3,1) | 56,8 / 60 (nhân vật 4,1) | 13,4 / 17,6 |
| Cảnh, 1 nhân vật, tắt bóng đổ | 23,0 / 26,4 | 52,6 / 54,5 | 12,7 / 15,0 |
| Cảnh, 4 nhân vật | 39 / 55 (nhân vật 12,9) | 67 / 72 | 33 / 45 |
| Lớp B Canvas 2D, nền trung tính | 4,7 / 5,3 | | |

FPS đo thụ động bằng `requestAnimationFrame` trong 6 s: nền trung tính 60; cảnh 39 ở 1366×768; "trái / phải" 4,7 (hai cảnh vẽ ở độ phân giải gấp 3 để cắt cận: chỉ để so sánh bằng mắt, không phải chế độ chơi). Bộ nhớ JS 7–18 MB. Kết cấu nhân vật thử 7,4 MB khi đã nạp hai bộ tranh (trái và phải), có mipmap.

Điều rút ra (tương đối, cùng môi trường):
- **Cảnh nền vẫn là nút thắt**, nhân vật chiếm 3–4 ms trong 22–57 ms. Khớp với C.
- Bóng đổ kiểu mới không đo được chênh lệch (nằm trong nhiễu).
- Ở nền trung tính, nhân vật đắt hơn (6,3 ms) vì vẽ to gấp nhiều lần; phần lớn là raster bằng CPU của SwiftShader và bước chép canvas WebGL sang Canvas 2D. Trong game nên vẽ nhân vật thẳng vào lớp WebGL và gộp atlas (14 lần vẽ → 1, theo C).
- Số "điện thoại" thấp hơn máy tính chỉ vì khung vẽ nhỏ hơn. **Không có kết luận nào về điện thoại thật.** Cách lấy bằng chứng: `serve.mjs --lan` rồi mở trên điện thoại, hoặc `C-…/bench/bench-mot-tep.html`.

## Ảnh bằng chứng (`evidence/`)

`so-sanh-quy-tac-ve-*.png` (quyết định 1) · `tach-nen-*.png` (quyết định 2, gồm `tach-nen-B-phoi-sang-17h05.png`) · `go-nang-khuyu-luoi.png` và `go-nang-khuyu-xoay-cung-doi-chung.png` (cùng khung, lai so với xoay cứng: thấy khe ở khuỷu) · `nang-bua-xoay-cung-trai-vs-lai-phai.png` · `nguon-B-lap-rap-*.png` · `can-mat-15h.png`. Tất cả: 0 lỗi console.

## Điều chưa làm hoặc chưa biết

- **Chưa có tranh thật.** Mọi kết luận về méo tranh, nếp vải, thần thái phải kiểm lại khi có lớp chính thức.
- **Hai đường vẽ chưa gặp nhau:** lưới lai (A) cần tranh dải liền theo chuỗi xương; định dạng B là bộ phận rời. Phòng thử chạy được cả hai nhưng chưa có bộ chuyển từ cấu hình B sang dải lưới. Đây là quyết định sản xuất (xem QUY_TRINH.md, "Điểm còn mở" 3).
- Mắt, khăn của Life2 chỉ có ở dải lưới A. Với nguồn B, khăn và mắt chưa được gắn (B không có lớp riêng cho chúng).
- Sương theo chiều sâu, che khuất tiền cảnh, viền sáng Canvas đã có trong phòng thử của C, không đưa lại vào đây vì không đổi kết luận.
- Chưa đo trên GPU thật và điện thoại thật.

## Tệp

```
index.html                 giao diện
js/app.js                  vòng lặp, khung nhìn, đo tách nền, đo chi phí, xuất/nạp hồ sơ kỹ thuật
js/light.js                ánh sáng theo giờ (C) + công tắc của 2 quyết định chờ duyệt (thuần, kiểm thử được)
js/glchar.js               shader WebGL2: hình học của A, công thức sáng của C
js/assembly.js             nạp cấu hình lắp ráp B (JSON + ảnh)
tests/d.test.js            6 bài node
tools/serve.mjs, tools/verify.mjs
evidence/                  verify.json + ảnh
QUY_TRINH.md               quy trình model sheet → nhân vật trong cảnh
BAN_GIAO_CODEX.md          hồ sơ bàn giao Codex
```
