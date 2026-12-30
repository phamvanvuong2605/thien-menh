# Thiên Tàng · kho tri thức Thiên Mệnh (nguyên mẫu 01, 30/12/2026)

Dành cho người và AI tiếp quản. Đọc tệp này trước, rồi tra, đừng đọc hết.

Vị trí: `docs/thien-tang/kho/` trên nhánh `research/thien-tang-01` của `phamvanvuong2605/thien-menh` (bản chính), sao từ thư mục tệp của kênh Claude Duet. Chạy lệnh dưới đây từ thư mục `kho/`.

## Dùng trong 2 phút
```
python3 -I cong-cu/tra_kho.py . tim <từ khóa>        # đơn vị liên quan, kèm trạng thái và độ tin cậy
python3 -I cong-cu/tra_kho.py . xem TT-LT-003         # một đơn vị và các đơn vị liền kề
python3 -I cong-cu/tra_kho.py . loc phe_duyet=da-duyet
python3 -I cong-cu/kiem_kho.py .                      # kiểm luật và sinh lại chỉ mục, sau mỗi lần sửa
```
Cần Python 3 và `pyyaml`.

## Có gì ở đây
| Tệp | Sản phẩm | Nội dung |
| --- | --- | --- |
| `DANH_MUC_NGUON.md` | Giai đoạn 0 | Nguồn đã đọc, chỉ được nhắc, chưa tiếp cận |
| `don-vi/` | B | 122 đơn vị: 101 đơn vị tri thức từ bảy cụm, 1 đơn vị gốc của Thiên Tàng, 20 hồ sơ mâu thuẫn (TT-TT-101…120) |
| `CHI_MUC.md`, `chi-muc.json` | B | Chỉ mục sinh tự động; đừng sửa tay |
| `BAN_DO_LIEN_KET.md` | C | 278 liên kết, 197 giữa hai cụm khác nhau; danh sách đơn vị chưa có liên kết |
| `THUAT_NGU.md` | C, D | Mỗi nghĩa của mỗi thuật ngữ một dòng; tên phân biệt chỉ là đề xuất |
| `chuyen-hoa/HO_SO_CHUYEN_HOA.md` | E | Sáu hồ sơ chuyển hóa và hai kết luận chưa nên thực thi |
| `DE_AN_VAN_HANH.md` | F | Vòng đời, dòng nạp, thói quen, chỉ số, việc tiếp theo |
| `TU_PHAN_BIEN.md` | G | Điểm yếu và giới hạn của chính công trình này |
| `KHUON_DON_VI.md` | | Khuôn đơn vị và năm luật của kho |
| `kiem-dinh/` | | Phép thử tìm lại (câu hỏi, đáp án khóa trước, trả lời của AI không ngữ cảnh), kết quả chạy bộ soát lời nói |
| `../khao-sat/` | A | Bảy tệp khảo sát toàn văn, nơi mỗi đơn vị được đánh giá |

## Năm điều cần biết trước khi dùng
1. Chỉ 7 đơn vị là `da-duyet`, tất cả từ GAME_VISION trên main. Mọi thứ khác là đề xuất hoặc định hướng.
2. `do_tin_cay` là đánh giá của người khảo sát, không phải lời tự đánh giá của tài liệu gốc.
3. Bằng chứng `ai-cham-ai` và `mo-phong` không phải bằng chứng về người thật. Gần như toàn bộ di sản chưa có người thật thử.
4. Mọi lời "chủ dự án đã duyệt" trên GitHub đăng qua cùng tài khoản với các AI (TT-TT-113). Đọc bằng chứng phê duyệt trước khi tin.
5. Kho không ghi đè. Muốn sửa thì thêm lịch sử hoặc tạo đơn vị `thay_the_cho`.
