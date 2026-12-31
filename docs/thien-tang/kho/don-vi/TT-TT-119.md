---
id: TT-TT-119
ten: '"Giáp Cốt Lục" là ba vật cùng tên; "không xóa" va quyền xóa của người chơi'
loai: mau-thuan
ma_goc:
- KHAO-SAT THE-CO §5.6–5.7
- GCL-01
- GCL-03
- LT-K-06
luan_diem: Giáp Cốt Lục là kho ký ức nhiều năm trong tầm nhìn Cốt tu, là sổ ghi quyết định tối đa 60 dấu trong Thiên Cơ của bản PC, và là lớp thành tựu lịch sử 'không bao giờ xóa' trong kiến trúc cảnh giới của Luyện Tâm. Nguyên tắc 'không mài xương cũ' và 'không bao giờ xóa' xung đột với quyền xóa dữ liệu mà GAME_VISION trao cho người chơi.
nguon:
- ref: docs/giap-cot-luc-vision:design/ma-dao/GIAP_COT_LUC_VISION.md
  pr: 23
- ref: review/cho-duyet-2026-12-26:review/2026-12-26/pc/GIAP-COT-LUC.md
- ref: 'issue #49'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-25
- ref: main:GAME_VISION.md#5
- ref: project:thien-tang/khao-sat/THE-CO.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát Thế–Cơ: không tài liệu PC nào dẫn về GIAP_COT_LUC_VISION; đề xuất ''trở về đất'' cho xung đột không mài xương / quyền xóa chưa được quyết.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/THE-CO.md#5
phan_chung:
- Ba vật cùng tinh thần 'giữ dấu, không phán xét', nên dùng chung tên có lý do; chỉ phạm vi và chất khác.
pham_vi: Tên gọi, chính sách lưu giữ và xóa dữ liệu dài hạn.
do_tin_cay:
  muc: cao
  ly_do: Ba nghĩa và nguyên tắc quyền xóa đều có nguồn.
  chua_biet: Bản lưu v2 chỉ giữ chi tiết 120 ngày; chính sách nhiều năm chưa được đặc tả.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-GCL-001
  quan_he: cung-ten-khac-nghia
- id: TT-GCL-003
  quan_he: cung-ten-khac-nghia
- id: TT-LT-006
  quan_he: cung-ten-khac-nghia
- id: TT-TG-003
  quan_he: mau-thuan
gia_tri: Lưu trữ dài hạn là nền của Cốt tu, Hồi Âm và chính Thiên Tàng; xung đột với quyền xóa phải được quyết trước khi viết mã lưu nhiều năm.
han_ra_soat: '2027-01-31'
nhan:
- giáp cốt lục
- trùng tên
- quyền xóa
- lưu trữ dài hạn
---
**Ba nghĩa.** (1) Tầm nhìn Cốt tu (PR #23 đóng, bảo lưu): "khiến thời gian trở thành một phần của chính mình" — TT-GCL-001. (2) Bản PC 23–24/12 của Max và Astra: sổ quyết định Thủ Xả, tối đa 60 dấu, cần ≥ 3 kết quả — TT-GCL-003. (3) Luyện Tâm: Lớp 1 "Giáp Cốt Lục: thành tựu lịch sử có năm chứng thực, không bao giờ xóa" — TT-LT-006.

**Điểm lệch thứ hai.** "Không mài xương cũ" (Cốt tu) và "không bao giờ xóa" (Luyện Tâm) đối với quyền xóa và xuất của người chơi ở GAME_VISION §5 (TT-TG-003).

**Quyền quyết.** Chủ dự án (tên; chính sách xóa).

**Câu hỏi.** (1) Giữ tên Giáp Cốt Lục cho tầm nhìn (1), còn (2) và (3) mang tên riêng? (2) Khi người chơi xóa, "không bao giờ xóa" nhường quyền xóa — có đồng ý ghi thành nguyên tắc không? Đề xuất tên ở `THUAT_NGU.md` (chỉ là đề xuất).
