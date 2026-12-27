# Nhân Tướng · Phòng thí nghiệm nhân vật

Trạng thái: **đề xuất, chờ chủ dự án duyệt**. Chưa nối vào game chính, không đọc hay ghi bản lưu.

## Hướng đang theo: tranh biết cử động

Bức tranh nhân vật gốc của game giữ nguyên từng nét. Một bộ xương 3D ẩn bên dưới lo bước chân, trọng tâm, điểm chạm đất. Tà áo, tay áo, tóc và tua ngọc có độ mềm riêng.

1. `xuong/tranh.py` cắt một bức tranh thành năm lớp (tay xa, hai ủng, thân, tay gần), vẽ bù phần bị che, đặt khớp và lưới.
2. `web/tranh.js` lấy tư thế từ bộ xương, kéo các lớp, thêm lò xo cho vải. Ở tư thế đứng, kết quả trùng với tranh gốc.
3. `web/nhan-vat.js` giữ quán tính, nhịp chân, đổi hướng. `web/canh.js` đưa nhân vật vào cảnh làng thật.

4. Dáng chạy (`xuong/tranh_chay.py`, `web/chay.js`) và bộ thế kiếm (`xuong/tranh_the.py`, `web/the.js`) dựng từ tranh chạy và mười một thế chiến đấu gốc. `web/dien-vien.js` chọn tranh theo việc đang làm và lo lúc chuyển.
5. Trúc thử kiếm (`xuong/tach-truc.py`, `web/truc.js`): một thân trúc tách từ tranh bụi trúc của làng. Đâm thì rung, chém thì đứt theo đường kiếm, khúc trên đổ xuống đất rồi mọc lại.

Thay trang phục là thay tranh: `thanh` (áo du hành) và `thanh-tu` (áo tu hành) dùng chung khớp và lớp.

Chẩn đoán, nguyên tắc và giới hạn: [ho-so/HO_SO.md](ho-so/HO_SO.md). Phim và ảnh: `bang-chung/`.

## Hướng đã loại: khối 3D vẽ nét

Bốn chặng Phàm Nhân, Luyện Khí, Trúc Cơ, Kim Đan bằng khối 3D có dáng đi, kiếm chiêu và vải mô phỏng. Chủ dự án nhận xét trông xấu hơn bản gốc. Đặt cạnh nhau ở cỡ thật thì đúng như vậy: mặt vải trơn, viền đen đều, lạc khỏi ngôi làng vẽ tay. Phần giữ lại là bộ xương và kho động tác.

## Mở phòng thí nghiệm

```bash
node lab/nhan-tuong/xuong/may-chu.mjs 4311
```

Mở http://127.0.0.1:4311/lab/nhan-tuong/index.html. WASD để đi, giữ Shift để chạy, bấm vào mặt đất để đi tới. J vận kiếm (bấm liên tiếp để ra ba nhát: đâm, hất lên, bổ xuống), K né, H trúng đòn, T dựng hoặc cất trúc thử kiếm.

Chế độ "So với hiện tại" đặt bên trái nhân vật của game, vẽ bằng đúng hàm vẽ, bảng nhịp chiêu, vệt kiếm và tia trúng đòn của trận đấu.

Máy chủ `tools/serve.js` của game không phục vụ tệp `.json` nên không mở được phòng này.

## Giới hạn hiện tại

- Có đứng, đi, chạy, đổi hướng, ba nhát kiếm, giữ thế, thu kiếm, né, trúng đòn. Chưa có tĩnh tọa, thi lễ, chạm vật bằng tranh.
- Thế kiếm chỉ có mặt nghiêng.
- Hai góc vẽ (trước ba phần tư, sau ba phần tư) và lật gương. Khi lật, vạt áo và tay kiếm đổi bên như game hiện nay.
- Đi ngang hẳn thì cổ ủng trước lộ hơi dài. Khi chạy ra xa, lúc nhấc gót, mũi ủng còn xê dịch nhẹ.
- Tranh gốc cao 460 điểm ảnh: nét ở cỡ trong game, bắt đầu mềm khi phóng cận cảnh.
- Mới làm cho Thanh Vân. Chưa đo tốc độ khung hình trên máy thật.
