# LT-23 — Chuyển Hóa Thành Thế Giới Thiên Mệnh

> **Trạng thái:** Vòng 3 — Đã hoàn thành nghiên cứu & hiệu đính trực tiếp theo mã nguồn [`ui/world/layout.js`](../../../ui/world/layout.js) sau phản biện chéo 4 góc nhìn (chờ Vương duyệt)
> **Phạm vi kỷ luật:** Đề xuất kiến trúc thế giới, công trình, NPC, phương pháp tu luyện, nghi thức đột phá, kỳ ngộ và truyền thừa tri thức dựa trên hiện trạng mã nguồn (`ui/world/layout.js`, `panels.js`, `routines.js`, `terrain.js`, `water.js`, `game/encounter-data.js`, `tests/world.test.js`), PR #71 (Claude) và PR #75 (Max/Astra). **KHÔNG sửa bất kỳ dòng mã sản phẩm nào.**

---

## 0. Đối Diện Thẳng 3 Giới Hạn Cấu Trúc Trước Khi Thiết Kế (Tiếp thu Phản biện Devil's Advocate Vòng 3)

1. **Thừa nhận thẳng "Bài toán Thẩm định" (*The Oracle Problem*) trên ứng dụng web tĩnh cục bộ:**
   - Theo `PROJECT_STATE.md`, Thiên Mệnh hiện chạy thuần JavaScript cục bộ trên `localStorage`, **không có backend, không có đồng hồ máy chủ, không có hội đồng người thật chấm bài**.
   - Vì vậy, **KHÔNG ĐƯỢC tự lừa mình** rằng 1 ô dán link + 3 câu hỏi tách AI có thể chống một người cố tình mở tab AI khác hoặc chỉnh giờ hệ thống để tự gian lận trong một trò chơi đơn lẻ (*single-player*).
   - **Định vị lại đúng bản chất:** Toàn bộ cửa chứng thực tại ứng dụng cục bộ là **Gương Soi Danh Dự (*Honest Self-Audit Mirror*) + Ma sát Hữu ích** — thiết kế để giúp người *thật sự muốn mạnh lên* tự phát hiện ảo giác năng lực của chính mình, **KHÔNG đóng vai cảnh sát chống tin tặc**. Nếu về sau muốn chứng thực bên thứ ba ở quy mô cao (Luyện Khí Viên mãn → Trúc Cơ), chỉ có 1 con đường thật là **Cấp Chứng thực Đồng đẳng tùy chọn (*Optional Peer Witness* — nằm ngoài phạm vi bản offline hiện tại)**.
2. **Giữ trọn linh hồn Tu tiên & Vòng lặp Gameplay ngắn hạn (`AGENTS.md`):**
   - Tuyệt đối không biến Trưởng làng An, Người giữ đèn hay Tạ Vân thành "cố vấn quản trị doanh nghiệp / chatbot Pomodoro mặc áo dài". Mọi thuật ngữ tâm lý học (*If-Then, Dip, RPL, Fading*) nằm 100% ở **tầng thiết kế ẩn**, còn trước mặt người chơi là ngôn ngữ tu hành trầm tĩnh, giàu hình ảnh như giọng văn sẵn có trong `ui/world/routines.js` và `panels.js`.
   - **Không bắt người chơi chờ 3–6 tháng mới thấy nhân vật mạnh lên:** Tiến bộ Luyện Thể hằng ngày/tuần tiếp tục trực tiếp bồi đắp **Khí huyết, Đèn thôn, công pháp (Thể Đạo · Thiết Cốt Công) và khả năng đi sâu vào Thanh Trúc Lâm / tiến gần Vách Đá Sơn Hà (Thiên Uy)**; còn đột phá Đại cảnh giới (`Luyện Khí`, `Trúc Cơ`) là nghi thức hiếm, trang trọng gắn với thành quả thực tế ngoài đời.
3. **Phá bẫy "9/9 hạng mục tắc ở Tầng 1" bằng Lát Cắt Dọc 2 Bước (*Vertical Slice*):**
   - Thay vì yêu cầu triển khai cùng lúc cả 6 đề xuất (gây cộng dồn thao tác & chết ngạt trong lý thuyết), `LT-23` chốt **Lát cắt ưu tiên số 1** chỉ gồm **2 cơ chế gọn nhất (Đề xuất 1 + Đề xuất 2)** để sớm đưa sang Tầng 2–4 thử trên 5 người thật; các cơ chế phức tạp hơn (như Nhật ký Hiệu chuẩn dự báo) chuyển thành **tùy chọn mở rộng cho bậc Trúc Cơ / sau khi mở khóa Tạ Vân**.

---

## 1. Quy Hoạch Không Gian Làng — Khớp 100% Tọa Độ & Luồng Mã Nguồn `ui/world/layout.js`

### Sửa 5 sai lệch mã nguồn đã bị phản biện Vòng 3 soi ra:
1. **Không gắn mác oan `forge` (Thợ rèn Đào, `17.3, 11.8`) là "shop cày đồ thuần túy":** Trong `ui/world/panels.js:37`, `forge` đang là nơi truyền thụ **Thiết Cốt Công (Thể Đạo)**! Vì vậy **giữ Thợ rèn Đào trong mạch Tu Luyện Thể Đạo**; chỉ tách dần tab mua bán/trang bị thuần chiến đấu sang khu ngoại vi khi dự án có đủ điều kiện vẽ lại bản đồ.
2. **Không tự ý dời `forge`/`market` sang `bridge` hay `gate` khi chưa cập nhật đồng bộ chuỗi phụ thuộc:** Bờ Tây cầu `bridge (2.75, 14.52)` chỉ rộng `~0.85` ô (`x ∈ [1.0, 1.85]`, không đủ đặt `r = 1.05–1.25`); quanh `gate (12, 18.8)` có đường chính `paths[0]` + đèn đá tự sinh (`lamps.js`) + cụm đá/trúc; còn `water.js:108` vẽ bóng phản chiếu cho `market` (`o.x < 8`), `terrain.js:29` vẽ đường đá cứng tới `(17, 11.75)`, `routines.js` & `tests/world.test.js:82-101` kiểm định trực tiếp tọa độ ca trực của Thợ rèn Đào. Mọi đề xuất di dời công trình đều được gắn nhãn **`[Chỉ thực hiện khi vẽ lại bản đồ đồng bộ terrain + lamps + water + routines + tests]`**.
3. **Không gộp địa lý `home (15.2, 7.4)` với `shrine (17.3, 16.0)`** (cách nhau `8.85` ô, chắn bởi đường đá Đông–Tây, `forge`, `spirit-tree`, `garden`) và **không gộp `gate (12, 18.8)` với `waterfall (2.7, 7.92)`** (cách nhau `14.3` ô ở hai góc chéo nhau; `waterfall` hiện chỉ là `prop` trang trí).
4. **Bảo vệ trọn vẹn tuyến kỳ ngộ cứu Tạ Vân (`hermit` ở `13.25, 15.4`):** Tạ Vân là `explorationGuest` chỉ về làng **sau sự kiện bờ suối Thanh Trúc Lâm** (`ui/app.js:362`, `game/encounter-data.js:69-76`). Trước khi cứu được Tạ Vân, phần sổ hành trình cơ bản do **Trưởng làng An & Bia đá dưới Linh Thụ** đảm nhiệm; khi cứu được Tạ Vân về làng mới mở khóa lớp **Tàng Kinh Các · Chẩn đoán Bình cảnh** — vừa không gãy người mới, vừa giữ nguyên hồn cốt truyện!
5. **Tháo khóa hợp lý cho `shrine` (`17.3, 16.0`):** Hiện `shrine` bị khóa sau trận Vụ Hồ (`panels.js:30`). Để Phàm Nhân / Luyện Thể dùng được Tĩnh Thất ngay từ đầu, đề xuất tách **Thắp Đèn Tĩnh Thất cơ bản (mở từ ngày 1)** với **Tế Đàn / Nghi lễ nâng cao (mở sau Vụ Hồ)**.

### Bảng Quy Hoạch 4 Trục Thực Tế Khớp Tọa Độ Hiện Hành (`22 × 22`)

| Trục không gian thực tế (`layout.js`) | Công trình & Tọa độ hiện hành | NPC phụ trách | Vai trò Tu luyện Con người (Gộp gọn, giữ nguyên hồn tu tiên) |
|---|---|---|---|
| **Trục Bắc — Lập Chí & Khế Ước** | **`hall` (`10.7, 6.6`) + `board` (`9.4, 9.7`)** | **Trưởng làng An** (`11.5, 8.7`) | Khế Ước Tuần tự nguyện, Khoảng Lắng `6h/qua đêm`, Ấn Dưỡng Thương (khi biến cố), và Vấn Đạo Nhập Môn (Định vị nhanh). |
| **Trục Đông — Thể Đạo & Tĩnh Thất** | **`home` (`15.2, 7.4`) · `forge` (`17.3, 11.8` — giữ phần Thể Đạo) · `shrine` (`17.3, 16.0`)** *(3 điểm độc lập dọc rìa Đông, không gộp ép tọa độ)* | **Thợ rèn Đào** (Thể Đạo · Thiết Cốt Công) & **Người giữ đèn** (`16.1, 16.2`) | `home`: Gương Quay Lại `Q5` & nghỉ ngơi; `forge`: Rèn Thể Đạo (tách dần phần rèn trang bị thuần chiến đấu sang nhánh phụ/ngoại vi về sau); `shrine`: Đèn Tĩnh Thất (nhịp sinh học/ca kíp, phiên sâu không nhập liệu). |
| **Trục Đông Nam — Chứng Thực & Truyền Thừa** | **`spirit-tree` (`14.6, 13.8`) + `hermit` (`13.25, 15.4` — mở sau kỳ ngộ Thanh Trúc Lâm)** | **Linh Thụ Bạch Hoa** (luôn có) & **Tạ Vân** *(sau khi được cứu về làng)* | **Giáp Cốt Lục** 2 lớp, Đàn Đột Phá (Gương Soi Danh Dự 4 Cổng), Bài Khơi Mạch; sau khi Tạ Vân về làng mở thêm **Thẻ Cốt Kinh `< 90 từ`** & **Chẩn đoán Bình cảnh** (và tùy chọn **Cốt Đài Dự Báo** ở Trúc Cơ). |
| **Trục Nam — Xuất Hành & Thiên Uy** | **`gate` (`12, 18.8`) → Lối ra Thanh Trúc Lâm & Tây Lĩnh / Sơn Hà Hạo Kiếp (PR #75)** | *Dấu vết Kiếp Thú & Bia Thử Thách ngoài Cổng* | Gắn kết trực tiếp vòng lặp chiến đấu/thăm dò & **Thử Thách Nghịch Thiên** với tầm đứng chân trước uy áp Kiếp Thú (PR #75). |
| **Vùng Ngoại Vi Tương Lai — Thương Mại / Hậu Cần** | **`market` (`7.3, 14.5` — Thương nhân Lâm)** *(và tab mua bán trang bị)* | **Thương nhân Lâm** | Giữ nguyên tọa độ trong ngắn hạn để không phá bóng suối `water.js:108`; khi mở rộng bản đồ làng về sau, bố trí cụm mua bán/trang bị thuần chiến đấu ở vành ngoài phía Nam/Tây gần lối thương nhân, nhường tâm điểm làng cho 3 trục tu luyện. |

---

## 2. Lộ Trình 2 Lát Cắt & Đặc Tả Đủ 7 Câu Hỏi Bắt Buộc Cho 6 Đề Xuất

> **Quy tắc chống cộng dồn biểu mẫu ("chết vì nghìn thao tác 30 giây"):** Một người chơi bình thường ở Phàm Nhân → Luyện Thể chỉ tương tác **TỐI ĐA với Đề xuất 1 + Đề xuất 2** (~45 giây/ngày, 1 lần 2 phút đầu tuần). Các Đề xuất 3, 4, 5, 6 chỉ mở dần theo đúng giai đoạn hoặc hoàn toàn tự nguyện — **không bao giờ bật tất cả cùng lúc!**

---

### [LÁT CẮT 1 — ƯU TIÊN THỬ TẦNG 4 TRƯỚC] Đề xuất 1 — Đình Lập Đạo · Khế Ước Tuần, Khoảng Lắng `6h/Qua Đêm` & Ấn Dưỡng Thương

1. **Giúp người chơi phát triển năng lực nào?**
   Ý chí & Kỷ luật bền vững (M3), Năng lực thực thi (M4), Phục hồi sau biến cố không bỏ cuộc (M5), Tự chủ dài hạn (M16).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Kế hoạch *Nếu–Thì* có bằng chứng thực địa vững ($g=0.336$, Wang et al. 2021; $d=0.65$, Gollwitzer & Sheeran 2006); cam kết tự nguyện giữ quyền tự chủ tránh phản kháng (Deci & Ryan 2000); tách biến cố thật khỏi trì hoãn chặn hiệu ứng *what-the-hell* (Tangney et al. 2007).
3. **Người chơi thực sự làm gì?**
   - Đầu tuần (< 2 phút): khắc **1–2 Khế Ước Lõi** lên Bảng Lập Đạo (kèm 1 câu *"Nếu gặp cản trở X, ta sẽ làm bước nhỏ Y"*).
   - Khi muốn xóa/hạ khế ước giữa chừng: chọn (a) **Ấn Dưỡng Thương** (khi ốm đau, chấn thương, chăm sóc người thân, biến cố thật — kích hoạt ngay không hỏi vặn, bảo vệ khỏi xấu hổ; nếu kéo dài > `60–90 ngày` `[Tham số tạm]` khi quay lại đi qua *Cầu nối Hồi phục* theo `LT-21` §6); hoặc (b) **Đổi ý khi mệt/mất hứng** → kích hoạt **Khoảng Lắng `6h / qua đêm` `[Tham số tạm]`** *(thống nhất với Vòng 2 & `LT-20` M3!)* trước khi lệnh hủy có hiệu lực.
4. **Thế giới và NPC đóng vai trò gì?**
   **Trưởng làng An** tại `hall` + `board` giữ giọng văn tu tiên ấm áp mà nghiêm minh (giấu sạch thuật ngữ quản trị): *"Lời thề này ngươi khắc lúc tâm sáng. Nếu thân gặp nạn hay gia biến, ta lập tức đóng Ấn Dưỡng Thương để ngươi yên lòng dưỡng sức. Còn nếu chỉ vì gió nổi nhất thời trong lòng, cứ ngủ một giấc qua đêm — sáng mai lòng vẫn muốn xóa, ta sẽ gỡ xuống."* Hoàn thành khế ước tuần nuôi trực tiếp **Đèn thôn & Khí huyết nhân vật**.
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Đối chiếu kết quả đầu ra của Khế Ước tuần (không chỉ bấm tick) + tỷ lệ giữ cam kết sau Khoảng Lắng `6h/qua đêm` + theo dõi khả năng giữ nhịp qua Kỳ Tĩnh Mạch.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   Giới hạn cứng **1–2 khế ước lõi/tuần**; 1 cú chạm đánh dấu mỗi buổi; không bắt viết nhật ký dài.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm A tại [`HO-SO-TIEU-CHUAN-NGHIEM-THU.md`](../HO-SO-TIEU-CHUAN-NGHIEM-THU.md): thiết lập < 2 phút; không dùng lời lẽ hạ nhục; kiểm định thực địa Tầng 5 cho thấy tăng hoàn thành đầu ra thật so với đường nền và không làm tăng bỏ cuộc vì phản kháng.

---

### [LÁT CẮT 1 — ƯU TIÊN THỬ TẦNG 4 TRƯỚC] Đề xuất 2 — Đèn Tĩnh Thất · Nhịp Sống Đa Hoàn Cảnh & Phiên Sâu Không Nhập Liệu

1. **Giúp người chơi phát triển năng lực nào?**
   Thể chất & Sức bền nền (M1), Chú ý sâu (M2), Điều tiết cảm xúc dưới áp lực (M8), Công bằng cho lao động ca kíp / làm 2 việc / chăm con nhỏ (`LT-20` Phần 3).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Thiếu ngủ đánh sập chú ý ($g = -0.776$, Lim & Dinges 2010); giảm ngắt quãng hạ mạnh căng thẳng nhận thức (Mark et al. 2008); thích nghi chế độ **Khối sâu / Ca trực / Khối vi mô `15–20p`** ngăn việc loại oan người làm ca 12h, người làm 2 việc và người chăm sóc gia đình.
3. **Người chơi thực sự làm gì?**
   - Chọn 1 lần **Nhịp Tu Luyện** (*Lịch đều · Ca kíp xoay vòng · Khối vi mô bận rộn*).
   - Trước khi bước vào việc lõi ngoài đời: chạm 1 lần **Thắp Đèn Tĩnh Thất** (rời màn hình, úp máy làm việc thật). Khi xong chỉ ghi tối đa 1 cụm ngắn về phần việc vừa hoàn thành.
   - Nếu người chơi tự chọn chế độ bảo vệ giấc ngủ mà cố mở phiên cày xuyên đêm trái khung ngủ tự đặt (không phải ca trực đêm): đèn nhẹ nhàng khép lại (vẫn cho mở sổ xem dữ liệu, chỉ không cộng điểm tu luyện cho việc tự hủy giấc ngủ). *Với người làm 2 việc sinh tồn (>55h/tuần): chỉ nhắc mềm bảo vệ sức khỏe, không khóa cửa tiến độ!*
4. **Thế giới và NPC đóng vai trò gì?**
   **Người giữ đèn** tại `shrine` (mở chế độ Tĩnh Thất cơ bản ngay từ ngày 1, trước cả trận Vụ Hồ) nói giọng trầm tĩnh hợp `routines.js`: *"Đèn chỉ soi cho người còn tỉnh táo. Khí huyết cạn mà cưỡng tụ sẽ hại căn cơ — về nghỉ cho trọn giấc, mai lại thắp."*
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Xu hướng ổn định khung ngủ/nghỉ, tần suất hoàn thành phiên sâu gắn đầu ra thật, và cảm nhận sức bền qua 4–8 tuần.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   1 chạm mở đèn, 1 dòng/chạm đóng phiên (< 30 giây/ngày); không bắt nhập calo, số bước hay bảng biểu sức khỏe chi tiết.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm B trong `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`: đạt 100% kiểm thử trên cả 3 chế độ nhịp sống (kể cả ca đêm 12h và khối vi mô); ghi nhận ngày < 30 giây; Tầng 5 chứng minh cải thiện đo được trên ít nhất 1 chỉ báo cốt lõi đã đăng ký trước mà không làm giảm giấc ngủ.

---

### [LÁT CẮT 2 — MỞ SAU KHI ĐẠT LUYỆN THỂ / CỨU TẠ VÂN] Đề xuất 3 — Tàng Kinh Các · Thẻ Cốt Kinh Đúng Lúc & Chẩn Đoán Bình Cảnh

1. **Giúp người chơi phát triển năng lực nào?**
   Trí tuệ phản biện (M6), Ngộ tính & Truy hồi (M7), Vượt bình cảnh không nhảy phương pháp bừa (LT-18, LT-21); và **tùy chọn riêng cho Trúc Cơ/nhánh Trí tuệ:** Nhật ký Hiệu chuẩn dự báo (*Thế & Cơ*, M14).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Truy hồi chủ động vượt đọc lại & sơ đồ tư duy (Karpicke & Blunt 2011); rèn tư duy phản biện gắn bài toán thật đạt $g \approx 0.30$ (Abrami 2015); truyền đạt đúng lúc người chơi chạm đúng lỗi (*Just-in-Time*) chống quá tải đọc.
3. **Người chơi thực sự làm gì?**
   - **Không có thư viện bắt đọc.** Khi người chơi gặp lặp 1 trở ngại (VD: bỏ dở tuần 3, hoặc hiệu suất đi ngang 6 tuần dù tập đều), Tạ Vân trao **1 Thẻ Cốt Kinh `< 90 từ`** (1 nguyên lý + 1 câu tự truy hồi + 1 việc thử trong 48h).
   - Khi người chơi chủ động đổi phương pháp để phá bình cảnh, có thể đánh dấu **"Kỳ Đổi Cốt"** kèm ngày dừng lỗ cứng (`6–8 tuần` `[Tham số tạm]`) để không hoảng loạn bỏ sớm nếu gặp pha tụt tạm thời mà cũng không cố chấp phương pháp sai.
   - *(Loại bỏ Brier score 20 quyết định khỏi vòng lặp tuần phổ thông! Chỉ mở dưới dạng **Cốt Đài Dự Báo tự chọn** cho người chơi nhánh Trí tuệ/Kinh doanh hoặc từ bậc Trúc Cơ).*
4. **Thế giới và NPC đóng vai trò gì?**
   **Tạ Vân** tại `hermit (13.25, 15.4)` — **chỉ xuất hiện sau khi người chơi hoàn thành kỳ ngộ cứu ông tại Thanh Trúc Lâm** (bảo toàn 100% cốt truyện hiện có). Tạ Vân không giảng thuật ngữ học thuật mà trao lời ngắn sắc như sư huynh từng qua kiếp nạn.
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Tỷ lệ chuyển hóa từ đọc Cốt Kinh sang hành động thật trong 72h, tỷ lệ thoát bình cảnh có đầu ra mới, và (ở nhánh tự chọn Trúc Cơ) sự cải thiện độ hiệu chuẩn quyết định qua dữ liệu đối chiếu thực tế.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   Tối đa **1 Thẻ Cốt Kinh/tuần** đúng điểm nghẽn (< 90 từ, đọc dưới 1 phút); không bắt viết bài luận; Cốt Đài Dự Báo hoàn toàn không bắt buộc.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm C trong `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`: đọc hiểu & chọn hành động < 90 giây; Tầng 5 chứng minh tăng tỷ lệ hành động & tự áp dụng nguyên lý sau 14–30 ngày không xem lại.

---

### [LÁT CẮT 2 — CỬA ĐỘT PHÁ] Đề xuất 4 — Linh Thụ Bạch Hoa · Đàn Đột Phá (Gương Soi Danh Dự 4 Cổng) & Bài Khơi Mạch

1. **Giúp người chơi phát triển năng lực nào?**
   Năng lực chuyên môn thực chất (M11), Thích nghi chuyển giao cùng miền (M13), Dùng AI không lệ thuộc (M15), Tự chủ ngoài gamification (M16), Tạo giá trị thực tế (M17), Duy trì thực năng dài hạn (`LT-21` §6).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Thay thế cày EXP tuyến tính bằng học theo chuẩn năng lực (*Mastery Learning*, Kulik 1990 — khắc phục lỗ hổng Slavin bằng nhân chứng ngoại sinh) + rút giàn giáo (*Fading*, van de Pol 2010) + chống tự mãn tự động hóa (*Automation Complacency*, Parasuraman & Manzey 2010) + kiến trúc 2 lớp tôn trọng quy luật suy giảm kỹ năng (Tatel & Ackerman 2025).
3. **Người chơi thực sự làm gì?**
   - **Tại mốc chuyển Đại cảnh giới (`Luyện Thể Pha 3 → Luyện Khí Sơ kỳ`, `Luyện Khí Viên mãn → Trúc Cơ Sơ kỳ`):** Mở **Gương Soi Danh Dự 4 Cổng** dưới Linh Thụ: (1) Đặt cặp tạo tác `T0` (đã khóa bất biến từ trước) cạnh con trỏ nhân chứng ngoại sinh `T1` có sẵn ngoài đời; (2) Xác nhận kết quả ca Chuyển giao cùng miền đã khóa trước tiêu chí nhị phân; (3) Vượt **Kỳ Tĩnh Mạch `14 ngày` `[Tham số tạm]`** (tắt 100% gamification app, giữ giàn giáo điều hành ngoài đời với người ADHD) + viết **Bản Tự Bảo Vệ `3 phút` không AI** (tắt dán, lưu bất biến vào *Giáp Cốt Lục* nếu `T1` dùng AI); (4) Xác nhận ngưỡng sàn sức khỏe thích nghi hoàn cảnh.
   - **Khi Lớp 2 chuyển sang `Mạch lắng` hoặc `Mạch đứt` (`LT-21` §6):** Thực hiện **Bài Khơi Mạch tương xứng** (`7–14 ngày` cho Luyện Khí; `30–60 ngày` vận hành hệ thống cho Trúc Cơ; không cho dùng sprint ngắn để rửa chuỗi né tránh).
4. **Thế giới và NPC đóng vai trò gì?**
   **Linh Thụ Bạch Hoa (`14.6, 13.8`)** nở thêm nhánh hoa/khắc vân vào **Giáp Cốt Lục** hai lớp (luôn hiển thị rõ trạng thái Lớp 2 hiện hành cạnh mốc lịch sử Lớp 1). Trưởng làng An (và Tạ Vân nếu đã về làng) đứng lễ trang trọng, không rườm rà.
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Dựa trên **Hợp đồng 3 Lớp cục bộ** (khóa bất biến `T0` & tiêu chí trước khi thi + nhân chứng ngoại sinh có sẵn ngoài đời + Bản Tự Bảo Vệ lưu nguyên văn). **Ghi rõ giới hạn:** chứng thực cộng đồng chống gian lận chủ đích (*Peer Witness*) là tùy chọn mở rộng ở giai đoạn sau, không hứa làm được bằng thuần `localStorage`.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   Chỉ thực hiện tại các mốc chuyển bậc (vài tuần–vài tháng một lần, tổng thao tác < 10 phút), gắn liên kết/tóm tắt 3 dòng về thành quả đã tồn tại ngoài đời.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm D trong `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`: thao tác < 10 phút; thẩm định thực địa Tầng 5 cho thấy 100% Luyện Khí Sơ kỳ có con trỏ nhân chứng ngoại sinh và ≥ 80% trong kiểm định mù độc lập giữ được năng lực vượt `T0` sau 30–60 ngày rời app.

---

### [LÁT CẮT 2 — PHỐI HỢP THIÊN UY] Đề xuất 5 — Cổng Làng (`gate`) → Tây Lĩnh / Sơn Hà Hạo Kiếp · Thử Thách Nghịch Thiên & Kỳ Ngộ

1. **Giúp người chơi phát triển năng lực nào?**
   Lòng can đảm bước qua việc né (M9), Bản lĩnh chịu áp lực lớn (M8, M10), Vượt giới hạn tự nhận thức (`LT-04`, `LT-14`), và chuyển hóa kính sợ trước tồn tại vượt trội thành khát vọng hành động (`LT-11`).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Học tập ức chế qua vi phạm kỳ vọng thảm họa (*Expectancy Violation*, Craske et al. 2014); nghịch cảnh mức vừa có nguồn lực tạo sức bền (Seery 2010; JD-R Bakker & Demerouti 2017); so sánh hướng lên có con đường cụ thể khơi dậy khát vọng thay vì bất lực (`LT-11`).
3. **Người chơi thực sự làm gì?**
   - Tự nguyện nhận tối đa **1 Thử Thách Nghịch Thiên/quý `[Tham số tạm]`** từ Luyện Thể Pha 3 trở lên (chia mốc trung gian, cho phép đổi chiến lược nếu phát hiện sai cấu trúc).
   - **Kỳ Ngộ Đời Thực (tùy chọn hậu kiểm, KHÔNG bắt mở app giữa lúc đang căng thẳng!):** Khi gặp biến cố/cơ hội lớn ngoài đời, người chơi tự xử lý ngoài đời trước, tối về mới tùy chọn ghi 1–2 dòng khắc dấu vào *Giáp Cốt Lục*.
4. **Thế giới và NPC đóng vai trò gì?**
   Từ **Cổng Làng (`gate` `12, 18.8`)** bước sang vùng cảnh **Tây Lĩnh / Sơn Hà Hạo Kiếp (PR #75 của Max/Astra)**:
   - **Giữ nguyên 100% luật Thiên Uy:** Kiếp Thú sinh trưởng hoàn toàn độc lập, không bao giờ tự hạ sức mạnh theo người chơi.
   - Tiến bộ thực tế của người chơi (từ Luyện Thể → Luyện Khí → Trúc Cơ) mở rộng **tầm đứng chân & vùng quan sát thực** trước khí thế Kiếp Thú (khớp trực tiếp cơ chế *sơ cảnh bị ghìm dưới crest / cao cảnh tiến tới bờ Tây* của PR #75!).
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Thử Thách Nghịch Thiên chỉ khép khi hành động vượt né cốt lõi thực sự được thực hiện ngoài đời (dù thắng hay rút bài học chiến lược từ thất bại) và nối bằng chu kỳ cố định thói quen.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   Tối đa 1 Thử Thách Nghịch Thiên/quý; Kỳ Ngộ không bắt điền biểu mẫu trước trận hay ép ghi dài.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm E trong `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`: phối hợp đo phản ứng cảm xúc cùng Max/Astra — tạo kính sợ có hy vọng hành động, không tăng tỷ lệ bất lực học được hay hành vi liều lĩnh tổn hại sức khỏe/tài chính.

---

### [LÁT CẮT 2 — TÙY CHỌN NHẬP MÔN] Đề xuất 6 — Vấn Đạo Nhập Môn (Định Vị Nhanh RPL `3–7 Ngày`)

1. **Giúp người chơi phát triển năng lực nào?**
   Tự đánh giá trung thực (*Calibration*), không bắt người đã có nền vững lãng phí thời gian ở bài sơ cấp, đồng thời chỉ ra lỗ hổng nền còn thiếu (VD: chuyên môn mạnh nhưng giấc ngủ vỡ).
2. **Vì sao phương pháp này có khả năng hiệu quả?**
   Phát triển người lớn luôn lệch pha theo từng trục (Fischer 1980); rút ngắn rào cản hành chính khi nhập môn tránh đuổi mất người giỏi (khắc phục lỗi "khảo thí 14 ngày" bị phản biện Vòng 3 chỉ ra).
3. **Người chơi thực sự làm gì?**
   Khi vào làng lần đầu (hoàn toàn tùy chọn): chọn 1 trong 3 vị thế tự định vị (*Tân thủ · Đã có nhịp sống vững · Đang rèn mũi nhọn*). Nếu chọn đã có nền sẵn, chỉ cần vượt **Kiểm nền nhẹ `7 ngày` `[Tham số tạm]`** *(thống nhất với Vòng 2 & `DAI-BANG-CANH-GIOI.md`!)* — thực hành đúng nhịp thật trong 7 ngày thay vì làm bài thi nhập học rườm rà — để mở thẳng nhánh Luyện Thể Pha 3 / rèn `T1`.
4. **Thế giới và NPC đóng vai trò gì?**
   **Trưởng làng An** hỏi 1 câu nhập môn gọn tại Đình Lập Đạo, công nhận phần người chơi đã đi trước nhưng thẳng thắn nhắc giữ vững nền khí huyết.
5. **Làm thế nào xác minh sự tiến bộ ngoài đời?**
   Định vị nhanh chỉ **bỏ qua phần làm quen sơ cấp**, **KHÔNG hạ bất kỳ cổng nào của Bộ 4 Cổng Luyện Khí**.
6. **Làm thế nào tránh biến tu luyện thành thủ tục nhập liệu?**
   1 câu chọn lúc mở đầu (< 60 giây) + giữ nhịp thực trong `7 ngày` bình thường, không khai lý lịch dài dòng.
7. **Tiêu chuẩn nghiệm thu tính năng là gì?**
   Nhóm D trong `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`: tỷ lệ người có nền sẵn hoàn thành tuần đầu cao hơn rõ rệt so với ép đi từ Phàm Nhân 0B; người tự định vị quá cao tự thấy lỗ hổng trong 7 ngày mà không bị phạt nhục mạ.

---

## 3. Ranh Giới Bàn Giao Cho Các Đội (Không Chồng Lấn)

| Đội | Phần nhận từ `LT-23` | Điều kiện tiên quyết trước khi làm |
|---|---|---|
| **Claude (Sản phẩm / Mã nguồn)** | **Lát cắt 1 (ưu tiên triển khai trước):** Đề xuất 1 (Khế Ước Tuần + Khoảng Lắng `6h/qua đêm` + Ấn Dưỡng Thương tại `hall`/`board`) & Đề xuất 2 (Đèn Tĩnh Thất 3 chế độ nhịp sống tại `shrine` mở từ ngày 1). Giữ nguyên `forge` (Thể Đạo), giữ nguyên kỳ ngộ cứu Tạ Vân, chưa dời `market` khi chưa vẽ lại `terrain`/`water`/`lamps`/`tests`. | **Chờ Vương duyệt phạm vi Lát cắt 1**; giữ giọng văn tu tiên, giấu thuật ngữ tâm lý học. |
| **Max & Astra (Thiên Uy)** | Kết nối **Cổng Làng (`gate`) → Tây Lĩnh / Sơn Hà Hạo Kiếp (PR #75)** với Đề xuất 5: tiến bộ đời thật mở tầm đứng chân trước uy áp Kiếp Thú trong khi giữ 100% tính độc lập của Kiếp Thú. | Đối chiếu `LT-11` + Đề xuất 5; đo phản ứng cảm xúc thật trên người chơi. |
| **Codex (Kiểm định)** | Kiểm thử Lát cắt 1 trên 3 chế độ nhịp sống (Hành chính / Ca đêm 12h / Khối vi mô), bảo toàn lịch sử Lớp 1–2 khi chuyển đổi bản lưu cũ, và áp đúng giới hạn kiểm thử client-side trung thực tại `HO-SO-TIEU-CHUAN-NGHIEM-THU.md`. | Đối chiếu trực tiếp [`HO-SO-TIEU-CHUAN-NGHIEM-THU.md`](../HO-SO-TIEU-CHUAN-NGHIEM-THU.md). |
