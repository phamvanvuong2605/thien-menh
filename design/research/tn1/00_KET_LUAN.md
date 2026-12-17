# TN1 · Tri Nhân · Kiến Mệnh — Kết luận nghiên cứu

**17/12/2026 · Claude (Opus 5.5) · nhánh `claude/project-thread-x0ya3g` · đối chiếu `main` = `8b89d65` (M1.5).**
Trạng thái tự đánh giá: **Bảo lưu kỹ thuật** (giải thích ở mục 7). Không tự nhận nghiệm thu. Không có gì được merge vào main hay chạm bản lưu thật.

> Đọc nhanh: mục 1, 2, 7. Bằng chứng chi tiết ở [02_KET_QUA_KIEM_DINH.md](02_KET_QUA_KIEM_DINH.md), hồ sơ cho Max ở [03_HO_SO_TICH_HOP_MAX.md](03_HO_SO_TICH_HOP_MAX.md), nhật ký làm việc ở [04_NHAT_KY_LAM_VIEC.md](04_NHAT_KY_LAM_VIEC.md), hợp đồng kiểm định khóa trước khi xây ở [01_HOP_DONG_KIEM_DINH.md](01_HOP_DONG_KIEM_DINH.md).

## 1. Một câu

**Hệ thống đáng xây không phải một "con mắt" nhìn người chơi, mà là một vòng quyết định hằng ngày: Thiên Cơ lượng sức thật của người chơi (từ chính dấu vết của họ), luận ra vì sao hôm nay vỡ, đưa ra vài lộ đi thật sự khác nhau kèm cái giá, để người chơi chọn/sửa và áp dụng ngay (hoàn tác được), rồi học từ điều đã xảy ra và từ việc người chơi bác bỏ nó.**

Tri Nhân (hiểu người) ở đây là **hiểu nhịp làm việc**, không phải hiểu tâm hồn: người này thường ước lượng thiếu bao nhiêu ở từng loại việc, một ngày thật sự làm được bao nhiêu, sức làm dao động thế nào giữa các ngày và các thứ, khi quá tải thì cái gì bị bỏ trước. Kiến Mệnh (kiến tạo vận mệnh) ở đây là **thay đổi một quyết định cụ thể hôm nay**: giữ gì, dời gì sang ngày nào còn chỗ, rút gọn gì, giữ một khối nhỏ cho mục tiêu dài hạn, xin lùi hạn nào.

## 2. Vì sao chọn vấn đề này

Bài toán 16 giờ việc không phải bài toán "thiếu cảnh báo". Nó có bốn nguyên nhân chồng lên nhau, mỗi cái đều có cơ sở nghiên cứu và đều có mặt trong dữ liệu Thiên Mệnh đã có:

| Nguyên nhân | Cơ sở | Dữ liệu Thiên Mệnh hiện có để nhận ra |
| --- | --- | --- |
| Ước lượng thời gian lạc quan có hệ thống (planning fallacy) | Buehler, Griffin & Ross (1994, JPSP); Kahneman & Tversky (1979). Hướng lệch ổn định, độ lớn đổi theo người và loại việc | `task.minutes` (phút dự kiến) + phiên Bế quan gắn việc (`grants[focus].task`, `minutes`) |
| Nhầm "giờ làm tự khai" với sức làm thật | Cùng họ lệch trên; người chơi khai 10 giờ, làm được 8 | Không có — **phải hỏi** (hồi chiếu cuối ngày) hoặc suy từ dấu vết |
| Việc gấp đẩy việc quan trọng ra ngoài | Zhu, Yang & Hsee (2018, JCR) "mere urgency effect" | Mục tiêu dài hạn (`period:'long'`) + lượt làm việc con / Bế quan gắn mục tiêu |
| Dời việc không nhìn ngày mai → quá tải chỉ chuyển ngày | Suy luận thiết kế; kiểm bằng mô phỏng | Lịch lặp, hạn, ngày bắt đầu |

Thiên Mệnh hiện hành (đã đọc mã `ui/journey.js`, `game/tasks.js`) hiện danh sách theo **ưu tiên rồi mới tới hạn**, mỗi dòng ghi "N phút dự kiến", không cộng tổng, không biết sức làm, không đề xuất. Trong mô phỏng, chính cách sắp này làm trễ 10–27% việc hạn cứng ở 7/8 người chơi tổng hợp (tệp kết quả, M2). NC2 (Tinh Bàn) soi quy luật quá khứ, không chạm quyết định hôm nay. GR01 cho bài học "đời thực là chất liệu, không phải tiền tệ" và chỉ ra người muốn hành động/quản lý là nhóm GR01 phục vụ yếu nhất. TN1 lấp đúng chỗ đó và **không phát thưởng cho việc làm theo kế hoạch**.

Phép thử "bỏ hết lớp tu tiên": nguyên mẫu có công tắc **Đời thường / Thiên Mệnh**; cùng căn cứ, cùng con số, cùng phương án, chỉ đổi lời và màu. Ở giọng đời thường nó là một trợ lý lập kế hoạch ngày có học và có giải thích. Nó có lý do để mở mỗi sáng nếu (và chỉ nếu) những con số nó học được là đúng với người dùng — đây là điều chưa kiểm chứng trên người thật.

## 3. Phương pháp luận: Lượng sức · Định thế · Chọn lộ · Hồi chiếu

Tên gọi mượn tinh thần cổ ("lượng sức mà làm"; *Đại Học*: "tri chỉ nhi hậu hữu định" — biết chỗ dừng rồi mới định được; *Đạo Đức Kinh* 33: "tri nhân giả trí, tự tri giả minh"). Đây là khung đặt tên, **không phải bằng chứng**. Mỗi bước có cơ chế kiểm thử được:

1. **Lượng sức (Tri Nhân).** Mỗi hiểu biết là một *giả thuyết* có: giá trị, số lần đo, độ tin (thấp/vừa/cao theo cỡ mẫu và độ phân tán), danh sách bằng chứng truy được, trạng thái do người chơi kiểm soát (đang dùng / đã xác nhận / đã rút / chỉ tính từ ngày X). Ước lượng dùng co rút Bayes về tiên nghiệm (lệch 1,25 khi chưa có dữ liệu, luôn ghi rõ là "giả định chung"), theo tầng: tiên nghiệm → nhịp chung của người chơi → từng lĩnh vực. Sức làm lấy trung vị lời tự nhìn lại, tách theo thứ trong tuần khi khác rõ. Khoảng chừa (buffer) **không cố định** mà tính từ độ dao động của chính người chơi (sức làm ± và độ lệch thời gian), giới hạn 10–30%.
2. **Định thế (Luận).** Tải = lịch cố định + Σ ước lượng × hệ số học được. Tách nguyên nhân thành từng căn cứ: lịch cố định, việc đến hạn, phần thêm do lệch ước lượng, sức làm khai khác sức làm thật, mục tiêu bị bỏ đói, việc bị dời nhiều lần, "bảy ngày tới đã kín", việc quá hạn trong lúc vắng. Nêu rõ **điều chưa biết** và giả định đang dùng (ví dụ "tạm coi hạn là cứng").
3. **Hỏi đúng câu.** Tối đa 2 câu. Một câu chỉ được hỏi khi câu trả lời có thể **đổi phương án được đề xuất** (giá trị thông tin): ví dụ "hạn báo cáo có lùi được không" chỉ hỏi khi phương án xin lùi hạn thực sự tốt hơn. Không trả lời vẫn được giúp.
4. **Chọn lộ (Kiến Mệnh).** Sinh các phương án khác nhau về bản chất: *Giữ hạn, dời phần còn lại* · *Xin lùi một hạn* (hành động bên ngoài, chỉ đề xuất khi biết hạn mềm) · *Ngày tối giản* (khi quá nặng hoặc vừa trở lại) · *Giữ nguyên, chấp nhận làm thêm* (quyền của người chơi, không bao giờ là lựa chọn được đề xuất) · *Thuận thế, nuôi mục tiêu* (khi còn chỗ). Việc đến hạn hôm nay **không bao giờ** bị tự dời. Dời việc chỉ tới ngày còn chỗ trong 7 ngày tới (đã cộng cả việc dời trước), không dời sát hạn trừ khi ngày đó còn dư gấp đôi khoảng chừa. Mục tiêu dài hạn trọn một ngày không có phút nào thì hôm nay được giữ một khối nhỏ (≤30 phút). Thói quen được rút về bản ngắn trước khi bị nghỉ, nghỉ không bị phạt.
5. **Hành.** Người chơi chọn, có thể sửa từng quyết định (nghiên cứu cho thấy người ta chấp nhận thuật toán chưa hoàn hảo hơn hẳn khi được sửa nó, dù chỉ chút ít — Dietvorst, Simmons & Massey 2018, *Management Science*). Phương án được biên dịch thành lệnh có phiên bản; lệnh chạm dữ liệu nền chạy qua **engine thật** của Thiên Mệnh; lô nguyên tử, bấm lại không nhân đôi, hoàn tác chỉ trả đúng trường đã đổi và từ chối ghi đè nếu người chơi đã tự đổi.
6. **Hồi chiếu (học).** Cuối ngày: việc nào xong, (tùy chọn) bao nhiêu phút thật, làm được khoảng mấy giờ, kế hoạch vừa/quá nhiều/quá ít, "ngày bất thường — đừng học". Phản hồi có tác dụng cụ thể, kiểm thử được: *Sai* → rút giả thuyết (và dữ liệu của nó không chảy vào nhịp chung); *Tôi đã thay đổi* → chỉ tính dữ liệu từ hôm nay; *Đây là ưu tiên của tôi* → thói quen đó luôn được giữ đủ; *Đừng đề xuất điều này* → tránh 14 ngày; *Mục tiêu đã đổi* → thôi bảo vệ mục tiêu đó.

Ranh giới nhận định: chỉ về **cách làm việc quan sát được và điều người chơi tự nói**. Không cảm xúc, động cơ, tính cách, sức khỏe. Không đọc nhật ký (không có đường mã nào tới nó; kiểm tra tĩnh và động). Mọi nguồn có thể rút quyền; rút là thôi dùng ngay, kể cả cho suy luận gián tiếp như "đã vắng bao lâu".

## 4. Giá trị vượt trội — và chỗ chưa vượt

So với **Thiên Mệnh hiện hành**: nhìn ra quá tải và nguyên nhân; bảo vệ hạn cứng tốt hơn ở 6/7 người có hạn bị trễ (thường 100% so với 76–90%), nhưng kém ở người quá tải kinh niên P8 (68% so với 73%); có đường từ nhận định tới thay đổi dữ liệu trong 1–3 thao tác; học từ phiên Bế quan đã có.
So với **lập kế hoạch theo sức chứa phổ thông** (kiểu Sunsama — trang trợ giúp của họ hiện có tác tử xếp việc quanh giờ làm và đánh dấu "judgement calls"): TN1 học sai số ước lượng và sức làm của *chính người đó*, tự chọn khoảng chừa theo độ dao động của họ, nhìn trước để không dời vào ngày đã kín, giữ chỗ cho mục tiêu dài hạn, giải thích căn cứ có thể bác bỏ, và nhớ lời bác bỏ.
So với **NC2**: NC2 chỉ phản chiếu; TN1 đưa ra nhận định và đề xuất, nhưng mọi nhận định đều mang căn cứ, độ tin và nút "Sai".

**Chưa vượt (trung thực):**
- Ưu thế lớn nhất về tính khả thi đến từ **biết sức làm thật**, và trong mô phỏng thông tin đó đến từ lời tự báo cuối ngày. Khi người chơi tự báo lạc quan như lúc khai giờ làm, tỷ lệ ngày quá tải mà kế hoạch vẫn khả thi của TN1 rơi từ 64–100% (trừ P8: 28%) xuống 14–68%. Khi đó TN1 vẫn hơn đối chứng phổ thông không đệm ở 6/7 người và hơn đối chứng có đệm ở 5/7, nhưng không đạt ngưỡng đã khóa.
- Với người **ước lượng bi quan** (P6), một mẹo phổ thông đơn giản "+25% và chừa 10%" cho kết quả khả thi tốt hơn TN1 (96% so với 71%).
- Khi việc đến **nhiều hơn hẳn sức làm trong nhiều tuần** (P8), mọi phương pháp lập kế hoạch đều thất bại; TN1 nhận ra ("bảy ngày tới đã kín") nhưng bản đầu chưa giúp được việc *giảm cam kết*.
- Thời gian thao tác thật, cảm nhận, mong muốn quay lại: **chưa có người thật thử**.

## 5. Các phương án đã loại, có lý do

| Phương án | Vì sao loại (ở bản đầu) |
| --- | --- |
| Cảnh báo cứng "hôm nay quá tải" | Không đổi quyết định; phản hồi không kèm cách làm dễ phản tác dụng (Kluger & DeNisi 1996, đã được NC2 tổng hợp) |
| Bảng điều khiển / Tinh Bàn phản chiếu (NC2) | Giữ làm lớp nhìn lại, nhưng không chạm quyết định hôm nay; cần ≥3 tuần mới có quẻ |
| Trò chuyện AI (LLM) làm lõi | Con số và tính khả thi phải truy nguyên và kiểm thử được; LLM cần khóa API, chi phí, gửi dữ liệu ra ngoài, không chạy ngoại tuyến. **Giữ làm lớp lời** có thể thêm sau, không bao giờ tự tạo con số |
| Tự động xếp lịch toàn phần (kiểu Motion) | Lấy mất quyền quyết định; cần lịch ngoài; người dùng dễ bỏ khi kế hoạch cứng sai. TN1 chỉ dùng phần "tìm ngày trống" bên trong phương án do người chơi chọn |
| Trắc nghiệm tính cách / thiên hướng gán nhãn | Dán nhãn con người, giá trị dự đoán thấp cho quyết định cụ thể, trái GAME_VISION §7 |
| Hệ quẻ / điểm số | Biến đời thực thành tiền tệ (bài học GR01); khuyến khích làm để lấy điểm |
| Thưởng EXP khi theo kế hoạch | Như trên; TN1 không có móc phần thưởng |
| Mô hình riêng cho lệch cộng / phi tuyến | Holdout P5 (lệch cộng) cho thấy mô hình nhân hiện tại vẫn đủ dùng (100% khả thi); chưa đáng phức tạp thêm |

## 6. Mâu thuẫn với nguyên tắc cũ — cần chủ dự án quyết

1. **GAME_VISION §7** ("không suy diễn cảm xúc, động cơ hay suy nghĩ"; "không tự nhận hiểu người chơi hơn chính họ"; "chỉ nhận biết nhịp hành trình"). TN1 giữ phần cấm cảm xúc/động cơ, nhưng **luận thiên hướng làm việc** (ước lượng, sức làm, cái bị bỏ trước) và **đề xuất mạnh**. Đề xuất sửa §7 thành: *"Thiên Cơ được hình thành giả thuyết về cách làm việc từ dữ liệu được phép, mỗi giả thuyết có căn cứ, độ tin, và người chơi xem/sửa/bác/xóa được. Không suy diễn cảm xúc, động cơ, tính cách, sức khỏe; khi cần, hỏi."* — **cần phê duyệt**.
2. **Nguyên tắc NC2** (chỉ dữ kiện, cấm "bạn nên"). Chỉ đạo 17/12 đã mở; cần ghi chính thức để các luồng khác không tiếp tục áp quy tắc cũ.
3. **Dữ liệu mới**: sổ Tri Nhân Lục (khóa riêng), cài đặt giờ làm, câu trả lời hỏi đáp/hồi chiếu, lịch cố định trong ngày (tạm thời). Nền cần thêm **ngày dự định làm** tách khỏi ngày bắt đầu (`start` bị khóa sau khi có tiến độ — xem hồ sơ Max). Mọi thay đổi bản lưu chính thức cần phê duyệt.
4. **Không phần thưởng**: đề xuất giữ TN1 hoàn toàn ngoài kinh tế EXP/linh thạch.

## 7. Trạng thái và bước tiếp theo

**Bảo lưu kỹ thuật.** Đã chứng minh: vòng Lượng sức → Định thế → Chọn lộ → Hành → Hồi chiếu chạy trọn trên bản lưu v2 qua engine thật; quyền dữ liệu, hoàn tác, chống nhân đôi, học từ phản hồi đều có kiểm thử; mô phỏng cho thấy lợi ích rõ khi người chơi ước lượng thiếu và tự báo sức làm trung thực. **Chưa chứng minh**: giá trị trên người thật; độ bền khi lời tự báo lạc quan; giúp được người quá tải kinh niên. Theo chính ngưỡng đã khóa, M1/M3/M4 **chưa đạt** (chi tiết ở tệp 02). Không có lỗi chặn đã biết trong phần mã sau đợt sửa theo phản biện, nhưng giá trị chưa đủ để gọi là ứng viên nghiệm thu.

Đề xuất cho lần cập nhật tiếp theo — chọn theo kết quả, không theo lịch:

1. **Thử thật 14 ngày** (rẻ nhất, quyết định nhất). Chủ dự án tự dùng nguyên mẫu với **bản sao dữ liệu của chính mình** (nút "Nạp bản sao lưu của tôi"; không ghi ngược vào game). Thiết kế A-B: 3–4 ngày chỉ ghi chép (không xem phương án), rồi 10 ngày dùng. Đo: ngày khả thi tự đánh giá (1–5), hạn cứng trễ, phút cho mục tiêu dài hạn mỗi tuần, số lời khuyên bị bác và lý do, thời gian từ mở tới áp dụng, "mai có muốn mở lại không". Điều kiện loại: sau 10 ngày tự đánh giá kế hoạch "vừa sức" không tăng, hoặc ≥30% đề xuất bị bác vì "không hợp".
2. **Đo sức làm từ dấu vết, không chỉ từ lời tự báo** — phần học quan trọng nhất còn thiếu (lỗ hổng mà phản biện độc lập chỉ ra). Ví dụ: phút Bế quan + lượt xong × thời lượng đã học, đối chiếu với lời tự báo để học cả độ lạc quan khi tự báo.
3. **Giúp giảm cam kết** khi "bảy ngày tới đã kín": đề xuất bỏ/chia nhỏ/giao lại/xin lùi hàng loạt, có soạn sẵn lời nhắn.
4. Sau khi 1–3 có kết quả: mới bàn tích hợp vào Chấp Mệnh theo hồ sơ ở tệp 03, và lớp Văn Đạo cho giọng Thiên Cơ.

## 8. Nguồn và mức chắc chắn

- Đã kiểm trong phiên này: Dietvorst, Simmons & Massey (2018) *Management Science* 64(3):1155–1170 (trang IDEAS/RePEc, Wharton); Zhu, Yang & Hsee (2018) *Journal of Consumer Research* "The Mere Urgency Effect" (trang OUP); trang trợ giúp Daily Planning của Sunsama (cơ chế "judgement calls", truy cập 17/12/2026).
- Dẫn theo hiểu biết sẵn có, **chưa đọc lại bản gốc trong phiên**: Buehler, Griffin & Ross (1994) JPSP 67(3); Kahneman & Tversky (1979) về "intuitive prediction"; Kluger & DeNisi (1996), Gollwitzer & Sheeran (2006) — hai nguồn sau đã được NC2 tổng hợp kèm số liệu.
- Kinh điển phương Đông dùng làm cách đặt tên và tinh thần, không làm căn cứ khoa học.
- Mọi con số hiệu quả trong tài liệu này là **mô phỏng do Claude dựng**, không phải dữ liệu người dùng.
