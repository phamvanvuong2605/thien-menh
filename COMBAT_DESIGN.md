# Chiến đấu ở Thanh Trúc Lâm

## Kiểm tra nền 0.3.4a

Kiếm kích có ba nhịp ra đòn, cửa sổ giữ chuỗi và đệm lượt. Kiếm khí bay thật và dừng ở vật cản. Lạc Diệp Trảm quét cung phía trước. Thiên Lôi Quyết khóa điểm đất và ngắt chuẩn bị. Hàn Băng Quyết giảm tốc, làm mới thời hạn. Hộ thể giảm sát thương và Thanh Vân Bộ miễn trúng trong lúc lướt. Vùng báo đòn của hai quái dùng cùng hình tròn đặt ở vị trí đầu của người chơi. Bãi trống có điểm đầu riêng cho giao chiến. Tự chiến đã có danh sách chiêu cho phép và giới hạn 24 giây.

## Nhịp giao chiến 0.3.5a

| Võ học | Vai trò |
| --- | --- |
| Kiếm kích | Ba thế cận chiến. Sát thương phát lúc lưỡi kiếm chạm tầm đánh. |
| Thanh Phong Kiếm Khí | 2 linh lực. Đạn có đuôi và hướng theo đối thủ đã chọn hoặc điểm đất ngắm bằng chuột. |
| Lạc Diệp Trảm | 2 linh lực. Quét nhiều mục tiêu trong cung trước mặt. |
| Thiên Lôi Quyết | 3 linh lực. Sét giáng vùng khóa và cắt đòn đang chuẩn bị nếu đòn đó có thể bị ngắt. |
| Hàn Băng Quyết | 2 linh lực. Băng kết trên đất, giảm tốc đi và tốc độ lao của quái. |
| Linh Khí Hộ Thể | Miễn phí linh lực. Duy trì 1,35 giây, sát thương sau phòng ngự nhân 0,42 rồi làm tròn lên. |
| Thanh Vân Bộ | Miễn phí linh lực. Né trong 0,23 giây. Né đúng vùng báo đòn cho 1,15 giây để phản công với kiếm, cộng 4 sát thương đòn trúng đầu tiên. |

Thanh Lang tuần tra và dạt sườn khi vồ hụt. Trúc Lâm Yêu di chuyển chậm, xen Quật Rễ quanh thân. Tinh Anh vận dụng Rượt Trúc, báo một đường lao, rồi để hở thế. Thanh Lang Vương đổi giai đoạn ở nửa sinh mệnh. Vòng Chấn Sơn báo hình vành, cho phép đứng sát tâm hoặc chạy ra ngoài. Viền vàng cho biết đòn này không bị ngắt bằng choáng. Tự chiến giữ lựa chọn chiêu đã lưu, dừng dưới 23% sinh mệnh, khi mất tiêu điểm hoặc khi người chơi giành lại điều khiển.

Thắng Tinh Anh trao Ngọc Trúc, thắng Thanh Lang Vương trao Áo Huyền Lâm, đều là trang bị đã có công dụng. Tiến độ tuần rừng cũ mở lượt Tinh Anh. Mỗi lượt ghi EXP, linh thạch và trang bị một lần. Thua hoặc rời trận có thể thử lại và giữ thành tựu ngoài trận.

## Tham khảo nguyên lý

- Đọc hình báo, nhịp phản công và chức năng khống chế để tạo quyết định trong trận. [Lost Ark Academy](https://www.playlostark.com/en-us/news/articles/lost-ark-academy-etiquette)
- Tách bản sắc quái và phản hồi sát thương bằng chuyển động, âm thanh và dấu hiệu dễ đọc. [Diablo IV](https://news.blizzard.com/en-us/article/23189677/diablo-iv-feature-overview)
- Tạo nhiều tình huống từ một nhóm kỹ năng nhỏ. [Hades](https://www.supergiantgames.com/blog/hades-faq/)
- Dùng chuyển giai đoạn và vị trí an toàn để thử kỹ năng. [Path of Exile 2](https://store.steampowered.com/app/2694490/Path_of_Exile_2/)

## 0.3.5c · Nhịp vào đòn và tiếp đất

| Hiện tượng trên 0.3.5 | Điều chỉnh |
| --- | --- |
| Delta và hit-stop làm nhịp di chuyển thay đổi khi tốc độ vẽ thay đổi. | Chia bước mô phỏng 120 Hz, nội suy người và quái. Hit-stop 45 ms giữ tư thế người đánh và mục tiêu. Hồi chiêu, AI và tài nguyên vẫn theo đồng hồ trận. |
| Kiếm kích giữa hai tư thế, dễ hụt cửa sổ đệm sau một lần bấm. | Ba thế có khung vào đòn, chạm, thu, sẵn sàng. Bấm gần cuối động tác có thể đệm lượt tiếp theo. |
| Lướt có thể ngắt cả khoảnh khắc cần đọc là đã vung kiếm. | Kiếm kích được phép rút rất sớm trước khi vung. Từ lúc bắt đầu vung đến 52 ms sau khi chạm, nút lướt chờ cửa sổ thu đòn. |
| Giao dịch linh lực giữ cả thế giới đứng. Góc ngắm Kiếm Khí bị thay bằng chọn tự động. | Tư thế chuẩn bị bắt đầu ngay. Đòn trả phí chỉ gây sát thương sau khi giao dịch xác nhận. Chọn điểm đất giữ hướng ngắm. |
| Quái dùng chung ảnh bước và ảnh trúng đòn. | Bốn đối thủ có atlas đứng và hai bước riêng. Khung phản ứng, chuẩn bị, lao và choáng dùng theo trạng thái. |

Lạc Diệp Trảm vẽ cung trên đất theo cùng góc tấn công, còn tia kiếm vẽ cao hơn mặt đất. Kiếm Khí lấy mẫu đuôi theo quãng đường. Thiên Lôi có lôi tụ tại điểm khóa. Hàn Băng duy trì dấu tinh thể khi chậm. Hộ Thể có mặt khiên, tiếng hấp thụ và vòng tan. Thanh Vân Bộ giữ tàn ảnh theo hướng lướt. Chế độ nhẹ giữ cảnh báo và thời điểm chạm. Cài đặt rung độc lập với chuyển động.

HUD là một lớp trên Canvas với phím trong từng ô chiêu. Q chuyển mục tiêu, Shift chạy. Chọn đối thủ hoặc nhập di chuyển đặt lại tự chiến. Camera kéo nhẹ về mối đe dọa hiện diện. Cảnh người chơi và mối nguy dùng cùng phép chiếu với vùng va chạm.

Lượt tập ở Cổng làng dùng bãi tuần rừng và bảy võ học theo trang bị chiêu đã có. Có thể mượn một thanh kiếm cơ bản và 10 linh lực mỗi lượt. Lượt tập lưu sự kiện vào và ra. Chi phí và chiến lợi phẩm trong lượt tập chỉ nằm trong trạng thái của bãi.

## 0.3.5d · Diễn tiến đòn của đối thủ

Mỗi đòn dùng dữ liệu `groveAttackPatterns` cho tầm bắt đầu, hình báo, thời gian lấy đà, mốc chạm, thu thế và hồi chiêu. AI khóa hướng và vùng báo khi bắt đầu. Bước vật lý tối đa 1/60 giây kiểm tra tâm chân của người chơi ở từng mốc. Hoạt ảnh chọn khung tương ứng với cùng đồng hồ, từ lấy đà, ra đòn, chạm đất đến thu thế. Đòn liên kích kiểm tra hai lần và có thể trượt ở một hoặc cả hai lần.

| Đối thủ | Nhịp và cơ hội đối phó |
| --- | --- |
| Thanh Lang | Cắn theo cung ở 450 ms và vồ tới điểm đã đánh dấu ở 620 ms. Rời cung hoặc bước ngang khỏi điểm tiếp đất. |
| Trúc Lâm Yêu | Quét trước mặt ở 650 ms hoặc giơ hai tay rồi đập quanh thân ở 970 ms. Dấu đỏ báo vùng rễ, bụi và lá xuất hiện khi tay chạm đất. |
| Thanh Lang Tinh Anh | Vồ nhanh theo đường thẳng ở 740 ms, cắn ở 440 ms và cắn liên hoàn ở 510 và 890 ms. Tinh Anh nhảy lùi khi thu thế. |
| Thanh Lang Vương | Vồ ở 830 ms, lao Xé Rừng ở 860 ms và cắn Liên Nha ở 630 và 1.050 ms. Sau khi xuống nửa sinh mệnh, Vương gầm và bắt đầu chuỗi mới với Vòng Chấn Sơn ở 1.140 ms. Tâm vòng và phía ngoài vành là hai vùng an toàn. |

Đường lao cắt theo bán kính thân quái tại vật cản. Vồ chỉ gây sát thương nếu thân đã tới gần điểm đáp. Lượt đập còn kiểm tra vật cản giữa hai cơ thể, riêng Vòng Chấn Sơn tác động trên vành. Học cách bước ra vùng báo giúp dành Thanh Vân Bộ cho lúc bị dồn. Né đúng bằng Thanh Vân Bộ vẫn mở cửa sổ phản công 1,15 giây.

Tinh Anh và Vương thủ thế ở phía trước. Đánh sau lưng, phản công sau né hoặc đánh lúc quái choáng vượt qua thủ thế. Đòn hở thế được báo trên khung mục tiêu và cộng 2 sát thương. Thiên Lôi có thể cắt đòn đang chuẩn bị, riêng Vòng Chấn Sơn mang viền vàng và giữ nguyên đòn khi trúng sét. Khung mục tiêu ghi cấp đề xuất, HP hiện tại/tối đa và khống chế đang có hiệu lực.

## 0.3.5e · Kiểm toán nền chiến đấu

Đối chứng là `a11aad0` (`pre-v0.3.5e`). Sites đã ghi phiên bản 19. Cổng xem trước phiên này vẫn hết thời gian chờ trên 4173. Bộ 133 bài hồi quy trên mã đối chứng đạt. Các bài đó xác nhận luật chơi và dữ liệu, còn cảm giác chuyển động cần đo và xem riêng.

| Thành phần | Dấu vết trong mã và hệ quả |
| --- | --- |
| Vòng lặp và tọa độ | `createCombatClock` tái sử dụng bước 120 Hz và nội suy chân. `scene.js` lấy mẫu vị trí nhân vật nhưng thời điểm tư thế và tâm đe dọa lấy từ bước mới nhất. Bật hoặc tắt đe dọa đổi tâm camera ngay cả khi hai chân chưa đổi hướng. |
| Điều khiển và va chạm | `game/grove.js` đổi vận tốc ngay khi đổi phím, vào đòn hoặc kết thúc né. `stepGrove` thử từng trục khi vướng, khiến hướng trượt phụ thuộc trục tọa độ. Làng và lối dạo có đơn vị bản đồ và luật tìm đường riêng. |
| AI | `enemyTurn` dùng các mốc thời gian tấn công đúng chức năng nhưng từng bước lại đặt `move/running` về false. `pursue` nhắm đích cạnh người chơi khi có bạn và kích hoạt né theo việc bước đó có dịch chuyển hay không. Về tầm và dừng dùng cùng ngưỡng. |
| Tư thế và va chạm | Nhân vật chuyển từ ô đi 98 px sang ô đánh 106 px. Thanh Lang chạy luân phiên hai tư thế, đòn có bốn tư thế riêng. Mốc chạm đòn đã đi riêng với FPS. Tầm kiếm hiện lấy từ cung đất 92–112 đơn vị. Recoil dịch ảnh thêm vài px sau khi đã nội suy điểm chân. |
| Dựng cảnh, chiều sâu và HUD | `paint.js` vẽ Canvas theo vị trí chân, còn đòn báo và HUD DOM tách riêng. Cảnh chiến đấu là một ảnh nền có bãi tròn với bảy vật cản sprite. Lối dạo có nền, dấu khám phá và hình học riêng. Đổi cảnh chơi giữ qua vòng đời đã có trong `app.js`. |
| Input và hiệu năng | Scene tách sự kiện DOM và frame nhưng đọc kích thước khung mỗi lần vẽ, tạo vignette mỗi frame và chọn mục tiêu chuột theo vị trí mô phỏng mới nhất. `fx-pool.js` có giới hạn hiệu ứng. Kiểm tra các chi phí này trên khung thử trước khi đổi các scene thật. |

### Bãi thử 0.3.5e

`benchmarkFight` tạo hai tình huống cùng đầu vào từ trạng thái mới, rồi bật cờ `reconstruct` chỉ cho nguyên mẫu. Trang bãi thử không nạp vòng đời App hoặc mô-đun giao dịch. Bản đối chứng giữ vận tốc, tầm kiếm và tư thế 0.3.5d trong cùng tình huống.

Nguyên mẫu dùng vận tốc chuẩn hóa theo tỷ lệ isometric. Quét đĩa chân xử lý mép bãi, đá, cây và thân sống. Khi vướng, chiếu bước lên tiếp tuyến, dùng đoạn ngắn hợp lệ nếu không trượt được. AI phân biệt đuổi, giảm tốc vào tầm, thủ thế và quay về. Đòn cận chiến xác nhận hướng, tầm và đường nhìn tại mốc chạm. Kiếm thường bước vào trong lúc ra đòn; nhận đòn mạnh có thể ngắt Thanh Lang đang lấy đà. Camera dùng cùng thời điểm lấy mẫu với chân. Hit-stop giữ riêng tư thế Thanh Vân trong 42 ms.

## 0.3.5f · Vận động, đòn đánh và tiếp xúc trong bãi thử

Ở 0.3.5e, tầm đòn chi phối cả lúc dừng chân lẫn lúc trúng đòn. Pha kiếm dùng cung rộng trên mặt đất; hình vũ khí và điểm nhận sát thương chưa cùng được mô tả. Đòn vồ bị khóa trong kịch bản mẫu nên khác biệt với cắn ở cự ly gần khó đánh giá. Phiên 0.3.5f chạy máy trạng thái riêng trong `game/grove-duel.js`; bố cục, tài sản cảnh và đồng hồ 120 Hz được dùng lại.

Đĩa chân ngăn thân sống chồng lên, nhận lực đẩy và trượt theo vật cản. Vùng nhận đòn có hình học riêng. Thanh Lang dùng hai đĩa ở thân trước và sau. Kiếm vạch các đoạn lưỡi trong hướng đã chọn, cắn theo một đoạn, quét tay theo cung, vồ và đập đất theo vùng tròn. Cảnh báo và phép chạm quái dùng cùng hình. Kiểm tra chạm còn xác nhận đường tới thân; vồ cần tới điểm đáp và đường lao dừng trước vật cản. Mỗi hành động tiêu thụ một mốc chạm. Pha giơ vũ khí, ra đòn, chạm, thu thế và trả điều khiển có cửa sổ riêng.

Gait tăng theo độ dài đường chân thực tế. Né, bước tiến khi đánh và phản lực có hành trình riêng, gọi cùng phép quét đĩa và giữ nhịp bước chân. Thanh Lang hạ thân, lao, lùi chéo khi thu thế và chuyển sang cắn ở tầm gần. Trúc Lâm Yêu đi chậm, quét và đập có khoảng báo rõ, giữ trụ khi đang ra đòn. Khi hai con áp sát, vị trí sườn được giữ qua các bước và một con có thể dạt để tránh cùng ép một hướng.

Khung hình ra đòn và VFX cục bộ dùng cùng thời gian tiếp xúc. Cách này giữ vị trí camera ổn định. Phản lực di chuyển qua va chạm thay vì dịch riêng sprite. Bãi thử có tình huống một đối thủ, hai đối thủ, chạy quanh đá và trúng đòn rồi gục. Có thể chuyển giữa dữ liệu 0.3.5d, 0.3.5e và máy thử 0.3.5f.

## 0.3.5g · Điều khiển và chuyển động của bãi thử

Trong 0.3.5f, đích chuột chỉ bị hủy khi bước mô phỏng thấy phím hướng đang giữ. Một lần nhấn rồi nhả giữa hai bước bỏ qua việc hủy. Đổi nguồn có thể để phím cũ sống lại, còn vận tốc sau khi nhả giảm dần theo quán tính. Mất focus xóa phím và đích nhưng để chế độ chạy mẫu tiếp tục. Hướng truy đuổi và hướng sprite có thể đổi theo từng điều chỉnh nhỏ của khoảng cách hoặc va chạm.

Bãi thử dùng một bộ giữ lệnh cho bàn phím, đích chuột, nút hướng và chạy mẫu. Nguồn mới thay lệnh dịch chuyển của nguồn trước ngay tại sự kiện nhận lệnh. Nhả phím bỏ trục tương ứng. Mất focus sân hoặc cửa sổ, chuyển tab, nhấn ngoài sân và gián đoạn khung dài hơn 150 ms xóa lệnh tới phiên tiếp theo. Sự kiện lặp phím không mở lại lệnh vừa hủy. Đích chuột tự xóa khi đến nơi hoặc sau khoảng 230 ms không tiến gần. Một lần nhấn/thả ngay giữa hai bước vẫn hủy đích chuột.

Trong 0.3.5g, chuyển động chủ động chuẩn hóa hướng và dừng ở bước 120 Hz tiếp theo. Bộ quét đĩa chân từ 0.3.5f quyết định tọa độ cuối cùng. Bước tiến của đòn, lướt và phản lực có nguồn chuyển động riêng. Hiển thị nội suy hai tọa độ đã giải va chạm. Nhịp hoạt ảnh lấy từ quãng đường đã đi.

AI giữ các trạng thái Nghỉ, Tuần tra, Đuổi, Vào tầm, Tấn công, Thu thế và Đổi vị trí. Vào tầm dùng dải thoát rộng hơn dải vào, đòi thời gian ổn định trước khi chốt đòn, còn sau thu thế dùng một điểm lùi đã chọn. Hướng/điểm đến được làm mới theo chu kỳ 160 ms với Thanh Lang, 220 ms với Trúc Lâm Yêu trong cùng trạng thái. Khi bị cản, một hướng tránh được giữ ngắn trước lần đánh giá tiếp theo. Hướng vẽ của quái lấy từ chuyển động thực được lọc. Thanh Lang và Trúc Lâm Yêu có tuyến tuần tra và thời gian nghỉ riêng.

Bảng gỡ lỗi phân biệt lệnh, vận tốc đích, vận tốc thực, tọa độ mô phỏng và tọa độ hiển thị. Chỉ số dừng từ sự kiện tới lần gửi khung Canvas đứng yên, khi nhân vật đang di chuyển chủ động. Nhật ký giữ tối đa 640 mốc điều khiển, trạng thái và điểm đánh dấu, gồm lý do hủy, khoảng gián đoạn và lần đổi hướng vì vật cản.

## 0.3.5h · Nhịp ra đòn và phản công

Trong bãi thử 0.3.5h, đối thủ vẫn giữ tuyến áp sát và lùi sau đòn như 0.3.5g. Khi cả hai còn sống, quái chỉ chốt đòn nếu khoảng cách giữa hai mốc chạm đạt ít nhất 0,60 giây. Khi đối thủ còn đang ra đòn, mốc bắt đầu hai cảnh báo cách nhau ít nhất 0,20 giây. Điều kiện dùng mốc chạm đã lên lịch hoặc vừa xảy ra. Hình báo đã xuất hiện tiếp tục bám vùng gây đòn ban đầu.

Nếu vùng báo từng bao phủ nhân vật, đối thủ đánh trượt sẽ hiện **Hở thế** trong phần thu thế và thêm 180 ms. Kiếm kích trúng trong cửa sổ này cộng 2 sát thương. Né thành công bằng Thanh Vân Bộ vẫn mở cơ hội cộng 4 sát thương trong 1,08 giây và chỉ thưởng khi đánh đúng đối thủ vừa né. Đòn đầu hưởng một mức thưởng và tiêu thụ cửa sổ tương ứng.

Tư thế chạm của 0.3.5h được giữ 94 ms ở lớp vẽ. Va chạm và sát thương tiếp tục xảy ra tại một bước mô phỏng duy nhất. Đổi hướng ưu tiên tư thế mới ngay. Pha đi, đứng và lên thế cùng hướng ghép ngắn quanh neo chân. Pha né, trúng và gục của Thanh Vân dùng các khung riêng. Trúc Lâm Yêu có bốn tư thế đi ở mỗi góc nhìn ba phần tư.

## 0.3.6 · Tích hợp vào lượt chính thức

`game/grove.js` dùng cùng phép quét thân, cửa sổ né, vùng kiếm, điều khiển theo nguồn và đồng hồ 120 Hz cho giao chiến chính thức. Tuần rừng dùng AI của 0.3.5h trên đường tuần tra và điểm xuất phát của bản chính. Tinh Anh và Vương dùng thế đánh, thủ thế, choáng, chậm và hai giai đoạn hiện có. Đòn đã báo giữ vùng chạm đến lúc giải đòn. Vị trí chủ động dừng ở bước tiếp theo khi xóa lệnh. Chuyển tab, mất focus hoặc nhấn ngoài bãi xóa lệnh. Một khung chậm khi tab vẫn mở xóa phím và đích cũ nhưng giữ lựa chọn tự chiến đã bật.

Giao dịch bãi chính lưu vết thương theo số thứ tự, linh lực qua giao dịch thi triển và kết quả một lần theo ID lượt. Khi trở lại từ tải trang, nhân vật bắt đầu ở làng với vết thương đã ghi. Trạng thái đối thủ và vị trí giữa lượt sống trong bộ nhớ. Lượt tập mượn sinh mệnh và 10 linh lực. Bãi thử độc lập tiếp tục giữ các lựa chọn 0.3.5d–h.

0.3.5h cung cấp tư thế né, trúng và gục mới cho Thanh Vân mặc Lữ khách. Hai ngoại hình còn lại và Lam Ngọc Pháp Y dùng atlas tương ứng hiện có để giữ đúng trang phục. Tuần rừng dùng khung bước và góc sau của quái do các phiên trước tạo. Địa hình giữ bố cục bản chính.
