# ART_BIBLE — Chiều ở Vách Thợ

> **Phạm vi:** riêng lát cắt *Chiều ở Vách Thợ* của Vãn Thanh Cốc (GR02). Không thay [ART_DIRECTION.md](../../../ART_DIRECTION.md) của game. Không ghi đè các hồ sơ GR02 hay CR01.
> **Trạng thái:** đề xuất nghiên cứu, chờ chủ dự án nghiệm thu.
> **Bằng chứng:** ảnh trong `evidence/lab01/`. Phòng thử `labs/01-bo-cuc/` cho xem cả ba phương án, cảnh tách lớp và phép thử nheo mắt.
> **Lưu ý trung thực:** mọi hình trong phòng thử là **tài sản tạm vẽ bằng mã**. Chúng dùng để chốt bố cục, giá trị sáng tối, chiều sâu và nhịp ánh sáng, không phải chất lượng hoàn thiện. Tranh thật cần họa sĩ (xem [ASSET_MANIFEST.md](ASSET_MANIFEST.md)).

---

## 1. Một câu cho cả lát cắt

**Bên trái là khoảng không sáng sương, bên phải là vách đá tối đang bị khai. Con người đứng ở ranh giới giữa hai thứ ấy.**

Mọi lựa chọn mỹ thuật dưới đây đều phục vụ câu này: thung lũng giữ lại quá khứ, còn con người khai nó ra để sống.

## 2. Cấu trúc giá trị sáng tối (quyết định quan trọng nhất)

Chọn giá trị trước, màu sau. Ba mặt phẳng kế thừa nguyên tắc mà phân tích *Hollow Knight* chỉ ra: mặt giữa là nơi diễn ra trò chơi nên có tương phản mạnh nhất, còn nền và tiền cảnh lùi lại. Bản lát cắt này đảo một chiều: **nền sáng ở bên trái, nền tối ở bên phải**.

| Vùng | Giá trị | Ai đứng trước nó | Đọc thành |
| --- | --- | --- | --- |
| Khoảng không hố sụt (trái) | Sáng: sương, cột sáng | Lạc Nhi, các phiến đá mau | **Bóng tối in trên sáng** |
| Vách thợ cũ (phải) | Tối: đá ướt | Giàn tre, Bích Tử | Khối nặng, lịch sử |
| Mặt khai mới (sau lưng Thạch Tam) | **Sáng vừa**: đá vôi mới cắt | Thạch Tam | **Bóng tối in trên sáng vừa** |
| Tiền cảnh (mép dưới trái, trần trên phải) | Gần đen, mờ | — | Khung, chiều sâu |

**Số đo (phép thử nheo mắt: ảnh xám, nhòe 6 px):**

| Nhân vật | Chênh độ sáng với nền ở vòng 1 | Ở vòng 2 |
| --- | --- | --- |
| Lạc Nhi | 61/255 | 61/255 |
| Thạch Tam | **7/255** (gần như biến mất) | **35/255** |

Ở vòng 2 có thêm mảng đá khai mới sau lưng Thạch Tam. Đây không phải mẹo trình bày: đá vôi mới cắt *thật sự* sáng hơn đá cũ đã ố rêu, nên mảng sáng ấy còn kể được "anh đã làm ở đây nhiều tuần".

**MUST:** mọi nhân vật đạt chênh ít nhất 30/255 trong phép thử nheo mắt ở mọi giờ từ 14:00 đến 18:30.

## 3. Ba phương án bố cục

| | **A · Sân khấu ngang** | **B · Khung dọc tam viễn** | **C · 2.5D chéo** |
| --- | --- | --- | --- |
| Mô tả | Nhìn ngang, máy hơi cao. Thềm đá ở một phần năm dưới, vách và khoảng không phủ phần còn lại. | **Cùng thế giới, cùng các lớp với A**, chỉ đổi camera: khung hẹp và cao, thấy miệng sáng phía trên. | Phép chiếu đẳng cự như Thôn Khởi Nguyên (bản phác giá trị). |
| Ưu | Đọc được hướng âm (trái hoặc phải) khớp với vị trí âm thanh trong không gian. Parallax rõ. Giữ được chiều cao hố sụt. | Hợp màn hình điện thoại dọc. Đúng tinh thần tam viễn: ngước lên Thiên Khẩu, nhìn sâu vào sương. | Thống nhất với phép chiếu của game hiện tại. |
| Nhược | Trên điện thoại dọc phải cắt bớt khung. | Thấy ít nhân vật cùng lúc nên phải lia máy. | Mất chiều cao, mất cột sáng từ trên xuống, mất phần "khoảng không". Âm thanh trái và phải không còn khớp hướng nhìn. |
| Kết luận | **Đề xuất** cho màn ngang. | **Đề xuất** cho màn dọc. Đây là cùng một tài sản, nên không tốn thêm tranh. | **Không đề xuất** cho lát cắt này. Giữ làm câu hỏi mở Q-A1. |

**Quy tắc camera (MUST):** một thế giới, hai khung hình. Trên màn ngang, camera thấy 900 đơn vị chiều cao. Trên màn dọc, camera thấy 760 đơn vị chiều ngang và đặt tâm vào bãi đá mau. Xem [WORLD_LAYER_SPEC.md](WORLD_LAYER_SPEC.md), mục 4.

## 4. Tỷ lệ

- Thạch Tam đứng cao khoảng 176 đơn vị thế giới, bằng một phần năm chiều cao khung A. Lạc Nhi ngồi cao khoảng 110 đơn vị.
- Vách thợ cao gấp khoảng 6 lần người. Bích Tử rộng hơn một người dang tay. Nhỏ hơn mức đó thì không còn là "tảng đá quý", lớn hơn thì nuốt mất sân.
- Các phiến đá mau cao 46–118 đơn vị: nhỏ hơn người, vừa tầm tay một người ngồi.
- Tỷ lệ này gần với quy mô của Thôn Khởi Nguyên (lữ khách đứng 96–98 đơn vị Canvas ở zoom gốc). Khi tích hợp, chỉ cần một hệ số tỷ lệ chung.

## 5. Bảng màu

Kế thừa "Mực Đá" của GR02, nối với bảng màu chung của game:

| Vai trò | Mã | Ghi chú |
| --- | --- | --- |
| Đá ướt (tối nhất của cảnh) | `#192124` → `#2a3538` | Vách thợ cũ |
| Đá | `#3B4A4F` | Mặt phiến |
| Đá khai mới | `#9aa39b` ở 55 % | Chỉ quanh chỗ đang làm |
| Sương | `#D9D4C7` | Khoảng không |
| Rêu | `#8FA39B` | **Chỉ ở mép bậc và kẽ nứt.** Không rải khắp mặt đá: vòng 1 rải khắp và cảnh nhìn như bị mưa đốm. |
| Ánh vãn | `#C8A24A` (≈ vàng cổ `#e3c387` của game) | Viền sáng nhân vật lúc chiều tà, mống mắt Hợp Hưởng |
| Son cũ | `#6E2F2A` | Dây quấn Bích Tử, dấu triện trên bậc chuông, vết nứt |
| Da (bóng mực ấm) | `#3b2d25` | Giúp tay và mặt đọc được trên áo tối |
| Vải (bóng mực lạnh) | `#1a2023` | |
| Thép dụng cụ | `#7d8a8c` | **Đục và búa phải sáng hơn thân người**, nếu không nhịp gõ không đọc được |

## 6. Chất liệu đá

1. **Mảng lớn trước, chi tiết sau.** Đi theo thứ tự: bậc khai thác (khối chữ nhật, mặt trên đón sáng, cạnh đứng tối), rồi vân đá, rồi vết nứt.
2. **Dấu người và dấu trời phải khác nhau.** Dấu đục là những nét xiên đều nhau và *chỉ có ở chỗ đang khai*. Vân và nứt thì cong, ngẫu nhiên. Vòng 1 rải dấu đục khắp vách nên vách nhìn như tấm lưới.
3. **Đá ướt có một dải bóng nghiêng** theo hướng nguồn sáng ở trên trái. Vệt nước thấm chảy dọc.
4. **Minh thạch** (các phiến đá mau): mặt bóng hơn đá thường. Khi đang giữ tiếng, phiến ấm lên thành một quầng ánh vãn mờ (Luật Ấm). Không phát sáng như ngọc.

## 7. Sương, ánh sáng, bóng

- **Sương: hai dải.** Dải đáy (Vụ Để) dâng giữa khoảng không và thềm, trôi khoảng 5 đơn vị/giây. Dải gần trôi nhanh hơn (khoảng 9 đơn vị/giây), độ đục bằng nửa dải đáy. Không có dải sương nào che nhân vật.
- **Cột sáng từ Thiên Khẩu** đi chéo từ trên trái xuống. Chân cột dịch theo giờ: 15:00 rơi vào bãi đá mau, 17:30 leo lên mặt vách thợ. Màu đổi từ trắng ngà sang hổ phách sau 17:00. Cột "thở" rất chậm (biên độ 6 %, chu kỳ khoảng 20 giây).
- **Bụi chỉ hiện trong cột sáng** (hiệu ứng Tyndall). Bụi có mặt vì có nắng, không phải để làm cảnh bận rộn. Khi Hợp Hưởng thành, bụi bốc mạnh hơn một nhịp.
- **Bóng:** phiến đá có bóng tiếp xúc hình elip. **Nhân vật chưa có bóng tiếp xúc** (thiếu sót đã biết, sẽ sửa ở bản sản xuất): bóng lõi dưới chân và quầng tán về phía dưới phải, giống ART_DIRECTION 0.2.4.
- **Chiều tà:** phủ lớp soft-light hổ phách tăng dần từ 17:00, viền sáng nhân vật chuyển sang màu cam đồng.

## 8. Dấu vết lịch sử (kể bằng cảnh, không bằng chữ)

| Dấu vết | Kể điều gì | Có trong phòng thử |
| --- | --- | --- |
| Bậc thang làm từ mảnh chuông vỡ: mặt trong cong, khắc vòng đồng tâm, một chấm son | Vạn Hưởng Chung đã vỡ; người sống sót đem mảnh ra làm đường | Có |
| Dây vịn trên cọc gỗ dọc bậc | Đây là lối đi hằng ngày, không phải phế tích | Có |
| Mặt khai mới sáng màu sau lưng Thạch Tam | Anh làm ở đây đã nhiều tuần | Có |
| Hàng lỗ khoan tách đá thẳng hàng trên bậc cao | Nghề khai đá có từ lâu, và từng có cách tách khác | Có |
| Dây son cũ thắt ngang eo Bích Tử | Có người đã đánh dấu tảng này từ trước Thạch Tam | Có |
| Mạt đá dưới chân giàn | Việc đang diễn ra hôm nay | Có |
| Bốn dải vân song song trên khối K | Nhịp truyền đời không phải ngẫu nhiên (manh mối Hợp Hưởng) | Có |
| Ba lõm tai mòn dưới chân Lão Bích | Người xưa từng ngồi luyện Thính | Ngoài lát cắt |

## 9. Kiến trúc

- **Đê Ngữ Thôn:** nhà treo bám vách bên kia khoảng không. Sàn trên dầm chống chéo vào vách, mái vỏ cây dày nhiều lớp so le, cửa vàng ấm, thang dây nối các nhà. Nhà không có cửa sổ lớn, vì người thung lũng giữ tiếng.
- **Giàn tre của Thạch Tam:** cây chống nghiêng, dây buộc chéo ba vòng, sàn ván. Giàn là vật nặng nên **đứng yên**. Chỉ sợi dây thả từ sàn là đung đưa.

## 10. Nhân vật trong môi trường

- Phong cách hiện tại là **bóng mực có viền sáng**. Viền lệch về phía nguồn sáng (trên trái), mực đè lên. Phong cách này đọc tốt ở kích thước nhỏ và hợp hướng "Mực Đá". Đây là đề xuất, chưa phải quyết định (Q-A2): game hiện dùng sprite bán hiện thực.
- Ba chất liệu cơ thể (vải lạnh, da ấm, dụng cụ sáng) phải tách được ngay cả trong bóng mực.
- Nhân vật xa (tay sau, chân sau) tối hơn nhân vật gần một bậc.

## 11. Giao diện hòa vào thế giới

- Không có thanh chỉ số. Mống mắt (vòng co lại quanh phiến đang giữ tiếng) là nét đồng tâm mảnh màu ánh vãn.
- Phụ đề dùng Noto Serif nghiêng, đặt trên nền tối mờ, có mũi tên chỉ hướng.
- Nút **Nghe** là một vòng tròn 72 px ở góc dưới trái (với ngón cái). Khi Nghe, cảnh tối đi 50 % và mống mắt hiện rõ.

## 12. Những điều không làm

- Không rải chi tiết đều khắp: cảnh cần chỗ thở.
- Không phát sáng kiểu ngọc hay ma pháp cho minh thạch.
- Không mượn hoa văn, trang phục hay nghi lễ của dân tộc cụ thể nào (kế thừa lưu ý của GR02).
- Không dùng vòng đồng, đá lạnh hay "nghe bằng lòng bàn tay" của Quyển II *Bậc Thạch Vệ* (MUST trong CR01).

## Nguồn tham khảo

- Phân tích ba mặt phẳng và độ tương phản mặt giữa của *Hollow Knight*: [The Art of Hollow Knight](https://medium.com/3d-environmental-art/the-art-of-hollow-knight-f4c05dda3882); [PC Gamer](https://www.pcgamer.com/hollow-knights-charming-art-sets-the-bar-for-hand-drawn-games).
- Tam viễn của Quách Hi: kế thừa từ báo cáo GR02.
