---
id: TT-SM-001
ten: Quy tắc 'vẽ lớp duỗi trục x, sáng trên-trái' là sai cho nhân vật cắt lớp
loai: phat-hien
ma_goc:
- SM-01
- GP01-C §1
luan_diem: Hướng sáng vẽ sẵn lên một lớp sẽ xoay theo xương, nên vẽ mọi lớp duỗi ngang (PRODUCTION_PACK §2, quy
  tắc 1–2) làm sai hướng sáng ngay cả khi nhân vật đứng yên. Nên vẽ lớp theo hướng của model sheet, chỉ diễn khối
  mềm; hướng sáng giao cho hệ kết xuất, và lớp xoay mạnh (tay gần, bàn tay, búa) cần normal map.
nguon:
- ref: research/gp01-sinh-menh:design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/README.md#§1
  commit: 9ffb82d
  ngay: '2026-12-12'
- ref: research/gp01-sinh-menh:design/research/gp01-sinh-menh/A-hoat-anh-mem/README.md#Kết luận khớp nối mục 6
  commit: 9ffb82d
- ref: research/gp01-sinh-menh:design/research/gp01-sinh-menh/B-lap-rap/README.md#Phát hiện mục 2
  commit: 9ffb82d
- ref: research/gp01-sinh-menh:design/research/gp01-sinh-menh/D-tich-hop/README.md#§1
  commit: 9ffb82d
bang_chung:
- kieu: mo-phong
  mo_ta: 'Ba luồng đo độc lập cùng chiều. C, tính từ góc xương trong 240 s: vẽ duỗi trục x sai trung bình 74°, 73%
    số khung sai > 45°, 36% sáng ngược; vẽ ở tư thế nghỉ còn 19°/10%/6%; normal map 0°. B: 69° xuống 51°. A: đùi
    đảo sáng 100% thời gian. Đo trên rig V3 với tài sản vẽ bằng mã, tài liệu tự báo.'
- kieu: kiem-lai
  mo_ta: 'Đối chiếu bằng git show ngày 30/12/2026, chỉ đọc, không chạy lại phép đo: trong evidence/light-error-rotation.json
    (life, 240 s, all) bakedX meanDeg 74,2, over45Pct 73,3, over90Pct 33,6; bakedRest 19,3 / 9,6 / 6,4; normal 0
    / 0 / 0. README §1 ghi 74° / 73% / 36% và 19° / 10% / 6%: khớp 5 trên 6 số; ô ‘sáng ngược’ ghi 36% trong khi
    tệp đo là 33,6% (vòng gõ strikeLoop là 30,8%). Chiều kết luận không đổi.'
  nguon: research/gp01-sinh-menh:design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/evidence/light-error-rotation.json
    @9ffb82d
phan_chung:
- Đo trên rig V3 với tài sản vẽ bằng mã, chưa có tranh thật.
- Tay cầm búa vẫn sai p95 > 140° với mọi quy ước.
- '[ĐÍNH CHÍNH 30/12] Bằng chứng mô phỏng ghi ‘36% sáng ngược’ theo README; tệp đo của chính luồng C ghi 33,6% (khung
  sai > 90°, 240 s đời sống). Nguồn: research/gp01-sinh-menh@9ffb82d evidence/light-error-rotation.json'
pham_vi: Nhân vật 2D cắt lớp có rig. Không áp cho sprite theo khung như main hiện dùng.
do_tin_cay:
  muc: vua
  ly_do: 'Vừa theo thang v0.2: phép tính tất định từ góc xương, ba luồng cùng chiều, nhưng là mô phỏng do tác giả
    chạy; Thiên Tàng chỉ đối chiếu báo cáo với tệp đo (lệch một số) chứ chưa chạy lại. Lên cao khi chạy lại bench
    hoặc có tranh thật đầu tiên.'
  chua_biet: Kết quả trên tranh thật đầu tiên.
phe_duyet:
  trang_thai: de-xuat
  bang_chung: Tài liệu ghi cần chủ dự án duyệt vì thay quy tắc sản xuất. GP01 chỉ có nhánh, không PR.
lich_su:
- ngay: '2026-12-30'
  su_kien: Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-01)
  boi: Claude (Thiên Tàng 01, tác nhân nhập kho)
- ngay: '2026-12-30'
  su_kien: 'Khảo chứng Thiên Tàng 02, Việc 2a: đối chiếu số trong README luồng C với tệp đo light-error-rotation.json
    tại research/gp01-sinh-menh@9ffb82d; không chạy lại được (không có trình duyệt); hạ cao → vừa | bang_chung:
    [{''mo_ta'': ''Ba luồng đo độc lập cùng chiều. C, tính từ góc xương trong 240 s: vẽ duỗi trục x sai trung bình
    74°, 73% số khung sai > 45°, 36% sáng ngược; vẽ ở tư thế nghỉ còn 19°/10%/6%; normal map 0°. B: 69° xuống 51°.
    A: đùi đảo sáng 100% thời gian. Đo trên rig V3 với tài sản vẽ bằng mã, tài liệu tự báo.'', ''kieu'': ''mo-phong''}]
    → [{''kieu'': ''mo-phong'', ''mo_ta'': ''Ba luồng đo độc lập cùng chiều. C, tính từ góc xương trong 240 s: vẽ
    duỗi trục x sai trung bình 74°, 73% số khung sai > 45°, 36% sáng ngược; vẽ ở tư thế nghỉ còn 19°/10%/6%; normal
    map 0°. B: 69° xuống 51°. A: đùi đảo sáng 100% thời gian. Đo trên rig V3 với tài sản vẽ bằng mã, tài liệu tự
    báo.''}, {''kieu'': ''kiem-lai'', ''mo_ta'': ''Đối chiếu bằng git show ngày 30/12/2026, chỉ đọc, không chạy
    lại phép đo: trong evidence/light-error-rotation.json (life, 240 s, all) bakedX meanDeg 74,2, over45Pct 73,3,
    over90Pct 33,6; bakedRest 19,3 / 9,6 / 6,4; normal 0 / 0 / 0. README §1 ghi 74° / 73% / 36% và 19° / 10% / 6%:
    khớp 5 trên 6 số; ô ‘sáng ngược’ ghi 36% trong khi tệp đo là 33,6% (vòng gõ strikeLoop là 30,8%). Chiều kết
    luận không đổi.'', ''nguon'': ''research/gp01-sinh-menh:design/research/gp01-sinh-menh/C-ket-xuat-anh-sang-hieu-nang/evidence/light-error-rotation.json
    @9ffb82d''}]; phan_chung: [''Đo trên rig V3 với tài sản vẽ bằng mã, chưa có tranh thật.'', ''Tay cầm búa vẫn
    sai p95 > 140° với mọi quy ước.''] → [''Đo trên rig V3 với tài sản vẽ bằng mã, chưa có tranh thật.'', ''Tay
    cầm búa vẫn sai p95 > 140° với mọi quy ước.'', ''[ĐÍNH CHÍNH 30/12] Bằng chứng mô phỏng ghi ‘36% sáng ngược’
    theo README; tệp đo của chính luồng C ghi 33,6% (khung sai > 90°, 240 s đời sống). Nguồn: research/gp01-sinh-menh@9ffb82d
    evidence/light-error-rotation.json'']; do_tin_cay.muc: ''cao'' → ''vua''; do_tin_cay.ly_do: ''Phép tính dựa
    trên hình học xương, tất định, không phụ thuộc tranh; ba luồng ra cùng kết luận.'' → ''Vừa theo thang v0.2:
    phép tính tất định từ góc xương, ba luồng cùng chiều, nhưng là mô phỏng do tác giả chạy; Thiên Tàng chỉ đối
    chiếu báo cáo với tệp đo (lệch một số) chứ chưa chạy lại. Lên cao khi chạy lại bench hoặc có tranh thật đầu
    tiên.'''
  boi: Claude khảo chứng (Thiên Tàng 02)
lien_he:
- id: TT-SM-006
  quan_he: ho-tro
- id: TT-SM-002
  quan_he: ho-tro
gia_tri: Tri thức sản xuất tiết kiệm trực tiếp chi phí đặt tranh và làm lại.
chuyen_hoa:
  kha_nang: cao
  huong:
  - Dòng bắt buộc trong mọi đơn đặt tranh nhân vật có rig
chung_thuc: Chạy lại lighterr.js của GP01 trên tranh thật đầu tiên, so ba quy ước.
nhan:
- đồ họa
- rig
- ánh sáng
- đặt tranh
- gp01
---
Mâu thuẫn nội bộ còn treo: `research/gr02-vertical-slice-quality:…/thach-tam/PRODUCTION_PACK.md` §2 (quy tắc MUST) vẫn ghi cách cũ vì nằm ở nhánh khác; đơn đặt tranh Thanh Y (Nhân Tướng) cũng vẫn ghi "Ánh sáng từ trên bên trái".
Hồ sơ chuyển hóa: SINH-MENH §6 HSCH-SM-A "Quy chuẩn đặt tranh nhân vật có rig", khảo sát đánh giá "nên thực thi trước tiên".
Bộ kiểm cảnh báo luật 4 (độ tin cậy cao, bằng chứng chỉ là đo trên rig thử). Giữ `cao` theo đánh giá của khảo sát vì phép đo là hình học tất định, không phải mô phỏng hành vi người.
