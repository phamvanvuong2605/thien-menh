# Báo cáo quy trình đồ họa Thiên Mệnh

## Môi trường đã kiểm tra

| Thành phần | Kết quả |
| --- | --- |
| Máy thực thi | Codex Cloud, Debian GNU/Linux 13, x86-64. Đây là cấu hình máy Cloud đã chọn. |
| Tài nguyên | Intel Xeon Platinum 8573C. 3 CPU logic hiển thị, hạn mức CPU tương đương 2 lõi và RAM 8 GiB. Không thấy thiết bị `/dev/dri` hoặc NVIDIA trong môi trường. |
| Quyền | Đọc và ghi được checkout Thiên Mệnh cùng thư mục tạm. Máy Cloud đang kết nối, danh sách portal trống. |
| Dòng lệnh | Python 3.12.14, Pillow 13.0.0, Node.js 24.22.3, npm 11.19.1, FFmpeg và Chromium có sẵn. |
| Blender | Blender 4.3.2 chạy bằng CLI và Python trong chế độ nền. Cycles CPU. Bản đóng gói Debian thiếu bộ khử nhiễu OpenImageDenoise, nên kết xuất 32 mẫu với tính năng đó tắt. |
| Babylon | Đã cài phiên bản 9.38.0 trong workspace con và ghim lockfile. Loader glTF 2.0 và mã trang được phục vụ cục bộ. |
| Godot | `godot --version` trả về 4.7.2 stable. Phép so sánh này chạy trên Canvas và WebGL của ứng dụng Web. |
| MCP | Đã xác minh MCP của Codex Cloud hoạt động. Danh sách công cụ của phiên này chưa có kết nối Blender hoặc Godot. Điều phối Blender qua CLI đã đủ cho nhập, kiểm tra, kết xuất và xuất tài sản. |

## Quy trình chuyên dụng

1. Chọn nguồn hợp lệ rồi ghi file gốc, tác giả, giấy phép, SHA-256 và bằng chứng vào catalog. Chặn việc đưa file có quyền chưa rõ sang thư mục dùng trong game.
2. Trong Blender, kiểm tra trục, hướng nhìn, đơn vị, tỷ lệ, UV, trọng số xương và PBR. Lưu bản chỉnh sửa riêng. Tạo điểm nắm vũ khí tại khớp lòng bàn tay, giữ pivot vũ khí tại tâm phần cán. Nguyên mẫu dùng `Palm2.R`.
3. Chuẩn hóa clip đứng, đi, chạy thành chu kỳ tại chỗ và gắn mốc tiếp xúc cho đòn đánh. Kiểm tra trượt chân, dáng người, độ văng của trang phục và vị trí kiếm từ nhiều hướng. Kết xuất theo camera cố định, alpha và điểm neo chân. Mốc sát thương của game vẫn lấy từ dữ liệu chiến đấu.
4. Xuất GLB tự chứa để chuyển rig, vật liệu và clip. Dùng atlas WebP và JSON cho Canvas. Pipeline tự kiểm tra tên clip, mục cha của kiếm và khung rỗng hoặc cắt biên. Quản lý bản gốc và bản chỉnh sửa trong thư viện riêng. [Cấu trúc thư viện](asset-library/README.md)

Mẫu đang dùng là **RobotExpressive**, mô hình hai chân CC0 của Tomás Laulhé (Quaternius), Don McCurdy sửa đổi. Blender dùng Idle, Walking, Running từ nguồn, hiệu chỉnh Punch thành động tác chém và Jump thành né ngang thấp. Kiếm là mesh tạo riêng, với lưỡi thép, chắn tay, chuôi và vật liệu dự án. Mẫu kiểm chứng kỹ thuật hệ xương và chuyển tiếp. Hình thể và vật liệu của nhân vật tiên hiệp là công việc mỹ thuật riêng. [Nguồn RobotExpressive](https://threejs.org/examples/webgl_animation_skinning_morph.html) · [Catalog và quyền sử dụng](asset-library/catalog.json)

## Mixamo, nguồn 3D và kết nối

- **Mixamo.** Adobe công bố dùng miễn phí với Adobe ID đủ điều kiện và cho phép dùng nhân vật, hoạt ảnh vào game. Khi cần dùng, bạn đăng nhập, tải lên một nhân vật hai chân có quyền sử dụng hoặc chọn mẫu sẵn. Tải một bản FBX có skin và các clip bổ sung không skin, ưu tiên clip tại chỗ nếu có. Lưu bản gốc trong thư mục riêng. Trong Blender, kiểm tra hướng hông và tư thế nghỉ, ánh xạ hông, sống lưng, cánh tay, chân và chuyển clip sang rig đích. Bake rồi gắn lại socket kiếm trước khi chạy kiểm tra. Hãy đối chiếu điều khoản áp dụng trước khi chia sẻ FBX nguồn hoặc GLB chứa hoạt ảnh thô. Nguyên mẫu hiện tại dùng bộ clip CC0 đã xác minh. [Điều kiện Mixamo của Adobe](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html)
- **Nhân vật và quái.** Universal Base Characters và Universal Animation Library của Quaternius là ứng viên CC0 cho nhân vật hình người. Với quái, chọn gói đúng hình thể, cấu hình xương và giấy phép từng mục. Rig hai chân của Mixamo phù hợp nhóm hình người. Sói và quái nhiều chân cần rig và clip tương ứng. [Nhân vật Quaternius](https://quaternius.com/packs/universalbasecharacters.html) · [Thư viện chuyển động Quaternius](https://quaternius.com/packs/universalanimationlibrary.html) · [Danh mục Quaternius](https://quaternius.com/)
- **Môi trường và texture.** Poly Haven có tài sản CC0. Nhập từng mẫu vào nguồn, kiểm tra tỷ lệ, giản lược lưới và texture cho kích thước thật trong cảnh, rồi kiểm tra lại hình chụp với ánh sáng chung. [Giấy phép Poly Haven](https://polyhaven.com/license)
- **Kết nối.** CLI dùng tệp và stdout nên đủ cho công việc hiện tại. Chỉ cân nhắc Blender MCP nếu cần điều khiển phiên chỉnh sửa đang mở. Khi đó, dùng cầu nối đã rà mã trên máy bạn, kết nối cục bộ hoặc stdio nếu phần mềm hỗ trợ, cấp quyền cho thư mục thử và giới hạn lệnh đọc hoặc xuất. Tệp nguồn Blender và FBX có thể trao đổi để Codex chạy CLI trong môi trường Cloud. Không mở portal cho nguyên mẫu này. [Hướng dẫn loader glTF Babylon.js](https://doc.babylonjs.com/features/featuresDeepDive/importers/glTF)

## Chi phí và phụ thuộc

Không phát sinh mua tài sản hay thuê bao. Blender, Python, Godot đã có trên Cloud. Babylon.js và Playwright dùng Apache-2.0, esbuild dùng MIT. Toàn bộ gói phát triển đã cài trong thư mục nguyên mẫu vào khoảng 134 MiB. Chi phí thực tế khi sản xuất là thời gian sửa rig, ánh xạ động tác, làm sạch vòng lặp, kiểm tra giấy phép và kết xuất thêm nhiều hướng. Chi phí Cloud phụ thuộc gói tài khoản và tần suất sử dụng.

## Kết quả và so sánh

| | A · Sprite Blender trên Canvas | B · GLB trên Babylon.js |
| --- | --- | --- |
| Tài sản đầu ra | 85 khung 256 × 256, lấy mẫu 12 khung/giây. Atlas WebP 512 KiB, metadata 2,3 KiB. | GLB 536 KiB, 43 khớp, 5 clip. Babylon nội suy trực tiếp các tư thế xương. |
| Hình ảnh | Ánh sáng mềm hơn ở đầu và giáp. Góc nhìn, hướng ánh sáng và kiếm đã nằm trong từng ảnh. Ảnh phóng lớn thấy giới hạn độ phân giải. | Mép hình và lưỡi kiếm sắc hơn trong ảnh chụp. Cùng một GLB có thể đổi camera, đèn và trang bị ở thời gian thực. Nguyên mẫu khóa camera để đối chiếu. |
| Chi phí ở trình duyệt | Dùng cùng loại Canvas với game hiện tại. Một atlas mẫu 2.048 × 2.816 giải mã đủ RGBA chiếm khoảng 22 MiB trước khi tính bản sao và cache. Mỗi góc bổ sung cần khung và dung lượng của riêng nó. | Trang đã tải khoảng 2,70 MiB JavaScript chưa nén, khoảng 712 KiB nếu nén gzip từng mô-đun. Số này gồm mã dùng chung của trang và Babylon. Chuyển động xương, vật liệu và đèn cần WebGL. |

Chạy Blender 4.3.2 ở chế độ nền thành công. Kiểm tra cây node GLB xác nhận `Sword` là con của `Palm2.R`. Chromium 156 với WebGL 2 qua SwiftShader đã hiển thị cả hai bản dựng. Kịch bản kiểm tra cả năm động tác, pha chuyển 160 ms, kiếm thay đổi vị trí trong cảnh và giữ điểm nắm trên tay, điều khiển bàn phím, tạm dừng và quá trình chém tự trở về đứng. Viewport 390 px hiển thị đủ hai bản dựng và tôn trọng cài đặt giảm chuyển động. Trang thử không gửi yêu cầu đến máy chủ khác. [Ảnh so sánh khi đi bộ](evidence/desktop.png) · [Ảnh tư thế chém](evidence/slash.png) · [Ảnh bố cục 390 px](evidence/mobile.png) · [Số đo Chromium](evidence/browser.json)

Đây là mẫu hình người cách điệu để xác minh kỹ thuật. Nguyên mẫu hiện có một góc nhìn và một rig. Phần chém và né có hiệu chỉnh theo tư thế thực nghiệm, chưa dùng bộ động tác kiếm tiên hiệp chuyên biệt. Kiểm thử Chromium chạy trên CPU và bài kiểm tra 390 px mô phỏng kích thước màn hình. Chất lượng tạo hình Thanh Vân, thời gian tải qua mạng, FPS nhiều diễn viên và hành vi trên GPU hoặc điện thoại thật chưa được nghiệm thu.

## Hướng tiếp theo

Giữ Blender và GLB làm nguồn sản xuất chung. Ưu tiên **A** cho Thiên Mệnh Web hiện tại vì có thể nối atlas vào renderer Canvas có sẵn. Thử với một ngoại hình Thanh Vân được duyệt, tối thiểu hai hướng đã dùng trong game và mốc chạm kiếm có thể so với trận hiện tại. Ánh xạ kích thước khung và điểm neo trong JSON đến tọa độ chân của renderer. Dùng lại quy tắc chiến đấu, va chạm, trang bị, tiến trình và lưu trữ.

Giữ **B** cho thử nghiệm ngắm nhân vật hoặc phối đồ. Đo tải và tốc độ trên desktop có GPU và điện thoại thật, kể cả khi hiển thị đồng thời nhân vật và quái, trước khi quyết định tích hợp rộng. Godot chỉ đáng thử khi có một nhu cầu riêng như xuất bản native hoặc cần công cụ biên tập cảnh dùng cho nhiều nền tảng.

Bạn chỉ cần trình duyệt và máy chủ HTTP cục bộ để mở gói dựng sẵn. Cài Blender trên máy bạn khi muốn chỉnh `.blend`. Cài Python cùng Pillow và Node.js khi muốn dựng lại toàn bộ. Tài khoản Adobe ID chỉ cần ở bước lấy clip Mixamo. [Hướng dẫn chạy](README.md)
