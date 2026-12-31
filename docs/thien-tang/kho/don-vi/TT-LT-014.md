---
id: TT-LT-014
ten: Lát cắt Ngày 1 (GĐ 0a) và kiểm toán mã nguồn
loai: quyet-dinh-thiet-ke
ma_goc:
- LT-K-14
- IMPLEMENTATION-BRIEF-GD0
- LT-30
- D-23
luan_diem: 'Người mới phải được đồng hành ngay Ngày 1, không chờ RNG hay chờ tới ngày thứ 2. Ba hạng mục: (1) gỡ
  5 chốt chặn công pháp lõi trong game/tu-hanh.js (RANDOM_CHANCE, story.open.length>1, khóa nhuoc-tuc, IN_PRACTICE_LIMIT/foundToday,
  nút HUD); (2) cửa vào 1 chạm 0A/0B/có việc lõi, cùng Khế Ước Tuần; (3) Đèn Tĩnh Thất 3 chế độ nhịp sống (standard/shift12/micro).
  Giữ nguyên realm hiện có.

  '
nguon:
- ref: research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md
  commit: 4c7f145
  pr: '#79'
  ngay: '2026-12-29'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-30/hop-nhat-luyen-tam-va-truyen-dao.md
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-23
  commit: 4c7f145
- ref: 'issue #81'
  ngay: '2026-12-29'
- ref: main:game/tu-hanh.js
  commit: 8b89d65
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-14
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Đối chiếu main (8b89d65): IN_PRACTICE_LIMIT=2, RANDOM_CHANCE=.25, FIND_GAP=3 ở game/tu-hanh.js:12; điều
    kiện t.story.open.length>1 ở dòng 111; on-co có tool:{type:''spacing''} ở dòng 105 (Brief ghi 98–108, lệch nhẹ)
    và ba cuộn tool:{type:''none''}; game/realms.js tồn tại; Luyện Khí Sơ kỳ ở mốc 145 (game/content.js:123). Khẳng
    định mã nguồn của V4 nói chung đúng.

    '
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-14
- mo_ta: 'grep rhythmMode, shift12, checkIfThenCue, Khoảng Lắng, Khế Ước Tuần, Đèn Tĩnh Thất trên mọi nhánh remote:
    không nhánh nào có mã GĐ 0a trong game/ hoặc ui/ (đến 30/12/2026).'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#1
phan_chung:
- 'Brief tự nói “khớp 100% mã nguồn”, nhưng dòng on-co thực tế ở 105 thay vì 98–108: lệch nhẹ.'
- Hiệu quả với người dùng chưa có dữ liệu.
- 'Bị chặn bởi cổng K-01/#65 và PR #71.'
pham_vi: 'Chỉ ba hạng mục đã duyệt cho GĐ 0a, trên nhánh riêng. Không đổi realm, không áp dụng các gói KU-01/02/15
  của Hóa Đạo (chưa được duyệt dùng).

  '
do_tin_cay:
  muc: cao
  ly_do: Cao về hiện trạng mã (đã đối chiếu từng dòng); hiệu quả với người dùng chưa có dữ liệu.
  chua_biet: Thao tác thật có dưới 30–60 giây/ngày và phiên đầu ≤5 phút không; Đèn Tĩnh Thất có công bằng với người
    làm ca không.
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: 'Issue #81, tiêu đề phần đầu: “Chỉ đạo đã được Vương duyệt” cho đúng 3 hạng mục; cùng issue: “chưa
    coi việc mở issue là đã bắt đầu triển khai.” PR #79: cho phép thực thi trong nhánh riêng. Chưa có mã ở nhánh
    nào. Đăng từ tài khoản chủ dự án (TT-LD-013).

    '
  nguon_goc:
    nguoi_chuyen_ghi: Tác nhân AI chưa xác định, đăng qua tài khoản chung phamvanvuong2605
    nguon_phat_ngon: 'issue #81, phần ‘Chỉ đạo đã được Vương duyệt’ (đăng qua tài khoản chung)'
    tac_gia_thuc: Chưa xác định. Văn bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc
      không rõ người gõ
    xac_minh: thuat-lai-chua-kiem
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-14)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh thuat-lai-chua-kiem
    vì nguồn là bình luận/issue trên GitHub đăng qua tài khoản chung (TT-LD-013), không có lời gốc của Vương ở nguồn
    kiểm được; không đổi trạng thái phê duyệt | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'': ''Tác nhân AI
    chưa xác định, đăng qua tài khoản chung phamvanvuong2605'', ''nguon_phat_ngon'': ''issue #81, phần ‘Chỉ đạo
    đã được Vương duyệt’ (đăng qua tài khoản chung)'', ''tac_gia_thuc'': ''Chưa xác định. Văn bản ghi là quyết định
    của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc không rõ người gõ'', ''xac_minh'': ''thuat-lai-chua-kiem''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-LT-002
  quan_he: ke-thua
- id: TT-HD-006
  quan_he: ho-tro
- id: TT-LD-013
  quan_he: lam-ro
gia_tri: 'Bước gần sản phẩm nhất của toàn cụm Luyện Tâm: một bước có ích thật ngay Ngày 1.'
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Dòng A: gỡ chốt chặn, cửa vào 1 chạm, Khế Ước Tuần, Đèn Tĩnh Thất 3 chế độ.'
chung_thuc: INV-01 (thao tác dưới 30–60 giây/ngày, phiên đầu ≤5 phút) và TD-INV-06; sau đó Tầng 4 trên 5–10 người.
nhan:
- luyện tâm
- GĐ 0a
- ngày 1
- kiểm toán mã
- issue 81
---
Lỗi `Tạ Vân` bị bỏ lỡ ở 3/4 nhánh `stream` (LT-30) mới có đề xuất đường dự phòng, chưa sửa.
Gói giao sớm của Hóa Đạo cho #81 (TT-HD-006) đề xuất `checkIfThenCue` dùng chung cho `nhuoc-tuc` và Khế Ước Tuần, nhưng chưa được duyệt dùng.
Liên hệ ngoài kho: Truyền Đạo/Hóa Đạo (gói KU-01/02/15 ở PR #82), Codex, Claude (chủ schema), PR #71 Khai Nguyên.
