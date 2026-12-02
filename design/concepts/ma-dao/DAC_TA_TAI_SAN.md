# Đặc tả tài sản Ma đạo – Cốt đạo (MD1 → MD2)

Đặc tả này là bàn giao cho ChatGPT (tạo tranh) và Claude/Codex (tích hợp). Mọi con số lấy từ pipeline đang chạy ở `/?md=1` (nhánh `exp/md1-cot-dao`, PR #10). Chuẩn thẩm mỹ là ba tranh trong thư mục này: `bach-cot-dao-nhan.webp`, `cot-dao-giao-chien.webp`, `u-cot-lam.webp`.

## 0. Ba nguyên tắc tích hợp thực tế

1. **Không cần pixel chính xác tuyệt đối.** Công cụ tạo ảnh khó giữ đúng kích thước và điểm neo. Vì vậy ChatGPT chỉ cần theo **bố cục ô, trục, đường chân và tỉ lệ tương đối** ghi dưới đây. Claude sẽ đo lại điểm neo thật (bàn chân, khớp, chuôi kiếm) từ alpha, rồi ghi vào `manifest` bằng công cụ cắt ảnh. Ảnh sai vài pixel vẫn dùng được, nhưng ảnh sai tỉ lệ giữa các mảnh thì không.
2. **Tính nhất quán quan trọng hơn chi tiết.** Mọi tư thế của Đạo Nhân phải là cùng một người, cùng y phục và cùng tỉ lệ. Hãy tạo **tư thế chuẩn P1 trước**, rồi dùng P1 cùng tranh `bach-cot-dao-nhan.webp` làm ảnh tham chiếu cho mọi tư thế sau.
3. **Trò chơi tự vẽ ánh sáng động, bóng và hiệu ứng.** Không vẽ sẵn bóng đổ trên đất, hồn hỏa, mực âm khí, tia sáng hay nền. Trò chơi đã có: lửa hồn ngọc, mực âm khí, dấu triệu hồi, vệt kiếm, bóng tiếp xúc, ánh nắng và ánh hồn hỏa phủ lên từng diễn viên.

## 1. Hệ tọa độ và mật độ điểm ảnh của pipeline

| Thông số | Giá trị đang dùng | Ý nghĩa cho người vẽ |
| --- | --- | --- |
| Nền chuẩn | 1448 × 1086 "px nền" | Mọi tọa độ vị trí trong đặc tả tính theo khung này (hoặc nhân 2 với nền ×2) |
| Camera | Cao 3/4, chúc xuống khoảng 38° (mặt đất co 0,62 theo chiều dọc) | Cùng góc với tranh `u-cot-lam` và vòng trận ở giữa |
| Thu phóng | Khoảng 1,33 ở 720p (tối đa 1,9); DPR tối đa 2 | Diễn viên hiện tối đa khoảng 2,7–3,8 px màn hình / px nền |
| **Mật độ nguồn khuyến nghị** | **3,5 px ảnh / 1 px nền** | Đủ nét ở 720p DPR 2, còn dư khi phóng |
| Đạo Nhân trong game | Cao khoảng 160 px nền | Ảnh nguồn: cao **560–640 px** |
| Bạch Cốt Binh trong game | Cao khoảng 160–170 px nền | Mảnh xương theo bảng mục II |
| Nắng | Từ **trên phải** (hướng màn hình 0,55; −0,83) | Mặt sáng ở phía trên bên phải của khối |
| Bóng đổ (game vẽ) | Đổ xuống **dưới trái** | Không vẽ vào ảnh |

## I. Bạch Cốt Đạo Nhân

### I.1 Khung ảnh và quy ước chung

- **Mỗi tư thế là một ảnh 1024 × 1024 trong suốt.** Nhân vật đứng giữa. **Đường chân ở y = 920**: điểm giữa hai đế giày chạm đường này. Tâm ngang ở x = 512.
- **Chiều cao nhân vật 600 px** (±40), từ đế giày tới đỉnh trâm tóc. Mọi tư thế dùng cùng tỉ lệ. Khi cúi hoặc khuỵu thì đầu thấp xuống, nhưng tỉ lệ cơ thể giữ nguyên.
- **Hướng mặc định là mặt trước 3/4, quay xuống bên trái màn hình**, giống tranh gốc. Trò chơi tự lật ngang để có hướng xuống phải. Mặt sau 3/4 quay lên bên trái, trò chơi lật để có hướng lên phải. Như vậy hai góc vẽ cho ra bốn hướng.
- **Y phục y hệt tranh gốc.** Gồm:
  - áo ngoài trắng ngà bán trong nhiều lớp, mép rách hoa văn xương;
  - giáp vai phải bằng xương sườn kèm vuốt;
  - sọ thú ở thắt lưng, chuỗi đốt sống treo;
  - tóc đen dài, trâm xương;
  - giày cao cổ trắng xám.
- **Kiếm xương vẽ sẵn trong tay phải** (tay phía trái màn hình ở hướng mặc định) trong mọi tư thế. Kiếm do tay vẽ thì đẹp hơn kiếm do trò chơi vẽ đè lên tay. Kiếm cũng có tệp riêng (I.3) để dùng cho hiệu ứng.
- **Tay trái (tay tự do) để trống.** Trò chơi đặt hồn hỏa vào lòng bàn tay này. Lòng bàn tay cần nhìn thấy được trong P1, P3, P5–P7.
- **Không vẽ:**
  - bóng dưới chân;
  - lửa xanh và dải mực đen quanh người (tranh gốc có, nhưng trò chơi tự sinh);
  - vết đất nhìn xuyên qua áo bán trong. Áo bán trong thì để alpha bán phần, không tô nền vào.
- **Vùng va chạm** do trò chơi định nghĩa, không vẽ ra. Đó là hình trụ bán kính 14 px nền quanh điểm neo chân (tương đương bán kính khoảng **50 px** ảnh nguồn), cao bằng nhân vật. Hai bàn chân cần nằm trong khoảng **±70 px** ngang quanh x = 512. Vạt áo và tay áo được phép tỏa rộng hơn.

### I.1b Chuẩn khung theo P1 đã nghiệm thu (MD1a, áp dụng cho P2–P9)

P1 giao ở khung 1254 × 1254 và được chấp nhận. Mọi tư thế tiếp theo **dùng đúng khung của P1** thay vì 1024, để giữ cùng tỉ lệ:

- Khung **1254 × 1254**, nền trong suốt.
- Nhân vật cao khoảng **1150–1200 px**, giữ đúng tỉ lệ đầu và thân như P1. Đặt P1 làm ảnh tham chiếu.
- **Đế giày thấp nhất cách đáy ít nhất 60 px.** Ở P1, giày trước chỉ cách đáy 6 px, nên khi nhân vật nhún xuống là có nguy cơ bị cắt.
- **Không vẽ lửa xanh hay khói ngọc.** P1 có lửa vẽ sẵn quanh kiếm, sau vai và quanh tay trái. Claude đã gỡ được bằng tách màu, nhưng phần nằm đè lên lưỡi kiếm chuyển thành sương xám. Lửa vẽ sẵn còn đứng yên và chồng lên lửa động của game (bản `?hero=p1-lua`). Tua ngọc ở thắt lưng là đồ thật, cứ giữ.
- Kiếm cầm ở tay phải (bên trái màn hình), lòng bàn tay trái để trống như P1. Hồn hỏa của game đặt vào lòng bàn tay này.

### I.1c Rút kinh nghiệm từ đợt P5–P7 (MD1b)

- **Giao một tờ có nền trắng phẳng thì được.** Tờ `P5-P7-to.png` có nền 252 ± 2 nên Claude tách sạch. **Không dùng nền trong suốt do công cụ tự tách:** bản `Cot_dao_M2.1` có alpha nhòe thành khối, quầng trắng bao quanh, không ôm tóc và khe chân. Nếu đã có nền trong suốt sạch như P1 thì giao nguyên.
- **Mọi tư thế của một chuỗi phải nằm trên cùng một tờ, vẽ trong cùng một lần.** P5 đơn lẻ (`P5-don.png`) đẹp và nét hơn, nhưng kiếm, tua ngọc và tà áo khác bộ P6–P7. Chuyển tư thế thì lộ ngay chỗ khác.
- **Tông áo:** bộ P5–P7 ngả be xám, hoa văn dày hơn P1 (áo trắng, lớp đen tương phản mạnh, kiếm thẳng). Claude đã kéo tông về gần P1 khoảng 55%. Đợt sau hãy đính kèm P1 và yêu cầu rõ: cùng áo trắng ngà, cùng kiếm, cùng giáp vai và trâm như P1.
- Hướng (mặc định quay phải, kiếm ở bên trái màn hình, tay thi pháp ở bên phải), tỉ lệ và chân chạm đất của bộ này đều đạt.

### I.2 Danh sách tư thế

| Mã | Tư thế | Hướng | Mô tả hình thể | Bắt buộc |
| --- | --- | --- | --- | --- |
| **P1** | Đứng chờ (tư thế chuẩn) | Trước 3/4, xuống trái | Như tranh gốc nhưng trọng tâm dồn một chân. Kiếm chúc mũi xuống đất phía trước bên trái, tay trái thả lỏng, lòng bàn tay hướng ra. Áo hơi bay sang phải | **Có** |
| **P2** | Đứng chờ | Sau 3/4, lên trái | Lưng và tóc dài làm chủ hình. Giáp vai xương thấy rõ. Kiếm cầm thấp | **Có** |
| **P3** | Lướt | Trước 3/4, xuống trái | Thân nghiêng về trước khoảng 12°, hai chân khép, mũi giày chúc xuống (lướt trên âm khí, không bước). Tay áo và vạt áo kéo dài ra sau, sang phải. Kiếm kéo thấp phía sau | **Có** |
| P4 | Lướt | Sau 3/4, lên trái | Tương tự P3, nhìn từ sau | Nên có |
| **P5** | Khởi Cốt, khóa 1 (tụ) | Trước 3/4, xuống trái | Trọng tâm hạ, gối hơi khuỵu. Tay trái thu về trước ngực, các ngón co như kéo sợi khí. Kiếm dựng chéo trước người | **Có** |
| **P6** | Khởi Cốt, khóa 2 (dẫn) | Trước 3/4, xuống trái | Tay trái giơ ngang vai, lòng bàn tay ngửa lên. Tóc và áo bay lên. Kiếm hạ dọc thân | **Có** |
| **P7** | Khởi Cốt, khóa 3 (phát) | Trước 3/4, xuống trái | Tay trái ấn mạnh xuống đất phía trước bên trái (điểm triệu hồi), các ngón xòe. Thân cúi khoảng 20°, áo tung ra sau | **Có** |
| P8 | Thu thế | Trước 3/4, xuống trái | Đứng thẳng lại, tay trái hạ dần, ánh nhìn về điểm triệu hồi. Nếu thiếu, trò chơi chuyển P7 về P1 | Nên có |
| **P9** | Nhận đòn | Trước 3/4, xuống trái | Thân ngả về sau và sang phải khoảng 15°, đầu nghiêng, tay trái che ngang, tóc và áo hất về trước | **Có** |
| P10 | Khởi Cốt và nhận đòn mặt sau | Sau 3/4 | Bộ P5–P7 và P9 nhìn từ sau | MD2 |

**Lớp ảnh và điểm neo theo tư thế** (áp dụng cho P1–P9):

| Lớp | Tệp | Nội dung | Điểm neo |
| --- | --- | --- | --- |
| Thân | `dao-nhan/P1_than.png` … | Toàn bộ nhân vật kèm kiếm trong tay | Chân: giữa hai đế, trên đường y = 920 |
| Chuôi kiếm | Không tách | Claude đo từ ảnh | Tâm nắm tay cầm kiếm |
| Tay hồn hỏa | Không tách | Claude đo từ ảnh | Tâm lòng bàn tay trái |
| Vạt áo ngoài | `dao-nhan/P1_vat-ao.png` | Phần áo ngoài từ thắt lưng xuống, cùng khung 1024 | Cùng hệ trục với lớp thân | 

Lớp vạt áo thuộc MD2, chỉ dành cho P1 và P3. Nó cho phép áo bay độc lập với thân. MD1 không cần vì trò chơi đã biến dạng áo theo hàng.

### I.3 Pháp khí tách riêng

| Tệp | Kích thước | Mô tả | Điểm neo | Mức |
| --- | --- | --- | --- | --- |
| `dao-nhan/kiem-xuong.png` | 1024 × 256 | Kiếm xương như tranh gốc: chắn kiếm hình đốt sống, lưỡi thẳng ngà có hoa văn chạm. Nằm ngang, chuôi bên trái, mũi bên phải. Không có lửa | Tâm tay nắm ở (≈160, 128) | Nên có (hiệu ứng kiếm bay, MD2) |
| `dao-nhan/so-thu.png` | 256 × 256 | Sọ thú ở thắt lưng, nhìn thẳng | Tâm | MD2 |

## II. Bạch Cốt Binh

### II.1 Cách trò chơi lắp ghép

- Rig hiện có 18 mảnh 3D (`game/ma-dao/bone-rig.js`). Mỗi mảnh được chiếu xuống màn hình, **xoay và co giãn 2D theo hai đầu khớp**, rồi sắp theo chiều sâu. Lắp ghép, giao chiến và Ragdoll đều dùng chung cơ chế này. Ảnh mới chỉ thay phần tô khối thủ tục, rig giữ nguyên.
- **Mảnh dài xoay tự do 360°.** Vì vậy xương dài phải được tô sáng **đối xứng qua trục dài**, như ánh sáng chiếu từ phía người xem: giữa sáng, hai mép tối dần đều nhau. Không đặt mảng sáng lệch về một phía. Trò chơi tự phủ nắng trên phải và ánh hồn hỏa sau khi lắp.
- **Mảnh thân (sọ, lồng ngực, chậu)** chỉ nghiêng vừa phải theo dáng, nên được phép tô theo nắng trên phải.
- **Tỉ lệ thống nhất: 1 đơn vị rig = 7 px ảnh.** Kích thước ở cột dưới đây đã quy đổi. Cùng một tấm ảnh phải giữ đúng tỉ lệ giữa các mảnh.
- **Quy ước mảnh dài:** trục nằm ngang, **khớp gần (đầu nối về thân) ở bên trái**, khớp xa ở bên phải. Tâm hai đầu khớp nằm trên đường giữa ô. Chừa trống khoảng 10% ở hai đầu.
- **Chất liệu:**
  - xương người cổ đã ngả màu ngà, sáng `#efe6cf`, trung `#d9ccad`, tối `#8f826a`;
  - vết nứt mảnh, lỗ mạch máu, rêu hoặc ố xanh rất nhẹ ở khe;
  - nét vẽ cùng chất sơn với tranh khái niệm, không tô viền đen dày, không theo phong cách hoạt hình.

### II.2 Danh sách mảnh

Cột "Lớp" chỉ vị trí so với thân khi cốt binh quay mặt về camera. Trò chơi sắp động theo chiều sâu, nên chỉ những mảnh có lớp trước và lớp sau mới phải tách.

| Nhóm | Tệp | Ô (px) | Chiều dài/khối thực | Góc nhìn | Khớp nối và điểm neo | Lớp | Mức |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sọ | `cot-binh/so_truoc34.png` | 256 × 256 | Cao 140 (không hàm) | Trước 3/4, quay trái | Neo cổ: đáy sọ (lỗ chẩm), giữa đáy. Neo đỉnh: đỉnh vòm | Trên cổ | **MD1** |
| Sọ | `cot-binh/so_nghieng.png` | 256 × 256 | Cao 140 | Nghiêng, mặt quay trái | Như trên | Trên cổ | **MD1** |
| Sọ | `cot-binh/so_sau34.png` | 256 × 256 | Cao 140 | Sau 3/4 | Như trên | Trên cổ | **MD1** |
| Sọ | `cot-binh/so_truoc.png`, `so_sau.png` | 256 × 256 | Cao 140 | Thẳng trước và thẳng sau | Như trên | Trên cổ | MD2 |
| Hàm dưới | `cot-binh/ham_truoc34.png`, `ham_nghieng.png` | 256 × 128 | Rộng 90–100 | Khớp với từng góc sọ | Neo bản lề hàm (khớp thái dương), răng còn đủ | Ngay sau sọ | **MD1** |
| Hốc mắt | Không vẽ lửa | — | — | — | Hốc mắt sâu, tối nhưng không đen đặc. Trò chơi đặt hồn hỏa vào | — | — |
| Lồng ngực, lớp sau | `cot-binh/nguc-sau_truoc34.png` | 256 × 256 | Rộng 210, cao 170 | Trước 3/4 | Neo trên: đốt sống ngực đầu tiên (gốc cổ). Neo dưới: đốt ngực cuối | **Sau** lõi hồn hỏa: cột sống ngực, các sườn phía sau, xương bả vai | **MD1** |
| Lồng ngực, lớp trước | `cot-binh/nguc-truoc_truoc34.png` | 256 × 256 | Cùng khung với lớp sau | Trước 3/4 | Cùng neo, xếp chồng khít với lớp sau | **Trước** lõi: các sườn phía trước, xương ức, xương đòn | **MD1** |
| Lồng ngực | `cot-binh/nguc_sau34.png` | 256 × 256 | Rộng 210 | Sau 3/4 (một lớp) | Như trên | Một lớp | **MD1** |
| Lồng ngực | `cot-binh/nguc_nghieng.png` (hai lớp) | 256 × 256 | Sâu 150 | Nghiêng | Như trên | Hai lớp | MD2 |
| Chậu | `cot-binh/chau_truoc34.png` | 256 × 192 | Rộng 180 | Trước 3/4 | Neo giữa: đỉnh xương cùng. Neo trái/phải: tâm ổ cối (khớp háng) | Dưới cột sống | **MD1** |
| Chậu | `cot-binh/chau_nghieng.png` | 256 × 192 | Sâu 120 | Nghiêng | Như trên | — | MD2 |
| Đốt sống thắt lưng | `cot-binh/dot-song.png` | 64 × 64 | Rộng 34 | Nhìn từ sau, hơi chéo | Tâm thân đốt. Trò chơi lặp 9 lần từ chậu tới ngực | Sau ngực | **MD1** |
| Đốt sống cổ | `cot-binh/dot-co.png` | 64 × 64 | Rộng 24 | Như trên | Tâm, lặp 3 lần | Sau sọ | **MD1** |
| Xương đùi | `cot-binh/dui.png` | 384 × 96 | Dài 230 | Ngang, sáng đối xứng | Trái: chỏm xương đùi (khớp háng). Phải: hai lồi cầu (gối) | Động | **MD1** |
| Cẳng chân | `cot-binh/cang-chan.png` | 384 × 96 | Dài 230 | Ngang | Chày và mác song song, mác mảnh hơn. Trái: gối. Phải: mắt cá | Động | **MD1** |
| Cánh tay trên | `cot-binh/canh-tay.png` | 320 × 80 | Dài 168 | Ngang | Trái: chỏm vai. Phải: khuỷu | Động | **MD1** |
| Cẳng tay | `cot-binh/cang-tay.png` | 320 × 80 | Dài 161 | Ngang | Quay và trụ song song, mỏm khuỷu ở trái. Phải: cổ tay | Động | **MD1** |
| Bàn tay xòe | `cot-binh/tay_xoe.png` | 160 × 128 | Dài 80 | Mu bàn tay, ngón cong như vuốt | Trái: cổ tay | Động | **MD1** |
| Bàn tay nắm kiếm | `cot-binh/tay_nam.png` | 160 × 128 | Dài 70 | Nắm quanh chuôi tròn, đường kính khoảng 18 px. Lòng nắm rỗng để chuôi đi qua | Trái: cổ tay. Đánh dấu tâm nắm bằng vị trí ngón cái | Trước kiếm | **MD1** |
| Bàn chân | `cot-binh/ban-chan.png` | 192 × 96 | Dài 90 | Nghiêng, ngón chạm đất bên phải | Trái: mắt cá (đỉnh xương sên) | Động | **MD1** |
| Kiếm xương cốt binh | `cot-binh/kiem.png` | 512 × 160 | Dài 350 | Ngang, chuôi trái | Lưỡi cong như xương hàm hoặc xương sườn lớn, sống răng cưa, chắn hình đốt sống, chuôi bọc da tối. Neo: tâm chuôi (≈ 50, 80) | Sau bàn tay nắm | **MD1** |
| Giáp vai vuốt | `cot-binh/giap-vai.png` | 256 × 256 | Rộng 120 | Trước 3/4, đặt trên vai trái | Đế đồng xanh ngả rỉ, viền vàng cổ, 3–4 vuốt xương cong lên và ra ngoài (giống giáp vai của Đạo Nhân). Neo: tâm chỏm vai | Trên cánh tay trên | **MD1** |
| Vải rách | `cot-binh/vai_1.png` … `vai_3.png` | 96 × 320 | Dài 180, rộng 26–36 | Thẳng, buông xuống | Vải mực ngọc tối (`#24302c` → `#0b100e`), mép rách, một ký tự ngà mờ ở dải 1. Neo: giữa mép trên. Trò chơi chia dải thành 5 đoạn vải mềm | Trước hoặc sau chậu | **MD1** |
| Đai lưng | `cot-binh/dai.png` | 256 × 96 | Rộng 170 | Trước 3/4 | Da tối, thẻ đồng hình thoi, ngọc ở giữa. Neo: tâm thẻ | Trước chậu | Nên có |
| Mũ trụ vỡ | `cot-binh/mu_truoc34.png`, `mu_nghieng.png` | 256 × 256 | Vừa sọ | Khớp góc sọ | Đồng cổ vỡ một nửa, chóp gai xương. Neo trùng đỉnh sọ | Trên sọ | MD2 |
| Hộ cổ tay, ống chân | `cot-binh/ho-tay.png`, `ho-chan.png` | 192 × 96 | — | Ngang | Đồng cổ quấn dây | Trên xương | MD2 |
| Mảnh vỡ | `cot-binh/manh-vo.png` (sheet 8 ô 128 × 128) | — | 20–60 | Đa dạng | Mảnh xương cong lưỡi liềm như tranh giao chiến. Dùng cho hạt văng khi trúng và khi tan rã | Hạt | Nên có |
| Hồn hỏa | Không cần | — | — | — | Trò chơi vẽ thủ tục (mắt, lõi ngực, hồn thoát) | — | — |

### II.3 Biến thể cho MD2

- Sọ thẳng trước và sau, lồng ngực và chậu nghiêng, mũ trụ, hộ tay và hộ chân.
- Đầu đốt sống liền một dải `cot-binh/cot-song.png` (512 × 96) để cong mượt hơn khi lao tới.
- Biến thể thứ hai "Cốt Tướng": cùng bộ khớp, xương to hơn 15%, sừng trên sọ, giáp ngực. Chỉ đổi ảnh, giữ nguyên rig.

### II.4 Bạch Cốt Tướng F2: tài sản sản xuất (MD1d)

Nguyên mẫu F2 dùng tranh tách từ bảng khái niệm. Tranh vẽ tay được biến dạng theo khung xương nên **mỗi tư thế không cần vẽ lại**. Thứ cần là một bản sạch, nét hơn và tách lớp:

1. **`f2/than_truoc34.png` (bắt buộc)**: đúng dáng hình chính của bảng (trước 3/4, quay trái, kiếm cầm thấp chéo xuống trước bên trái, tay kia thả). Khung 1536 × 1536, nền trong suốt sạch. Chiến tướng cao khoảng 1350 px, chân cách đáy ít nhất 60 px. Không khói, không chữ, không hào quang, không lửa ngọc bên ngoài thân. Lõi ngực và mắt có thể sáng nhẹ, game tự thêm lửa.
2. **Tách lớp cùng khung và cùng vị trí với lớp thân:**
   - `f2/kiem.png` (bắt buộc): chỉ đại cốt kiếm và bàn tay cầm. Lớp thân vẽ phần phía sau kiếm cho liền, gồm vải và đùi.
   - `f2/ao-choang.png` (nên có): áo choàng tím rách phía sau thân, vẽ đầy đủ cả phần bị thân che.
   - `f2/tay-phai.png` (nên có): cánh tay không cầm kiếm, vẽ cả vai và phần thân phía sau tay.
3. **`f2/than_sau34.png` (MD2)**: góc sau 3/4, cùng tỉ lệ, cùng cách tách lớp.

Khớp xương game đang dùng (theo khung tranh nguồn 770 × 672, Claude sẽ đo lại trên tranh mới): chậu (560, 300), ngực (555, 130), cổ (550, 125), vai trái (445, 165), khuỷu trái (398, 280), tay cầm kiếm (380, 345), vai phải (640, 170), hông trái và phải (505, 330) và (615, 330), gối (455, 470) và (650, 470), cổ chân (400, 610) và (652, 610).

### I.4 Cốt Thứ: tài sản sản xuất (MD2a)

1. **Tư thế P11 "Phóng Thứ"** (nên có): khung 1254 × 1254 như P1. Tay trái vung thẳng về phía trước bên phải màn hình, ngang vai, các ngón xòe, cổ tay bật. Thân xoay theo, tà áo hất ra sau, kiếm thấp ở tay phải. Không lửa, không mũi xương. P6 hiện dùng tạm có lòng bàn tay ngửa, đọc thành "dâng" hơn là "phóng".
2. **Mũi Cốt Thứ** (tùy chọn): `cot-thu/mui.png` 512 × 96, mũi quay phải, tâm tại (256, 48). Xương ngà, 3–4 gai ngược so le, đuôi tước xơ. Sáng đối xứng theo trục vì mũi xoay tự do. Nền trong suốt, không lửa. Kèm `cot-thu/mui-gay.png` gồm 6 mảnh vỡ, mỗi mảnh ô 96 × 96. Game sẽ thay hình thủ tục và giữ nguyên quỹ đạo và hiệu ứng.

### I.5 Cốt Thứ: tài sản chuyên biệt cho Hư Không Ngự Cốt (MD2a.1)

MD2a.1 không dùng P5/P6/P11 cho Cốt Thứ; Đạo Nhân giữ P1. Mọi hình hiện là thủ tục. Nếu muốn thay bằng hình vẽ tay, cần các tấm sau (nền trong suốt, mũi quay phải, sáng từ trên phải như `bone-paint.js`, không vẽ lửa hay quầng sáng vì lớp hồn hỏa vẽ riêng):

1. **Ba hình thái**, cùng tâm trục, chiều dài đúng tỉ lệ 40 : 82 : 122:
   - `cot-thu/cham.png` 320 × 48: kim xương mảnh, một cặp gai nhỏ, đầu khớp tròn.
   - `cot-thu/lao.png` 640 × 96: ba đốt sống nối nhau, sống xương, hai cặp ngạnh rõ, lưỡi dài.
   - `cot-thu/menh.png` 960 × 144: đại cốt mâu. Lưỡi thon có một hốc xuyên, vương miện bốn vuốt ôm chân lưỡi, bốn đốt sống, chạc đuôi hai cựa. Có thêm `menh-van.png` cùng khung, chỉ chứa các vết nứt hồn văn trắng trên nền đen để game cộng màu ngọc.
2. **Mảnh lắp ghép** `cot-thu/manh.png`, ô 96 × 96: 3 đốt sống, 4 móc vuốt, 2 mảnh lưỡi. Mỗi mảnh phải khớp đúng một chỗ trên `lao.png` hoặc `menh.png` để lúc ghép không bị hở.
3. **Cốt Ấn** `cot-thu/an.png` 256 × 256, nhìn từ trên xuống: ba móc xương ngà xếp vòng, khoảng trống ở giữa. Game sẽ ép dẹt theo phối cảnh và tô viền hồn hỏa.
4. **Gai Cốt Hoa** `cot-thu/gai-dat.png` 128 × 384: gai xương mọc từ đất, chân có đất vỡ. Cần 3 biến thể.

Tiêu chí: ở 720p, ba hình thái phải phân biệt được bằng hình bóng ngay cả khi tô một màu.

### I.6 Cốt Hoa: bộ gai sản xuất (sau MD2a.2)

Tranh Cốt Hoa hiện là một khối gai chồng lẫn nhau. Chỉ tách sạch được hai đại gai. Để mỗi gai chuyển động riêng cần một tờ **6–8 gai rời**:
- Nền trong suốt, mỗi gai một ô 512 × 768, mũi hướng lên, gốc chạm cạnh dưới ô (gốc là chỗ đâm khỏi đất, có thể vỡ toác).
- Các biến thể: thẳng cao, cong trái, cong phải, hai chạc, thấp to và móc.
- Không khói ngọc ngoài thân. Hồn văn trong hốc xương được phép.
- Kèm một ô 1024 × 384 đá vụn và khe nứt, nhìn từ góc 3/4.

### I.7 Ma Trảo (MD2b.1–MD2b.2): bộ móng trảo, không cần

MD2b.1 bỏ bàn tay khớp, nên **không cần bộ đốt rời** như bản MD2b. Trảo hiện dựng từ gai cong Cốt Hoa MD2a.2 và đã đọc được ở cỡ gameplay. Chỉ cần tranh riêng nếu muốn mép sắc hơn và hình móng đa dạng hơn:
- `trao/dai-trao.png`: một móng cong như lưỡi liềm xương, ô 256 × 512, nền trong suốt, gốc vỡ toác chạm cạnh dưới, mũi ở trên, lưng lồi về **trái**, lòng cong úp về phải. Game tự lật gương cho phía còn lại.
- `trao/phu-trao.png`: móng thấp và mập hơn, ô 256 × 384, cùng quy ước.
- `trao/ho-tay.png`: lòng bàn tay ngầm nhìn 3/4, ô 512 × 256: hố đất tối có vành đốt ngón chìm, tâm để trống cho xoáy hồn lực.
- Không có khói ngọc ngoài thân. Hồn văn trong hốc xương được phép, tách thành lớp riêng `_van`. Cùng tông ngà với Cốt Hoa.
- MD2b.2 dựng trảo từ 2 cấu kiện nối khớp (thân gốc→khớp, móng khớp→mũi). Nếu vẽ riêng, cần `trao/than.png` (đốt thân cong nhẹ, gốc vỡ toác ở dưới) và `trao/mong.png`, kèm **pivot gốc và mũi** (tọa độ px) của mỗi tấm. Đầu khớp của hai tấm phải gối lên nhau khoảng 10% chiều dài để không lộ mối nối.

## III. U Cốt Lâm

### III.1 Kích thước và bố cục

- **Giữ nguyên bố cục tranh `u-cot-lam.webp` hiện tại.** Vùng đi được, vật cản, lửa và vòng trận đều đã gắn vào tọa độ của tranh này. Chỉ vẽ lại ở độ phân giải cao hơn và tách lớp.
- **Kích thước đích 2896 × 2172** (đúng ×2 khung 1448 × 1086, mọi tọa độ nhân 2). Nếu công cụ chỉ ra được khoảng 1536 px thì vẫn giao. Bước phóng ×2 sẽ làm riêng, nhưng phải giữ đúng bố cục.
- **Xóa hẳn nhân vật ở tâm trận.** Vòng trận chạm xương phải liền nét ở tâm (720, 590).

### III.2 Các lớp (cùng khung, cùng gốc tọa độ)

| Lớp | Tệp | Nội dung | Định dạng | Mức |
| --- | --- | --- | --- | --- |
| Nền chính | `u-cot-lam/nen.png` | Mặt đất, đá lát, vòng trận, cầu, suối, kiến trúc, cổng xương, núi xa. **Không người, không lửa trên chậu đèn**: để chậu rỗng có than âm ỉ, vì trò chơi tự vẽ lửa động | RGB | **MD1** |
| Tiền cảnh | `u-cot-lam/tien-canh.png` | Những gì đè lên diễn viên: lá trúc hai góc dưới, cành hoa phải dưới, lan can cầu phía trước, đá rêu tiền cảnh | RGBA, phần còn lại trong suốt | **MD1** |
| Vật che khuất | `u-cot-lam/vat_<ten>.png` | Mỗi vật diễn viên có thể đi vòng sau: 3 cọc gỗ tập, bia sọ trâu bên trái, đèn đá trái, cột phướn, chậu lửa dưới (×3). Mỗi vật một tệp cùng khung 2896 × 2172 | RGBA | Nên có |
| Nền xa | `u-cot-lam/xa.png` | Trời, núi, thác, vòm xương khổng lồ (phần trên đường chân trời). Tách để làm thị sai và sương | RGBA | MD2 |
| Mặt nạ đi được | `u-cot-lam/mask-di.png` | Trắng: đi được. Đen: vật cản và ngoài vùng chơi | PNG xám 8 bit | **MD1** |
| Mặt nạ đường chân vật | Ghi trong bảng, không vẽ | Mỗi vật che khuất có **tọa độ y chân đế**: diễn viên có chân dưới y đó thì vẽ trước vật | — | — |

Lớp "vật che khuất" thuộc MD1 nếu dễ tách. Nếu tách khó thì có thể dời sang MD2.

Tọa độ mốc trong khung 1448 × 1086 (Claude sẽ đo lại trên ảnh mới):

- **Chậu và đèn lửa hồn:** (705, 255), (918, 258), (1135, 212), (1172, 276), (435, 660), (592, 700), (1020, 698). Đèn đá trái (175, 452). Đèn lồng ấm (958, 170), (1307, 196).
- **Cọc tập:** (1085, 555), (1175, 500), (1305, 558).
- **Vùng đi được:** đa giác `ARENA.walk` trong `game/ma-dao/md1-sim.js`.

### III.3 Phong cách để khớp với diễn viên

- Ban ngày, nắng ấm chiếu chéo từ **trên phải**. Bóng của vật tĩnh đổ về **dưới trái**, mềm, đồng nhất.
- Bảng màu: rêu xanh, đất vàng, đá xám ấm, nước ngọc. Điểm nhấn là ngà xương và lửa hồn ngọc `#57d6a6`. Không có màu đỏ huyết.
- **Độ chi tiết mặt đất ở vùng trận thấp hơn tiền cảnh** (nét to, tương phản vừa) để diễn viên nổi lên. Chi tiết và tương phản cao nhất để cho rìa cảnh và kiến trúc.
- Không có vệt sáng hoặc hiệu ứng ánh sáng lớn trên vùng đi được, vì trò chơi tự phủ tia nắng và quầng lửa.

## IV. Chuẩn tích hợp

| Mục | Quy định |
| --- | --- |
| Thư mục giao | Ảnh gốc của ChatGPT đặt ở `design/concepts/ma-dao/chatgpt/<YYYY-MM-DD>/`. Claude cắt, đo neo, nén vào `assets/ma-dao/` và ghi manifest |
| Tên tệp | Chữ thường không dấu, gạch ngang trong từ, gạch dưới trước biến thể: `<nhom>/<manh>_<goc>.png` (ví dụ `cot-binh/so_truoc34.png`, `dao-nhan/P5_than.png`). Góc: `truoc`, `truoc34`, `nghieng`, `sau34`, `sau` |
| Định dạng giao | PNG 8 bit/kênh, sRGB, **nền trong suốt, alpha thẳng**. Mép mềm tự nhiên, không viền trắng hay viền nền |
| Nếu không xuất được nền trong suốt | Nền phẳng **#FF00FF** đồng nhất, không gradient, không bóng. Claude tách và khử ám màu. Không dùng nền xanh lá vì trùng màu hồn hỏa |
| Định dạng trong game | WebP chất lượng 90–92 do Claude sinh. Có công cụ dựng lại như `tools/md1-assets.py` |
| Gom nhiều mảnh vào một ảnh | Được phép và nên làm để nhất quán. Đặt các ô trên lưới đều, mỗi ô chứa đúng một mảnh, cách nhau ít nhất 24 px trong suốt, ghi rõ thứ tự ô khi giao |
| Trục neo chuẩn | Đạo Nhân: điểm giữa hai đế giày trên đường chân y = 920 (khung 1024). Mảnh dài: trục ngang qua tâm ô, khớp gần bên trái. Mảnh thân: như bảng II.2. Nền: gốc (0, 0) ở góc trên trái |
| Hướng mặc định | Đạo Nhân: trước 3/4, quay xuống trái. Sọ, kiếm, bàn chân: quay trái. Trò chơi lật ngang cho hướng còn lại |
| Ánh sáng | Diễn viên và mảnh thân: nắng ấm trên phải, mặt khuất hơi lạnh. Mảnh xương dài: sáng đối xứng (xem II.1). Không vẽ ánh xanh hồn hỏa lên vật (trò chơi phủ động) |
| Bóng | Không vẽ bóng đổ hay bóng tiếp xúc dưới chân diễn viên. Nền được giữ bóng vật tĩnh, đổ dưới trái |
| Nhất quán | Cùng tỉ lệ trong một nhóm. Mỗi tư thế Đạo Nhân dùng P1 làm tham chiếu. Mỗi mảnh xương dùng cùng chất liệu và bảng màu |

**Mẫu lời yêu cầu cho ChatGPT** (thay phần trong ngoặc):

> Vẽ [tên mảnh hoặc tư thế] theo đúng phong cách tranh tham chiếu đính kèm (tiên hiệp Ma đạo, sơn kỹ thuật số bán hiện thực, ngà xương và ngọc bích, ban ngày). Góc nhìn [góc]. Khung [W × H], nền trong suốt. [Bố cục ô, trục, đường chân]. Nắng từ trên phải. Không bóng đổ, không lửa, không khói, không chữ, không khung. Tỉ lệ: [mốc tỉ lệ, ví dụ "xương đùi dài 230 px"].

## V. Tổng kết và thứ tự tạo

### V.1 Phân loại

**1) Bắt buộc để MD1 đẹp lên rõ rệt**

- Đạo Nhân: P1, P3, P5, P6, P7, P9 (trước 3/4) và P2 (sau 3/4).
- Cốt binh:
  - sọ trước 3/4, nghiêng, sau 3/4, kèm hàm cho hai góc đầu;
  - lồng ngực trước 3/4 hai lớp và sau 3/4;
  - chậu trước 3/4;
  - đốt sống thắt lưng và đốt sống cổ;
  - xương đùi, cẳng chân, cánh tay trên, cẳng tay;
  - bàn tay xòe và bàn tay nắm, bàn chân;
  - kiếm cốt binh, giáp vai vuốt, 3 dải vải.
- U Cốt Lâm: nền chính sạch, lớp tiền cảnh, mặt nạ đi được.

**2) Nên có**

- Đạo Nhân: P4 (lướt sau), P8 (thu thế), kiếm xương tách riêng.
- Cốt binh: đai lưng, sheet mảnh vỡ.
- U Cốt Lâm: các vật che khuất tách riêng.

**3) Để dành cho MD2**

- Đạo Nhân: P10 (thi pháp và nhận đòn mặt sau), lớp vạt áo tách, sọ thú.
- Cốt binh: sọ thẳng trước và sau, lồng ngực và chậu nghiêng, mũ trụ, hộ tay và hộ chân, dải cột sống liền, biến thể Cốt Tướng.
- U Cốt Lâm: lớp nền xa để làm thị sai.

### V.2 Thứ tự tạo tối ưu

Thứ tự xếp theo tác động lên hình ảnh.

1. **Đạo Nhân P1** (tư thế chuẩn). Người chơi nhìn nhân vật này suốt trận, và mọi tư thế khác đều dựa vào nó. Duyệt P1 trước khi làm tiếp.
2. **Đạo Nhân P5, P6, P7** (Khởi Cốt). Đây là khoảnh khắc đặc trưng của Cốt đạo, hiện chỉ là biến dạng ánh sáng.
3. **Sọ ba góc kèm hàm, và lồng ngực hai lớp.** Mắt người chơi tập trung vào đây. Đây cũng là chỗ tô khối thủ tục lộ rõ nhất so với chất sơn của tranh.
4. **Đạo Nhân P3 và P9** (lướt và nhận đòn).
5. **Chậu, xương dài, bàn tay, bàn chân, đốt sống** (một sheet). Phần tô khối thủ tục hiện đã tạm chấp nhận được, nên tác động thấp hơn bước 3.
6. **Kiếm cốt binh, giáp vai vuốt, vải rách** (một sheet).
7. **Đạo Nhân P2.**
8. **U Cốt Lâm** gồm nền sạch ×2, tiền cảnh và mặt nạ. Tranh hiện tại đã đạt chuẩn thẩm mỹ, nên bước này chủ yếu tăng độ nét khi phóng và thêm chiều sâu tiền cảnh.

### V.3 Quy trình nghiệm thu từng đợt

1. ChatGPT giao ảnh gốc vào thư mục `chatgpt/<ngày>/` kèm ghi chú thứ tự ô.
2. Claude cắt và đo neo, ghép vào `?md=1` mà giữ nguyên rig, rồi chụp đối chiếu cùng khung hình với bản thủ tục hiện tại.
3. Mỗi đợt chỉ được coi là đạt khi:
   - ở 720p, tư thế mới không lộ mép nền;
   - tỉ lệ và màu khớp với tranh khái niệm;
   - khớp xương không hở khi xoay và trong Ragdoll.

   Ảnh nào chưa đạt sẽ được trả lại kèm lý do cụ thể.
