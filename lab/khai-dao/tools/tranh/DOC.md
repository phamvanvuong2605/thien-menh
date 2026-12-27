# Dựng lại tranh

Mã ở đây chỉ chạy khi cần làm lại tệp trong `assets/`. Trò chơi không cần tới nó.

| Biến môi trường | Trỏ tới |
|---|---|
| `KD_ML` | Thư mục chứa mô hình và bản chạy của Real-ESRGAN, RIFE (ncnn), ISNet, MiDaS (ONNX) |
| `KD_TRANH` | Thư mục chứa tranh gốc lấy từ các nhánh nêu trong `ASSET_LICENSES.md` |

Con rồng: `rong-dau/dung.sh` dựng đầu (nặn khối, lợp vảy, trồng bờm, dựng sáng, tô cọ; khoảng 10 phút, cần `bpy`), `rong-than.py` vẽ vảy thân, bụng và bờm lưng. Khung nhân vật và sinh linh: `khung.py <assets của kho> <thư mục mô hình> <thư mục ra> <nhóm>`; dáng chạy lấy từ `chay.py`.
