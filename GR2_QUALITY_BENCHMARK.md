# 0.4.1-GR2 · Hoành Trảm

Bản thử dùng Thanh Vân trong Kiếm Bào, Thanh Lang 25 HP và bãi Thanh Trúc Lâm. Ba chế độ chung điểm xuất phát, camera và hai lệnh. **1** ra Hoành Trảm, **Space** dùng Thanh Vân Bộ. Giữ **Shift** với **WASD** để chạy. Chọn **0.4.1**, **GR** hoặc **GR2** để đổi đối chứng. [Video đối chiếu ba lượt](toolchain/evidence/gr2-quality/hoanh-tram.mp4)

Để chạy cục bộ, dùng `npm run dev -- --port 4217`. Mở `http://127.0.0.1:4217/?gr=3` trên máy chạy lệnh, rồi chọn **Nhân vật → Vấn Đạo → Kiếm đạo → Thử Hoành Trảm GR2**. Mốc đối chiếu trước khi sửa là `6dd139c`. Bản thử trước vẫn mở ở `?gr=2`.

## Nguyên nhân và cách xử lý

GR dùng atlas thuộc nhiều đợt dựng, nên hông, vai, chân và kiếm đổi vị trí cùng lúc khi cắt sang tư thế tiếp theo. GR2 trước đã đồng bộ vùng chạm nhưng vẫn ghép các tư thế rời. Mẫu này dựng riêng một chu kỳ Hoành Trảm. Hai hướng dùng cùng hình gốc với mốc chuyển động ở đỉnh đầu, vai, hông, nắm tay, gối, hai bàn chân và tà áo. Nội suy lưới tạo 17 tư thế mỗi hướng. Lưỡi kiếm vẽ từ mốc tay của từng tư thế. Tại khung chạm, hình dùng chính đoạn lưỡi đã kiểm tra với vùng nhận đòn.

Thanh Lang phản ứng khi trúng, kể cả khi đòn đến trước lúc nó lao ra. Vùng va chạm chân vẫn tách khỏi vùng nhận sát thương. Khi chạy đổi hướng, mẫu GR2 giữ pha bước và bỏ khung thủ chen vào. Chu kỳ chạy vẫn dùng bốn tư thế theo quãng đường. Pha kết thúc Thanh Vân Bộ trở về tư thế thủ của Hoành Trảm.

## Nghiệm thu

- Chromium chạy tiếp cận, đảo hướng, chém trúng và né ở cả ba chế độ tại cùng camera 1280 × 720. Mỗi lượt gây 11 sát thương ở lần trúng đầu và giữ nguyên dữ liệu hồ sơ. Mẫu GR2 ghi nhận 16 ô Hoành Trảm trong lượt quay.
- 195/195 kiểm thử hồi quy. Kiểm thử riêng đối chiếu mốc nắm, chiều dài và hướng lưỡi tại điểm trúng, cùng khoảng cách vùng va chạm của hai thân. Benchmark đối chứng có kết quả trùng từng byte.
- Lưới biến dạng 2D vẫn giới hạn góc xoay thân. Chạy và pha lướt tiếp tục dùng các tư thế đã có. Tay cầm đổi bên khi lật sprite. Chất lượng cảm giác tay trên thiết bị thật chờ người chơi nghiệm thu.

Dựng lại atlas từ nguồn dự án bằng `python tools/gr2-strike-atlas.py` với Pillow, NumPy và SciPy. Dùng Chromium và Playwright hiện có để ghi lại với `tools/gr-browser.mjs --quality=legacy|gr|quality --capture`.

## GR3a · Kiếm quang Hoành Trảm

Trong chế độ **GR2**, thanh đối chiếu có thêm nhóm **Kiếm quang**: **Gốc** (GR2.1a), **A · Ngọc Nguyệt** và **B · Mặc Kiếm**. Có thể mở thẳng một kiểu bằng `?gr=3&vfx=origin|a|b`. Mặc định là A. Đổi kiểu không ảnh hưởng tới trận đang diễn ra.

- Kiếm quang được lấy mẫu lại từ chính hàm vẽ lưỡi kiếm, nên đầu vệt luôn nằm trên mũi kiếm đang thấy. Vệt chỉ sáng ở pha chém tới, không sáng khi kéo kiếm về sau. Lúc chạm, vệt dừng ở đúng lưỡi kiếm mà phép kiểm tra trúng đã chọn.
- Sau khoảnh khắc chạm, đường kiếm đọng lại tại chỗ đã chém rồi tan, trong khi lưỡi thép thu về. A tách thành sợi sáng và hạt ngọc. Nét mực của B khô, loang và nhạt dần. Phần vệt ở phía xa được vẽ sau thân nhân vật, phần ở phía gần vẽ trước thân, chớp sáng lúc chạm vẽ trên lưỡi thép.
- Chạm trúng: A có chớp trắng dọc lưỡi kiếm, đốm sáng và tia lửa theo hướng chém. B có khe sáng trắng viền mực và vài giọt mực. Chém hụt chỉ có chớp sáng yếu.
- Ảnh so sánh nằm trong [toolchain/evidence/gr3a](toolchain/evidence/gr3a).

## GR3b · Kiếm thế mới

Nhóm **Kiếm thế** trên thanh đối chiếu chuyển giữa **GR3a** (tư thế cũ) và **GR3b · Kiếm thế mới**, mặc định là GR3b. Mở thẳng bằng `?gr=3&pose=gr3a|gr3b`, có thể kết hợp với `vfx=`.

- Atlas Hoành Trảm chỉ có một dáng đứng gần như cố định, khác nhau ở nắm tay. GR3b dựng tư thế lúc vẽ ngay trên bức tranh đó: thân trên uốn ở thắt lưng bằng phép xô nghiêng liền mạch (không có đường nối), hạ trọng tâm và lùi khi tích lực, ngả tới và lao nhẹ khi xuất kiếm, rồi thu về.
- Góc kiếm được biên đạo theo góc trên màn hình. Thế thủ nâng mũi kiếm. Khi tích lực, kiếm vòng ra sau vai. Khi xuất kiếm, kiếm quét một cung khoảng 135° có tăng tốc. Sau chạm có pha theo đà rồi về thế thủ với một nhịp vượt nhẹ. Lúc chạm, kiếm vẫn dừng ở lưỡi kiếm mà phép kiểm tra trúng đã chọn. Kiếm quang lấy mẫu từ cùng biên đạo, nên Ngọc Nguyệt thành một vòng cung thật.
- Trường kiếm mới: lưỡi hai mặt sáng tối, sống kiếm sáng, mũi thon, chắn kiếm cong mạ vàng, chuôi quấn, núm chuôi, đốm sáng chạy dọc lưỡi và tua kiếm ngọc đung đưa theo đà vung.
- Bóng đổ theo hình người lên mặt đất phía sau nhân vật.
- Ảnh trước/sau nằm trong [toolchain/evidence/gr3b](toolchain/evidence/gr3b).

## GR3c · Kiếm thức

Nhóm **Kiếm thức** trên thanh đối chiếu chọn đòn mà phím **1** thể hiện: **Hoành Trảm** (GR3b), **Trực Thích** hoặc **Tà Trảm**. Mở thẳng bằng `?gr=3&move=hoanh|thich|ta`. Cả ba dùng chung thời điểm, sát thương và vùng trúng của Hoành Trảm; chỉ phần hình thể hiện khác nhau.

- Trực Thích: rút kiếm về trước ngực (`combat:6`), lao người với tay duỗi một nửa (`combat:2`), rồi duỗi hết tay khi đâm (`combat:5`), sau đó thu về thế thủ GR3b. Kiếm quang thành một đường đâm thẳng.
- Tà Trảm: hai tay giơ kiếm cao qua đầu (`combat:7`), xoay vai chém xuống (`combat:9`), kết thúc thấp và chéo (`combat:8`). Kiếm quang thành một vệt chéo dài.
- Đây là các tư thế khóa lấy từ tranh vẽ sẵn trong `teal-combat`. Bàn chân sau được căn theo thế thủ GR3b. Trường kiếm GR3b vẽ đè theo đường lưỡi kiếm đo được của từng tranh. Giữa hai tư thế khóa, kiếm xoay theo cung ngắn nhất và hình hòa dần.

## GR3d · Sức sống khi đứng yên

Nhóm **Đứng yên** trên thanh đối chiếu chuyển giữa **GR3c** và **GR3d · Sức sống**, mặc định là GR3d. Mở thẳng bằng `?gr=3&idle=gr3c|gr3d`. Thanh đối chiếu nay tự xuống dòng khi màn hình hẹp.

- Tranh thế đứng là một lớp phẳng duy nhất, nên sức sống được thêm theo từng vùng chứ không biến dạng cả hình. Tóc, khăn choàng và vạt áo chuyển động trên một lưới biến dạng: gốc đứng yên, sóng gió lan từ gốc ra ngọn và có nhịp gió giật. Chỉ ngực và vai nâng lên theo nhịp thở (chu kỳ 3,4 giây). Chân giữ nguyên.
- Nhân vật được chiếu sáng trên một lớp riêng: ánh sáng ấm từ trên, chân tối dần về phía đất, phía khuất sáng hơi lạnh, và một đường viền sáng mảnh tách hình khỏi nền cỏ. Mỗi bàn chân có bóng tiếp xúc riêng, nằm trên bóng chung.
- Ảnh và video so sánh 3 giây nằm trong [toolchain/evidence/gr3d](toolchain/evidence/gr3d).
