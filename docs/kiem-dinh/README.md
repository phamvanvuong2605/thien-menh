# Kiểm định Thiên Mệnh

Điểm tiếp nhận cho các phiên AI. Nhánh bằng chứng `review/codex-release-02-2` độc lập với nhánh sản phẩm. Nếu chưa thấy thư mục này trên nhánh đang làm, dùng `git fetch origin review/codex-release-02-2` rồi `git show FETCH_HEAD:docs/kiem-dinh/README.md`.

| Bản được kiểm | Hồ sơ | Trạng thái |
|---|---|---|
| 0c594473ea8045131b171a1b597d538662cc5356 | [02.1](02.1/README.md) | Bằng chứng bổ sung, năm nhóm đã kiểm lại ở 02.2 |
| 49f1ba341e12015b842fb87bd41647ba752877b2 | [Phát hành thử 02.2](02.2/README.md) | Xem quyết định và điều kiện trong hồ sơ |

Theo yêu cầu của chủ dự án, kết quả quan trọng được lưu trên GitHub. Mỗi đợt giữ SHA đầy đủ của bản chạy, lệnh và dữ liệu giả để tái hiện, kết quả ban đầu lẫn khi chạy lại, mức ảnh hưởng, trạng thái, phương án xử lý và giới hạn. Gắn lại mã phát hiện ở lần xác minh kế tiếp. Sau khi đẩy nhánh, so SHA từ xa và kiểm tra đường dẫn hồ sơ. Không chuyển bản lưu, thông tin xác thực, đường dẫn hồ sơ riêng hoặc dữ liệu người dùng lên GitHub.
