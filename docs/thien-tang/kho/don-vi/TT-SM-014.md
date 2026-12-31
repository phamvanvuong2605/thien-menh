---
id: TT-SM-014
ten: Người máy và cắt bỏ thành phần để tìm khai thác, và giới hạn của dò ngẫu nhiên
loai: bai-hoc
ma_goc:
- SM-14
- L-Đầy
luan_diem: 'Mỗi cơ chế nên được chạy bằng người máy với nhiều lối chơi sai (bấm bừa, dồn phím, chạy vòng), rồi cắt
  bỏ từng luật để biết luật nào chặn khai thác. Dò ngẫu nhiên không phải chứng minh: cần kiểm có chủ đích theo hướng
  tệ nhất.'
nguon:
- ref: research/gp02-thien-dia-kha-ngo:design/research/gp02-thien-dia-kha-ngo/BAO_CAO_KIEM_THU.md#§3
  commit: '3253771'
  ngay: '2026-12-13'
- ref: claude/cool-cerf-0v58lo:lab/nghich-thien/docs/03_TAM_CONG.md#§2–3
  commit: 26b7d21
- ref: claude/nghich-thien-ii-khai-dao:lab/khai-dao/docs/05_KIEM_THU.md#§1, §3
  commit: e871c33
bang_chung:
- mo_ta: 'L-Đầy hạ tỷ lệ bấm bừa mở Đèn tai từ 73% xuống 1%, nhưng bấm bừa vẫn tạo hợp đục 85% (V1 chưa đạt). Nghịch
    Thiên: lối chạy vòng thắng 20/20 rồi được sửa về 0. Khai Đạo: dồn phím 53–100% xuống 21%.'
  kieu: mo-phong
- mo_ta: 107.000 lượt dò ngẫu nhiên không tìm ra đường lên Vân Đài, nhưng người phản biện (tác nhân máy) tìm ra.
  kieu: ai-cham-ai
phan_chung:
- Người máy biết trước mọi thứ, nên thời lượng của nó không phản ánh người thật.
pham_vi: Phương pháp kiểm thử cơ chế chơi trước khi có người thật; không thay thử nghiệm người.
do_tin_cay:
  muc: vua
  ly_do: 'Vừa theo thang v0.2: phương pháp lặp ở ba công trình, nhưng bằng chứng là mô phỏng và AI chấm AI do chính
    tác giả chạy; Thiên Tàng chưa chạy lại bộ dò nào; chưa có người thật thử khai thác.'
  chua_biet: Tỷ lệ khai thác người thật tìm ra mà bộ máy bỏ sót.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Là phương pháp, khảo sát ghi không cần duyệt; chưa có văn bản chuẩn hóa nào được duyệt.
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-14)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2a: hạ cao → vừa theo thang tin cậy v0.2 (chỉ có mô phỏng và AI chấm
    AI) | do_tin_cay.muc: ''cao'' → ''vua''; do_tin_cay.ly_do: ''Cao với phương pháp (lặp ở ba công trình), vừa
    với từng con số.'' → ''Vừa theo thang v0.2: phương pháp lặp ở ba công trình, nhưng bằng chứng là mô phỏng và
    AI chấm AI do chính tác giả chạy; Thiên Tàng chưa chạy lại bộ dò nào; chưa có người thật thử khai thác.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-SM-011
  quan_he: ho-tro
- id: TT-LT-013
  quan_he: ho-tro
gia_tri: Bắt được khai thác trước khi người chơi tìm ra, với chi phí thấp.
chuyen_hoa:
  kha_nang: cao
  huong:
  - Mẫu tools/balance.mjs hoặc mo-phong.mjs dùng chung cho mọi cơ chế chơi
chung_thuc: Số khai thác người thật tìm ra sau khi phát hành, so với số khai thác bộ máy đã bắt.
nhan:
- kiểm thử
- khai thác
- người máy
- phương pháp
---
TT-LT-013 bổ sung cảnh báo cùng hướng: mô phỏng hồ sơ đối kháng là kiểm thử quy tắc, kết quả do tham số tự đặt, cấm dùng làm căn cứ chọn thiết kế.
Thuộc hồ sơ HSCH-SM-C. Liên quan cụm kỹ thuật/kiểm thử (Codex).
Bộ kiểm có thể cảnh báo luật 4: `cao` là về phương pháp, không về con số.
