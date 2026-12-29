# Hợp đồng kiểm định vòng III

Viết và khóa bằng commit **trước khi** chạy. Kết quả chỉ ghi thêm vào cuối, không sửa phần trên.

## Vì sao đổi bãi thử

Hai vòng trước, AI viết đề rồi AI chấm. Vòng này sự thật phải do **phép tính** quyết, trên những hệ **không phải do chúng tôi nghĩ ra**. Bãi thử chính là 73 mô hình động lực mà các nhà sinh học đã công bố (bộ Cell Collective, lấy từ gói `cana` 1.0.0 trên PyPI, giấy phép MIT). Mỗi mô hình có từ 5 tới 321 yếu tố, mỗi yếu tố bật hoặc tắt theo các yếu tố khác. Luật đã biết trọn, nên thả hệ chạy là biết chắc nó về đâu.

**Giới hạn phải nhớ:** đây là tế bào, không phải đời người. Nó trả lời "một hệ nhiều điều dính nhau thì vận động ra sao", không trả lời "đời bạn ra sao".

## Định nghĩa đo được

| Chữ | Nghĩa ở đây |
|---|---|
| **Kết cục** | Trạng thái hay vòng lặp mà hệ dừng lại |
| **Thế** | Kết cục hệ sẽ tới nếu không ai đụng vào |
| **Một chạm** | Đổi đúng một yếu tố, đúng một lúc, rồi buông tay. Không giữ |
| **Đòn bẩy** | Một chạm làm kết cục khác hẳn: ít nhất 10% yếu tố bên trong có mức hoạt động khác đi (chênh từ 0,5 trở lên) |
| **Bước dọn đường** | Một chạm *không* đổi kết cục, nhưng nhờ nó mà chạm thứ hai về sau tới được một kết cục trước đó không một chạm nào tới được |

Môi trường (yếu tố không có gì chi phối) chọn ngẫu nhiên rồi giữ yên, không được chạm.

## Giả thuyết và ngưỡng

Con số so với ngưỡng là **trung vị theo họ mô hình** (các bản gần giống nhau tính là một họ).

| Mã | Giả thuyết | Đứng nếu |
|---|---|---|
| **Đ1** | Đòn bẩy nhỏ thì hiếm | Trong mọi (yếu tố, thời điểm) lúc hệ còn đang chuyển, không quá 10% là đòn bẩy |
| **Đ2** | Đòn bẩy có lúc | Trong những yếu tố từng là đòn bẩy, không quá 50% bấm lúc nào cũng được |
| **Đ3** | Chỗ nổi nhất không phải chỗ đòn bẩy | Chạm vào yếu tố nối nhiều nhất đạt dưới một nửa tỉ lệ của cách chọn tốt nhất |
| **Đ4** | Kiến Cơ là có thật | Trong những cặp (chỗ đứng, kết cục mong muốn) không một chạm nào tới được, ít nhất 10% tới được nhờ dọn đường rồi mới chạm |
| **Đ5** | Dọn đường được cả khi *chưa biết* sẽ muốn gì | Chọn bước dọn đường mở nhiều cửa nhất, đoán bằng **bộ luật sai 10%** và chỉ dò 60 lần, vẫn tăng khả năng tới đích ít nhất 5 điểm so với không dọn gì, và hơn dọn bừa. Đích rút ngẫu nhiên theo mức hay gặp, người chọn không được biết |
| **Đ6** | Có lúc phải chờ | Trong những cặp có đòn bẩy, ít nhất 10% là bấm ngay thì trượt, đợi thì được |
| **N1** | Chỉ nhìn thì dễ lầm nhân quả | Đoán "ai chi phối ai" từ quan sát suông: trúng không quá 60% |
| **N2** | Thử một chút thì rõ hơn | Cùng số lần nhìn, có chen chạm ngẫu nhiên: trúng hơn ít nhất 15 điểm |
| **K1** | Nhìn lại cũng dễ lầm | Khi năm việc đã xảy ra và kết cục đã đổi, cách đoán đơn giản tốt nhất (việc cuối, việc gây xáo trộn lớn nhất ngay sau đó, việc gây xáo trộn lớn nhất sau ba nhịp, yếu tố nối nhiều nhất) chỉ trúng không quá 60%. *Trúng* là: bỏ việc ấy đi thì kết cục đã khác hẳn |

**Phép kiểm độ bền.** Chạy lại với cách cập nhật khác (từng yếu tố lần lượt theo một thứ tự ngẫu nhiên cố định, thay vì cùng lúc). Giả thuyết nào đổi phán quyết giữa hai cách thì ghi là *không vững*.

**Nếu Đ4 và Đ5 cùng trượt**, Kiến Cơ chỉ còn là một lời khuyên hay, và vòng này không dựng gì trên nó.

---

## Kết quả lượt một

Chạy 29/12/2026, hạt 7. Thực ra có **74** mô hình, gộp thành 52 họ. Cột hai là phép kiểm độ bền. Số đầy đủ: `lab/the-co-iii/do-luong/ket-qua.json`.

| Mã | Cùng lúc | Lần lượt | Phán quyết |
|---|---|---|---|
| Đ1 đòn bẩy trong mọi chạm | 0% (trung bình 2%) | 0,7% (trung bình 2,1%) | **Đứng.** Hơn nửa số họ gần như không có đòn bẩy nào |
| Đ2 bấm lúc nào cũng được | 5% | 18% | **Đứng** |
| Đ3 nối nhiều nhất so với tốt nhất | 41% | 17% | **Đứng**, nhưng vẫn hơn chọn bừa (13% và 9%) |
| Đ4 tới được nhờ dọn đường | 35% | 25% | **Đứng.** Song 83–94% trong đó làm hai chạm *cùng lúc* cũng được: phần lớn là chuyện "cần hai điều kiện", ít khi là chuyện thứ tự |
| Đ5 dọn đường khi chưa biết đích, luật sai 10% | +0,0 điểm | +0,0 điểm | **Trượt.** Luật *đúng* thì +7,4 và +2,3. Dọn bừa: +0,0 |
| Đ6 bấm ngay thì trượt | 27% | 29% | **Đứng** |
| N1 quan sát suông | 70% | 45% | **Không vững** |
| N2 chen thử, hơn bao nhiêu | +11 | +6 | **Trượt** ngưỡng 15 |
| K1 cách đoán đơn giản tốt nhất | 94% | 99% | **Bác bỏ.** So hai nhánh chỉ ba nhịp là đủ biết việc nào đã đổi kết cục. Đoán "việc cuối cùng" thì chỉ trúng 23–26%, bằng đoán bừa |

**Đọc ra điều gì.** Đ4 đứng mà Đ5 trượt: có những khả năng chỉ hiện ra khi đã dọn đường, nhưng muốn dọn đúng khi chưa biết đích thì phải *hiểu luật*. Hiểu sai một phần mười là lợi ích mất gần hết. Vậy nút thắt của Kiến Cơ không phải là siêng chuẩn bị, mà là hiểu đúng.

---

## Lượt hai, khóa trước khi chạy

Câu hỏi: hiểu sai thì mất bao nhiêu năng lực, và lấy lại bằng cách nào? Đây là phép thử cho "tri thức chuyển thành năng lực": không chấm điều đã học, chấm việc *làm được* nhờ điều đã học.

**Việc phải làm:** mỗi nhịp nhìn trạng thái thật; được chạm **một lần duy nhất**; phải đưa hệ tới một kết cục cho trước. Người chọn chỉ có bộ luật của mình. Chỉ tính những cặp mà thật sự có đòn bẩy. Đối chứng: chạm bừa.

**Học lại**, bốn trăm nhịp quan sát, biết ai dính với ai nhưng hiểu sai *dính ra sao*:
- *Nhìn*: để hệ tự chạy, 8 lần xuất phát, mỗi lần 50 nhịp.
- *Thử*: như trên, mỗi nhịp chạm bừa một yếu tố.
- *Thử có chọn*: mỗi nhịp chạm vào chỗ làm lộ ra nhiều điều chưa từng thấy nhất.

Con số là **trung bình theo họ**, vì trung vị của nhiều đại lượng ở lượt một bằng không.

| Mã | Đứng nếu |
|---|---|
| **T1** | Luật sai 10% làm mất ít nhất nửa phần hơn so với chạm bừa |
| **T2** | *Thử* lấy lại ít nhất nửa phần đã mất |
| **T3** | *Thử* hơn *Nhìn* ít nhất 10 điểm |
| **T4** | *Thử có chọn* hơn *Thử* ít nhất 5 điểm |
| **T5** | Học bằng *Thử có chọn* xong, dọn đường khi chưa biết đích lấy lại ít nhất nửa phần lợi của luật đúng |
| **T6** | Đ1, Đ2, Đ3, Đ4, Đ6 giữ nguyên phán quyết trên những mô hình chưa dùng (kho PyBoolNet, bỏ mọi mô hình trùng với bộ đầu) |

Ngoài ra dò liều: luật sai 1%, 3%, 10%, 30%. Phần này chỉ để mô tả, không có ngưỡng.

## Kết quả lượt hai

Hạt 11, 82 mô hình (74 cũ, 8 mới). Hai mô hình trong mười mô hình định thêm bị loại trước khi chạy vì trùng nội dung với bộ đầu.

**Đưa hệ tới đích bằng một chạm, theo mức hiểu sai luật** (tỉ lệ thành, hai cách cập nhật):

| Người chọn | Thành |
|---|---|
| Hiểu đúng | 100% (theo định nghĩa của bài) |
| Sai 1% | 81% · 79% |
| Sai 3% | 47% · 52% |
| Sai 10% | 16% · 13% |
| Chạm bừa | 7% · 7% |
| **Sai 30%** | **0,5% · 0,6%** |
| Sai 10%, rồi *nhìn* 400 nhịp | 78% · 79% |
| Sai 10%, rồi *thử* 400 nhịp | 87% · 92% |
| Sai 10%, rồi *thử có chọn* | 93% · 87% |

| Mã | Phán quyết |
|---|---|
| T1 | **Đứng.** Mất hơn chín phần mười phần hơn |
| T2 | **Đứng.** Lấy lại 85% và 91% |
| T3 | **Không vững.** Hơn 9,3 và 13,4 điểm, ngưỡng là 10. *Nhìn* tốt hơn chúng tôi tưởng |
| T4 | **Không vững.** +5,9 và −5,9. Ở cách cập nhật lần lượt, phép đoán "chỗ nào lạ" của chúng tôi tính theo trạng thái cũ nên lệch; dù sao cũng chưa đạt |
| T5 | **Đứng.** Lấy lại 88% và 71% phần lợi của dọn đường |
| T6 | Đ1, Đ2, Đ4, Đ6 **giữ nguyên**. Đ3 **không vững**: 51% và 23% |

**Điều đáng nhớ nhất của cả vòng:** người hiểu sai ba phần mười mà vẫn tính toán thì *kém hơn chạm bừa*. Họ không thiếu công suy nghĩ. Suy nghĩ của họ đưa họ tránh đúng chỗ cần chạm, hoặc bảo họ rằng không có gì để làm.

**Giới hạn.** Người học ở đây đã biết ai dính với ai, chỉ hiểu sai dính ra sao; hệ không có nhiễu. Đời thật không cho cả hai điều ấy.

---

## Lượt ba, khóa trước khi chạy: thung lũng Tây Lĩnh

Một thế giới nhỏ do chúng tôi dựng (`lab/the-co-iii/engine/`), theo truyện nền sẵn có. Ở đây **chúng tôi vừa viết luật vừa đo**, nên có ba hàng rào: sự thật do rẽ nhánh mà biết, không do ai chấm; luật thật đổi qua đủ 27 bộ, người trong thung không được báo bộ nào; đối thủ "thói quen" được dò ngưỡng 2.500 lượt trước khi đem so. Mầm trời 1–200 dùng để dựng, mầm từ 20.000 trở lên để chấm.

*Nỗi lo* là điều ba người trong thôn sợ: đói, máng hỏng, trúc trơ, mất giống linh thảo. Càng thấp càng tốt.

| Mã | Giả thuyết | Đứng nếu |
|---|---|---|
| **W1** | Người biết rẽ nhánh trong đầu, hiểu đúng luật, hơn người theo thói quen | Nỗi lo hai năm giảm ít nhất 20%, khoảng tin 95% không chạm 0 |
| **W2** | Hiểu sai mà vẫn tính toán thì tệ hơn thói quen | Nỗi lo cao hơn thói quen, khoảng tin không chạm 0 |
| **W3** | Vừa sống vừa sửa điều mình tin thì gỡ lại được | Năm thứ hai, lấy lại ít nhất nửa khoảng cách giữa *sai* và *đúng* |
| **W4** | Kể "việc đáng chú ý nhất" theo sổ thì thường kể nhầm | Trong những năm có bước ngoặt thật, chọn việc nằm ở tuần xáo trộn nhất trúng không quá 50% |
| **W5** | Kiến Cơ có thật trong thung lũng này | Trong những điều ước không một tay nào giúp nổi, ít nhất 10% đạt được nhờ dọn trước rồi mới giúp |
| **W6** | Chạy được trên máy thường, không mạng, không AI | Một năm có đủ ba người nhìn trước: dưới 50 ms. Tìm bước ngoặt của một năm: dưới 500 ms (trên máy này) |

## Lượt bốn, khóa trước khi chạy: so với AI thông thường

Hai bộ đề, đáp án do phép tính quyết. Không cho AI chạy mã, vì câu hỏi là *nó có tự nghĩ ra được không*. Mỗi bộ 24 đề, một mô hình lớn và một mô hình nhỏ, mỗi mô hình một phiên.

- **Bộ B1, "một chạm".** Lấy từ các mô hình đã công bố có từ 7 tới 12 yếu tố, đổi tên yếu tố. Đề ghi đủ mọi luật và trạng thái đầu. Hỏi: chạm vào đâu, lúc nào, để tới kết cục cho trước; hoặc không có chỗ nào. Tám đề chạm ngay được, tám đề phải đợi, tám đề không có.
- **Bộ B2, "bước ngoặt".** Sổ từng tuần của một năm ở thung lũng, kèm luật bằng lời. Hỏi: trong bốn việc lữ khách giúp, bỏ việc nào thì kết cục đã khác? Mười hai năm có, mười hai năm không.

| Mã | Đứng nếu |
|---|---|
| **A1** | Ở B1, AI lớn đúng dưới 80%. Bộ máy tính ra đúng 100% theo định nghĩa, nên câu hỏi thật là AI kém bao nhiêu |
| **A2** | Ở B2, AI lớn đúng dưới 75% (nói "không việc nào" cho mọi đề thì được 50%) |

Nếu AI lớn đạt trên các mức ấy, bộ máy nội tại chỉ còn lý do tự chủ và chi phí, không còn lý do chất lượng.

## Kết quả lượt ba

Chạy trên 135 thế giới (5 mầm trời × 27 bộ luật), mầm 20000 trở đi, chưa dùng lúc dựng. "Nỗi lo" là tổng điều ba người đang lo, thấp là hơn.

| Cách sống | Năm đầu | Năm hai |
|---|---:|---:|
| Theo thói quen đã dò kỹ | 94,9 | 120,7 |
| Nhìn trước, hiểu **đúng** luật | 74,8 | 80,8 |
| Nhìn trước, hiểu **sai** luật | 143,3 | 164,1 |
| Hiểu sai, vừa sống vừa sửa | 104,9 | 114,0 |
| Chưa biết gì, vừa sống vừa học | 86,8 | 96,1 |

| Mã | Phán quyết | Số đo |
|---|---|---|
| **W1** | **Đứng**, sát mép | Nỗi lo hai năm giảm 28%; hiệu số −30,0, khoảng tin [−59,5; −3,0]. Khoảng tin rộng, chỉ vừa tránh số 0 |
| **W2** | **Đứng** | Hiểu sai tệ hơn thói quen +48,4 [31,0; 66,8] năm đầu, +43,3 [22,8; 62,6] năm hai |
| **W3** | **Đứng** | Năm hai lấy lại 60% khoảng cách. Nhưng sau hai năm chỉ 66% điều họ tin là đúng |
| **W4** | **Đứng** | 135 năm, mỗi năm bốn lần giúp: 34 năm có bước ngoặt chắc, 36 năm chỉ suýt soát, 9 năm phải gộp nhiều việc mới đổi, 56 năm không đổi. Chọn "tuần xáo trộn nhất" trúng 32%, "việc cuối" 12%, đoán bừa 29% |
| **W5** | **Đứng** | 53 điều ước. 22 điều một tay với tới; trong 31 điều còn lại, 13 điều (42%) nhờ dọn trước mà được. Dò hàng trăm cặp thì có cặp trúng nhờ may, nên kiểm thêm bằng 12 lần xê dịch trời: còn 8 trên 39 (21%) |
| **W6** | **Đứng** | 12,5 ms một năm. Tìm bước ngoặt trong bốn việc: 316 ms. Riêng Thôn Chí đầy đủ (xét thêm trời và việc của ba người thôn) mất tới 3,5 giây, nên phải chạy ở luồng riêng |

Phép kiểm độ chắc của W5 thêm vào **sau** khi thấy con số đầu; ghi cả hai. Hàm tìm bước ngoặt cũng được sửa sau lượt đo (bỏ qua những lần xê dịch mà chính trời đã làm kết cục đổi); chạy lại W4 và soạn lại đề B2 thì mọi con số và đáp án giữ nguyên.

## Kết quả lượt bốn

| Bộ | AI lớn | AI nhỏ |
|---|---:|---:|
| B1, một chạm (24 đề) | **24/24** | 8/24 (không giải, để trống hết) |
| B2, năm **có** bước ngoặt (12) | 1/12 đúng hết, 2/12 trúng một phần | 0/12 |
| B2, năm **không** (12) | 12/12 | 12/12 |

- **A1 bị bác bỏ.** Tôi đoán AI lớn sẽ kém ở hệ nhỏ rời rạc. Nó đúng cả 24 đề. Với loại bài này, máy tự tính chỉ còn hơn ở chỗ không cần mạng, không tốn tiền và luôn chắc.
- **A2 đứng**: 13/24 (54%), gần bằng mức 50% của người lúc nào cũng nói "không việc nào". Nó nhận xét đúng rằng đề không ghi cách ba người chọn việc, nên không thể biết họ sẽ bù ra sao. Đó vừa là chỗ khó thật, vừa là chỗ đề bất lợi cho AI. Điều A2 chứng minh là: **đọc sổ thôi thì không đủ, phải có chính thế giới để chạy lại**. Nó không chứng minh AI kém suy luận nhân quả. Nếu AI được chạy thế giới, nó sẽ ra cùng đáp án.

## Lượt năm: kiểm mù trên thế giới người khác viết

Mọi thế giới ở lượt ba do chính tôi viết, nên tôi nhờ một phiên AI khác viết năm thế giới khác hẳn (dịch bệnh, chợ muối, kế vị, đài nguyên hỗn loạn, thủ thành) với 40 đề thuộc tám loại, đáp án suy từ thiết kế. Phiên ấy chỉ được cho biết giao diện và định nghĩa, không được đọc lõi `the.js`, và được dặn tìm cách làm nó sai.

Kết quả: **40/40**, chọn "việc cuối" đúng 1/40. Không đổi dòng nào trong lõi.

Phải đọc con số này cho đúng. Người viết đề dùng cùng định nghĩa "bỏ riêng việc ấy đi", nên 40/40 cho thấy lõi **đúng và dùng được ở thế giới lạ**. Nó không cho thấy định nghĩa ấy trùng với cách con người hiểu chữ "nhờ". Chính người viết đề chỉ ra 11 đề mà định nghĩa trả lời khác trực giác:

- **Dự phòng:** hai việc cùng đủ, bỏ một thì còn việc kia, nên cả hai bị coi là không quan trọng.
- **Chen ngang:** việc tới trước mới thật sự gây ra, nhưng vì đã có việc dự bị nên cũng bị coi là không quan trọng.

**Thăm dò, không khóa ngưỡng trước:** thêm phép bỏ theo cặp (`doNhau`). Nó thấy cặp đỡ nhau ở 10/10 đề dự phòng và chen ngang, không báo nhầm ở 30 đề còn lại. Đề 18 có bốn thứ cùng đỡ một kết cục nên bỏ hai vẫn chưa thấy. Con số này đẹp một phần vì tôi đã đọc nhận xét của người viết đề trước khi viết hàm.

## Lượt sáu, khóa trước khi chạy: Kiến Cơ có chơi được không

Phiên phản biện trải nghiệm chỉ ra hai lỗi chặn. (1) Nhiều "bước ngoặt" ở lượt ba chỉ là lệch một hai điểm qua vạch xếp hạng. (2) Nguyên mẫu kể lại chuyện đã qua, chưa cho ai *kiến cơ*. Dò lại thung lũng thì thấy lý do sâu hơn: mọi thứ ở đó tăng giảm trơn tru, hai việc gần như chỉ bằng tổng hai việc. **Một thế giới trơn tru không có chỗ cho Kiến Cơ.** Phải có những cửa chỉ mở khi đủ điều kiện, và điều kiện cần thời gian để thành.

Nên dựng thêm đúng một chỗ như thế: khúc quanh. Ngày trước có đầm, mùa Đông hạc về. Có ba lời giải vì sao nước không đọng, ba lời giải vì sao hạc không ghé, và thế giới chỉ theo một cặp trong chín. Mỗi năm có bốn lần giúp. Bảy cách giúp cùng chơi trên 189 thung lũng mới, mầm 60000 trở đi, ba năm.

Ngưỡng đặt **sau khi** xem 63 thung lũng dựng (mầm 1–63), **trước khi** chạy mầm 60000. Chỗ này do tôi thiết kế để cần Kiến Cơ, nên C1 và C2 chỉ kiểm rằng thiết kế làm đúng ý. C3 tới C5 mới là câu hỏi thật.

| Mã | Giả thuyết | Đứng nếu |
|---|---|---|
| **C1** | Nhìn xa mới tới được, nhìn gần thì không | Đúng luật, nhìn xa: hạc về ngay năm đầu ít nhất 70%. Đúng luật, chỉ thấy trước mắt: không quá 30% |
| **C2** | Không một việc riêng lẻ nào đủ | Trong những năm đầu có đầm, một việc đứng riêng cũng đủ không quá 10% |
| **C3** | Tin chắc điều sai mà không sửa thì thua cả giúp bừa | Hết năm ba, kém giúp bừa ít nhất 20 điểm |
| **C4** | Để ngỏ mọi lời giải hơn là theo điều mình tin nhất, dù cả hai đều chịu sửa | Hết năm ba, hơn ít nhất 20 điểm |
| **C5** | Vừa nhìn xa vừa học thì hơn giúp bừa | Hết năm ba, hơn ít nhất 15 điểm |

Cùng lượt, đo lại W4 và W5 với điều kiện chặt hơn: khác hạng **và** lệch ít nhất 10 điểm trên 100. Đây là sửa cách đo vì phản biện, không khóa ngưỡng mới; ngưỡng cũ của W4, W5 giữ nguyên để xem chúng còn đứng không.


## Kết quả lượt sáu

189 thung lũng, mầm 60000–60188. Con số là tỉ lệ thung có hạc về vào mùa Đông của năm ấy. Mọi cách đều bắt đầu bằng cùng một điều tin nghiêng về lời giải sai, trừ hai dòng "đúng luật".

| Cách giúp | Năm 1 | Năm 2 | Năm 3 | Số lần ra tay trong 12 |
|---|---:|---:|---:|---:|
| Để yên | 0% | 0% | 0% | 0 |
| Giúp bừa | 9% | 39% | 51% | 11,1 |
| Đúng luật, chỉ thấy trước mắt | 7% | 10% | 12% | 0,6 |
| Nhìn xa, sai luật, không sửa | 0% | 0% | 0% | 6,6 |
| Nhìn xa, theo điều mình tin nhất, chịu sửa | 0% | 9% | 49% | 6,4 |
| **Nhìn xa, để ngỏ mọi lời giải, chịu sửa** | 10% | 48% | **95%** | 6,7 |
| Nhìn xa, đúng luật | 90% | 100% | 100% | 4,3 |

Khoảng tin 95% của từng mảnh 63 thung rộng khoảng ±12 điểm; bản đủ in ra khi chạy `eval/do-kien-co.mjs`.

| Mã | Phán quyết |
|---|---|
| C1 | **Đứng.** 90% so với 7%. Phần lớn do thiết kế |
| C2 | **Đứng.** Chỉ 2 trong 176 lần một việc riêng lẻ là đủ. Phần lớn do thiết kế |
| C3 | **Đứng.** 0% so với 51% |
| C4 | **Đứng.** 95% so với 49% |
| C5 | **Đứng.** 95% so với 51% |

**Thử lại cho công bằng, thêm sau khi có kết quả.** Người tính toán có lúc không thấy gì đáng làm nên đứng yên, còn người giúp bừa thì lần nào cũng ra tay. Vì vậy cho người tính toán làm bừa mỗi khi bí. Hết năm ba, người tin sai không sửa đạt 24%, vẫn kém giúp bừa 27 điểm. Người theo điều tin nhất đạt 75%, vẫn kém người để ngỏ 20 điểm. Hai kết luận C3 và C4 còn đứng, nhưng khoảng cách nhỏ hơn bảng trên.

**Giới hạn của C4.** Người để ngỏ biết trước chín cặp lời giải, và lời giải thật chắc chắn nằm trong đó. Dấu hiệu cũng không bao giờ nói dối. Ngoài đời không ai được cho sẵn danh sách ấy.

**W4 và W5 với điều kiện chặt** (khác hạng và lệch ít nhất 10 trên 100):

- W4: trong 135 năm chỉ còn 5 năm có một việc làm nên bước ngoặt. Quá ít để so các cách đoán, nên W4 theo cách đo này **không kết luận được**.
- W5: **0 trên 53** điều ước cần tới dọn đường. Theo cách đo này W5 **trượt**. "21% điều ước nhờ dọn trước mà được" ở lượt ba là do lệch sát vạch.

Vậy thung lũng ban đầu gần như không có Kiến Cơ. Khúc quanh có, vì nó có cửa.

## Điều phải sửa ở các lượt trước

Hai phiên phản biện độc lập đã đọc mã và chạy lại. Phần trên giữ nguyên làm dấu vết; phần này thay cho những câu bị bác.

1. **Rút câu "hiểu sai 30% mà vẫn tính thì tệ hơn chạm bừa" (lượt hai).** Người tính toán không ra tay thì bị tính là trượt, còn người chạm bừa lần nào cũng được chạm. Khi cho người bí được chạm bừa, sai 30% đạt 5,9–8,5%, ngang với chạm bừa (5,6–7,5%); sai 10% đạt 14–16%, hơn chạm bừa. Lý do thật nằm ở chỗ khác: **người hiểu sai 30% thấy "không có gì để làm" trong 96–99% trường hợp**, sai 10% thì 77–82%. T1 vẫn đứng.
2. **W1 không vững.** Thói quen mới được dò trên một trong 27 bộ luật. Ở đúng bộ ấy thói quen thắng xa (nỗi lo 11,1 so với 31,3). Dò lại trên cả 27 bộ thì nhìn trước còn hơn khoảng 22%, khoảng tin [−44,2; −1,0]. Dò riêng từng bộ thì khoảng tin chạm số 0: [−42; +2,6].
3. **W2 chỉ đúng khi sai cả ba điều cùng lúc với lòng tin 90%.** Sai một điều thì không thấy khổ hơn thói quen: −5,1 [−28; +17] năm đầu, −18 [−53; +11] năm hai.
4. **Khoảng tin bị thiếu.** W4: 11/34, tức 32% [19; 49]. W5 đã kiểm: 8/39, tức 21% [11; 36].
5. **"Ba nhịp là đủ biết" (K1)** là 94–99% ở bộ đầu, nhưng trên mô hình mới chỉ còn 87% và 90%.
6. **Lượt hai không dùng đủ 82 mô hình.** Chỉ 35 tới 39 họ có dữ liệu cho bài "một chạm".
7. **Kho mã không chứng minh được mã đo đã khóa trước.** Kết quả lượt một vào kho chưa đầy ba phút sau commit khóa, và mã đo vào kho cùng lúc với kết quả. Lượt sáu thì ngưỡng và mã đo vào kho trước, nhưng tôi đã xem 63 thung lũng dựng.

Mã của phiên phản biện nằm ở `lab/the-co-iii/eval/phan-bien/`, giữ để đối chiếu. Đường dẫn trong đó trỏ về máy lúc chạy.

## Đo thêm trên khúc suối của người chơi (không khóa ngưỡng)

Phiên phản biện thứ ba chỉ ra rằng thung lũng tự lo sẵn vài điều kiện mà hình không vẽ, nên lời kể trái với hình. Bản cho người chơi vì vậy chỉ tính điều kiện do người chơi làm ra, và thêm chuyện hạc làm tổ. Luật đã đổi thì phải đo lại, trên cùng 189 thung lũng: `eval/do-kien-co.mjs 60000 63 choi`.

| Cách giúp | Hạc về, năm 3 |
|---|---:|
| Giúp bừa | 49% |
| Đúng luật, chỉ thấy trước mắt | 0% |
| Sai luật, không sửa (bí thì làm bừa) | 0% (18%) |
| Theo điều mình tin nhất, chịu sửa (bí thì làm bừa) | 53% (71%) |
| **Để ngỏ mọi lời giải, chịu sửa** | **95%** |
| Đúng luật, nhìn xa | 100% |

Thứ tự giữ nguyên, C3 và C4 vẫn đứng.

**Chuyện hạc làm tổ**, trên 200 thung lũng mới (mầm 70000–70199), sau sáu năm:

| Lối chơi | Hạc từng về | Làm tổ |
|---|---:|---:|
| Loại dần, dọn trước, để ý đôi hạc nấn ná | 100% | 100% |
| Bấm bừa mọi lần ghé | 86% | 63% |
| Bấm bừa một nửa số lần | 36% | 13% |
| Chỉ đắp bờ | 0% | 0% |

Lối "loại dần" do tôi viết và biết cần để ý điều gì. Bảng này cho thấy chuyện ấy **làm được bằng cách nghĩ**, không cho thấy người thật sẽ nghĩ ra.
