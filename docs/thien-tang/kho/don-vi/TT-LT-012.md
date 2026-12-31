---
id: TT-LT-012
ten: Thang nghiệm thu Tầng 0–6, công suất thống kê, điều kiện bác bỏ “HOẶC”, an toàn lâm sàng
loai: khoa-hoc
ma_goc:
- LT-K-12
- SP-09 §1–3
- HO-SO-TIEU-CHUAN-NGHIEM-THU
- D-17
- D-24
- E-32
- E-33
luan_diem: 'Tách rõ các tầng: tài liệu (1), nguyên mẫu (2), kiểm mã (3), thử 5–10 người cho khả dụng (4), pilot
  khả thi N=20–40 (5a), RCT đủ công suất có đối chứng chủ động, ITT, phân tích độ nhạy MNAR, người quan sát được
  làm mù và thang tác dụng phụ (5b), quyết định của Vương (6). Test mã không phải bằng chứng phát triển con người.
  Điều kiện bác bỏ dùng logic HOẶC. Trước bài vượt né tránh thì sàng lọc PC-PTSD-5; từ 3/5 trở lên thì dừng cứng
  và chuyển chuyên gia.

  '
nguon:
- ref: research/luyen-tam-vong-4:docs/luyen-tam/dai-dien-tu-hanh/SP-09-tieu-chuan-nghiem-thu-va-bac-bo.md#1-3
  commit: 4c7f145
  pr: '#79'
  ngay: '2026-12-29'
- ref: research/luyen-tam-vong-4:docs/luyen-tam/HO-SO-TIEU-CHUAN-NGHIEM-THU.md
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md#D-17, D-24
  commit: 4c7f145
- ref: research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-32, E-33
  commit: 4c7f145
- ref: 'PR #79 issuecomment-8187232404'
  ngay: '2026-12-29'
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-12
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Thiên Tàng tính lại cỡ mẫu RCT hai nhánh, α=0,05 hai phía, power 0,8: d=0,30 cần ~175 mỗi nhánh; d=0,20
    cần ~393 mỗi nhánh. “n ≥ 175–350/nhánh” ứng với d≈0,30–0,21, thiếu so với chính dải d≈0,20–0,30 mà SP-09 nêu.
    “Tuyển ~250–500/nhánh” với rơi mẫu 35–50% sai số học: 350/(1−0,5)=700.

    '
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#LT-K-12
- mo_ta: 'Lời chỉ đạo ở PR #79 bắt đúng lỗi này: “còn 350/nhánh nếu rơi 50% phải tuyển 700/nhánh”. PR #82 được nói
    là đã sửa thành ≥394; khảo sát Luyện Tâm chưa đọc PR #82.'
  kieu: tu-thuat
  nguon: 'PR #79 issuecomment-8187232404'
- mo_ta: PC-PTSD-5 (Prins 2016) là công cụ thật, ngưỡng 3 là chuẩn sàng lọc; tài liệu tự ghi chưa có bản tiếng Việt
    được thẩm định.
  kieu: tai-lieu-khoa-hoc
phan_chung:
- 'Số liệu công suất trong SP-09 sai: n ≥ 175–350/nhánh không đủ cho d≈0,20 (cần ~393); tuyển 250–500/nhánh với
  rơi 50% phải là 700. Chưa sửa tại chỗ.'
- Chưa có bản tiếng Việt thẩm định của PC-PTSD-5 và các thang ISI, OLBI.
- Khảo sát Truyền–Hóa ghi Tầng 5b cần 1.400–2.625+ người, vượt nguồn lực $0.
pham_vi: 'Thang trạng thái nghiệm thu cho mọi công trình phát triển con người trong Thiên Mệnh và cho trường trạng
  thái của đơn vị tri thức. Không cho phép tuyển người hay chi phí nghiên cứu.

  '
do_tin_cay:
  muc: cao
  ly_do: Cao cho cấu trúc thang (phương pháp luận chuẩn, đã kiểm lại một phần bằng tính toán); số liệu công suất
    có lỗi như đã ghi.
  chua_biet: 'Bản sửa ≥394 ở PR #82 có đúng và đầy đủ không; bản tiếng Việt của các thang sàng lọc.'
phe_duyet:
  trang_thai: dinh-huong
  bang_chung: 'Vương đồng ý thang 4 → 5a → 5b nhưng “chưa cho phép tuyển người hay chi phí nghiên cứu” (PR #79,
    theo khảo sát). Không phải nghiệm thu.'
  nguon_goc:
    nguoi_chuyen_ghi: Tác nhân AI chưa xác định, đăng qua tài khoản chung phamvanvuong2605
    nguon_phat_ngon: 'PR #79 issuecomment-8187232404 (đăng 29/12/2026 13:34 UTC bởi tài khoản phamvanvuong2605;
      mở đầu ‘Vương đã đồng ý với năm quyết định…’, ngôi thứ ba; đọc qua gh api ngày 30/12/2026)'
    tac_gia_thuc: Chưa xác định. Văn bản ghi là quyết định của Vương, nhưng do tác nhân AI viết ở ngôi thứ ba hoặc
      không rõ người gõ
    xac_minh: thuat-lai-chua-kiem
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khảo sát LUYEN-TAM.md mục 4 (LT-K-12)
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
- id: TT-LT-008
  quan_he: ho-tro
- id: TT-LD-007
  quan_he: trung-lap
gia_tri: 'Kỷ luật nhận thức luận của cụm: tách tài liệu, mã, khả dụng và hiệu quả trên người; dùng được làm trường
  trạng thái của kho.'
chuyen_hoa:
  kha_nang: cao
  huong:
  - 'Cho Thiên Tàng: dùng nguyên văn làm trường trạng thái nghiệm thu của đơn vị tri thức.'
chung_thuc: Khảo sát chưa đề xuất; việc quy đổi với thang S1–S6 (TT-LD-007) có thể kiểm bằng hai AI độc lập gán
  trạng thái cho cùng tập mục, theo đề xuất ở LD-07.
nhan:
- luyện tâm
- nghiệm thu
- công suất thống kê
- RCT
- an toàn lâm sàng
- PC-PTSD-5
---
Khảo sát Lập Đạo (LD-07) ghi Tầng 0–6 là một trong ít nhất ba thang trạng thái song song (cùng S1–S6 và chuỗi sáu bước LAP_DAO §7), chưa có bảng quy đổi.
Ai trích cỡ mẫu 5b phải dùng số đã tính lại ở đây hoặc bản sửa ở PR #82, không dùng SP-09 nguyên bản.
Liên hệ ngoài kho: Codex (INV-01..08, TD-INV).
