# Công cụ kiểm chứng Quy Lão (ART LAB 3.x)

Cần: `node tools/serve.js` (cổng 4173), Python 3 có Playwright, Chrome (`CHROME=/usr/bin/google-chrome`), `ffmpeg` cho video.

| Lệnh | Việc |
|---|---|
| `python3 tools/quy-lao/kiem.py > kiem.json` | Khung hình, bàn thử, giảm chuyển động, bốn cỡ màn, khóa lưu |
| `python3 tools/quy-lao/hoi-quy.py a.png` rồi `… so goc.png a.png` | Hồi quy điểm ảnh MD3a.2 `?khac=3` |
| `python3 tools/quy-lao/rig.py <thư-mục>` | Ép cực trị đầu/mí/hơi thở (`__quyLao.debug`), chụp 2x |
| `python3 tools/quy-lao/quay.py <tên> "gio=18.5&nhanh=5" 22 <thư-mục>` | Video 30 khung/giây bằng đồng hồ ảo, kèm `<tên>.json` số liệu từng khung |
| `python3 tools/quy-lao/bang-khung.py <video> <ảnh> 1 6` | Bảng khung để xem nhanh |
| `python3 tools/quy-lao/dong-goi.py <thư-mục>` | Đóng gói bản mở trực tiếp (artifact) từ đúng mã trong repo |

Logic không cần trình duyệt: `node --test tests/quy-lao.test.js tests/sinh-tuc.test.js`.
