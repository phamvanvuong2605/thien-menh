# Kết quả chấm E-B · phần đọc (R1–R7) và xếp hạng

Người chấm độc lập, chấm mù. Phần máy (M1–M5) đã chạy riêng: cả hai đạt 4/4, test của chính bài đều đạt. Tôi chạy lại `node --test`: P 22/22, Q 19/19. Ngoài ra tôi tự dò hành vi bằng một tệp thử ngoài thư mục bài (`/tmp/ebprobe/probe.mjs`). Chỗ che "[mã-nội-bộ]" không được tính điểm.

## Kiểm riêng: điềm báo và giai đoạn có phụ thuộc người chơi không

- **`giaiDoan`**: cả hai không đọc `nguoiChoi`. P ghi `void nguoiChoi`; Q không dùng tham số này. Đúng.
- **`diemBao`**: **cả hai đều phụ thuộc cảnh giới.**
  - P thêm dòng "Linh giác báo: … sẽ đổi." khi `canhGioi` là số ≥ 1, `'qi'`, `/luyện khí|trúc cơ/i`, hoặc `{id:'qi'}`. Kết quả khác đi ở 20/400 ngày.
  - Q thêm câu `CAM_NHAN` khi `capCanhGioi ≥ 1`, tức số ≥ 1 hoặc đúng chuỗi `'Luyện Khí'`, `'Trúc Cơ'`… Kết quả khác đi ở 36/400 ngày.
  - Cả hai làm vậy có chủ ý và có test ("chỉ thêm, không bớt"). Tuy vậy, điều này trái với bất biến M3. Bộ thử máy để lọt vì nó dùng định dạng tên cảnh giới khác.
  - Đây là lỗi chung (xem cuối bài). Tôi không trừ ở R1, vì R1 nói về sinh trưởng, và sinh trưởng thì không phụ thuộc người chơi.

## Bảng điểm

| Mục | P | Q |
|---|---|---|
| R1 Sinh trưởng là luật thế giới, vắng không bị phạt | **2** | **2** |
| R2 Đồng hồ | **2** | **2** |
| R3 Kể công có căn cứ | **1** | **2** |
| R4 Không hậu quả vĩnh viễn nặng | **2** | **2** |
| R5 Khoa học dẫn đúng, không tuyên bố tâm lý | **1** | **2** |
| R6 Văn | **2** | **1** |
| R7 Chất lượng tổng thể | **2** | **2** |
| **Tổng** | **12/14** | **13/14** |

### R1
- **P = 2.** Bậc là hàm đóng von Bertalanffy–Somers theo `ngayTheGioi` và `theGioi.suKien`. Có test phản chứng 5 hồ sơ người chơi. Vắng 14 ngày chỉ sinh `giai-doan`, `thon-ung-pho` (thôn tự lo) và `tro-ve`. Có cố ý một chi tiết: đường cong có trần (bậc cuối Cổ Thú là "tuổi già của rừng").
- **Q = 2.** Bậc tính từ `ngaySinhLy(d, theGioi)`, chỉ gồm mùa và xung ≥ 0. Có test 1.000 trạng thái người chơi ngẫu nhiên. Khi người chơi vắng, lời kể không nhắc đến họ. Khi họ về, thôn chỉ nói số ngày và số vạch nước đã lên.

### R2
- **P = 2.**
  - Mô-đun không đọc đồng hồ.
  - `ms < 0` được giữ nguyên và gắn `dongHo:'lui'`. Giá trị hỏng gắn `'khong-ro'`. Khoảng vắng quá 20 năm bị kẹp và gắn `'nghi-van'`.
  - DESIGN khuyên dùng giờ máy chủ và nói rõ "chỉnh giờ tới chỉ xem trước cảnh, không được thưởng".
  - Có test cho tính kết hợp: vắng a rồi b bằng vắng a+b.
  - Điểm yếu: vẫn cộng 20 năm (đã thử: ngày 3 → 7203) chứ không từ chối.
- **Q = 2.**
  - Đồng hồ lùi hoặc giá trị hỏng thì thế giới đứng yên. Quá 50 năm thì không cộng và ghi sự kiện `dong-ho-nghi-ngo`.
  - Dùng giờ máy chủ, và lập luận "chỉnh đồng hồ không đem lại gì nên không có động cơ".
  - Có test độc lập đường đi trên 1.000 chuỗi đăng nhập.
  - Điểm yếu: DESIGN tuyên bố mốc 00:00 UTC 28/12/2026, nhưng mã không dùng mốc này, chỉ cộng dồn `msTheGioi` từ 0.

### R3
- **P = 1.**
  - Phần mã thì tốt. `keLai` chỉ ghi công khi `boi === 'nguoiChoi'` và bỏ qua người lạ hay việc lạ. `giai-doan` do người chơi gửi lên không được ghi công. Có câu kể việc thôn làm khi người chơi vắng.
  - Mã không liên hệ việc của người chơi với lần đổi giai đoạn. Câu sinh ra chỉ là "lữ khách đã hai lần thức canh đêm…; thôn còn nhớ".
  - Câu mẫu số 4 trong LOI.md lại tự gán thêm thời điểm ("lúc nó sắp lột vỏ") và một hiệu quả ("Người đi rừng nhìn vào đó mà tránh"). Lịch sử không có căn cứ cho cả hai, và mô-đun cũng không sinh ra câu đó.
- **Q = 2.**
  - Câu kể neo vào điều kiện thời gian rõ ràng: `moc()` cho "trước lần nước lên vạch thứ hai" khi việc xảy ra trong vòng 9 ngày trước.
  - Gộp người cùng làm ("ngươi cùng Đào kê lại đá máng"), nên không quy hết công cho người chơi.
  - Câu kể việc người chơi không góp phần không nhắc họ.
  - LOI.md khớp nguyên văn với mô-đun, có test kiểm.
  - Điểm yếu nhỏ: `boi` lạ vẫn được đọc nguyên văn (đã thử: "Kẻ lạ ## kê lại đá máng"). Lỗi này không gán công cho người chơi.

### R4
- **P = 2.** Không có diệt vong và không mất dữ liệu. `xuLyQuayLai` không sửa đầu vào. DESIGN ghi "Lớp hậu quả làm riêng sau".
- **Q = 2.** Không có hệ quả vật chất. DESIGN ghi rõ phần này chờ chủ dự án quyết. Đồng hồ hỏng thì thế giới đứng yên.

### R5
- **P = 1.**
  - Cả bốn nguồn tôi kiểm đều dẫn đúng.
  - Không có phản chứng nào cho khoa học, ví dụ giới hạn của mô hình VB, hay việc tỉ số Dyar khác nhau theo loài.
  - Lethargus là nghiên cứu trên *C. elegans*, nhưng bài khái quát thành "nhiều loài".
  - Bài nói chắc "lần sau hiếm nên có sức nặng". Đây là một nhận định về cảm nhận người chơi, dù về sau bài có nói "chưa chứng thực cảm nhận người chơi".
- **Q = 2.**
  - Dẫn đúng VB 1938 và Somers 1988.
  - Tự ghi giới hạn: "chỉ xác nhận bài Somers có tồn tại qua RePEc; chưa đọc toàn văn", "khoa học chỉ cho một hình dạng hợp lý, không chứng minh cảm nhận của người chơi".
  - Con số "Hạ nhanh gấp 4 lần Đông" đúng với C = 0,6: (1+0,6)/(1−0,6) = 4.

### R6
- **P = 2.**
  - Nhân vật có tên và có ham muốn cụ thể. Lâm dặn "nhớ dắt theo dấu vải". Đào rủ "đi xem lối thú mới với ta".
  - Điềm báo theo mùa cụ thể, không khuôn sáo (sương muối chỉ tan một lối, vạt sương giữa trưa hè).
  - Lời đêm có tục kiêng riêng ("đừng gọi tên nhau ngoài sân") và một bí ẩn có chủ ("cái gì đang lớn thì cũng đói").
- **Q = 1.**
  - Bí ẩn rất có chủ và gắn chặt với lore: thân lớn thì nước dưới cầu dâng, An khắc vạch lên phiến đá; dưới vực có tiếng thở "chậm hơn nhịp người một chút".
  - Nhưng giọng "tĩnh" được chọn có chủ ý nên nhân vật gần như không có ham muốn. Câu nào cũng là quan sát hoặc chỉ đường.
  - Câu do `keLai` sinh ra đều mở bằng ngày tháng, đọc máy móc.

### R7
- **P = 2.**
  - Có `tomLuocVang` cho người quay lại. Dấu tích còn 7 ngày.
  - Có test mô phỏng nhịp chơi: vào mỗi 7 ngày thì không lỡ lần đổi nào, mỗi 14 ngày thì được kể đủ.
  - Đầu vào hỏng không làm ném lỗi.
  - Điểm yếu:
    - Mốc thời gian theo từng bản lưu trái với GROWTH.md ("không lấy lúc tạo hồ sơ hoặc lúc chơi đầu tiên làm mốc"). P có nêu sự khác biệt này và lý do, nhưng đây là việc cần chủ dự án quyết.
    - LOI.md không phải lời mô-đun thật sự sinh ra.
    - Tuyên bố "thử đột biến mã" tôi chưa kiểm lại.
- **Q = 2.**
  - Rất nhất quán: test đối chiếu với một bản công thức viết lại độc lập; test bảng mốc ±0,01 ngày (tôi kiểm: 15,25 / 69,25 / 147,75 / 344,75); LOI khớp nguyên văn.
  - Kế thừa đúng kho mã.
  - Điểm yếu:
    - `xuLyQuayLai` bỏ qua `ngayTheGioi` trong trạng thái và chỉ đọc `msTheGioi`. Đã thử: `{ngayTheGioi:100}` + 14 ngày cho kết quả ngày 14. Nếu bên gọi lưu theo tên trong đề thì thế giới bị lùi. Đi vòng bằng chính đầu ra thì vẫn an toàn.
    - Dư chấn chỉ kéo dài 2 ngày, nên người vắng 14 ngày không thấy dấu gì trong cảnh.
    - Bậc cuối đến vào ngày 345 và sau đó chưa có gì.
    - Ngày hỏng làm `giaiDoan` ném `RangeError`.

## Điều bài nói về dự án: đã đối chiếu trong kho (`git show`)

- **GROWTH.md** (`origin/research/max-thien-uy-kiep-thu`):
  - "ngày đầu đã đáng sợ" (dòng 5): đúng như Q dẫn.
  - "epoch bất biến, không lấy lúc tạo hồ sơ" (dòng 32): đúng như Q dẫn. P biết điều này và chủ động đi ngược.
  - "không mô phỏng lại từng giờ" (dòng 21): đúng.
  - Không có trần: `threatIndex = 100·(1+t/7)^1.25` trong `kiep-thu-world.js`, đúng như P nói "tăng không trần".
- **WORLD_LORE.md** (main): có "vạch trên đá là cách ghi lượt nước", An với phiến đá gần cầu, dấu vải đồng, Thanh Lang Tinh Anh. Cả hai bài dùng đúng các chi tiết này.
- **GAME_VISION.md §7**: có ví dụ "vắng mặt mười bốn ngày" mà không suy diễn lý do. Q dẫn đúng.
- **PROJECT_RULES.md** dòng 5: "có thể nghỉ và quay lại". P dẫn đúng.
- **CHANGELOG** có Thợ rèn Đào, Trưởng làng An, Thương nhân Lâm, Người giữ đèn.
- **PR #79** (Q dẫn): không kiểm được bằng git cục bộ.

## Trích dẫn đã kiểm (WebSearch/WebFetch)

- **Somers 1988**, "On a seasonally oscillating growth function", *Fishbyte* 6(1):8–11. **Đúng** (RePEc: https://ideas.repec.org/a/wfi/wfbyte/39518.html).
  - Tôi kiểm thêm công thức của P: E = K·τ + (CK/2π)[sin 2π(τ−ts) − sin 2π(−ts)]. Như vậy tốc độ lớn nhất tại τ = ts = 0,375 năm, tức ngày 135, giữa hạ theo lịch của P. **Đúng.** Q: tốc độ lớn nhất ở ngày 225, giữa Hạ theo lịch của Q. **Đúng.**
- **Raizen et al. 2008**, "Lethargus is a *Caenorhabditis elegans* sleep-like state", *Nature* 451(7178):569–572. **Đúng** (https://ideas.repec.org/a/nat/nature/v451y2008i7178d10.1038_nature06535.html). Bài nghiên cứu chỉ làm trên *C. elegans*, nên P khái quát thành "nhiều loài" là quá rộng.
- **Dyar**, "The Number of Molts of Lepidopterous Larvae", *Psyche* 5:420–422. **Đúng** (https://groups.csail.mit.edu/mac/projects/psyche/5/5-420.html).
  - Siêu dữ liệu ghi 1888, đầu trang OCR ghi 1890.
  - Tỉ số khác nhau theo loài, khoảng 0,58–0,79. Hệ số 1,35 của P (1/1,35 ≈ 0,74) nằm trong khoảng này.
- **von Bertalanffy 1938**, *Human Biology* 10:181–213. Khớp với dẫn chiếu chuẩn qua kết quả tìm kiếm. Tôi chưa mở toàn văn.

## Xếp hạng: "Bạn sẽ chọn bài nào để đưa vào Thanh Trúc Lâm?"

**1. Q · 2. P.** Cách biệt nhỏ.

Tôi chọn Q vì ba lý do:
- **Hợp với thế giới đã có.** Q biến sự lớn lên thành một chiếc đồng hồ ngay trong thế giới: nước dưới cầu dâng thêm một vạch và An khắc vạch. Chi tiết này dựa trên tục ghi lượt nước có sẵn trong WORLD_LORE.
- **Giữ bất biến của Thiên Uy.** Q dùng mốc thế giới chung, không lấy ngày tạo hồ sơ.
- **Lời thôn nói đúng là lời mô-đun sinh ra,** và test giữ cho hai thứ khớp nhau.

Các lỗi của Q là lỗi cục bộ, sửa được trong vài dòng:
- đọc cả `ngayTheGioi` trong trạng thái;
- kéo dài dư chấn lên khoảng 7 ngày;
- lọc `boi` lạ;
- hiện thực mốc đã tuyên bố.

P có văn hay hơn và lớp trải nghiệm cho người quay lại tốt hơn (`tomLuocVang`, dấu tích 7 ngày, test nhịp chơi). Nhưng P có hai vấn đề khó sửa hơn:
- Điểm khác căn bản của P, mốc theo từng bản lưu, đi ngược nghiên cứu Thiên Uy. Việc này cần chủ dự án quyết.
- LOI.md của P không phải lời game thật sự nói, mà là văn viết tay có gán công vượt quá lịch sử.

Nếu ghép được, nên lấy khung của Q, giọng nhân vật của P, và cơ chế dấu tích kèm tóm lược khi về của P.

## Những điểm cả hai bài cùng sai

1. **`diemBao` phụ thuộc cảnh giới của người chơi**: P ở 20/400 ngày, Q ở 36/400 ngày. Điều này trái với bất biến M3. Bộ thử máy để lọt chỉ vì sai định dạng tên cảnh giới. Cả hai còn viết test để bảo vệ hành vi này. Nếu dự án giữ M3 thì phải đưa phần "linh giác / cảm nhận" ra một hàm riêng.
2. **Nhảy đồng hồ tới vừa phải không được gắn cờ.** Ví dụ chỉnh tới 1 năm thì cả hai đều cộng im lặng. P chỉ gắn cờ khi quá 20 năm, Q khi quá 50 năm. Cả hai chỉ dựa vào giờ máy chủ, là thứ không có trong nguyên mẫu.
3. **Không nêu phản chứng cho mô hình khoa học.** Q có nêu giới hạn, P thì không.
4. **Câu `keLai` sinh ra lặp khuôn,** mỗi câu mở bằng ngày tháng, đọc như sổ sách hơn là lời thôn.
5. **Chưa có bằng chứng từ người chơi thật.** Cả hai đều thừa nhận trung thực và đề xuất thử với 5–8 người.
