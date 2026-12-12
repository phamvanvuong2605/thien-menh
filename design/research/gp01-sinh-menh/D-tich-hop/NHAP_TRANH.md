# Tiếp nhận tranh Thạch Tam thật (ChatGPT Image → phòng thử)

> Theo Decision Gate 01, mục 5. **Chưa sản xuất hàng loạt.** Không đánh giá nghệ thuật cuối cùng bằng hình nhân dựng tạm.
> Quy chuẩn ánh sáng mới chỉ áp dụng **trong GP01**. PRODUCTION_PACK và CHARACTER_BIBLE giữ nguyên; khối mô tả nhân vật dùng **nguyên văn** PRODUCTION_PACK §4 (không đổi tạo hình).
> Số liệu kích thước lấy thẳng từ rig V3 (`partList('A', 4)` và `BUILDS.A` trong `gr02-vertical-slice/labs/shared/tt3.js`).

## 1. Hình ảnh đầu tiên cần tạo

**Chỉ một ảnh: model sheet** (PRODUCTION_PACK §3, ảnh 1). Không tạo ảnh nào khác cho tới khi chủ dự án duyệt ảnh này.

Lời nhắc: giữ nguyên đoạn mô tả nhân vật của PRODUCTION_PACK §4, **chỉ thay câu ánh sáng cuối** theo quy chuẩn mới:

| Quy chuẩn cũ (đối chứng) | Quy chuẩn mới (GP01) |
| --- | --- |
| `Neutral light grey background, light from upper left about 35 degrees, a faint warm bounce light from the right.` | `Neutral light grey background (#8B8F8A). Soft, even, overcast studio light: keep all material colours, fabric folds and soft painterly value shifts, but no strong directional light, no cast shadows, no rim light.` |

Lý do: sheet là nguồn màu và hình khối cho mọi lớp. Hướng sáng sẽ do hệ kết xuất đặt theo giờ của cảnh.

Nghiệm thu sheet (chủ dự án): gương mặt, tỷ lệ, y phục, màu. Sau đó máy kiểm tỷ lệ (mục 4).

## 2. Quy chuẩn ánh sáng cho từng lớp (GP01)

- Vẽ mỗi bộ phận **theo đúng hướng của nó trong model sheet** (tư thế đứng làm việc, gối hơi gập), không duỗi theo trục x.
- Giữ màu vật liệu, chất liệu, nếp vải, sắc độ mềm. Được phép tối nhẹ ở hai mép để diễn khối (đối xứng, không có phía sáng).
- Không vẽ hướng sáng, bóng đổ, viền sáng.
- Phần bị che trong sheet phải vẽ trọn. Hai đầu khớp tròn, chồng qua khớp khoảng 30 %.
- Đối chứng: giữ một bản của 3 lớp thử theo quy chuẩn cũ để đặt cạnh nhau trong phòng thử (chế độ "Quy chuẩn ánh sáng cũ / mới").

## 3. Góc nhìn

- **Nghiêng ¾ về bên phải** (mặt hướng +x), như trong game và rig V3. Model sheet có thêm chính diện và sau lưng chỉ để tham chiếu.
- Mọi lớp vẽ trong cùng góc ¾ phải; không lật ngang lớp gần thành lớp xa (tay và chân xa vẽ riêng).

## 4. Tỷ lệ cơ thể (đơn vị thế giới của rig V3, tạo hình A "Cột đá")

| Đoạn | Dài | Đoạn | Dài |
| --- | --- | --- | --- |
| Đùi | 41 | Ống chân | 40 |
| Bắp tay | 31 | Cẳng tay | 28 |
| Bàn tay | 9,5 | Bàn chân | 19 |
| Thân dưới + thân trên | 30 + 30 | Cổ | 8 |
| Bán kính đầu | 12 | Vai : hông | 21 : 14 (≈ 1,5 : 1) |

Kiểm: nạp sheet vào `B-lap-rap/xuong.html`, đặt pivot và khớp con từng chi, đọc bảng "Tỷ lệ cơ thể so với rig". Lệch quá 8 %: chủ dự án chọn sửa tranh hay chỉnh rig. **Không kéo méo ảnh để khớp.**
Model sheet nên có hình ¾ chính cao ít nhất 1.200 điểm ảnh (khoảng 7 điểm ảnh mỗi đơn vị) để đủ độ nét khi thu về 4 điểm ảnh mỗi đơn vị.

## 5. Định dạng tài sản

- PNG RGBA (gốc, lưu trữ) hoặc WebP có alpha (đóng gói). Nền trong suốt; nếu công cụ không xuất được trong suốt thì nền xám phẳng `#8B8F8A`.
- Mật độ xuất: **4 điểm ảnh mỗi đơn vị thế giới**. Tên tệp `tt_<id>.png`; khung thay thế `tt_<id>@<tên>.png` (ví dụ `tt_head@nheo.png`).
- Kích thước khung theo bảng bộ phận V3 (pivot và khớp con tính bằng điểm ảnh trong khung, khi vẽ theo trục x). Vẽ theo hướng sheet thì khung có thể khác cỡ; Xưởng chuẩn hóa lại.

| Tệp | Khung | Pivot → khớp con |
| --- | --- | --- |
| `tt_forearm_n.png` | 192 × 80 | (40, 40) → (152, 40) |
| `tt_hand_n_grip.png` | 152 × 76 | (15, 38), không có khớp con |
| `tt_hammer.png` | 144 × 48 | (8, 24), không có khớp con |
| Các lớp khác | xem `B-lap-rap/CONFIG_FORMAT.md` hoặc `defaultConfig()` | |

- Normal map (nếu có): cùng tên thêm `_n`, ví dụ `tt_hammer_n.png`, cùng khung và pivot, mã hoá `n·0,5 + 0,5`, trục y hướng xuống.

## 6. Tách nền

Trong Xưởng bộ phận (`B-lap-rap/xuong.html`): "Nạp ảnh…" → **"Tách nền phẳng"** (phép chiếu màu tiền cảnh, sạch quầng; cách cũ dùng ngưỡng mềm để lại quầng ở 29 % điểm mép nên đã bỏ) → đọc kiểm tra:

| Kiểm tra | Ngưỡng |
| --- | --- |
| Quầng viền | lỗi > 25 %, cảnh báo > 10 % điểm mép |
| Mép ảnh trong suốt | lỗi nếu hình chạm mép khung |
| Đầu khớp đặc | lỗi < 85 % |
| Màu so với CHARACTER_BIBLE §5 | cảnh báo ΔE > 22 |

Ảnh từ công cụ xóa nền bên ngoài vẫn phải qua bước kiểm tra này.

## 7. Xác định và hiệu chỉnh pivot

1. Xưởng: **"Tự tìm pivot"** (tìm tâm đầu khớp tròn; trên tranh thử sai 0,3–3 điểm ảnh trên xương dài 112–164).
2. Sửa bằng mắt: kéo pivot vào **tâm đĩa khớp**, khớp con vào tâm đĩa đầu kia. Pivot sai làm khớp trượt khi xoay.
3. Lab lắp ráp: chạy "Chỉ gõ" ở 0,25× và từng khung, bật "Khe hở khớp", rồi "Quét khe hở + ánh sáng" 60 s. Mục tiêu: 0 % khe ở tay, chân, eo. Cổ trên chấp nhận được dưới 2 % (đã biết hở 2–5 % khi đầu quay xa; sửa bằng cách cho lớp cổ nhô vào trong đầu).
4. Nhấp dòng tệ nhất trong bảng quét để nhảy tới khung đó, sửa, quét lại.

## 8. Normal map: khi nào và làm thế nào

**Chỉ cho bộ phận thực sự cần**: bàn tay cầm búa, búa; có thể thêm cẳng tay gần. Lý do: các lớp này xoay 160–180° khi gõ, nên mọi hướng sáng vẽ sẵn đều sai ở một phần ba số khung (A, B, C). Các lớp khác không cần.

Ba cách, có mã trong `js/normalmap.js` (kiểm thử trong `tests/d.test.js`):

| Cách | Cần gì | Hợp với | Giới hạn |
| --- | --- | --- | --- |
| 1. Thổi phồng bóng dáng (`normalFromAlpha`) | Không cần thêm ảnh | Búa, cán, khối tròn đơn giản | Không có chi tiết bên trong |
| 2. Cách 1 + chi tiết từ độ sáng (`addDetail`, k 0,1–0,2) | Tranh màu gốc | Bàn tay (khớp ngón, gân) | Sai ở chỗ màu đổi mạnh |
| 3. Bốn ảnh chiếu sáng (`normalFromLights`) | 4 bản **trùng khít từng điểm ảnh** của cùng lớp, sáng trái / phải / trên / dưới | Lớp quan trọng nhất nếu cách 2 chưa đủ | ChatGPT Image khó giữ trùng khít; phải kiểm từng điểm ảnh |

Bắt đầu bằng cách 1 cho búa và cách 2 cho bàn tay. Xem bật/tắt trong phòng thử: "So: Normal map tắt / bật", cận "Bàn tay, búa".

## 9. Ba layer đầu tiên để kiểm chứng công nghệ

Theo PRODUCTION_PACK §6.2, đúng ba lớp chịu xoay mạnh nhất:

1. **Cẳng tay gần** (`tt_forearm_n.png`): kiểm khuỷu và cổ tay, nếp da khi gập.
2. **Bàn tay nắm búa** (`tt_hand_n_grip.png`): kiểm cổ tay, normal map cách 2.
3. **Búa** (`tt_hammer.png`): kiểm normal map cách 1, kim loại và gỗ dưới nắng.

Mỗi lớp làm hai bản: quy chuẩn mới (chính) và quy chuẩn cũ (đối chứng). Nghiệm thu bằng phòng thử D:
- "So: Quy chuẩn ánh sáng cũ / mới" ở 15:00, 17:05, 17:45, cận "Bàn tay, búa" và "Khuỷu, vai", 0,25×, tư thế "Nâng búa" và "Gõ nặng".
- "So: Normal map tắt / bật".
- Bấm "Đo tách nền" ở 17:05.

Chỉ làm tiếp các lớp khác khi chủ dự án thấy ba lớp khớp ánh sáng với nhau và với cảnh.

## 10. Quy tắc nhất quán (giữ từ PIPELINE.md của B)

Luôn đính kèm sheet đã duyệt. Mỗi lần một bộ phận. Gương mặt và khung thay thế làm bằng **chỉnh sửa** ảnh đầu đã duyệt, không sinh lại. Loại ảnh sai số ngón tay, cán búa xuyên tay, khăn đổi kiểu quấn. Máy không kiểm được nhận dạng gương mặt: người xem so cạnh ảnh gốc.
