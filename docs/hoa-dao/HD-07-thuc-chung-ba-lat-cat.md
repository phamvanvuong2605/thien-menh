# HĐ-07 — THỰC CHỨNG: NHỮNG THẾ GIỚI ĐÃ HẤP THỤ TRI THỨC

> **Tiêu chuẩn bắt buộc:** Không dừng ở báo cáo lý luận hay hình minh họa — phải tạo ra **ba lát cắt chạy được, đối chứng được Trước ↔ Sau trong môi trường cô lập (`lab/hoa-dao/`)** và vượt qua **Phép thử Câm (*Silence Test*)**.

---

## 1. Thiết Kế Phương Pháp Thực Chứng & Phép Thử Câm
Để tránh ngụy biện *"gắn vài câu thoại hay vào NPC rồi gọi là NPC đã có tri thức"*, Hóa Đạo áp dụng **2 nguyên tắc kiểm định cứng** cho cả ba lát cắt:
1. **Đối chứng cùng xuất phát điểm & cùng luật vật lý:** Bản `baseline` (trước khi hấp thụ tri thức) và bản `absorbed` (sau khi hấp thụ tri thức) chạy trên **cùng một hàm vật lý/môi trường**, **cùng đầu vào**, **cùng biến cố** — biến số duy nhất thay đổi là *tập đơn vị tri thức `knowledgeLedger` và cơ chế quyết định gắn với nó*.
2. **Phép thử Câm có định hướng (`observableState` thuần + Bộ phân loại mù + nút bật/tắt trên UI):** Cắt bỏ **100% lời thoại, câu giải thích, `actionCode` và `appliedKU`**. Bộ đánh giá [`lab/hoa-dao/engine/silence-benchmark.js`](../../lab/hoa-dao/engine/silence-benchmark.js) chỉ so sánh trạng thái quan sát thuần (`workbenchSlots`, `waitBeats`, `scaffoldingLevel`, `quenchMedium/temperTemp/defect`, `labor`, `resources`) kèm **Bộ phân loại mù (`blindDiscriminateSliceA/B/C`)** phải chọn đúng bản hấp thụ nhờ đạt đồng thời khác biệt cấu trúc `>= 60%` và chất lượng/an toàn thực sự vượt trội!

---

## 2. Tổng Quan Ba Lát Cắt Đã Xây Dựng & Chạy Kiểm Định (v1.1 · 11/11 Test PASS)

| Lát cắt | Nhân vật / Không gian | Tri thức hấp thụ | Thay đổi hành vi cốt lõi (không cần lời thoại) | Kết quả chạy thật (`node --test`) |
|---|---|---|---|---|
| **A — Người Thầy** | **Tạ Vân** (`slice-a-teacher.js`, 3 nhánh + học viên động) | `KU-02, 03, 04, 07, 12, 14, 15, 16` | Đối chứng 3 nhánh: Giảng khuôn (`16đ` chuyển giao), Im lặng cứng P0 (`8` vi phạm P0, `7đ`), và Hấp thụ (`100đ`, **7** cấu hình vật cụ bàn luyện, `0` vi phạm P0, `2` lần im lặng đúng ở P1–P2, `0` kiệt sức `0A`). | Phân hóa trạng thái câm: **`100%`** · Phân loại mù chọn **`Y`** (`-10.1` vs `167.0`) · Giàn giáo rút: `2.5 → 0` (**ĐẠT**). |
| **B — Nghệ Nhân** | **Thợ rèn Đào** (`slice-b-artisan.js`, 3 nhánh + mệt mỏi thật + 0 buff kỹ năng) | `KU-02, 05, 06, 07, 12, 13, 14` | Cùng hàm vật lý có phạt mệt mỏi thật. `baseline` lặp cũ (`19.4đ` nửa sau, `12` nứt); `baseline_naive_tweak` sửa mò 2 biến (`21.4đ`, tốn `37` than). `absorbed` phát hiện bình cảnh mẻ #4, **thử giả thuyết sai trước (gấp `6→8` vẫn nứt → hoàn tác)**, cô lập dầu ấm rồi thêm ram sau khi thấy `edge_chip` thật, nghỉ `3` lượt khi mệt và truyền nghề học việc. | Phân hóa trạng thái câm: **`81%`** · Phân loại mù chọn **`Y`** (`-28.6` vs `94.0`) · Nửa sau: `19.4 → 90.0` · Lưỡi tốt/phôi: `0.00 → 0.62` · Học việc đạt: **`CÓ`** (**ĐẠT**). |
| **C — Cộng Đồng** | **Thôn Khởi Nguyên** (`slice-c-village.js`, 3 NPC thương lượng thật) | `KU-08, 09, 10, 11` | Chạy tự chủ **16 chu kỳ (2 năm)** với `playerIntervention = false`, bảo toàn `12` công & quỹ `1:1`. Ba NPC (An · Lâm · Đào) đưa 3 đề xuất xung đột (tổng `14–16 > 12`), hòa giải công khai (`72` công nhượng bộ), ghi **Thôn Chí** theo sự kiện hạn thật và sống sót cả **biến cố mới Năm 2 (bão sớm + dịch bệnh `blight`)**. | Phân hóa trạng thái câm: **`100%`** · Phân loại mù chọn **`Y`** (`-96.0` vs `94.5`) · Khủng hoảng hạn N2: `5 → 0` · Đáy N/L/C N2: `40/39/43` · Dịch mới N2: `7 → 1` khủng hoảng (**ĐẠT**). |

---

## 3. Giới Hạn Trung Thực Của Ba Lát Cắt (Tầng 2–3 ≠ Tầng 5)
- Toàn bộ kết quả trên chứng minh **Tầng 2–3 (cơ chế phần mềm chuyển hóa tri thức vào hành vi NPC và thế giới hoạt động tất định, giải thích được và vượt Phép thử Câm có định hướng)**.
- **TUYỆT ĐỐI KHÔNG** dùng các con số `90.0 điểm rèn` hay `0 chu kỳ khủng hoảng` trong sandbox để suy diễn rằng người chơi thật ngoài đời sẽ tăng năng lực tương ứng. Hiệu quả trên con người thật chỉ có thể kiểm định theo lộ trình Tầng 4a → 5a → 5b tại [`SP-09-ho-so-doi-chung-va-nghiem-thu.md`](SP-09-ho-so-doi-chung-va-nghiem-thu.md).
