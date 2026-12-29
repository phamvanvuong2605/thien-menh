# HĐ-04 — TRI THỨC CHUYỂN HÓA THÀNH SỰ PHÁT TRIỂN CỦA THẾ GIỚI

> **Nguyên lý cốt lõi:** Thế giới Thiên Mệnh không phải một danh sách các nút chức năng xếp cạnh nhau trên bản đồ, mà là một **hệ sinh thái có quy luật nhân quả, ràng buộc nguồn lực, đánh đổi thực tế và trí nhớ lịch sử** — vận hành nhất quán ngay cả khi người chơi không can thiệp.

---

## 1. Bốn Công Trình Hiện Hữu Khi Thực Sự Hấp Thụ Tri Thức (Không Phá `ui/world/layout.js`)

Tôn trọng tuyệt đối quyết định #4 của Vương (`#issuecomment-8187232404`): **ưu tiên làm sâu các công trình và NPC hiện hữu trước, giữ nguyên tọa độ bản đồ, kỳ ngộ và đồng hồ Kiếp Thú**, chỉ mở rộng công trình mới ở giai đoạn sau khi có phê duyệt riêng.

| Công trình hiện hữu (`layout.js`) | Trạng thái hiện nay | Chuyển biến thực chất khi hấp thụ tri thức (Dòng B) | Dấu hiệu quan sát được khi tắt lời thoại |
|---|---|---|---|
| **Tàng Kinh Các** (`game/tu-hanh.js`) | Kho đọc 12 công pháp, bị 5 chốt chặn Ngày 1, 3 cuộn `tool: none`. | Thành **Kho Thực Tri Có Phiên Bản**: mỗi công pháp đi kèm ví dụ mẫu (`P0`), cặp tương phản (`P1`), lịch truy hồi (`on-co`) và bộ ghi nhận ca thực nghiệm đã kiểm chứng. | Thẻ công pháp đổi cấu trúc bài bày ra theo pha (`Worked Example → Faded → Blank`), không còn 1 khối chữ tĩnh giống nhau. |
| **Lò Rèn** (`forge` · Thợ rèn Đào) | Bán 2 món trang bị cố định + sửa kiếm cũ + dạy *Thiết Cốt Công*. | Thành **Xưởng Kỹ Nghệ Có Sổ Lò & Chu Trình Cải Tiến (`KU-05/06/07/13`)**: sản phẩm phản ánh quy trình thật (nhiệt, gấp, chất tôi, ram), Đào biết phát hiện bình cảnh nứt lưỡi, cô lập 1 biến thử nghiệm, nghỉ khi mệt và truyền nghề cho học việc. | Chậu tôi đổi từ thùng nước sang chậu dầu ấm, xuất hiện bước ram thép, tỷ lệ phế phẩm giảm rõ rệt, tiêu hao than tăng đúng theo bước ram. |
| **Tĩnh Thất** (`shrine` · Người giữ đèn) | Đã mở sẵn Ngày 1 (`ui/app.js:471`), chạy đồng hồ tập trung Pomodoro/liên tục. | Thành **Không Gian Điều Nhịp Sinh Học & Chiêm Nghiệm (`KU-02/15/16`)**: thích ứng 3 nhịp sống (`standard / shift12 / micro`), bật *Ấn Dưỡng Thương `0A`* khi cạn dầu, không thưởng thức trắng tự hủy. | Đèn Tĩnh Thất đổi sắc nhịp & chế độ nghỉ; từ chối cộng thưởng cho phiên phá khung ngủ. |
| **Thôn Khởi Nguyên** (`elder` An · `market` Lâm · `forge` Đào · `board`) | Các địa điểm vận hành rời rạc, chưa có ngân sách chung hay ký ức biến cố liên mùa. | Thành **Cộng Đồng Tự Quản Theo Ostrom & Nút Cổ Chai (`KU-08/10/11`)**: cùng quản trị 3 tài nguyên (Nước · Lương/Hạt · Công cụ) + Quỹ dự phòng chung + **Thôn Chí** lưu bài học qua từng năm để ứng phó sớm biến cố lặp lại. | Thanh nhân công tự dịch chuyển sang khâu hẹp nhất; năm 2 kích hoạt chuẩn bị trước khi hạn đỉnh điểm, đồng thời giảm tạm công lò rèn (đánh đổi nhìn thấy được). |

---

## 2. Những Công Trình & Cơ Chế Tương Lai Phát Sinh Tự Nhiên Từ Tri Thức (Giai đoạn sau — Chưa triển khai trong `GĐ 0a`)
Chỉ mở sau khi các công trình hiện hữu đã sống động và được Vương duyệt thiết kế không gian cùng Max/Astra:
1. **Thôn Chí Điện / Bia Ký Sự Thôn** *(tích hợp ngay tại `elder` / `hall` hoặc gần `spirit-tree` trước khi dựng nhà mới)*: Lưu dấu vết các quyết định tập thể, biến cố mùa vụ và bài học đã kiểm chứng của thế giới theo từng năm.
2. **Xưởng Thử Nghiệm / Sân Đối Chứng** *(tách khu bán chiến khí sang ngoại vi đúng định hướng Vòng 4)*: Không gian chuyên cho thử nghiệm cô lập biến, đối chiếu sản phẩm thủ công và huấn luyện học việc không lẫn với quầy mua bán trang bị chiến đấu.
3. **Trạm Truyền Thừa Mở (*Calibrated Peer Hall*)**: Dành cho giai đoạn cộng đồng (`T1–T3` của PR #80), nơi người tu luyện bậc cao viết ví dụ mẫu và phản biện chéo ẩn danh an toàn NDA.

---

## 3. Ranh Giới Tách Bạch Với Kiếp Thú (`INV-06`)
Thế giới phát triển nhờ hấp thụ tri thức **KHÔNG bao giờ làm thay đổi luật sinh trưởng độc lập của Kiếp Thú** (`docs/LAP_DAO.md §5`). Ngược lại, chính vì Kiếp Thú lớn lên theo quy luật thiên địa không nhân nhượng, việc Thôn Khởi Nguyên hấp thụ tri thức để tích trữ, cải tiến kỹ nghệ và phân bổ nguồn lực đúng cổ chai mới có **ý nghĩa sinh tồn thật sự** (chuẩn bị, phòng thủ và nâng nội lực làm thay đổi kết quả đối đầu, chứ không phải làm giảm sức mạnh của Kiếp Thú).
