# Xưởng hoạt ảnh Thiên Mệnh

Nguyên mẫu độc lập đặt sprite Blender và mô hình Babylon.js cạnh nhau. Cả hai dùng cùng bộ xương, thanh kiếm và đồng hồ phát. Có năm động tác **Đứng**, **Đi bộ**, **Chạy**, **Chém** và **Né**. Dùng nút hoặc phím 1–5 để đổi động tác, Space để tạm dừng. Chém và né trở về đứng khi hết clip.

## Mở nguyên mẫu

Từ thư mục `toolchain`, dùng Node.js 22 trở lên.

```sh
npm ci --cache .npm-cache
npm run build
npm run preview
```

Mở `http://127.0.0.1:4179` trong trình duyệt của chính máy chạy lệnh. Bản dựng dùng GLB và atlas đã có trong thư viện. Máy chủ chỉ lắng nghe loopback. Gói xem thử đóng sẵn cũng có thể được mở bằng máy chủ HTTP cục bộ sau khi giải nén.

## Dựng lại tài sản và kiểm thử

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python pipeline/build.py
npm run build
CHROMIUM_PATH=/usr/bin/chromium npm test
```

Trên Windows, dùng `.venv\Scripts\python.exe` và trỏ biến `BLENDER` hoặc `CHROMIUM_PATH` tới chương trình đã cài nếu lệnh mặc định không có trong PATH. Trình xuất đã được chạy bằng Blender 4.3.2. Cài Python/Pillow khi cần tái tạo atlas, và Chromium khi cần chạy bộ kiểm thử tự động. Biến `BLENDER_THREADS` chọn số luồng, mặc định là 2.

- `pipeline/rig.py` nhập nguồn, tạo kiếm, khóa kiếm vào khớp tay, tạo và xuất clip, kiểm tra sai lệch điểm nắm, kết xuất PNG trong suốt.
- `pipeline/build.py` xác minh SHA-256 nguồn, kiểm tra GLB và đóng atlas WebP cùng metadata.
- `lab/` chứa trình so sánh và bộ kiểm thử Chromium cục bộ. `evidence/` chứa ảnh và số kiểm tra.

[Báo cáo kỹ thuật](REPORT.md) · [Thư viện tài sản](asset-library/README.md) · [Nguồn và giấy phép](asset-library/catalog.json)

## Thanh Vân 0.4.1-G1

Mẫu duyệt tạo hình Thanh Vân dùng một tệp `.blend` tự chứa texture. Cơ thể MPFB, tóc, y phục và trường kiếm tách riêng trong Blender. Các góc nhìn và ảnh tĩnh kích thước gameplay nằm ở `evidence/g1/`. [Đánh giá mốc A và cách dựng lại](THANH_VAN_G1.md)

G1a có mẫu refit riêng và bộ đối chiếu ba ngoại hình ở hai mức camera Thanh Trúc Lâm. [Tạo hình G1a, ảnh và nguồn tài sản](THANH_VAN_G1A.md)

## Kiểm tra mô hình bên ngoài cho G1b

Giữ GLB gốc và ghi nguồn cùng giấy phép trước khi chỉnh sửa. Dùng lệnh dưới đây từ thư mục dự án để nhập trong một cảnh Blender tạm và lấy báo cáo `CHARACTER_AUDIT`. Có thể dùng glTF nếu tệp `.bin` và texture đi kèm vẫn ở đúng thư mục. Báo cáo đo lưới, bộ phận nối liền, UV, vật liệu, rig, trọng số và tên xương trùng với G1a.

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python toolchain/pipeline/audit_external_character.py -- /duong-dan/tj.glb \
  --reference toolchain/asset-library/processed/models/characters/thanh-van-g1a.blend
```

Kiểm tra trực quan đường may, tóc, bàn tay và các mép áo trong Blender trước khi chọn bộ phận để giữ. Số khớp và tên xương hỗ trợ việc đối chiếu. Retarget còn cần kiểm tra trục, tư thế nghỉ và biến dạng qua động tác.

[Kết quả mẫu thư sinh, thử ghép và ảnh bốn phiên bản](THANH_VAN_G1B.md)

## G1c · Thử chuyển động trong Thanh Trúc Lâm

Bản thử độc lập cho phép chạy, đổi hướng, chém và lướt né bằng cùng một nhân vật có rig trong Canvas và Babylon.js. Mở từ thư mục dự án bằng hai lệnh sau, sau đó vào `http://127.0.0.1:4181` trong trình duyệt trên cùng máy.

```sh
npm --prefix toolchain run build:g1c
npm --prefix toolchain run preview:g1c
```

Các phím WASD hoặc mũi tên để chạy, J để chém và Space để né. Dùng nút phía trên để đổi trình kết xuất và camera. Có nút cảm ứng ở bố cục hẹp. Xem [báo cáo G1c và cách dựng lại tài sản](THANH_VAN_G1C.md).
