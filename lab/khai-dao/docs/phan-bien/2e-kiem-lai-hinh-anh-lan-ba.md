# Vòng hai · Kiểm lại hình ảnh lần thứ ba

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**Kiểm lại lần cuối, HEAD 92acd84.** Tôi chụp đủ 14 khung, tất cả mở thẳng `file://…/lab/khai-dao/phat-hanh/KhaiDao.html`, không khung nào báo lỗi trang. Ảnh ở (thư mục tạm: pb-hinh/lan5/). Tôi không sửa kho; `PROGRESS.md` sửa dở và các tệp `bang-chung/*.webp` bị xóa trong cây làm việc không phải do tôi.

Khung rừng, sói, Mỏm, thác, ông câu, Vân Hải và cảnh rơi lấy từ hành trình phát lại. Kính Đầm, chém nặng, rơi tại chỗ và Vọng sói là cảnh dựng.

**1. Rừng Sương: ĐẠT**
- **Tiền cảnh đã trở lại:** ở giây thứ 4, bụi trúc tối hiện đúng chỗ như bản gốc (`a-01.png`).
- **Không che sói lúc đánh:** ở 139 s, sói thu mình sắp vồ vẫn đọc rõ cả dáng lẫn mặt (`a-04.png`).
- **Đo trên 10 thời điểm có sói:** tôi vẽ cùng một khung có và không có tiền cảnh rồi trừ. Tệ nhất là 163 s: 32% vùng quanh sói bị phủ, nhưng chỉ lệch trung bình 6/255. Khi sói đã ngồi yên (90 s), mức phủ là 0%.

**2. Tiền cảnh ở nơi khác: ĐẠT, trừ một ca Vọng (P2)**
- **Mỏm Vọng 45 s, thác 101 s, ông câu 300 s, Vân Hải 345 s:** không có gì che (`a-02`, `a-03`, `a-06`, `a-07`).
- **Kính Đầm:** chỉ còn bóng lá rất mờ ở góc trên trái, không chạm chim, bóng hay người (`b-10.png`).
- **Vọng vào sói:** tiền cảnh tắt hẳn, sói và nhãn đều rõ (`c-14.png`).
- **Vọng khi chưa thấy gì: chưa mờ.** Bụi trúc tối vẫn đứng ngay sau tiêu đề "Chưa nhìn thấy gì" (`c-13.png`). Lý do: `S.vong` là `null` khi không có mục nào, nên `ui/canh.js:132` coi như không ở Vọng. Chữ vẫn đọc được.

**3. Các P2 lần trước: ĐẠT cả bốn**
- **Chém nặng:** vệt giờ cắt ngang lưỡi kiếm và không còn đè xuống đất. Mũi kiếm thò ra ngoài vệt một chút, chấp nhận được (`R.png`, trái là cũ, phải là mới).
- **Rơi tại chỗ:** người thẳng, hai chân buông, hết dáng chạy (`b-12.png`).
- **Trăng:** cành cây đã nằm trước trăng (`T.png`).
- **Viền cây phản chiếu:** độ tương phản với nước giảm từ 3,2 xuống 2,25, còn viền bóng báo đòn giữ nguyên 8,5. Hai thứ không còn tranh nhau.

**4. Lỗi mới do lần sửa này**
- Ngoài ca Vọng trống ở mục 2, tôi không thấy lỗi mới nào.
- **Hai P1 cũ đã đóng.** Tôi tự gói lại từ mã nguồn, kết quả trùng từng byte với `phat-hanh/KhaiDao.html`. Hai bài kiểm mới đều qua.
- Ở cảnh rơi 400 s, thanh kiếm đọc rõ, không còn chìm trong quầng sáng (`a-08.png`).

**P2 mới thấy, không do lần sửa này, không chặn**
- **45 s:** một chùm lông xanh lơ lửng trên tảng đá bên trái, không thấy thân rồng nối vào, nét lông đứt răng cưa (`a-02.png`).
- **163 s:** người nhảy cao thì máy quay nâng theo, sói đang thu mình bị mép dưới khung cắt gần hết (`a-05.png`).
- **Vọng trống ở Rừng Sương:** khung nhìn lùi xa để lộ ba đáy cột đá treo lơ lửng phía trên rừng (`c-13.png`).

**Kết luận: ĐẠT.** Không còn P0 hay P1 trong những gì tôi đã kiểm. Nếu còn sửa thêm, nên làm ca Vọng trống trước vì chỉ cần đổi điều kiện một dòng; sửa xong nhớ gói lại tệp phát hành.
