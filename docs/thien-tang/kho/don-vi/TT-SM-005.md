---
id: TT-SM-005
ten: 'Biến dạng tranh gốc có trần: không tạo được ngôn ngữ hình thể mới'
loai: bai-hoc
ma_goc:
- SM-05
- GR3b
luan_diem: Uốn hoặc kéo một bức tranh chỉ cho ra "cùng một người đứng yên với góc kiếm khác". Tư thế chủ chốt (chạy,
  chém, ngồi) phải được vẽ mới; rig lo phần liên tục giữa các mốc vẽ. Vẽ trọn từng khung cũng không thay được rig,
  vì quá đắt và mất IK, ánh nhìn, phản lực.
nguon:
- ref: 'PR #6'
  ngay: '2026-12-01'
- ref: 'PR #7'
  ngay: '2026-12-01'
- ref: claude/funny-brown-awah53:lab/nhan-tuong/ho-so/THANH_Y.md
  commit: f0333c2
- ref: research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/CUONG-GIA.md
  commit: 3419beb
- ref: claude/nghich-thien-ii-khai-dao:lab/khai-dao/docs/06_DA_LOAI.md
  commit: e871c33
- ref: research/gp01-sinh-menh:design/research/gp01-sinh-menh/A-hoat-anh-mem/README.md#Kết luận thứ cấp 5
  commit: 9ffb82d
bang_chung:
- mo_ta: 'Ít nhất năm công trình tự gặp rồi tự ghi lại: PR #6/#7 "Phản biện phương pháp GR3b"; THANH_Y "dáng chạy
    là dáng đứng được ngả và kéo"; CUONG-GIA "sprite pose warp không thay thế rig hoạt hình full"; 06_DA_LOAI "Nội
    suy AI cho dáng chạy: Sinh chân bóng mờ"; GP01 ước 1,4 GB cho 24 s khung nướng (tính toán, không đo).'
  kieu: tu-thuat
phan_chung:
- Ước lượng dung lượng của GP01 là tính toán chứ không phải đo.
pham_vi: Quy trình làm nhân vật 2D từ tranh vẽ. Không nói gì về 3D.
do_tin_cay:
  muc: vua
  ly_do: 'Vừa theo thang v0.2: ít nhất năm công trình tự gặp cùng một kết quả, nhưng đều là tự thuật; con số 1,4
    GB là tính toán, không đo; Thiên Tàng chưa dựng lại phép thử uốn tranh nào.'
  chua_biet: Tỷ lệ tiết kiệm thật khi áp bước lập danh sách tư thế.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'Chưa duyệt ở dạng quy tắc. Hệ lai "xương 2D + khung thay thế + 2–4 khung vẽ tay" được đề xuất ở PRODUCTION_PACK
    §1 và ANIMATION_BIBLE §2. PR #6, #7 đóng không merge, ghi "Bảo lưu".'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-05)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2a: hạ cao → vừa theo thang tin cậy v0.2 (chỉ có tự thuật của nhiều công
    trình) | do_tin_cay.muc: ''cao'' → ''vua''; do_tin_cay.ly_do: ''Nhiều lần lặp độc lập cho cùng kết quả.'' →
    ''Vừa theo thang v0.2: ít nhất năm công trình tự gặp cùng một kết quả, nhưng đều là tự thuật; con số 1,4 GB
    là tính toán, không đo; Thiên Tàng chưa dựng lại phép thử uốn tranh nào.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-SM-002
  quan_he: ho-tro
- id: TT-SM-006
  quan_he: ho-tro
gia_tri: Bài học bị làm lại nhiều lần vì không được kế thừa; ghi vào kho để công trình sau khỏi gặp lại.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Bước đầu của mọi nhiệm vụ nhân vật: lập danh sách tư thế chủ chốt phải vẽ trước khi viết mã'
chung_thuc: So tỷ lệ thời gian sửa và hoàn công giữa nhiệm vụ có và không có bước này.
nhan:
- đồ họa
- rig
- tư thế
- bài học lặp lại
---
Khảo sát kiểm thấy Hạo Kiếp dựng cường giả bằng cách uốn tranh hermit, đúng phương pháp GR3b/GR3c đã ghi là có trần (SINH-MENH §5.5).
Thanh Y lập "Đơn đặt tranh gói 02" theo đúng logic này. Thuộc hồ sơ HSCH-SM-A.
Bộ kiểm có thể cảnh báo luật 4 (cao, bằng chứng tự thuật); `cao` ở đây dựa vào số lần lặp độc lập, theo đánh giá của khảo sát.
