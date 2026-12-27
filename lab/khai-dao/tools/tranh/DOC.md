# Dựng lại tranh

Mã ở đây chỉ chạy khi cần làm lại tệp trong `assets/`. Trò chơi không cần tới nó.

| Biến môi trường | Trỏ tới |
|---|---|
| `KD_ML` | Thư mục chứa mô hình và bản chạy của Real-ESRGAN, RIFE (ncnn), ISNet, MiDaS (ONNX) |
| `KD_TRANH` | Thư mục chứa tranh gốc lấy từ các nhánh nêu trong `ASSET_LICENSES.md` |

Thứ tự cho con rồng: `rong-1-cat.py` (tách nền), `rong-2-nan.py` (nắn hình), `rong-3-son.py` (sơn sắc), `rong-4-than.py` (vảy, bụng, bờm). Khung nhân vật và sinh linh: `khung.py <assets của kho> <thư mục mô hình> <thư mục ra> <nhóm>`; dáng chạy lấy từ `chay.py`.
