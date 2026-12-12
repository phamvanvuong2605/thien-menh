# Bằng chứng: Chiều ở Vách Thợ

Mọi tệp ở đây được sinh **tự động** từ chính mã trong `labs/`, bằng `tools/capture.mjs` (Chrome không giao diện, đồng hồ tất định `?capture=1`) và `tools/render-audio.mjs` + `tools/analyze_audio.py`. Không ảnh hay âm nào được chỉnh tay. Video không có tiếng, vì chế độ chụp tắt âm.

| Thư mục / tệp | Nội dung |
| --- | --- |
| `lab01/A-1500-t3.png`, `A-1745-t3.png` | Bố cục A lúc 15:00 và 17:45 |
| `lab01/B-doc-t3.png`, `mobile-390-t3.png` | Khung dọc B; điện thoại 390 × 844 |
| `lab01/C-25d-t1.png` | Phương án C (bản phác giá trị 2.5D) |
| `lab01/X-lop-t2.png` | Cảnh tách lớp |
| `lab01/A-squint-t3.png` | Phép thử nheo mắt (dùng để đo chênh độ sáng) |
| `lab02/frame.mp4` | Thạch Tam V1 và V2, 8 giây, 30 khung/giây |
| `lab02/frame-t*.png` | Khung khóa: 0,9 (nhát nhanh), 2,32 (đỉnh), 2,5 (chạm nặng), 4,05 (đá tách) |
| `lab02/lacnhi-t*.png` | Lạc Nhi: đung đưa, thì thầm, nghe, cười, thử hai câu, chậc |
| `lab03/`, `lab03-motion.json` | Mức chuyển động theo từng phần tử (bước 0,1 s và 1 s) |
| `lab04/*.ogg` | 8 cảnh âm × (A tinh chỉnh, B thô); bản WAV gốc không lưu lên nhánh |
| `lab04/*.png` | Ảnh phổ 0–12 kHz |
| `lab04/metrics.json` | Đỉnh, độ to, tâm phổ, năng lượng > 6 kHz, click, khởi phát |
| `lab05/hop3.mp4` | Người chơi (theo kịch bản) hợp ba tiếng ở cụm V; thấy cả Thạch Tam và Lạc Nhi dùng chung trường |
| `lab05/{hop3,near,wrong,khieu,listen}-t*.png` | Bốn kịch bản kiểm chứng và chế độ Nghe (F2) |
| `lab06/slice.mp4` | Lát cắt tích hợp, 20 giây đầu, không có người chơi tác động |
| `lab06/mobile-t5.png` | Lát cắt trên 390 × 844 |

## Nhật ký sự kiện của các kịch bản (Lab 05, tắt âm)

| Kịch bản | Sự kiện |
| --- | --- |
| `hop3` | `converge` k = 3, kiểu `thinh`, lệch 0,017 s (một khung) ở t ≈ 12; Thạch Tam `converge` k = 4, kiểu `khieu`, ở t = 4 và t ≈ 15 |
| `near` | `near`, lệch 0,50 s |
| `wrong` | không có `converge` của người chơi |
| `khieu` | `cracks: ["VT2"]` |
