# Quy trình sản xuất: từ model sheet đã duyệt tới Thạch Tam sống trong cảnh

> Bản tóm tắt gộp kết quả của Luồng A, B, C và phòng thử tích hợp D. Chi tiết từng bước nằm ở [B-lap-rap/PIPELINE.md](../B-lap-rap/PIPELINE.md).
> Không thay PRODUCTION_PACK. Những chỗ khác PRODUCTION_PACK được đánh dấu **[chờ duyệt]** và chỉ áp dụng khi chủ dự án đồng ý.
> Mọi số đo là trên **tài sản thử vẽ bằng mã**, chưa phải tranh Thạch Tam chính thức.

## Cổng 0: model sheet

Chủ dự án duyệt model sheet (gương mặt, tỷ lệ, y phục, màu). **Chưa duyệt thì không sinh bất kỳ lớp nào.**
Model sheet chỉ dùng để **kiểm tỷ lệ**, không cắt ra làm lớp: mọi lớp cắt từ sheet đều dính phần bị che (Luồng B, phát hiện 6).

## Bước 1: kiểm tỷ lệ (Xưởng bộ phận, Luồng B)

Nạp sheet vào `B-lap-rap/xuong.html`, đặt pivot và khớp con cho từng chi, đọc bảng "Tỷ lệ cơ thể so với rig". Lệch quá 8 % thì chủ dự án chọn sửa tranh hay chỉnh rig. Không kéo méo ảnh.

## Bước 2: quyết định cách vẽ lớp [chờ duyệt]

| | Hiện hành (PRODUCTION_PACK §2) | Đề xuất của A, B, C |
| --- | --- | --- |
| Hướng lớp | Duỗi theo trục x | Giữ hướng như trong model sheet (tư thế đứng làm việc, gối hơi gập) |
| Ánh sáng trong tranh | Sáng trên-trái vẽ sẵn | Chỉ màu gốc và khối mềm, không có hướng sáng |
| Hướng sáng | Cố định trong tranh | Hệ kết xuất tính theo giờ của cảnh (WebGL) |
| Lớp xoay mạnh (cẳng tay gần, bàn tay cầm búa, búa) | Như trên | Có thể cần normal map, hoặc chỉ vẽ khối |

Lý do đo được: với quy tắc hiện hành, sáng vẽ sẵn sai hướng trung bình 69–74° và sáng ngược ở khoảng một phần ba số khung (A, B, C đo độc lập, cùng kết luận). Xem tận mắt: phòng thử D, chế độ "Trái / phải", trái là hiện hành, phải là đề xuất.

## Bước 3: sinh từng bộ phận (ChatGPT Image)

- Mỗi lần một bộ phận, luôn đính kèm sheet đã duyệt, giữ nguyên khối mô tả nhân vật của PRODUCTION_PACK §4. Lời nhắc mẫu: PIPELINE.md §3.
- Vẽ trọn phần bị che. Đầu khớp tròn, chồng qua khớp khoảng 30 %.
- **Chi gập mạnh (tay, chân) nên được vẽ thành một dải liền theo chuỗi xương** nếu dùng lưới lai: vai → khuỷu → cổ tay, hông → gối → cổ chân. Đây là điều kiện để lưới lai của A không có đường nối. Dải chân vẽ ở góc gối nghỉ (gối gập khoảng 50°), không vẽ thẳng. **[chờ duyệt, xem mục "Điểm còn mở"]**
- Gương mặt và khung thay thế (nheo, nghe, giật mình) làm bằng **chỉnh sửa** ảnh đầu đã duyệt, không sinh lại. Người xem so cạnh ảnh gốc (máy không kiểm được nhận dạng mặt).
- Thử **3 lớp trước** (PRODUCTION_PACK §6.2): cẳng tay gần, bàn tay cầm búa, búa. Chỉ làm tiếp khi chủ dự án thấy ánh sáng ba lớp khớp nhau.

## Bước 4: làm sạch và kiểm tra (Xưởng, tự động)

Tách nền phẳng → tự tìm pivot → sửa bằng mắt → chuẩn hóa → đọc kết quả kiểm tra. Kiểm tra bắt: nền đặc, quầng viền, ảnh bị kéo méo, mất đầu khớp, lệch màu so với CHARACTER_BIBLE (ΔE > 22), hướng sáng vẽ sẵn lệch. Cả 4 lỗi điển hình của ảnh AI đều bị bắt (B, phát hiện 5).

## Bước 5: lắp và kiểm khe hở (Assembly Lab, Luồng B)

Thả các tệp `tt_<id>.png` vào `B-lap-rap/index.html` → tự gắn đúng xương → "Quét khe hở + ánh sáng" 60 s → sửa pivot, thứ tự lớp → "Xuất gói" (JSON có ảnh nhúng).
Chỗ yếu đã biết: **cổ trên** hở 2–5 % khi đầu quay xa; sửa bằng cách cho lớp cổ nhô vào trong đầu hoặc vẽ đáy đầu tròn quanh pivot.

## Bước 6: xem trong cảnh (phòng thử tích hợp D)

Mở `D-tich-hop/`, "Nạp cấu hình B…" chọn gói vừa xuất. Xem nhân vật trong cảnh Vách Thợ ở 15:00 (bóng vách), 17:05 (giữa nắng), 17:45 (nắng vàng), 18:30. Bấm "Đo tách nền". Ở 0,25× và từng khung, xem nhát gõ nặng, nâng búa, cận khuỷu và gối với "Lưới kiểm tra".

Chủ dự án nghiệm thu bằng mắt: thần thái, trọng lượng, sức sống khi đứng yên, hòa nhập với cảnh.

## Bước 7: xuất cho game

- Atlas một tấm (Assembly Lab, tab Atlas), WebP. Albedo + normal map (nếu duyệt) ở 2× là 1024×256, khoảng 1,3 MB bộ nhớ GPU (C, mục 4).
- Cấu hình lắp ráp `thach-tam.assembly.json` (định dạng B) + hồ sơ kỹ thuật `sinh-menh.profile.json` (xuất từ phòng thử D: phương pháp khớp, thành phần thứ cấp, cách chiếu sáng, bóng).
- Codex tích hợp theo [BAN_GIAO_CODEX.md](BAN_GIAO_CODEX.md).

## Tái dùng cho nhân vật khác

Tái dùng được: rig và hoạt ảnh (gắn theo tên xương), lưới lai và trọng số khớp, bộ thứ cấp "vừa phải", mô hình sáng theo giờ, bóng, danh mục kiểm tra, quy tắc khung thay thế. Phải làm riêng: bộ lớp tranh (co đều theo chiều dài xương chỉ hợp vóc dáng gần giống), gương mặt, bảng màu.

## Điểm còn mở (chủ dự án quyết)

1. **Quy tắc vẽ lớp** (bước 2).
2. **Tách nền giữa nắng.** Đo ở D (mục kết quả trong README): kết quả phụ thuộc độ sáng thật của tranh. Hạ phơi sáng nhân vật khi đứng trong nắng là phương án duy nhất đạt ngưỡng ở cả hai bộ tranh thử. Làm tối mặt đá phía sau làm **xấu đi**, vì nhân vật đang tối hơn nền.
3. **Dải liền cho chi** (bước 3): lưới lai của A cần tranh dải liền theo chuỗi xương; định dạng lắp ráp của B hiện là từng bộ phận rời. Nếu duyệt lưới lai, định dạng B cần thêm khối `strips` (điểm khớp, biên, bề rộng dải trộn). Chưa làm, vì đổi định dạng sản xuất.
