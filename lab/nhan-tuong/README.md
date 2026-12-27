# Nhân Tướng · Phòng thí nghiệm nhân vật

Trạng thái: **đề xuất, chờ chủ dự án duyệt**. Game mặc định không thay đổi. Không đọc hay ghi bản lưu.

Mới nhất: **Thanh Y**, nhân vật thử từ bộ tài sản 01, chạy được ngay trong trang game thật. Đánh giá và đơn đặt tranh: [ho-so/THANH_Y.md](ho-so/THANH_Y.md).

## Hướng đang theo: tranh biết cử động

Bức tranh nhân vật gốc của game giữ nguyên từng nét. Một bộ xương 3D ẩn bên dưới lo bước chân, trọng tâm, điểm chạm đất. Tà áo, tay áo, tóc và tua ngọc có độ mềm riêng.

1. `xuong/tranh.py` cắt một bức tranh thành năm lớp (tay xa, hai ủng, thân, tay gần), vẽ bù phần bị che, đặt khớp và lưới.
2. `web/tranh.js` lấy tư thế từ bộ xương, kéo các lớp, thêm lò xo cho vải. Ở tư thế đứng, kết quả trùng với tranh gốc.
3. `web/nhan-vat.js` giữ quán tính, nhịp chân, đổi hướng. `web/canh.js` đưa nhân vật vào cảnh làng thật.

4. Dáng chạy (`xuong/tranh_chay.py`, `web/chay.js`) và bộ thế kiếm (`xuong/tranh_the.py`, `web/the.js`) dựng từ tranh chạy và mười một thế chiến đấu gốc. `web/dien-vien.js` chọn tranh theo việc đang làm và lo lúc chuyển.
5. Trúc thử kiếm (`xuong/tach-truc.py`, `web/truc.js`): một thân trúc tách từ tranh bụi trúc của làng. Đâm thì rung, chém thì đứt theo đường kiếm, khúc trên đổ xuống đất rồi mọc lại.

6. Thanh Y (`xuong/ty_sach.py`, `ty_cat.py`, `ty_ngoi.py`): bốn hướng là bốn bức tranh riêng, không lật gương. Có thêm thi lễ và tĩnh tọa (`web/ngoi.js`).
7. Trong game thật: `web/nguoi-dan.js` đọc chỗ đứng mà game đã tính rồi suy ra nhịp chân, `web/trong-game.js` đăng ký người vẽ qua `setHeroPainter` của `ui/world/actors.js`. Không đăng ký thì game vẽ như cũ.

Thay trang phục là thay tranh: `thanh` (áo du hành) và `thanh-tu` (áo tu hành) dùng chung khớp và lớp.

Chẩn đoán, nguyên tắc và giới hạn: [ho-so/HO_SO.md](ho-so/HO_SO.md). Phim và ảnh: `bang-chung/`.

## Hướng đã loại: khối 3D vẽ nét

Bốn chặng Phàm Nhân, Luyện Khí, Trúc Cơ, Kim Đan bằng khối 3D có dáng đi, kiếm chiêu và vải mô phỏng. Chủ dự án nhận xét trông xấu hơn bản gốc. Đặt cạnh nhau ở cỡ thật thì đúng như vậy: mặt vải trơn, viền đen đều, lạc khỏi ngôi làng vẽ tay. Phần giữ lại là bộ xương và kho động tác.

## Mở phòng thí nghiệm

```bash
node lab/nhan-tuong/xuong/may-chu.mjs 4311
```

**Trang game thật với Thanh Y:** http://127.0.0.1:4311/lab/nhan-tuong/trong-game.html. Trang này chạy đúng `index.html` và `ui/app.js` của game với bộ nhớ tạm, tắt tab là mất. Thanh nút ở dưới (trên điện thoại nằm phía trên) để đổi qua lại với nhân vật hiện tại, thi lễ, tĩnh tọa. Giờ và thời tiết đổi bằng ô có sẵn của game. Thêm `?gio=night&troi=rain` để mở thẳng một buổi.

**Phòng thử:** http://127.0.0.1:4311/lab/nhan-tuong/index.html. WASD để đi, giữ Shift để chạy, bấm vào mặt đất để đi tới. J vận kiếm (bấm liên tiếp để ra ba nhát: đâm, hất lên, bổ xuống), K né, H trúng đòn, T dựng hoặc cất trúc thử kiếm.

Chế độ "So với hiện tại" đặt bên trái nhân vật của game, vẽ bằng đúng hàm vẽ, bảng nhịp chiêu, vệt kiếm và tia trúng đòn của trận đấu.

Máy chủ `tools/serve.js` của game không phục vụ tệp `.json` nên không mở được phòng này.

## Giới hạn hiện tại

- Thanh Vân có đứng, đi, chạy, đổi hướng, ba nhát kiếm, giữ thế, thu kiếm, né, trúng đòn. Thanh Y có đứng, đi, chạy, thi lễ, tĩnh tọa, chưa có vận kiếm.
- Thế kiếm chỉ có mặt nghiêng.
- Thanh Vân dùng hai góc vẽ (trước ba phần tư, sau ba phần tư) và lật gương. Khi lật, vạt áo và tay kiếm đổi bên như game hiện nay.
- Đi ngang hẳn thì cổ ủng trước lộ hơi dài. Khi chạy ra xa, lúc nhấc gót, mũi ủng còn xê dịch nhẹ.
- Tranh gốc cao 460 điểm ảnh: nét ở cỡ trong game, bắt đầu mềm khi phóng cận cảnh.
- Chưa đo tốc độ khung hình trên máy thật.

## Dựng lại Thanh Y

```bash
cd lab/nhan-tuong/xuong && python ty_sach.py && python ty_cat.py && python ty_ngoi.py
```

Cần numpy, scipy, opencv-python, pillow, pymatting. Nguồn nằm ở `nguon/thanh-y/goc/`. Quay phim trong game: `xuong/quay-game.cjs`.

Đóng trang thử thành một thư mục tự chạy với đường dẫn tương đối: `node lab/nhan-tuong/xuong/dong-ban-choi.mjs <thư mục trống>`.
