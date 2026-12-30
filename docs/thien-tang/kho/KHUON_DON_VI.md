# Khuôn đơn vị tri thức Thiên Tàng (TT-KU v0.1)

Mỗi đơn vị là một tệp `don-vi/<id>.md`: phần đầu YAML giữa hai dòng `---`, rồi phần thân Markdown (giải thích, trích dẫn ngắn, ghi chú).
Khuôn kế thừa lược đồ KU của Hóa Đạo (`research/hoa-dao-01:docs/hoa-dao/SP-01`, `knowledge-base.js`) và hợp đồng bất biến của Truyền Đạo Đợt 2, thêm những gì hai bản đó thiếu: lịch sử, quan hệ thay thế, nguồn neo commit, trạng thái phê duyệt có bằng chứng.

## Trường bắt buộc

| Trường | Kiểu | Ý nghĩa |
| --- | --- | --- |
| `id` | chuỗi | `TT-<CỤM>-<NNN>`. Không bao giờ đổi, không tái sử dụng. Cụm: LD, LT, TD, HD, KM, TC, TCO, GCL, VD, TG, SM, TT (về chính Thiên Tàng). |
| `ten` | chuỗi | Tên ngắn. |
| `loai` | một trong: `khoa-hoc`, `gia-thuyet`, `quyet-dinh-thiet-ke`, `tu-tuong`, `phat-hien`, `bai-hoc`, `mau-thuan` | Bản chất của đơn vị. `mau-thuan` dành cho hồ sơ tranh chấp. |
| `luan_diem` | chuỗi | 1–3 câu, lời của người ghi. |
| `nguon` | danh sách `{ref, commit?, pr?, ngay?}` | `ref` dạng `nhánh:đường-dẫn#mục`, hoặc `PR #n`, `issue #n`, `project:<id>/<tệp>`. Ít nhất một mục. |
| `bang_chung` | danh sách `{mo_ta, kieu, nguon?}` | `kieu`: `nguoi-that`, `mo-phong`, `ai-cham-ai`, `tai-lieu-khoa-hoc`, `kiem-lai` (Thiên Tàng tự kiểm lại), `tu-thuat` (chỉ tài liệu tự nói). Có thể rỗng khi `loai` là `tu-tuong` hoặc `quyet-dinh-thiet-ke`. |
| `phan_chung` | danh sách chuỗi | Phản chứng, giới hạn. Ghi `[]` nếu chưa ai tìm. |
| `pham_vi` | chuỗi | Áp dụng ở đâu, không áp dụng ở đâu. |
| `do_tin_cay` | `{muc, ly_do, chua_biet}` | `muc`: `cao`, `vua`, `thap`, `chua-danh-gia`. Do người ghi đánh giá, không chép lời tự đánh giá của nguồn. |
| `phe_duyet` | `{trang_thai, bang_chung}` | `trang_thai`: `da-duyet` (merge vào main hoặc chủ dự án nói rõ là nghiệm thu), `dinh-huong` (chủ dự án đồng ý hướng, chưa nghiệm thu), `de-xuat`, `bao-luu` (PR đóng để gọn, nhánh giữ), `bi-bac`, `loi-thoi`. `bang_chung`: trích ngắn và nguồn. |
| `lich_su` | danh sách `{ngay, su_kien, boi}` | Mục đầu là lúc tạo. Chỉ thêm, không xóa. |

## Trường tùy chọn

| Trường | Ý nghĩa |
| --- | --- |
| `ma_goc` | Mã trong tài liệu gốc (LT-09, KU-01, E-05, HS-042…), để tra ngược. |
| `lien_he` | Danh sách `{id, quan_he}`; `quan_he`: `ke-thua`, `ho-tro`, `mau-thuan`, `trung-lap`, `cung-ten-khac-nghia`, `lam-ro`. |
| `gia_tri` | Giá trị đối với Thiên Mệnh, 1–2 câu. |
| `chuyen_hoa` | `{kha_nang: cao|vua|thap|chua-nen, huong: [..]}`. |
| `chung_thuc` | Phương pháp chứng thực hiệu quả khả thi. |
| `thay_the_boi` / `thay_the_cho` | id. Đơn vị bị thay giữ nguyên nội dung, chỉ thêm `thay_the_boi` và đổi `phe_duyet.trang_thai` thành `loi-thoi`. |
| `han_ra_soat` | Ngày `YYYY-MM-DD`. |
| `nhan` | Danh sách từ khóa tự do. |

## Năm luật của kho

1. Không ghi đè. Sửa nội dung một đơn vị đã có = thêm mục `lich_su`; thay đổi luận điểm = tạo đơn vị mới và nối `thay_the_cho`.
2. Không có nguồn thì không có đơn vị. Một ý không có nguồn trong di sản được ghi là `loai: gia-thuyet`, `nguon` trỏ vào chính tài liệu Thiên Tàng nơi nó xuất hiện.
3. Phê duyệt cần bằng chứng nằm ngoài tài liệu của chính tác giả. Không có thì là `de-xuat`.
4. Bằng chứng ghi đúng kiểu. `ai-cham-ai` và `mo-phong` không bao giờ được trình bày như `nguoi-that`.
5. Đơn vị `tu-tuong` chỉ được tạo từ văn bản đã duyệt; Thiên Tàng không tự viết tư tưởng.

Bộ kiểm `cong-cu/kiem_kho.py` kiểm luật 1 (so với bản chỉ mục trước), 2, 3 (dạng), 4 (dạng) và tính đúng của mọi `lien_he`.
