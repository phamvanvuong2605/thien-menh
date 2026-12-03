# Quy chuẩn mỹ thuật Thiên Mệnh

## Bảng màu và ánh sáng

| Vai trò | Màu chuẩn | Cách dùng |
| --- | --- | --- |
| Xanh đêm | `#0b1217` | Khung HUD, khoảng lùi giữa các màn hình |
| Mặt nền lam trầm | `#101c22` | Sổ tay, hộp thoại, chiến đấu |
| Ngọc bích | `#a5d4bc` | Thanh tiến độ, biểu tượng hoàn thành |
| Vàng cổ | `#e3c387` | Hành động chính, viền tuyển chọn, phần thưởng |
| Trắng bạc | `#f5f1e6` | Nội dung chính và tên nhân vật |
| Bạc xám | `#bfcac7` | Nhãn phụ; đặt trên mặt nền tối |

Tây Lĩnh dùng lớp rửa màu theo giờ địa phương. Bình minh và hoàng hôn hắt vàng ấm qua sương, ban ngày thiên về ngọc sáng, ban đêm chuyển sang lam bạc. Chữ trên ảnh luôn đứng trong vùng tối hoặc có bóng đổ. Chữ tối trên nút vàng dùng độ tương phản cao. Cấp phẩm còn được viết bằng chữ.

## Typography, biểu tượng và khung

Dùng Noto Serif với tập ký tự tiếng Việt cho địa danh, tên màn và tên vật phẩm; dùng sans hệ thống cho điều khiển, mô tả và số liệu. Bộ SVG điều hướng dùng lưới 24 × 24 và nét 1,45 px, gồm dấu triện, cổng làng, sổ, túi, bản đồ, hoa sen, ký lục và thanh điều chỉnh. Tài nguyên dùng minh họa tinh thể và linh diễm. Viền vàng mảnh chỉ nhấn cảnh chính, hành động chủ đạo và phần thưởng. Khung vật phẩm dùng họa tiết thoi, với xanh bạc riêng cho Linh phẩm.

## Chuyển động

- Cảnh gồm lớp thung lũng, ánh sáng, mây và sương, lữ khách, lá bay. Nền và lữ khách dịch khác tốc độ khi rê chuột. Chân lữ khách dùng làm gốc cho nhịp thở.
- Nút phản hồi nhanh. Chuyển màn và hộp thoại dùng 200–240 ms. Đòn Kiếm Khí dùng vệt sáng khoảng 440 ms.
- Phản hồi mục tiêu dùng vệt sáng tại dòng vừa hoàn thành và biểu tượng bay tới HUD. Tăng cấp giữ bảng hiệu khoảng 1,75 giây. Rương có hai trạng thái và chỉ trình bày phần thưởng đã ghi nhận.
- Chế độ đồ họa Nhẹ bỏ lá bay, parallax và các vòng lặp sương/ánh sáng. Giảm chuyển động hỗ trợ cả tùy chọn game và thiết lập hệ điều hành. Khi tab ẩn, hoạt ảnh môi trường và âm thanh dừng.

## Âm thanh

Các âm giao diện, thưởng, lên cấp và rương là tín hiệu tổng hợp. Nền thiên nhiên kết hợp tiếng ồn lọc và âm chim mô phỏng; nhạc dùng chuỗi nốt rải chậm. Âm thanh mặc định tắt và chỉ mở sau thao tác của người chơi.

## Bố cục màn hình chính 0.2.1

Phác thảo SVG của người dùng đặt các cụm HUD quanh rìa để giữ lối làng và lữ khách ở tâm hình. Góc trái gom hồ sơ, sinh mệnh và EXP. Tài nguyên cùng giờ địa phương nằm ở giữa mép trên. Góc phải đặt bản đồ nhỏ, bên dưới là danh sách mục tiêu hôm nay. Thanh chức năng nằm giữa mép dưới. Trên màn hình hẹp, mục tiêu chuyển xuống dưới nhân vật và thanh chức năng cuộn ngang khi cần.

Hình nền làng mới dành riêng cho màn chính. Lối lát đá giữa hình dẫn về quảng trường, với ánh đèn ấm trong kiến trúc trung cảnh và núi xa nhạt màu. Bản đồ nhỏ dùng lại tranh địa hình của bản đồ khu vực.

## Cảnh isometric 0.2.2

Ảnh tham khảo Tree of Savior gợi ý khoảng trống quảng trường và sự che khuất giữa nhân vật với công trình. AFK Journey gợi ý lối đi dẫn đến các điểm tương tác rõ ràng. Ragnarok Online gợi ý kích thước nhân vật so với kiến trúc, nền lát và ranh nước. Trong Thiên Mệnh, chân đổ bóng trên mặt đường, mỗi sprite đặt theo chân, mái và tán cây có thể che lữ khách khi đi phía sau. Ngôn ngữ màu tiếp tục dùng ngọc, vàng lồng đèn và bóng xanh. Tài sản của các game tham khảo chỉ dùng để quan sát bố cục.

Địa hình sinh từ vật liệu và chi tiết nhỏ; nhà, cây, đá và bảng nhiệm vụ có ảnh alpha riêng. Nhân vật Canvas khớp bộ phận theo trạng thái, gồm chân, đầu gối, tay, áo và đầu. Các trạng thái hiện có là nghỉ, đi/chạy, tương tác và thiền. Gợn nước, khói, đèn và hạt nhỏ tuân theo cấu hình đồ họa.

## Pre-rendered isometric 0.2.3

Concept gốc của dự án nằm tại `design/concepts/thon-khoi-nguyen.webp`. Hướng sáng từ trên trái, mái tối, cửa sổ và đèn lồng vàng ấm, nền đất rêu lạnh, suối xanh ngọc. Lấy sân đình làm điểm nhìn, dùng lối lát đá cong nối khu chợ, nhà, lò rèn, nơi tĩnh tu và cổng. Phong cảnh núi xa tiếp tục ra ngoài vùng va chạm và hòa với mép đất bằng lớp chuyển tiếp có sương.

Quy mô đứng của lữ khách là 81 đơn vị Canvas trước zoom, NPC khoảng 74, công trình giữ chân neo theo vị trí bản đồ. Nhân vật dùng ảnh alpha bán hiện thực và cùng nguồn hình giữa sprite nghỉ và chân dung HUD. Front ba phần tư có hai khung đi. Hướng sau có một góc nhìn riêng. Tư thế thiền được vẽ riêng theo ba ngoại hình. NPC giữ chân dung riêng theo nghề.

Nền được dựng từ vật liệu moss, stone, water và cliff. Hướng bóng chân và bóng chiếu trực tiếp cùng chếch xuống phải. Sương, khói bếp, gợn suối, cây và chấm sáng có mức tương phản thấp hơn nhân vật và lối đi. Nhãn địa điểm chỉ mở khi đến gần hoặc rê vào dấu tương tác.

## Ánh sáng và nhân vật 0.2.4

Bốn bảng ánh sáng đặt độ dài bóng, sắc nền, độ sáng đèn và màu tán sáng. Ban ngày nhấn làn đá và tán cây. Sương bình minh tập trung trên bờ nước. Hoàng hôn tăng bóng chiếu và ánh ấm trong cửa. Ban đêm dùng lam bạc trên mái cùng đèn vàng gắn theo tọa độ điểm phát. Ánh sáng cục bộ dùng vùng loang trên mặt đất và màu sáng trên phần thân nhân vật gần đèn. Bóng nhân vật có lõi tiếp xúc dưới chân và quầng tán hướng về phía dưới bên phải.

Đứng và bước dùng tỷ lệ 96–98 đơn vị Canvas. Mỗi chu kỳ bước gồm bốn tư thế gốc và bốn khung nội suy được kết xuất trước, neo theo thân dưới và chọn khung theo quãng đường di chuyển. Hiển thị hai góc trước/sau ba phần tư, có hướng trái và phải. Các atlas bước và chạy được tải theo ngoại hình đã chọn.

## Hoàn thiện 0.2.5

Linh Thụ Bạch Hoa dùng tán trắng ngà, lụa đỏ và rễ nâu đậm. Khi người chơi đứng sau tán, vật thể giảm độ đục để giữ đường nhìn tới lữ khách. Ánh ngọc tập trung sát nền và hoa rơi theo gió. Bộ HUD giữ viền kim loại mảnh cùng nền xanh tối. Vàng cổ dành cho hành động và viền, ngọc nhạt dành cho kinh nghiệm và linh lực. Ở chế độ ngắm cảnh, bố cục nhường vùng nhìn cho lòng thung lũng, ánh sáng và đường qua thôn.

## Lộ trình trang phục

| Cảnh giới định hướng | Ngôn ngữ tạo hình |
| --- | --- |
| Phàm Nhân | Lữ phục có đường viền, giày và đai giản dị. Ba diện mạo đã dùng trong làng. |
| Luyện Khí | Lam Ngọc Pháp Y chuyển màu vải sang lam ngọc và bạc, giữ gương mặt, nếp áo và nhịp bước. Đây là trang phục mở bằng thời gian tập trung. |
| Trúc Cơ | Chất liệu dày hơn ở vai, đường thêu sắc nét và phụ kiện có chức năng. |
| Kim Đan | Pháp y dệt hoa văn mạch linh lực, hiệu ứng ngắn quanh đường chỉ khi thiền. |
| Nguyên Anh | Một mô-típ gia huy theo từng diện mạo, pháp bảo và dải vải có nhịp động riêng. |
| Hóa Thần trở lên | Hình dáng và trang sức chủ đạo riêng, chỉ xuất hiện khi có đủ bộ tranh và tư thế. |

Hồ sơ dùng khung núi tối, sân đá và ánh sáng ngọc sau dáng 2D. Cảnh giới là định hướng mỹ thuật cho các bộ tương lai. Lam Ngọc Pháp Y là biến thể trang phục đang chơi được. Các bậc sau mới có định hướng trong tài liệu.

## Thanh Trúc Lâm 0.3.0

Bãi đất ấm mở giữa hàng trúc mát, suối ôm sườn trái, cây già chặn khối ở tiền cảnh và ánh sáng chéo từ tán cây. Camera dùng cùng ngôn ngữ 2.5D của làng. Lớp cây và đá xếp theo chân thực thể. Bóng tiếp xúc giữ nhân vật trên mặt đất, còn viền tối ở mép cảnh giảm nhiễu thị giác. HUD gọn ở mép sân, tên và thanh sinh mệnh quái nổi khi được chọn, báo đòn hoặc bị thương.

Tư thế chuẩn bị, vung, phóng kiếm khí, né, phòng thủ, trúng đòn và khuỵu gối là các hình vẽ riêng cho cả ba ngoại hình. Đổi màu phục trang Lam Ngọc Pháp Y theo nguyên tắc của tủ ngoại hình. Đòn chiến đấu dùng góc chéo trước có đối xứng trái phải và chung hình kiếm. Đi bộ giữ các atlas hướng trước và sau của Thôn Khởi Nguyên. Trạng thái thắng dùng tư thế tĩnh tọa có sẵn. Thân Thanh Lang thấp và dài, thân Trúc Lâm Yêu cao và rộng. Hình hiệu giao chiến ưu tiên vòng cảnh báo đỏ cam, vòng chọn màu vàng và linh lực màu ngọc.

Thiết lập Nhẹ bỏ lớp sương động và một số ánh sáng phụ. Giảm chuyển động tắt rung, hạt bay và trôi số sát thương. Vùng báo đòn, thanh sinh mệnh và đường bay kiếm khí luôn hiện.

## Võ học 0.3.1

Đánh thường có ba silhouette và nhịp riêng. Đòn kết thúc dùng vàng ấm, cung Lạc Diệp dùng ngọc sáng. Thiên Lôi có nhánh tím trắng đi từ trên xuống, Hàn Băng mọc tinh thể từ nền. Vòng xác định vùng nằm dưới diễn viên. Tàn ảnh dùng tư thế lướt thật. Chế độ nhẹ giữ vùng báo đòn, viền khiên, đường kiếm và tinh thể đại diện.

## Thanh Trúc Lâm 0.3.4a · Lối dạo

Bố cục cũ có một bãi đất rộng, phù hợp để đọc tín hiệu chiến đấu. Bố cục lối dạo mới dùng địa hình và màu sắc để phân biệt ba nhánh.

- **Bờ suối** dùng sắc ngọc lam lạnh, đá ẩm, rễ cổ thụ và cầu đá thấp. Những vệt phản chiếu nhẹ nằm trong lòng nước.
- **Di tích** có dốc, tường nền đổ thấp, rêu và vách tối, với một vùng sáng để đọc được hình bia.
- **Vạt linh thảo** dùng đốm nắng ấm, bụi trúc dày xen mảng thưa, ánh xanh dịu và một lớp sương thấp phía sau cây. Hõm Tĩnh Vân nằm sau đoạn uốn cuối.
- Các cụm trúc và đá có chiều sâu được xếp cùng nhân vật theo chân đế. Tán che lữ khách mờ đi khi nhân vật bước sau chúng. Thanh HUD dùng tông ngọc và viền vàng của làng. Chế độ nhẹ giảm hiệu ứng môi trường và chế độ giảm chuyển động dừng luồng hiệu ứng và làm camera theo thẳng.

## 0.3.5e · Chọn phương pháp làm hoạt ảnh

Blender 4.3.2 chạy được trong môi trường. Dự án hiện có atlas WebP theo ô và bộ tư thế phân hướng, chưa tìm thấy rig, mô hình ký kết quyền tái sử dụng hoặc nguồn nhân vật phân lớp. Vì vậy nguyên mẫu thử các khung vẽ riêng cùng neo chân và đồng hồ dùng chung. Chuyển xương 2D cần vẽ lại tay, thân, tóc và trang phục theo lớp. Kết xuất 3D khả thi về công cụ, nhưng cần dựng và duyệt rig theo đúng hai thiết kế hiện tại trước khi có thể so sánh chất lượng.

### Bãi thử Thanh Trúc Lâm

Giữ biên va chạm của bãi hiện tại làm hướng dẫn bố cục. Đường đất đi từ cửa nam lên giữa, rẽ theo bờ suối ở phía tây và ra khoảng rừng phía đông. Cỏ thấp, sỏi và lá rụng tạo mặt nền đi được, còn rễ lớn và thảm trúc tập trung quanh biên. Ánh sáng xiên từ trên trái giúp phân mảng đường, sương nhẹ đặt dọc bờ và rìa rừng.

Atlas cây đá được vẽ cùng ánh sáng với nền và đặt bằng các tọa độ va chạm sẵn có. Mỗi vật thể neo tại chân, đổ bóng theo mặt đất và được xếp lớp với nhân vật. Tán che nhân vật được hạ độ đục. Chế độ **Toàn cảnh** mở đủ đường, bờ nước, khoảng trống né và rìa rừng để đối chiếu trực quan.

## 0.3.5f · Tư thế và tiếp xúc mặt đất

Cảnh thử dùng địa hình 0.3.5e. Kích thước Thanh Vân, Thanh Lang và Trúc Lâm Yêu được căn theo cùng mặt đất. Đổi dáng đi và đứng có hòa hình ngắn, còn khung chạm lên trực tiếp để chủ động đọc đòn. Dấu bụi nhẹ phát theo nửa chu kỳ chân khi nhân vật thực sự bước. Bóng tiếp xúc ngắn, bóng tán lệch theo ánh sáng trên mặt bãi. Hiệu ứng lưỡi kiếm dùng vệt ngắn và không làm rung camera bãi thử.

Ba atlas nhìn chéo từ sau được tách theo neo chân. Hệ thống vẫn là sprite góc cố định. Khi hướng đánh nằm giữa các góc vẽ, phần mặt đất theo hướng thực, còn hình nhân vật dùng góc gần nhất.

## Thanh Trúc Lâm 0.4.0a · Khôi phục hình ảnh và tín hiệu

Giữ lớp nền dựng sẵn, neo chân, thứ tự theo độ sâu và atlas của bản chính trong Thử đạo. Nét sáng ở ô kỹ năng báo Kiếm Thế, nhãn xanh bạc báo Choáng Băng Lôi và cung vàng dưới chân báo đối thủ của Hộ Thể Phản Kích. Tín hiệu có hình và chữ riêng để vẫn đọc được ở chế độ giảm chuyển động.

## 0.4.1-G1c · Nhân vật Thanh Vân

Thanh Vân dùng mỹ thuật tiên hiệp phương Đông bán hiện thực. Ưu tiên tỷ lệ nam trưởng thành tự nhiên, gương mặt có chiều sâu, tóc dài cổ trang, vải nhiều lớp có chất liệu và độ rủ. Trường kiếm giữ tỷ lệ với người và đọc được tư thế nắm khi chém. Đối chiếu nguồn mới với Thanh Vân 2D trong cảnh Thanh Trúc Lâm, ở camera chơi và trong chuyển động.

Mẫu samurai chibi của Oedo TIME! phục vụ đối chứng rig, điều khiển, camera và trình kết xuất trong Xưởng. Tiêu chuẩn tài sản chính thức ưu tiên mẫu hoàn chỉnh có rig và vật liệu đồng bộ, cùng dáng người phù hợp với cảnh quan. [Đối chứng G1c và danh sách duyệt tài sản](toolchain/THANH_VAN_G1C.md)

## 0.4.1-GR · Mỹ thuật dẫn dắt công nghệ

Chốt Thanh Vân và Thanh Phong Kiếm Bào 0.4.1 làm chuẩn chính. Bổ sung tư thế dựa trên hình gốc, đối chiếu nhận diện ở camera chơi, và đặt nhịp vẽ theo hành động từ mô phỏng. Bãi Thanh Trúc Lâm giữ bố cục cũ. Dùng bóng chân, che khuất và lớp sáng dịu để nhân vật, quái và cảnh cùng đứng trên một mặt đất. Khi đối chiếu chuyển động, ưu tiên đọc tay cầm kiếm, trọng tâm, điểm chạm và dấu báo đòn trước trang sức hiệu ứng.

Canvas, Blender và WebGL có thể dùng theo nhu cầu. Phiên này chọn sprite dưới renderer 2.5D hiện có. Nhân vật, ánh sáng và thương hiệu hình ảnh dẫn dắt lựa chọn đó. [Mốc GR và đối chiếu](GRAPHICS_RENAISSANCE.md)

## Giáp Cốt Lục — định hướng dài hạn

Định hướng mỹ thuật dài hạn của Giáp Cốt Lục (Nguyên Cốt, Mệnh Ấn, Hành Văn, Chân Văn, Linh Văn, Hồn quang): [Giáp Cốt Lục — Thời gian khắc cốt](design/ma-dao/GIAP_COT_LUC_VISION.md).
