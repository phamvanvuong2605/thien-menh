---
id: TT-TD-003
ten: AI hai chiều và chứng thực phân tầng không kỳ thị AI
loai: khoa-hoc
ma_goc:
- TD-K-03
- dot-3/C §5
- I#E21
- I#E33
- TDD-18
- H3
- KU-14
luan_diem: 'AI không rào chắn làm giảm năng lực khi rút AI; AI có rào chắn sư phạm có thể tăng hiệu quả ngắn hạn.
  Vì vậy cần giữ “sàn kiểm chứng của con người” (biến thể rút AI, săn lỗi pha mẫu sạch, bảo vệ quyết định khi đổi
  dữ kiện), không cấm AI.

  '
nguon:
- ref: research/truyen-dao-03:docs/truyen-dao/dot-3/C-TONG-LUAN-CHUYEN-GIAO-THUC-TIEN.md#5
  commit: 985cf9e
  pr: '#80'
  ngay: '2026-12-29'
- ref: research/truyen-dao-03:docs/truyen-dao/dot-3/I-SO-CHUNG-CU-VA-VAN-DE-MO.md#E21, E33
  commit: 985cf9e
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-14
  commit: 9b80c43
  pr: '#82'
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03
  ngay: '2026-12-30'
bang_chung:
- kieu: kiem-lai
  mo_ta: 'Bastani et al. 2025 (PNAS, RCT) và Kestin et al. 2025 (Sci Rep, RCT, PMC12179260): khảo sát kiểm bằng
    web, cả hai bài có thật.'
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03
- kieu: kiem-lai
  mo_ta: 'Budzyń et al. 2025 (quan sát, 1.443 ca nội soi, 4 trung tâm ở Ba Lan): số liệu khớp thông cáo EurekAlert
    — ADR 28,4% (226/795) → 22,4% (145/648). Tài liệu ghi đúng là nghiên cứu quan sát. Khoảng tin cậy chưa kiểm.'
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03
- kieu: kiem-lai
  mo_ta: 'Kiểm bằng git show/git grep ngày 30/12/2026. Ở research/truyen-dao-03@985cf9e, sổ I-SO-CHUNG-CU-VA-VAN-DE-MO.md:
    Budzyń 2025 nằm ở E21 (dòng 268–277, cùng Bastani và Kestin); E33 (dòng 425) là Sharma 2023 (xu nịnh LLM) và
    Buçinca 2021; dòng 457 tự ghi ‘E21 Bastani/Budzyń; E33 Sharma/Buçinca’. Không tệp nào của nhánh gán Budzyń cho
    E33. Ở research/hoa-dao-01@9b80c43, Budzyń bị ghi ‘E33’ ở 5 chỗ: docs/hoa-dao/EVIDENCE.md:22 (HD-E14), docs/hoa-dao/SP-02-kho-tri-thuc-loi.md:153,
    lab/hoa-dao/engine/knowledge-base.js:498 và 501, lab/hoa-dao/hoa-dao-standalone.html:724 và 727. Mã đúng: E21.
    Sổ I ghi khoảng tin cậy −6,0 điểm % (95% CI −10,5 đến −1,6); con số này chưa kiểm được ở bài gốc (trang Warwick
    từ chối công cụ đọc web).'
  nguon: research/truyen-dao-03:docs/truyen-dao/dot-3/I-SO-CHUNG-CU-VA-VAN-DE-MO.md#E21, E33 @985cf9e; research/hoa-dao-01@9b80c43
    (git grep Budzy)
phan_chung:
- Budzyń 2025 là nghiên cứu quan sát, không phải RCT; khoảng tin cậy chưa kiểm.
- 'Hóa Đạo dẫn Budzyń là “E33 PR #80”, nhưng trong I của #80 Budzyń là E21, còn E33 là về xu nịnh LLM (mã tham chiếu
  chéo sai).'
- Hệ thống chứng thực 4 tầng chưa chạy trên người; chi phí vận hành chưa ước lượng (giả thuyết H3).
pham_vi: 'Mọi chứng nhận năng lực trong Thiên Mệnh khi người học dùng AI. Không áp dụng để cấm hay hạ điểm việc
  dùng AI.

  '
do_tin_cay:
  muc: vua
  ly_do: Vừa–cao cho cảnh báo (có RCT và nghiên cứu quan sát đã kiểm có thật); thấp cho hệ thống chứng thực 4 tầng.
  chua_biet: Chi phí vận hành của biến thể rút AI; độ lệch thật giữa điểm có AI và không AI ở người dùng Thiên Mệnh.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'Chưa duyệt. PR #80 Draft, chưa merge.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (TD-K-03)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 1: kiểm mã Budzyń trong hai nhánh tại commit đã neo | bang_chung: [{''mo_ta'':
    ''Bastani et al. 2025 (PNAS, RCT) và Kestin et al. 2025 (Sci Rep, RCT, PMC12179260): khảo sát kiểm bằng web,
    cả hai bài có thật.'', ''kieu'': ''kiem-lai'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03''},
    {''mo_ta'': ''Budzyń et al. 2025 (quan sát, 1.443 ca nội soi, 4 trung tâm ở Ba Lan): số liệu khớp thông cáo
    EurekAlert — ADR 28,4% (226/795) → 22,4% (145/648). Tài liệu ghi đúng là nghiên cứu quan sát. Khoảng tin cậy
    chưa kiểm.'', ''kieu'': ''kiem-lai'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03''}] → [{''kieu'':
    ''kiem-lai'', ''mo_ta'': ''Bastani et al. 2025 (PNAS, RCT) và Kestin et al. 2025 (Sci Rep, RCT, PMC12179260):
    khảo sát kiểm bằng web, cả hai bài có thật.'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03''},
    {''kieu'': ''kiem-lai'', ''mo_ta'': ''Budzyń et al. 2025 (quan sát, 1.443 ca nội soi, 4 trung tâm ở Ba Lan):
    số liệu khớp thông cáo EurekAlert — ADR 28,4% (226/795) → 22,4% (145/648). Tài liệu ghi đúng là nghiên cứu quan
    sát. Khoảng tin cậy chưa kiểm.'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-03''}, {''kieu'':
    ''kiem-lai'', ''mo_ta'': ''Kiểm bằng git show/git grep ngày 30/12/2026. Ở research/truyen-dao-03@985cf9e, sổ
    I-SO-CHUNG-CU-VA-VAN-DE-MO.md: Budzyń 2025 nằm ở E21 (dòng 268–277, cùng Bastani và Kestin); E33 (dòng 425)
    là Sharma 2023 (xu nịnh LLM) và Buçinca 2021; dòng 457 tự ghi ‘E21 Bastani/Budzyń; E33 Sharma/Buçinca’. Không
    tệp nào của nhánh gán Budzyń cho E33. Ở research/hoa-dao-01@9b80c43, Budzyń bị ghi ‘E33’ ở 5 chỗ: docs/hoa-dao/EVIDENCE.md:22
    (HD-E14), docs/hoa-dao/SP-02-kho-tri-thuc-loi.md:153, lab/hoa-dao/engine/knowledge-base.js:498 và 501, lab/hoa-dao/hoa-dao-standalone.html:724
    và 727. Mã đúng: E21. Sổ I ghi khoảng tin cậy −6,0 điểm % (95% CI −10,5 đến −1,6); con số này chưa kiểm được
    ở bài gốc (trang Warwick từ chối công cụ đọc web).'', ''nguon'': ''research/truyen-dao-03:docs/truyen-dao/dot-3/I-SO-CHUNG-CU-VA-VAN-DE-MO.md#E21,
    E33 @985cf9e; research/hoa-dao-01@9b80c43 (git grep Budzy)''}]'
  boi: Claude khảo chứng (Thiên Tàng 02)
gia_tri: Giữ năng lực thật của người học khi AI có mặt mà không kỳ thị người dùng AI.
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Dòng A: mỗi chứng nhận năng lực kèm một biến thể rút AI ngắn.'
chung_thuc: Đo độ lệch giữa điểm có AI và không AI trong pilot.
nhan:
- truyền đạo
- AI
- chứng thực
- nghịch lý tự động hóa
- sàn năng lực
---
Hóa Đạo KU-14 (nghịch lý tự động hóa, sàn năng lực con người, TTL 180 ngày) cùng chủ đề; Hóa Đạo đặt hạn rà soát 180 ngày cho tri thức về AI/công cụ (TT-HD-004).
Liên hệ ngoài kho: Kiến Mệnh 02 (Bastani, Otis, Schimpf), Luyện Tâm.
Đọc tiếp: `dot-3/C §5`, sổ chứng cứ `I` mục E21 (Budzyń) và E33 (xu nịnh LLM).
