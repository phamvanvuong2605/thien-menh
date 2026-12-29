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
