---
id: TT-HD-006
ten: Gói giao sớm
loai: quyet-dinh-thiet-ke
ma_goc:
- HD-K-06
- GOI-CHUYEN-GIAO-81-GD0a
- KU-01
- KU-02
- KU-15
- checkIfThenCue
luan_diem: 'Một hàm kiểm cấu trúc Nếu–Thì dùng chung cho nhuoc-tuc và Khế Ước Tuần (không nhân đôi form), 3 tiêu
  chí minh bạch, nhãn “chưa phải đánh giá năng lực” và 6 ca biên (có ca chữ “và” đơn lẻ, ca làm ca 12 giờ).

  '
nguon:
- ref: research/hoa-dao-01:docs/hoa-dao/GOI-CHUYEN-GIAO-81-GD0a.md
  commit: 9b80c43
  pr: '#82'
  ngay: '2026-12-29'
- ref: 'issue #81'
  ngay: '2026-12-29'
- ref: main:game/tu-hanh.js
  commit: 8b89d65
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-06
  ngay: '2026-12-30'
bang_chung:
- kieu: kiem-lai
  mo_ta: 'Đối chiếu main: RANDOM_CHANCE=.25, FIND_GAP=3 (game/tu-hanh.js:12); công pháp Nếu–Thì dùng trường when/then;
    3 công pháp tool:{type:''none''}. Mô tả mã của gói và của TD-01/TD-12 khớp ở những điểm này.'
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-06
- kieu: kiem-lai
  mo_ta: 'Kiểm nguồn KU-01: Hóa Đạo chép trích dẫn từ Luyện Tâm E-05 (“Wang, Wang & Gai (2021)… PMC8671722… 21 nghiên
    cứu có đối chứng, g = 0,336”) và đổi thành “21 RCT”. Thiên Tàng kiểm bằng web: PMC8671722 là bài về miR-145-5p
    trong ung thư tuyến tiền liệt, không liên quan; bài thật là PMC8149892 (Frontiers in Psychology 12:565202),
    meta-analysis về MCII (WOOP), không phải ý định thực thi đơn thuần; 21 bài báo, 24 cỡ hiệu ứng, N=15.907, g=0,336,
    có thiên lệch công bố (trim-and-fill còn g=0,242); tác giả nói rõ không phải tất cả là RCT.

    '
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (6)
- kieu: kiem-lai
  mo_ta: 'Mở PMC8149892 và bản Frontiers ngày 30/12/2026: xác nhận bài là về MCII, 21 nghiên cứu thực nghiệm/24
    cỡ hiệu ứng, N = 15.907, g = 0,336, trim-and-fill 0,242. Bài không nói gì về ngẫu nhiên hóa. Nguồn đúng cho
    Nếu–Thì là Gollwitzer & Sheeran 2006 (94 phép thử, d = 0,65), đã mở ở kops.uni-konstanz.de; xem TT-LT-101.'
  nguon: https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/; https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f
phan_chung:
- 'Nguồn khoa học của KU-01 sai một phần: Wang, Wang & Gai 2021 bị gán cho Nếu–Thì trong khi là MCII; mã PMC8671722
  sai (bài thật PMC8149892); chữ “21 RCT” là phóng đại (không phải tất cả là RCT); trim-and-fill hạ g xuống 0,242.'
- 'Gói chưa được duyệt dùng; issue #81 chỉ duyệt 3 hạng mục GĐ 0a.'
- Bộ test 11 ca của lab/hoa-dao chưa chạy được (thiếu linkedom).
- '[ĐÍNH CHÍNH 30/12] Câu ‘tác giả nói rõ không phải tất cả là RCT’ trong bằng chứng thứ hai không có trong bài:
  bài không mô tả thiết kế ngẫu nhiên. ‘21 RCT’ vẫn sai vì không có căn cứ trong bài, nhưng không được thay bằng
  một khẳng định ngược lại. Nguồn: https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/'
pham_vi: 'Hàm kiểm cấu trúc Nếu–Thì cho Ngày 1. Phản hồi chỉ về cấu trúc, có nhãn “chưa phải đánh giá năng lực”;
  không phải chấm năng lực.

  '
do_tin_cay:
  muc: vua
  ly_do: Cao về kỹ thuật (mô tả mã khớp main); vừa về căn cứ vì nguồn KU-01 sai một phần.
  chua_biet: Người dùng có đặt được một dấu hẹn trong dưới 5 phút ngày đầu không.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'Chưa duyệt dùng. Issue #81 duyệt đúng 3 hạng mục GĐ 0a; gói KU-01/02/15 của Hóa Đạo chưa được duyệt.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-06); ghi lỗi trích dẫn Wang 2021 theo §5(6)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 1: kiểm lại Wang 2021 ở bài gốc; đính chính câu về RCT; trỏ căn cứ KU-01
    sang TT-LT-101 | bang_chung: [{''mo_ta'': "Đối chiếu main: RANDOM_CHANCE=.25, FIND_GAP=3 (game/tu-hanh.js:12);
    công pháp Nếu–Thì dùng trường when/then; 3 công pháp tool:{type:''none''}. Mô tả mã của gói và của TD-01/TD-12
    khớp ở những điểm này.", ''kieu'': ''kiem-lai'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-06''},
    {''mo_ta'': ''Kiểm nguồn KU-01: Hóa Đạo chép trích dẫn từ Luyện Tâm E-05 (“Wang, Wang & Gai (2021)… PMC8671722…
    21 nghiên cứu có đối chứng, g = 0,336”) và đổi thành “21 RCT”. Thiên Tàng kiểm bằng web: PMC8671722 là bài về
    miR-145-5p trong ung thư tuyến tiền liệt, không liên quan; bài thật là PMC8149892 (Frontiers in Psychology 12:565202),
    meta-analysis về MCII (WOOP), không phải ý định thực thi đơn thuần; 21 bài báo, 24 cỡ hiệu ứng, N=15.907, g=0,336,
    có thiên lệch công bố (trim-and-fill còn g=0,242); tác giả nói rõ không phải tất cả là RCT.\n'', ''kieu'': ''kiem-lai'',
    ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (6)''}] → [{''kieu'': ''kiem-lai'', ''mo_ta'': "Đối
    chiếu main: RANDOM_CHANCE=.25, FIND_GAP=3 (game/tu-hanh.js:12); công pháp Nếu–Thì dùng trường when/then; 3 công
    pháp tool:{type:''none''}. Mô tả mã của gói và của TD-01/TD-12 khớp ở những điểm này.", ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-06''},
    {''kieu'': ''kiem-lai'', ''mo_ta'': ''Kiểm nguồn KU-01: Hóa Đạo chép trích dẫn từ Luyện Tâm E-05 (“Wang, Wang
    & Gai (2021)… PMC8671722… 21 nghiên cứu có đối chứng, g = 0,336”) và đổi thành “21 RCT”. Thiên Tàng kiểm bằng
    web: PMC8671722 là bài về miR-145-5p trong ung thư tuyến tiền liệt, không liên quan; bài thật là PMC8149892
    (Frontiers in Psychology 12:565202), meta-analysis về MCII (WOOP), không phải ý định thực thi đơn thuần; 21
    bài báo, 24 cỡ hiệu ứng, N=15.907, g=0,336, có thiên lệch công bố (trim-and-fill còn g=0,242); tác giả nói rõ
    không phải tất cả là RCT.\n'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (6)''}, {''kieu'': ''kiem-lai'',
    ''mo_ta'': ''Mở PMC8149892 và bản Frontiers ngày 30/12/2026: xác nhận bài là về MCII, 21 nghiên cứu thực nghiệm/24
    cỡ hiệu ứng, N = 15.907, g = 0,336, trim-and-fill 0,242. Bài không nói gì về ngẫu nhiên hóa. Nguồn đúng cho
    Nếu–Thì là Gollwitzer & Sheeran 2006 (94 phép thử, d = 0,65), đã mở ở kops.uni-konstanz.de; xem TT-LT-101.'',
    ''nguon'': ''https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/; https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f''}];
    phan_chung: [''Nguồn khoa học của KU-01 sai một phần: Wang, Wang & Gai 2021 bị gán cho Nếu–Thì trong khi là
    MCII; mã PMC8671722 sai (bài thật PMC8149892); chữ “21 RCT” là phóng đại (không phải tất cả là RCT); trim-and-fill
    hạ g xuống 0,242.'', ''Gói chưa được duyệt dùng; issue #81 chỉ duyệt 3 hạng mục GĐ 0a.'', ''Bộ test 11 ca của
    lab/hoa-dao chưa chạy được (thiếu linkedom).''] → [''Nguồn khoa học của KU-01 sai một phần: Wang, Wang & Gai
    2021 bị gán cho Nếu–Thì trong khi là MCII; mã PMC8671722 sai (bài thật PMC8149892); chữ “21 RCT” là phóng đại
    (không phải tất cả là RCT); trim-and-fill hạ g xuống 0,242.'', ''Gói chưa được duyệt dùng; issue #81 chỉ duyệt
    3 hạng mục GĐ 0a.'', ''Bộ test 11 ca của lab/hoa-dao chưa chạy được (thiếu linkedom).'', ''[ĐÍNH CHÍNH 30/12]
    Câu ‘tác giả nói rõ không phải tất cả là RCT’ trong bằng chứng thứ hai không có trong bài: bài không mô tả thiết
    kế ngẫu nhiên. ‘21 RCT’ vẫn sai vì không có căn cứ trong bài, nhưng không được thay bằng một khẳng định ngược
    lại. Nguồn: https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/'']; thêm liên hệ ke-thua → TT-LT-101'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-LT-003
  quan_he: ke-thua
- id: TT-LT-014
  quan_he: ho-tro
- id: TT-LT-002
  quan_he: ho-tro
- id: TT-LT-101
  quan_he: ke-thua
gia_tri: Một bước có ích thật ngay Ngày 1, dùng chung một hàm cho hai cơ chế.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Dòng A: checkIfThenCue cùng 6 ca test, phản hồi 3 tiêu chí có nhãn trung thực; hôm sau hỏi “dấu hẹn có kịp
    xuất hiện không” (hồ sơ 2).'
  - 'Sửa căn cứ trước: dùng Gollwitzer & Sheeran 2006 cho KU-01; chuyển Wang 2021 sang kinh-mong/WOOP với nhãn MCII.'
chung_thuc: Unit test (Codex). Pilot 4a đo tỷ lệ “đã nhấc tay” trong 7 ngày — chỉ khả dụng, không phải hiệu quả.
nhan:
- hóa đạo
- issue 81
- GĐ 0a
- nếu–thì
- lỗi trích dẫn
- MCII
---
Hồ sơ 2 của khảo sát Truyền–Hóa: sẵn sàng về kỹ thuật, chờ Vương duyệt, sau khi sửa căn cứ KU-01.
Gốc lỗi trích dẫn ở Luyện Tâm E-05 (TT-LT-003). Hóa Đạo còn dẫn Budzyń là “E33 PR #80”, trong khi trong `I` của #80 Budzyń là E21 (TT-TD-003).
Liên hệ ngoài kho: Claude/Codex, comment Gemini trên issue #81.
