---
id: TT-TT-110
ten: 'Đính chính không để lại dấu thay thế: lời cũ và lời sửa cùng sống trong nhiều cụm'
loai: mau-thuan
ma_goc:
- KHAO-SAT LUYEN-TAM §5.6
- KHAO-SAT LAP-DAO §5 (quy trình đa AI, ý 2)
- KHAO-SAT TRUYEN-HOA §5.5–5.6
luan_diem: Các vòng Luyện Tâm chỉ cộng thêm nên khẳng định cũ và lời đính chính cùng tồn tại mà tệp gốc không ghi đã bị thay. Cùng mẫu này có ở G-07 (nội dung đã tự bác vẫn nguyên), ở Truyền Đạo (sổ chứng cứ cũ bị thay không có bảng ánh xạ, hai bộ số Macnamara, bảng năng lực theo cảnh giới không đánh dấu lỗi thời).
nguon:
- ref: research/luyen-tam-vong-4:docs/luyen-tam/DECISIONS.md
  pr: 79
- ref: research/luyen-tam-vong-4:docs/luyen-tam/EVIDENCE.md#E-11,E-12
- ref: research/luyen-tam-vong-4:docs/luyen-tam/LT-03/ky-luat-va-thien-luat.md:101
- ref: gemini/g-07-mot-ngay:docs/lap-dao/g-07
  pr: 70
- ref: 'issue #60 issuecomment-8158740322'
- ref: research/truyen-dao-03:docs/truyen-dao/EVIDENCE.md#TDE-12
  commit: 985cf9e
- ref: research/truyen-dao-03:docs/truyen-dao/BANG-NANG-LUC-DAN-DAO.md
  commit: 985cf9e
- ref: project:thien-tang/khao-sat/LUYEN-TAM.md#5
  ngay: '2026-12-30'
bang_chung:
- mo_ta: 'Khảo sát Luyện Tâm kiểm bằng git diff: mọi vòng chỉ cộng thêm; liệt kê các cặp M-01/M-09, D-12/D-18, D-14/D-20, D-17/D-20, LT-19/D-19, 18h/6h.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LUYEN-TAM.md#5
- mo_ta: Khảo sát Lập Đạo kiểm tệp G-07 trên gemini/g-07-mot-ngay không có ghi chú đính chính cho công thức 4 trục và khóa app 14 ngày đã bị Gemini tự bác.
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/LAP-DAO.md#5
- mo_ta: 'Khảo sát Truyền–Hóa: TDE-12 ghi số 2014, I#E14 ghi số sau đính chính, không có liên kết thay thế.'
  kieu: kiem-lai
  nguon: project:thien-tang/khao-sat/TRUYEN-HOA.md#TD-K-02
phan_chung:
- README Luyện Tâm có gọi các bảng V3 là 'lưu trữ lịch sử'; nhưng tệp lẻ không mang dấu đó.
pham_vi: Mọi tài liệu nghiên cứu có nhiều vòng. Kho Thiên Tàng phải nhập các cặp cũ/mới với thay_the_boi.
do_tin_cay:
  muc: cao
  ly_do: Nhiều trường hợp cụ thể, kiểm bằng git diff và đọc tệp.
  chua_biet: Còn bao nhiêu cặp như vậy ở các cụm chưa được kiểm bằng diff.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Hồ sơ do Thiên Tàng lập từ các tệp khảo sát; chưa có quyết định nào của chủ dự án về mâu thuẫn này.
lich_su:
- ngay: '2026-12-30'
  su_kien: 'Tạo trong Thiên Tàng 01 (Việc: hồ sơ mâu thuẫn liên cụm)'
  boi: Claude (Thiên Tàng 01, hồ sơ mâu thuẫn liên cụm)
lien_he:
- id: TT-LT-002
  quan_he: mau-thuan
- id: TT-LT-004
  quan_he: mau-thuan
- id: TT-LT-006
  quan_he: mau-thuan
- id: TT-LT-007
  quan_he: mau-thuan
- id: TT-LT-013
  quan_he: mau-thuan
- id: TT-TD-002
  quan_he: mau-thuan
- id: TT-TD-004
  quan_he: ho-tro
gia_tri: Đây là cơ chế chính làm AI khác lấy nhầm số cũ hoặc nội dung đã bị bác; là lý do trực tiếp của luật 1 trong kho.
han_ra_soat: '2027-01-31'
nhan:
- đính chính
- phiên bản
- không ghi đè
- luyện tâm
- g-07
- truyền đạo
---
**Các cặp cũ/mới đã thấy.**
- Luyện Tâm: M-01 (mô phỏng bác G-07) / M-09 (mô phỏng không công bằng); D-12 đóng băng Kim Đan+ / D-18 mở lại; D-14 4 trạng thái / D-20 5; D-17 RPL 7 ngày / D-20 0 ngày; ngưỡng bác ×2 dưới 20% (LT-19) / dưới 1,5× hoặc +30% (D-19); Khoảng Lắng 18h (E-11, E-12, LT-03:101) / 6h hoặc qua đêm (D-17, PA-02).
- G-07 (PR #70): công thức 4 trục và khóa app 14 ngày đã bị tự bác ở Vòng 1 (#60) nhưng tệp vẫn nguyên.
- Truyền Đạo: TDE-01..32 bị E01–E34 thay không có bảng ánh xạ; TDE-12 / I#E14 (Macnamara); `BANG-NANG-LUC-DAN-DAO.md` 16 hàng theo cảnh giới trong khi Đợt 3 tuyên bố "cắt đứt 100% vỏ cảnh giới".
- Sinh Mệnh: quy tắc PRODUCTION_PACK §2 (xem TT-TT-114).

**Quyền quyết.** Phần kho: tác nhân làm được ngay (đơn vị cũ giữ nguyên, thêm `thay_the_boi`, trạng thái `loi-thoi`). Sửa tệp gốc trên nhánh của công trình khác: người phụ trách nhánh hoặc chủ dự án.

**Đề xuất quy ước (cần chủ dự án duyệt).** Mỗi đính chính để lại một dòng "đã bị thay bởi …" ở tệp gốc — cùng mẫu `contractHistory`/`parentContractId` của TT-TD-004.
