# GP02 · Thiên Địa Khả Ngộ — Hợp Hưởng Master Lab

> Nghiên cứu gameplay cho **một** cơ chế: Hợp Hưởng ở Vách Thợ, Vãn Thanh Cốc. Nhánh `research/gp02-thien-dia-kha-ngo`. Không sửa `main`, không merge, không phát hành. GR01, GR02, Character Quality Master và GP01 giữ nguyên trạng.

## Bốn sản phẩm

| # | Sản phẩm | Nơi |
| --- | --- | --- |
| 1 | **Hợp Hưởng Master Lab** (chơi được: chuột, cảm ứng, bàn phím, tắt âm) | [`lab/`](lab/) · chạy `node design/research/gp02-thien-dia-kha-ngo/tools/serve.mjs`, mở `http://127.0.0.1:5188/gp02-thien-dia-kha-ngo/lab/` |
| 2 | **Phương án đối chứng**: phản biện GR02, ba phương án A/B/C, thiết kế chọn, chiều sâu, khoảnh khắc lĩnh ngộ | [PHUONG_AN_DOI_CHUNG.md](PHUONG_AN_DOI_CHUNG.md); trong phòng thử: `?pa=A`, `?pa=B`, `?pa=C`, `?pa=doichung` |
| 3 | **Báo cáo kiểm thử và những vấn đề chưa đạt**, tiêu chí bác bỏ, kịch bản buổi thử | [BAO_CAO_KIEM_THU.md](BAO_CAO_KIEM_THU.md) · [`evidence/`](evidence/) |
| 4 | **Hồ sơ bàn giao Codex** | [BAN_GIAO_CODEX.md](BAN_GIAO_CODEX.md) |

## Kết luận ngắn

- Hợp Hưởng GR02 dạy Luật Trễ tốt, nhưng chỉ có **một lời giải** và phụ thuộc vào khả năng tự đếm nhịp: mô phỏng cho 86 % thành công khi đếm sai 6 %, 31 % khi sai 15 %.
- Phương án chọn lấy **Xếp Đá** làm lõi: dời đá mau dưới giọt nước và cạnh nhau, để tiếng về, hợp, rồi **chuyền** sang phiến kề. Chỉ bằng cách dời đá đã có 49 bộ phiến hợp được, 14 bộ mở Đèn tai, không cần canh giờ. Lời nói được giữ làm bài học đầu tiên.
- Hai hệ quả suy ra từ luật CR01 cần duyệt: **L-Lan** (hợp đủ lớn để lọt sang phiến kề) và **L-Đầy** (phiến giữ hai tiếng thì cả hai về mờ). L-Đầy hạ tỉ lệ bấm bừa mở được Đèn tai từ 73 % xuống 1 %.
- **Chưa có người thật chơi.** Mọi kết luận về cảm xúc chờ buổi thử ở báo cáo §6.

## Các cấu hình trong phòng thử

| `?pa=` | Tên | Người chơi làm gì |
| --- | --- | --- |
| `master` | Master (đề xuất) | Nói khẽ, khiếu, dời đá; giọt nước; tiếng chuyền; Thính mở Đèn tai; tùy chọn Sương sớm, Hòa tiếng |
| `A` | Hòa Tiếng | Đá cố định, giọt nhịp mỗi nhịp, lời neo vào tiếng đang ngân |
| `B` | Xếp Đá | Không nói; chỉ dời đá |
| `C` | Trường Sống | Điều khiển GR02 trong dải sương trôi, Chuông Vọng, NPC |
| `doichung` | Đối chứng GR02 | `hophuong.js` nguyên trạng trên cùng gờ và cùng lớp hình |

Tham số khác: `&muted` tắt âm · `&iris=luon` mống mắt luôn hiện · `&mist` sương sớm · `&nohoa` tắt Hòa tiếng · `&tran` chế độ Trần (bỏ NPC và tên gọi) · `&lat=0.25` giả lập trễ loa · `&capture=1` đồng hồ bước cho kiểm chứng.

## Giới hạn của nguyên mẫu mỹ thuật

Đá, nhân vật, ánh sáng, sương trong Master Lab là **hình khối tạm** để đọc được luật. Âm thanh dùng lại bộ tổng hợp của GR02. Khi đánh giá, hãy tách câu hỏi "luật có hay không" khỏi câu hỏi "trông có đẹp không". Chế độ Đối chứng dùng cùng lớp hình, để phép so sánh chỉ còn là gameplay.
