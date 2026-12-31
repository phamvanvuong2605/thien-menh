---
id: TT-LT-006
ten: Kiến trúc hai lớp cảnh giới, đồng hồ suy giảm đa tốc độ
loai: quyet-dinh-thiet-ke
ma_goc:
- LT-K-06
- LT-21 §6
- LT-25
- SP-01
- E-27
- D-14
- D-20
luan_diem: 'Tách Lớp 1 (Giáp Cốt Lục: thành tựu lịch sử có năm chứng thực, không bao giờ xóa) khỏi Lớp 2 (Khí Mạch
  hiện hành: Sung mãn, Dưỡng thương, Mạch lắng, Mạch đứt, và ở V4 thêm “Chưa đối chiếu gần đây”). Mỗi loại năng
  lực có đồng hồ suy giảm khác nhau. Thiếu dữ liệu trong app chỉ là “chưa đối chiếu”, không chứng minh suy giảm.

  '
nguon:
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-21/binh-canh-dot-pha-va-thoai-chuyen.md#6
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-25/ban-chat-va-khoang-cach-canh-gioi-v4.md
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/SP-01-dai-bang-tieu-chuan-canh-gioi-v4.md
  commit: 4c7f145
  pr: '#79'
  ngay: '2026-12-29'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-27
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-14, D-20
  commit: 4c7f145
- ref: 'PR #76 issuecomment-8177228385'
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-06
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Tatel & Ackerman 2025 (Psychological Bulletin, PMID 40455501; 1.344 hiệu ứng từ 457 báo cáo): suy giảm
    0,08 SD/tháng về độ chính xác (nửa đời ~6,5 tháng), 0,06 SD/tháng về tốc độ/hỗn hợp (~13 và ~11 tháng). Thiên
    Tàng kiểm bằng web: khớp đúng với E-27.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-06
- mo_ta: 'Mujika & Padilla 2000 (mất thích nghi thể chất); Bahrick 1984 — V3 tự sửa: đây là nghiên cứu cắt ngang.
    Theo tài liệu dẫn.'
  kieu: tai-lieu-khoa-hoc
phan_chung:
- Các mốc “thể chất 2–4 tuần, thực thi 4–8 tuần, chuyên môn 3–6 tháng” là ngoại suy, không đo.
- D-14 (V3) có 4 trạng thái Lớp 2, D-20 (V4) có 5; tài liệu gốc không đánh dấu bản nào thay bản nào.
pham_vi: 'Kiến trúc hiển thị cảnh giới: thành tựu cũ giữ phẩm giá, trạng thái hiện tại trung thực. Không dùng các
  mốc thời gian suy giảm làm luật; không suy diễn suy giảm từ việc vắng dữ liệu trong app.

  '
do_tin_cay:
  muc: vua
  ly_do: Vừa–cao cho kiến trúc (có nguồn suy giảm đã kiểm), thấp cho mốc thời gian từng loại năng lực.
  chua_biet: Người dùng có phân biệt được các trạng thái không, có lạm dụng Dưỡng thương không (E-27 điều kiện 9).
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: 'PR #76 (comment 8177228385): “Thời gian thiếu dữ liệu chỉ có thể gợi ý nhu cầu kiểm tra lại, không
    chứng minh suy giảm”. PR #79: V4 giữ “hai lớp cảnh giới, gồm trạng thái chưa đối chiếu gần đây”. Cả hai là phê
    duyệt định hướng, không phải nghiệm thu.

    '
  nguon_goc:
    nguoi_chuyen_ghi: Tác nhân AI chưa xác định, đăng qua tài khoản chung phamvanvuong2605
    nguon_phat_ngon: 'PR #76 issuecomment-8177228385; PR #79 issuecomment-8187232404 (đăng 29/12/2026 13:34 UTC
      bởi tài khoản phamvanvuong2605; mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi thứ ba; đọc qua gh api
      ngày 30/12/2026)'
    tac_gia_thuc: Chưa xác định. Văn bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc
      không rõ người gõ
    xac_minh: thuat-lai-chua-kiem
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-06)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh thuat-lai-chua-kiem
    vì nguồn là bình luận/issue trên GitHub đăng qua tài khoản chung (TT-LD-013), không có lời gốc của Vương ở nguồn
    kiểm được; không đổi trạng thái phê duyệt | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'': ''Tác nhân AI
    chưa xác định, đăng qua tài khoản chung phamvanvuong2605'', ''nguon_phat_ngon'': ''PR #76 issuecomment-8177228385;
    PR #79 issuecomment-8187232404 (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605; mở đầu ‘Vương đã đồng
    ý với năm quyết định…’, ngôi thứ ba; đọc qua gh api ngày 30/12/2026)'', ''tac_gia_thuc'': ''Chưa xác định. Văn
    bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc không rõ người gõ'', ''xac_minh'':
    ''thuat-lai-chua-kiem''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-LT-008
  quan_he: ho-tro
- id: TT-GCL-001
  quan_he: cung-ten-khac-nghia
- id: TT-TD-005
  quan_he: ho-tro
gia_tri: 'Rất gần nguyên tắc của Thiên Tàng: lịch sử không xóa, trạng thái hiện hành tách khỏi lịch sử và có thể
  đổi.'
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Dòng A: UI hai lớp — Giáp Cốt Lục (lịch sử) và Khí Mạch (hiện hành).'
  - 'Cho Thiên Tàng: tách lich_su (chỉ thêm) khỏi phe_duyet.trang_thai (hiện hành).'
chung_thuc: 'E-27 điều kiện 9: người dùng có phân biệt được các trạng thái và có lạm dụng Dưỡng thương không.'
nhan:
- luyện tâm
- cảnh giới
- hai lớp
- suy giảm
- giáp cốt lục
---
Tên “Giáp Cốt Lục” ở đây (Lớp 1: thành tựu có chứng thực) khác với Giáp Cốt Lục tầm nhìn (TT-GCL-001, kho dấu vết ngày)
và Giáp Cốt Lục bản PC (sổ quyết định trong Thiên Cơ, TT-GCL-003). Khảo sát Thế–Cơ đã đề nghị giữ mã riêng cho từng nghĩa.
Quan hệ `cung-ten-khac-nghia` với TT-GCL-001 là phán đoán của người nhập kho, chưa đối chiếu tài liệu gốc.
Liên hệ: mô hình 5 lớp nhận thức luận có tốc độ phân rã riêng từng lớp (TT-TD-005).
