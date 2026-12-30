---
id: TT-SM-008
ten: "Nút thắt hiệu năng thường là cảnh nền, không phải nhân vật"
loai: bai-hoc
ma_goc: ["SM-08", "GP01-C §3"]
luan_diem: >-
  Trên Canvas 2D, blur cột nắng mỗi khung và vẽ lại lớp tĩnh tốn nhiều hơn nhân vật; bóng đổ kiểu "vẽ lại nhân vật rồi
  blur" là phần đắt nhất của nhân vật. Vẽ sẵn khi đổi giờ đưa 1366×768 từ 33 lên 60 FPS. Vẽ nửa độ phân giải trên CPU
  còn chậm hơn. Atlas không giúp Canvas 2D nhưng cần cho WebGL.
nguon:
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/README.md#§3"
    commit: "9ffb82d"
  - ref: "research/gp01-sinh-menh:design/research/gp01-sinh-menh/D-tich-hop/README.md#§3"
    commit: "9ffb82d"
  - ref: "main:PROGRESS.md#dòng 187, 269"
    commit: "8b89d65"
bang_chung:
  - mo_ta: >-
      Cảnh Vách Thợ 34 ms/khung, trong đó cột nắng ~12 ms, nhân vật < 1 ms. Bóng Lab 07 ~5 ms/nhân vật, bóng dáng thu nhỏ ¼
      ~0,7 ms. Mọi số đo trên Chromium không GPU; "điện thoại" chỉ là mô phỏng.
    kieu: mo-phong
phan_chung:
  - "Mọi số đo trên Chromium không GPU; tài liệu tự nói không có kết luận nào về điện thoại."
pham_vi: "Kết xuất Canvas 2D trên trình duyệt. So tương đối dùng được; số tuyệt đối không."
do_tin_cay:
  muc: vua
  ly_do: "Vừa khi so tương đối, thấp khi so tuyệt đối."
  chua_biet: "Số đo trên GPU thật, điện thoại thật, Windows vật lý."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. Việc sửa cột nắng trong gr02 'cần được giao riêng'."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-08)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-SM-009, quan_he: ho-tro}
  - {id: TT-SM-014, quan_he: ho-tro}
gia_tri: "Một lần đo trên máy thật gỡ được điểm mù chung của chín công trình đồ họa."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "bench/bench-mot-tep.html mở được trên điện thoại không cần máy chủ, làm bài đo bắt buộc trước mọi quyết định đồ họa"
chung_thuc: "Có JSON từ ít nhất 1 Android, 1 iPhone, 1 PC Windows, và ít nhất một quyết định đồ họa đổi theo số liệu đó."
nhan: ["hiệu năng", "canvas", "fps", "máy thật"]
---
PROGRESS dòng 187: bước cố định 120 Hz, nội suy khi vẽ; dòng 269: viền và thanh máu chạy theo bước vật lý trong khi sprite đã nội suy.
Hai bài học tối ưu cảnh nền (vẽ sẵn cột nắng, bỏ bóng "vẽ lại nhân vật") chưa được đưa vào gr02 hay main.
Hồ sơ HSCH-SM-C (khảo sát: nên làm sớm; cần chủ dự án thao tác trên máy thật).
