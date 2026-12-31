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

## Bổ sung khuôn v0.2 (Thiên Tàng 02, 30/12/2026)

Theo quyết định TT-TT-004 (nguồn gốc quyết định) và các lỗi mà phép thử Thiên Tàng 01 tìm ra.

| Trường | Ý nghĩa |
| --- | --- |
| `phe_duyet.nguon_goc` | `{tac_gia_thuc, nguoi_chuyen_ghi?, nguon_phat_ngon, xac_minh}`. Bắt buộc về nội dung khi `trang_thai` là `da-duyet` hoặc `dinh-huong` (bộ kiểm cảnh báo nếu thiếu). `xac_minh` một trong: `van-ban-da-merge` (nằm trong văn bản đã merge vào main), `truc-tiep-cua-vuong` (lời Vương tự gõ, nguồn kiểm được, như tin nhắn của Vương trong Claude Duet hay lượt "Human" trong trò chuyện claude.ai của Vương), `vuong-xac-nhan-trong-kenh` (AI chuyển ghi, Vương xác nhận bằng lời của mình ở một nguồn kiểm được), `ai-trong-uy-quyen`, `thuat-lai-chua-kiem` (lời AI thuật lại, không có lời gốc), `de-xuat-ai`. Tài khoản GitHub chung không bao giờ đủ để chứng minh tác giả. |
| `tich_hop` | `main`, `nhanh`, `ngoai-git`, `khong`: nội dung đã vào sản phẩm chính hay chưa. Tách khỏi phê duyệt và mức kiểm chứng. |
| `don_vi_chinh` | Với đơn vị trùng: id của đơn vị chính. Đơn vị phụ giữ nguyên, chỉ trỏ về. |
| Quan hệ mới | `thay-the` (đơn vị này đính chính đơn vị kia), `giai-quyet` (quyết định giải một hồ sơ mâu thuẫn). |

**Thang tin cậy v0.2.** `cao` cho đơn vị loại `khoa-hoc`, `gia-thuyet`, `phat-hien`, `bai-hoc` cần ít nhất một bằng chứng `nguoi-that` hoặc `kiem-lai` (đã có người đọc bài gốc, chạy lại hay đo lại). Chỉ có mô phỏng, AI chấm AI hay tự thuật thì tối đa `vua`, dù kết quả nhất quán. Với `quyet-dinh-thiet-ke` và `tu-tuong`, `do_tin_cay` nói về độ rõ của văn bản, không nói về hiệu quả.

**Luật 1 được siết.** Chỉ mục lưu dấu băm của luận điểm, nguồn, trạng thái phê duyệt và mức tin cậy. Đổi một trong bốn thứ đó mà không thêm dòng `lich_su` thì bộ kiểm báo lỗi.
