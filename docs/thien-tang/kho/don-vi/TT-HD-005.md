---
id: TT-HD-005
ten: Ba lát cắt “tri thức thành hành vi” (Tạ Vân, thợ rèn Đào, làng An–Lâm–Đào)
loai: quyet-dinh-thiet-ke
ma_goc: ["HD-K-05", "HD-07", "SP-08", "slice-a-teacher", "slice-b-artisan", "slice-c-village"]
luan_diem: >
  Ba lát cắt minh họa tri thức thành hành vi thế giới. A: Tạ Vân đổi vật cụ trên bàn luyện theo pha và lỗi của học viên.
  B: thợ rèn Đào phát hiện bình cảnh, cô lập từng biến, ghi Sổ Lò, nghỉ khi mệt, truyền nghề. C: An, Lâm, Đào thương lượng
  12 công lao động theo nút cổ chai, theo quy tắc Ostrom, và ghi Thôn Chí. Đây là demo kịch bản, không phải thực nghiệm.
nguon:
  - ref: "research/hoa-dao-01:docs/hoa-dao/HD-07-thuc-chung-ba-lat-cat.md"
    commit: "9b80c43"
    pr: "#82"
    ngay: "2026-12-29"
  - ref: "research/hoa-dao-01:docs/hoa-dao/SP-08-ba-lat-cat-thuc-chung.md"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/slice-a-teacher.js"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/slice-b-artisan.js"
    commit: "9b80c43"
  - ref: "research/hoa-dao-01:lab/hoa-dao/engine/slice-c-village.js"
    commit: "9b80c43"
  - ref: "project:thien-tang/khao-sat/TRUYEN-HOA.md#HD-K-05"
    ngay: "2026-12-30"
bang_chung:
  - mo_ta: >
      Thiên Tàng chạy runFullComparisonBenchmark() (Node 22, bản trích ra /tmp), khớp từng con số với PR #82 và HD-07:
      A phân hóa 1,00, điểm mù X/Y −10,1/167,0, chuyển giao 16 → 100, giàn giáo 2,5 → 0;
      B phân hóa 0,81, −28,6/94,0, chất lượng nửa sau 19,4 → 90,0, lưỡi tốt/phôi 0 → 0,62, nứt 12 → 4;
      C phân hóa 1,00, −96,0/94,5, khủng hoảng Năm 2: 5 → 0, đáy nước/lương/công cụ Năm 2: 9/0/66 → 40/39/43.
    kieu: kiem-lai
    nguon: "project:thien-tang/khao-sat/TRUYEN-HOA.md#7.5"
  - mo_ta: "Các con số trên là đầu ra mô phỏng tất định với luật vật lý ẩn và bộ chấm do cùng tác giả viết, không phải bằng chứng hấp thụ."
    kieu: mo-phong
phan_chung:
  - "Ở lát cắt B, chuỗi thí nghiệm hyp1_folds → hyp2_quench → hyp3_temper được kịch bản hóa bởi chính người viết luật vật lý ẩn (dầu ấm +11, ram +12): “thử một giả thuyết sai trước” vẫn là thứ tự đã biết đáp án."
  - "Hành vi hấp thụ là nhánh if viết tay; hasKnowledge() chỉ kiểm ID (xem TT-HD-003)."
  - "Hóa Đạo tự ghi giả thuyết then chốt “chứng kiến NPC áp dụng nguyên lý giúp người chơi áp dụng ngoài đời” chưa có bằng chứng (OPEN-QUESTIONS #7)."
  - "Rủi ro thế giới hấp dẫn thành nơi trốn việc chưa có rào chắn (TT-HD-007)."
pham_vi: >
  Mẫu thiết kế cho dòng B (tri thức thành hành vi NPC, quy luật thế giới). Chưa nên đưa vào game.
do_tin_cay:
  muc: thap
  ly_do: "Cao rằng mã chạy như mô tả (đã chạy lại); thấp rằng nó chứng minh “hấp thụ”. Ghi thấp theo nghĩa thứ hai, là nghĩa người dùng kho dễ hiểu nhầm."
  chua_biet: "Người chơi có nhận ra nguyên lý từ hành vi NPC không (cần cold-reader test)."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Chưa duyệt. README Hóa Đạo “trình Vương” việc chọn lát cắt; không thấy câu trả lời."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khảo sát TRUYEN-HOA.md mục 4 (HD-K-05) và §7.5"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - id: TT-HD-003
    quan_he: ho-tro
  - id: TT-TD-002
    quan_he: ho-tro
  - id: TT-TT-001
    quan_he: ho-tro
gia_tri: "Lát cắt B (thợ rèn Đào) có giá trị nhất làm mẫu cho dòng B: Sổ Lò đổi một cột mỗi mẻ, không có lời giảng."
chuyen_hoa:
  kha_nang: thap
  huong:
    - "Dòng B: lát cắt B làm mẫu tham khảo; chưa đưa vào game cho tới khi có bộ chấm độc lập, cold-reader test và rào chắn chống trốn việc (hồ sơ 1)."
chung_thuc: "Bộ chấm câm do agent khác viết trước; cold-reader test trên người thật (xem TT-HD-003)."
nhan: ["hóa đạo", "lát cắt", "NPC", "dòng B", "mô phỏng tất định", "thợ rèn Đào"]
---
TT-TT-001 dẫn đơn vị này khi nói chưa có lát cắt nào chứng minh dòng (B) chạy được mà không thành nhánh `if` viết tay.
Liên hệ ngoài kho: `ui/world/layout.js`, NPC Đào/Lâm/An/Tạ Vân, Max/Astra; có thể dính tới nhánh `gemini/g-03-tho-ren-dao` (khảo sát chưa đối chiếu).
Đọc tiếp: `HD-07` (thực chứng ba lát cắt), `SP-08`; bảng số chạy lại ở khảo sát Truyền–Hóa §7.5.
