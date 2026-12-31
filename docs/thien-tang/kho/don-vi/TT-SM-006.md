---
id: TT-SM-006
ten: Nhất quán tài sản phải đo bằng manifest, không bằng mắt
loai: phat-hien
ma_goc:
- SM-06
- GR3e
luan_diem: 'Cảm giác "tranh dán" có nguyên nhân gốc đo được: atlas vẽ khác đợt lệch nhau về độ sáng, độ bão hòa,
  cỡ người và vị trí chân, và tranh vẽ ngang tầm mắt trong khi camera nhìn chéo khoảng 45°. Cách sửa: một manifest
  sinh tự động (khung bao, chân chạm đất, hệ số cân màu) cộng bộ kết xuất dùng chung, kèm quy cách đặt tranh chặt.'
nguon:
- ref: 'PR #9'
  ngay: '2026-12-01'
- ref: claude/funny-brown-awah53:lab/nhan-tuong/ho-so/HO_SO.md#Chẩn đoán
  commit: f0333c2
  ngay: '2026-12-27'
- ref: claude/funny-brown-awah53:lab/nhan-tuong/ho-so/THANH_Y.md#Quy cách chung
  commit: f0333c2
bang_chung:
- mo_ta: 'GR3e (PR #9): teal-combat đậm hơn ~17%, trục sâu 0,72 (tài liệu tự báo).'
  kieu: tu-thuat
- mo_ta: 'Nhân Tướng: người trong trận to hơn 7–9%, áo đổi màu khi đổi thế (tài liệu tự báo).'
  kieu: tu-thuat
- mo_ta: Người khảo sát kiểm thấy hai công trình cách nhau ba tuần (01/12 và 27/12) chẩn đoán cùng một lỗi, và Nhân
    Tướng không dẫn GR3e vì GR3e nằm trên PR đã đóng.
  kieu: kiem-lai
phan_chung:
- Lỗi góc nhìn không sửa bằng mã.
pham_vi: Mọi atlas và tranh nhân vật đưa vào game.
do_tin_cay:
  muc: vua
  ly_do: 'Vừa: hai công trình độc lập chẩn đoán cùng một lỗi (khảo sát đã đối chiếu), nhưng phép đo độ sáng, bão
    hòa, cỡ người, vị trí chân là của tác giả; Thiên Tàng chưa đo lại atlas nào. Cùng kiểu bằng chứng với TT-SM-005.'
  chua_biet: Độ lệch trên toàn bộ atlas của main.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'Chưa duyệt. PR #9 đóng không merge, ghi ''Bảo lưu''; Nhân Tướng chỉ có nhánh, ''đề xuất, chờ chủ
    dự án duyệt''.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-06)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 3: hạ cao → vừa để đồng thang với TT-SM-005 (bằng chứng kiểm lại chỉ
    xác nhận hai công trình nói cùng một điều, chưa đo lại atlas) | do_tin_cay.muc: ''cao'' → ''vua''; do_tin_cay.ly_do:
    ''Hai công trình độc lập đo ra cùng một lỗi.'' → ''Vừa: hai công trình độc lập chẩn đoán cùng một lỗi (khảo
    sát đã đối chiếu), nhưng phép đo độ sáng, bão hòa, cỡ người, vị trí chân là của tác giả; Thiên Tàng chưa đo
    lại atlas nào. Cùng kiểu bằng chứng với TT-SM-005.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-SM-001
  quan_he: ho-tro
- id: TT-SM-007
  quan_he: ho-tro
gia_tri: Biến cảm giác 'tranh dán' thành con số kiểm được, tránh chẩn đoán lại lần thứ ba.
chuyen_hoa:
  kha_nang: cao
  huong:
  - tools/gr3e-manifest.py làm công cụ chung
chung_thuc: Chạy manifest trên toàn bộ atlas của main và báo độ lệch màu và cỡ giữa các bộ.
nhan:
- đồ họa
- atlas
- manifest
- nhất quán
- gr3e
---
Liên quan `main:PROGRESS.md` dòng 187 (bù lệch chân 4 px theo atlas).
Ví dụ điển hình về tri thức thất lạc qua PR đóng "Bảo lưu": tám PR GR đã đóng vẫn giữ manifest GR3e và phân tích PR #3, chưa có cơ chế chắt ra (SINH-MENH §5.5).
Thuộc hồ sơ HSCH-SM-A.
