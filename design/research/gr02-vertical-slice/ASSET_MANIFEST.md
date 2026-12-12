# ASSET_MANIFEST — Chiều ở Vách Thợ

Ký hiệu trạng thái: **ĐÃ CÓ** (tài sản thật, dùng được) · **TẠM** (vẽ hoặc tổng hợp bằng mã trong phòng thử) · **CẦN TẠO** (chưa có).
Người làm: **Claude** (đã làm hoặc làm được bằng mã) · **Ảnh** (công cụ tạo hình hoặc họa sĩ) · **Âm** (ghi âm hoặc công cụ âm thanh chuyên dụng) · **Codex** (triển khai kỹ thuật) · **Chủ** (chủ dự án nghiệm thu trực tiếp).

---

## 1. Tài sản đã thực sự có

| Tài sản | Nguồn | Dùng trong lát cắt | Giấy phép |
| --- | --- | --- | --- |
| Noto Serif (Latin + tiếng Việt), woff2 | `assets/fonts/` của game, sao chép vào `labs/shared/` | Tiêu đề, phụ đề | SIL OFL 1.1 (kèm `OFL-NotoSerif.txt`) |
| Bảng màu chung (`#0b1217`, `#a5d4bc`, `#e3c387`…) | ART_DIRECTION.md | Giao diện phòng thử | Của dự án |
| Sprite lữ khách (`assets/cultivator/*`) | Game | **Không dùng.** Phong cách bán hiện thực đặt cạnh bóng mực sẽ lệch. Xem Q-A2. | Của dự án |

## 2. Hình ảnh

| Tài sản | Trạng thái | Người làm tiếp | Đặc tả |
| --- | --- | --- | --- |
| L0 khí quyển | TẠM | Ảnh | WORLD_LAYER_SPEC mục 2 và 7 |
| L1 vách xa | TẠM | Ảnh | Ít tương phản, vệt nước, dây leo |
| L2 vách giữa và 5 nhà treo | TẠM | Ảnh | Mái vỏ cây nhiều lớp, cửa ấm, thang dây |
| L3 sân thợ (trụ, bậc chuông, vách, bậc khai, mặt khai mới, khối vân, Bích Tử, sân) | TẠM | Ảnh | Giữ nguyên **cấu trúc giá trị** của ART_BIBLE mục 2; dấu vết lịch sử theo mục 8 |
| L5 tiền cảnh | TẠM | Ảnh | Gần đen, chỉ là hình bóng |
| 6 phiến đá mau | TẠM | Ảnh | Mỗi phiến một hình riêng, mặt bóng ướt; có thêm lớp "ấm" và lớp "nứt" |
| Giàn tre và dây | TẠM | Ảnh hoặc Claude | Dây vẫn vẽ bằng mã (vật lý) |
| Kết cấu sương ×2 | TẠM (sinh bằng mã) | Claude | Có thể giữ |
| Cột sáng, bụi, vòng Hợp Hưởng, mống mắt | TẠM (mã) | Claude / Codex | **Giữ dạng mã.** Đây là hiệu ứng, không phải tranh. |
| Thạch Tam: bộ lớp bộ phận | TẠM (hình nhân mã) | Ảnh | ANIMATION_BIBLE mục 2: 15 lớp + búa + đục |
| Lạc Nhi: bộ lớp bộ phận | TẠM | Ảnh | Như trên, thêm đuôi tóc |
| Khung vẽ tay đặc biệt (đá tách, Lạc Nhi cười) | CẦN TẠO | Ảnh | 2–4 khung mỗi khoảnh khắc |
| Hồi Điểu: 2 dáng cánh | TẠM | Ảnh | Cánh lưỡi liềm |
| Bóng tiếp xúc nhân vật | **CẦN TẠO** (thiếu) | Codex | ART_DIRECTION 0.2.4 |
| Concept art màu hoàn chỉnh cho A và B | CẦN TẠO | Ảnh | Dùng ảnh trong `evidence/lab01/` làm bản phác bố cục |

## 3. Âm thanh

| Tài sản | Trạng thái | Người làm tiếp | Ghi chú |
| --- | --- | --- | --- |
| Gõ minh thạch, tiếng về, ngân Hợp Hưởng, gần hợp | TẠM (mã), đã đo | Claude / Chủ nghe | Giữ tổng hợp; chỉnh mode bằng tai |
| Đục đá (búa + đục + mạt), đá tách | TẠM | **Âm** | Ghi âm đá vôi thật: 20–30 nhát nhẹ và nặng |
| Giọt nước hang | TẠM | Âm | Ghi âm hoặc thư viện có giấy phép |
| Gió vùng karst | TẠM | Âm | Lỗ sáo có thể giữ tổng hợp |
| Click yến hang | TẠM | Âm (nếu có thư viện) | |
| Lời khẽ, khiếu, cộc | TẠM | Claude | Giữ tổng hợp |
| Tiếng hát trong sương (ngoài lát cắt) | CẦN TẠO | Âm / ca sĩ | Quyết định mở từ GR02 |

## 4. Mã và công cụ (Claude đã làm)

| Tệp | Vai trò | Trạng thái |
| --- | --- | --- |
| `labs/shared/hophuong.js` | Logic Hợp Hưởng thuần | **14/14 kiểm thử qua** |
| `labs/shared/sound.js` | Công thức âm thanh | Đã đo; đã sửa 3 lỗi |
| `labs/shared/rig.js` | Rig 2D, IK, lò xo, ba nhân vật | Nguyên mẫu |
| `labs/shared/scene.js`, `vachtho.js` | Cảnh phân lớp | Nguyên mẫu |
| `labs/shared/hophuong-ui.js`, `slice.js` | Tương tác và lát cắt tích hợp | Nguyên mẫu |
| `tools/capture.mjs` | Chụp ảnh, quay video tất định bằng Chrome không giao diện | Dùng được |
| `tools/render-audio.mjs`, `tools/analyze_audio.py` | Kết xuất và đo âm thanh | Dùng được |
| `tests/hophuong.test.js` | Kiểm thử logic | Dùng được |

## 5. Việc của Codex

Xem [VERTICAL_SLICE_HANDOVER.md](VERTICAL_SLICE_HANDOVER.md), mục 5.

## 6. Việc chủ dự án phải nghiệm thu trực tiếp

Xem [QUALITY_ACCEPTANCE.md](QUALITY_ACCEPTANCE.md): cảm giác hoạt ảnh, nghe thử bằng tai nghe, cảm ứng trên điện thoại thật, khoảnh khắc lĩnh ngộ Hợp Hưởng, và việc chọn phong cách nhân vật.
