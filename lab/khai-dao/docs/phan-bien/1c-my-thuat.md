# Vòng một · Mỹ thuật, chuyển động, âm thanh

> Nguyên văn báo cáo của người phản biện, một tác tử AI làm việc độc lập và chỉ được đọc kho. Phần đã xử lý nằm ở [hồ sơ 05](../05_KIEM_THU.md). Ảnh và kịch bản trong thư mục tạm không được lưu lại.

**PHÁN QUYẾT: CHƯA ĐẠT.** Cảnh rồng qua Mỏm Vọng và mắt rồng vượt Kính Đầm. Hoạt ảnh người, độ rõ của người trên mây và lưng rồng thì chưa.

Giây tính theo HET=1. Tọa độ ảnh bang-chung theo khung 2560, còn lại theo khung 960.

**P0**
1. **Chạy trượt chân** (4,0–4,5 giây; ui/nguoi-ve.js:25).
   - Đo chân trụ `chay0→4`: nó tiến 32 đơn vị so với thân, rồi `4→8` lùi 35. Chân đúng phải lùi 17 mỗi khung, nên nó luôn trôi tới trước.
   - Không có pha bay. `chay3/7/11/15` là hai dáng chồng mờ, `chay14` méo ống giày.
   - Sửa: chạm đất dùng `4,5,6,8` và `12,13,14,0`, khoảng 8,7 đơn vị/khung. Đoạn còn lại nhấc thân 8–10 theo parabol. Bỏ khung chồng mờ, vẽ lại 14.

**P1**
1. **Mất người khi lướt trên lưng rồng** (344–360 giây; ảnh 11, 12). Người nhỏ như bụi cây, sát mép trên, lời dẫn đè đúng lên thân. Sửa: ở may-quay.js giữ người tại 35–45% chiều cao, zoom ≥0,85; dời `#ke`; thêm viền tối hoặc quầng sương sau người.
2. **Người cháy trắng ở Vân Hải** (398,9–399,5 giây; ảnh 10). Hào quang cộng sáng vẽ đè lên người (nguoi-ve.js:46), thêm màu nhân tới 1,12. Sửa: vẽ hào quang trước người, hạ hệ số màu khi `sac.tr` cao.
3. **Vảy rồng đứt dọc cạnh thanh kiếm** (383,5 giây; ảnh 13, khoảng x 1235). Có vẻ do độ dốc gãy tại `DAI` làm các ô lưới cắt chéo (lung-ve.js:21). Sửa: nối dốc trơn.
4. **Khe giữa hai khúc rồng** (ảnh 11, x 1600–2200): mảng xanh phẳng, hai mép xòe nan quạt. Sửa: giảm độ dốc `chui`, tan theo nhiễu, thêm mây có khối.
5. **Bậc đá soi gương** (ảnh 02; 15 giây): đối xứng trái–phải, chỉ hai mẫu lặp (canh.js, `go()`). Sửa: cắt lệch tâm, thêm 3–4 biến thể.
6. **Vách phải lòng thác** (ảnh 06): gần đen phẳng, độ sáng trung bình 30/255; lủng mảnh sáng tại khoảng (2145, 1250). Sửa: vá lưới `lom`, thêm sáng viền.
7. **Nhảy và rơi dùng lại khung chạy** (nguoi-ve.js:24), tiếp đất đứng thẳng ngay (15,0–15,1 giây). Cần dáng bật, rơi, nhún.
8. **Tỉ lệ người nhảy khi chém**: đầu ở `n1c`, `t1` nhỏ rõ so với `n1a`, `t0`. Chuẩn hóa theo cỡ đầu.
9. **Tiếng bước sai nhịp hình** (am-thanh.js:54): kêu mỗi 66 đơn vị, hình bước mỗi 136. Phát theo khung chạm đất.
10. **Chim là tiếng sin cao độ ngẫu nhiên** (am-thanh.js:53), đúng kiểu chủ dự án từng chê. Bỏ.

**P2**
- Sói bị đỡ gãy đòn lại đứng ngẩng (`vgay`, 63,95–64,35 giây); chớp trắng che mất khoảnh khắc đỡ.
- Lấy đà chém nặng đứng im khoảng 0,25 giây.
- Rồng quay đầu: bụng gãy góc (40,5–41,5 giây, mép phải); vuốt và lông khuỷu phẳng như hình vector (ảnh 04).
- Đá Kính Đầm lơ lửng trên mặt nước (ảnh 08).
- Trời cháy thành đốm tròn (ảnh 15).
- Nền nét viền chỏi với đá rêu tả thực (ảnh 10).
- Sói hú bằng sóng tam giác trần. Tiếng rồng báo 29–34 Hz, loa máy tính khó phát; thêm lớp 120–400 Hz.

**Phạm vi:** không nghe được âm thanh, chỉ đọc mã. Chưa soi chuỗi ngự kiếm liên tục, điện thoại, bảng Thân/Vọng. Lời dẫn đứng lâu trong ảnh có thể do tua, nhưng vị trí đè lên người là thật. Không sửa tệp nào trong kho.
