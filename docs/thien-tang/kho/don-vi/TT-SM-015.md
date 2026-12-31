---
id: TT-SM-015
ten: "Sổ 'đã loại' và kỷ luật bằng chứng của cụm"
loai: quyet-dinh-thiet-ke
ma_goc: ["SM-15", "06_DA_LOAI"]
luan_diem: >-
  Cụm có một danh mục phương án đã thử và loại, kèm lý do; danh mục này đáng giá vì ngăn làm lại. Có bốn loại bằng chứng
  không thay được cho nhau: luật, trình duyệt, ảnh, người thật. Bài học provenance: phải khóa SHA của bản giao, vì thư mục
  nháp tên "final-play" thực chất là V2.
nguon:
  - ref: "claude/nghich-thien-ii-khai-dao:lab/khai-dao/docs/06_DA_LOAI.md"
    commit: "e871c33"
    ngay: "2026-12-27"
  - ref: "claude/nghich-thien-ii-khai-dao:lab/khai-dao-3d/README.md"
    commit: "e871c33"
  - ref: "claude/funny-brown-awah53:lab/nhan-tuong/README.md#Hướng đã loại"
    commit: "f0333c2"
  - ref: "research/max-thien-uy-kiep-thu:design/research/thien-uy-kiep-thu/DESIGN-NOTES.md"
    commit: "a0b7b1d"
  - ref: "research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/BAO-CAO-HAO-KIEP.md#§3"
    commit: "3419beb"
  - ref: "research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/INDEPENDENT-REVIEW-V2.md#§1"
    commit: "3419beb"
  - ref: "claude/nghich-thien-ii-khai-dao:lab/khai-dao/docs/05_KIEM_THU.md"
    commit: "e871c33"
bang_chung:
  - mo_ta: >-
      06_DA_LOAI liệt 14 phương án đã loại (3D three.js, cảnh giới tăng máu, thanh phần trăm, chuỗi ngày, rồng có thanh
      máu, nhạc tổng hợp, bảng hỏi đời thực bật tự động, nội suy AI dáng chạy…). Các mục 3D, khối 3D vẽ nét, nhạc tổng
      hợp, đầu rồng ghi phán xét của chủ dự án nhưng không trích nguyên văn.
    kieu: tu-thuat
phan_chung:
  - "Các phán xét của chủ dự án trong sổ là lời tài liệu thuật lại, không trích nguyên văn."
pham_vi: "Hồ sơ quyết định của cụm đồ họa và chuyển động; mẫu cho một sổ 'đã loại' toàn dự án."
do_tin_cay:
  muc: cao
  ly_do: "Cao với tư cách hồ sơ quyết định."
  chua_biet: "Nguyên văn các phán xét của chủ dự án."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    Một phần theo lời thuật lại: khai-dao-3d/README ghi chủ dự án thấy 3D "chưa thiết thực" (26/12); 09_DUONG_VE ghi "con
    rồng có mặt riêng, vẽ mới, không dùng nét Quy Lão" (27/12); 06_DA_LOAI ghi chủ dự án "từng nghe nhạc tạo tự động và
    thấy khó chịu"; Nhân Tướng ghi khối 3D vẽ nét "trông xấu hơn bản gốc". Không có lời gốc kiểm được.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-15)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
gia_tri: "Ngăn các AI về sau đề xuất lại 3D hay nhạc tổng hợp mà không biết đã bị loại."
chuyen_hoa:
  kha_nang: cao
  huong:
    - "Sổ 'đã loại' toàn dự án có trường 'ai quyết, ngày, bằng chứng' (có thể là một loại đơn vị trong Thiên Tàng)"
chung_thuc: "Một AI mới được giao việc nhân vật có tra sổ trước khi đề xuất 3D hay nhạc tổng hợp hay không."
nhan: ["đã loại", "provenance", "bằng chứng", "quyết định"]
---
Hai lần loại 3D (Khai Đạo, Nhân Tướng) đều vì lệch khỏi chất hội họa của làng. ART_DIRECTION 0.3.5e trên main cũng đã cân nhắc Blender.
DESIGN-NOTES của Thiên Uy ghi bỏ phương án A (gần golem) và B (gần rùa).
Bài học "khóa SHA" khớp hạ tầng neo SHA của danh mục HS-001…127 (TT-LD-008).
Bộ kiểm có thể cảnh báo luật 4: `cao` là về giá trị hồ sơ quyết định, không về hiệu quả của các phương án.
