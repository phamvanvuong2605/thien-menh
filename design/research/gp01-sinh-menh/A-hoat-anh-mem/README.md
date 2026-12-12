# GP01 · Luồng A — Hoạt ảnh mềm, lưới và khớp nối

> Đối tượng thử duy nhất: Thạch Tam. Chuyển động lấy **nguyên** từ rig V3 (`gr02-vertical-slice/labs/shared/tt3.js`, chỉ `import`, không sửa).
> Mọi hình là **tài sản thử vẽ bằng mã, không phải tranh Thạch Tam chính thức**. Số đo dưới đây là hình học và thời gian, **không phải đánh giá thẩm mỹ**. Đẹp hay không, sống hay không do chủ dự án nghiệm thu.

## Chạy

```
node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/serve.mjs
# mở http://127.0.0.1:5188/gp01-sinh-menh/A-hoat-anh-mem/labs/
```

| Việc | Lệnh |
| --- | --- |
| Kiểm thử (10 bài) | `node --test design/research/gp01-sinh-menh/A-hoat-anh-mem/tests/a.test.js` |
| Đo toàn bộ → `evidence/ket-qua.json` (khoảng 10 s) | `node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/measure.mjs` |
| Chụp ảnh, video, thời gian vẽ → `evidence/` (khoảng 2 phút) | `node design/research/gp01-sinh-menh/A-hoat-anh-mem/tools/capture.mjs` |

Hai phòng thử:
- **`labs/khop-noi/`** — A, B, C cạnh nhau, cùng tư thế, cùng tranh. Chọn tư thế (đứng, cúi, xoay người, nâng búa, gõ nặng, chuỗi động, gõ lặp V3, đời sống V3), cận cảnh từng khớp, lưới kiểm tra, tam giác, xương, vùng khe (đỏ) và lồi (xanh), ba cách nướng sáng, WebGL2 hoặc Canvas 2D, tốc độ 0,1×–1×, từng khung, "Đo cả 5 tư thế". Thông số qua URL, ví dụ `?pose=goNang&focus=khuyu&grid`.
- **`labs/thu-cap/`** — trái là đối chứng, phải bật/tắt từng thành phần. Chuyển tiếp, mức "vừa phải" hay "quá đà", phát lại khung nướng 24/12 hình/s, cận cảnh mặt và thân. Nút "Đo 120 s mọi cấu hình".

## Cách làm phép so sánh công bằng

Mỗi chuỗi xương (tay gần, tay xa, chân gần, chân xa, thân + cổ) dùng **một dải tranh duỗi thẳng**. Ba phương pháp chỉ khác cách đưa dải đó lên tư thế:

| | Cách làm |
| --- | --- |
| **A · Xoay cứng** | Cắt dải tại khớp; mỗi đoạn xoay cứng quanh khớp cha. |
| **B · Chồng lấp + vá khớp** | Mỗi đoạn kéo dài qua khớp thành nửa đĩa tròn tâm khớp (xoay quanh tâm thì biên không hở); cha vẽ đè con. B2 thêm miếng vá tròn xoay theo nửa góc gập (B1 không có). Đây là cách PRODUCTION_PACK đang định làm ("chồng 30 %"). |
| **C · Lưới biến dạng** | Lưới tam giác trên cả dải, trọng số mượt trong dải ±band·r quanh khớp. *LBS* = trộn tuyến tính ma trận (cách thông dụng). *Trộn góc* = xoay quanh khớp theo góc đã trộn (tương đương DQS trong 2D). Có thêm nếp gấp phía trong khớp theo góc gập, vạt áo bám đùi 45 %. |

Phép đo (trong `lib/body.js`, chạy được trong node):
- **Khe/xẹp** và **lồi**: lấy mẫu đĩa bán kính 1,5·r quanh khớp, so với "hình lý tưởng" (khúc thịt theo biên dải, khớp là đĩa tròn), dung sai 0,6 đơn vị. Tính theo % diện tích lý tưởng trong đĩa.
- **Kéo méo tranh**: giá trị kỳ dị của ánh xạ tranh → thế giới cho từng tam giác; % diện tích tranh méo quá 10 %.
- **Lệch hoa văn**: góc lệch của hoa văn ở đường nối nhìn thấy được.
- **Đảo mặt sáng**: mặt sáng đã nướng vào tranh nằm ngược phía so với nguồn sáng thế giới.

## Kết quả khớp nối (5 tư thế, khớp xấu nhất mỗi tư thế; `evidence/ket-qua.json`)

| Tư thế | A khe | B khe / lồi | B lệch hoa văn (B1 → B2) | C·LBS khe | C·trộn góc, band 1: khe / lồi / méo | **C·trộn góc, band 0,5**: khe / lồi / méo |
| --- | --- | --- | --- | --- | --- | --- |
| Đứng | 7,1 % | 0 / 0,2 % | 51° → 25° | 1,3 % | 0,5 / 0,2 / 11 % | **0 / 0 / 7 %** |
| Cúi | 8,9 % | 0 / 0,1 % | 63° → 31° | 2,0 % | 0,5 / 0,4 / 20 % | **0 / 0 / 14 %** |
| Xoay người | 6,5 % | 0 / 0,4 % | 47° → 23° | 1,1 % | 0,4 / 0,2 / 18 % | **0 / 0 / 13 %** |
| Nâng búa (vai 146°) | 8,1 % | 0 / 0,6 % | 146° → 73° | 1,7 % | 0,5 / 0,3 / 22 % | **0,04 / 0,1 / 16 %** |
| Gõ nặng (khuỷu 130°) | **16,2 %** | 0 / 0,1 % | 130° → 65° | **13,5 %** | 0,4 / 1,7 / 20 % | **0 / 0,3 / 13 %** |

Bề rộng dải trộn của C (trộn góc), gộp 5 tư thế: band 0,3 → khe 0 %, méo 9,9 %; 0,5 → 0,04 % / 12,6 %; 1 → 0,5 % / 18,2 %; 2,5 → 3,3 % / 23,7 %. **Dải hẹp tốt hơn dải rộng trên cả hai chỉ số.**

Chi phí CPU dựng hình một nhân vật mỗi khung (node, không vẽ): A 0,02 ms (36 tam giác), B2 0,22 ms (582), C band 0,5: 0,38 ms (3.914), C band 1: 0,46 ms (4.674).
Thời gian vẽ (Chromium không giao diện, **GPU giả lập bằng CPU**, chỉ để so tương đối): ô C WebGL2 0,5 ms so với Canvas 2D 42 ms; Canvas 2D còn lộ **đường nứt mảnh theo cạnh tam giác** (`evidence/khop-noi/canvas2d-khuyu.png`). Đo trên GPU thật và điện thoại thuộc Luồng C.

### Kết luận khớp nối

1. **A (xoay cứng) loại.** Hở rõ ở khớp gập nhiều: 16 % ở khuỷu khi gõ nặng, 6,5–9,6 % ở gối trong cả năm tư thế (V3 đứng tấn, gối luôn gập khoảng 50°). Vai và hông ít hở hơn (≤ 1,3 %) vì thân che.
2. **B kín biên nhưng không kín hình.** Khe gần 0 ở mọi tư thế; nhưng hoa văn lệch đúng bằng góc gập (130° ở khuỷu khi gõ nặng). Miếng vá B2 chỉ chia đôi độ lệch, và để lại **một đĩa tròn nhìn thấy rõ** ở khớp (cảm giác "khớp búp bê", xem `can-goNang-khuyu-grid.png`). B đủ cho khớp gập ít (cổ, eo, hông, cổ tay < 35°).
3. **C·LBS không dùng cho khớp gập mạnh.** Xẹp khuỷu 13,5 % khi gập 130° (lỗi "ống kẹo" quen thuộc của LBS).
4. **Đề xuất: lai — lưới chỉ quanh khớp, trộn góc, dải hẹp (band ≈ 0,5·r).** Ngoài dải, đỉnh có trọng số 1 nên tranh giữ nguyên từng điểm ảnh; trong dải, không khe, không xẹp, không đường nối. Giá phải trả: 7–16 % diện tích tranh bị nén hay giãn quá 10 %, tập trung ở phía trong khớp gập. Cần WebGL.
5. **Méo tranh của C phần lớn là do vẽ lớp duỗi thẳng.** Ngay ở tư thế đứng đã méo 7 % vì gối V3 luôn gập khoảng 50°. Khi có tranh thật, **vẽ dải chân ở góc gối nghỉ** (bind pose = tư thế đứng làm việc), không vẽ thẳng.
6. **Quy tắc "vẽ duỗi theo trục x, sáng từ trên trái" trong PRODUCTION_PACK §2 làm đảo mặt sáng.** Trong 240 s đời sống V3: trung bình mỗi xương bị đảo 44 % thời gian (bắp tay gần 95 %, đùi 100 %). Nướng sáng theo tư thế nghỉ giảm còn 23 %, nhưng tay xa vẫn đảo 93 % vì tay xa cầm đục hướng ngang khác hẳn lúc đứng. Chỉ chiếu sáng lúc chạy theo pháp tuyến (WebGL) là đúng ở mọi tư thế. **Đề nghị sửa quy tắc vẽ lớp: tranh lớp chỉ mang màu gốc + bóng khối nhẹ; hướng sáng do hệ thống.** Luồng C đang nghiên cứu chiếu sáng; việc này cần ghép.

## Kết quả chuyển động thứ cấp (240 s, 60 hình/s)

| Cấu hình | Đứng chờ mà còn sống¹ | Rung khăn/vạt (lần/s)² | Lặng sau nhát nặng | Chớp/phút | Thở/phút |
| --- | --- | --- | --- | --- | --- |
| Tắt tất cả (V3 gốc, không thở) | 53,7 % | 0,83 | — | 0 | 0 |
| **Bật tất cả, vừa phải** | **96,1 %** | **1,01** | **1,1 s** | 17,5 | 20 |
| Tắt riêng chuyển trọng tâm | 83,0 % | 0,82 | 1,1 s | | |
| Tắt riêng khăn và vạt áo | 90,4 % | 0,81 | — | | |
| Tắt riêng hơi thở | 93,8 % | 1,05 | 1,1 s | | 0 |
| Tắt riêng trễ đầu | 95,8 % | 1,05 | 1,3 s | | |
| Quá đà (đối chứng âm) | 100 % | **3,64** | **9,6 s** | 52,8 | 20 |

¹ Tỷ lệ thời gian đứng chờ có ít nhất một điểm (đầu, ngực, tay, gấu áo, đuôi khăn) di chuyển > 1,5 đơn vị/s. ² Số lần đảo chiều vận tốc mỗi giây khi đứng chờ; trên 1,5 coi là rung.

Chuyển tiếp giữa trạng thái, gia tốc đỉnh của tay và đầu trong 0,35 s sau mỗi lần đổi (P50 / P95, đơn vị/s²): trộn chéo 0,28 s của V3 **932 / 3.234**; quán tính (đa thức Bollo, 0,32 s) 1.109 / 3.646; cắt thẳng 1.898 / 5.403.

### Kết luận thứ cấp

1. **Chuyển trọng tâm khi đứng chờ có giá trị lớn nhất** (bỏ đi mất 13 điểm "sống"), rồi tới khăn và vạt áo (6 điểm), hơi thở (2 điểm). Ba thứ này nên giữ.
2. **"Quá đà" bị phép đo bắt ngay:** rung 3,6 lần/s, khăn lắc gần 10 s sau một nhát. Ngưỡng 1,5 lần/s phân biệt được "sống" với "rung". Bộ "vừa phải" có cản đủ: mọi lò xo lặng trong khoảng 1 s.
3. **Quán tính không thắng trộn chéo trên rig V3.** Đỉnh gia tốc cao hơn 19 %. Trộn chéo 0,28 s hiện tại giữ nguyên. Cắt thẳng tệ nhất (gấp đôi). Quán tính chỉ đáng dùng khi phải bỏ việc tính hai tư thế cùng lúc vì hiệu năng.
4. **Chớp mắt, ánh mắt, phản lực không thể hiện qua phép đo vị trí.** Mắt quá nhỏ so với ngưỡng. Phản lực còn làm đầu chuyển động *ít hơn* sau nhát nặng (103 so với 182 đơn vị/s) vì ngực bật ngược lại cú lao tới của V3. Giá trị của ba thành phần này **chỉ chủ dự án nhìn mới kết luận được** (cận cảnh mặt, 0,25×).
5. **Vẽ từng khung không thay được rig cho Thạch Tam.** Rig dùng 5,1 MB kết cấu. Khung nướng cùng độ nét cần khoảng 2,5 MB mỗi khung chưa nén, tức 1,4 GB cho 24 s chuyển động ở 24 hình/s (712 MB ở 12 hình/s), chỉ cho một mức mỏi và không nhìn theo, không phản lực. Giữ đề xuất của PRODUCTION_PACK: vẽ tay chỉ 2–4 khung cho khoảnh khắc đặc biệt.

## Điều chưa làm hoặc chưa biết

- **Chưa có tranh thật.** Tranh thử có nét sọc và gân để lộ méo; tranh bán hiện thực thật có thể che méo tốt hơn hoặc tệ hơn. Cần chạy lại `measure.mjs` khi có lớp tranh (bước 6.2–6.3 của PRODUCTION_PACK).
- **"Khớp rối" và nếp vải chưa đo được bằng số.** Nếp gấp ở C là lớp tô tối theo góc gập, chỉ là nguyên mẫu.
- **Xoay người** trong 2D nghiêng ¾ chỉ dựng được kiểu "quay lại phía sau" (dáng phanUng của V3). Xoay thân thật sự cần khung thay thế thân hoặc lưới có hình dạng thay đổi; chưa thử.
- **Chưa đo hiệu năng thật.** Mọi thời gian ở đây là CPU node hoặc GPU giả lập. Không có kết luận về điện thoại.
- Cổ chân và bàn chân vẫn là lớp cứng ở cả ba phương pháp.

## Bàn giao cho phòng thử tích hợp

- `lib/body.js`: `skeleton(S)` đổi kết quả `solve()` của V3 thành xương; `buildGeometry(sk,'C',{skin:'rot',band:.5})` trả tam giác có toạ độ tranh; các hàm đo. Không phụ thuộc DOM.
- `lib/life2.js`: `new Life2({on, blend, tune}).step(dt)` trả `{S, sk, extra, skirtAdd}` để vẽ; `runSecondary()` để đo.
- `lib/render.js`: bộ vẽ WebGL2 tối giản (chiếu sáng theo pháp tuyến, lưới kiểm tra, nếp gấp) và bộ vẽ Canvas 2D để đối chứng.
- Định dạng cấu hình nhân vật thuộc Luồng B; khi ghép cần thêm cho mỗi dải: các điểm khớp `x[]`, biên `prof`, `band`.

Bằng chứng: `evidence/ket-qua.json` (mọi số), `evidence/capture.json`, ảnh `evidence/khop-noi/*.png`, `evidence/thu-cap/*.png`, video `evidence/khop-noi/chuoi-5-tu-the.mp4`, `evidence/thu-cap/doi-chung-12s.mp4`.
