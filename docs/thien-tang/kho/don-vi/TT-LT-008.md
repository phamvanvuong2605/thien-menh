---
id: TT-LT-008
ten: Đạo chung × Đạo riêng và ma trận 5 tầng chứng thực A · B1 · B2 · C · D
loai: quyet-dinh-thiet-ke
ma_goc:
- LT-K-08
- LT-26
- SP-03 §1–2
- D-10
- D-16
- D-17
- D-20
- D-21
- C1–C6
luan_diem: 'Mọi người cùng một nền chung 6 trụ (C1–C6: tự chủ, thực thi, học, phán đoán, trách nhiệm, thích nghi).
  Đầu ra cảnh giới theo ít nhất 6 miền (kỹ thuật, nghệ nhân, nghiên cứu, kinh doanh, giáo dục, người có hoàn cảnh
  hạn chế), độ nghiêm cân ngang nhau. Bằng chứng tách 5 tầng: A (cục bộ, nhất quán của người trung thực), B1 (tự
  khai có cấu trúc hoặc ẩn danh), B2 (link công khai chưa thẩm định), C (thẩm định độc lập), D (chưa thể đo). Cho
  phép RPL: định vị tạm ngay Ngày 1, xác nhận sau một chu kỳ thật.

  '
nguon:
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-26/van-dao-quy-tong-dao-chung-dao-rieng.md
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/SP-03-dao-chung-va-dao-rieng.md#1-2
  commit: 4c7f145
  pr: '#79'
  ngay: '2026-12-29'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-10, D-16, D-17, D-20, D-21
  commit: 4c7f145
- ref: 'PR #79 issuecomment-8187232404'
  ngay: '2026-12-29'
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-08
  ngay: '2026-12-30'
bang_chung:
- mo_ta: Chủ yếu là lập luận nhận thức luận; Urbach 2014 (bảng kiểm hình thức). Theo tài liệu dẫn.
  kieu: tai-lieu-khoa-hoc
- mo_ta: V4 tự sửa kẽ hở RPL cho phép nhảy thẳng Trúc Cơ.
  kieu: tu-thuat
phan_chung:
- Cân chuẩn 6 miền là phán đoán của tác giả, chưa ai kiểm.
- RPL từng có kẽ hở cho nhảy thẳng Trúc Cơ (V4 tự sửa).
- D-17 (V3) “khóa RPL = 7 ngày” mâu thuẫn với D-20 (V4) “0 ngày chờ”.
pham_vi: 'Khung trung thực về độ chứng thực cho mọi khẳng định năng lực đời thực trong app localStorage (không chống
  được gian lận chủ đích, nên bỏ bảng xếp hạng — “Gương Soi Danh Dự”, D-16). Bảng tiêu chuẩn từng miền chưa dùng
  được.

  '
do_tin_cay:
  muc: vua
  ly_do: Cao cho thang 5 tầng như một khung trung thực; thấp cho bảng tiêu chuẩn từng miền. Không có thử nghiệm.
  chua_biet: B1 có tự phóng đại hơn B2/C không; cân chuẩn giữa các miền có công bằng không.
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: 'PR #79 (comment 8187232404): “Sổ Dấu Ấn Đời Thực luôn mở; phân biệt tự khai, chứng cứ và kiểm chứng.”
    Phê duyệt định hướng, không phải nghiệm thu.'
  nguon_goc:
    nguoi_chuyen_ghi: Tác nhân AI chưa xác định, đăng qua tài khoản chung phamvanvuong2605
    nguon_phat_ngon: 'PR #79 issuecomment-8187232404 (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605;
      mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi thứ ba; đọc qua gh api ngày 30/12/2026)'
    tac_gia_thuc: Chưa xác định. Văn bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc
      không rõ người gõ
    xac_minh: thuat-lai-chua-kiem
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-08)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2b: ghi phe_duyet.nguon_goc theo khuôn v0.2; xác minh thuat-lai-chua-kiem
    vì nguồn là bình luận/issue trên GitHub đăng qua tài khoản chung (TT-LD-013), không có lời gốc của Vương ở nguồn
    kiểm được; không đổi trạng thái phê duyệt | phe_duyet.nguon_goc: None → {''nguoi_chuyen_ghi'': ''Tác nhân AI
    chưa xác định, đăng qua tài khoản chung phamvanvuong2605'', ''nguon_phat_ngon'': ''PR #79 issuecomment-8187232404
    (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605; mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi
    thứ ba; đọc qua gh api ngày 30/12/2026)'', ''tac_gia_thuc'': ''Chưa xác định. Văn bản ghi là quyết định của
    Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc không rõ người gõ'', ''xac_minh'': ''thuat-lai-chua-kiem''}'
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-LT-012
  quan_he: ho-tro
- id: TT-LT-006
  quan_he: ho-tro
- id: TT-TD-005
  quan_he: ho-tro
gia_tri: Thiên Tàng có thể dùng lại trực tiếp thang A/B1/B2/C/D để gắn nhãn độ chứng thực của từng đơn vị tri thức.
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Dòng A: Sổ Dấu Ấn Đời Thực (“Tự chứng ngoài cõi”), RPL định vị tạm Ngày 1.'
  - 'Cho Thiên Tàng: nhãn độ chứng thực A/B1/B2/C/D cho bằng chứng.'
chung_thuc: 'Điều kiện bác bỏ (SP-03): B1 tự phóng đại hơn B2/C trên 15 điểm %.'
nhan:
- luyện tâm
- chứng thực
- đạo chung
- đạo riêng
- RPL
- nhận thức luận
---
Một trong ba thứ khảo sát Luyện Tâm đề nghị dùng lại làm khung cho cả kho (cùng TT-LT-012 và TT-LT-006).
Khảo sát Truyền–Hóa đề nghị dùng mô hình 5 lớp nhận thức luận (TT-TD-005) cho cùng mục đích gắn nhãn độ tin cậy; hai đề xuất chưa được đối chiếu.
Liên hệ ngoài kho: Truyền Đạo (readiness gates).
