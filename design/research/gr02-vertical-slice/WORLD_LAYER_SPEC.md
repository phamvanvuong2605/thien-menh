# WORLD_LAYER_SPEC — Chiều ở Vách Thợ

> Đặc tả không gian, lớp cảnh và camera. Mã tham chiếu: `labs/shared/scene.js` (`WORLD`, `PLACES`, `buildScene`, `frameCamera`, `applyLayer`) và `labs/shared/vachtho.js` (thứ tự vẽ).
> Bằng chứng: `evidence/lab01/X-lop-t2.png` (cảnh tách lớp), `A-*.png`, `B-doc-t3.png`, `mobile-390-t3.png`.

---

## 1. Hệ toạ độ

- Thế giới rộng **2400 × 1600** đơn vị. Gốc ở góc trên trái, trục y hướng xuống.
- **Mặt sân** (thềm đá) ở y = 1262. Mọi nhân vật và phiến đá đặt chân tại đây.
- 1 đơn vị thế giới bằng 1 px ở zoom 1 (khung 1600 × 900 trên màn ngang).
- Bố cục theo trục x: 0–440 trụ đá và bậc chuông; 440–1080 khoảng không sáng (Lạc Nhi, bãi đá mau); 1080–2400 vách thợ (Thạch Tam, giàn, Bích Tử, phiến dạy học, vũng nước, lối sang Lão Bích ở mép phải).

## 2. Các lớp

| ID | Parallax p | Độ phân giải lưu | Nhòe | Phủ màu | Nội dung | Tĩnh hay động |
| --- | --- | --- | --- | --- | --- | --- |
| `L0_khiquyen` | 0,05 | ½ | — | — | Dải chuyển sắc trời hang; quầng sáng Thiên Khẩu trên trái | Tĩnh |
| `L1_vachxa` | 0,18 | ½ | 2 px | xám sương 30 % | Vách bên kia hố sụt, vệt nước, dây leo, một thác mảnh | Tĩnh (thác có thể lấp lánh, chưa làm) |
| *sương đáy* | 0,50 | kết cấu 1024 × 256 lặp | — | — | Dải sương Vụ Để, trôi 5 đv/s | **Động** |
| `L2_xomtreo` | 0,45 | ¾ | 1,1 px | xám 14 % | Vách giữa bên trái; 5 nhà treo của Đê Ngữ Thôn, thang dây | Tĩnh (đèn có thể chập chờn, chưa làm) |
| `L3_santho` | **1,00** | 1 | — | — | Trụ đá, bậc chuông, dây vịn, vách thợ và các bậc khai, mặt khai mới, khối vân K, Bích Tử, mặt sân, sỏi, mạt đá, vũng nước, giỏ dụng cụ | Tĩnh |
| *giàn tre và dây* | 1,00 | vẽ mỗi khung | — | — | Giàn đứng yên; dây là con lắc tắt dần, chịu gió và cú gõ nặng | **Động** |
| *phiến đá mau* | 1,00 | vẽ mỗi khung | — | — | 6 phiến: bóng ướt, ánh ấm, viền khi trỏ chuột, vết nứt | **Động** (ánh ấm) |
| *giọt nước* | 1,00 | mỗi khung | — | — | Giọt đọng phồng dần, rơi có gia tốc, gợn tròn | **Động** |
| *nhân vật* | 1,00 | mỗi khung | — | — | Thạch Tam, Lạc Nhi (bóng mực có viền sáng) | **Động** |
| *cỏ, dương xỉ* | 1,00 | mỗi khung | — | — | 7 cụm, lệch pha, uốn theo cơn gió | **Động** |
| *cột sáng và bụi* | 0,85 | mỗi khung | 14 px | blend screen | Cột chéo từ Thiên Khẩu; bụi chỉ hiện trong cột | **Động** |
| *lớp Hợp Hưởng* | 1,00 | mỗi khung | — | — | Mống mắt, vòng nở, sương mở, sợi khí | **Động** |
| *Hồi Điểu* | 1,00 | mỗi khung | — | — | 4 con | **Động** |
| *sương gần* | 1,10 | kết cấu lặp | — | — | Dải sương mỏng trước sân, 9 đv/s | **Động** |
| `L5_tiencanh` | 1,22 | 1 | 3 px | — | Trần đá với rễ treo (trên phải), mỏm đá và dương xỉ đen (dưới trái) | Tĩnh |
| *phân loại màu* | màn hình | — | — | soft-light | Hổ phách tăng dần sau 17:00; tối mép (vignette) | Theo giờ |

**MUST:** thứ tự vẽ đúng như bảng trên (từ trên xuống dưới là từ xa tới gần). Nhòe và phủ màu áp **một lần** khi dựng lớp, không áp mỗi khung.

## 3. Công thức parallax

Một lớp có hệ số p được vẽ với phép biến đổi:

```
screenX = zoom·(x − (W/2 + (camX − W/2)·p)) + viewW/2
screenY = zoom·(y − (H/2 + (camY − H/2)·p)) + viewH/2
```

Với p = 1, lớp đi cùng camera (mặt chơi). Với p < 1, lớp lùi lại. Với p > 1, lớp gần hơn và trôi nhanh hơn.

## 4. Camera

| Khung | Điều kiện | Thấy | Tâm mặc định |
| --- | --- | --- | --- |
| A (ngang) | rộng ≥ cao × 1,05 | cao 900 đơn vị | x = 1060; mép dưới khung cách mặt sân 68 đơn vị |
| B (dọc, tam viễn) | cao > rộng × 1,05 | rộng 760 đơn vị | x = 820 (bãi đá mau); thấy miệng sáng phía trên |

- Lia máy: kéo nền hoặc phím ← →. Giới hạn x trong [700; 1900].
- **Quyết định mở Q-L1:** trên màn dọc, camera có tự đi theo sự kiện không (ví dụ lia về Thạch Tam khi đá tách)? Đề xuất: **không tự lia**. Chỉ dùng phụ đề có hướng ▸ và để người chơi tự lia, giữ quyền tự do nhìn.

## 5. Vị trí (PLACES)

| Mục | x | y (chân) | Kích thước | Ghi chú |
| --- | --- | --- | --- | --- |
| Bậc chuông (thấp nhất) | 420 | 1210 | rộng 96 | 7 bậc dốc lên trái |
| Đá Lạc Nhi ngồi | 690 | 1262 | rộng khoảng 90, cao 44 | |
| VT4 Sỏi trả lời | 560 | 1262 | 34 × 46 | Cụm L |
| VT5 Đá tai mèo | 612 | 1262 | 40 × 66 | Cụm L |
| VT1 Gốc sung | 820 | 1262 | 62 × 118 | Cụm V |
| VT2 Đá mắt | 905 | 1262 | 48 × 84 | Cụm V |
| VT3 Đá lưng | 968 | 1262 | 40 × 60 | Cụm V |
| TS Phiến dạy học | 1700 | 1262 | 46 × 72 | |
| Thạch Tam (hông) | 1372 | 1262 | | Chân ở x + 36 và x − 30 |
| Mũi đục, khối vân K | 1452 | 1150 | khối 170 × 224 | 4 dải vân cách nhau 18 |
| Giàn tre | 1380 | đỉnh 640 | | |
| Bích Tử | 1600 | 610 | 210 × 150 | |
| Giọt nước, vũng | 1838 / 1830 | 780 / 1270 | | |
| Miệng hang (Lão Bích) | 2230 | 1262 | | Ngoài lát cắt |

## 6. Vùng an toàn cho giao diện

- Ngang: phụ đề ở 14 px từ đáy; nút Nghe 72 px ở góc dưới trái; dòng gợi ý ở góc trên phải với độ đục 75 %.
- Dọc (≤ 640 px): phụ đề nâng lên 104 px để không đè nút Nghe.
- Không đặt phiến đá tương tác trong 90 px sát mép dưới khung dọc.

## 7. Đặc tả xuất lớp cho họa sĩ

- Mỗi lớp tĩnh là một tệp **WebP có alpha** (PNG khi làm việc), vẽ ở **2× độ phân giải lưu** trong bảng trên để màn hình mật độ cao hiển thị sắc nét.
- Tên tệp: `vtc_<id>_<biến thể giờ>.webp`, ví dụ `vtc_L3_santho_chieu.webp`.
- Vẽ **liền mạch ngoài khung**: lớp có p < 1 cần lề thêm 12 % mỗi bên; lớp p > 1 cần 25 %.
- Phiến đá mau, giàn, dây, nhân vật và cỏ là **tài sản riêng có điểm neo ở chân**, không vẽ dính vào lớp sân.
- Mặt sân và các vật đứng trên sân phải dùng **cùng một hướng sáng**: trên trái, khoảng 35° so với phương thẳng đứng.
- Kết cấu sương là ảnh xám lặp ngang liền mạch, 1024 × 256 (alpha = độ đặc).

## 8. Ngân sách hiệu năng (đo tạm thời)

- Phòng thử chạy toàn bộ cảnh ở 1600 × 900 trong Chrome không giao diện **không có lỗi console**. Chưa đo khung hình mỗi giây trên điện thoại thật.
- Lớp tĩnh lưu khoảng 15 MB (sân ở độ phân giải 1) cộng 4–8 MB các lớp xa. Có thể giảm bằng WebP và cắt vùng trong suốt.
- Chế độ **Nhẹ** (theo ART_DIRECTION): bỏ sương gần, bụi, cột sáng thở, cỏ động. Giữ sương đáy tĩnh và mọi tín hiệu Hợp Hưởng.
- Chế độ **giảm chuyển động**: dừng trôi sương, dừng con lắc dây, vòng Hợp Hưởng hiện tĩnh. Mống mắt vẫn co (đó là thông tin, không phải trang trí).
