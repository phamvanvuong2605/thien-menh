# Đặc tả tài sản Cốt Đài Linh Cảnh (MD3a.1) cho ChatGPT

Cảnh `?khac=2` đang dùng hình thủ tục tạm. Hệ thống ánh sáng theo giờ, Thiên Bàn và xương WebGL đã chạy. Các tài sản dưới đây sẽ thay phần hình tạm mà không đổi luật chơi. Ảnh tham khảo: `design/md3a1/*.webp`.

## Nguyên tắc chung

- Tiên hiệp phương Đông bán hiện thực 2.5D, theo [ART_DIRECTION.md](../../ART_DIRECTION.md). Giữ tông ngà, ngọc lục bảo, đồng cổ và hổ phách. Không dùng sọ, máu hay chữ giáp cốt thật.
- **Không vẽ ánh sáng cố định.** Cảnh tự đổi màu theo giờ (bình minh, ngày, hoàng hôn, đêm). Hãy vẽ dưới ánh sáng trung tính, khuếch tán và không có bóng đổ hướng rõ, để game tô màu theo giờ.
- Không có chữ trong ảnh. Nền trong suốt khi ghi rõ. Xuất WebP (chất lượng 85) hoặc PNG. Mỗi tệp tối đa 600 KB.
- Ghi nguồn và quyền sử dụng để cập nhật ASSET_LICENSES.md.

## Danh sách

| # | Tệp | Kích thước | Mô tả |
| --- | --- | --- | --- |
| 1 | `assets/cot-dai/nen-xa.webp` | 2400×1350, không trong suốt | Núi đá vôi xa, lầu gác trên đỉnh, thác. Nửa trên để trời trống (game vẽ trời và sao). Giữa ảnh, vùng từ 35% đến 65% chiều ngang, giữ trống để đặt Thiên Bàn. |
| 2 | `assets/cot-dai/nen-gan.webp` | 2400×1350, trong suốt | Tiền cảnh hai mép: trúc, phong đỏ, đá rêu, đèn đá. Giữa ảnh trống. |
| 3 | `assets/cot-dai/dai.webp` | 1600×700, trong suốt | Đài đá tròn ba bậc nhìn chéo 25°, hoa văn ngọc ở mép, không đặt vật gì lên mặt đài. **Điểm neo:** tâm mặt đài trên cùng ở (800, 210). |
| 4 | `assets/cot-dai/dinh.webp` | 256×256, trong suốt | Đỉnh đồng ba chân nhỏ, miệng hướng lên, không có lửa (game vẽ lửa). Neo miệng đỉnh ở (128, 96). |
| 5 | `assets/cot-dai/xa.webp` | 2000×120, trong suốt | Xà gỗ sơn son thếp vàng nằm ngang, đầu xà cong. Bảy móc treo cách đều, móc đầu ở x=143, khoảng cách 286 px, ở y=100. |
| 6 | `assets/cot-dai/thien-ban.webp` | 1024×1024, trong suốt | Vành đồng tròn (bán kính ngoài 480, trong 432 px), chạm mây, chia 24 vạch giờ. Vạch đầu ở đáy (nửa đêm), chạy theo chiều kim đồng hồ khi nhìn từ trước. Vạch canh lớn ở các góc lẻ 15°, tức 1h, 3h, 5h… Không có chữ. |
| 7 | `assets/cot-dai/xuong-albedo.webp` + `xuong-cao.webp` | 512×640 mỗi tệp | Màu và bản đồ độ cao (xám, trắng là cao) của xương bả vai đã gọt, mặt sau có gờ sống chéo. Viền theo `OUTLINE` trong `ui/cot-dai/altar.js`: chiều cao xương bằng 512 px, tâm ở (256, 320). Không có lỗ hay vết nứt; game tự khắc. |

## Thứ tự ưu tiên

Làm 3 và 1 trước. Hai tài sản này nâng chất lượng nhiều nhất. Sau đó đến 7, cho xương có vân thật mà vẫn chiếu sáng được. Phần 2, 4, 5 và 6 có thể làm sau.
