# SOUND_BIBLE — Chiều ở Vách Thợ

> **Bằng chứng:** `evidence/lab04/*.wav` (đã nén thành `.ogg` khi lưu lên nhánh), ảnh phổ `*.png`, số đo `metrics.json`. Phòng thử: `labs/04-am-thanh/` cho nghe từng cảnh âm, bản tinh chỉnh (A) và bản đối chứng thô (B). Mã nguồn: `labs/shared/sound.js`.
> **Trung thực:** mọi âm ở đây là **tổng hợp bằng mã**. Tôi đã kết xuất chúng bằng chính đồ thị WebAudio (OfflineAudioContext) rồi **đo** bằng số. **Chưa có tai người nào nghe thử.** Mọi nhận định "dễ chịu" hay "khó chịu" ở đây chỉ là suy ra từ số đo, và chủ dự án cần nghe trực tiếp.

---

## 1. Nguyên tắc

1. **Khoảng lặng là chất liệu chính.** Không nhạc nền liên tục (MUST từ CR01). Nền chỉ có gió, nước, tiếng nền hang ở mức rất thấp, và các click thưa của Hồi Điểu.
2. **Tiếng về không bao giờ gõ, nó nở ra.** Tiếng gốc có cạnh sắc. Tiếng về dâng lên trong 0,45 giây theo đường nâng-cos, tối hơn, thấp hơn quãng ba thứ. Đây vừa là bản sắc ("cốc… …cốc"), vừa là **cơ sở vật lý của ngưỡng Hợp Hưởng** (mục 5).
3. **Mỗi âm có một chỗ trong không gian.** Vị trí trái/phải khớp với vị trí trên màn hình (pan theo x). Tiếng ở hang (Lão Bích, Hồi Điểu) đi vào vang dài.
4. **Mọi âm có ý nghĩa đều có phụ đề và tín hiệu hình**, ghi rõ hướng (mục 8).
5. **Không có âm báo lỗi.** Gửi sai thứ tự chỉ cho ba tiếng về rời nhau. Đó là thông tin, không phải hình phạt.

## 2. Không gian

| Không gian | Thời gian vang (RT) | Phản xạ sớm | Dùng cho |
| --- | --- | --- | --- |
| Thềm hố sụt (mở lên trời) | **khoảng 1,1 s**, cao tần tắt nhanh hơn khoảng 2,2 lần | 31, 67, 118 ms (vách đối diện) | Mọi âm trên sân |
| Mép hang (Lão Bích, tổ chim) | **khoảng 2,1 s**, cao tần tắt nhanh hơn 2,8 lần | 45, 90, 160, 230 ms | Click Hồi Điểu, một phần tiếng về |

**Cơ sở:** số đo hang đá vôi thật dao động khá rộng. Buồng Amphitheatre của hang Ngilgi (đá vôi, khoảng 2.500 m³) có RT tầng trung khoảng 1,2 s. Hang Marsoulas ngắn, khoảng 0,3 s. Có hang chênh tới 2 s giữa các khu vì hoạt động như các bộ cộng hưởng ghép. Thềm hố sụt mở lên trời nên chọn mức thấp hơn, mép hang chọn mức cao hơn.

**Kỹ thuật:** đáp ứng xung (IR) được sinh bằng nhiễu hai kênh nhân suy giảm mũ, nhánh thấp và nhánh cao tắt với tốc độ khác nhau. IR được **chuẩn hóa thủ công** (tổng bình phương = 1). Lý do ở mục 7.

## 3. Danh mục âm

Mức đo trên bản kết xuất A (đỉnh dBFS; độ to là RMS cửa sổ 400 ms có cổng −60 dB, gần đúng chứ không phải LUFS; tâm phổ; phần năng lượng trên 6 kHz).

| Âm | Âm sắc (công thức) | Vị trí | Đỉnh | Độ to | Tâm phổ | >6 kHz | Thời điểm |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Gõ khẽ minh thạch** | 5 mode tỷ lệ 1 : 2,32 : 2,756 : 4,1 : 5,404, mode cao tắt nhanh (τ ∝ tỷ lệ^−1,25), cộng tiếng "tách" tiếp xúc 8 ms | Tại phiến | −5,5 | −29,0 | 566 Hz | 0,01 % | Khi người chơi gõ (C2) |
| **Tiếng về** | Cùng chất đá, ×0,84 cao độ, lowpass 1,5 kHz, nở 0,45 s, đuôi khoảng 1,3 s. Lời khẽ về thì thêm hơi thở hai vùng cộng hưởng (620 / 1450 Hz). | Tại phiến | −6,0 | −22,9 | 521 Hz | 0 | Đúng tSend + D |
| **Hợp Hưởng (khít)** | Các tiếng về chồng nhau, cộng một bội âm chung (f0, 2f0, 3f0) với phách rất chậm (khoảng 0,6 Hz) và một hơi thở trầm ở f0/2 | Giữa cụm | −3,0 | −19,6 | 316 Hz | 0 | Tâm nhóm |
| **Gần hợp** | Như trên, cộng **tremolo khoảng 6 Hz** có độ sâu tỷ lệ với độ lệch | Giữa cụm | −3,0 | −21,8 | 414 Hz | 0 | Tâm nhóm |
| **Đục đá** | Ba lớp: (1) búa chạm đục, mode kim loại 2,1 kHz, tắt 12–50 ms; (2) thân đá, sin 190 → 110 Hz (nặng: 150 → 72 Hz); (3) **mạt đá lách tách** 3–7 hạt rơi trong 50–450 ms sau đó. Nhát nặng thêm tiếng thở mũi. | Tại khối vân | −6,1 | −25,1 | 319 Hz | 0,04 % | Theo hoạt ảnh |
| **Đá tách theo vân** | Trầm rơi cao độ 95 → 42 Hz, 14 tiếng rạn, mạt trượt 1,4 s | Khối vân | (trong đục) | | | | Ở nhịp 4 |
| **Khẽ / Khiếu** (lời người chơi) | Khẽ: nhiễu qua ba bộ lọc dải (700 / 1500 / 2900 Hz). Khiếu: formant thấp hơn và to hơn, cộng tam giác 170 Hz qua lowpass. | Tại phiến | −7,7 | −27,2 | 587 Hz | 0,68 % | Khi giữ |
| **Cộc** (tiếng hét về) | Sin 82 → 58 Hz, 120 ms, cộng nhiễu lowpass 400 Hz | Tại phiến | | | | | tSend + D |
| **Nền Vách Thợ** | Gió: nhiễu gần hồng qua dải 380 Hz cộng **một "lỗ sáo" cộng hưởng hẹp 523 Hz** (Q 26) chạy theo cơn gió. Tiếng nền hang: nhiễu nâu dưới 140 Hz. Giọt nước. Click Hồi Điểu. | Rải | **−27,5** | **−41,9** | 505 Hz | 0,01 % | Liên tục |
| **Giọt nước** | Sin vút cao độ 0,9–1,6 kHz × 1,9 trong khoảng 20 ms (bong bóng cộng hưởng) cộng một bóng ở nửa tần số | Vũng nước, phải | | | | | Ngẫu nhiên 2,5–7 s |
| **Hồi Điểu** | **Click kép** băng rộng, mỗi xung khoảng 1 ms, cách nhau 10–18 ms, lọc dải khoảng 4–5 kHz, rất nhỏ, đi vào vang hang | Theo con chim | | | | | 1,5–5 s mỗi con |

**Phân cấp độ to (ý đồ):** Hợp Hưởng (−20) > tiếng về (−23) > đục đá (−25) > lời khẽ, gõ khẽ (−27 đến −29) >> nền (−42). Hợp Hưởng là khoảnh khắc thưởng nên to nhất, nhưng không vượt quá −3 dBFS ở đỉnh.

## 4. Đối chứng tinh chỉnh (A) và thô (B)

| Cảnh | B thô | A tinh chỉnh | Khác biệt đo được |
| --- | --- | --- | --- |
| Đục đá | Sóng vuông 880 Hz | Ba lớp | Tâm phổ 998 → **319 Hz**; năng lượng > 6 kHz **2,87 % → 0,04 %** |
| Khiếu | Răng cưa | Formant lọc | Tâm phổ 1503 → **587 Hz**; > 6 kHz **3,99 % → 0,68 %** |
| Hợp và rời | Ba bíp sin | Nở + ngân | Bản A: đường bao khít có **1 đỉnh chính**, rời có **3 đỉnh** (lọc 6 Hz) |
| Gần hợp và hợp khít | (không phân biệt được) | Tremolo 6 Hz | Điều biên trội: khít **2,3 Hz** (phách tự nhiên giữa các mode), gần hợp **5,9 Hz** |

Năng lượng cao tần và tâm phổ thấp là chỉ dấu *gián tiếp* của việc âm không chói. Chúng không chứng minh âm dễ nghe.

## 5. Cơ sở của ngưỡng Hợp Hưởng (âm thanh quyết định luật chơi)

- Tai người nhận ra **thứ tự** hai âm ngắn khi chúng lệch nhau khoảng **20 ms trở lên**. Với cặp nghe–nhìn, khoảng lệch được coi là "cùng lúc" là **50–60 ms**.
- Đặc tả CR01 chọn ngưỡng 0,35 nhịp (350 ms). Nếu tiếng về có cạnh sắc như tiếng gõ, hai tiếng lệch 300 ms sẽ nghe rõ là **hai cú**, nhưng luật chơi lại nói chúng đã "hợp". Như vậy là dối tai người chơi.
- **Giải pháp:** cho tiếng về **nở chậm 0,45 s**. Hai đường bao nở lệch nhau dưới khoảng 0,8 × 0,45 ≈ 0,35 s chồng lên nhau gần trọn, nên tai nghe thành *một khối dâng lên*, không phải hai cú. Luật và tai khớp nhau nhờ chính vật lý của minh thạch. Đây là lý do tiếng về nở chậm là **MUST**.
- Trong khoảng (0,35; 0,77] s là **gần hợp**: hai khối chồng một phần, có chập chờn 6 Hz. Người chơi nghe ra "suýt được".

## 6. Phối lớp và chuyển tiếp

1. **Ưu tiên:** Hợp Hưởng > tiếng về của người chơi > lời NPC đang nói > đục đá > tiếng về của NPC > nền.
2. **Khi Nghe (giữ):** gió xuống 12 → 4 (khoảng −9,5 dB, chuyển trong 0,25 s), cảnh tối 50 %, mống mắt hiện. Đây là "khoảng lặng chủ động".
3. **Gió** đổi theo hai LFO rất chậm (0,071 và 0,023 Hz) không đồng bộ, nên không có chu kỳ dễ nhận ra. "Lỗ sáo" chỉ cất lên khi cơn gió đủ mạnh.
4. **Chiều tà:** chưa có thay đổi âm thanh theo giờ. Đề xuất: sau 17:00 gió dịu hơn và giọt nước thưa hơn (chưa làm).
5. **Tab ẩn:** âm thanh dừng (theo ART_DIRECTION).

## 7. Lỗi tìm ra nhờ đo (không phải nhờ nghe)

| Lỗi | Triệu chứng đo được | Nguyên nhân | Sửa |
| --- | --- | --- | --- |
| **Bíp toàn biên độ ở mỗi giọt nước** | Giọt nước có gain 0,045 nhưng đỉnh **+0,2 dBFS** | GainNode có giá trị mặc định 1 *trước* sự kiện tự động hóa đầu tiên. Nguồn bật sớm 4 ms lọt nguyên biên độ. | `g.gain.value = 0` ngay khi tạo (`env()` trong sound.js) |
| Đỉnh quá sát trần | Gõ đá −1,6 dBFS, nền −0,7 dBFS | Bộ nén có bù gain tự động (makeup) và vang tự chuẩn hóa | Master 0,5, bộ chặn an toàn ngưỡng −3 dB tỷ số 20, IR chuẩn hóa thủ công |
| Nền giật mình | Đỉnh giọt nước cao hơn nền 36 dB | Cùng lỗi bíp ở trên | Sau khi sửa: đỉnh −27,5 / độ to −42 (chênh khoảng 14 dB) |

**Bài học cho Codex (MUST):** mọi `GainNode` dùng làm đường bao phải đặt `.value = 0` khi tạo. Mọi bus phải có bộ chặn cuối. Kiểm thử âm thanh phải dùng số đo đỉnh, không chỉ nghe.

## 8. Phụ đề và tín hiệu hình (trợ năng)

- Phụ đề có **người nói** và **mũi tên hướng** (◂ hoặc ▸) theo vị trí âm.
- Âm nền có ý nghĩa (tiếng gõ của Thạch Tam, lời thì thầm của Lạc Nhi, đá tách) chỉ hiện phụ đề **hai lần đầu, hoặc khi đang Nghe**, để không ngập chữ.
- Mọi tiếng về của người chơi luôn có phụ đề, cộng vòng nở trên phiến.
- Mọi thông tin của Hợp Hưởng đều có kênh hình tương ứng: mống mắt, vòng nở, sương mở, chập chờn. Toàn bộ lát cắt chơi được khi tắt âm.
- Nguồn: Game Accessibility Guidelines (phụ đề cho âm nền quan trọng; thông tin bằng âm phải lặp bằng chữ hoặc hình; có thể bật phụ đề trước khi phát âm); Xbox Accessibility Guidelines 103 và 104 (truyền thông tin qua ít nhất hai kênh; chỉ báo hướng cho âm ngoài màn hình).

## 9. Phần cần nghệ sĩ hoặc công cụ chuyên dụng, và phần tổng hợp được

| Âm | Tổng hợp bằng mã được không | Đề xuất sản xuất |
| --- | --- | --- |
| Gõ minh thạch, tiếng về, ngân Hợp Hưởng | **Được.** Âm hư cấu nên tổng hợp là hợp lý; mode có thể tinh chỉnh bằng tai. | Giữ tổng hợp. Có thể thêm một lớp ghi âm đá phiến thật (gõ bằng que gỗ) làm phần tiếp xúc. |
| Đục đá, đá tách, mạt rơi | Tạm được | **Ghi âm** đục đá vôi thật (búa tay + đục, 20–30 nhát, nhẹ và nặng) và tiếng đá tách. Đây là âm người chơi nghe nhiều nhất. |
| Giọt nước trong hang | Tạm được | Ghi âm thật hoặc thư viện có giấy phép |
| Gió qua vách, lỗ sáo đất | Tạm được | Ghi âm gió ở vùng karst. Lỗ sáo có thể giữ tổng hợp. |
| Click Hồi Điểu | Được (đúng cấu trúc click kép) | Thư viện ghi âm yến hang có giấy phép (nếu có) |
| Lời khẽ của người chơi | Được (không thành chữ) | Giữ tổng hợp |
| Giọng NPC | Không. Lát cắt không lồng tiếng (quyết định mở từ GR02). | — |
| Nền hang | Được | Giữ tổng hợp |

Mọi bản ghi âm phải ghi nguồn và giấy phép vào `ASSET_LICENSES.md` của game (AGENTS.md).

## 10. Rủi ro

- Tổng hợp mode cho đá có thể nghe "điện tử" trên loa tốt. Chủ dự án cần nghe bằng tai nghe.
- iOS có công tắc im lặng tắt WebAudio. Cần phát hiện và gợi ý người chơi.
- Tremolo 6 Hz của "gần hợp" có thể gây khó chịu nếu kéo dài. Hiện kéo dài khoảng 1,6–2,8 giây. Cần nghe thử.

## Nguồn tham khảo

- Ngưỡng nhận biết thứ tự âm khoảng 20 ms: tóm tắt của Hirsh trên Thieme ([liên kết](https://www.thieme-connect.de/products/ejournals/abstract/10.1055/s-2004-832856?lang=en)). Cửa sổ "cùng lúc" nghe–nhìn 50–60 ms: [bài tổng quan trên PMC, mục giới thiệu dẫn Hirsh và Sherrick 1961](https://pmc.ncbi.nlm.nih.gov/articles/PMC2674495).
- Vang trong hang đá vôi: [Ngilgi Cave](https://researchportal.murdoch.edu.au/esploro/outputs/journalArticle/Towards-the-Acoustic-Characterisation-of-Ngilgi/991005910772807891); [Marsoulas, *Acoustics Today*](https://acousticstoday.org/issues/2022AT/Summer2022/files/basic-html/page57.html); [Cueva del Pájaro Azul, Forum Acusticum 2025](https://dael.euracoustics.org/confs/fa2025/data/articles/000064.pdf).
- Click kép của yến hang: [Suthers và Hector, *J Comp Physiol*](https://link.springer.com/doi/10.1007/BF00619784); [Himalayan swiftlet, *Zoological Research* 2013](https://zoores.ac.cn/article/doi/10.3724/SP.J.1141.2013.01008).
- Trợ năng: [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/provide-captions-or-visuals-for-significant-background-sounds/); [Xbox Accessibility Guideline 103](https://learn.microsoft.com/en-gb/gaming/accessibility/xbox-accessibility-guidelines/103) và [104](https://devdocs.xbox.com/gaming/accessibility/xbox-accessibility-guidelines/104).
