# Vòng một · Mã, lưu, hiệu năng

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**PHÁN QUYẾT: CHƯA ĐẠT.** Không có P0; sáu P1, trong đó năm lỗi làm mất hành trình.

Kho bị sửa trong lúc tôi soát. Số dòng lấy theo bản đang làm. Mục 1, 2, 3 (nhánh phiên bản 2), 4, 6 đã chạy lại trên bản đó; mục 5 chỉ chạy lại ở mức lõi.

**P1**
1. **game/luu.js:12, mất chỗ đứng khi chân không chạm đất.** Đang nhảy, bay hay trên lưng rồng thì lưu về Am. Chromium: đứng y=3300, nhảy, Esc, "Lưu và về trang mở", vào lại thì y=70. *Sửa:* giữ `w.choDung` (chỗ đứng vững gần nhất) và lưu nó; trên lưng rồng hoặc đang rơi thì lưu `MOC.dinh`.
2. **ui/app.js:25, luu-tru.js:7, lưu hỏng mà im lặng.** `ghi()` trả false nhưng bị bỏ qua. Giả lập bộ nhớ đầy hoặc bị chặn: "Lưu và về trang mở" đưa cảnh giới 2 về 0, không báo gì. *Sửa:* báo lỗi, giữ `w` trong bộ nhớ, không rời trận, mời "Lấy mã".
3. **luu-tru.js:6, luu.js:16, bản lưu mới hơn hoặc hỏng bị coi như chưa có.** Với `phienBan:2`, trang hiện "Bước vào núi"; sau hai lần lưu, cả khóa chính lẫn `.truoc` đều bị đè. JSON hỏng cũng hiện như mới. *Sửa:* phân biệt trống, hỏng và mới hơn; chép nguyên văn sang khóa `.hong`; bản mới hơn thì chặn ghi. Thêm hàm chuyển phiên bản, vì AGENTS.md đòi mà chưa có.
4. **app.js:25, hai thẻ đè nhau.** Thẻ B lưu cảnh giới 2; đóng thẻ A cũ thì còn 0. *Sửa:* thêm số lần ghi vào bản lưu, so trước khi ghi; nghe sự kiện `storage` rồi dừng thẻ cũ.
5. **app.js:139, "Nạp mã" xóa hành trình.** `{"phienBan":1}` vẫn hợp lệ: cảnh giới 3 thành 0, lần lưu sau đè nốt `.truoc`. *Sửa:* đòi các trường cốt lõi, xác nhận hai bước, giữ một bản trước khi nạp.
6. **app.js:196, tay cầm kẹt trong bảng và Vọng.** `phim.doc()` chỉ chạy khi `choi` hoặc `trang`. Start mở bảng, sau đó Start và B đều vô hiệu; Vọng cũng vậy. *Sửa:* gọi `phim.doc()` mỗi khung. Focus sẵn `#vao` (nút A lúc mới mở không ăn).

**P2**
- **app.js:181:** độ phân giải đã hạ thì không lên lại ở 60 Hz: 320→160, sau 60 giây vẫn 160 (cần khung <12,5 ms). Màn 30 Hz luôn bị ép xuống một nửa.
- **canh.js:30, 75:** `toi(...,.02/.03)` tính theo khung: trời sầm 1,17 s ở 30 Hz, 0,24 s ở 144 Hz. Nhân `dt*60`. Khói thác (dòng 88) cũng sinh theo khung.
- **app.js:97, 166:** không có WebGL2 thì "Thiết đặt" và "Phòng thử" ném `setting 'bat'`, không lấy được mã. Tạo `phim` trước `taoCanh`.
- **hanh-trinh.js, `MOC_CHU[m.k]`:** mốc `__proto__` làm hỏng "Khép ngày"; `constructor` hiện "[object Object]". Dùng `Object.hasOwn`.
- **app.js:69, canh.js:128, luu-tru.js:9:** bật giảm chuyển động thì rung vẫn bật mặc định, chớp trắng vẫn 0,9; tắt rung vẫn còn 25%.
- **khai-dao.css:45:** "Chữ lớn" không đổi `#ke` (18→18px).
- **docs/07:16:** `node --test lab/khai-dao/tests/` báo lỗi trên Node 22. Dùng `'lab/khai-dao/tests/*.test.js'` (78/78 đạt trước các sửa dở).

**Đã thử, không thấy lỗi:** lõi không dùng DOM, giờ máy hay `Math.random`, chạy lặp giống nhau; 572 bản lưu méo không sinh NaN; mất ngữ cảnh WebGL vẫn lưu và tải lại; mất tiêu điểm nhả phím; ẩn thẻ mở bảng; 23–41 lệnh vẽ, 4–7 lượt toàn màn; heap 2,7→3,1 MB sau 4 phút (bỏ vẽ); tệp gói `file://` 9,2 MB không gọi mạng; khóa lưu tách riêng; `tools/build.js` không chép `lab/`.

**Chưa kiểm:** GPU thật (bộ nhớ tranh ước 227 MB), Sticky Keys khi bấm Shift 5 lần, Unikey với WASD.
