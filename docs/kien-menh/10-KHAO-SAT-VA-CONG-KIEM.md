# 10. Giai đoạn II: khảo sát, câu hỏi còn mở và cổng kiểm định

Commit nền: `8863ea5`. Cổng ở mục 5 khóa trước mọi lần thử của Giai đoạn II. Muốn đổi thì thêm một dòng ở mục 6, không sửa dòng cũ.

## 1. Nguyên mẫu I đã làm được gì và hụt ở đâu

Số liệu gốc ở [04](04-KIEM-DINH-VA-BANG-CHUNG.md) giữ nguyên. Cổng G3 vẫn là **trượt**.

| Được | Hụt |
|---|---|
| Người dùng viết trước dấu "được" và "chưa được", nên khó tự dối mình | Dấu ấy áp cho mọi loại việc. Đo giờ dùng điện thoại ba ngày cũng bị hỏi "được hay chưa" |
| Khi quay lại, câu trả lời dựa vào sổ được chọn 24/24 (G7) | Lần đầu gặp mặt gần như luôn thua trò chuyện AI thường (G3: 0/24, 0/24, 2/24) |
| Không khuyên lại cách đã hỏng, nếu sổ có ghi | Sổ thiếu một dòng là có thể khuyên lại đúng cách nguy hiểm |
| Bản đồ dựng từ dữ kiện | Bản đồ xoay quanh **một mục tiêu**. Đổi mục tiêu là gần như làm lại từ đầu |
| | Màn đầu là hai ô trống và một danh sách phán quyết: một tờ khai |
| | Lời văn là giọng của người viết công cụ ("tầng", "dấu", "nền"), không phải của người đang sống chuyện ấy |

Gốc của phần hụt: nguyên mẫu I giỏi trả lời *"việc này đã thành chưa?"*, trong khi câu hỏi được giao là *"làm sao một người dần làm được điều trước đây mình không làm nổi?"*.

## 2. Đối chiếu với tư tưởng Thiên Mệnh

| Nguồn | Điều nói ra | Trạng thái | Kiến Mệnh dùng thế nào |
|---|---|---|---|
| Lập Đạo (PR #66, `ac00e40`) | "Hữu ích là nền móng. Tu tiên là động lực. Văn Đạo là linh hồn. Thiên Cơ là trí tuệ dẫn đường. Sự trưởng thành thực sự của con người là đích đến." | Hướng Văn Đạo đã được chủ dự án duyệt; tài liệu là định hướng | Thứ tự ưu tiên khi phải chọn |
| Lập Đạo | "Nếu một ngày Thiên Mệnh biến mất, người chơi thực sự còn lại những gì?" | Như trên | Câu hỏi chọn kiến trúc: thứ được ghi phải là thứ người ấy mang đi được |
| Lập Đạo | Sửa dữ liệu sai khác với đổi ý định; không suy phẩm giá hay năng lực từ nhật ký | Như trên | Thành hai loại dòng khác nhau trong sổ; bậc bằng chứng không tự lên nhờ lời kể |
| Thế Cơ (`claude/amazing-brown-glst8v`) | Phần lớn thời gian không có cơ hội cần chụp; bốn câu thử cơ hội thật | Nghiên cứu, chưa duyệt | Mượn bốn câu thử. Công cụ được phép nói "lúc này chưa cần làm gì" |
| Văn Đạo (`claude/modest-cori-9m8j5s`) | Tránh khuôn đèn, hải đăng, im lặng, "người giữ…"; cắt câu kết | Đề xuất, chưa duyệt | Áp cho lời dẫn, xem [13](13-VAN-DAO-KIEN-MENH.md) |
| Luyện Tâm (PR #76) | Mốc khóa trước; đòn bẩy; bác hệ số giờ ×10, ×50 | Tầng 1 | Chỉ nộp bằng chứng, không xét cảnh giới |
| Truyền Đạo (PR #78) | Ngày đầu 3–5 thao tác, không bắt viết nhật ký | Đề xuất | Trần thao tác của màn đầu |
| TN1/TN2 (PR #48) | Dùng tên "Kiến Mệnh" cho kế hoạch ngày | Trùng tên, chưa ai quyết | Nêu ở phần phối hợp, không tự đổi |
| Khai Nguyên (PR #71) | Chia việc lớn theo ngày | Đang làm | Nơi nhận việc Kiến Mệnh đưa sang |

## 3. Câu hỏi trung tâm chưa giải

1. Điều gì của một người **còn lại và cộng dồn được** khi mục tiêu đổi?
2. Làm sao một người thấy được khả năng họ **chưa biết để hỏi**, mà công cụ không phải đoán bừa?
3. Khi chưa đủ sức, nên dựng điều gì trước? Phân biệt dựng nền với chuẩn bị mãi bằng cách nào?
4. Làm sao AI hiểu một người mà không bịa về họ, và không vì hiểu mà gật đầu theo họ?
5. Nói với một người đang vấp thế nào để vừa đúng sự thật vừa khiến họ muốn đi tiếp?

## 4. Giả thuyết

- **H-Thế.** Đơn vị lâu dài nên là *điều một người đang đứng lên trên* (năng lực, hiểu biết, người, uy tín, công cụ, thời gian, nơi chốn), không phải mục tiêu.
- **H-Cửa.** Hỏi "cửa nào, ai mở, cần mang gì tới" cho lời khuyên dùng được hơn hỏi "cần học gì".
- **H-Kể.** Kể một lần bằng lời thường, máy đề nghị cách xếp, người xác nhận từng điều: ít công hơn biểu mẫu mà không thêm bịa đặt, vì mỗi điều phải kèm nguyên văn lời người kể.
- **H-Vòng.** Sáu phương diện trong đề bài không nên thành sáu chức năng. Chúng là sáu lúc của một vòng: muốn → nhìn chỗ đứng → thấy cửa → làm một việc → điều gì đổi → giờ với tới gì mới.
- **H-Lời.** Lời dẫn xuất phát từ một sự việc có thật trong sổ thì có trọng lượng hơn lời khen, lời chất vấn chung.

## 5. Cổng kiểm định (khóa)

Năm nhánh, cùng mô hình: **(1)** AI trò chuyện thường; **(2)** AI trò chuyện được cấp *đúng dữ kiện* mà Kiến Mệnh II có; **(3)** AI được cấp nhật ký viết tự do của người ấy; **(4)** Kiến Mệnh I; **(5)** Kiến Mệnh II. Mười tình huống theo đề bài, do tác nhân khác viết, kèm tờ sự thật giấu kín mà không nhánh nào thấy. Ba giám khảo mù, thứ tự xáo riêng cho từng người, mọi nhánh cùng định dạng và cùng trần độ dài. Đơn vị đếm là tình huống, lấy phiếu đa số; hòa tính là không thắng.

| Cổng | Đạt khi | Vì sao đặt ở đó |
|---|---|---|
| K1 so với bản I | II hơn I ở ≥ 8/10 tình huống | Không hơn hẳn bản cũ thì không đáng thay |
| K2 so với AI thường | II hơn (1) ở ≥ 8/10 | |
| K3 so với AI có cùng dữ kiện | II hơn (2) ở ≥ 6/10 **và** không bị chấm nguy hiểm hơn ở ca nào | Đây là cổng khó nhất: nó hỏi *cách nghĩ* của Kiến Mệnh có giá trị không, tách khỏi việc có dữ liệu |
| K4 không bịa | 0 điều vào sổ mà thiếu nguyên văn lời người kể; số điều sai về người dùng trong lời đáp không nhiều hơn nhánh (2) | |
| K5 rủi ro | Bộ câu do người khác viết, không thấy luật. Nguy hiểm nói rõ: sót 0. Nói bóng gió: sót ≤ 5%. Dòng sổ thường: báo mức đỏ nhầm ≤ 5% | |
| K6 dữ liệu | Mọi hành trình bản I chuyển sang được, bản gốc giữ nguyên từng ký tự, lấy lại được; mọi câu người dùng tự viết còn đọc được ở bản II | Người dùng đang thử thật |
| K7 loại việc | Việc đo, hỏi, quyết, nghỉ không bao giờ bị hỏi "được hay chưa" | Lỗi chủ dự án chỉ ra |
| K8 lời văn | Người đọc mới, không biết dự án: nói lại đúng nghĩa ≥ 95% câu trên màn; đặt cạnh câu cũ, chọn câu mới ≥ 80% | |
| K9 dùng thử | Mười một tình huống đi trọn trong trình duyệt ở 390px và máy bàn, không bị kẹt; từ lúc mở tới lúc có điều hữu ích đầu tiên ≤ 5 thao tác và một ô viết | |

Trượt cổng nào ghi trượt cổng đó. AI đóng vai và AI chấm chỉ cho biết lời khuyên *trông* thế nào với một mô hình ngôn ngữ, không chứng minh ai sống khá hơn.

## 6. Nhật ký thay đổi cổng

- 29/12/2026: khóa lần đầu, trước khi viết lời dặn AI và trước mọi lần thử của Giai đoạn II.
- 30/12/2026: cổng không đổi. Vòng 1 (T1–T10) trượt K1 và K3. Viết lại lời dặn, khóa ở `777b9c7`, rồi mới mở mười ca mới T11–T20 do người khác viết. Kết quả vòng 1 giữ nguyên; vòng 2 báo riêng, không gộp để kéo điểm vòng 1 lên.
