# Thanh Vân 0.4.1-G1 · Duyệt tạo hình

Mốc A đã có một mẫu Blender chỉnh sửa được và ảnh từ cùng mẫu ở góc trước, chéo, sau và cận mặt. Độ giống Thanh Vân 0.4.1, dáng vai, gương mặt và độ rủ của kiếm bào còn dưới chuẩn hình ảnh hiện tại. Bản phát hành, tài sản và bản lưu 0.4.1 giữ nguyên.

[Ảnh đối chiếu](evidence/g1/review.jpg) · [Tệp Blender](asset-library/processed/models/characters/thanh-van-g1.blend) · [Kết quả kiểm tra](evidence/g1/verification.json)

## Chọn nguồn

| Phương án | Kết quả kiểm tra |
| --- | --- |
| A · Dùng mẫu có sẵn | *wuxia chinese swordman* của xiamilisite được đăng với giấy phép CC BY 4.0. Trang ghi 26.130 tam giác và tác giả mô tả đây là mẫu đang làm. Mũ rộng và giáp vảy khác nhận diện Thanh Vân. *Zhou Lihui Handsome man in Hanfu* cũng được đăng với CC BY 4.0, có gần 985.000 tam giác và dùng thiết kế nhân vật của một tác giả khác theo mô tả. Cần làm rõ quyền trên thiết kế gốc và khả năng chia lớp trước khi cân nhắc. *Hanfu Hero* có rig và chuyển động theo mô tả của người bán và là tài sản bán trên Fab. [Kiếm khách Sketchfab](https://sketchfab.com/3d-models/wuxia-chinese-swordman-a57812f2b6a74354a4978a3883fe6167) · [Zhou Lihui](https://sketchfab.com/3d-models/zhou-lihui-handsome-man-in-hanfu-7d9cf13e036e45a09cc97e49f12a3f0b) · [Hanfu Hero](https://www.fab.com/listings/57c88b81-d682-43e9-b23b-8726658803da) |
| B · Cơ thể cơ sở và tùy chỉnh | Chọn MPFB 2.0.18. Dùng lưới người có topology và rig hình người, chỉnh hàm, cằm và chân mày, phối da, tròng mắt, tóc và màu nhuộm. Kiếm bào, đai, trâm, ủng và trường kiếm được làm riêng. Dữ liệu MPFB và bộ MakeHuman System Assets đã dùng có giấy phép CC0. [Giấy phép MPFB](https://github.com/makehumancommunity/mpfb2/blob/v2.0.18/LICENSE.md) · [Bộ nguồn MakeHuman](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) |
| C · Tạo riêng | 0.4.1 có sprite và chân dung dùng làm mẫu đối chiếu. Kho dự án chưa có lưới nguồn Thanh Vân. Lưới giải phẫu MPFB giúp dành thời gian cho nhận diện, tóc và trang phục. |

Tệp Blender có cơ thể và gương mặt chỉnh sửa được, tóc riêng, armature 53 xương, các lớp áo, đai, giày, phụ kiện và thanh kiếm. Gương mặt cùng lưới với cơ thể để giữ chuyển tiếp ở cổ. Kiếm nằm ở `hand_r` với pivot tại cán. Áo và phụ kiện dùng trọng số xương hoặc điểm gắn cứng theo bộ phận. Tệp đã đóng gói texture và mở được trong Blender khi máy chưa cài MPFB.

## Chất lượng và giới hạn

- **Cận cảnh.** Khóa đai và đường buộc ủng có chi tiết hình học. Gương mặt hiện mềm hơn chân dung 0.4.1. Cần chỉnh đường chân tóc, lọn tóc, dáng vai và cổ giao lĩnh để giữ đúng nhận diện.
- **Góc gameplay.** Hai camera trực giao trước và sau đã kết xuất cùng tư thế tĩnh trên nền trong suốt. Cần chỉnh thêm dáng nghỉ, độ rủ, bề mặt vải và bóng chân trong cảnh thật.
- **Rig.** Kiểm tra xoay cổ tay khi mở lại tệp xác nhận kiếm theo tay. Ngón tay, vai, cổ tay và nguy cơ xuyên áo khi chạy hoặc chém cần được kiểm tra bằng chuyển động.
- **Mốc tiếp theo.** G1 dừng ở đánh giá tạo hình. GLB, atlas hoạt ảnh, đo FPS, tích hợp Thử Kiếm đạo và khung Hồ sơ chưa được thực hiện.

Sau khi tạo hình qua mốc A, ưu tiên một chu kỳ chạy, một chém đầy đủ và một né ngắn trên cùng rig. Controller hiện tại tiếp tục sở hữu tọa độ và va chạm. Động tác xuất tại chỗ, quỹ đạo bước ghi riêng. Metadata gồm tên, thời lượng, pha chuẩn bị, mốc chạm, pha thu thế, điểm gắn hiệu ứng, cửa sổ nối đòn hoặc né và neo chân theo góc. Xác minh ở hai góc trước khi mở rộng chuỗi Kiếm Kích hoặc so sánh thời gian thực trong Xưởng Babylon.

## Mở và dựng lại

Mở `thanh-van-g1.blend` bằng Blender 4.3.2. Dùng Numpad 0 để vào camera và F12 để kết xuất góc lưu sẵn. Ảnh duyệt cho phép xem toàn bộ các góc trên máy chưa có Blender.

Bản dựng tái tạo nhận hai gói nguồn đã ghim SHA-256 và chạy MPFB trong thư mục cấu hình tạm. Gói MakeHuman khoảng 268 MiB. Tệp Blender dựng sẵn khoảng 9,4 MiB.

```sh
python3 toolchain/pipeline/build_thanh_van.py \
  --mpfb /duong-dan/mpfb2-v2.0.18.tar.gz \
  --assets /duong-dan/makehuman_system_assets_cc0.zip
```

[Tải MPFB 2.0.18](https://codeload.github.com/makehumancommunity/mpfb2/tar.gz/refs/tags/v2.0.18) · [Tải MakeHuman System Assets CC0](https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip) · [Catalog nguồn và mã băm](asset-library/catalog.json)

Kiểm tra lại rig và điểm gắn trực tiếp trên tệp đã lưu bằng Blender CLI.

```sh
blender -b toolchain/asset-library/processed/models/characters/thanh-van-g1.blend \
  --python-exit-code 1 --python toolchain/pipeline/verify_thanh_van.py
```
