---
id: TT-HD-007
ten: Hai rủi ro hệ thống — thế giới hấp dẫn thành nơi trốn việc; nhiều kho tri thức song song
loai: phat-hien
ma_goc: ["HD-K-07", "OPEN-QUESTIONS #1", "OPEN-QUESTIONS #2"]
luan_diem: >
  Rủi ro 1: thế giới mô phỏng càng sống, người chơi càng dễ tối ưu thế giới ảo để né việc thật. Rủi ro 2: repo đang có 3 kho
  tri thức song song (game/cong-phap-content.js, lab/truyen-dao/.../knowledge-graph.js, lab/hoa-dao/.../knowledge-base.js),
  phải chốt một nguồn sự thật duy nhất trước GĐ 1.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/OPEN-QUESTIONS.md#1-2"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-07"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Hóa Đạo tự nhận hai rủi ro trong OPEN-QUESTIONS #1–2."
    kieu: tu-thuat
    nguon: "research/hoa-dao-01:docs/hoa-dao/OPEN-QUESTIONS.md"
  - mo_ta: >
      Thiên Tàng kiểm thấy còn tệ hơn: có ít nhất 4 sổ chứng cứ với hệ mã va nhau (TDE-01..32 của Đợt 1–2 bị Đợt 3 thay bằng
      E01–E34 mà không có bảng ánh xạ; E-xx của Luyện Tâm; HD-Exx của Hóa Đạo); 7 KU trùng chủ đề với nút TD-12 mà không trỏ sang
      nhau (grep “tkc.” trong docs/hoa-dao và knowledge-base.js: 0 kết quả); mã tham chiếu chéo sai (Budzyń “E33” thay vì E21).
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (5), 5 (6)"
  - mo_ta: "Bốn văn bản “hợp nhất” chồng nhau: Luyện Tâm LT-30 và SP-07 (#79), Hóa Đạo HD-06 và SP-07 (#82); mỗi vòng thêm một tầng hợp nhất, tự tạo thêm bản cần đồng bộ."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#5 (6)"
phan_chung:
  - "Rủi ro trốn việc là nhận định chưa đo; chưa có rào chắn cụ thể."
  - "Cơ chế “quên hoặc hạ cấp quy tắc cũ” của Thôn Chí (OPEN-Q #6) chưa có."
pham_vi: >
  Quản trị tri thức toàn dự án và thiết kế dòng B. Không phải lý do để thay ngay kho nào.
do_tin_cay:
  muc: cao
  ly_do: "Rủi ro 2 được kiểm trực tiếp bằng đọc mã và grep; rủi ro 1 là nhận định hợp lý chưa đo."
  chua_biet: "Mức độ trốn việc thật ở người chơi; kho nào nên là nguồn sự thật."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. Quyết định “hợp nhất Tam Trụ” ở README Hóa Đạo đang “trình Vương”, không thấy câu trả lời."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-07)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TD-007
    quan_he: ho-tro
  - id: TT-HD-002
    quan_he: ho-tro
  - id: TT-TT-001
    quan_he: ho-tro
gia_tri: "Đây chính là bài toán Thiên Tàng phải giải: một lớp chỉ mục hợp nhất có ánh xạ ID."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Cho Thiên Tàng: lớp chỉ mục hợp nhất có ánh xạ ID KU-xx ↔ tkc.* ↔ E-xx/Exx/TDE-xx/HD-Exx, chưa vội thay kho nào."
    - "Dòng B: cần rào chắn chống trốn việc trước khi đưa lát cắt vào game."
chung_thuc: "Khảo sát chưa đề xuất phép đo cụ thể."
nhan: ["hóa đạo", "rủi ro", "trốn việc", "nguồn sự thật", "trùng lặp", "ánh xạ ID"]
---
Khảo sát Truyền–Hóa còn ghi trùng lặp với Kiến Mệnh (`claude/peaceful-cannon-g3boju`): cùng dẫn Macnamara 2014, Bastani 2025, Gray & Lindstedt 2017, xu nịnh AI; chưa bên nào dẫn bên nào.
`BANG-NANG-LUC-DAN-DAO.md` (16 hàng theo cảnh giới) vẫn nằm nguyên trong nhánh Đợt 3 dù Đợt 3 tuyên bố “cắt đứt 100% vỏ cảnh giới”, không được đánh dấu lỗi thời.
Đọc tiếp: `OPEN-QUESTIONS.md` #1, #2, #6 của Hóa Đạo; trùng lặp KU ↔ nút TD-12 ở TT-TD-007.
