# Tầm nhìn Thiên Mệnh

> **Chủ dự án nghiệm thu ngày 09/12/2026.** Các mục *Đang phát triển* và *Câu hỏi mở* vẫn chờ quyết định riêng. Tầm nhìn ban đầu được lưu tại [docs/history/GAME_VISION_0.3.3.md](docs/history/GAME_VISION_0.3.3.md).

## Cách dùng tài liệu này

Phần này dành cho mọi người và mọi trợ lý AI tham gia phát triển Thiên Mệnh. Nó quy định cách đọc và sử dụng tài liệu. Nó không thuộc tầm nhìn sản phẩm.

**Tầm nhìn không phải là giấy phép triển khai.**

- Đây là la bàn định hướng dài hạn. Tài liệu không phải đặc tả kỹ thuật, không phải danh sách tính năng của phiên bản nào, và không phải danh sách yêu cầu chờ thực hiện.
- Không được tự động chuyển bất kỳ đoạn nào trong tài liệu thành thay đổi cơ chế, chỉ số, bản lưu, cân bằng hay tài sản.
- Mọi thay đổi cơ chế và mọi quyết định sản phẩm quan trọng đều cần chủ dự án phê duyệt, dù đề xuất đến từ Claude, Gemini, ChatGPT hay bất kỳ trợ lý nào khác.
- AI tham gia dự án không tự trả lời các **câu hỏi mở**. Khi một công việc chạm tới câu hỏi mở, AI ghi lại đề xuất kèm lý do rồi chờ chủ dự án quyết định.
- Chỉ chủ dự án có quyền chuyển một nội dung sang trạng thái *Đã thống nhất*.

**Quyền sáng tạo của AI** *(chủ dự án quyết định ngày 09/12/2026)*

- Khi được giao việc, AI được tự do nghiên cứu, sáng tác, phản biện và bác bỏ giả định, kể cả sáng tác lai lịch, tính cách và lời thoại nhân vật. Tinh thần này kế thừa nguyên tắc "trao quyền sáng tạo" của [bàn giao nghiên cứu](https://github.com/phamvanvuong2605/thien-menh/blob/docs/thien-menh-research-handover/design/research/THIEN_MENH_HANDOVER.md).
- Mọi sáng tác của AI là **đề xuất**. Sáng tác chỉ trở thành chính thức khi chủ dự án duyệt.
- Khi sáng tạo, AI chủ động đưa ra hình tượng và câu chuyện trọn vẹn thay vì chờ chủ dự án mô tả từng chi tiết; chủ dự án nhận xét ở tầm cảm nhận và giá trị. Xem *Kim chỉ nam sáng tạo* ở mục 1.

**Quan hệ với các tài liệu khác** *(chủ dự án quyết định ngày 09/12/2026)*

- GAME_VISION.md là **tầm nhìn chung của toàn dự án** và đứng cao nhất về **định hướng**.
- [THIEN_MENH_HANDOVER.md](https://github.com/phamvanvuong2605/thien-menh/blob/docs/thien-menh-research-handover/design/research/THIEN_MENH_HANDOVER.md) (PR #27) và các tài liệu nghiên cứu Cốt đạo là bộ nhớ thiết kế riêng của tuyến Cốt đạo, và phải nhất quán với tài liệu này. Khi có mâu thuẫn về định hướng, theo GAME_VISION.md và ghi mâu thuẫn đó lại.
- GAME_VISION.md **không ghi đè sự thật và kết quả nghiệm thu**. Các kết quả chủ dự án đã chấm (Tốt, Khá, Chưa đạt), các tài sản đã nghiệm thu phải bảo toàn và các quyết định tạm gác được ghi trong bàn giao nghiên cứu vẫn giữ nguyên giá trị.

**Ba mức độ trong tài liệu**

- **Đã thống nhất**: nguyên tắc chủ dự án đã đồng ý.
- **Đang phát triển**: hướng đi đang được tìm hiểu, chưa phải quyết định.
- **Câu hỏi mở**: chưa có kết luận.

## 1. Bản chất và triết lý

**Đã thống nhất**

- Thiên Mệnh là Life RPG tiên hiệp trên Web. Hành trình trong game bắt nguồn từ những việc người chơi tự chọn và thực sự làm ngoài đời.
- Thứ làm nên Thiên Mệnh là **cây cầu** giữa đời thực và nhân vật. Riêng phần quản lý mục tiêu hay riêng thế giới tiên hiệp đều chưa đủ.

**Hai bài kiểm tra bắt buộc** *(chủ dự án quyết định ngày 09/12/2026)*

Thiên Mệnh phải vượt qua cả hai bài. Không bài nào đứng trên bài nào.

1. **Game đáng chơi ngay cả khi người chơi không ghi thêm gì.** Thế giới tu tiên phải tự hấp dẫn bằng mỹ thuật, không gian, âm thanh, chiến đấu, cơ duyên và lựa chọn có hệ quả. Thiên Mệnh không phải ứng dụng quản lý công việc được khoác thuật ngữ tu tiên. Bài này kế thừa từ [bàn giao nghiên cứu](https://github.com/phamvanvuong2605/thien-menh/blob/docs/thien-menh-research-handover/design/research/THIEN_MENH_HANDOVER.md).
2. **Khi người chơi có ghi, cây cầu sang đời thực tạo ra giá trị thật.** Mục tiêu, nỗ lực và thời gian tập trung phải để lại dấu ấn có ý nghĩa trong hành trình, và phải hữu ích cho chính đời thực của người chơi. Cây cầu không được thu nhỏ thành bảng điểm năng suất.

- Nguyên tắc dẫn đường: **Đừng chỉ khiến người chơi mạnh hơn. Hãy khiến hành trình của họ trở nên đáng nhớ hơn.**

**Kim chỉ nam sáng tạo** *(chủ dự án quyết định ngày 09/12/2026)*

> Chúng ta không sáng tạo Thiên Mệnh chỉ để kể những câu chuyện mà mình đã biết. Chúng ta sáng tạo một thế giới đủ rộng lớn để trong quá trình khám phá nó, chính chúng ta cũng tìm thấy những con người, đạo lý và câu chuyện mà trước đây chưa từng tưởng tượng tới.

- Thiên Mệnh không phải thế giới được tạo ra để minh họa tư tưởng của người sáng tạo. Đó là một thế giới có bản sắc, quy luật và sức sống riêng.
- Chủ dự án định hướng thế giới và quyết định điều gì xứng đáng tồn tại trong Thiên Mệnh. Người sáng tạo (gồm các AI được giao việc) chịu trách nhiệm tìm ra nhân vật và câu chuyện: con người ấy là ai, điều gì tạo nên họ, khuyết điểm, mâu thuẫn, cách họ nhìn thế giới, kể cả những ý vượt ngoài hình dung ban đầu.
- Các nguyên tắc trong tài liệu này giúp điều chỉnh một ý tưởng hay, không dùng để ngăn ý tưởng ấy xuất hiện ngay từ đầu.

**Tự do trong hành trình**

- Người chơi tự chọn nhịp hành trình. Họ có thể đi nhanh, đi chậm, dừng lại hoặc rời đi một thời gian.
- Dừng lại và quay về không phải là thất bại. Game không trừng phạt sự vắng mặt, không làm người chơi thấy có lỗi, và không biến việc quay lại thành món nợ phải trả.
- Thế giới không đứng im chờ người chơi, nhưng cũng không bỏ rơi họ. Khi người chơi trở lại, câu chuyện vẫn có thể tiếp nối từ những gì đã thực sự xảy ra.

**Đang phát triển**

- Những ngày đầu, Thiên Mệnh thôi thúc người chơi hoàn thành mục tiêu vì mỗi bước ngoài đời mở ra điều gì đó trong thế giới. Về sau, phần thế giới RPG phát triển nhanh hơn cây cầu nối nó với đời thực. Hướng đi hiện tại là khôi phục cảm giác ban đầu ấy. Đích đến là lý do khiến người chơi từng hào hứng, chứ không phải quay lại một phiên bản cũ.

## 2. La bàn sản phẩm và bốn giá trị trải nghiệm

**Đã thống nhất** *(chủ dự án quyết định ngày 09/12/2026)*

### La bàn sản phẩm: Thú vị — Hữu ích — Có chiều sâu

Đây là ba giá trị bất biến của Thiên Mệnh, kế thừa từ [bàn giao nghiên cứu](https://github.com/phamvanvuong2605/thien-menh/blob/docs/thien-menh-research-handover/design/research/THIEN_MENH_HANDOVER.md) (PR #27). Ba giá trị này là thước đo của chính sản phẩm: Thiên Mệnh có thú vị không, có hữu ích cho đời thực của người chơi không, có chiều sâu không.

### Bốn giá trị trải nghiệm

Bốn giá trị dưới đây mô tả **điều người chơi nhận được** trên hành trình. Chúng nằm dưới la bàn sản phẩm và không thay thế nó. Bốn giá trị ngang hàng với nhau: không giá trị nào là phương tiện để đạt giá trị khác, và không giá trị nào là phần trang trí thêm.

| Giá trị | Ý nghĩa | Người chơi nhận được |
| --- | --- | --- |
| **Trưởng thành** | Nỗ lực ngoài đời được phản ánh qua sự thay đổi của nhân vật. | Cảm nhận rằng thời gian và công sức mình bỏ ra có ý nghĩa. |
| **Khám phá** | Thế giới luôn còn địa điểm, con người và câu chuyện chưa biết. | Sự tò mò về điều đang chờ phía trước. |
| **Đồng hành** | Có những nhân vật đáng nhớ và mối quan hệ, nên người chơi không đơn độc. | Một thế giới có sự sống và cảm xúc. |
| **Chiêm nghiệm** | Có những khoảng lặng để nhìn lại điều đã trải qua, những lựa chọn đã đưa ra và điều mình thực sự mong muốn. | Chiều sâu và ý nghĩa riêng của hành trình. |

- Mỗi giá trị đều có thể là lý do để người chơi mở Thiên Mệnh, và đều có thể là điều họ còn nhớ rất lâu sau đó.
- Bốn giá trị đan vào nhau: một cuộc hội ngộ có thể vừa là khám phá vừa là đồng hành; một bước trưởng thành có thể mở ra khoảnh khắc chiêm nghiệm. Nhưng mỗi giá trị vẫn đứng được một mình. Một trải nghiệm chỉ phục vụ chiêm nghiệm đã là trải nghiệm đầy đủ.

## 3. Đời thực và thế giới trò chơi

**Đã thống nhất**

- Đời thực là nguồn gốc quan trọng của sự trưởng thành nhân vật. Mục tiêu, nỗ lực và thời gian tập trung là thứ nuôi nhân vật.
- Chiến đấu là nơi **thể hiện** sức mạnh. Nó không phải cửa ải bắt buộc duy nhất để tiến bộ.
- Thế giới RPG (chiến đấu, trang bị, võ học, kỳ ngộ) phục vụ hành trình trưởng thành, không phát triển thành những hệ thống độc lập cạnh tranh với Nhân sinh.
- Cần giảm độ phức tạp mà người chơi phải ghi nhớ nhưng không nhận lại giá trị tương xứng. Không giảm số hệ thống chỉ vì chúng nhiều.
- Giữ nguyên, đóng băng và loại bỏ là ba quyết định khác nhau. Một hệ thống chưa phát triển tiếp vẫn có thể đang có giá trị.

**Thứ tự phát triển** *(chủ dự án quyết định ngày 09/12/2026)*

- Chiến đấu **không bị đóng băng**. Mọi tuyến chiến đấu, gồm Kiếm, Pháp, Thể, ải theo lượt và Cốt đạo chiến đấu, vẫn là một phần của Thiên Mệnh và sẽ tiếp tục được phát triển.
- Trước khi tiếp tục phát triển chiến đấu, cần **hoàn thiện các mặt Nhân sinh và cốt truyện** của Thiên Mệnh.

**Đang phát triển**

- Mục tiêu nên mở ra điều gì đó đáng tò mò trong thế giới, chứ không chỉ cộng điểm. Có một nguy cơ cần tránh: biến Thiên Mệnh thành ứng dụng quản lý mục tiêu được trang trí bằng phần thưởng tiên hiệp. Khi người chơi nhìn ra công thức (ví dụ "7 ngày liên tiếp thì có kỳ ngộ"), họ sẽ làm việc chỉ để lấy thưởng.

| Thường gặp | Thiên Mệnh hướng tới |
| --- | --- |
| Hoàn thành mục tiêu để nhận EXP | Hoàn thành mục tiêu để trưởng thành |
| Đạt đủ điểm để mở khóa | Nỗ lực tạo điều kiện cho cơ duyên |
| Đăng nhập để nhận thưởng | Quay lại để tiếp tục một hành trình |
| Làm nhiệm vụ để mạnh hơn | Thấy sự thay đổi của chính mình qua nhân vật |

**Câu hỏi mở**

- Thành quả ngoài đời nên nối với tiến trình cảnh giới bằng cách nào? Hiện các bậc Hậu kỳ và Viên mãn của Luyện Khí yêu cầu võ học Tiểu thành, mà thuần thục lại đến từ chiến đấu.
- Về lâu dài, chiến đấu theo lượt và chiến đấu thời gian thực giữ vai trò gì? Chưa có quyết định giữ hay bỏ hệ nào.

## 4. Tu luyện thân và tu luyện tâm

**Đã thống nhất**

- Trong tinh thần tiên hiệp, tu luyện không chỉ là tích lũy linh lực, nâng cảnh giới hay học võ học. Đó còn là quá trình nhận thức, rèn tâm tính, đối diện giới hạn của bản thân và tìm con đường mình muốn theo.
- **Tu luyện thân** thuộc về nhân vật và có thể đo đếm: năng lực, cảnh giới, võ học, thành quả.
- **Tu luyện tâm** thuộc về người chơi và không phải là một hệ thống chỉ số. Game tạo điều kiện cho nó qua câu chuyện, câu hỏi, lựa chọn và khoảng lặng, nhưng không đo lường nó.
- Game và AI **không bao giờ tự xác nhận** rằng người chơi đã trưởng thành, đã giác ngộ hay đã thay đổi về mặt nội tâm. Không có thanh tiến độ của tâm, không có điểm số giác ngộ, không có lời phán "ngươi đã hiểu ra".
- Những gì game ghi nhận chỉ là sự kiện: người chơi đã đọc một câu chuyện, đã chọn một lời cảm ngộ, đã dừng lại ở một nơi. Ý nghĩa của sự kiện đó với người chơi do chính họ tự hiểu.
- Sự tự hiểu nằm **hoàn toàn ngoài cơ chế** của game *(chủ dự án quyết định ngày 09/12/2026)*: không tạo sức mạnh, không mở khả năng, không thành dấu do game tự sinh. Các hướng nghiên cứu xem sự tự hiểu là một nguồn sức mạnh (Chân Văn "biến hiểu mình thành tu vi", "Nghiệm → Nhãn quan" ở Lab01) không được đưa vào tầm nhìn. Lời người chơi tự khắc vẫn được lưu và trình bày lại theo mục 5.

**Đang phát triển**

Đây là mô hình tư duy, chưa phải thiết kế cơ chế:

```
Đời thực: Mục tiêu · Nỗ lực · Tập trung · Trải nghiệm
                         ↓
                Những nỗ lực được ghi nhận
                ↙                      ↘
  Tu luyện thân                     Tu luyện tâm
  Năng lực, cảnh giới,              Cảm ngộ, lựa chọn,
  võ học, thành quả                 chiêm nghiệm, nhận thức
  (nhân vật, đo được)               (người chơi, không đo)
                ↘                      ↙
  Thế giới: Kỳ ngộ · Nhân duyên · Truyền thừa · Câu chuyện chưa khám phá
                         ↓
  Thấu hiểu bản thân: nhìn lại, nhận ra thay đổi, chọn bước tiếp theo
```

- Tu luyện thân và tu luyện tâm bổ trợ nhau, để không phải mọi tiến trình đều phụ thuộc vào chiến đấu.
- Game hiện có hai yếu tố gần với tu luyện tâm: lời cảm ngộ lúc Ngộ Linh (Sức mạnh, Tri thức, Tự do, Hòa hợp) và chỉ số Tâm cảnh. Tâm cảnh hiện là chỉ số của nhân vật, góp tối đa 18 tu vi. Vai trò của chỉ số này cần được nghiên cứu trong mối liên hệ với các nguyên tắc ở trên. Tài liệu không mặc định Tâm cảnh phải được giữ nguyên, thay đổi hay loại bỏ.

**Câu hỏi mở**

- Tu luyện tâm hiện diện trong game qua những hình thức nào?
- Tâm cảnh hiện đang mang lại trải nghiệm gì cho người chơi, và vai trò của nó liên quan thế nào tới tu luyện tâm?

## 5. Kể chuyện, chiêm nghiệm và ký ức thế giới

### Phần thưởng và ký ức

**Đã thống nhất**

- Một trải nghiệm kể chuyện có thể thành công mà không cần phần thưởng chỉ số. Một cuộc trò chuyện người chơi nhớ rất lâu là kết quả có giá trị.
- **Phần thưởng** là thứ người chơi *sở hữu*: EXP, vật phẩm, kỹ năng, cảnh giới. **Ký ức** là thứ người chơi *đã trải qua* và thế giới cùng ghi nhớ: một cuộc gặp, một lựa chọn, một lời hứa, một câu chuyện được kể.
- Không có phần thưởng không có nghĩa là không để lại dấu vết. Một cuộc gặp không trao gì vẫn có thể là sự kiện quan trọng, được Thiên Địa Ký và mối quan hệ NPC lưu giữ, tiếp nối.

**Ý nghĩa của sự tiếp nối**

- Khi thế giới nhớ, người chơi biết rằng khoảnh khắc mình dừng lại là có thật và có hệ quả. Nếu không có sự tiếp nối, một cuộc trò chuyện dễ trôi qua như một hộp thoại bị bỏ qua.
- Một câu chuyện có thể chỉ xuất hiện một lần, nhưng hệ quả kể chuyện của nó có thể được nhắc lại về sau: một NPC nhắc tới, một nơi cũ đổi khác, một câu hỏi được hỏi lại.
- Sự tiếp nối làm cho hành trình thành một câu chuyện liền mạch thay vì một chuỗi phần thưởng rời rạc.

**Nguồn gốc của ký ức**

- Ký ức thế giới chỉ được hình thành từ **sự kiện thực sự đã xảy ra** trong hành trình: một lựa chọn đã ghi, một cuộc gặp đã diễn ra, một mục tiêu đã được ghi nhận.
- Thế giới không bịa ra quá khứ người chơi chưa trải qua, và không gán cho người chơi cảm xúc hay ý nghĩ họ chưa bày tỏ.
- Thế giới ghi nhớ **sự kiện**, không tự đọc hay suy diễn **suy nghĩ**. Một NPC có thể nhớ rằng người chơi đã nghe câu chuyện bên hồ, nhưng không "biết" người chơi đã nghĩ gì về nó.

**Lời người chơi chủ động khắc** *(chủ dự án quyết định ngày 09/12/2026)*

- Lời người chơi chủ động viết để thế giới giữ (ví dụ ý định, dự liệu, lời tự giải trong Cốt tu) được coi là **sự kiện**. Game được lưu những lời này và đưa lại cho **chính người chơi** xem, kể cả tự đưa trở lại theo nhịp thời gian.
- Game không đọc nghĩa, không đánh giá, không suy diễn những lời ấy. Lời của người chơi chỉ được trình bày lại, không được diễn giải thay người chơi.
- Nhật ký cá nhân tách biệt hoàn toàn với lời khắc. Game không đụng tới nhật ký.
- Người chơi luôn có quyền xóa từng lời đã khắc và xuất toàn bộ dữ liệu của mình.
- Nguyên tắc "mỗi hiệu ứng hoặc chỉ số mới cần có công dụng thấy được khi chơi" trong [PROJECT_RULES.md](PROJECT_RULES.md) áp dụng cho cơ chế. Trải nghiệm kể chuyện và ký ức không cần chứng minh giá trị bằng chỉ số, và không được "tối ưu" thành nơi phát thưởng.

### Nhân vật và lời khuyên

**Đã thống nhất**

- Không phải cuộc gặp NPC nào cũng mang tính triết lý. Thế giới Thiên Mệnh có thợ rèn lo việc rèn, thương nhân lo việc buôn, người giữ nước lo dòng nước. Phần lớn cuộc gặp là đời sống, công việc, chuyện làng, chuyện đường.
- Thế giới không phải tập hợp những nhân vật chuyên đưa lời khuyên. Những cuộc gặp gợi suy ngẫm có giá trị chính vì chúng hiếm và đến đúng lúc.
**Giọng nói của NPC** *(chủ dự án quyết định ngày 09/12/2026)*

- Nguyên tắc chung cho mọi NPC: **không nói thay người chơi và không áp đặt bài học.**
- Khi NPC chạm tới chiêm nghiệm, kể chuyện và đặt câu hỏi là cách làm được khuyến khích.
- Mỗi NPC mang bản sắc riêng và có thể có luật giọng nói riêng. Ví dụ, Vô Danh Lão Nhân kể chuyện đời mình mà không hỏi người chơi; Quy Lão nói rất ít, chủ yếu ra dấu, và đang được nghiên cứu luật chỉ nói *từng, đang, nếu*.

### Mô hình chiêm nghiệm kết hợp

**Đã thống nhất**

Thiên Mệnh kết hợp hai kiểu chiêm nghiệm: người chơi tự nhìn lại mình, và thế giới giúp người chơi thấy những góc nhìn khác qua câu chuyện và hội ngộ. Mô hình gồm ba bước:

1. **Thế giới mở lời** bằng một câu chuyện hoặc một câu hỏi.
2. **Người chơi tự chiêm nghiệm** trong không gian riêng của mình, hoặc chọn im lặng.
3. **Game chỉ ghi nhớ sự kiện đã xảy ra**, kể cả lời người chơi chủ động khắc. Game không ghi lại hay suy diễn những suy nghĩ người chơi không viết ra.

**Đang phát triển**

- Những lúc chững lại hay vắng mặt cũng có thể trở thành một phần của câu chuyện thay vì bị im lặng bỏ qua, trong giới hạn ở mục 7.

**Câu hỏi mở về cách triển khai mô hình**

- Không gian riêng để người chơi chiêm nghiệm có hình thức nào, và có liên quan tới nhật ký cá nhân hiện có không?
- Thế giới mở lời vào những thời điểm nào để tự nhiên, không thành công thức máy móc?
- Sự kiện chiêm nghiệm được ghi nhớ ở đâu và ở mức độ nào (Thiên Địa Ký, ký ức NPC, hay cả hai)?
- Quyền im lặng được thể hiện thế nào trong luồng trải nghiệm để người chơi thấy rõ mình có thể bỏ qua?
- Kỳ ngộ và hội ngộ nói chung xuất hiện theo điều kiện nào?
- Ký ức NPC tiếp nối ở mức độ nào và dưới hình thức nào?

## 6. Nhân vật: Tạ Vân, Vô Danh Lão Nhân và Quy Lão

**Đã có trong game**

- **Tạ Vân**: tu sĩ du phương, ít nói, giữ cuốn sổ bản đồ sờn gáy và vẽ lại lối nước cũ. Người chơi gặp ông bị thương ở bờ suối Thanh Trúc Lâm. Tùy lựa chọn, ông có thể về nghỉ gần Linh Thụ Bạch Hoa, với các mức Sơ giao, Quen biết, Thiện hữu ([RELATIONSHIP_DESIGN.md](RELATIONSHIP_DESIGN.md), [WORLD_LORE.md](WORLD_LORE.md)). Nguồn gốc và vai trò về sau của bản đồ thuộc lộ trình.

**Đang phát triển** *(nguyên mẫu và nghiên cứu, chưa nghiệm thu, chưa có trong bản chính)*

- **Vô Danh Lão Nhân** trong **Tiểu Duyên** ([PR #30](https://github.com/phamvanvuong2605/thien-menh/pull/30), nhánh `exp/td1-tieu-duyen`). Các buổi thảo luận trước gọi ông là "Lão Ông" *(chủ dự án xác nhận ngày 09/12/2026)*. Người chơi ghé Thính Vũ Đình và chọn tự do một trong ba cuộc hội ngộ: chén trà chờ người bạn cũ, ván cờ còn dang dở, biển xưa dưới chân núi. Ông kể chuyện đời mình, người chơi chọn cách đáp, mỗi cách đáp có lời đáp lại riêng. Người chơi cáo từ được bất cứ lúc nào. Nguyên mẫu đang chờ tranh gốc Thính Vũ Đình để nghiệm thu mỹ thuật.
  - Hình ảnh tham khảo từ thảo luận ngày 08/12: một lão nhân bên hồ kể về người dành nhiều năm theo đuổi một thanh kiếm, để cuối cùng nhận ra điều mình tìm không nằm ở thanh kiếm. Đây là ví dụ minh họa tinh thần, không phải nội dung đã có.
- **Quy Lão** (Thương Ngân Cổ Quy): linh quy cổ ở hồ Cốt Đài, "người giữ dấu thời gian", là người đồng hành chứ không phải giám khảo. Hướng tạo hình và nguyên bản định danh QL-MASTER-01 đã được duyệt ở cấp nghiên cứu ([bàn giao Art Lab 01](https://github.com/phamvanvuong2605/thien-menh/blob/claude/art-lab01-hien-hinh/assets/quy-lao/originals/BAN_GIAO.md)). Lai lịch (bảy trăm lần nung, hốc 701) và luật lời thoại đang nghiên cứu ([QUY_LAO_KHONG_NOI_SE.md](https://github.com/phamvanvuong2605/thien-menh/blob/docs/md3-chiem-cot-research/design/research/md3-chiem-cot/QUY_LAO_KHONG_NOI_SE.md)). Phần Quy Lão và lời dẫn trong nguyên mẫu Cốt Đài Ngộ Đạo được chấm Chưa đạt.
- Các nhân vật này cần được phát triển qua quá trình sáng tạo riêng, không điền vội cho đủ cấu trúc tài liệu.

**Câu hỏi mở**

- Quan hệ giữa Tạ Vân, Vô Danh Lão Nhân và Quy Lão là gì? Họ sống chung một thế giới, gặp nhau, hay thuộc những tuyến riêng?
- Tiểu Duyên là tên của nhân vật, của nơi chốn, hay của một loại trải nghiệm hội ngộ có thể có nhiều nhân vật?

## 7. Quyền riêng tư, quyền im lặng và giới hạn cá nhân hóa

**Đã thống nhất**

**Nhật ký và nội dung riêng tư**

- Nhật ký cá nhân thuộc về người chơi. Game **tuyệt đối không** đọc, đánh giá hoặc suy diễn nội dung nhật ký.
- Thiên Cơ không coi nhận định của mình là chân lý về người chơi. Mọi hiểu biết là giả thuyết có căn cứ, người chơi xem, phản biện, sửa hoặc xóa được (xem *Nhận thức của Thiên Cơ* bên dưới).

**Quyền im lặng**

- Người chơi có quyền im lặng: bỏ qua, không trả lời, rời cuộc trò chuyện. Lựa chọn đó không bị phạt, và game không ghi gì thay cho điều người chơi đã chọn không viết.

**Quyền với dữ liệu**

- Người chơi có quyền xem, xóa và xuất dữ liệu của mình, gồm cả từng lời đã khắc.
- Không đưa mục tiêu, lời khắc hay nhật ký cá nhân của người chơi lên GitHub hoặc chia sẻ mặc định.

**Nhận thức của Thiên Cơ** *(mở rộng ngày 17/12/2026, chủ dự án duyệt; thay cho mục "Giới hạn cá nhân hóa" cũ)*

- Thiên Cơ **được hình thành nhận định** về con người, hoàn cảnh, thiên hướng, khát vọng và khả năng phát triển của người chơi, từ **dữ liệu người chơi cho phép** và điều người chơi tự nói.
- Mỗi nhận định là một **giả thuyết**: có căn cứ trỏ tới dữ liệu cụ thể, có độ tin, có điều kiện để bị bác (dự đoán kiểm chứng được), và có trạng thái do người chơi kiểm soát (xác nhận, bác, "tôi đã thay đổi", quên). Thiên Cơ không trình bày nhận định như chân lý bất biến, và không coi dự báo là định mệnh chắc chắn.
- **Khát vọng** của người chơi do người chơi xác nhận. Thiên Cơ có thể nêu một khả năng ("có vẻ…") và hỏi, nhưng không tuyên bố thay người chơi họ muốn gì.
- Với **cảm xúc, động cơ, sức khỏe**: Thiên Cơ không chẩn đoán. Khi những điều này có thể là nguyên nhân, Thiên Cơ hỏi, hoặc nêu như một khả năng để người chơi tự xác nhận; không đưa vào lời phán xét. Ví dụ, game biết người chơi vắng mặt mười bốn ngày, nhưng không kết luận họ chán nản hay lười biếng.
- Thiên Cơ phải **biết giới hạn của chính mình**: nói rõ khi dữ liệu mỏng, khi cách giúp hiện tại không còn đủ, và theo dõi chính độ đúng của các dự đoán đã đưa ra.
- Sự giúp đỡ cần thiết **không bị khóa sau truyện, kỳ ngộ hay nghi thức**. Thay đổi dữ liệu và kế hoạch quan trọng chỉ diễn ra khi người chơi chọn, và hoàn tác được.
- Chỉ dùng dữ liệu cần cho mục đích đã nói. Không đọc nhật ký cá nhân, không đưa dữ liệu ra ngoài máy khi người chơi chưa cho phép.

## 8. Bốn câu hỏi suy xét tính năng mới

**Đã thống nhất**

Khi cân nhắc một tính năng mới, hãy suy nghĩ qua bốn câu hỏi:

1. Nó có giúp người chơi nhận ra sự trưởng thành của bản thân không? *(Trưởng thành)*
2. Nó có tạo ra điều gì đáng tò mò trong thế giới Thiên Mệnh không? *(Khám phá)*
3. Nó có làm sâu thêm sự gắn bó với nhân vật hoặc thế giới không? *(Đồng hành)*
4. Nó có mở ra cơ hội để người chơi suy ngẫm về chính mình không? *(Chiêm nghiệm)*

- Đây là **công cụ suy xét**, không phải hệ thống chấm điểm và không phải điều kiện bắt buộc. Không đếm số câu "có" để quyết định.
- Một tính năng tốt có thể chỉ chạm tới một giá trị, và chạm sâu.
- Nếu một hệ thống chỉ làm tăng số liệu mà không góp đáng kể vào giá trị nào, đó là tín hiệu cần cân nhắc thêm. Quyết định cuối cùng thuộc về chủ dự án.

**Câu hỏi mở**

- Bốn câu hỏi trên xoay quanh bốn giá trị trải nghiệm. Có cần thêm câu hỏi theo la bàn sản phẩm (Thú vị, Hữu ích, Có chiều sâu) không? Ví dụ, chưa có câu nào hỏi trực tiếp tính năng có hữu ích cho đời thực của người chơi hay không.

---

[Nguyên tắc phát triển](PROJECT_RULES.md) · [Trạng thái dự án](PROJECT_STATE.md) · [Lộ trình](ROADMAP.md) · [Tầm nhìn 0.3.3](docs/history/GAME_VISION_0.3.3.md)
