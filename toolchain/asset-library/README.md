# Thư viện tài sản 3D của Thiên Mệnh

| Giai đoạn | Vai trò | Ví dụ |
| --- | --- | --- |
| `source/` | Bản gốc tải về cùng bằng chứng giấy phép. Giữ nguyên tệp và mã băm. | `source/models/characters/RobotExpressive.glb` |
| `processed/` | Bản có thể chỉnh sửa, đã chuẩn hóa trục, hệ xương, kích thước, vật liệu và tên clip. | `processed/rigs/swordsman.blend` |
| `game/` | Sản phẩm tái tạo được cho ứng dụng. Nguyên mẫu đọc thư mục này khi build. | GLB, atlas WebP và metadata JSON |

Các nhóm thư mục cho mỗi giai đoạn được tạo khi có tài sản tương ứng.

- `models/characters`, `models/monsters`, `models/weapons`, `models/outfits`
- `rigs`, `animations`, `materials`, `textures`
- `environments`, `effects`, `sprites`
- `licenses` cho bản sao giấy phép và tài liệu nguồn. [Danh mục hiện tại](catalog.json)

Một mục mới cần tác giả, phiên bản hoặc URL cố định, mã SHA-256, giấy phép, phạm vi sử dụng và nguồn của từng texture rời. Tài sản có điều kiện phân phối cần ghi kèm cách ghi công. FBX từ tài khoản Mixamo có thể được đặt trong `source/private/` để xử lý cục bộ. Thư mục này nằm ngoài Git và ngoài bản dựng của nguyên mẫu.

Quy ước xuất thử gồm GLB tự chứa, clip tên thường, camera trực giao cố định, điểm neo chân tính bằng pixel và một node kiếm con của khớp lòng bàn tay. Khi đổi sang rig khác, ghi ánh xạ khớp trong catalog và kiểm tra lại các giới hạn trong mã xuất. Ghi crop, FPS, điểm chạm và biến thể hướng trước khi chuyển một atlas vào game hiện tại.
