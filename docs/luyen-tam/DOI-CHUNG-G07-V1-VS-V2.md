# ĐỐI CHỨNG TOÀN DIỆN: LUYỆN KHÍ G-07 (v1) vs LT-05 (v2 · Vòng 1) & KIỂM ĐỊNH THIÊN LỆCH MÔ PHỎNG

**Mục đích:** Tái kiểm định khách quan hai phiên bản tiêu chuẩn Luyện Khí theo **Nguyên tắc Tối cao Vòng 2** (không cảm tính, không đánh đồng thuận tiện sử dụng với tiêu chuẩn tu luyện, không dùng mô phỏng làm bằng chứng trên người thật).
**Nguồn gốc đối chứng nguyên văn:**
- **v1 (G-07):** `gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md` (PR #70 — bảo lưu nguyên vẹn).
- **v2 (Vòng 1):** `research/luyen-tam-02:docs/luyen-tam/LT-05/tieu-chuan-luyen-khi-v2.md` (PR #73 — bảo lưu nguyên vẹn).

> **KẾT LUẬN TÓM TẮT TRƯỚC KHI ĐỌC BẢNG:**
> **Chưa có cơ sở khoa học để dùng v2 thay thế v1.** Khi đọc lại nguyên văn G-07 v1 và kiểm tra lại mã mô phỏng Vòng 1, chúng tôi phát hiện **hai sai sót nghiêm trọng ở Vòng 1**:
> 1. Mô phỏng `sim-lt05-luyen-khi.mjs` đã **đánh giá không công bằng đối với G-07 v1**: bỏ qua 4 cửa kiểm chứng thật của v1 (`T0`, xác nhận ngoại biên, chuyển giao 2 trục, Kỳ Tĩnh Mạch) và gán thêm tải báo cáo giả định `22 phút/tuần` (dù v1 thực sự có nhược điểm *ngừng mở app 14 ngày* và lỗi logic *"rubric chấm mù tự nộp"*).
> 2. Trong nỗ lực giảm ma sát UX (`<= 4 phút/tuần`), bản v2 sau phản biện UX đã **vô tình HẠ THẤP 4 cửa kiểm chứng rất giá trị của G-07 v1** (mốc nền `T0` khóa trước, tách pha Học → Làm, bài Chuyển giao 2 trục `>= 85%`, và định lượng suy giảm `<= 15%` trong Kỳ Tĩnh Mạch).
> Ngược lại, v2 cũng bổ sung **4 điểm nâng cấp thực chất mà v1 còn thiếu** (rào chắn chống chuyên gia lệch trục, chống phụ thuộc AI, công bằng biến cố hoàn cảnh thật, và cửa sổ Trường Mạch cho lĩnh vực chín chậm). **Hướng đúng không phải "v2 thay v1", mà là hợp nhất tinh hoa hai bản trên nền tảng khoa học gốc tại `LT-16` và `BANG-TIEU-CHUAN-THONG-NHAT.md`.**

---

## 1. Bảng Đối Chứng Chi Tiết G-07 (v1) vs LT-05 (v2 · Vòng 1)

| Hạng mục / Tiêu chuẩn | G-07 (v1 — PR #70) | LT-05 (v2 — PR #73 bản sau phản biện) | Phân loại thay đổi | Nguồn gốc thay đổi (Khoa học vs Giả định/Mô phỏng) | Nguy cơ làm suy giảm giá trị cảnh giới? |
|---|---|---|---|---|---|
| **1. Khóa Mốc Nền `T0` (Tuần 0)** | **Bắt buộc:** Tự làm 1 tạo tác gốc `T0` không trợ giúp đặc biệt + 3 chỉ số đo thật trước khi rèn. | **Gộp thành Thẻ Đối Chiếu Trước → Nay** viết ở cuối chặng (3 dòng vào *Giáp Cốt Lục*). | **HẠ THẤP** | **Giả định thiết kế UX** (từ phản biện Anti-Burden UX để giảm ma sát khởi đầu). | **CAO.** Viết hồi cố ở ngày 90 vi phạm chính phát hiện méo ký ức tiến bộ của Wilson & Ross (2001) & Frazier et al. (2009): người chơi dễ phóng đại độ tiến bộ của mình khi không có tạo tác `T0` khóa sẵn! |
| **2. Lộ trình Học → Làm (2 pha)** | **Bắt buộc ở Cửa 2:** Tách *Pha Học (Learning Goals)* trước rồi mới sang *Pha Thực chiến (Performance Goals)*. | **Không còn nêu thành điều kiện cấu trúc.** | **LOẠI BỎ** | **Giả định rút gọn** trong lúc tinh giản khung Tam Trụ. | **TRUNG BÌNH–CAO.** Mất rào chắn khoa học của Seijts & Latham (2005) & Sitkin et al. (2011): trên năng lực mới phức tạp, nhảy thẳng vào mục tiêu thành tích làm giảm hiệu quả học và tăng gian lận/làm ẩu. |
| **3. Thành quả thật ngoài đời & Kiểm chứng ngoại biên** | **1 công trình đột phá `T1`** vượt chuẩn `T0` + bắt buộc có **xác nhận ngoại biên** (khách hàng, giám khảo, kỳ thi, thị trường, rubric mù). | **2 thành quả thật** (90n) hoặc **1 lớn + 1 giữa kỳ** (180n) chịu phản hồi hiện thực; bỏ yêu cầu *"đánh giá mù từ người quen"* để tránh áp lực sĩ diện. | **Vừa NÂNG (số lượng 1→2), vừa ĐỔI CÁCH ĐO (mềm hóa xác nhận ngoại biên)** | **Kết hợp:** Yêu cầu 2 mốc để chống ăn may (`Giả định thiết kế`); bỏ chấm xã giao vì sợ *sĩ diện* (`Giả định văn hóa Việt`). | **TRUNG BÌNH.** Nếu bỏ hoàn toàn xác nhận từ thực tế khách quan ngoài bản thân, 2 thành quả dễ rơi về "tự hài lòng trong phòng kín". Cần giữ **phản hồi từ thực tại khách quan** (khách hàng/thi/người dùng/đo lường thật), chỉ loại bỏ *chấm điểm sĩ diện từ bạn bè*. |
| **4. Chuyển giao hoàn cảnh mới (Transfer Test)** | **Cửa 3 bắt buộc độc lập:** Sau `T1` >= 14 ngày, làm 1 bài toán mới **đổi >= 2 trục bối cảnh** (Barnett & Ceci, 2002), giữ **`>= 85%` chất lượng `T1`**. | Gộp tùy chọn vào thành quả Chế độ Lặng 14 ngày (không còn yêu cầu độc lập đổi >= 2 trục và giữ `>= 85%`). | **HẠ THẤP** | **Giả định UX** (lo người chơi thấy ô bài thử 5 phút bị *hình thức* khi không có người chấm). | **CAO.** Chuyển giao sang bối cảnh mới là ranh giới cốt lõi phân biệt "học thuộc kịch bản quen" với "năng lực thật" (Barnett & Ceci, 2002; Perkins & Salomon, 1992). Bỏ ngưỡng này làm suy yếu trực tiếp chất lượng Luyện Khí! |
| **5. Rút giàn giáo (Kỳ Tĩnh Mạch / Chế độ Lặng 14 ngày)** | **Cửa 4:** 14 ngày tắt toàn bộ giàn giáo, chỉ mở ngày 14 nộp bằng chứng; **nhịp và chất lượng không sụt quá 15% (`>= 85%`)**. | Chế độ Lặng 14 ngày (app vẫn mở thụ động, 0 log hằng ngày), **xác nhận nhị phân 1 thành quả định sẵn vào Ngày 15**. | **HẠ THẤP ngưỡng định lượng + ĐỔI CÁCH ĐO** | **Phản biện UX** (chỉ ra nghịch lý "im lặng nhưng đòi log hằng ngày") + **Khoa học hỗ trợ** (van de Pol et al., 2010 về *fading*). | **TRUNG BÌNH.** Đổi sang giao nộp 1 thành quả Ngày 15 là **cải tiến đo lường rất tốt** (gỡ nghịch lý log), nhưng bỏ so sánh chất lượng với mốc `T1` (để chỉ còn Đạt/Không nhị phân) có thể cho phép nộp 1 thành quả dễ hơn nhiều để qua cửa. |
| **6. Năng lực sử dụng công cụ / AI vs Phụ thuộc AI** | Chỉ nêu *"không dùng trợ giúp đặc biệt"* ở `T0`; chưa có kiểm tra riêng tách đòn bẩy AI khỏi phụ thuộc AI ở `T1`. | **Bổ sung tường minh:** Tự làm chủ/giải thích quyết định phần lõi không lệ thuộc AI (dựa trên *jagged frontier*). | **NÂNG CAO** | **Có bằng chứng khoa học vững:** Dell'Acqua et al. (2023/2025: -19pp ngoài biên AI), Parasuraman & Manzey (2010), Risko & Gilbert (2016). | **KHÔNG — làm tăng giá trị thực chất.** Tuy nhiên cần kiểm chứng qua tạo tác/tái lập thực, tránh biến thành 1 dòng tự ghi hình thức. |
| **7. Rào chắn Toàn diện (Chống Chuyên gia Lệch trục & Kiệt sức)** | Chỉ tập trung kiểm định **1 năng lực lõi đơn lẻ** (Luyện Thể có ngủ/thể lực, nhưng Luyện Khí không kiểm lại nền sức khỏe/đời sống). | **Bổ sung Rào chắn Chống Lệch Trục & Kiệt Sức** (cảnh báo cày >50h/tuần mãn tính, kiểm nền sức khỏe & cam kết đời sống cơ bản trước đột phá). | **NÂNG CAO** | **Có bằng chứng khoa học vững:** Pencavel (2015), Lim & Dinges (2010), Curran et al. (2015 Đam mê Ám ảnh). | **KHÔNG — bảo vệ chất lượng trưởng thành toàn diện.** Lưu ý: giữ dạng tự rà soát trung thực, nhưng cảnh báo nguy cơ vẫn lọt ~7–9% nếu hoàn toàn tự khai. |
| **8. Công bằng hoàn cảnh sống (Biến cố / Làm ca / Chăm gia đình)** | Yêu cầu nhịp đều; chưa tách rõ biến cố lớn dài ngày (nhập viện, đổi ca) khỏi đứt nhịp do lười. | **Bổ sung Kiên định Thích ứng:** Tách cửa sổ biến cố thật (không đặt hạn ngạch phạt), thay chuỗi hoàn hảo bằng **tốc độ quay lại `Q5 <= 5 ngày`**. | **NÂNG CAO về độ công bằng & tính thực tế** | **Có bằng chứng hỗ trợ:** Silverman & Barasch (2023), Bénabou & Tirole (2004), kế thừa `nc2-thien-co` Q5. | **THẤP** nếu vẫn giữ đủ độ chặt ở Trụ Thành quả & Chuyển giao (không vì có biến cố mà giảm chuẩn năng lực đầu ra — chỉ linh hoạt *thời gian*, không hạ *chuẩn năng lực*!). |
| **9. Khung thời gian cho lĩnh vực chín chậm** | Đề xuất 8–16 tuần (tương đối linh hoạt nhưng chưa nêu rõ bài toán nghiên cứu/ôn thi 6 tháng). | **Bổ sung Trường Mạch 180 ngày** (1 mốc giữa kỳ + 1 công trình lớn). | **ĐỔI CÁCH ĐO / MỞ RỘNG PHẠM VI** | **Giả định thiết kế + bằng chứng tốc độ đáp ứng cá thể** (Bouchard et al., 1999; Singh et al., 2024: thói quen 2–5 tháng). | **KHÔNG** — thực tế còn **ngăn** việc ép người học sâu phải cắt nhỏ công trình lớn thành sản phẩm nông cho kịp 90 ngày. |
| **10. Chuẩn định lượng tốc độ / hệ số (`×2`, `1.5×/giờ`, `>= 85%`)** | Dùng `>= 85%` chất lượng chuyển giao, `<= 15%` sụt Kỳ Tĩnh Mạch, và đề xuất 4 trục nhân `Output × Reliability × Leverage × Autonomy` ở mục 1. | Vòng 1 đầu đặt `1.5×/giờ`, `>= 80%`, `>= 75%`, `<= 52h`; sau phản biện bỏ `1.5×/giờ` & `52h` khỏi phần mềm đo tự động. | **ĐỔI CÁCH ĐO & BỎ ĐỘ CHÍNH XÁC GIẢ** | **Khoa học phương pháp luận:** Cả `85%`, `1.5×`, `80%`, `75%` đều là **tham số thiết kế tạm thời chưa hiệu chuẩn thực địa**, không phải hằng số sinh học! | **LƯU Ý KÉP:** Bỏ công thức toán giả chính xác là **ĐÚNG**, nhưng nếu bỏ luôn *mọi chuẩn so sánh định tính/định lượng giữa `T0` và `T1`* thì lại rơi vào **mơ hồ cảm tính**! |

---

## 2. Kiểm Định Thẳng Thắn Thiên Lệch Của Cả Hai Bản & Hai Mô Phỏng Vòng 1

Theo yêu cầu trực tiếp của Vương: *"kiểm tra xem các mô phỏng trước đây có vô tình thiết lập giả định đầu vào thiên lệch, khiến phương án được mong muốn mặc nhiên chiến thắng hay không."*

**Câu trả lời trung thực sau khi kiểm toán từng dòng mã nguồn và văn bản gốc (kể cả sau phản biện chéo tránh thiên lệch "tô hồng ngược" G-07 v1):**
- **Cả G-07 v1 lẫn LT-05 v2 đều có lỗ hổng thực sự** — không bản nào hoàn hảo:
  - *Lỗ hổng có thật của G-07 v1 (không tô hồng ngược):* (a) Cửa 4 nguyên văn viết *"chỉ mở Thiên Mệnh vào ngày thứ 14"* — về mặt hành vi sử dụng đúng là **14 ngày ngừng mở app (functional blackout)**; (b) Cụm *"rubric chấm mù do người chơi tự nộp minh chứng"* trong một ứng dụng cục bộ là **tự mâu thuẫn logic** (tự nộp, tự chấm thì không thể gọi là "chấm mù"); (c) G-07 v1 thực sự có đề xuất công thức 4 trục nhân `Output × Reliability × Leverage × Autonomy` ở mục 1.2 nhưng không hiệu chuẩn trọng số.
  - *Lỗ hổng có thật của LT-05 v2:* (a) Hạ chuẩn 4 cửa nghiêm của v1 (`T0` hồi cố, bỏ tách Pha Học → Làm, gộp Chuyển giao, rút Kỳ Tĩnh Mạch thành tích nhị phân); (b) Các bổ sung tốt của v2 (tự kiểm AI, tự kiểm ngưỡng sàn đời sống) **vẫn mang đúng điểm yếu tự khai 1 dòng** nếu không đi kèm cơ chế chống tự dối (*Bản Tự Bảo Vệ 3 Phút Không AI* + *Loại Nhân chứng Ngoại sinh*).

### 2.1. Kiểm toán `docs/luyen-tam/experiments/sim-lt05-luyen-khi.mjs`
1. **Lỗi Biếm họa Một phần đối với G-07 v1:** Hàm `evaluateG07v1` đã **bỏ qua 4 cửa kiểm chứng thật của G-07 v1** (`T0`, xác nhận ngoại biên, chuyển giao 2 trục, Kỳ Tĩnh Mạch), chỉ giữ lại phép nhân 4 số tự khai + con số báo cáo bịa đặt `22 phút/tuần` -> làm v1 thua oan trên `P1`, `P5`, `P6` và `P3`.
2. **Lỗi Khớp 1-đối-1 & Trôi Mã so với Bản Văn (Code–Doc Drift):** `evaluateLT05v2` vẫn **khóa cứng `measuredDelta >= 1.5` và `reportedWeeklyHours <= 52`** dù bản văn `LT-05` bản cuối đã tuyên bố bỏ hai công thức đo liên tục này; đồng thời dùng các biến Bernoulli độc lập bỏ qua tương quan năng lực ẩn (*latent ability correlation*) và không phát hiện bản văn đã bỏ `T0` khóa trước!

### 2.2. Kiểm toán `docs/luyen-tam/experiments/sim-lt03-thien-luat.mjs`
1. Dù bản v2 đã xóa rò rỉ oracle (`isEmergency`, `chronicMisfit`), thêm đối thủ `D_Cooling6h` và chạy quét độ nhạy BYAF, **5 thiên lệch cấu trúc vẫn còn**:
   - `impulseResolveAfter18h` (`0.72/0.65/0.80`) vs `impulseResolveAfter6h` (`0.45/0.40/0.55`): chưa có thực nghiệm nào đo tỷ lệ tự đổi ý theo giờ trên ứng dụng cá nhân.
   - `byafReactanceFactor = 0.15` vs `0.45`: ngoại suy từ Carpenter (2013 — chủ yếu giao tiếp trực tiếp 1 lần).
   - **Bỏ sót chai sạn lời nhắc 90 ngày (*prompt habituation/desensitization*):** Người chơi thấy cùng một hộp thoại BYAF/Khoảng Lắng lặp lại lần thứ 10 sẽ lướt qua tự động chứ không giữ hiệu lực như lần đầu!
   - Độ lớn trừ uy tín (`-0.06` vs `-0.07` vs `-0.10`): chỉ là tham số minh họa, không có dữ liệu hồi quy thật.
   - **Thiên lệch ngầm về "giữ chân" (Retention-centric framing):** Đặt `retentionRate` làm thước đo nổi bật dễ vi phạm nguyên tắc tối cao Vòng 2 (*giữ chân cao nhưng không phát triển năng lực vẫn là thất bại*).

---

## 3. Quy tắc Chuẩn hóa cho Vòng 2 (Khắc phục triệt để sai sót Vòng 1)

1. **Giữ nguyên trạng thái:** Cả G-07 (v1) và LT-05 (v2) đều được bảo lưu nguyên vẹn làm tài liệu đối chứng lịch sử; **không dùng v2 thay thế v1**.
2. **Tách rạch ròi hai thứ không bao giờ được đánh đồng:**
   - **Ma sát sử dụng hằng ngày (Daily UX Friction):** Phải thấp, gọn, không làm phiền người bận rộn.
   - **Tiêu chuẩn đột phá cảnh giới (Breakthrough Standard):** Phải nghiêm, dựa trên bằng chứng năng lực thật (**khóa mốc nền `T0` trước khi rèn**, **thành quả chịu kiểm định thực tế**, **chuyển giao sang hoàn cảnh mới**, **giữ vững khi rút trợ giúp & tách phụ thuộc công cụ/AI**). Người chơi không bị ép nộp báo cáo hằng ngày, nhưng **chắc chắn không được hạ thấp chuẩn đột phá vì sợ họ thấy khó!**
3. **Mọi con số ngưỡng từ Vòng 2 trở đi phải gắn rõ một trong hai nhãn:**
   - **`[Ngưỡng có căn cứ thực nghiệm]`** (nêu rõ nghiên cứu, mẫu, biên độ thật).
   - **`[Tham số thiết kế tạm thời — chưa hiệu chuẩn]`** (tuyệt đối không trình bày như chân lý khoa học).
