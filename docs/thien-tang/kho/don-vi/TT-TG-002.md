---
id: TT-TG-002
ten: Tu luyện tâm nằm ngoài cơ chế; game không bao giờ phán 'ngươi đã hiểu ra'
loai: tu-tuong
ma_goc:
- TG-02
- GAME_VISION §4
luan_diem: Tu thân đo được và thuộc nhân vật; tu tâm thuộc người chơi và không đo. Sự tự hiểu không tạo sức mạnh,
  không mở khả năng. Game chỉ ghi sự kiện.
nguon:
- ref: main:GAME_VISION.md#§4
  commit: 8b89d65
  pr: 'PR #31'
  ngay: '2026-12-09'
bang_chung: []
phan_chung:
- 'Mâu thuẫn còn treo: Tâm cảnh vẫn góp tối đa 18 tu vi (SYSTEM_CONNECTIONS, BALANCE#Cảnh giới 0.3.3); tài liệu
  tự để ngỏ.'
pham_vi: Mọi cơ chế đọc dữ liệu người chơi. Không cấm ghi sự kiện.
do_tin_cay:
  muc: chua-danh-gia
  ly_do: Là quyết định tư tưởng đã duyệt.
  chua_biet: Cách xử lý Tâm cảnh góp tu vi.
phe_duyet:
  trang_thai: da-duyet
  bang_chung: 'Trên main qua PR #31 (merge 09/12/2026, người merge phamvanvuong2605). Đầu tệp: "Chủ dự án nghiệm
    thu ngày 09/12/2026." Loại bỏ rõ các hướng cũ ("Chân Văn", "Nghiệm → Nhãn quan" ở Lab01). Lưu ý: mọi tác nhân
    AI cũng đăng qua cùng tài khoản này (TT-LD-013).'
  nguon_goc:
    nguoi_chuyen_ghi: Claude (tác giả git các commit 09/12/2026 trên main)
    nguon_phat_ngon: 'main:GAME_VISION.md@8b89d65 (merge PR #31 a09e0a7, PR #37 d50a203)'
    tac_gia_thuc: 'Không tách được: văn bản tự ghi là quyết định và nghiệm thu của chủ dự án ngày 09/12/2026, nhưng
      không có lời gốc riêng của Vương; mọi commit 09/12 vào GAME_VISION.md có tác giả git là Claude'
    xac_minh: van-ban-da-merge
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/VAN-DAO-THE-GIOI.md §4 (TG-02)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Đơn vị trùng (liên hệ trung-lap có sẵn) với TT-LD-003 và TT-GCL-004: cùng GAME_VISION §4. Chọn TT-LD-003
    làm chính vì có 5 nguồn (GAME_VISION §4, §7, PR #31, PR #79, khảo sát) và bao trùm; đơn vị này giữ nguyên |
    don_vi_chinh: None → ''TT-LD-003'''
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
- id: TT-GCL-004
  quan_he: trung-lap
- id: TT-LD-003
  quan_he: trung-lap
gia_tri: Ranh giới đạo đức gốc của sản phẩm về dữ liệu nội tâm.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Quy tắc tự kiểm mã: không hàm nào đọc văn bản tự do của người chơi để ra số'
chung_thuc: Kiểm bằng grep và test tĩnh.
nhan:
- thiên đạo
- game vision
- tu tâm
- ranh giới
don_vi_chinh: TT-LD-003
---
Cùng câu GAME_VISION §4 được ghi ở TT-GCL-004 (góc Cốt đạo) và TT-LD-003 (góc quyền quyết định, kèm §7 không đọc nhật ký).
Tàng Kinh Các 3/7/21 ngày (tính sự kiện, không phán xét) và lề Tức Kinh (TT-VD-007) là ví dụ tuân thủ.
Câu hỏi mở còn treo: Tâm cảnh góp tối đa 18 tu vi (SYSTEM_CONNECTIONS, BALANCE#Cảnh giới 0.3.3), trái tinh thần đơn vị này.
