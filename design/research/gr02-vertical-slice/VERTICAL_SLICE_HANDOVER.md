# VERTICAL_SLICE_HANDOVER — Chiều ở Vách Thợ

## GR02 · Vertical Slice & Quality Master 01

> **Trạng thái:** nghiên cứu, chờ chủ dự án nghiệm thu. Nhánh `research/gr02-vertical-slice-quality`. **Không sửa `main`, không merge, không phát hành.**
> **Bảo lưu nguyên trạng:** báo cáo GR02, `../gr02-thien-dia-huu-linh/CREATIVE_REVIEW_01.md`, `WORLD_CREATION_HANDOVER.md`, `WORLD_CREATION_HANDOVER_GR02_GOC.md`. Thư mục này là **phương án nghiên cứu mới, nhiều tệp**. Nó không ghi đè đặc tả nguyên mẫu một tệp của CR01 (handover CR01 mục 0).

---

## 1. Đã làm gì

| Phần | Kết quả | Mức kiểm chứng |
| --- | --- | --- |
| Logic Hợp Hưởng | `hophuong.js` thuần; 14 kiểm thử | **Đã chạy: 14/14 qua** |
| Cảnh phân lớp | 5 lớp tĩnh + 9 lớp động; bố cục A, B, C | Ảnh chụp tự động; đo phép thử nheo mắt |
| Hoạt ảnh | Thạch Tam V1 và V2, Lạc Nhi, Hồi Điểu; rig 2D với IK và lò xo | Video tất định 8 giây và ảnh tiếp xúc |
| Âm thanh | 11 công thức; 2 không gian vang; 8 cảnh âm A/B | Kết xuất offline và đo; **chưa nghe bằng tai** |
| Phản hồi Hợp Hưởng | 3 cách điều khiển × 3 mức phản hồi; giả lập trễ | Kịch bản tự động (hợp, gần hợp, sai thứ tự, khiếu) |
| Lát cắt tích hợp | Cảnh, nhân vật và NPC cùng gửi tiếng vào **một trường**; phụ đề có hướng; khung dọc cho điện thoại | Ảnh và video 20 giây (tắt âm) |
| 8 hồ sơ | Xem mục 3 | — |

**Vòng cải tiến đã làm** (mỗi vòng có số đo trước và sau):

1. **Bố cục:** vách phủ kín khung → khoảng không sáng bên trái. Cảnh có chiều sâu; Lạc Nhi chênh 61/255 với nền.
2. **Độ đọc của Thạch Tam:** chênh 7/255 → 35/255 nhờ mặt khai mới sáng màu.
3. **Âm thanh:** sửa ba lỗi, nền từ đỉnh −0,7 dBFS xuống −27,5 dBFS (SOUND_BIBLE mục 7).
4. **Hoạt ảnh:** đầu búa ở đỉnh đòn từ ngang mặt → qua đầu; đảo chiều gối chân sau; Lạc Nhi rõ dáng hơn.
5. **Tương tác:** Vãn Phổ chỉ ghi phiến người chơi tự đo; tu vi không giới hạn nhịp gõ của NPC; phụ đề âm nền không còn ngập chữ; Thạch Tam nghỉ không đều giữa các lượt.

## 2. Chạy thử

```bash
git checkout research/gr02-vertical-slice-quality
node design/research/gr02-vertical-slice/tools/serve-labs.mjs     # mở đường dẫn in ra, thêm /labs/
node --test design/research/gr02-vertical-slice/tests/hophuong.test.js
```

Công cụ kiểm chứng (cần Chrome và `playwright-core`):

```bash
cd design/research/gr02-vertical-slice
node tools/capture.mjs tools/specs/lab01.json      # ảnh bố cục
node tools/capture.mjs tools/specs/lab02.json      # ảnh và video Thạch Tam
node tools/render-audio.mjs && python3 tools/analyze_audio.py   # âm thanh và số đo
```

`capture.mjs` đang trỏ tới `/opt/npm-tools/node_modules/playwright-core` và `/usr/bin/google-chrome` của môi trường nghiên cứu. Codex sửa hai đường dẫn này cho máy mình.

## 3. Bản đồ hồ sơ

| Hồ sơ | Dành cho | Nội dung chính |
| --- | --- | --- |
| [ART_BIBLE.md](ART_BIBLE.md) | Họa sĩ, Codex | Cấu trúc giá trị, A/B/C, bảng màu, chất liệu, dấu vết lịch sử |
| [ANIMATION_BIBLE.md](ANIMATION_BIBLE.md) | Họa sĩ hoạt hình, Codex | Phương thức, danh sách hoạt ảnh, bảng khung khóa, điểm neo, quy tắc chuyển, tiêu chuẩn |
| [SOUND_BIBLE.md](SOUND_BIBLE.md) | Thiết kế âm thanh, Codex | Không gian, danh mục âm với số đo, ngưỡng Hợp Hưởng, phần cần ghi âm |
| [WORLD_LAYER_SPEC.md](WORLD_LAYER_SPEC.md) | Codex, họa sĩ | Toạ độ, lớp, parallax, camera, vị trí, xuất tệp |
| [ASSET_MANIFEST.md](ASSET_MANIFEST.md) | Tất cả | Đã có, tạm, cần tạo; ai làm |
| [INTERACTION_AND_GAMEPLAY_SPEC.md](INTERACTION_AND_GAMEPLAY_SPEC.md) | Codex | Sáu bước hiểu luật, điều khiển, phản hồi, độ trễ, bảng phiến |
| [QUALITY_ACCEPTANCE.md](QUALITY_ACCEPTANCE.md) | Chủ dự án | Số đo đã có, buổi chơi thử 30 phút, điều kiện thành chuẩn |
| `evidence/README.md` | Tất cả | Danh mục ảnh, video, âm thanh, nhật ký |

## 4. Ranh giới trách nhiệm

| Việc | Ai |
| --- | --- |
| Logic, kiểm thử, công thức âm, rig nguyên mẫu, công cụ đo | **Claude (đã làm)** |
| Tranh lớp cảnh, lớp bộ phận nhân vật, khung đặc biệt | **Họa sĩ hoặc công cụ tạo hình** (ASSET_MANIFEST mục 2) |
| Ghi âm đục đá, đá tách, giọt nước, gió | **Người ghi âm hoặc thư viện có giấy phép** (SOUND_BIBLE mục 9) |
| Đưa vào kiến trúc game, bản lưu, hiệu năng điện thoại | **Codex** (mục 5) |
| Cảm nhận, chọn hướng, nghiệm thu | **Chủ dự án** (QUALITY_ACCEPTANCE mục 3) |

## 5. Kế hoạch cho Codex (đề xuất theo pha; mỗi pha cần chủ dự án duyệt trước)

**Pha 0: chỉ sau khi chủ dự án nghiệm thu buổi chơi thử.**

**Pha 1: chuẩn hóa nguyên mẫu (vẫn nằm ngoài game)**
- Thêm bóng tiếp xúc cho nhân vật.
- Đọc `outputLatency` và dời hình cho khớp tai.
- Phát hiện iOS ở chế độ im lặng.
- Chế độ Nhẹ và giảm chuyển động theo WORLD_LAYER_SPEC mục 8.
- Đo khung hình mỗi giây trên điện thoại thật.
- Gộp C1 và C2 (chạm = gõ, giữ = nói, giữ lâu = khiếu).

**Pha 2: thay tài sản tạm bằng tài sản thật**
- Nạp lớp cảnh WebP theo WORLD_LAYER_SPEC mục 7.
- Nạp lớp bộ phận vào rig; giữ nguyên bảng khung khóa ANIMATION_BIBLE mục 4.2.
- Thay đục đá và giọt nước bằng bản ghi âm; giữ tổng hợp cho minh thạch.

**Pha 3: tích hợp vào Thiên Mệnh (theo quy tắc của AGENTS.md)**
- Đồng hồ thung lũng và Ngày Neo (CR01 L9).
- Bản lưu `vanThanh` có kiểm tra dữ liệu và đường chuyển đổi.
- Ghi sự kiện vào Thiên Địa Ký.
- Lối vào từ Thôn Khởi Nguyên hoặc Thanh Trúc Lâm (quyết định mở).

**MUST giữ khi triển khai:**
- Mọi bất biến trong INTERACTION_AND_GAMEPLAY_SPEC mục 2.
- Tiếng về nở chậm (SOUND_BIBLE mục 5).
- Mọi `GainNode` làm đường bao phải đặt `.value = 0` khi tạo; mọi bus có bộ chặn cuối.
- Không con số trước khi người chơi tự đo.
- Không âm báo lỗi, không điểm, không lời khen.
- Toàn bộ chơi được khi tắt âm.

**DISCRETION:** kiến trúc mã, runtime xương 2D, công cụ dựng, cách tổ chức tệp, tối ưu.

## 6. Rủi ro

| Rủi ro | Mức | Ghi chú |
| --- | --- | --- |
| Cảm ứng và độ trễ âm thanh trên điện thoại | Cao | Logic đã chịu được ±40 ms; chưa đo máy thật |
| Âm tổng hợp nghe "điện tử" | Trung bình | Cần nghe bằng tai nghe; ghi âm cho đục đá |
| Phong cách bóng mực lệch với sprite bán hiện thực của game | Trung bình | Quyết định Q-A2 |
| F2 (mống mắt chỉ khi Nghe) có thể quá khó tìm ra | Trung bình | Q1 và Q2 của buổi chơi thử |
| Ngân sách tranh: lớp cảnh, 2 bộ nhân vật, khung đặc biệt | Trung bình | ASSET_MANIFEST |
| Phòng thử dùng ES modules nên cần máy chủ http | Thấp | `serve-labs.mjs` |

## 7. Quyết định còn mở

| # | Câu hỏi | Đề xuất |
| --- | --- | --- |
| Q-A1 | Lát cắt dùng phép chiếu ngang và dọc (A/B) dù game đang dùng 2.5D chéo? | A/B cho Vãn Thanh Cốc vì chiều cao và hướng âm là bản sắc của vùng |
| Q-A2 | Nhân vật theo phong cách bóng mực có viền sáng hay sprite bán hiện thực? | Thử họa sĩ vẽ một nhân vật theo cả hai cách rồi đặt vào cảnh |
| Q-N1 | Runtime hoạt ảnh: Canvas tự viết hay runtime xương 2D bên ngoài? | Codex đánh giá giấy phép và kích thước |
| Q-I1 | Phản hồi mặc định F1 hay F2? | F2, kèm tùy chọn F1 |
| Q-I2 | Gộp C1 và C2? | Có |
| Q-L1 | Camera dọc có tự lia theo sự kiện không? | Không |
| Q-S1 | Có thay đổi âm theo giờ (chiều tà) không? | Có, nhẹ |

## 8. Những gì chưa làm và vì sao

- **Chưa nghe âm thanh bằng tai người.** Môi trường không có loa; tôi chỉ đo.
- **Chưa thử trên điện thoại thật.** Chỉ có trình duyệt không giao diện giả lập 390 × 844.
- **Không tạo tranh thật hay ghi âm thật.** Môi trường không có công cụ tạo hình hay ghi âm; tôi không tuyên bố đã tạo.
- **Không làm Mạc Tịch, Khâu Vô Ngôn hay Lão Bích.** Ngoài phạm vi "một không gian nhỏ". Bà Tịch chỉ hiện qua giọng nói và phiến dạy học.
- **Không làm trọn mạch truyện của CR01** (phiến công cộng của Lạc Nhi lúc 18:00, đoạn kết sương sớm). Nhiệm vụ này tập trung vào chất lượng thể hiện. Mạch truyện vẫn theo handover CR01.
