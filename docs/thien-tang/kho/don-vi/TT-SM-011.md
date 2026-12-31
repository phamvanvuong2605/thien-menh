---
id: TT-SM-011
ten: "Uy áp phải đổi được điều người chơi làm được, chứ không chỉ đổi đường đi"
loai: phat-hien
ma_goc: ["SM-11", "Hạo Kiếp CHIEU-SAU §1"]
luan_diem: >-
  Một vật cản chỉ làm tuyến dài thêm thì chưa tạo được uy áp; chênh lệch sức mạnh cần hiện ra bằng hành động vật lý trong
  cùng một thế giới. Cường giả giữ được một vùng hữu hạn, không dập được cả thiên uy, và luôn có đường lui. Rung màn, đỏ
  toàn cảnh, boss nhiều HP, va chạm cứng khóa theo cấp đều bị loại.
nguon:
  - ref: "research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/CHIEU-SAU.md#§1, §4"
    commit: "3419beb"
    pr: "PR #75"
    ngay: "2026-12-29"
  - ref: "research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/BAO-CAO-HAO-KIEP.md#§1, §4"
    commit: "3419beb"
  - ref: "research/max-thien-uy-03-son-ha-hao-kiep:design/research/son-ha-hao-kiep/CUONG-GIA.md"
    commit: "3419beb"
  - ref: "research/max-thien-uy-02-son-ha-cam-ung:design/research/son-ha-cam-ung/THE-GIOI.md"
    commit: "4c08303"
    pr: "PR #72"
bang_chung:
  - mo_ta: >-
      Tự phản chứng giữa hai vòng: CHIEU-SAU §1 "đúng bản V3 cũng chỉ tăng độ dài tuyến, không làm mất khả năng tới bờ
      Tây" (tuyến 3,383 → 3,789 → 3,383 tile). Hạo Kiếp ở t40, cùng điểm đầu và đích: hồ sơ sơ dừng ở x≈3,41, hồ sơ cao
      tới x≈1,54 và bấm E được; đến t100 cả hai đều qua. Lặp ở 1366/1920, ngày/đêm. Hai hồ sơ là mô phỏng, không gắn tu
      vi thật.
    kieu: mo-phong
  - mo_ta: "Hội thẩm mù (tác nhân máy): người chơi có thể hợp lý chọn chờ nửa phút cho lực lắng."
    kieu: ai-cham-ai
phan_chung:
  - "Có lượt kẹt khi VM tải cao, ghi là 'inconclusive'."
  - "Người chơi có thể hợp lý chọn chờ lực lắng thay vì đối diện."
pham_vi: "Thiết kế áp lực của cường giả và thiên uy trong thế giới. Hiệu quả cảm xúc chưa có bằng chứng."
do_tin_cay:
  muc: vua
  ly_do: "Cơ chế được chứng minh trong mô phỏng; hiệu quả cảm xúc chưa."
  chua_biet: "Người thật thấy kính sợ và muốn hành động, hay bất lực."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: "Tự đề xuất ứng viên S3; PR #75 mở dạng nháp, không có lời duyệt."
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-11)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-SM-012, quan_he: ho-tro}
  - {id: TT-SM-013, quan_he: ho-tro}
  - {id: TT-LT-011, quan_he: ho-tro}
gia_tri: "Ví dụ hiếm về một công trình đo được rằng bước trước của nó không đạt mục tiêu cảm xúc."
chuyen_hoa:
  kha_nang: chua-nen
  huong:
    - "B: mẫu 'trường lực + hồ sơ năng lực' tách khỏi rank thật; về sau nối vào cảnh giới"
chung_thuc: >-
  Thử với người theo tiêu chí Nhóm E của Luyện Tâm, có nhóm không có cường giả; phỏng vấn gián tiếp theo
  PHAN-BIEN-TU-TUONG; đo tỷ lệ "kính sợ + muốn hành động" so với "bất lực", và tỷ lệ tự quay lại chỗ bị ghìm so với chọn
  chờ lực lắng.
nhan: ["thiên uy", "uy áp", "cường giả", "hạo kiếp"]
---
Hồ sơ HSCH-SM-B kết luận "chưa nên đưa vào sản phẩm": cơ chế đã chứng minh nhưng động lực chưa có bằng chứng (TT-SM-012) và đồng hồ thế giới chưa có nguồn tin cậy; chỉ nên thực thi như buổi thử người có kiểm soát.
Thang "S3/S4" và "12 cổng" của chuỗi Thiên Uy không có văn bản định nghĩa trong cụm (có lẽ ở PR #66), không nên coi là thang chính thức.
Nghịch Thiên có ý gần (Cô Ảnh: "nó chỉ dùng phần sức còn thừa").
