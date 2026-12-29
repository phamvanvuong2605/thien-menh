# Thiên Uy 03 · Sơn Hà Hạo Kiếp — âm cảnh
**Astra Thiên Uy · lớp âm thanh môi trường**

V3 đã có sự kiện âm thanh nhưng ngắn và mức thay đổi còn nhỏ – âm mở mắt tăng ít, rồi mất nhanh. R3 không cần thêm một bài nhạc hay một tiếng nổ lớn. Cách chọn: lấy âm thanh đời thường làm vật đối chứng; để chúng tắt dần, giữ một khoảnh lặng, sau đó một dòng vật chất kéo dài cắt ngang sự yên tĩnh. Mục tiêu là người chơi đọc được cùng một biến cố kể cả không hướng máy nhìn Khuyết Mạch, không phải tăng âm lượng tối đa.

## Hợp đồng
- Tệp thay duy nhất `dist/ui/sonha-sound.js`, API `sonHaSoundMix(state)` + `createSonHaSound(audio,destination)` nguyên V3; native `ui/audio.js` giữ nguyên.
- t12–19 sinh linh lắng dần; t17–25 gió/nước rút. t26.7–28.8 lặng nổi bật (t27: gió 0.08, nước 0.06, thú 0.004 hệ số thường, không có voice áp lực).
- t29–36 luồng khí/vật chất xuyên qua thôn, đá/vật chất t35.8–65. T37–50 là khoảng uy áp vững (pressure gain .84, không phải cú nổ), t50–72 suy giảm, rồi sinh linh dần trở lại tới t94. Thế giới không đổi theo profile.
- Chất liệu gồm hơi gió xé trên nước, khoáng đá cọ, áp lực hạt thô liên tiếp, ba lớp tiếng phi nhạc tổng hợp aperiodic noise (deterministic seed), crossover loop. Bandpass bằng highpass ≥118Hz, không oscillator/sub-bass/drum; headroom tĩnh. Không lấy tiếng nhạc YouTube, không thêm nhạc mới.
- Ba voice tuân thủ nút mute, master volume, âm cảnh forest/both, lựa chọn gió. Không phát trước gesture, không giữ hiệu ứng sau khi rời thôn, không liên quan nhiệm vụ/tu vi/dữ liệu bản lưu. Nhạc native khi both chỉ giảm nền tạm thời, không chỉnh nốt hay thay track.

## Phản chứng
- Không thêm hạ âm, rung camera, flash hoặc đổi màu diện rộng. Khí thế không đồng nghĩa gây khó chịu thể chất; trước đây Vương không thích tiếng rung/nền tần số thấp.
- Không ghép tiếng động với profile hay mức can đảm. Sự khác biệt direct gameplay phải đến từ hành động đã được kiểm định.
- Không dùng giọng NPC kể sức mạnh. Nếu tắt âm, ma trận nghiệm thu đòi hỏi biến cố vẫn đọc được qua môi trường/cơ chế.
- Không chọn nhạc tăng kịch tính (dễ lấn phẩm chất hình thể, không chứng minh tác động) hoặc roar/burst liên tục (mất đối lập, phô trương). Chất liệu quy mô phải duy trì và suy thật.

## Bằng chứng đã thực hiện
- `test-mix.mjs` + `mix-test.json`: 2.399 mẫu theo 0.1s, tất cả hữu hạn, không âm/không quá 1.5, max thay đổi hệ số .071/lần 0.1s; hai profile giống hệt; phục hồi t94, normal/null giống nhau.
- `test-native.py`, `native-ui-audio.json`, hai ảnh `native-day-1366-t42.png` và `native-night-1920-t42.png`: **native V3 build + một tệp sound mới**, trước integration Hạo Kiếp. Chromium 1366×768 ngày và 1920×1080 đêm; từ onboarding sạch vào Settings chọn forest/bật âm, không tạo AudioContext trước gesture, event tạo sáu filter, t42 pressure .84/talus .67, rời thôn 3 voice về zero, nút mute treo AudioContext, không page error. Ảnh xác nhận entrypoint chứ không phải kiểm chất lượng hình ảnh Hạo Kiếp.
- A/B t0–96 actual browser WebAudio master bus, day/clear/forest, volume 55%, cùng seed cho nature (để tránh khác biệt ngẫu nhiên). Không có nhạc trong bản ghi. Đây là harness âm cảnh riêng sử dụng cùng native audio.js; không giả là video chơi thật.

## Giới hạn
Chưa nghe trên loa thật/tai người, Windows chưa kiểm. Không phép suy luận cảm nhận áp bách hoặc động lực từ dB, phổ tần hay đánh giá AI. Cần kiểm người chơi thật cùng toàn bộ trải nghiệm. Hạ âm trong audio nền nguyên V3 có thể còn một phần: không được nhầm với voice mới. Đây là hỗ trợ nghệ thuật cho quan hệ nhân quả, không phải toàn bộ bước đột phá.

### Kết quả đối chứng A/B
Đo PCM mono 44.1 kHz từ ghi WebAudio thực tế V3 95.94s, Hạo Kiếp 95.64s. Dữ liệu thô `v3-sound-ab.webm` và `hao-sound-ab.webm`, `ab-sound-metrics.json`, `ab-sound-evidence.png`, script `capture-ab.py`/`analyze-sound.py`. Không nén mức âm giữa hai bản.

| Cửa sổ | V3 RMS dBFS | Hạo Kiếp RMS dBFS |
|---|---:|---:|
| Bình thường t3–11 | -38.09 | -38.11 |
| Dự báo t19–24 | -41.02 | -42.53 |
| Khoảng lặng t26.7–28.8 | -33.46 | -61.82 |
| Mặt sóng t32–36 | -32.46 | -32.92 |
| Đỉnh t38–48 | -34.69 | -26.86 |
| Suy t55–65 | -38.06 | -31.83 |
| Hồi phục t75–84 | -38.17 | -38.16 |
| Khoảng lặng → đỉnh (chênh) | -1.23 | +34.96 |
| Bình thường → đỉnh | +3.40 | +11.25 |
| Phần năng lượng <60Hz ở đỉnh | 21.07% | **0.74%** |
| Phần năng lượng 180–2500Hz ở đỉnh | 46.46% | **79.89%** |
| Peak toàn 96s | -17.92 | -10.16 |
| Mẫu clipping | 0 | 0 |

Diễn giải giới hạn: bản mới biểu hiện thay đổi rõ rệt hơn bằng dải động và khoảng lặng, chứ không dùng sub-bass làm uy áp. Bình thường và hồi phục gần như trùng V3; đỉnh mới RMS mạnh hơn V3 7.83dB, không clipping, peak còn >10dB headroom tại mức 55%. Đỉnh có năng lượng trung tần nhiều hơn đáng kể. Đo không chứng minh người thật thấy mạnh mẽ; âm thanh phụ thuộc loa, tai nghe, mức volume người chơi. Tỷ phần % dưới 60Hz vùng rất lặng không phải mức absolute lớn (RMS -61.82dBFS). `test-preferences.py` cũng xác nhận wind off/forest off, mute suspend và rời event hồi phục native, không lỗi JS.
