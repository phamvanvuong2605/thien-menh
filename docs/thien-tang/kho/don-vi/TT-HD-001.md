---
id: TT-HD-001
ten: Khung 5 cấp hấp thụ tri thức; Cấp 5 chỉ được sinh phiếu ứng viên
loai: quyet-dinh-thiet-ke
ma_goc: ["HD-K-01", "HD-01 §2–4", "SP-01", "ABSORPTION_LEVELS", "proposeCandidateInsight", "enforceGovernanceGuards"]
luan_diem: >
  Tri thức đi qua 5 cấp: Tàng tri (lưu, có nguồn), Minh tri (mã hóa điều kiện biên và mâu thuẫn), Dụng tri (thành hàm định
  tuyến dẫn đạo), Hóa tri (thành hành vi NPC hoặc quy luật thế giới), Sinh tri (phát hiện bất thường). Sinh tri chỉ được tạo
  phiếu candidate_pending_human_review, không bao giờ tự vào lõi, để tránh vòng lặp tự khẳng định.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-01-tu-hap-thu-tri-thuc.md#2-4"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "research/hoa-dao-01:docs/hoa-dao/SP-01-kien-truc-hap-thu-chuyen-hoa.md"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/knowledge-base.js"
    commit: "9b80c43"
  - ref: "PR #79 issuecomment-8187232404"
    ngay: "2026-12-29"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-01"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: "Có test chặn autoPromote, targetSystem: 'thien_dao' và readsDiary. Thiên Tàng đọc mã thấy đúng như mô tả: enforceGovernanceGuards chuẩn hóa Unicode, duyệt đệ quy, chặn từ khóa thien_dao, thien_luat, core_values, *diary*, personal_pii, chặn Cấp 5; proposeCandidateInsight trả về promotedToCore:false, requiresHumanApproval:true."
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.3"
  - mo_ta: "Bộ test 11 ca của lab/hoa-dao không chạy được (thiếu gói linkedom, quy tắc không cho cài); “11/11 PASS” là tài liệu tự nói."
    kieu: tu-thuat
phan_chung:
  - "Hiện thực mới ở mức hàng rào từ khóa."
  - "Phiếu ứng viên chỉ là giá trị trả về, không được ghi lại ở đâu; không có nơi lưu phiếu."
  - "Khảo sát Lập Đạo (LD-07) ghi “Cấp 1–5 hấp thụ” là thang khác loại với các thang trạng thái, chưa có bảng quy đổi."
pham_vi: >
  Luật cửa ngõ cho mọi tri thức muốn vào lõi của Thiên Mệnh, kể cả đóng góp của AI vào kho Thiên Tàng.
  Không phải bằng chứng rằng tri thức đã “hấp thụ” thật (xem TT-HD-003).
do_tin_cay:
  muc: cao
  ly_do: "Cao về nguyên tắc (chống vòng tự khẳng định, khớp chỉ đạo #79), mã đã đọc khớp mô tả; hiện thực còn mỏng."
  chua_biet: "Hàng rào từ khóa có bị vượt bằng cách đặt tên khác không; nơi lưu và quy trình duyệt phiếu."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt: quyết định số 3 (khung 5 cấp) ở README Hóa Đạo đang “trình Vương”, không thấy câu trả lời. Chỉ đạo #79 “không tự đưa tri thức chưa kiểm chứng thành luật” cùng hướng nhưng không duyệt khung này."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-01)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-TT-001
    quan_he: ke-thua
  - id: TT-LD-010
    quan_he: ke-thua
  - id: TT-HD-004
    quan_he: ho-tro
  - id: TT-HD-003
    quan_he: ho-tro
gia_tri: "Thành luật cửa ngõ của Thiên Tàng: mọi đóng góp của AI vào kho đi qua phiếu ứng viên, không tự vào lõi."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Cho Thiên Tàng: mọi đóng góp mới là phiếu ứng viên (phe_duyet de-xuat) cho tới khi có bằng chứng duyệt ngoài tác giả."
chung_thuc: "Test hồi quy cố tình đẩy thẳng một đóng góp vào lõi; phải bị chặn."
nhan: ["hóa đạo", "hấp thụ tri thức", "cửa ngõ", "quản trị", "thiên tàng"]
---
Hóa Đạo là công trình đầu tiên trả lời trực tiếp nguyên tắc “Thiên Mệnh tự hấp thụ tri thức” (TT-TT-001, TT-LD-010).
Đọc tiếp: `HD-01 §2–4`, `SP-01`; phần mã và phần chỉ trên giấy được tách ở khảo sát Truyền–Hóa §7.3.
Bốn nhãn độ sâu đọc (`[Đã đọc toàn văn]`, `[Chỉ đọc tóm tắt]`, `[Trích dẫn thứ cấp]`, `[Cảm hứng văn hóa]`) và đường đỏ (không sửa Thiên Đạo, không đọc nhật ký, không tự thăng cấp) nằm cùng chỗ và là phần khảo sát đề nghị giữ nguyên khi kế thừa.
