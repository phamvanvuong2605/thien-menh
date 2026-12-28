# Thiên Uy · Thẩm định di sản độc lập
Astra 1 · 28/12/2026 · phạm vi: đối chứng mỹ thuật và điểm tích hợp an toàn, không nghiệm thu thay Vương.

## Nguồn
- Lập Đạo Issue 60, PR 66 (open draft), branch docs/lap-dao-so-phat-trien-2026-12-28 head ac00e4011b3025b4c67a228f56ce995e3526be45. Đọc SO_PHAT_TRIEN.md, docs/LAP_DAO.md; tư tưởng và danh sách điều kiện còn mở không phải quyền sửa hệ thống chính.
- Handover 441f1de: START_HERE, RESEARCH_INDEX (127 dòng), ASSET_INDEX/CATALOG; CREATIVE_STANDARD 62fe352; ART_DIRECTION/GAME_VISION từ main.
- Main live GitHub head xác nhận 8b89d6596cdd94d33f518175a865b2411b92a057; 335/335 file dist trong pc23/main đối chiếu Git blob SHA với main-tree.json có sẵn từ ca PC23.
- Claude Nghịch Thiên 26b7d2188b68fe8ceec27885aab586d2a3c6bb21 / Khai Đạo e871c335e5490c7ef709aced60d0abb4e99d0743: README, báo cáo 08; 5 ảnh bằng chứng tải đúng Git blob, tất cả SHA khớp. Chưa tự chạy ứng dụng Claude trong lượt này. Không sao chép nhân vật, rồng, hệ thống.
- Library: Tân Sinh PLAY (libfile_fde3_f-e712731d156c819188d8a2d43d620aea_729ed21f5c488191bbd1ee9f53903623; file_id file_000000000244821194b56631c3606374); xác minh CRC archive, SHA256 50fc71aba52d20597d320bce3a4f2b79f7af06d965d2d030c0f9197402edd7ab. Các gói ASTRA02 HTML, ASTRA03 ZIP, ASTRA04 HTML, HN03 HTML, HN03.1 PLAY ZIP lấy đúng ID từ ASSET_CATALOG, materialize hợp lệ, CRC với ZIP.
- Các bản chạy thử dùng Chromium headless từ gói có sẵn @sparticuz/chromium, Node v24.24.0, Playwright, 1366x768, origin và profile giả riêng. Không credit/chi phí thêm, không main, không dữ liệu thật.

## Nhận định đối chứng
| Bản | Bằng chứng mới | Học gì / không học gì |
|---|---|---|
| Main 8b89d65 | main-normal.png, main-scenic.png; 0 pageerror | Giữ relief, props vẽ bán thực, chiều sâu, native NPC và đường đi. Normal 1.30 zoom tại spawn cắt khu chân trời; scenic .62 rộng nhưng không thể là cơ hội duy nhất thấy Kiếp Thú. |
| PR47 / bản PC23 UI | pr47-normal/scenic.png; ui-candidate-normal/scenic.png; 0 pageerror | Không có nâng cấp mỹ thuật rõ rệt; route là nhiệm vụ Gemini, không lấy branch. |
| Tân Sinh C3 | tan-sinh.png, tan-sinh-scenic.png; thực chơi native 0 pageerror | Tốt hơn main về tâm cảnh: nền trồng cây và sân sen có đường nét rõ; bếp lửa, nhà dân, mèo, khung phong đỏ và làng xa làm thế giới có dân. Không tự chấp nhận C3 hoặc transplant nguyên build (props, vị trí landmark, architecturalSupports, routes, scene và lighting code thay đổi). |
| ASTRA02 Bến Triều Thiên | astra02.png, Canvas chạy 0 pageerror | Cảm giác sự vật to hơn người đến từ phối cảnh rõ và quan hệ vật thể–địa hình, không phải rung hay chữ. Thuyền vẽ phẳng chưa hợp chất nền. |
| ASTRA03 Hồ Lưu Ảnh | astra03.png, mở màn 0 pageerror, README | Nhịp sinh vật mà hệ tự vận hành, nút chỉ hỗ trợ đọc không nên là cổng để thấy Kiếp Thú. Không kết nối save/hồ vào làng. |
| ASTRA04 Tằm Vân Nhai | astra04.png, Canvas chạy 0 pageerror | Đặt hoạt động thiết yếu của cư dân vào nơi chốn, cảnh xa nhiều tầng. Nhân vật vector tương phản tranh quá mạnh: tránh. |
| HN03 Cầu Trầm Vân | file HTML mở, loading pass nhưng khi WebGL chạy lại screenshot timeout; chưa xác minh đồ họa ở lượt này | Handover S5 (bản sa bàn kém tự nhiên). Không đánh đồng HTML load với nghiệm thu. |
| HN03.1 Thăng Hoa | hn031.png, mở actual default Họa cảnh, 0 pageerror | Chất họa mạnh, nhịp nước, ánh vàng và canopy; không cần mê 3D. Giữ phương pháp kết hợp rig/dữ liệu phụ với hội họa. |
| Claude Nghịch Thiên/Khai Đạo | exact Git images 01-man-mo-dau.webp, 11-bong-lon.webp, 03-rong-ep-quy.webp,16-mat-rong.webp,21-rong-troi-len.webp | Nghịch Thiên con hạc và lửa giữa mặt đầm đẹp nhờ tĩnh; Khai Đạo lấy tỉ lệ người–rồng cực lớn, chân trời và sương che cơ thể. Kế thừa mối quan hệ tỷ lệ/gió, không lấy rồng hay mã của Claude. |

## Quyết định nền
Main 8b89d65 native candidate riêng để hội tụ với sản phẩm, không copy candidate Claude. Main static terrain vẽ vista trước land mask ở terrain(), scene paint theo world transform và vật thể sort theo y; Kiếp Thú phải ở world coords không dính màn hình. Camera normal cần thực sự thử nhìn ở spawn và trên đường đi, không chỉ hidden scenic. Sương/occlusion giảm chi tiết xa, tránh đè người/kiến trúc HUD; vẫn nhận diện ngay hình thể.

## Thử kế thừa art-only từ Tân Sinh C3 (phương án đã kiểm, chưa tích hợp)
- market: mới 670×557 so 390×322, tỉ lệ gần bằng, fixture thống nhất (.084,.479). Thay ảnh market duy nhất; footprint nhìn ổn, nhưng màu vải thành hàng thực phẩm giản dị nên chưa chắc nâng cấp tuyệt đối. SHA 7fe24705c9f4f8bfe2e4a12046bf4e53c6f714ecbb57d2cc6f6a2f0bb5a240fb.
- shrine: 576×608 so 350×374, tỉ lệ gần bằng, hình thoáng và vị trí đèn khác nhẹ; fit thử native, không chỉnh collision. SHA 8277877f52f0dc8d8e95b661908f0759311a55d4d299f6ae799d8108bf279215.
- home không thay trực tiếp: H/W .84 so .67, fixture khác. Pine-tall/pine-low/ginkgo khác kích cỡ hoặc anchor. Cottages không có props chính. Forge byte SHA cùng main, C3 lò lửa đẹp hơn từ code/lighting chứ không ảnh.
- san-sen.webp: trích C3 day plate, crop và elliptical alpha feather (nguồn 3456x2080; crop 1350,920,1980,1400; oval tâm 256,226, radii249,82, góc2.8°; crop sau mask 0,124,518,329). Tọa độ draw tại project(11.45,11.6) width280 height112 after revealRoads in terrain(), load as san-sen. Mọi vật thể/collision giữ nguyên. SHA 30f194674d7aab7bb13621c6c05df0956c325a77f6119cc868332dba43fa9407. Thấy một phần sân dưới cây, hơi tối.
- vista-hybrid.webp: C3 day landscape map X=-1296 Y=-348 W2592 H1560, main X=-1344 Y=-360 W2688 H1690; resample 2 lớp theo world, TS dán tại (48,12) có feather rìa 100px. Main tự vẽ native land lên trên, giữ mọi road/bridge/collision và vẫn dùng lighting native. SHA a441a39fbd706f7fb9df655b06f4c78c59dca39a8bd4fed519c4f653410fa08d. Scenic đẹp hơn nhìn ra ruộng, núi, phong; normal gần như không đổi; cần phối Kiếp Thú và ánh sáng lúc chọn final. Không thay toàn bộ terrain bằng C3 plate vì lệch đường.
- Native art-test và art-vista-test thu màn normal/scenic thực, không pageerror; bản sao không sửa behavior/layout, tổng 4 asset art-only ghép. Có thể dùng những tài sản này hoặc loại nếu không làm Kiếp Thú mạnh hơn. Không ép tích hợp.

Tất cả ảnh trong thư mục heritage; code thử ở art-test, art-vista-test. Nguồn kiểm độc lập không gửi người dùng trực tiếp; Max quyết định phối hợp.
