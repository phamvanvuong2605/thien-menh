# ANIMATION_BIBLE — Chiều ở Vách Thợ

> **Bằng chứng:** `evidence/lab02/frame.mp4` (8 giây, V1 thô bên trái, V2 có trọng lượng bên phải), các ảnh khung khóa `frame-t*.png`, ảnh Lạc Nhi `lacnhi-t*.png`. Phòng thử: `labs/02-thach-tam/` (có chế độ 0,1×, bóng khung khóa, âm thanh); thêm `?who=ln` để xem Lạc Nhi.
> **Giới hạn:** nhân vật trong phòng thử là hình nhân bóng mực dựng bằng mã để kiểm chứng **chuyển động**. Hình vẽ chính thức do họa sĩ làm theo lớp bộ phận (mục 2).

---

## 1. Nguyên tắc

1. **Trọng lượng đến từ thời gian, không từ số khung.** Lấy đà lâu, giáng nhanh, giữ hình lúc chạm, dư âm chậm.
2. **Mắt thợ đá nằm ở mũi đục, không ở búa.** Đầu luôn hướng về mũi đục, theo sau bằng lò xo (khoảng 3,2 Hz). Đây là chi tiết khiến người xem tin anh là thợ thật.
3. **Chân cắm đất.** Chân dùng IK hai đoạn tới điểm cố định trên sân, nên trượt chân là 0 px khi đứng làm việc.
4. **Chuyển động nhân vật luôn liên quan tới âm thanh.** Nhát gõ trùng khung với tiếng gõ. Thạch Tam *đứng nghe* trước khi tiếng về. Lạc Nhi *ngừng đung đưa chân* khi đang chờ.
5. **Không thêm khung cho đủ số.** Khung chỉ thêm ở chỗ mắt cần: đỉnh đòn, lúc chạm, lúc giật mình.

## 2. Phương thức triển khai: so sánh và đề xuất

| Phương thức | Ưu | Nhược | Đề xuất |
| --- | --- | --- | --- |
| Khung vẽ tay (sprite) | Chất tranh cao nhất | Mỗi biến thể là vẽ lại. Nối với IK hay hướng nhìn rất khó. | Dùng cho **khoảnh khắc đặc biệt**: lúc đá tách, Lạc Nhi cười. |
| **Cắt lớp + xương 2D + IK + lò xo** (phòng thử đang dùng) | Một bộ tranh, vô số nhịp. Chân cắm đất bằng IK. Đầu nhìn theo mục tiêu. Vải phản ứng với gió và với cú giật. | Cần họa sĩ vẽ đúng lớp bộ phận và khớp nối. | **Đề xuất làm nền** cho cả ba nhân vật. |
| Kết xuất 3D sang sprite | Ánh sáng nhất quán | Cần dựng rig và mô hình mới. ART_DIRECTION 0.3.5e đã ghi chưa có rig. | Không đề xuất cho lát cắt này. |

**Đề xuất:** hệ **lai**. Xương 2D cắt lớp chạy toàn bộ chuyển động liên tục; vài khung vẽ tay chèn vào đúng khoảnh khắc. Runtime có thể là Canvas tự viết (như phòng thử) hoặc một runtime xương 2D có giấy phép phù hợp. Đây là quyết định mở Q-N1, Codex đánh giá.

**Lớp bộ phận cần vẽ cho mỗi nhân vật** (PNG/WebP có alpha, vẽ ở 2× kích thước hiển thị): đầu nhìn nghiêng (kèm khăn hoặc tóc), cổ, thân trên, thân dưới hoặc vạt áo, đai, bắp tay ×2, cẳng tay ×2, bàn tay ×2 (một nắm, một mở), đùi ×2, cẳng chân ×2, bàn chân ×2. Thêm dụng cụ: búa, đục. Mỗi lớp khai báo **điểm khớp** (pivot) và hướng xương.

## 3. Danh sách hoạt ảnh

| Nhân vật | Hoạt ảnh | Thời lượng | Vòng lặp | Khung khóa | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| Thạch Tam | **Chu kỳ đục ba nhanh một chậm** | 8 s + nghỉ 0,8–5,5 s | Có, nghỉ không đều | 18 | Mục 4 |
| Thạch Tam | Đứng nghe (trong chu kỳ) | 3,45–4,35 s | — | 2 | Nghiêng đầu, nín thở |
| Thạch Tam | Giật mình khi đá tách | 4,0–4,35 s | — | 1 | Hông lùi, đầu ngửa |
| Thạch Tam | Cúi xem vết tách, sờ bằng tay | 4,4–6,2 s | — | 2 | Tay rời đục |
| Thạch Tam | Nghỉ giữa hai lượt | 0,8–5,5 s | Có | 1 + nhịp thở | Thời gian nghỉ không đều |
| Thạch Tam | Quay nhìn người chơi khi bị Khiếu | 0,6 s | — | 2 | Cần vẽ (CR01: "Nứt chỗ đó thì vô dụng") |
| Lạc Nhi | Ngồi đung đưa chân | 14 s | Có | — | Hai con lắc lệch pha, có tắt dần |
| Lạc Nhi | Cúi thì thầm vào đá | 0,6–1,1 s | — | 2 | Tay khum quanh miệng |
| Lạc Nhi | Nghe | 1,4–4 s | — | 1 | **Chân ngừng đung đưa**, đầu nghiêng tai |
| Lạc Nhi | Cười | 0,9 s | — | 1 + rung | Vai nảy khoảng 5 Hz, tắt dần; tay che miệng |
| Lạc Nhi | "Chậc" (hai câu về lệch nhau) | 1,8 s | — | 1 | Đầu cúi, vai xệ |
| Hồi Điểu | Bay, lượn, đổi hướng | liên tục | — | 2 dáng cánh | Mục 6 |

## 4. Chu kỳ đục của Thạch Tam

### 4.1 Nhịp và quan hệ với Hợp Hưởng

Bốn nhát đi vào bốn dải vân có độ trễ khác nhau. Sau mỗi nhát, mũi đục dời xuống một dải (18 đơn vị). Đây là thay đổi nhỏ nhưng có nghĩa: người xem thấy anh *chọn* chỗ gõ.

| Nhát | Thời điểm | Dải | Độ trễ của dải | Tiếng về lúc |
| --- | --- | --- | --- | --- |
| 1 nhanh | 0,0 s | Vân một | 4 nhịp | **4,0** |
| 2 nhanh | 0,5 s | Vân hai | 3,5 nhịp | **4,0** |
| 3 nhanh | 1,0 s | Vân ba | 3 nhịp | **4,0** |
| 4 chậm | 2,5 s | Vân bốn | 1,5 nhịp | **4,0** |

Ở 4,0 s, bốn tiếng hợp lại và **đá tách theo vân**. Hoạt ảnh phải cho thấy anh *biết* điều đó sẽ xảy ra: từ 3,45 s anh hạ búa, đứng yên và nghiêng tai. Đó là manh mối hình ảnh quan trọng nhất cho người chơi rằng "có gì đó đang đến".

### 4.2 Bảng khung khóa (V2)

Toạ độ đầu búa tính so với chuôi đục (đơn vị thế giới). "Ngả" là góc thân ra trước (độ). "Hạ" là độ hạ hông (px).

| t (s) | Tư thế | Đầu búa (dx, dy) | Ngả | Hạ | Nội suy vào khung này |
| --- | --- | --- | --- | --- | --- |
| −0,36 | Chuẩn bị | (−4, −12) | 12 | 0 | êm hai đầu |
| −0,11 | Lấy đà nhỏ (cổ tay, khuỷu) | (−8, −36) | 10 | 0 | êm hai đầu |
| 0,00 | **Chạm** | (0, 0) | 14 | 1 | **tăng tốc (bậc ba)** |
| 0,04 | Giữ hình lúc chạm | (0, 0) | 14 | 1,2 | tuyến tính |
| 0,15 | Nảy lại | (−3, −11) | 12,5 | 0,4 | giảm tốc (bậc ba) |
| *…lặp cho nhát 2 (0,5 s) và nhát 3 (1,0 s)…* | | | | | |
| 1,42 | Thu búa | (−6, −16) | 11 | 0,2 | giảm tốc |
| 1,95 | Đưa búa qua vai | (−40, −84) | 3 | −1 | êm hai đầu |
| 2,30 | **Đỉnh** (hít vào, thân ngả sau) | (−74, −112) | −4 | −2,5 | giảm tốc |
| 2,37 | **Treo ở đỉnh** | (−76, −114) | −5 | −2,6 | tuyến tính |
| 2,50 | **Chạm nặng** | (0, 0) | 19 | 4 | **tăng tốc**, đi theo cung |
| 2,58 | **Giữ hình lúc chạm** (80 ms) | (0, 0) | 19 | 4,2 | tuyến tính |
| 2,90 | Nảy lại | (−10, −24) | 14 | 1,5 | giảm tốc |
| 3,45 | Hạ búa ngang hông | (−44, 46) | 12 | 0,6 | êm hai đầu |
| 3,95 | **Đứng nghe** | (−44, 46) | 11 | 0,3 | êm hai đầu |
| 4,35 | **Giật mình nhẹ** khi đá tách | (−48, 48) | 7 | −1,2 | giảm tốc |
| 5,40 | Cúi vào xem | (−30, 44) | 24 | 1 | êm hai đầu |
| 6,30 | Đứng thẳng | (−36, 40) | 13 | 0,4 | êm hai đầu |
| 7,40 | Nghỉ | (−30, 30) | 12 | 0 | êm hai đầu |
| 7,64 | Chuẩn bị lượt sau | (−4, −12) | 12 | 0 | êm hai đầu |

- **Cung đường:** từ đỉnh tới lúc chạm, đầu búa đi theo cung qua vai (biên độ 22 đơn vị), không đi thẳng.
- **Giữ hình lúc chạm:** nhát nhanh 40 ms, nhát nặng 80 ms. Giữ lâu hơn thì nhịp ba nhanh mất độ liền mạch.
- **Đục giật lùi** 2 px trong 60 ms đầu sau mỗi lần chạm.
- **Nhịp thở:** ngực xoay ±1,2° theo chu kỳ khoảng 3,6 giây. Hít thêm 1,6° khi lấy đà nặng, thở ra 1,4° sau lúc chạm (kèm tiếng thở mũi rất nhỏ trong âm thanh).
- **Thân dưới:** hông đi theo lò xo 7 Hz, nên lúc chạm hông "lún" muộn hơn búa một chút. Phần trễ này chính là cảm giác trọng lượng.
- **Lò xo thứ cấp:** vạt áo 4 điểm, đuôi khăn 4 điểm, tay áo 3 điểm. Tất cả chịu gió, chịu trọng lực và phản ứng với cú giật.

### 4.3 V1 thô (đối chứng)

Cùng các khung khóa nhưng: nội suy tuyến tính, không giữ hình lúc chạm, thân không ngả, đầu không trễ, không thở, không lò xo. Đặt hai bản cạnh nhau ở tốc độ 0,25× sẽ thấy V1 đi *đều như máy*. Ở V2, anh **gom sức, buông, rồi dừng lại nghe**.

### 4.4 Ảnh tiếp xúc từ video (1,9–2,7 s, mỗi ảnh cách 0,1 s)

Đỉnh đòn giữ được hai ảnh liền nhau (đúng ý đồ "treo"). Cú giáng nằm trọn giữa hai ảnh (dưới 0,13 s). Ảnh chạm cho thấy thân đổ về trước. Xem `evidence/lab02/frame.mp4`.

## 5. Lạc Nhi

- Ngồi trên tảng đá, mặt quay về các phiến nhỏ bên trái (vẽ lật).
- **Đung đưa chân:** hai con lắc có tần số 2,2 và 2,57 rad/s, lệch pha 1,7 rad, có tắt dần. Khi *thì thầm* hoặc *nghe*, mục tiêu biên độ về 0, nên chân chậm dần rồi dừng. **Sự im của chân là cách hoạt ảnh nói "nó đang chờ tiếng".**
- **Cười:** vai nảy với biên độ tắt dần trong 0,9 giây, một tay lên che miệng.
- **Chậc:** đầu cúi theo lò xo 2,6 Hz, vai xệ 7 px và hồi lại trong khoảng 1,8 giây.
- **Đầu:** khi rảnh, đầu lướt nhìn theo đàn Hồi Điểu. Khi thì thầm và nghe, đầu nhìn phiến đá và nghiêng tai thêm 0,28 rad.
- Các phản ứng **được kích hoạt bởi tiếng về thật trong trường Hợp Hưởng**, không bởi đồng hồ kịch bản. Nếu người chơi làm hỏng trò của cô bé (ví dụ khiếu làm nứt phiến của nó), phản ứng sẽ khác.

## 6. Hồi Điểu (yến hang)

- **Cơ sở thực:** yến hang (chi *Aerodramus*) là chim định vị bằng tiếng vang trong hang, phát ra tiếng click kép nghe được bằng tai người.
- **Hình:** thân thoi nhỏ, cánh lưỡi liềm dài. Hai dáng cánh (cánh lên, cánh xuống) nội suy liên tục.
- **Bay:** vỗ nhanh xen lượn. Quãng lượn dài 0,5–1,6 giây, xuất hiện ngẫu nhiên. Tốc độ 110–230 đơn vị/giây. Lái mềm về một "điểm hút": phiến đá đang giữ tiếng sắp về sớm nhất (Luật Ấm), hoặc về cột sáng nếu không có phiến nào. **Bầy chim là kim chỉ đường sống, không phải dấu nhiệm vụ.**
- **Đậu:** chưa làm. Đề xuất: đậu trên dây giàn và mép Bích Tử.

## 7. Quy tắc chuyển trạng thái

| Từ → đến | Cách chuyển | Thời gian |
| --- | --- | --- |
| Nghỉ → chu kỳ đục | Nội suy về khung −0,36 | ≥ 0,24 s |
| Chu kỳ → nghỉ | Giữ khung 7,4 với dao động 0,05 quanh đó (không đứng chết) | — |
| Mọi trạng thái → phản ứng với người chơi (Khiếu, bị gọi) | Pha trộn 150 ms. Đầu quay trước, thân theo sau 80 ms. | 0,6 s |
| Lạc Nhi: đung đưa → nghe | Biên độ mục tiêu về 0, con lắc tự tắt | khoảng 0,8 s |
| Lạc Nhi: cười hoặc chậc | Cộng thêm lên tư thế hiện tại (lớp phụ), không thay tư thế | — |

## 8. Điểm neo

- **Thạch Tam:** gốc ở hông; hai bàn chân cố định ở (x+36, mặt sân) và (x−30, mặt sân); mũi đục cố định trên khối vân. Tay giữ đục dùng IK tới chuôi đục, tay cầm búa dùng IK tới cán.
- **Lạc Nhi:** gốc ở hông trên mặt đá; một tay chống đá (IK tới mặt đá).
- **Mọi nhân vật:** điểm vẽ bóng tiếp xúc là trung điểm hai bàn chân.

## 9. Tiêu chuẩn nghiệm thu hoạt ảnh

| Tiêu chí | Ngưỡng | Đo bằng |
| --- | --- | --- |
| Trượt chân khi làm việc | 0 px | Kiểm tra toạ độ IK |
| Khung chạm trùng tiếng gõ | lệch ≤ 1 khung (16,7 ms) | Lập lịch theo cùng đồng hồ |
| Bốn tiếng về trùng lúc đá tách | lệch 0 ms (cùng một sự kiện) | Kiểm thử logic (hophuong.test.js #7) |
| Không có khung nào hai tay xuyên qua thân ở góc nhìn chính | 0 | Ảnh tiếp xúc |
| Ở 0,25×, người xem phân biệt được V1 và V2 | Chủ dự án | Nghiệm thu trực tiếp |
| Chủ dự án mô tả được "anh ấy đang chờ cái gì đó" trước 4,0 s | Chủ dự án | Nghiệm thu trực tiếp |

## Nguồn tham khảo

- Yến hang định vị bằng click kép: [Swiftlet, Wikipedia](https://en.wikipedia.org/wiki/Swiftlet); [Brinkløv và cộng sự 2013, *Frontiers in Physiology*](https://www.frontiersin.org/journals/physiology/articles/10.3389/fphys.2013.00123/full).
- Các nguyên lý lấy đà, giữ hình, cung đường và chuyển động thứ cấp là kiến thức chung của nghề hoạt hình (Thomas và Johnston, *The Illusion of Life*, 1981). Tôi dùng chúng làm khung đối chiếu, không trích dẫn nội dung.
