# INTERACTION_AND_GAMEPLAY_SPEC — Hợp Hưởng ở Vách Thợ

> Mã: `labs/shared/hophuong.js` (logic thuần, kiểm thử bằng node), `labs/shared/hophuong-ui.js` (đầu vào, âm thanh, hình), `labs/shared/slice.js` (NPC dùng chung trường).
> Phòng thử: `labs/05-hop-huong/` (bảng biến thể), `labs/06-tich-hop/` (bản chơi sạch).
> Bằng chứng: `tests/hophuong.test.js` (14/14 qua), `evidence/lab05/*.png`, `evidence/lab05/hop3.mp4`, nhật ký sự kiện trong `evidence/README.md`.
> Đặc tả này **không ghi đè** CR01. Nó chi tiết hóa và đề xuất sửa một số điểm (mục 9).

---

## 1. Hành trình hiểu luật: sáu bước, mỗi bước là một khoảnh khắc trong thế giới

| Bước | Người chơi | Thế giới làm gì | Không có |
| --- | --- | --- | --- |
| **1. Quan sát** | Đứng yên vài giây | Lạc Nhi thì thầm vào phiến nhỏ, vài giây sau nó cười. Thạch Tam gõ bốn nhát rồi **đứng nghe**, và ở nhịp 4 đá tách. Hồi Điểu lượn về một phiến rồi tiếng về từ đó. | Chữ hướng dẫn |
| **2. Thấy điều bất thường** | Nghe "Nghe chưa?" của bà Tịch, rồi 3 nhịp sau phiến dạy học **nói lại** đúng câu ấy | Vòng mống mắt quanh phiến co dần lại rồi nở ra khi tiếng về | Giải thích "đá có độ trễ" |
| **3. Thử** | Giữ phiến dạy học để nói khẽ | Tiếng mình về sau 3 nhịp, đúng hướng, có phụ đề. Vãn Phổ ghi "TS: 3 nhịp". | Con số trước khi người chơi đo |
| **4. Hiểu** | Gửi vào hai, ba phiến khác nhau | Mống mắt **co cùng tốc độ**: vòng to là còn lâu, vòng nhỏ là sắp về. Lạc Nhi lại thua trò "hai câu về cùng lúc" vì gửi phiến ngắn trước. | Gợi ý "phiến dài trước" |
| **5. Vận dụng** | Gửi phiến dài trước, chờ, rồi phiến ngắn, sao cho các vòng bằng nhau | Gần hợp thì hai vòng chập chờn và tiếng nghe "suýt" (tremolo 6 Hz) | Âm báo lỗi |
| **6. Thấy kết quả** | Ba tiếng về cùng lúc | Đá ngân. Sương quanh cụm mở thành vòng sáng, những sợi khí mảnh bốc lên, bụi trong nắng bừng lên, Hồi Điểu bay vòng. Phụ đề: "ba tiếng về cùng một lúc — đá ngân". | Điểm số, lời khen, "+1" |

**Khoảnh khắc "mình vừa khám phá một quy luật của thiên địa"** được thiết kế ở chỗ người chơi tự nhận ra rằng nhịp gõ "ba nhanh một chậm" của Thạch Tam là cùng một quy luật với điều mình vừa làm, chỉ dùng theo hướng khác. Không ai nói điều đó ra. Thiết kế chỉ đảm bảo hai cảnh nằm cạnh nhau trên cùng một sân.

## 2. Mô hình thời gian (MUST)

- `tReturn = tSend + D[phiến]`. Không tham số nào khác được đổi tReturn.
- Đồng hồ: **`AudioContext.currentTime`**. Khi tắt âm hoặc chụp kiểm thử thì dùng đồng hồ khung hình. Mọi thứ trong một phiên dùng **một** đồng hồ.
- 1 nhịp = 1,0 s (DISCRETION: 0,8–1,2 s).
- Âm thanh của tiếng về được **lập lịch trước 80 ms** (LOOKAHEAD) trên đồng hồ âm thanh, không phát bằng `setTimeout`.
- **Bất biến:** D nhỏ nhất của mọi phiến > τ + LOOKAHEAD. Nhờ vậy một nhóm hợp đã chốt không thể có thêm thành viên đến muộn (kiểm thử #13, #14).

## 3. Ngưỡng hợp

| Hằng số | Giá trị | Lý do |
| --- | --- | --- |
| Thời gian nở của tiếng về | 0,45 s | SOUND_BIBLE mục 5 |
| τ chuẩn | **0,35 s** | ≈ 0,8 × thời gian nở: hai đường bao chồng gần trọn nên tai nghe thành một |
| τ "Dấu nhịp" (trợ năng) | 0,9 s | Vẫn nhỏ hơn D nhỏ nhất (1,5) trừ LOOKAHEAD |
| Gần hợp | (τ; 2,2τ] | Có chập chờn, không có hiện tượng |
| Số tiếng tối đa (tu vi) | 2 → 3 → 4 | Tăng sau mỗi lần hợp Thính đạt trần. **Không tăng theo thời gian ngồi.** Không hiển thị con số. |
| Nhịp gõ của thợ (NPC) | không bị giới hạn bởi tu vi của người chơi | Kiểm thử #7 |

## 4. Điều khiển

| Mã | Phương thức | Ưu | Nhược | Đề xuất |
| --- | --- | --- | --- | --- |
| **C1** | **Giữ để nói.** Thời điểm gửi = lúc chạm xuống. Thả trước 1,2 s là khẽ; giữ ≥ 1,2 s là khiếu (vòng nói đỏ dần từ 0,6 s, không có chữ cảnh báo). | Gắn với hành động "nói vào đá". Có lựa chọn khẽ hay khiếu. | Cần ngón tay ở yên trên phiến. | **Mặc định** |
| C2 | Chạm để gõ (gửi ngay, tiếng gõ đá) | Nhanh, hợp để đo độ trễ | Mất "lời khẽ", không có khiếu | Gộp vào C1: **chạm nhanh dưới 0,15 s = gõ**, giữ = nói, giữ lâu = khiếu (đề xuất, chưa dựng) |
| C3 | **Nhịp thở dẫn:** thời điểm gửi được làm tròn về nửa nhịp | Biến bài toán thành **đếm**, không phải phản xạ. Kiểm thử #12: lệch 0,2 nhịp thành hợp khít. | Mất chút cảm giác tự do | **Chế độ trợ năng** (bật cùng "Dấu nhịp") |

**Hợp Hưởng không phải bài kiểm tra phản xạ:** khoảng cách giữa các lần gửi tính bằng **giây** (3 s, 2 s), không phải mili giây. Ngưỡng 0,35 s lớn gấp khoảng 17 lần ngưỡng tai nhận ra thứ tự hai âm (khoảng 20 ms). Không có giới hạn số lần thử, không có hình phạt.

**Nghe:** giữ Space hoặc nút tròn. Gió giảm khoảng 9,5 dB, cảnh tối 50 %, mống mắt hiện (nếu chọn F2). Phụ đề của âm nền hiện thêm.

## 5. Phản hồi hình

| Mã | Mống mắt | Ưu | Nhược |
| --- | --- | --- | --- |
| F1 | Luôn hiện quanh phiến đang giữ tiếng (vòng của NPC mờ hơn, 50 %) | Dễ hiểu nhất; người chơi tự thấy "vòng bằng nhau thì về cùng lúc" | Cảnh nhiều vòng hơn; luật hiện ra hơi sớm |
| **F2** | **Chỉ hiện khi Nghe** | Biến Nghe thành giác quan của người tu, đúng bản sắc. Cảnh sạch. | Người không biết giữ Nghe sẽ bỏ lỡ |
| F3 | Không có vòng, chỉ có ánh ấm đập theo nhịp | Bí ẩn nhất | Có thể quá khó; người tắt âm gần như không chơi được |

**Đề xuất:** F2 làm mặc định, F1 là tùy chọn trợ năng "Luôn hiện mống mắt". **Chưa kiểm chứng với người chơi thật.** Đây là câu hỏi số 1 cho buổi nghiệm thu.

Các tín hiệu khác:
- **Ánh ấm** đập theo từng nhịp còn lại (cos 2π·remain).
- **Vòng nói** quanh phiến khi đang giữ.
- **Vòng nở** khi tiếng về (vàng) hoặc **vòng cộc** (son, dày) nếu là tiếng khiếu.
- **Chập chờn 6 Hz** khi gần hợp.
- **Sương mở** (vùng sáng blend screen), sợi khí bốc lên, phiến được hợp ấm dần rồi nguội trong khoảng 4,5 s.
- **Đá tách** (cụm K): một đường vân sáng, không có vòng (tránh rối).

## 6. Độ trễ thiết bị

- **Độ trễ đầu ra** (loa, Bluetooth) cộng **đều** vào mọi tiếng về, nên **không đổi kết quả hợp** (kiểm thử #10). Nó chỉ làm tiếng về đến tai muộn hơn hình. Đề xuất: đọc `AudioContext.outputLatency` (nếu trình duyệt có) để dời *hình* cho khớp tai.
- **Độ rung đầu vào** (thời điểm chạm): trên Android, độ trễ khứ hồi trung bình của 20 máy phổ biến khoảng 39 ms (2021). Độ trễ chạm-ra-tiếng ước lượng bằng khứ hồi cộng khoảng 15 ms. Web Audio trên trình duyệt có thể tệ hơn nhiều tùy máy (chưa có số đo đáng tin trong nghiên cứu này). Kiểm thử #11: rung ±40 ms, **500/500** lần vẫn hợp ở τ chuẩn.
- Phòng thử 05 có công tắc **giả lập trễ** 0 / 120 / 250 ms (độ trễ đầu ra) để chủ dự án tự cảm nhận.
- **RISK:** chưa đo trên điện thoại thật.

## 7. Tắt âm

Mọi thông tin đều có kênh hình (mục 5). Tiếng về có phụ đề và vòng nở. Gần hợp có chập chờn hình. Hợp có sương mở. Kiểm thử T8 trong QUALITY_ACCEPTANCE.

## 8. Khẽ và khiếu

| | Khẽ | Khiếu |
| --- | --- | --- |
| Gửi | Giữ < 1,2 s | Giữ ≥ 1,2 s |
| Tiếng về | Nguyên vẹn, nở chậm | "Cộc", vòng son |
| Phiến thường | Không sao | **Nứt vĩnh viễn ngay khi gửi** (kiểm thử #9) |
| Cụm vân K | Hợp thì ngân | Toàn khiếu và k ≥ 3: **tách theo vân**, không tính là nứt. Khiếu lạc nhịp: nứt khi tiếng về (kiểm thử #8). |

## 9. Đề xuất chỉnh so với CR01 (đối chứng, chờ duyệt)

| CR01 | Đề xuất | Lý do |
| --- | --- | --- |
| τ 0,6 nhịp | **0,35 nhịp**, kèm tiếng về nở 0,45 s | 0,6 nhịp với tiếng về sắc thì tai nghe thành hai cú, dối người chơi |
| 1 nhịp = 1 s, không rõ cách đếm | Ánh ấm đập theo từng nhịp còn lại | Cho người chơi một "nhịp thở" để đếm, không cần đồng hồ |
| Hồi Điểu "hót ba nốt" | **Click kép** của yến hang | Có thật; khớp với chim nghe tiếng vang; không thành giai điệu |
| Phụ đề cho mọi âm | Âm nền NPC chỉ phụ đề hai lần đầu, hoặc khi Nghe | Tránh ngập chữ mà vẫn đúng hướng dẫn trợ năng |
| Thạch Tam gõ đều mỗi 90 s | **Chu kỳ 8 s, nghỉ không đều 0,8–5,5 s** | Người thật không gõ như máy; nhịp đều sẽ thành "đồng hồ" |

## 10. Bảng phiến (đồng bộ với `VACH_THO_STONES`)

| id | Tên | D (nhịp) | Cụm | f0 (Hz) |
| --- | --- | --- | --- | --- |
| TS | Phiến dạy học | 3 | — | 466 |
| VT1 | Gốc sung | 8 | V | 330 |
| VT2 | Đá mắt | 5 | V | 392 |
| VT3 | Đá lưng | 3 | V | 440 |
| VT4 | Sỏi trả lời | 2 | L | 587 |
| VT5 | Đá tai mèo | 4 | L | 523 |
| K1–K4 | Vân một → bốn | 4 / 3,5 / 3 / 1,5 | K | 262 |

Lời giải cụm V (không hiện ở đâu): VT1 ở t, VT2 ở t + 3, VT3 ở t + 5, cả ba về ở t + 8. Lời giải cụm L: VT5 ở t, VT4 ở t + 2.

## 11. Vãn Phổ

Một phiến chỉ được ghi độ trễ khi **chính người chơi** gửi tiếng khẽ vào và nghe nó về. Tiếng của NPC không ghi giúp (đã sửa sau vòng 1, khi Vãn Phổ tự điền độ trễ các dải vân từ nhát gõ của Thạch Tam).

## 12. Nhật ký kiểm chứng tích hợp (chạy tự động, tắt âm, đồng hồ khung)

| Kịch bản | Kết quả |
| --- | --- |
| `hop3`: VT1 ở 4, VT2 ở 7, VT3 ở 9 | `converge` k = 3, lệch 0,017 s (một khung), lúc t ≈ 12 |
| `near`: VT2 ở 4, VT3 ở 6,5 | `near`, lệch 0,50 s |
| `wrong`: VT3, VT2, VT1 ở 4, 5, 6 | về ở 7, 10, 14; không có `converge` của người chơi |
| `khieu`: VT2 khiếu ở 4 | VT2 có trong `cracks`; tiếng về là "cộc" |
| Thạch Tam (06) | `converge` k = 4, cụm K, kiểu khiếu, ở t = 4,0 |
