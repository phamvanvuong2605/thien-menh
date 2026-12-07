# ART LAB 3.2 · Sinh Tức — Quy Lão

**Nhánh** `claude/art-lab01-hien-hinh` (tiếp từ `bcf5ed5`) · **mở** `/?khac=6` · **bản mở trực tiếp** https://claude.ai/artifact/CLts2M8Lp5JBhtsdouSNY1 · vị trí, tỷ lệ 26,5% và màu sắc giữ nguyên như 3.1.

## Người chơi sẽ thấy gì

Phần lớn thời gian Quy Lão gần như bất động. Sự sống lộ ra ở những điều nhỏ và hiếm:

- **Hơi thở:** mai nâng lên rồi hạ xuống chừng một hai điểm ảnh, chân vẫn bám đá. Hít nhanh, thở ra chậm, nghỉ cuối hơi. Mỗi hơi dài ngắn khác nhau, vài phút lại có một hơi thở dài. Khi ngủ, hơi thở sâu và chậm hơn.
- **Ánh mắt:** chớp mắt hiếm. Lúc mệt thì chớp chậm, mí nặng. Mí mắt là chính nếp da già của tranh trượt xuống, không có nét vẽ mới.
- **Đầu:** thỉnh thoảng chậm rãi ngẩng nhìn xa hoặc hạ tầm mắt, rồi giữ rất lâu. Khi xương trên đài nứt (Khai Cốt), lão giật mình ngẩng lên rồi từ từ trở lại.
- **Nhịp ngày:**
  - Sáng sớm vừa tỉnh, còn gà gật.
  - Buổi sáng tỉnh táo, nhìn quanh nhiều hơn.
  - Giữa trưa phơi nắng, mắt lim dim.
  - Chiều ngẩng nhìn xa.
  - Chạng vạng mí nặng dần, đầu chìm xuống, rồi giật mình tỉnh; chuông đồng trước ngực ngân rất khẽ (theo nút Âm thanh).
  - Đêm ngủ An Miên.
- **Khách ghé:** ban ngày đôi khi một cánh lá phong từ cảnh đậu lên mai, ban đêm một con đom đóm. Hễ lão trở mình, thở dài hay giật mình, khách bay đi.

**Bàn thử:** Giờ thật / Chính Ngọ / Hoàng hôn / Đêm. Phần Đối chứng có nút **Bất động · 3.1** để so với bản trước. Tham số `?nhanh=10` tua lịch sinh hoạt cho dễ xem; hơi thở và tốc độ chuyển động không bị tua.

## Quyết định nghiên cứu

| Đã làm | Lý do |
|---|---|
| Hơi thở nâng phần trên lưng, chân đứng yên | Chuyển động lớn nhất nhìn thấy được mà không làm méo hình. Hơi thở thường nâng 1,4 px trên 1440×900, tối thiểu 1,1 px trên điện thoại. |
| Đầu xoay quanh gốc cổ bằng mặt nạ mềm (ngẩng −2,6°, gà gật +4,8°) | Đầu chiếm khoảng 80 px trên màn, xoay là thấy được. Nửa trên râu đi theo đầu, nửa dưới đứng yên, nên râu tự cong. Soi các cực trị không thấy rách nét. |
| Mí trượt từ nếp da của chính tranh | Không vẽ thêm nét mới. Mí hờ ra vẻ lim dim, nhắm hẳn trông tự nhiên. |
| Mọi thời lượng ngẫu nhiên theo ngày, đầu đi theo lò xo không vọt | Tránh nhịp lặp máy móc; mỗi ngày lão có một nhịp riêng. |
| Không lắc chuông, ngọc, tua | Ở 26,5% chuông chỉ cao khoảng 13 px; lắc ±2° dịch chưa tới nửa điểm ảnh, không ai thấy. |
| Không lay râu theo gió | Râu phủ lên ngực và chân. Không có lớp râu riêng thì lay râu sẽ để lại hai lớp râu chồng nhau (bóng ma). |
| Nhịp sống đo bằng đồng hồ thật | Cảnh giới hạn bước thời gian ở 0,05 giây, nên máy dưới 20 khung/giây sẽ thở chậm lại. Quy Lão tự đo thời gian nên luôn đúng nhịp. |

Chưa làm vì thuộc Tương Ngộ hoặc Đồng Tu: lão thở cùng nhịp với người chơi khi Nhập định, và lão phản ứng khi người chơi chạm vào.

## Kiểm thử

- **Logic (Node):** `tests/sinh-tuc.test.js` 6/6 qua:
  - Pha phủ trọn 24 giờ.
  - Chu kỳ thở 4,5–12 giây và luôn đổi.
  - Đầu không giật, trừ lúc giật mình; mí không nhảy cóc.
  - Gà gật chỉ lúc tỉnh giấc và chạng vạng; khi ngủ đầu và mí đứng yên.
  - Xương nứt làm lão giật mình.
  - Cùng ngày thì cùng nhịp, khác ngày thì khác.
- **Bộ kiểm thử chung:** `npm test` 220/222. Hai bài lỗi vì thiếu gói `linkedom`, lỗi y hệt trên `c83cd6a`.
- **Trình duyệt:** `tools/quy-lao/kiem.py`:
  - Khung hình khoảng 83 ms, bằng nhau ở `?khac=3`, Quy Lão sống và Quy Lão bất động.
  - Vị trí trùng 3.1 ở bốn cỡ màn.
  - Giảm chuyển động thì Quy Lão đứng yên.
  - Chỉ dùng khóa dữ liệu mẫu; không lỗi trang.
- **Hồi quy MD3a.2:** `?khac=3` lệch 0 điểm ảnh so với `c83cd6a`.
- **Bản mở trực tiếp:** đăng lại cùng địa chỉ, mã băm khớp.
- **Video** (30 khung/giây, đồng hồ ảo; lịch sự kiện được tua để vài chục giây có đủ hành vi):
  - [1-sang](1-sang.mp4): tỉnh táo.
  - [2-trua](2-trua.mp4): phơi nắng.
  - [3-hoang-hon](3-hoang-hon.mp4): gà gật rồi giật mình tỉnh, lá đậu trên mai.
  - [4-dem](4-dem.mp4): ngủ, thở dài, đom đóm.
- **Ảnh:** [khung-dau-mi-tho](khung-dau-mi-tho.webp), [khach-ghe](khach-ghe.webp).
- **Chưa kiểm:** GPU và điện thoại thật; âm chuông trên thiết bị.

## Yêu cầu mỹ thuật cho ChatGPT

Đối chiếu trực tiếp QL-MASTER-01. Không đổi bản sắc. Ánh sáng trung tính khuếch tán, không phát sáng. Rộng ≥ 1200 px, alpha sạch, lề ≥ 5%. Góc máy ¾ nghiêng phải, cùng cỡ mai với Quan Sát. Ngọc bội ở sườn mai.

1. **An Miên v2 (theo người chơi):** thu cả đầu và bốn chân vào mai. Mai, hốc 701, rêu, dấu bói, chuông, ngọc và dây lụa vẫn nhìn thấy. Râu bạc có thể ló ra mép mai trước. Mai nằm sát đá, đường chạm đất gần ngang. Ghi kèm mép trái/phải của mai, đường chạm đất, đỉnh mai (px).
2. **Thu Mình (nên có):** dáng giữa Quan Sát và An Miên, đầu rụt một nửa, chân đang thu, cùng khung và cùng cỡ mai. Lúc chuyển giờ, cảnh sẽ chuyển dần qua ba dáng thay cho tan rồi hiện như hiện nay.
3. **Quan Sát tách lớp (cho giai đoạn sau):** cùng khung với Quan Sát hiện có, xuất các lớp:
   - Thân và mai, phần cổ bị đầu che được vẽ đủ.
   - Đầu, cổ và râu sau.
   - Râu trước.
   - Mắt nhắm (chỉ đổi vùng mắt).

   Đủ lớp này thì có thể làm râu lay theo gió, ngoảnh đầu sang bên và chớp mắt đẹp hơn khi xem gần.

Khi nhận An Miên v2, chỉ cần thay `assets/quy-lao/hien-hinh/an-mien.png` và đo lại `POSES['an-mien']` trong `ui/cot-dai/quy-lao/hien-hinh.js` (mai, đường chạm đất, dải nâng khi thở, các điểm khách đậu).

**Dừng tại mốc nghiệm thu Sinh Tức.**
