---
id: TT-LT-001
ten: Phép thử Luyện Khí 4 cửa; ma sát hằng ngày không được đổi lấy độ nghiêm đột phá
loai: quyet-dinh-thiet-ke
ma_goc:
- LT-K-01
- LT-05
- M-08
- D-07
- D-08
- BANG-TIEU-CHUAN-THONG-NHAT Hàng 18
- G-07/03 §3
luan_diem: 'Cảnh giới đầu tiên có ý nghĩa đời thực chỉ được công nhận khi đủ bốn cửa: (1) mốc nền T0 khóa trước;
  (2) kết quả T1 có nhân chứng ngoại sinh; (3) chuyển giao sang bài toán cùng miền nhưng đổi bối cảnh; (4) giữ được
  năng lực khi tắt giàn giáo của app khoảng 14 ngày. Được nới ma sát UX hằng ngày, không được nới bốn cửa.

  '
nguon:
- ref: gemini/g-07-mot-ngay:docs/lap-dao/g-07/03-canh-gioi-va-nghich-thien.md#3
  commit: c75e228
  pr: '#70'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-05/tieu-chuan-luyen-khi-v2.md
  commit: 4c7f145
  pr: '#79'
  ngay: '2026-12-29'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/BANG-TIEU-CHUAN-THONG-NHAT.md#Hàng 18
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#M-08, D-07, D-08
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DOI-CHUNG-G07-V1-VS-V2.md
  commit: 4c7f145
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-01
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Chuyển giao gần/xa: Barnett & Ceci 2002; Sala 2019 (chuyển giao xa g≈0). Theo tài liệu dẫn; khảo sát không
    kiểm từng bài.'
  kieu: tai-lieu-khoa-hoc
- mo_ta: 'Rút giàn giáo: van de Pol 2010. Mastery Learning d≈0.52 (Kulik 1990), E-16, E-23. Theo tài liệu dẫn.'
  kieu: tai-lieu-khoa-hoc
- mo_ta: Vòng 2 tự phát hiện Vòng 1 đã vô tình hạ chuẩn bốn cửa vì chiều UX (M-08).
  kieu: tu-thuat
  nguon: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#M-08
phan_chung:
- Chưa thử trên người thật.
- “14 ngày” là tham số tạm, không có nguồn thực nghiệm.
- 'Vòng 1 từng hạ chuẩn bốn cửa vì chiều UX (M-08): nguyên tắc dễ bị xói mòn khi tối ưu thao tác.'
- 'LT-05 v2 (Vòng 1, PR #73) từng thay bốn cửa bằng Tam Trụ; nguồn này được giữ để truy vết, không phải nguồn ủng
  hộ. Vòng 2 khôi phục bốn cửa (M-08, D-07). Xem TT-LT-102.'
- Luận điểm liệt kê bốn cửa theo G-07 v1 (T0, T1 ngoại sinh, chuyển giao, tắt giàn giáo). Bảng Thống Nhất Hàng 18
  gộp T0→T1 thành cổng 1 và thêm cổng 4 Ngưỡng sàn không vỡ nền; Kỳ Tĩnh Mạch là cổng 3. Khi trích “cổng số mấy”
  phải nói theo bản nào (TT-LT-102).
pham_vi: 'Cổng đột phá đời thực, tách khỏi cảnh giới tu vi trong game (game/realms.js hiện tính cảnh giới bằng tu
  vi, mốc 145). Không áp dụng cho việc định tham số thời gian; không phải bằng chứng hiệu quả trên người.

  '
do_tin_cay:
  muc: vua
  ly_do: 'Nguyên lý là mô thức đánh giá chuẩn (baseline, ngoại kiểm, transfer, fading), mức vừa–cao; tham số (14
    ngày) thấp. Là trục nhất quán nhất qua cả 5 mốc G-07 → V4.

    '
  chua_biet: Người dùng có hiểu và nộp được T0 trong ≤5 phút không; hiệu quả thật chỉ biết ở Tầng 5b.
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: 'Khảo sát ghi Vương chấp nhận “khung Vòng 4 làm nền nghiên cứu” (PR #79, comment 8187232404), kèm
    câu “Đây là phê duyệt định hướng và cho phép thực thi trong nhánh riêng; không phải merge, không phải nghiệm
    thu Tầng 6”. Chưa merge. Comment đăng từ tài khoản chủ dự án, cùng tài khoản các tác nhân AI dùng (TT-LD-013).

    '
  nguon_goc:
    nguoi_chuyen_ghi: Tác nhân AI chưa xác định, đăng qua tài khoản chung phamvanvuong2605
    nguon_phat_ngon: 'PR #79 issuecomment-8187232404 (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605;
      mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi thứ ba; đọc qua gh api ngày 30/12/2026)'
    tac_gia_thuc: Chưa xác định. Văn bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc
      không rõ người gõ
    xac_minh: thuat-lai-chua-kiem
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-01)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh thuat-lai-chua-kiem
    vì nguồn là bình luận/issue trên GitHub đăng qua tài khoản chung (TT-LD-013), không có lời gốc của Vương ở nguồn
    kiểm được; không đổi trạng thái phê duyệt | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'': ''Tác nhân AI
    chưa xác định, đăng qua tài khoản chung phamvanvuong2605'', ''nguon_phat_ngon'': ''PR #79 issuecomment-8187232404
    (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605; mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi
    thứ ba; đọc qua gh api ngày 30/12/2026)'', ''tac_gia_thuc'': ''Chưa xác định. Văn bản ghi là quyết định của
    Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc không rõ người gõ'', ''xac_minh'': ''thuat-lai-chua-kiem''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
- ngay: '2026-12-31'
  su_kien: 'Đính chính nguồn: LT-05 v2 (Vòng 1) phản biện bốn cửa và đề xuất Tam Trụ, không ủng hộ luận điểm; chuyển
    thành phản chứng, liên kết TT-LT-102 | phan_chung: thêm 1 mục; thêm liên hệ lam-ro → TT-LT-102'
  boi: Claude (Thiên Tàng 02)
- ngay: '2026-12-31'
  su_kien: 'Đính chính sau lần tái dùng: danh sách bốn cửa trong luận điểm là bản G-07; Bảng Thống Nhất đánh số
    khác (Kỳ Tĩnh Mạch là cổng 3, ngưỡng sàn là cổng 4) | phan_chung: thêm 1 mục'
  boi: Claude (Thiên Tàng 02)
lien_he:
- id: TT-LT-005
  quan_he: ho-tro
- id: TT-LD-013
  quan_he: lam-ro
- id: TT-LT-102
  quan_he: lam-ro
gia_tri: Ngăn cảnh giới đời thực bị hạ thành chuỗi thao tác dễ; là chuẩn độ nghiêm ổn định nhất của cụm Luyện Tâm.
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Dòng A: “cổng đột phá đời thực” tách khỏi cảnh giới tu vi trong game (Phương án A).'
chung_thuc: 'Tầng 4: đo tỷ lệ người hiểu và nộp được T0 trong ≤5 phút. Hiệu quả thật phải chờ Tầng 5b.'
nhan:
- luyện tâm
- cảnh giới
- luyện khí
- chuyển giao
- rút giàn giáo
---
Gốc của “Bộ 4 Cổng Luyện Khí” là G-07 (PR #70, base `integration/02-3`); Vòng 1–4 của Luyện Tâm giữ trục này.
Đọc tiếp: `DOI-CHUNG-G07-V1-VS-V2.md` để thấy Vòng 1 nới chuẩn ra sao và Vòng 2 sửa lại.
Liên hệ ngoài kho: Truyền Đạo (readiness gates, SP-07), Giáp Cốt Lục.
Khảo sát Lập Đạo nêu câu hỏi mở: phép thử này có đo được trưởng thành mà không vi phạm ranh giới “không tự xác nhận trưởng thành” (TT-LD-003) không.
