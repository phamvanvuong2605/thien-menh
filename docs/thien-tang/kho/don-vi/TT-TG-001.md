---
id: TT-TG-001
ten: Hai bài kiểm tra bắt buộc, không bài nào đứng trên bài nào
loai: tu-tuong
ma_goc:
- TG-01
- GAME_VISION §1
luan_diem: 'Bài 1: game phải đáng chơi kể cả khi người chơi không ghi gì. Bài 2: khi có ghi, cây cầu sang đời thực
  phải tạo giá trị thật, không thu nhỏ thành bảng điểm năng suất. Không bài nào đứng trên bài nào.'
nguon:
- ref: main:GAME_VISION.md#§1
  commit: 8b89d65
  pr: 'PR #31'
  ngay: '2026-12-09'
bang_chung: []
phan_chung:
- Không có thước đo chính thức; NS1 tự chấm '4/10' và '4,5/10' là điểm cảm tính.
- 'Bằng chứng bài 1 đang trượt trên bản chạy: xem TT-TG-006.'
pham_vi: La bàn cho mọi công trình. Cách đo hai bài chưa được định nghĩa.
do_tin_cay:
  muc: chua-danh-gia
  ly_do: Là quyết định tư tưởng đã duyệt, không phải mệnh đề cần kiểm chứng.
  chua_biet: Cách đo chính thức cho từng bài.
phe_duyet:
  trang_thai: da-duyet
  bang_chung: 'Merge vào main qua PR #31, người merge phamvanvuong2605, 09/12/2026. Đầu tệp: "Chủ dự án nghiệm thu
    ngày 09/12/2026." Body PR #31: "Chủ dự án đã nghiệm thu nội dung ngày 09/12/2026." Thuộc mục "Đã thống nhất".
    Lưu ý: mọi tác nhân AI cũng đăng qua cùng tài khoản này (TT-LD-013).'
  nguon_goc:
    nguoi_chuyen_ghi: Claude (tác giả git các commit 09/12/2026 trên main)
    nguon_phat_ngon: 'main:GAME_VISION.md@8b89d65 (merge PR #31 a09e0a7, PR #37 d50a203)'
    tac_gia_thuc: 'Không tách được: văn bản tự ghi là quyết định và nghiệm thu của chủ dự án ngày 09/12/2026, nhưng
      không có lời gốc riêng của Vương; mọi commit 09/12 vào GAME_VISION.md có tác giả git là Claude'
    xac_minh: van-ban-da-merge
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (TG-01)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Đơn vị trùng (liên hệ trung-lap có sẵn): cùng GAME_VISION §1. Chọn TT-LD-002 làm chính vì có 4 nguồn
    (GAME_VISION §1, §2, bàn giao, khảo sát) và nội dung bao trùm (thêm la bàn ba giá trị); đơn vị này giữ nguyên
    | don_vi_chinh: None → ''TT-LD-002'''
  boi: Claude hợp nhất (Thiên Tàng 02)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh van-ban-da-merge
    vì nội dung nằm trong GAME_VISION.md đã merge vào main (git log main xác nhận merge PR #31, #37); không nâng
    lên lời trực tiếp của Vương vì không có nguồn kiểm được | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'':
    ''Claude (tác giả git các commit 09/12/2026 trên main)'', ''nguon_phat_ngon'': ''main:GAME_VISION.md@8b89d65
    (merge PR #31 a09e0a7, PR #37 d50a203)'', ''tac_gia_thuc'': ''Không tách được: văn bản tự ghi là quyết định
    và nghiệm thu của chủ dự án ngày 09/12/2026, nhưng không có lời gốc riêng của Vương; mọi commit 09/12 vào GAME_VISION.md
    có tác giả git là Claude'', ''xac_minh'': ''van-ban-da-merge''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-LD-002
  quan_he: trung-lap
- id: TT-TG-006
  quan_he: ho-tro
gia_tri: Văn bản tư tưởng gốc mà mọi đề xuất phải qua.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Hai kịch bản kiểm tra cố định có đo: hồ sơ không ghi gì chơi được bao lâu trước khi cạn; hồ sơ có ghi 7 ngày
    thật'
chung_thuc: NS1 đã đo hồ sơ không ghi cạn sau 10–15 phút; lặp lại phép đo này sau mỗi thay đổi lớn.
nhan:
- thiên đạo
- game vision
- hai bài kiểm tra
don_vi_chinh: TT-LD-002
---
Kế thừa từ bàn giao PR #27. TT-LD-002 ghi cùng câu từ góc quyền quyết định, kèm phản chứng nội bộ: từ 17/12 xuất hiện công thức "Hữu ích là nền móng…" tạo thứ bậc giữa hai bài, chưa được hợp nhất.
Chỉ các mục "Đã thống nhất" của GAME_VISION là quyết định; "Đang phát triển" và "Câu hỏi mở" thì không.
Đọc tiếp: `main:GAME_VISION.md` §1; TT-TG-006 là bằng chứng bài 1 đang trượt trên bản chạy.
