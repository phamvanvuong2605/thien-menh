# MD3a.2 · Bàn giao tài sản Cốt Đài Linh Cảnh

Gói thống nhất ở assets/cot-dai/. [Manifest kỹ thuật](manifest.json) ghi SHA-256, alpha, hệ tọa độ, thông số và vai trò từng tệp.

[Đặc tả PR #22](../../design/md3a1/DAC_TA_MY_THUAT.md) · [Tầm nhìn Giáp Cốt Lục, PR #23](https://github.com/phamvanvuong2605/thien-menh/pull/23/files#diff-43399d85457b901756ea38d48707e142ea468dc6be3bca50632af580715d6ef0)

Giáp Cốt Lục lưu dấu độc nhất của từng người chơi. Bảy ngày là một cửa sổ nhìn vào hành trình. Nghỉ ngơi và đổi hướng cũng có ý nghĩa. Giữ Nguyên Cốt, Mệnh Ấn, Hành Văn, Chân Văn, Linh Văn, Vân Nghỉ và Hồn quang độc lập. Dữ liệu thật, màu, ánh sáng, chuyển hóa và tương tác nằm ở trình dựng. Claude có thể điều chỉnh bố cục và cách kết hợp để giữ bản sắc Thiên Mệnh.

## Ghép thử và bằng chứng

![Ghép thử Linh Cảnh](qa/ghep-thu-linh-canh.webp)

[Nguyên Cốt trên ba nền](qa/kiem-nen-va-do-doc.webp) · [Mẫu Cốt Văn](qa/kiem-cot-van.webp) · [Ghép Nhật Nguyệt](qa/kiem-kham-ngoc.webp)

Đã giải mã và so SHA-256 của tài sản giữ lại. Hai map xương cùng 512 × 640 và neo (256, 320): vùng ngoài alpha bằng 0 trong heightmap, gờ chéo có độ cao lớn hơn vùng cạnh. QA trước đo IoU 99,933% với OUTLINE. Dùng nền kiểm rộng 1080 × 900, hẹp 390 × 594, bốn mốc sáng và 42 tổ hợp Cốt Văn. Bản ghép không phải bố cục bắt buộc.

## Tài sản sản xuất đã kiểm ở cấp tệp

| Xem trước và tệp | Vai trò / lớp | Thông số / neo / tỷ lệ | Kết xuất động và giới hạn |
|---|---|---|---|
| <img src="nen-xa.webp" width="58" alt=""> [nen-xa.webp](nen-xa.webp) | Núi, lầu, thác / 10 | 2400 × 1350 WEBP RGB, 110334 byte, neo theo vùng đặt. Phủ sân khấu, dải giữa trống | Trời, sao, sương và màu giờ. RGB, màu phẳng tham chiếu khi đổi trời |
| <img src="nen-gan.webp" width="58" alt=""> [nen-gan.webp](nen-gan.webp) | Bờ, cây và đèn đá / 30 | 2400 × 1350 WEBP RGBA, 589266 byte, neo theo vùng đặt. Neo hai mép, chừa trung tâm | Ánh đèn, sắc thời gian. Kiểm crop mobile khi ghép thật |
| <img src="xa.webp" width="58" alt=""> [xa.webp](xa.webp) | Xà treo chuông / 40 | 2000 × 120 WEBP RGBA, 22246 byte, neo [143, 100]. Bảy móc x=143+286i, y=100 | Dây và dao động. Co theo khoảng cách móc |
| <img src="thien-ban.webp" width="58" alt=""> [thien-ban.webp](thien-ban.webp) | Vành Thiên Bàn / 50 | 1024 × 1024 WEBP RGBA, 50542 byte, neo [512, 512]. r trong 432, ngoài 480; vòng nominal r=456 | Chữ giờ, cung phiên, nhật nguyệt. 24 vạch thuận từ đáy, giờ lẻ vạch lớn |
| <img src="dai.webp" width="58" alt=""> [dai.webp](dai.webp) | Đài ba bậc / 60 | 1600 × 700 WEBP RGBA, 241610 byte, neo [800, 210]. Elip mặt trên khoảng 25° | Vòng linh lực, bóng tiếp xúc, màu giờ. Góc ước lượng trên ảnh |
| <img src="xuong-albedo.webp" width="58" alt=""> [xuong-albedo.webp](xuong-albedo.webp) | Xương giữa · màu / 70 | 512 × 640 WEBP RGBA, 11216 byte, neo [256, 320]. 512 px/đơn vị OUTLINE, UV chung heightmap | Vết khoét, nứt và ánh sáng. Shader hiện tại tự pha ngà, chưa nhận albedo |
| <img src="xuong-cao.webp" width="58" alt=""> [xuong-cao.webp](xuong-cao.webp) | Xương giữa · độ cao / 70 | 512 × 640 WEBP RGB, 26890 byte, neo [256, 320]. 512 px/đơn vị OUTLINE, UV chung albedo | Lỗ, vết nứt và chiếu sáng. Xám lossless. Mặt sau có gờ, mặt trước dựng riêng |
| <img src="dinh.webp" width="58" alt=""> [dinh.webp](dinh.webp) | Đỉnh đồng / 80 | 256 × 256 WEBP RGBA, 21462 byte, neo [128, 96]. Căn tâm miệng hướng lên | Lửa, nhiệt, phản quang. Neo đo trên hình |
| <img src="giap-cot-luc/giap-cot-01.webp" width="58" alt=""> [giap-cot-luc/giap-cot-01.webp](giap-cot-luc/giap-cot-01.webp) | Nguyên Cốt 01 / 42 | 256 × 512 WEBP RGBA, 7848 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-02.webp" width="58" alt=""> [giap-cot-luc/giap-cot-02.webp](giap-cot-luc/giap-cot-02.webp) | Nguyên Cốt 02 / 42 | 256 × 512 WEBP RGBA, 7676 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-03.webp" width="58" alt=""> [giap-cot-luc/giap-cot-03.webp](giap-cot-luc/giap-cot-03.webp) | Nguyên Cốt 03 / 42 | 256 × 512 WEBP RGBA, 8006 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-04.webp" width="58" alt=""> [giap-cot-luc/giap-cot-04.webp](giap-cot-luc/giap-cot-04.webp) | Nguyên Cốt 04 / 42 | 256 × 512 WEBP RGBA, 7610 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-05.webp" width="58" alt=""> [giap-cot-luc/giap-cot-05.webp](giap-cot-luc/giap-cot-05.webp) | Nguyên Cốt 05 / 42 | 256 × 512 WEBP RGBA, 7700 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-06.webp" width="58" alt=""> [giap-cot-luc/giap-cot-06.webp](giap-cot-luc/giap-cot-06.webp) | Nguyên Cốt 06 / 42 | 256 × 512 WEBP RGBA, 7748 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="giap-cot-luc/giap-cot-07.webp" width="58" alt=""> [giap-cot-luc/giap-cot-07.webp](giap-cot-luc/giap-cot-07.webp) | Nguyên Cốt 07 / 42 | 256 × 512 WEBP RGBA, 8026 byte, neo [128, 42]. Cùng tỷ lệ, kiểm ở 34/62 và 42/68 px | Gán biến thể ngày, dấu, dao động, âm thanh. Mặt trống; vùng một dấu [65,190) × [160,290). |
| <img src="cot-van/menh-an-mask.png" width="58" alt=""> [cot-van/menh-an-mask.png](cot-van/menh-an-mask.png) | Mệnh Ấn mask / 44 | 128 × 128 PNG RGBA, 2919 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Ý niệm, mục tiêu. Alpha là độ phủ. |
| <img src="cot-van/menh-an-depth.png" width="58" alt=""> [cot-van/menh-an-depth.png](cot-van/menh-an-depth.png) | Mệnh Ấn depth / 44 | 128 × 128 PNG L, 2023 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Ý niệm, mục tiêu. 255 là sâu nhất. |
| <img src="cot-van/hanh-van-mask.png" width="58" alt=""> [cot-van/hanh-van-mask.png](cot-van/hanh-van-mask.png) | Hành Văn mask / 44 | 128 × 128 PNG RGBA, 1827 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Hành động đã làm. Alpha là độ phủ. |
| <img src="cot-van/hanh-van-depth.png" width="58" alt=""> [cot-van/hanh-van-depth.png](cot-van/hanh-van-depth.png) | Hành Văn depth / 44 | 128 × 128 PNG L, 1075 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Hành động đã làm. 255 là sâu nhất. |
| <img src="cot-van/chan-van-mask.png" width="58" alt=""> [cot-van/chan-van-mask.png](cot-van/chan-van-mask.png) | Chân Văn mask / 44 | 128 × 128 PNG RGBA, 3385 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Tự thấu hiểu. Alpha là độ phủ. |
| <img src="cot-van/chan-van-depth.png" width="58" alt=""> [cot-van/chan-van-depth.png](cot-van/chan-van-depth.png) | Chân Văn depth / 44 | 128 × 128 PNG L, 2232 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Tự thấu hiểu. 255 là sâu nhất. |
| <img src="cot-van/linh-van-mask.png" width="58" alt=""> [cot-van/linh-van-mask.png](cot-van/linh-van-mask.png) | Linh Văn mask / 44 | 128 × 128 PNG RGBA, 2705 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Chuyển hóa. Alpha là độ phủ. |
| <img src="cot-van/linh-van-depth.png" width="58" alt=""> [cot-van/linh-van-depth.png](cot-van/linh-van-depth.png) | Linh Văn depth / 44 | 128 × 128 PNG L, 1773 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Chuyển hóa. 255 là sâu nhất. |
| <img src="cot-van/van-nghi-mask.png" width="58" alt=""> [cot-van/van-nghi-mask.png](cot-van/van-nghi-mask.png) | Vân Nghỉ mask / 44 | 128 × 128 PNG RGBA, 2637 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Nghỉ và lắng lại. Alpha là độ phủ. |
| <img src="cot-van/van-nghi-depth.png" width="58" alt=""> [cot-van/van-nghi-depth.png](cot-van/van-nghi-depth.png) | Vân Nghỉ depth / 44 | 128 × 128 PNG L, 1532 byte, neo [64, 64]. 128², cùng UV cho hai lớp | Độ phủ, màu, khắc lõm và Hồn quang. Nghỉ và lắng lại. 255 là sâu nhất. |

## Tài sản bổ sung và lựa chọn thử

| Xem trước và tệp | Vai trò / lớp | Thông số / neo / tỷ lệ | Kết xuất động và giới hạn |
|---|---|---|---|
| <img src="cot-van/menh-an-ngoc.png" width="58" alt=""> [cot-van/menh-an-ngoc.png](cot-van/menh-an-ngoc.png) | Mệnh Ấn mẫu ngọc / 45 | 256 × 256 PNG RGBA, 33625 byte, neo [128, 128]. 256², gấp đôi mask/depth | Dùng màu ngọc hoặc tint từ mặt nạ. Mẫu có chuyển sắc. Dấu chồng trên chuông nhỏ khó đọc. |
| <img src="cot-van/hanh-van-ngoc.png" width="58" alt=""> [cot-van/hanh-van-ngoc.png](cot-van/hanh-van-ngoc.png) | Hành Văn mẫu ngọc / 45 | 256 × 256 PNG RGBA, 17801 byte, neo [128, 128]. 256², gấp đôi mask/depth | Dùng màu ngọc hoặc tint từ mặt nạ. Mẫu có chuyển sắc. Dấu chồng trên chuông nhỏ khó đọc. |
| <img src="cot-van/chan-van-ngoc.png" width="58" alt=""> [cot-van/chan-van-ngoc.png](cot-van/chan-van-ngoc.png) | Chân Văn mẫu ngọc / 45 | 256 × 256 PNG RGBA, 39061 byte, neo [128, 128]. 256², gấp đôi mask/depth | Dùng màu ngọc hoặc tint từ mặt nạ. Mẫu có chuyển sắc. Dấu chồng trên chuông nhỏ khó đọc. |
| <img src="cot-van/linh-van-ngoc.png" width="58" alt=""> [cot-van/linh-van-ngoc.png](cot-van/linh-van-ngoc.png) | Linh Văn mẫu ngọc / 45 | 256 × 256 PNG RGBA, 27859 byte, neo [128, 128]. 256², gấp đôi mask/depth | Dùng màu ngọc hoặc tint từ mặt nạ. Mẫu có chuyển sắc. Dấu chồng trên chuông nhỏ khó đọc. |
| <img src="cot-van/van-nghi-ngoc.png" width="58" alt=""> [cot-van/van-nghi-ngoc.png](cot-van/van-nghi-ngoc.png) | Vân Nghỉ mẫu ngọc / 45 | 256 × 256 PNG RGBA, 31064 byte, neo [128, 128]. 256², gấp đôi mask/depth | Dùng màu ngọc hoặc tint từ mặt nạ. Mẫu có chuyển sắc. Dấu chồng trên chuông nhỏ khó đọc. |
| <img src="san-da.webp" width="58" alt=""> [san-da.webp](san-da.webp) | Sân đá dưới đài / 20 | 1920 × 640 WEBP RGBA, 119578 byte, neo theo vùng đặt. Điểm tiếp xúc UV (0,50; 0,58) | Bóng và màu giờ. Bổ sung ngoài 8 tệp đặc tả |
| <img src="bo-sung/nguyen-cot-nhat-nguyet.webp" width="58" alt=""> [bo-sung/nguyen-cot-nhat-nguyet.webp](bo-sung/nguyen-cot-nhat-nguyet.webp) | Thân Nhật Nguyệt / 45 | 768 × 1536 WEBP RGBA, 303208 byte, neo [0, 0]. 768×1536 cùng gốc, source-over | Chọn hiệu ứng hiển thị. Cặp xem cận, ghép sai khác 0 pixel |
| <img src="bo-sung/kham-ngoc-nhat-nguyet.webp" width="58" alt=""> [bo-sung/kham-ngoc-nhat-nguyet.webp](bo-sung/kham-ngoc-nhat-nguyet.webp) | Khảm Nhật Nguyệt / 45 | 768 × 1536 WEBP RGBA, 86204 byte, neo [0, 0]. 768×1536 cùng gốc, source-over | Chọn hiệu ứng hiển thị. Cặp xem cận, ghép sai khác 0 pixel |
| <img src="bo-sung/cot-dai-hero.webp" width="58" alt=""> [bo-sung/cot-dai-hero.webp](bo-sung/cot-dai-hero.webp) | Bản đài hero / tùy chọn | 1536 × 1024 WEBP RGBA, 237718 byte, neo theo vùng đặt. Dùng xem cận hoặc lớp tùy chọn | Tùy bố cục. Tài sản độc lập; hero và Mầm có hiệu ứng khảm cố định |
| <img src="bo-sung/linh-canh-thien-thoi.webp" width="58" alt=""> [bo-sung/linh-canh-thien-thoi.webp](bo-sung/linh-canh-thien-thoi.webp) | Lớp cảnh Thiên Thời / tùy chọn | 1672 × 941 WEBP RGBA, 330324 byte, neo theo vùng đặt. Dùng xem cận hoặc lớp tùy chọn | Tùy bố cục. Tài sản độc lập; hero và Mầm có hiệu ứng khảm cố định |
| <img src="bo-sung/linh-cot-mam-sinh-truong.webp" width="58" alt=""> [bo-sung/linh-cot-mam-sinh-truong.webp](bo-sung/linh-cot-mam-sinh-truong.webp) | Mầm Sinh Trưởng xem cận / tùy chọn | 768 × 1536 WEBP RGBA, 46926 byte, neo theo vùng đặt. Dùng xem cận hoặc lớp tùy chọn | Tùy bố cục. Tài sản độc lập; hero và Mầm có hiệu ứng khảm cố định |

## Concept và tham chiếu

[Thôn Khởi Nguyên](../../design/concepts/thon-khoi-nguyen.webp) · [U Cốt Lâm](../../design/concepts/ma-dao/u-cot-lam.webp) · [Ảnh cảnh PR #22](../../design/md3a1/3-khai-hoang-hon.webp). Chỉ dùng tham khảo. Ảnh concept cũ và các bản Giáp Cốt có dấu đóng sẵn không thuộc danh mục sản xuất.

## Đề xuất tích hợp và giới hạn

- Thứ tự gợi ý: trời theo giờ → nền xa → sân đá → tiền cảnh → xà và chuông → Thiên Bàn → đài → xương giữa và đỉnh → lớp hiệu ứng. Cho tiền cảnh che lớp sân ở hai mép; bóng tiếp xúc nằm dưới đài.
- Giữ cùng UV cho hai map xương và kiểm shader khi nạp albedo. Chuông gắn neo vào đầu dây, vẽ dấu trong vùng đục. Ưu tiên một dấu chính ở 34–42 px; phối nhiều dấu khi xem cận.
- Còn mở: mặt trước phẳng, kết nối shader với albedo, chuyển giờ thật, trạng thái tương tác, âm chuông và hiệu năng thiết bị. Hồ sơ này không xác nhận gameplay đã được tích hợp.

## Nguồn ảnh

Ảnh tạo mới cho Thiên Mệnh bằng công cụ tạo ảnh và xử lý ảnh, có dẫn xuất từ mẫu người dùng gửi. Xà, Thiên Bàn và cặp xương dùng họa hình riêng; OUTLINE lấy từ mã dự án. Mặt nạ Cốt Văn tách từ bộ dấu rồi dựng độ sâu từ bề rộng nét; màu ngọc lấy mẫu Nhật Nguyệt. Không đưa ảnh tham chiếu của người dùng vào gói. Quyền sử dụng đầu ra theo điều khoản áp dụng cho tài khoản tạo ảnh.
