# THIÊN MỆNH — THIÊN UY 03 · SƠN HÀ HẠO KIẾP V2
**Hồ sơ bàn giao và hội thẩm · 29/12/2026 · Max & Astra**  
**Trạng thái đề xuất: ứng viên nghiên cứu chơi được (S3), chưa nghiệm thu Thiên Uy, Cộng hưởng/Động lực hoặc Chiều sâu (S4 ở các cổng này).** Quyền nghiệm thu thuộc Vương. Không hợp nhất vào sản phẩm.

## 1. Điều thay đổi thực chất
Sơn Hà Cảm Ứng V3 có một vật cản; ở Hạo Kiếp, một luồng lực có vị trí và thời gian trở thành thứ nhân vật phải đối diện. Dùng duy nhất bản sắc Khuyết Mạch R2, Thôn Khởi Nguyên native và cùng chu kỳ, không đổi mô hình tu luyện thật.

- **Sơn Hà:** nước rút rồi trắng cuộn từ thượng nguồn; luồng bụi, gió/cây, bờ xói, tre rạp, địa tầng và dư tích gắn cùng biến cố. Không filter toàn màn hình, rung máy, vụ nổ hay ép camera. Không giả mô phỏng thủy lực thể tích.
- **Cường giả:** kiếm khách phi canon dùng tạo hình Tạ Vân có sẵn. Trước biến cố dời vật cản có collision thật qua cầu sang bờ Tây (t6,2–10,8), có vệt dịch. Khi đỉnh t37–50, trụ kiếm, đỡ đá, vùng nương giới hạn **giảm lực thật** cho mọi hồ sơ; khi buông thế lực không được hóa giải. Hai mảnh đá sau va đập là minh họa vật chất, không collision/sát thương. Sau đó thu thế và trở về. Không gán cảnh giới cho Tạ Vân canon.
- **Trực diện:** cùng vị trí đầu (6,14,45), cùng điểm bờ Tây (1,55,14,48), cùng t40, trường lực không đổi. Sơ cảnh bị ghìm/đẩy về phía an toàn, có thể trú sau cường giả; cao cảnh giảm tốc nhưng đi xuyên tới vân đá và bấm E quan sát. Sau khi lực lắng sơ cảnh cũng tới được. Hai hồ sơ là mô phỏng, không có XP/rank mới, không gán điểm can đảm.
- **Âm cảnh:** khoảng lặng trước đỉnh, dải âm khí/nước/đất tăng rồi giảm có nhịp, giữ bật/tắt từ cài đặt gốc. Không nhạc mới, không lấy nhạc bên ngoài; không tăng dải trầm để đánh lừa sức nặng.

## 2. Cách mở và thử
1. Giải nén PLAY ZIP vào thư mục riêng. Node.js 22+, chạy `Bat-dau-Hao-Kiep.cmd`. Trang chọn: `http://127.0.0.1:4483/hao-compare.html`, hồ sơ Chrome/Edge **Hao-Kiep-TEST-browser-profile**. Không dùng localhost/4482, không nhập bản lưu thật.
2. Chọn **Sơ cảnh · cùng điểm cầu**, tạo nhân vật thử nếu chưa có; cảnh thử đợi art tải trước khi đồng hồ bắt đầu, t0–115. Chọn Ban ngày, đóng menu thời tiết; dùng nút Quan sát gần khi cần. Khoảng t6–11 quan sát kiếm khách dời đá; t24 trở đi có dấu lực; t37–50 thử đi qua cầu bằng WASD/chuột. Có thể lui hoặc không tiến.
3. Quay lại trang chọn, chọn **Cao cảnh · cùng điểm cầu**, thử cùng thời điểm/lối đi. Đến bờ Tây, nhấn E gần vân đá. Sau khi áp lực suy, sơ cảnh có thể quay lại xem dấu.
4. Bật **Cài đặt > Âm thanh > Gió, suối, rừng > Bật âm thanh** nếu muốn. Có thể tải lại URL demo để bắt đầu đối chứng từ đầu. Nút Khám phá từ thôn và UTC riêng là cách trải nghiệm khác; không phải điều kiện nghiệm thu.
5. So kỹ thuật cố định, không dùng để giả video tự nhiên: `/?hao-test=40&hao-profile=so&hao-start=bridge&hao-debug=1` (đổi so→cao). Không mở cả hai cùng lúc trên PC yếu nếu muốn đánh giá mượt. Gói chạy được trên Chromium/Linux cloud; Windows vật lý chưa thử.

## 3. Mã nền và kiểm soát di sản
- PR #69 R2: a0b7b1db101481ff4affd2a86f630ae2f7e6bdd5; PR #72 V3: 4c08303bcb21b654e36959cbb307e0833f6ad0cf. Main pin 8b89d6596cdd94d33f518175a865b2411b92a057 ban đầu. Nhánh riêng `research/max-thien-uy-03-son-ha-hao-kiep` kế thừa PR72, chỉ đẩy capsule/hồ sơ dưới design/research; không merge, không sửa main, #69, #72 hay nhánh Claude/Codex.
- Sai sót đã phát hiện và sửa **trước bàn giao**: scratch của phiên trước mang tên final-play nhưng có 1 file visual V2 (sonha-world.js 121ced...), không phải V3 cuối (ba30bf...). Cả 350 file khác giống. V1 ban đầu dùng snapshot đó. Max đối chiếu ZIP chính thức SHA747ced… và PR72; V1.1 phục hồi nguyên phần dryRock/trầm tích V3, chỉ thay hai dòng thời điểm xử lý vật cản cho phép đối chứng. V2 tái kiểm exact cả 351 file baseline từ ZIP V3. V1/V1.1 manifest và bằng chứng ghi rõ, không che. Không dùng ảnh V2-compatible để gọi là V3 mỹ thuật.
- 351 nền → 358 ứng viên (346 byte-identical, 5 sửa, 7 thêm, 0 xóa); capsule phục hồi **358/358 SHA-256**. 363 mục ZIP, CRC và 362 checksum bên trong xác minh. PLAY ZIP SHA256 `e636cdf6c4f71bf73837c6f378daf7d081a4ba6c199dc308de81c5539d83fbfb`, 27.142.430 bytes.
- Khôi phục từ `capsule/README.md`, `manifest.json`, `restore.mjs`; có source derivation của ảnh nước/bụi và 23 khung kiếm khách. Đã tái chạy offline từ source 3 bitmap mới (Pillow 13.0.0 / NumPy 2.3.5 / SciPy 1.17.0), cả guard/foam/dust byte-identical với final V2. Không dùng Blender mới vì lát cắt này cần giữ 2.5D hội họa, không ép công nghệ; không Meshy/credit, không mua tài nguyên, không dùng hoặc điều khiển PC Vương, không dữ liệu thật.

## 4. Đối chiếu và phản chứng thực tế
**V3 exact:** kiểm độc lập ZIP SHA747ced…, ba thử trước/trong/sau (đồ họa nhẹ, thao tác click native) cùng tới (1,340;14,515). Mô-đun đường đi dài 4,6505 / 5,5128 / 4,6505 đơn vị; t40 đường vòng. Có ca đồ họa đầy đủ dừng vì lỗi/gián đoạn di chuyển khi VM tải cao; không diễn giải chúng là thiên uy. Nghiên cứu thấy V3 thay đổi đường đi, chưa thay đổi điều có thể làm được. 
**Exact V2 Hạo Kiếp:** độc lập native 1366 ngày ở t40 thấy sơ dừng khoảng x3,410, cao đến x1,543 và E xem dấu; t100 cả hai tới bờ Tây. V1.1 đối chứng rộng 1366/1920 ngày và 1366 đêm 3 cặp qua đường thật, kiểm phím, đường lui, clock/task. Final V2 1920×1080 đêm t40 độc lập: sơ x3,4039, cao x1,5426 và E=4,4 giây ở lần lặp tách renderer. Lần đầu cao path còn active chỉ tới x5,488 trong 5,2 giây, bảo lưu ca inconclusive. V2 kiểm đích cuối với thay đổi world/guard/scene/clock, không giả là đã lặp lại toàn bộ suite.
**Video Max tự quay final ZIP:** 115,95 giây, 2.137 ảnh màn hình thật CDP, không dựng hình game hoặc nhảy pha, một lượt demo t0,69→115. Bắt đầu ở điểm cầu (6,14,45), điều chỉnh camera bằng nút gốc. T42,69 click bờ Tây khi lực=1, t48,59 thử bước bằng phím A tại x3,444 (không tới đích), tới t57,38 ở x3,814; t68,55 chủ động thử lại, t79,21 tới x1,542; t79,33 bấm E, t83,91 có dòng vân đá; không reload trong đoạn. 0 JS/HTTP lỗi. Nhạc không thêm; bản ghi âm **master WebAudio của chính phiên chơi** sau opt-in forest tại offset 1,30s, được mux vào hình cùng phiên; không ghép track dựng thêm. Nội dung hình sau cùng có cả giới hạn HUD/occlusion thực. Không đo FPS Windows từ đây.
**Video đối chứng Max:** hai phiên thực t40 cố định, cùng (6;14,45), cùng click đích (1,55;14,48), cùng nút E. Sơ kết thúc (3,418;14,598), không đọc được vân; cao (1,542;14,476), lực 1,119, E hiện dòng vân đá. 0 lỗi JS/HTTP. Video đặt cạnh nhau từ 2 giây trước click, không đổi tốc độ; hai đoạn gốc nguyên vẹn trong FULL. Chỉ camera nội suy khác chút theo độ tải VM, không đổi điều kiện thế giới.
**Âm thanh đối chứng:** harness WebAudio native cùng seed/âm lượng 55%/forest trong 96s. Chênh RMS từ khoảng lặng đến đỉnh V3 −1,23 dB; Hạo +34,96 dB. Ở đỉnh, năng lượng <60 Hz từ 21,07% xuống 0,74%, 180–2500 Hz từ 46,46% lên 79,89%; peak −10,16 dBFS, 0 clipping. Cài đặt bật/mute,rời thôn được kiểm riêng. Đây chứng minh dải động/tần số, không chứng minh cảm thụ loa/âm thanh Vương.
**Hội thẩm mù:** chạy bản V1 độc lập không đọc mã/ẩn/điều khiển thử; cùng click thời điểm đỉnh thấy sơ bị ghìm/cao tới vân đá. Phê bình: cường giả trước biến cố khó nhìn, nước còn có mép phẳng, hậu quả đời sống nhỏ, chưa có ý nghĩa đủ khiến người muốn mạnh lên thay vì chờ dòng lực lắng. V2 đã làm rõ cường giả dời đá qua cầu, thêm lớp đất/nước, start art ready và giữ vị trí qua remount; không coi như khắc phục toàn bộ nhận xét mù.

## 5. Đánh giá 12 cổng
| Tiêu chí | Kết luận hiện tại; bằng chứng/giới hạn |
|---|---|
| Thần hình | Bảo lưu R2, silhouette/hội họa nhận ra. Vương trước đánh giá tạm đạt R2, không nâng trạng thái toàn công trình. |
| Sinh mệnh | Chuyển động cục bộ R2/V3; nhịp nước/đất/cường giả mới đồng bộ. Chưa có sinh học dài hạn/thần thái tuyệt đối. |
| Khí thế | Có tỷ lệ, thế trụ, sự tương phản ổn định–bị cuốn. AI thấy tăng nhưng cường giả nhỏ ở zoom thường; chưa nghiệm thu. |
| Áp bách | **Có khả năng gameplay thật:** sơ không thể thắng lõi đỉnh, cao có thể, lui được. Chưa chứng minh cảm giác kinh sợ ở người thật. |
| Thiên địa | Nước, sườn đất, tre, bờ, đá có trạng thái và vết tích; phạm vi vẫn chỉ lưu vực nhỏ, không đại kiếp toàn thôn. |
| Cường giả | Dời đá có collision, trụ kiếm/vùng nương giảm lực, đá thứ hai biểu diễn. 23 khung hội họa; nhìn gần tốt hơn, động tác trước/t11 có thể bị HUD che. Không trình là canon/chiến đấu full. |
| Trực diện | Đã chơi thật cùng click/keyboard, hai mô phỏng. Có thể đến hoặc lui; lực giới hạn thay đổi theo không gian/thời gian. |
| Trưởng thành | Đã đối chứng nguyên lý khác biệt năng lực thực tế (đến được bờ và E khi đỉnh). Không phải người thật trưởng thành, không đổi tu luyện. |
| Cộng hưởng | Cơ sở có: nhìn hình mẫu, thử giới hạn và khả năng khác. Không chứng minh khát vọng dài hạn; có thể hợp lý chờ yên. **Chưa đạt**. |
| Chiều sâu | Giả thuyết hơi địa mạch thể hiện thác→sông→dấu đất, không bắt giết hoặc giảng. Luật vẫn hẹp, nhân quả mắt–sóng và đời sống chưa thuyết phục. **Chưa đạt**. |
| Quyền tự chủ | Có tới/lui/quan sát/không chiến đấu; không nhiệm vụ bắt buộc, không mất HP/XP, task thật không ảnh hưởng. |
| Kỹ thuật | Khôi phục exact, chạy Chromium, so trực tiếp, test đường đi/clock; Windows thật, tải thấp và frame production chưa xác minh. |

## 6. Công trình nào đã làm, điều gì còn thiếu
- Sáu Astra chính: Trực Diện/tích hợp; Sơn Hà; Cường Giả; Thiên Uy/âm cảnh; Chiều Sâu; Hội Thẩm. Một lượt phản biện mù riêng sau khi hai hướng nghiên cứu xong, không tăng trần 6 đồng thời. Max trực tiếp đối chiếu PR, kiểm nguồn, phản biện ảnh, thử scene, quay final, kiểm capsule và chịu trách nhiệm chất lượng.
- Bỏ R1 bọt vector và màu nước phẳng; chọn texture nước; R3 bụi quá nhạt nên R4 có vết xói; cường giả V1 dời đá ở nơi bị cây che nên chọn V2 dời qua cầu thấy rõ hơn; sửa sprite cell/độ cao deck và vị trí hai nhân vật chồng sát. Phát hiện demo chạy trước art và remount kéo về cầu; V2 có gate art và one-shot. Bảo lưu source/manifest nghiên cứu và phân biệt bản thử với bằng chứng cuối.
- Đừng tiếp tục tăng bloom/particle để đòi nghiệm thu. Vấn đề thực sự còn lại là **quy mô hệ quả đối với sinh linh/đời sống** và **lý do có giá trị khi có thể đối diện tại đỉnh thay vì chỉ đợi yên**. Điều đó cần nghiên cứu/giao riêng mà không tạo ép buộc hoàn thành việc thật. Chưa đề xuất mở đề tài khác khi Vương chưa duyệt.
- Phương án phối hợp: Claude quyết định câu chuyện/canon và khả năng tích hợp với Thiên Đạo; Codex đánh giá adapter pressure/collision, quyền người chơi, đồng hồ và hiệu năng native; không chuyển tolerance giả thành rank thật khi chưa có quyết định. Không merge capsule như mã sản phẩm. Giữ R2, V3 và V2 song song.

**Kết luận Max:** đây là bước tiến có bằng chứng về cơ chế đối diện sức mạnh, không còn chỉ đi vòng qua đá. Tuy nhiên chưa đủ để gọi một đại kiếp có quy mô vĩ đại và khơi dậy khát vọng thực. Đề xuất Vương kiểm định trực tiếp lát cắt Trực Diện và Cường Giả; không tự nghiệm thu Thiên Uy, Động lực, Chiều sâu.
