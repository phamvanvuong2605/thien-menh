# Khai Nguyên 01 · bảo toàn, hiểu lịch, một ngày trọn vẹn

**Nền:** `integration/02-3` @ `0b02dea`. **Phiếu:** #61 (C-01), #63 (C-02), #64 (C-03). Bản bảy ngày `49f1ba3` và `main` không đổi.

## C-01 · Mất tiến trình
Đối chiếu lại #56, #57, PR 58 trên nền: mọi phát hiện còn nguyên. Khi viết ca thất bại trước lúc sửa thì tìm thêm hai đường nữa.

| Đường mất hoặc sai | Ai tìm | Trên nền | Sau sửa |
|---|---|---|---|
| Chọn lại một bản cũ, nhập ngay tệp khác khi bộ nhớ chật | Codex #57 | mất bản vừa chọn | còn, hoặc dừng và mời tải ra tệp |
| Quay về bản cũ, bật tắt một thiết lập, nhập tệp khi đầy bộ nhớ | Gemini #56, lỗi 1 | mất bản cuối, qua nút thật | như trên |
| Khôi phục hỏng giữa chừng để lại khóa `pre-*`, làm mất ô khác dù báo "chưa có gì thay đổi" | Gemini #56, lỗi 2 | vỡ giao dịch | mọi khóa y như trước |
| Ghi từ bản đọc đã cũ | Codex #57 câu 2, Gemini lỗi 3 | ghi sai nguồn gốc, hôm sau mất bản | từ chối, không khóa nào đổi |
| Tắt máy đúng lúc đang hoàn lại | Claude | một bản vắng mặt trong khoảnh khắc ấy | luôn đủ bản ở mọi bước ghi |
| Bản giữ "trước nâng cấp" chiếm hết chỗ của chính lần lưu | Claude | không lưu được việc, dù còn chỗ | bản giữ ấy nhường |

**Hai gốc chung**
1. *Nhãn "tệp nhập thử, được phép bỏ" gắn nhầm người.* Nó gắn cả cho bản vốn nằm trong trình duyệt, và sống lại khi người chơi đã dùng bản ấy. Nay chỉ nội dung thật sự đến từ ngoài mới mang nhãn, thao tác đầu tiên gỡ nhãn vĩnh viễn, và việc ghi nhãn không bao giờ khiến một bản nào nhường chỗ. Không có nhãn nghĩa là được bảo vệ.
2. *Giao dịch không bao hết những khóa nó chạm.* Nay `GUARDED` có đủ mọi khóa, hoàn lại bằng cách ghi đè tại chỗ trước rồi mới dọn. Bộ nhớ hỏng hẳn giữa chừng thì để nguyên bản thừa và nói thật là chưa hoàn lại được.

`write(storage,state,{from})`: `from` là trạng thái do `read` trả về mà thao tác đã áp lên. Bản chính không còn đúng từng chữ như lúc đọc thì lần ghi bị từ chối. Cả bốn nơi ghi trong `ui/app.js` đều nêu `from`, có bài kiểm canh. Sau mỗi lần ghi có đọc lại; không khớp thì báo, không báo thành công sai. Cấu trúc bản lưu không đổi.

**Bằng chứng**
- `tests/bao-toan.test.js`, 10 ca: 7 ca hỏng trên nền, đạt cả 10 sau sửa. Ba ca còn lại canh cho hành vi vốn đúng không bị đổi.
- `tests/mat-tien-trinh.test.js` của Gemini, nhận từ PR 58. Ba ca tái hiện đã đảo sang khẳng định bảo toàn và đều hỏng khi trả `game/storage.js` về nền. Chạy riêng 32.000 chuỗi có hạt giống mới, không mất bản nào.
- `tests/phuc-hoi.test.js`: chạy riêng 5.000 vòng, hai hạt giống.
- `tools/review-recovery.mjs`: thêm đúng chuỗi của Gemini bằng nút thật trong Chromium, bộ nhớ lấp tới từng ký tự. Nền 42 đạt 1 hỏng, bản sửa 43 đạt.

**Giới hạn:** khóa `nguon` bị sửa tay cho trỏ sai vẫn đánh lừa được trò chơi (ca 7 của Gemini). Chưa kiểm Windows, Firefox, Safari. Codex đã kiểm độc lập và **chặn** `c849a6e`, xem mục K-01.

**Lần hỏng đầu của chính bản sửa:** commit `8e6c00e` đạt mọi bài trình duyệt nhưng làm hỏng hai ca cũ trong `engine` và `journey` (xóa nhãn khi không có nhãn, bỏ bản gốc cấu trúc 1 lúc khôi phục), vì trước khi ghi tôi chỉ chạy các bài liên quan. Đã sửa mã ở `13b1c65`, giữ nguyên bài kiểm; vòng đầy đủ trên `13b1c65` đạt 13/13, thêm 32.000 chuỗi và 2.500 vòng với hạt giống khác.

## K-01 · Codex chặn, sửa vòng hai
Codex tìm ra hai lỗi P0 trên `c849a6e`. Cả hai dựng lại được, và lần theo chúng thì lộ thêm một lỗi nữa.

| Lỗi | Ai tìm | Gốc | Nay |
|---|---|---|---|
| Hoàn lại xóa ô đang giữ bản duy nhất của B | Codex | Dọn ô thừa mà không hỏi nội dung của nó đã có chỗ khác chưa | Trước mỗi lần xóa hay ghi đè đều đọc lại bộ nhớ; bản duy nhất thì ô ấy đứng yên |
| Hai tab cùng báo đã ghi, mở lại mất một việc | Codex | Khóa nhả ra trước khi `localStorage` kịp sang cửa sổ kia | Mọi lần ghi qua `game/khoa-luu.js` |
| Ô nhường chỗ cho bản đầu ngày không trả lại được, lần nhập vẫn đi tiếp và ghi đè bản chính | Claude, chạy ngẫu nhiên | Lỗi bị xem như chỉ thiếu bản dự phòng | Lần nhập dừng lại |

**Web Locks không đủ.** Hai tab tăng một con số dưới Web Locks trong Chromium: mất 284/3.000 lượt với bản lưu rỗng, 1.499/3.000 với bản lưu 60 KB. Cửa mới xếp hàng bằng một giao dịch IndexedDB và nhớ dấu 64 lần ghi gần nhất. Cửa sổ nào còn thấy một dấu cũ thì chờ; quá hai giây thì từ chối và nói chưa có gì được ghi. Cùng phép thử, hơn 15.000 lượt, có hay không có Web Locks: mất 0.

Bản lưu vẫn chỉ nằm trong `localStorage`, cấu trúc không đổi. Kho IndexedDB chỉ có dấu vân. Không có cả IndexedDB lẫn Web Locks thì trò chơi từ chối ghi thay vì ghi liều.

**Vì sao bài kiểm cũ không thấy:** ca "tắt máy sau bất kỳ bước ghi nào" ném lỗi khẳng định ngay trong thao tác bộ nhớ, và chính `catch` của phần hoàn lại nuốt mất. Nay ghi sổ rồi chấm ở ngoài. Ba ca mới hỏng trên `c849a6e`, đạt trên bản sửa. Chạy ngẫu nhiên 184.532 lần khôi phục với lỗi ghi và lỗi xóa bất kỳ, sáu ô có tiến trình riêng, không bản nào vắng mặt ở bước nào.

**Lần hỏng khi sửa:** vòng đầu trên `6b8ea8a` làm hai bài bảy ngày treo. Kịch bản tua một phút mỗi 6 ms; một lần ghi qua cửa mới thường mất 1 ms nhưng khi máy bận có lúc lên 75 ms, nên đồng hồ giả tưởng máy đã ngủ. Kịch bản nay chờ lần ghi xong rồi mới tua, tiêu chí chấm giữ nguyên. Ngoài đời ngưỡng ấy là 75 giây.

**CI đỏ trên `5d9064c`:** hai ca hai tab mới hỏng trên máy chậm. Ca thứ nhất đóng tab một khi nó chưa ghi và chưa báo gì; dựng lại được 2/6 lượt với tab chậm 12 lần, còn khi chờ cả hai tab báo "Đã ghi" thì không lượt nào thiếu. Ca thứ hai ghi 4/4, không mất, chỉ thua ngưỡng số lượt. Nay ca một đòi cả hai tab phải báo đã ghi, ca hai ghi đủ 40 lượt cố định. Trên cửa ghi kiểu cũ cả hai ca vẫn hỏng. Thêm 139 tab mở giữa lúc tab khác ghi dồn, 16.549 lượt: mất 0.

Cách sửa này về sau vẫn bị Codex tìm ra khe hở và đã được thay hẳn, xem mục "Bản lưu chính trong IndexedDB" bên dưới.

## K-01 · Codex chặn lần hai tại `dce037c`
Phần hoàn lại đã qua kiểm. Còn hai điểm.

| Lỗi | Trạng thái |
|---|---|
| P0: giao dịch ghi dấu bị hủy sau khi bản lưu đã đổi thì cửa sổ kia vẫn ghi đè được | **Còn.** Chạy lại đoạn của Codex ba lượt: mất A3 ở 2/3 lượt có đệm 60.000 ký tự, không Web Locks |
| P1: phần hỏng cất ở `.hong` bị phần hỏng mới thế chỗ | Đã sửa: phần cũ đứng yên, phần mới phải tải ra tệp trước. Ca mới hỏng trên `dce037c`, nay đạt; kiểm cả bằng nút thật |

P0 không vá dứt điểm được khi bản lưu nằm ở `localStorage` còn thứ tự ghi nằm ở IndexedDB: hai kho không cùng xong hay cùng hủy. Ngày 29/12/2026 Vương quyết định **chuyển bản lưu chính sang IndexedDB**.

## K-01 · Bản lưu chính trong IndexedDB
`game/kho-luu.js` thay `game/khoa-luu.js`. Mỗi thao tác là một giao dịch ghi: đọc số phiên bản, nạp các ô vào bản nháp, chạy đúng luật cũ của `game/storage.js` trên bản nháp, rồi ghi mọi ô đã đổi cùng số phiên bản mới. Bản chính, bản đầu ngày, các bản cũ, phần hỏng và phả hệ đều cùng một giao dịch. Chỉ báo xong khi giao dịch khép lại; bị hủy thì bản nháp bỏ đi.

| Tình huống | Hành xử |
|---|---|
| Lần mở đầu | Chép nguyên mọi ô `localStorage` sang, đọc lại đối chiếu trong cùng giao dịch. Ô cũ không bị sửa hay xóa |
| Bản trò chơi cũ còn mở và ghi tiếp | Kho chưa dùng thì lấy theo, và mọi tiến trình chỉ còn trong kho được mang theo vào ô bản cũ. Đã dùng, hoặc không đủ ô để mang theo, thì bản chính trong kho đứng yên, phần mới được cất riêng. Trường hợp nào cũng báo |
| Cửa sổ khác vừa khôi phục tiến trình khác | Mỗi tiến trình có một mã đời trong kho. Thao tác từ màn hình, chữ gõ dở hay hộp thoại của tiến trình trước bị từ chối trong giao dịch, chữ còn nguyên, gửi lần nữa mới ghi |
| Không mở được kho | Xem và xuất được, không ghi, không tự chuyển sang nơi ghi thứ hai |
| Kho bị trình duyệt xóa | Dựng lại từ lúc chuyển và nói rõ, mời nhập tệp mới hơn |
| Máy hết chỗ | Thử lại trong khuôn chật dần: bản cũ đứng yên, rồi nhường chỗ. Vẫn không đủ thì từ chối, không đổi gì |
| Giao dịch bị hủy | Báo "Chưa có gì được ghi", chữ còn trong ô, gửi lại vào đúng một lần |

Codex đề nghị thêm mã thao tác duy nhất để thử lại không cộng đôi. Chưa làm: chỉ thử lại sau khi trình duyệt báo hủy, và hủy thì không để lại gì, nên không có gì để cộng đôi.

**Bằng chứng**
- Node, kho giả: 20 ca trong `tests/kho-luu.test.js`, gồm 45 kiểu hủy với hai cửa sổ. Chạy ngẫu nhiên 8.849 hồ sơ, 2 đến 3 cửa sổ, hủy tới 50% lần ghi và đóng kho giữa chừng: 102.552 việc báo xong, còn đúng 102.552.
- Chromium thật, `tools/review-kho.mjs`, 26 điểm kiểm: ma trận hủy của Codex với bản lưu nhỏ và 60 KB; 8 tab mở giữa lúc tab khác ghi dồn; hai cửa sổ cùng tạo nhân vật; giết trình duyệt bốn lần giữa lúc ghi, báo xong 214 việc, mở lại còn 214.
- Lúc máy bận, `tools/review-kho.mjs` lộ thêm một lỗi có từ trước: cửa sổ kia vừa ghi thì cửa sổ này vẽ lại, ô đang gõ mất con trỏ và phím Enter rơi ra ngoài. Đã sửa ở `ui/app.js` (`heldField`); phép kiểm mới hỏng trên bản chưa sửa.
- Nâng cấp thật từ bản `49f1ba3` trên cùng địa chỉ, cửa sổ cũ còn mở, rồi quay về bản cũ.

**Codex vòng 3 (`b4c3ccf`), hai lỗi, đều dựng lại được và đã sửa**
- Ghi nhầm tiến trình: việc gõ khi màn hình còn hiện An rơi vào Bình vừa được khôi phục ở cửa sổ kia. Sửa bằng mã đời ở trên. Phép kiểm giao diện hỏng trên `b4c3ccf`.
- Mất bản cuối: bản trò chơi cũ chỉ giữ một bản trước khi nhập, mà kho chưa dùng lại chép đè nguyên theo nó. Nay `carry` trong `game/storage.js` đối chiếu từng ô trước. Đoạn mã của Codex giữ đủ A1, B1, P1, X1. Bản cũ chỉ đổi ở ô phụ cũng được nhận ra.
- Chạy ngẫu nhiên có trộn khôi phục, bản cũ ghi xen và hủy giao dịch: 3.739 hồ sơ, 38.147 việc báo xong, 0 mất, 0 ghi nhầm tiến trình.

**Codex vòng 4 (`fff8dc6`)**
- Mất bản cuối nếu tải tệp hỏng: khi mọi ô đã đầy, trò chơi coi "đã bấm tải" là "đã có tệp". Nay phải chọn lại đúng tệp vừa tải; trò chơi đọc tệp và so đủ từng chữ, rồi so lại lần nữa trong giao dịch. Ca trình duyệt chặn tải đã vào `tools/review-recovery.mjs`.
- Hai bản cùng dùng IndexedDB nhưng khác luật ghi: kho nay mang số giao thức 2. Trình duyệt đóng kho ở cửa sổ chạy giao thức cũ và không cho mở lại. Đã thử với đúng gói `b4c3ccf`: cửa sổ cũ bị từ chối ghi, chữ còn nguyên.
- Tệp xuất lớn hơn 5 MB nay nhập lại được. Lời xác nhận khôi phục và bỏ phần hỏng chỉ có giá trị với đúng nội dung đã hiện lúc hỏi.

**Cái giá và giới hạn**
- Khi mọi ô đã đầy, bản bị thay chỉ còn trong tệp người chơi vừa đối chiếu. Trò chơi nói rõ điều đó.
- Quay về bản trò chơi cũ trên cùng địa chỉ sẽ thấy tiến trình lúc chuyển. Muốn mang phần mới về thì xuất tệp.
- Đóng tab giữa phiên tập trung thường không kịp ghi "tạm dừng", mở lại sẽ hỏi xác nhận. Hai bản trước cũng vậy khi đo cùng cách.
- Trình duyệt vẫn có thể tự xóa kho khi máy cạn chỗ, như với `localStorage`. Xuất tệp vẫn là bản sao duy nhất nằm ngoài trình duyệt.
- Giết tiến trình không phải là mất điện. Chưa kiểm mất điện thật, Windows, Firefox, Safari.

## C-02 · Đọc hiểu lịch
Đáp án của G-05 giữ nguyên từng chữ, chỉ gỡ dấu `dang_sai` ở câu đã đạt. Điểm dưới đây là **điểm sau sửa trên đề đã biết**, không phải điểm mù.

| Bộ G-05 | Lần chạy mù (Gemini) | Sau sửa |
|---|---|---|
| Rõ nghĩa | 25/40 | 40/40 |
| Dễ nhầm | 22/30 | 30/30 |
| Hai nghĩa | 9/30 | 27/30 |

Ba câu còn lại (095, 097, 100) hiểu đúng và có nút đổi nghĩa, nhưng khóa ghi khác cách bộ đọc biểu diễn (`weekly`, mốc "sau 2h" nằm ở `gio`). Theo phiếu, đề không sửa, dấu giữ lại kèm lý do.

**Lỗi gây hại đã đóng:** "vì 17h khóa cổng" thành giờ bắt đầu thay vì hạn; ngày vừa qua bị hẹn sang năm sau; ngày trong tên sự kiện cướp ngày của hạn; số nhà và gam thành lịch; "8h sáng" ghi lúc 15:30 nằm lại trong quá khứ. Câu có hai cách hiểu nay luôn có một nút đổi nghĩa. Ngày xa hơn nửa năm hiện cả năm.

**Tìm thêm khi đối chiếu, có từ trước:** mở "Sửa câu ghi" của một việc hôm nay đã qua giờ rồi bấm Lưu thì việc **tự nhảy sang ngày mai**. Trên lưới 324 tổ hợp ngày, giờ, hạn, bản cũ lệch 64, bản mới lệch 0.

**Đối chiếu cũ mới:** 15.995 câu ghép ở ba thời điểm: 294 câu đổi nghĩa, đều thuộc các nhóm trên; mở sửa rồi lưu lại lệch 0 câu.

**Đo mù thật.** Hai bộ câu mới do một trợ lý viết khi không được xem bộ đọc, khóa SHA-256 rồi chấm đúng một lần trước khi sửa:

| Bộ | Mã băm | Nền `0b02dea` | Bản sửa lúc chấm | Câu sai lịch, nền → sửa |
|---|---|---|---|---|
| 1 · 60 câu | `f520f45d` | 41 | 41 (`90c795e`) | 9 → 9 |
| 2 · 80 câu | `5673c0d3` | 58 | 67 (`a18810f`) | 19 → 8 |

Bộ 1 cho thấy 97/100 ở G-05 phần lớn là khớp với đề đã biết: trên câu lạ, bản sửa đầu không hơn nền. Sau khi sửa theo họ lỗi của bộ 1, bộ 2 mới có tiến bộ thật. Cả hai bộ nay chỉ còn là bài canh hồi quy (`tests/cau-mu.test.js`): lịch đúng 140/140, còn 7 câu thừa chữ trong tên. **Ước lượng trung thực cho câu lạ hiện nay: khoảng 9 trên 10 câu đúng lịch**, và người viết câu là máy, không phải người dùng thật.

**Việc chen ngang:** "họp từ bây giờ tới 16h", "đang họp tới 16h" trước đây thành hạn chót; nay là cuộc họp đang diễn ra.

**Từ G-07 của Gemini:** "báo cáo tài **chính** 2h" từng thành hẹn 09:00 và mất chữ "chính"; "tiến **độ**" mất chữ; "gấp" ở cuối câu không được nhận; "4h trước 21h" từng thành hẹn 16:00. Cả bốn đã sửa, có ca ngược: "mua ghế gấp", "lưu số khẩn cấp" giữ nguyên tên.

## C-03 · Một ngày trọn vẹn
Bản lưu, thưởng, đồng hồ và bộ xếp lịch không thêm gì mới. Ngày mai và phần đối chiếu đều tính lại lúc xem.

| Lúc | Trước | Nay |
|---|---|---|
| Tối, chuẩn bị mai | Ghi xong thì cảnh báo trùng giờ biến mất, việc mai nằm trong ngăn đóng | Ngày mai hiện ngay dưới "Bây giờ": cần bao nhiêu, trống bao nhiêu, trùng hẹn, lỡ hạn. Sửa tại chỗ, chọn việc mở đầu |
| Sáng | Mời việc đứng đầu danh sách, thường là việc vặt còn sót | Đúng việc đã chọn tối qua, một chạm là chạy |
| Trống 20 phút, không việc nào vừa | Thẻ không có nút nào | "Bắt đầu một phần …" |
| Họp chen ngang | "Đang họp gấp tới 12h" thành hạn chót, dài 30 phút | Thành cuộc họp đang diễn ra; một chạm cất phần dở rồi vào họp; họp xong việc dở trở lại đúng số phút còn thiếu |
| Việc dài hơn 2 giờ | Đồng hồ dừng, không có lối làm tiếp | "Làm tiếp" ghi phần đã làm rồi đo tiếp |
| 16 giờ việc | Vừa mời làm Báo cáo quý, vừa khuyên dời chính nó | Khuyên dời hai việc xếp cuối |
| Mọi việc đều có hạn mà thiếu giờ | Chỉ khuyên bỏ giờ nghỉ hoặc thức thêm | Gợi ý bỏ một buổi việc lặp trước |
| Việc 20 giờ, sáng sớm | "Đã quá 22:00. Khép ngày được rồi" lúc 08:00 | Nói cần 20 giờ, còn 13 giờ, mời làm một phần; có hạn 5/1 thì nói mỗi ngày chừng 2 giờ 15 phút là kịp |
| Tối, khép ngày | Không có đối chiếu | Xong mấy việc, bao nhiêu phút đã xác nhận, việc nào lệch ước tính, một dòng đúc kết |
| Mở lại lúc 00:30 | Giục làm việc ngay | Nói về hôm qua, nhìn tới sáng nay |

**Số chạm, cùng một kịch bản, 1280×800**

| Chặng | Nền `0b02dea` | Nay |
|---|---|---|
| Tối: sửa va chạm, dời hai việc | 9, phải tự nhớ có va chạm | 9, gồm cả chọn việc mở đầu và ghi đúc kết |
| Sáng, bắt đầu đúng việc chính | không đo trọn; thẻ mời "Dọn hòm thư" | 1 |
| Ghi họp gấp, vào họp, xong họp, quay lại | không đo; câu bị hiểu sai | 5 |

**Đối chứng độc lập:** kịch bản sáu tình huống của Gemini, khóa trước khi sửa, chạy nguyên văn trên hai bản. TH-1, 2, 3, 4, 5b đổi theo hướng Gemini nêu, không trường nào xấu đi. TH-6 lúc 22:05 vẫn hỏi cuộc hẹn chưa xác nhận trước, thẻ khép ngày nằm ngay dưới.

**Chưa làm, có lý do**
- Giờ bắt đầu ngày cố định 08:00 và giới hạn 2 giờ mỗi phiên nằm trong bản lưu hoặc bộ kiểm bản lưu. Phải có quyết định kiến trúc.
- Phút trôi qua giữa lúc đồng hồ chạm 2 giờ và lúc bấm "Làm tiếp" không được ghi. Tự ghi hộ sẽ thành thời gian không ai xác nhận.
- Ngưỡng sức làm một ngày (Gemini đề xuất): chưa có dữ liệu của người dùng thật nên chưa đặt con số.
- Việc nhiều ngày mới có câu nói mỗi ngày cần bao nhiêu, chưa được tự xếp từng phần vào các ngày. Đây là chỗ Motion và Reclaim còn hơn.

**Hai lỗi chỉ thấy khi xem ảnh:** lời khuyên tự mâu thuẫn ở ngày 16 giờ việc, và lời khuyên cất luận văn có hạn vào "Để ngỏ". Mọi bài kiểm lúc ấy đều đạt.

**Lần hỏng ở vòng cuối:** `1b152f1` hỏng một ca nhiều tab (26/27). Tôi giấu hộp gỡ quá tải buổi tối vì thẻ phía trên đã có nút dời, nên người chơi không còn thấy tên việc sắp bị dời. Đã trả hộp lại, giữ nguyên bài kiểm.

## Bằng chứng nào là của ai
Mọi con số trên là máy chạy: Node, Chromium trên Linux, đồng hồ giả lập. Chưa có người nào dùng bản này. Chưa kiểm Windows, Firefox, Safari, điện thoại cầm tay.
