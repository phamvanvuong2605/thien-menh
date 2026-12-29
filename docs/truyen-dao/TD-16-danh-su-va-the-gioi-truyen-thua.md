# TD-16 · Danh Sư, Công Trình & Thế Giới Truyền Thừa (Phối Hợp Max/Astra & Claude)

> **Nguyên tắc tôn trọng di sản:** Giữ nguyên 100% tọa độ, địa hình, vật cản và tài sản của Max/Astra trong `ui/world/layout.js` cùng toàn bộ công trình chiến đấu/Kiếp Thú hiện có (`PR #69`, `#72`, `#75`). Mọi đề xuất dưới đây ở dạng kiến trúc tích hợp phối hợp — **không tự sửa layout hay tài sản của các Agent khác**.
> **Chuẩn Văn Đạo:** Sáng rõ mà thâm sâu, bình dị mà có thần, huyền bí mà không tối nghĩa, hùng vĩ mà không sáo rỗng. Dẫn mà không ép, dạy mà không giảng, gợi mà không nói hộ, ngộ mà không định trước.

---

## 1. Tổ chức Không gian Thế giới: Phát triển Con người làm Trung tâm, Chiến đấu ở Ngoại vi

Phù hợp chỉ đạo Mục III (`TD-16`) và nhất quán với bản đồ `Thôn Khởi Nguyên` của Max/Astra:

- **Vòng Trung tâm (Lõi Thôn — Đời sống & Rèn người):**
  - *Đình Lập Đạo / Bảng Đạo (`hall` / `board`):* Cửa vào ngày đầu (`0A/0B/4 Cửa`), Khế Ước Tuần, Ấn Dưỡng Thương.
  - *Tàng Kinh Các / Hiên Sách (đề xuất tích hợp sâu vào khu trung tâm hoặc thư phòng cạnh `hall` — chờ Max/Astra chốt vị trí):* Kho 18+ nút thực dùng (Cổ thư · Kim thư · Cách luyện · Đồ thị tiên quyết), công cụ *Tự Vấn Kiếm* & *Giảng Đạo Thuật*.
  - *Lò Rèn (`forge` — Thợ rèn Đào):* Xưởng *Chùy Luyện*, *Khám Mạch Tìm Tì* (giải phẫu lỗi tay nghề) và kiểm ca biên kỹ thuật.
  - *Sạp Hàng (`market` — Thương nhân Lâm):* Va chạm giá trị thực ngoài đời, kiểm chứng người dùng/khách hàng thật, bài toán dòng tiền & lợi ích trao đổi.
  - *Hiên Bản Đồ (`hermit` — Ẩn sĩ Tạ Vân):* *Biện Đạo Phản Biện Giả Định*, *Nghịch Tượng Tiền Nghiệm*, *Tháo Nút Cổ Chai* cho người vượt trần bình cảnh.
  - *Thính Vũ Đình (`shrine` / góc tĩnh — Vô Danh Lão Nhân & Tiểu Duyên):* Không gian tĩnh lặng, *Đèn Tĩnh Thất 3 nhịp sống*, *Hồi Đầu Pháp*, ranh giới an toàn `0A` và chiêm nghiệm dài hạn (*Niên Giám Giáp Cốt Lục*).
- **Vòng Ngoại vi (Bìa Rừng / Sơn Hà / Vách Đá — Sức mạnh chiến đấu & Kiếp Thú):**
  - Giữ toàn bộ đường đi, chiến đấu, *Lâm Dã* và hệ thống *Kiếp Thú / Sơn Hà Hạo Kiếp* (`PR #75`) ở ngoại vi như tấm gương ẩn dụ sống động phản chiếu độ vững của người tu luyện — **không cạnh tranh sự chú ý** với việc học và giải quyết bài toán đời thực ở lõi thôn.

---

## 2. Chuyển hóa 6 Danh Sư / Nhân vật: Từ "Đọc lời khuyên chung" sang Chuyên môn thật & Bất đồng có căn cứ

Mỗi Danh sư trong Thiên Mệnh chỉ được phép xuất hiện khi nắm **4 năng lực thực**: *(1) Tri thức & công cụ hẹp sở trường · (2) Mẫu nhận diện lỗi đặc trưng · (3) Câu hỏi sắc đúng thời điểm · (4) Giới hạn hiểu biết công khai & điểm bất đồng thật với Danh sư khác.*

| Danh sư / Công trình | Chuyên môn & Công cụ sở hữu | Mẫu lỗi nhận diện giỏi nhất | Câu hỏi đúng thời điểm (không giảng giải) | Giới hạn hiểu biết công khai | Cặp bất đồng sống động |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Thợ rèn Đào** (`forge` · Lò Rèn Kỹ Nghệ) | Tay nghề sâu, *Chùy Luyện*, *Khám Mạch Tìm Tì*, *Lát Cắt Sống*, chuẩn ca biên (`k02.deliberate`, `k05.error-mining`, `k05.vertical-slice`) | Học vẹt lý thuyết không tự làm; bỏ qua ca biên; nuốt âm/gãy cấu trúc; sao chép AI không hiểu luồng | *"Ngươi đã gõ thử ba vết biên yếu nhất của món đồ này chưa — đầu vào rỗng, bước ngược và khi dữ liệu đổi?"* | Kém nhạy với nhu cầu thị trường/khách hàng; dễ cầu toàn đánh bóng kỹ thuật quá lâu chưa chịu giao hàng | **Đào ↔ Lâm:** Đào đòi nền chắc không lỗi; Lâm nhắc không có người dùng thật thì đồ sắc cũng nằm trong ngăn kéo |
| **Thương nhân Lâm** (`market` · Sạp Hàng Giao Thương) | Giá trị ngoại sinh, kiểm chứng khách hàng (*The Mom Test*), *Unit Economics*, *Minh Ngôn Lập Giới* (`k09`, `k05`, Con đường 1 & 3) | Tin lời khen xã giao; ôm dự án đóng kín 6 tháng không ai thử; nhầm doanh thu với lãi thực; ngại đàm phán ranh giới | *"Ngoài người thân ra, đã có ai chịu bỏ thời gian hay tiền thật ra dùng món này của ngươi chưa?"* | Thiên về đo hiệu quả ngắn hạn; có thể xem nhẹ đầu tư nền tảng chậm chín hoặc biên an toàn hệ thống | **Lâm ↔ Đào** (Giao sớm vs Rèn kỹ) & **Lâm ↔ Tạ Vân** (Dòng tiền ngắn vs Rủi ro chu kỳ dài) |
| **Ẩn sĩ Tạ Vân** (`hermit` · Hiên Bản Đồ) | Phá bình cảnh, *Truy Căn Thức*, *Biện Đạo Phản Biện Giả Định*, *Nghịch Tượng Tiền Nghiệm*, *Tháo Nút Cổ Chai* (`k04`, `k06`, `k08`) | Lặp lại quen tay nhiều năm tưởng đang tiến; cố chấp tin 1 giả định; làm nút cổ chai giữ chân cả nhóm | *"Nếu ba tháng sau kế hoạch này sụp đổ hoàn toàn, vết nứt nào đã có sẵn từ ngay hôm nay mà ngươi đang né nhìn?"* | Không phù hợp với người đang kiệt sức `0A` hoặc người mới tinh đang cần bước 2 phút đầu tiên — dễ làm họ ngợp | **Tạ Vân ↔ An:** Tạ Vân thúc bước khỏi vùng an toàn chịu Pha Tụt; An đòi đặt mốc dừng lỗ & bảo vệ nền gia đình/sức khỏe |
| **Trưởng làng An** (`hall` · Đình Lập Đạo) | Nhịp sống bền, *Thử Đá Dò Đường*, *Nhược Tức*, *Tức Mạch Dưỡng Nguyên*, *Xả Trọng Khinh Hành* (`k01`, `k03`, `k05.micro`) | Đặt mục tiêu vượt quá quỹ giờ/ca trực; tự trách khi vỡ nhịp; ép chạy lúc đang thiếu ngủ | *"Tuần này ngươi thực sự có mấy giờ tỉnh táo, và hai việc nào ngươi dám cất đi để giữ trọn một việc lõi?"* | Không sâu về chuyên môn kỹ thuật cao hay chiến lược kinh doanh phức tạp — luôn chỉ người chơi sang Đào, Lâm hoặc chuyên gia ngoài | **An ↔ Tạ Vân:** An giữ nếp bền an toàn; Tạ Vân cảnh báo giữ nếp cũ quá lâu sẽ đóng băng trần năng lực |
| **Quản Các Tàng Kinh** *(Đề xuất tích hợp thư phòng/công trình mới cùng Max & Claude)* | Tra cứu *Tàng Kinh Các v1*, *Tự Vấn Kiếm*, *Giảng Đạo Thuật*, *Ôn Cố Xen Canh*, *Mượn Khí Giữ Cốt* (`k02`, `k10`) | Ảo giác đọc thụ động; dùng thuật ngữ rỗng che lỗ hổng; chép đáp án AI không kiểm lỗi biên | *"Gấp sách lại — ngươi tự giải thích trong một trăm năm mươi chữ cho người chưa biết nghe được không?"* | Chỉ nắm khung phương pháp và chỉ mục nguồn mở; KHÔNG có thẩm quyền chấm chuyên môn sâu thay chuyên gia ngoài ngành | **Quản Các ↔ Đào:** Học nguyên lý sáng rõ vs Bắt tay vào lửa rèn thử sai |
| **Vô Danh Lão Nhân & Tiểu Duyên** (`shrine` · Thính Vũ Đình) | Khoảng lặng, ranh giới an toàn *Duty of Care*, *Quyền Tốt Nghiệp*, *Niên Giám Giáp Cốt Lục* | Chạy theo áp lực đám đông (*FOMO*); biến phát triển bản thân thành cuộc đua mệt mỏi; quên ranh giới sức khỏe | *"Điều ngươi đang vội đuổi theo là thứ lòng ngươi thật cần, hay chỉ là tiếng trống bên làng hàng xóm?"* | Tuyệt đối không chẩn đoán y khoa/tâm lý; khi người chơi chạm ngưỡng kiệt sức nặng >2 tuần, khuyên gấp sổ tìm bác sĩ/chuyên gia | **Vô Danh ↔ Toàn thôn:** Nhắc người chơi không lệ thuộc vào cả Thiên Mệnh — đến lúc chín thì tự đi |

---

## 3. Quy tắc chống "Tu tiên hóa rỗng ruột" khi đưa vào sản phẩm

1. **Bài kiểm tra "Tước bỏ lớp áo tiên hiệp":** Nếu xóa toàn bộ từ *kiếm phổ, mạch, lò rèn, đình* mà câu thoại của NPC không còn lại một câu hỏi chẩn đoán sắc bén hay một hành động cụ thể nào thì **câu thoại đó bị loại bỏ**.
2. **Mỗi lần gặp NPC đều có thể gắn 1 thao tác thực (không bắt buộc):** Nghe 1–2 câu ngắn gọn đúng bối cảnh, kèm 1 nút mở đúng công cụ của NPC đó (ví dụ gặp *Đào* mở *Chùy Luyện / Khám Mạch*, gặp *Tạ Vân* mở *Phản Biện Giả Định*) và 1 nút đóng gọn không cản đường.
3. **Đề xuất phối hợp cụ thể:**
   - **Cho Max / Astra:** Xem xét bổ sung 1 điểm chạm *Thư Phòng / Tàng Kinh Các* ở lõi thôn (hoặc tích hợp gọn vào hiên `hall` để giữ mật độ thoáng), và hoàn thiện tranh gốc *Thính Vũ Đình* cho `Tiểu Duyên` khi có lịch.
   - **Cho Claude:** Liên kết 5 công cụ tương tác (`tu-van`, `giang-dao`, `chuy-luyen`, `phan-tich-loi`, `phan-bien-gia-dinh`) vào đúng 5 điểm chạm NPC hiện có thay vì tạo menu quản trị rời rạc kiểu trường học.
