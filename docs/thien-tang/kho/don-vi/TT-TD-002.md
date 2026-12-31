---
id: TT-TD-002
ten: Kind/Wicked ở cấp tiểu kỹ năng; Chùy Luyện chỉ cho tiểu kỹ năng “kind”
loai: khoa-hoc
ma_goc:
- TD-K-02
- dot-3/B
- 01-DOI-CHUNG
- I#E14
- I#E18
- TDE-12
- H2
- KU-05
- KU-09
- CONFLICT-03
luan_diem: 'Luyện tập có chủ đích giải thích phần lớn biến thiên ở miền có luật ổn định và phản hồi nhanh, rất ít
  ở nghề mở. Mỗi nghề phải tách thành tiểu kỹ năng; Chùy Luyện chỉ dành cho tiểu kỹ năng “kind”. Phán đoán “wicked”
  đi qua pre-mortem, nhật ký quyết định và quỹ đệm.

  '
nguon:
- ref: research/truyen-dao-03:docs/truyen-dao/dot-3/B-TONG-LUAN-HINH-THANH-NANG-LUC.md
  commit: 985cf9e
  pr: '#80'
  ngay: '2026-12-29'
- ref: research/truyen-dao-03:docs/truyen-dao/dot-3/01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md
  commit: 985cf9e
- ref: research/truyen-dao-03:docs/truyen-dao/dot-3/I-SO-CHUNG-CU-VA-VAN-DE-MO.md#E14, E18
  commit: 985cf9e
- ref: research/truyen-dao-03:docs/truyen-dao/EVIDENCE.md#TDE-12
  commit: 985cf9e
- ref: research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js#KU-05, KU-09, CONFLICT-03
  commit: 9b80c43
  pr: '#82'
- ref: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-02
  ngay: '2026-12-30'
bang_chung:
- kieu: tai-lieu-khoa-hoc
  mo_ta: Macnamara, Hambrick & Oswald 2014 kèm corrigendum 2018; Macnamara & Maitra 2019; Kahneman & Klein 2009.
    Theo tài liệu dẫn.
- kieu: kiem-lai
  mo_ta: Corrigendum Macnamara 2018 có tồn tại (DOI 10.1177/0956797618769891); khảo sát chưa kiểm từng con số.
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-02
- kieu: kiem-lai
  mo_ta: 'Macnamara & Maitra 2019 (PMC6731745) được khảo sát Luyện Tâm kiểm: mỗi nhóm 13 người; giờ luyện một mình
    mỗi tuần 22,69 (best), 30,65 (good), 9,58 (less); best luyện ít hơn good, p=0,024, d=−1,03.'
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#5 (3)
- kieu: kiem-lai
  mo_ta: 'Mở bản đính chính 2018 ngày 30/12/2026: r̄ = .38 (95% CI .33–.42), 14% phương sai (11–18%); trò chơi 24%,
    âm nhạc 23%, thể thao 20%, giáo dục 5%, nghề nghiệp 1% (p = .377). Mở tóm tắt 2014: 26%, 21%, 18%, 4%, dưới
    1%. Xác nhận: TDE-12 dùng số 2014, I#E14 và dot-3/B dòng 71 dùng số đính chính; cả hai bộ đều có thật.'
  nguon: https://journals.sagepub.com/doi/10.1177/0956797618769891; https://pubmed.ncbi.nlm.nih.gov/24986855/
phan_chung:
- 'Cùng nhánh có hai bộ số mâu thuẫn, không có liên kết thay thế: EVIDENCE.md#TDE-12 ghi “giáo dục ~4%, nghề <1%”
  (số 2014); I#E14 ghi “~14% tổng, giáo dục ~5%, nghề ~1%” (số sau đính chính).'
- Phần phân tách tiểu kỹ năng kind/wicked là giả thuyết H2, chưa kiểm.
- '[ĐÍNH CHÍNH 30/12] Luận điểm ‘giải thích phần lớn biến thiên ở miền có luật ổn định’ sai: mức cao nhất là 24%
  (đính chính) hoặc 26% (2014). Tài liệu nguồn (dot-3/B, I#E14) viết ‘tỷ trọng đáng kể’, nên lỗi do Thiên Tàng 01
  ghi. Thay bởi TT-TD-101. Nguồn: https://journals.sagepub.com/doi/10.1177/0956797618769891'
pham_vi: 'Thiết kế Con đường chuyên môn và lựa chọn phương pháp luyện theo tiểu kỹ năng. Không áp dụng Chùy Luyện
  cho phán đoán “wicked”.

  '
do_tin_cay:
  muc: vua
  ly_do: Cao cho hướng kết luận (phân tích tổng hợp và bài kiểm lại có thật); vừa cho con số vì hai bộ số mâu thuẫn
    trong cùng nhánh.
  chua_biet: Con số chính xác sau corrigendum; cách phân rã một nghề cụ thể có hợp lý không.
phe_duyet:
  trang_thai: loi-thoi
  bang_chung: 'Chưa duyệt. PR #80 Draft, chưa merge.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (TD-K-02)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 1: mở bản đính chính 2018 và bài gốc 2014 của Macnamara; luận điểm ‘phần
    lớn biến thiên’ sai so với cả hai bộ số; đơn vị bị thay bởi TT-TD-101 | bang_chung: [{''mo_ta'': ''Macnamara,
    Hambrick & Oswald 2014 kèm corrigendum 2018; Macnamara & Maitra 2019; Kahneman & Klein 2009. Theo tài liệu dẫn.'',
    ''kieu'': ''tai-lieu-khoa-hoc''}, {''mo_ta'': ''Corrigendum Macnamara 2018 có tồn tại (DOI 10.1177/0956797618769891);
    khảo sát chưa kiểm từng con số.'', ''kieu'': ''kiem-lai'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-02''},
    {''mo_ta'': ''Macnamara & Maitra 2019 (PMC6731745) được khảo sát Luyện Tâm kiểm: mỗi nhóm 13 người; giờ luyện
    một mình mỗi tuần 22,69 (best), 30,65 (good), 9,58 (less); best luyện ít hơn good, p=0,024, d=−1,03.'', ''kieu'':
    ''kiem-lai'', ''nguon'': ''project:thien-tang/khao-sat/LUYEN-TAM.md#5 (3)''}] → [{''kieu'': ''tai-lieu-khoa-hoc'',
    ''mo_ta'': ''Macnamara, Hambrick & Oswald 2014 kèm corrigendum 2018; Macnamara & Maitra 2019; Kahneman & Klein
    2009. Theo tài liệu dẫn.''}, {''kieu'': ''kiem-lai'', ''mo_ta'': ''Corrigendum Macnamara 2018 có tồn tại (DOI
    10.1177/0956797618769891); khảo sát chưa kiểm từng con số.'', ''nguon'': ''project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-02''},
    {''kieu'': ''kiem-lai'', ''mo_ta'': ''Macnamara & Maitra 2019 (PMC6731745) được khảo sát Luyện Tâm kiểm: mỗi
    nhóm 13 người; giờ luyện một mình mỗi tuần 22,69 (best), 30,65 (good), 9,58 (less); best luyện ít hơn good,
    p=0,024, d=−1,03.'', ''nguon'': ''project:thien-tang/khao-sat/LUYEN-TAM.md#5 (3)''}, {''kieu'': ''kiem-lai'',
    ''mo_ta'': ''Mở bản đính chính 2018 ngày 30/12/2026: r̄ = .38 (95% CI .33–.42), 14% phương sai (11–18%); trò
    chơi 24%, âm nhạc 23%, thể thao 20%, giáo dục 5%, nghề nghiệp 1% (p = .377). Mở tóm tắt 2014: 26%, 21%, 18%,
    4%, dưới 1%. Xác nhận: TDE-12 dùng số 2014, I#E14 và dot-3/B dòng 71 dùng số đính chính; cả hai bộ đều có thật.'',
    ''nguon'': ''https://journals.sagepub.com/doi/10.1177/0956797618769891; https://pubmed.ncbi.nlm.nih.gov/24986855/''}];
    phan_chung: [''Cùng nhánh có hai bộ số mâu thuẫn, không có liên kết thay thế: EVIDENCE.md#TDE-12 ghi “giáo dục
    ~4%, nghề <1%” (số 2014); I#E14 ghi “~14% tổng, giáo dục ~5%, nghề ~1%” (số sau đính chính).'', ''Phần phân
    tách tiểu kỹ năng kind/wicked là giả thuyết H2, chưa kiểm.''] → [''Cùng nhánh có hai bộ số mâu thuẫn, không
    có liên kết thay thế: EVIDENCE.md#TDE-12 ghi “giáo dục ~4%, nghề <1%” (số 2014); I#E14 ghi “~14% tổng, giáo
    dục ~5%, nghề ~1%” (số sau đính chính).'', ''Phần phân tách tiểu kỹ năng kind/wicked là giả thuyết H2, chưa
    kiểm.'', ''[ĐÍNH CHÍNH 30/12] Luận điểm ‘giải thích phần lớn biến thiên ở miền có luật ổn định’ sai: mức cao
    nhất là 24% (đính chính) hoặc 26% (2014). Tài liệu nguồn (dot-3/B, I#E14) viết ‘tỷ trọng đáng kể’, nên lỗi do
    Thiên Tàng 01 ghi. Thay bởi TT-TD-101. Nguồn: https://journals.sagepub.com/doi/10.1177/0956797618769891''];
    thay_the_boi: None → ''TT-TD-101''; phe_duyet.trang_thai: ''de-xuat'' → ''loi-thoi''; thêm liên hệ thay-the
    → TT-TD-101'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-HD-005
  quan_he: ho-tro
- id: TT-HD-002
  quan_he: ho-tro
- id: TT-LT-010
  quan_he: ho-tro
- id: TT-TD-101
  quan_he: thay-the
gia_tri: Chặn việc áp luyện có chủ đích cho mọi thứ; tách phần luyện được khỏi phần phán đoán.
chuyen_hoa:
  kha_nang: vua
  huong:
  - 'Dòng A: gắn nhãn kind/wicked cho từng tiểu kỹ năng trong Con đường chuyên môn.'
  - 'Dòng B: lát cắt B của Hóa Đạo (thợ rèn cô lập biến, TT-HD-005).'
chung_thuc: Chuyên gia ngành chấm độ hợp lý của việc phân rã tiểu kỹ năng.
nhan:
- truyền đạo
- luyện có chủ đích
- kind
- wicked
- tiểu kỹ năng
- Macnamara
thay_the_boi: TT-TD-101
---
Ai trích tỷ lệ biến thiên do luyện tập phải dùng số sau corrigendum 2018 (I#E14) và ghi rõ chưa kiểm từng con số; TDE-12 là số cũ.
Liên hệ ngoài kho: Kiến Mệnh 02 cũng dẫn Macnamara 2014; Luyện Tâm E-29.
Đọc tiếp: `dot-3/B` (tổng luận hình thành năng lực), `01-DOI-CHUNG-LIEN-NGANH-6-BOI-CANH.md`; Hóa Đạo mã hóa phần phân xử ở CONFLICT-03 (TT-HD-002).
