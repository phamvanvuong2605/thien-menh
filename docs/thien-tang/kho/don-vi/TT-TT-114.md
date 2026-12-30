---
id: TT-TT-114
ten: Quy tắc "sáng trên-trái" đã bị đo là sai nhưng đơn đặt tranh vẫn dùng
loai: mau-thuan
ma_goc:
- KHAO-SAT SINH-MENH §5.5–5.6
- SM-01
- PRODUCTION_PACK §2
luan_diem: GP01 đo bằng hình học xương rằng quy tắc vẽ mọi lớp duỗi trục x với hướng sáng trên-trái làm sai hướng sáng ngay cả khi nhân vật đứng yên. Quy tắc MUST ấy vẫn nằm nguyên ở GR02 vì ở nhánh khác, và đơn đặt tranh Thanh Y của Nhân Tướng vẫn ghi 'Ánh sáng từ trên bên trái'. Các công trình mỹ thuật sau không nhắc GP01.
nguon:
- ref: 'research/gr02-vertical-slice-quality:design/research/gr02-vertical-slice/thach-tam/PRODUCTION_PACK.md#2'
- ref: 'research/gp01-sinh-menh:…/C-ket-xuat-anh-sang-hieu-nang/README.md#1'
  commit: 9ffb82d
- ref: 'research/gp01-sinh-menh:…/A-hoat-anh-mem/README.md#Kết luận khớp nối'
- ref: 'research/gp01-sinh-menh:…/B-lap-rap/README.md#Phát hiện'
- ref: 'claude/funny-brown-awah53:lab/nhan-tuong/ho-so/THANH_Y.md#Quy cách chung'
  commit: f0333c2
- ref: project:thien-tang/khao-sat/SINH-MENH.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'GP01 C, tính từ góc xương trong 240 s: vẽ duỗi trục x sai trung bình 74°, 73% số khung sai > 45°, 36% sáng ngược; vẽ ở tư thế nghỉ 19°/10%/6%; normal map 0°. Ba luồng đo độc lập cùng chiều.'
  kieu: mo-phong
  nguon: project:thien-tang/khao-sat/SINH-MENH.md#SM-01
- mo_ta: 'Khảo sát kiểm: tài liệu Markdown của Nghịch Thiên, Khai Đạo, Nhân Tướng, Thiên Uy không nhắc GP01, GR02, Thạch Tam hay PRODUCTION_PACK.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/SINH-MENH.md#5
phan_chung:
- Đo trên rig V3 với tài sản vẽ bằng mã, chưa có tranh Thạch Tam thật.
- Tay cầm búa vẫn sai p95 > 140° với mọi quy ước.
- Lớp Thanh Y ít xoay nên rủi ro có thể nhỏ hơn; chưa ai đo.
pham_vi: Đơn đặt tranh cho nhân vật có rig xương cắt lớp. Không áp cho tranh tĩnh.
do_tin_cay:
  muc: cao
  ly_do: Phép đo tất định, không phụ thuộc tranh, ba luồng cùng kết luận; việc quy tắc cũ chưa gỡ là sự thật kiểm được.
  chua_biet: Sai số thật trên tranh Thanh Y.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-SM-001
  quan_he: lam-ro
- id: TT-SM-006
  quan_he: mau-thuan
gia_tri: Tiết kiệm trực tiếp chi phí đặt tranh và làm lại.
han_ra_soat: '2027-01-31'
nhan:
- mỹ thuật
- hướng sáng
- rig
- đơn đặt tranh
- gp01
---
**Các bên.** GR02 `PRODUCTION_PACK.md` §2 quy tắc 1–2 (MUST, chưa gỡ). GP01 A–D (TT-SM-001). Nhân Tướng `THANH_Y.md` "Ánh sáng từ trên bên trái" (TT-SM-006 ghi cùng đơn đặt tranh).

**Hệ quả nếu không giải.** Tranh đặt theo quy cách đã bị đo là sai; lặp lại kiểu Nhân Tướng tự chẩn đoán lại lỗi GR3e đã đo từ 01/12.

**Quyền quyết.** Chủ dự án (GP01 tự ghi "cần chủ dự án duyệt vì thay quy tắc sản xuất"). Tác nhân có thể chạy `lighterr.js` của GP01 trên tranh Thanh Y để đo, không cần duyệt.

**Đề xuất / câu hỏi.** Trước đơn tranh có rig tiếp theo: gỡ quy tắc PRODUCTION_PACK §2, hay gắn nhãn "đã bị GP01 đo là sai, chờ duyệt"? Đơn Thanh Y có cần đo lại trước khi đặt thêm không?
