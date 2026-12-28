# THIÊN UY · Kiếp Thú — quy luật thời gian (lát cắt nghiên cứu)

## Mục đích

Cảnh quan cần diễn tả một sinh mệnh độc lập chứ không phải thước đo mức độ chăm chỉ của người chơi. Ngay ngày đầu, Kiếp Thú phải là một khối hình đã đáng sợ; tăng trưởng về sau chỉ làm dày thêm cảm giác ấy. Không có việc vụn nào làm nó yếu đi và không có nhân vật mạnh lên nào khiến nó tăng cấp ngay lập tức.

Đây là **mô-đun thuần tính toán và chỉ dẫn thị giác**, không phải cơ chế đại kiếp đã hoàn tất hay quy luật chính thức. Nền số học không phụ thuộc vào bản lưu, hồ sơ, số lần đăng nhập, giờ tập trung, cảnh giới, cam kết, tâm trạng, nhiệm vụ hay lịch máy theo múi giờ dân sự.

## Dùng trong trình duyệt

Nạp script cổ điển trước renderer:

```html
<script src="kiep-thu-world.js"></script>
<script>
  const natural = KiepThuWorld.stateAt(Date.now());
  const researchPreview = KiepThuWorld.stateAt(Date.now(), {previewAgeDays: 30});
</script>
```

Một dòng gọi trên mỗi khung hình là đủ. Nên chụp `nowMs` **một lần** cho từng khung; mọi lớp phản ứng cùng giá trị. Không truyền đồng hồ đếm phiên vào mô-đun; quay lại sau khi tắt trình duyệt nhiều ngày phải cho đúng tuổi ngay, không mô phỏng lại từng giờ. Cảnh giới không đi vào hàm này. Dùng độ tuổi thực tế mặc định; tuổi thử chỉ được gọi tường minh và báo rõ "Đối chứng giả lập", không ghi vào lưu trữ.

- `worldAgeDays`: thời gian UTC qua từ mốc bất biến của **kịch bản thử** là 00:00 UTC 28/12/2026; `ageDays` bằng nó trừ trường hợp tuổi thử.
- `relativeScale`: kích thước tương đối của hình thể ngoài thôn, tính liên tục. Giữ chân trụ hoặc khối địa hình cố định; không chỉ zoom một ảnh quanh tâm màn hình.
- `threatIndex`: chỉ số nghiên cứu tương đối, **không nối vào HP của boss, damage, EXP, điểm nỗ lực, UI đồng hồ đếm ngược hoặc thông báo**. Điều chỉnh quan hệ về sau cần nghiệm thu; người chơi nhìn thiên nhiên hơn là đọc số.
- `stageName`: nhãn cố định cho tài liệu và chế độ thử; không có nhảy khóa hình ở ngưỡng.
- `vigor`: độ sung mãn để điều tiết cường độ rất nhẹ.
- `breath` 0–1, `breathScale` 1–1.011: dùng cho ngực/thân/tầng mây, không làm cả vật nổi và rơi như bong bóng. Nhịp có chu kỳ 10,8 s.
- `mistLift`: mức nâng sương nhẹ theo tuổi và hơi thở, phạm vi 0.16–0.305; `mistDrift` dao động chậm –1 đến 1, chu kỳ 43 s. Cảnh quan tĩnh là chủ; cây xa và mây gần phản ứng rất khác.
- `eye`: mở mắt từ từ 4 s, giữ 3 s, nhắm lại 4 s, một lần trong 240 s; `wake` ≤ 0.34. Chỉ tác động lên mi mắt và ánh sáng cực nhẹ xung quanh đầu, **không** nháy toàn màn hình, rung camera hoặc tiếng động liên tục.

Mô-đun trả vật thể bất biến; chỉ các giá trị số được dùng để dựng cảnh. Môi trường thử có thể tự sửa đồng hồ máy, chưa phải nguồn thời gian đáng tin chống gian lận. Sản phẩm thật cần chọn một epoch bất biến và thời gian thế giới có nguồn kiểm định (ví dụ máy chủ), trước khi nghiệm thu luật sinh trưởng. Không đổi mốc epoch giữa các bản cập nhật đã phát hành và không lấy lúc tạo hồ sơ hoặc lúc chơi đầu tiên làm mốc.

## Quỹ đạo minh họa

| Tuổi kịch bản | Tên gọi | Dấu hiệu trong cảnh | Hình trụ (x nền) | Chỉ số đe dọa nội bộ |
| --- | --- | --- | ---: | ---: |
| 0 ngày | Trầm tức | Khối ngủ yên vượt tầm núi gần; đường viền đặc trưng đã rõ | 1.000 | 100.00 |
| 7 ngày | Mạch động | Hơi thở đánh thức dải sương ngay quanh thân; ngôi làng vẫn sinh hoạt | 1.361 | 237.84 |
| 30 ngày | Vươn sơn | Sống lưng cao hơn, che một phần mây ở xa | 1.719 | 801.46 |
| 90 ngày | Thiên uy | Thay đổi đường chân trời ở vị trí cố định, không dịch lại gần mỗi lần người chơi mạnh lên | 2.030 | 2673.57 |
| 365 ngày | Kiếp thành | Một tầng sức ép mới, cần nghiên cứu đại kiếp riêng | 2.443 | 14348.49 |

Nhãn không phải lịch thật cho diễn biến thôn; các mốc/ngày và tốc độ số học được chọn để phép so sánh có thể quan sát. Không ngầm gán rằng người dùng có `365 ngày` để chuẩn bị hay mất gì sau thời điểm đó.

## Hướng đại kiếp sau nghiệm thu thị giác

Tách ba thành phần để không làm hỏng tư tưởng:

1. **Tự nhiên:** tuổi, hình thể, thiên tượng, ngưỡng biến cố khách quan. Cùng thiên địa và thời điểm cho cùng một trạng thái, dù người chơi không đăng nhập. Chọn lịch biến cố và cách bảo đảm người dùng biết trước công bằng là một quyết định chưa được duyệt.
2. **Thế giới có vật lý và ký ức:** dấu chân trên vách xa; chim đổi tuyến; mạch nước, gió, sương có tín hiệu vật chất có thể quan sát; dân làng tự nhận thấy và có cuộc sống của họ. Không xuất thông báo ép chơi hằng ngày. Cảnh bình yên vẫn hấp dẫn; thay đổi có thể thấy sau nhiều ngày chứ không bị cảnh cáo sau vài phút.
3. **Đối đầu:** thử nghiệm riêng các mô hình phòng thủ, phong ấn, chiến lược, sức mạnh hoặc di tản. Người chơi có thể vượt qua hiểm họa thật, chứ không bị ép thua bởi cân bằng theo cảnh giới. Thành quả chuẩn bị có thể thay đổi trạng thái địa hình, duy trì công trình hoặc bảo vệ người dân và ảnh hưởng kết quả đối đầu, nhưng **không sửa lại đường cong tự nhiên**. Để đời sống người chơi có ý nghĩa, bằng chứng thành tựu phải tương xứng, không chỉ bấm hoàn thành vài nhiệm vụ. Kiểm định thất bại với sức mạnh thấp và thành công với sức mạnh vượt trội, cùng snapshot hiểm họa, trước khi nối game.

Không thực hiện lời hứa chiến thắng mở vùng, điều kiện diệt vong, hậu quả vĩnh viễn, thưởng, đánh boss, vật phẩm hay loại trừ người chơi trong mô-đun này. Những điều đó phải được Claude/Codex phối hợp theo cơ chế tích hợp, được Vương duyệt và kiểm tra dữ liệu giả. Mất mát trong truyện không được làm mất bản lưu. Tác phẩm hiện tại phải thắng ở cảm giác nhìn và đi lại trong thôn trước khi lập thêm hệ thống.

## Kiểm định

```
node test-kiep-thu-world.cjs
```

Bài kiểm tra chạy độc lập với phần gameplay. Xem `verification.log`. 9.600 giờ liên tiếp (400 ngày) có tuổi, kích thước, chỉ số và độ sung mãn cùng tăng; kiểm tra trước/sau ngưỡng ±1 ms; phản chứng số nhiệm vụ, cảnh giới, thất hứa và login; thử tuổi không làm đổi tự nhiên; chuyển động trong ngưỡng, không có ghi dữ liệu. Không phải minh chứng người chơi cảm thấy Kiếp Thú đáng sợ, không phải kiểm định Windows hay cân bằng chiến đấu. Đánh giá đó thuộc bản chơi tích hợp.

## Dấu tích sinh mệnh trong môi trường: dốc rơi đá

Mô-đun xuất thêm `ridge`, một trạng thái vật chất nghiên cứu **ngoài ranh giới thôn**, chung pha 240 s với mi mắt. Hơi thở sâu làm sương ở sườn dốc dạt đi (7–17 s tính từ đầu pha), gió lùa vào một cụm cây xa. Một cụm đá nhỏ rời điểm neo trên vách, trượt/rơi theo hướng sườn dốc (13–21 s); bụi lắng lại tại chân vách (16–31 s). Cường độ tăng liên tục theo tuổi thế giới, không có thưởng hay trừng phạt. Renderer nên dùng đúng vị trí dốc, che khuất bằng địa hình và sương theo chiều sâu; không tạo lớp hiệu ứng phủ cả làng. Thời điểm chỉ là thử nghiệm, không phải lịch kiếp nạn chính thức.

- `ridge.fogDispersal`, `ridge.wind`: 0–1, áp lực tại vùng sườn dốc; mặc định bằng 0 ngoài sự kiện.
- `ridge.falling` + `ridge.fallProgress`: vẽ một vài viên đá có vị trí cố định ban đầu, rơi theo trọng lực/dốc. Không vẽ chúng khi `falling=false`; giữ vật thể địa hình gốc nguyên vẹn trong demo.
- `ridge.debris`: mức bụi nhẹ cố định ở chân dốc, không phủ màn hình.
- `ridge.strength`: độ mạnh tăng mượt theo tuổi; chọn số lượng/kích thước đá tối đa theo nghệ thuật.
- `ridge.active`: dùng cho việc kiểm định sự kiện, không phải lời mời chiến đấu hay thông báo.
- Với đồng hồ giả lập độc lập ở EPOCH + 226.000 ms (phase 17 giây), có thể ghi hình đúng thời điểm đá rơi; không đổi đồng hồ hệ thống hoặc thời gian thật trong bản chơi. Hãy so cùng góc nhìn trước/đang/sau. Bản chơi bình thường dùng Date.now(); không lặp cảnh theo login.

Rủi ro tương lai: nếu địa hình dốc đó thành vùng người chơi có thể chạm tới, vùng đá rơi phải có hình học/va chạm và dấu hiệu cảnh báo khách quan, có đường lui; lưu hậu quả vật chất phù hợp và kiểm định riêng với nhiều kiểu người chơi. Hôm nay đây là **dấu hiệu hiểm họa môi trường được mô phỏng**, không phải hiểm họa gây sát thương thật, chưa có giao chiến, và không ảnh hưởng dữ liệu thật. Chỉ được gọi hiệu ứng đã hiện diện khi renderer thực sự dùng các trường này và kiểm qua bản chơi.
