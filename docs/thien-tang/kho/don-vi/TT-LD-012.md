---
id: TT-LD-012
ten: 'Cổng kiểm độc lập hẹp có tác dụng thật: chuỗi C-01 / K-01'
loai: phat-hien
ma_goc:
- LD-12
- C-01
- K-01
- 'issue #65'
luan_diem: Tách người sửa (Claude) khỏi người kiểm hẹp (Codex), kiểm trên đúng SHA, đã tìm ra bốn vòng lỗi P0 làm
  mất hoặc ghi nhầm tiến trình, dù mỗi lần nộp tác giả đều báo vòng kiểm đầy đủ đạt (15/15, 16/16).
nguon:
- ref: 'issue #65'
  ngay: '2026-12-29'
- ref: claude/pensive-brown-4mxjs7:docs/TIEP-QUAN.md
  commit: 3b68f03
  ngay: '2026-12-29'
- ref: claude/pensive-brown-4mxjs7:docs/HOI-THAM-02-3.md
  commit: 3b68f03
- ref: 'issue #60 issuecomment-8187281214'
  ngay: '2026-12-29'
- ref: project:thien-tang/khao-sat/LAP-DAO.md#LD-12
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Ca tái hiện cụ thể trên Chromium 156, hai tab thật, có đối chứng không lỗi: dce037c mất A3 khi một giao
    dịch bị hủy; b4c3ccf ghi "Ghi riêng cho An" vào hồ sơ Bình; fff8dc6 mất bản cuối khi tải tệp thất bại. Tài liệu
    tự nói; khảo sát không chạy lại.'
  kieu: tu-thuat
  nguon: 'issue #65 (bình luận 29/12)'
- mo_ta: 'TIEP-QUAN.md: “hai lời khuyên sai gần nhất đều lọt qua mọi bài kiểm”.'
  kieu: tu-thuat
  nguon: claude/pensive-brown-4mxjs7:docs/TIEP-QUAN.md
phan_chung:
- 'Kiểm hẹp mới chỉ bao phần lưu trữ; chưa có Windows vật lý (G-04 #53 còn mở).'
- Ngược lại, "phản biện độc lập" của Gemini trong Luyện Tâm là các vai do cùng mô hình đóng; không có ca nào tương
  đương mức tái hiện của K-01.
pham_vi: Bảo toàn tiến trình và lưu trữ; mọi công trình muốn tích hợp vào sản phẩm.
do_tin_cay:
  muc: vua
  ly_do: 'Vừa theo thang v0.2: ca tái hiện cụ thể, có đối chứng, người kiểm khác tác giả, lặp qua bốn vòng, nhưng
    mọi bằng chứng là tự thuật; Thiên Tàng chưa chạy lại ca nào. Lên cao khi có người chạy lại ít nhất một ca (dce037c,
    b4c3ccf, fff8dc6) và ghi kết quả.'
  chua_biet: Kết luận trên bản 3b68f03 (đang chờ kiểm lại).
phe_duyet:
  trang_thai: de-xuat
  bang_chung: 'PR #71 nháp; vòng 4 CHẶN; bản 3b68f03 "mời kiểm lại", chưa có kết luận. Vương giữ cổng: "Cổng bảo
    toàn tiến trình #65/PR #71 vẫn chưa được bỏ qua" (#60 issuecomment-8187281214), đó là lời giữ cổng, không phải
    duyệt phát hiện.'
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LAP-DAO (LD-12)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2a: hạ cao → vừa theo thang tin cậy v0.2 (chỉ có tự thuật; không chạy
    lại được ca tái hiện vì cần hai tab Chromium thật) | do_tin_cay.muc: ''cao'' → ''vua''; do_tin_cay.ly_do: ''Đánh
    giá của khảo sát: ca tái hiện cụ thể, có đối chứng, người kiểm khác tác giả, lặp qua bốn vòng. Khảo sát chưa
    chạy lại ca nào.'' → ''Vừa theo thang v0.2: ca tái hiện cụ thể, có đối chứng, người kiểm khác tác giả, lặp qua
    bốn vòng, nhưng mọi bằng chứng là tự thuật; Thiên Tàng chưa chạy lại ca nào. Lên cao khi có người chạy lại ít
    nhất một ca (dce037c, b4c3ccf, fff8dc6) và ghi kết quả.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
gia_tri: 'Bằng chứng thực nghiệm chắc nhất của cụm Lập Đạo: test do tác giả tự chạy không đủ để báo “đã ghi”.'
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Quy tắc Thiên Tàng: một đơn vị chỉ được gắn "đã kiểm độc lập" khi người kiểm khác tác giả, kiểm trên SHA ghi
    rõ, và có ca tái hiện công khai'
nhan:
- kiểm độc lập
- codex
- bảo toàn tiến trình
- P0
- quy trình
---
P0 bảo toàn tiến trình (4 vòng CHẶN, #65) là cổng mà mọi đóng gói và GĐ 0a phụ thuộc vào (khảo sát LAP-DAO §5(7)).
Theo khảo sát, chỉ cặp Claude/Codex có độc lập thật về tác giả và có ca tái hiện; đây là điểm khác với "phản biện đa vai" do cùng một mô hình chạy.
Khảo sát nêu liên hệ tới cụm Dòng ngày / kỹ thuật; chưa nối id vì không chắc đơn vị tương ứng.
