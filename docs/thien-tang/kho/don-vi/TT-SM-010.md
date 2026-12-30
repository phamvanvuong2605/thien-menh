---
id: TT-SM-010
ten: "Sinh linh và thế giới vận hành độc lập với người chơi"
loai: quyet-dinh-thiet-ke
ma_goc: ["SM-10"]
luan_diem: >-
  Kẻ mạnh có đời sống và việc riêng: không săn người chơi, không lớn lên hay yếu đi theo số việc, cảnh giới hay lần đăng
  nhập. Không sự kiện nào được kích hoạt vì người chơi bước vào. Tiến bộ là người chơi đổi, luật không đổi.
nguon:
  - ref: "research/max-thien-uy-kiep-thu:design/research/thien-uy-kiep-thu/GROWTH.md"
    commit: "a0b7b1d"
    pr: "PR #69"
    ngay: "2026-12-28"
  - ref: "research/max-thien-uy-kiep-thu:design/research/thien-uy-kiep-thu/DESIGN-NOTES.md"
    commit: "a0b7b1d"
  - ref: "claude/cool-cerf-0v58lo:lab/nghich-thien/docs/02_NGHIEN_CUU.md#§7, nguyên lý 2–3"
    commit: "26b7d21"
  - ref: "research/gr02-vertical-slice-quality:design/research/gr02-thien-dia-huu-linh/CREATIVE_REVIEW_01.md#§3.3"
    commit: "7843131"
  - ref: "claude/nghich-thien-ii-khai-dao:lab/khai-dao/docs/08_BAO_CAO.md"
    commit: "e871c33"
bang_chung:
  - mo_ta: >-
      9.600 giờ mẫu, phản chứng theo nhiệm vụ, cảnh giới, login; kiểm task/grant giữ nguyên tuổi Kiếp Thú. Kiểm tính cô
      lập kỹ thuật, không phải bằng chứng trải nghiệm.
    kieu: mo-phong
phan_chung:
  - "Đồng hồ local UTC sửa được, chưa đủ tin cậy để phát hành (GROWTH.md tự nói)."
  - "Các công trình không hoàn toàn độc lập: Astra đã xem ảnh Nghịch Thiên/Khai Đạo (THAM-DINH.md)."
pham_vi: "Sinh linh mạnh và sự kiện thế giới. Giá trị trải nghiệm chưa kiểm."
do_tin_cay:
  muc: cao
  ly_do: "Nguyên tắc nhất quán xuyên bốn công trình (GR02-CR01, Nghịch Thiên, Khai Đạo, Thiên Uy)."
  chua_biet: "Giá trị trải nghiệm; nguồn thời gian đáng tin."
phe_duyet:
  trang_thai: de-xuat
  bang_chung: >-
    PHAN-BIEN-TU-TUONG.md (son-ha-cam-ung) thuật lại: "Vương nghiệm thu Thiên Uy 01/R2: Thần hình/Sinh mệnh tạm đạt;
    Thiên uy/Động lực/Chiều sâu chưa đạt". Đây là lời thuật lại trong tài liệu của chính nhóm làm, không có trong PR
    review. Nguyên tắc tự thân chưa được duyệt là tư tưởng chính thức. PR #69 mở dạng nháp.
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/SINH-MENH.md §4 (SM-10)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-LD-006, quan_he: ho-tro}
  - {id: TT-SM-011, quan_he: ho-tro}
gia_tri: "Tư tưởng nhất quán nhất của cụm: áp lực thế giới thật mà không thành roi cho thói quen."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Bất biến kiểm thử chung: trạng thái sinh linh là hàm thuần của (epoch, thời điểm), không có đầu vào từ save"
chung_thuc: "Test bất biến trên engine; cần chọn nguồn thời gian máy chủ trước khi phát hành."
nhan: ["thiên uy", "kiếp thú", "sinh linh", "thế giới độc lập"]
---
Khảo sát xếp là "tư tưởng (Thiên Đạo), dưới dạng đề xuất"; theo luật 5 kho ghi `quyet-dinh-thiet-ke`.
Bộ kiểm có thể cảnh báo luật 4: `cao` ở đây là về tính nhất quán của nguyên tắc qua bốn công trình, không phải về hiệu quả.
TT-LD-006 ghi riêng bất biến Kiếp Thú và phản chứng với GAME_VISION §1: Kiếp Thú lớn lên cả khi vắng mặt, nên vắng mặt vẫn gây hệ quả gián tiếp.
Liên quan Luyện Tâm (LT-11, LT-23 theo bình luận PR #72, #75) và PA-05 "Vách đá bất biến".
