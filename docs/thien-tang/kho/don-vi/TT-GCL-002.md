---
id: TT-GCL-002
ten: "Bốn phần Giáp Cốt chuyển hóa: Tiền từ, Mệnh từ, Chiêm từ, Nghiệm từ"
loai: gia-thuyet
ma_goc: ["GCL-02"]
luan_diem: >-
  Mượn cấu trúc lời bói: thời điểm → ý định → dự liệu → kết quả. Người xưa hỏi trời; Cốt tu hỏi chính mình và dùng hành
  động để kiểm chứng. Chiêm từ không được giản lược thành bản tổng kết sau mọi việc. Đây là chuyển hóa sáng tạo, không
  phải phục dựng lịch sử.
nguon:
  - ref: "docs/thien-menh-research-handover:design/research/THIEN_MENH_HANDOVER.md#§3.3"
    commit: "f24224f"
    pr: "PR #27"
  - ref: "claude/md3a3-ngo-dao:design/md3a3/DAO_LUAN.md#Trục thiết kế"
    commit: "f0de1a1"
    pr: "PR #26"
  - ref: "docs/md3-chiem-cot-research:design/research/md3-chiem-cot/LUAN_DE_THE_CO.md#§1.3"
    commit: "79360e7"
    pr: "PR #28"
bang_chung:
  - mo_ta: "Phần lịch sử dẫn học giả (Keightley, Cừu Tích Khuê) nhưng mang dấu *, chưa đối chiếu nguyên văn."
    kieu: tai-lieu-khoa-hoc
phan_chung:
  - "Chưa có thử nghiệm. MD3a.3 hiện thực hóa một phần và bị chấm Chưa đạt ở Gieo, Luyện, Khai."
pham_vi: "Cấu trúc dữ liệu cho chuỗi ý định – dự liệu – kết quả. Không khẳng định gì về lịch sử bói giáp cốt."
do_tin_cay:
  muc: thap
  ly_do: "Vừa về tư tưởng, thấp về hình thức (bản hiện thực bị chấm Chưa đạt)."
  chua_biet: "Hình thức nào giữ được Chiêm từ mà không thành bản tổng kết."
phe_duyet:
  trang_thai: bao-luu
  bang_chung: >-
    Mọi nguồn nằm trên nhánh của PR #26, #27, #28, đều đóng 09/12/2026 với lời "Bảo lưu (chủ dự án quyết định ngày
    09/12/2026)". Điểm MD3a.3 pha A theo HANDOVER §2 ("Các đánh giá là của người chơi"): 3 Tốt, 2 Khá, 8 Chưa đạt,
    "KHÔNG nghiệm thu toàn bộ/merge".
lich_su:
  - ngay: "2026-12-30"
    su_kien: "Tạo trong Thiên Tàng 01 từ khao-sat/THE-CO.md §4 (GCL-02)"
    boi: "Claude (Thiên Tàng 01, tác nhân nhập kho)"
lien_he:
  - {id: TT-GCL-001, quan_he: lam-ro}
  - {id: TT-TCO-005, quan_he: ho-tro}
  - {id: TT-TCO-002, quan_he: ho-tro}
gia_tri: "Có thể làm khuôn dữ liệu chung 'ý định – dự liệu – kết quả' cho nhiều cụm."
chuyen_hoa:
  kha_nang: vua
  huong:
    - "Cấu trúc dữ liệu chung mà Thiên Cơ, Luyện Tâm và sổ quyết định (TT-GCL-003) đều có thể dùng"
chung_thuc: "Chưa có phương pháp cụ thể trong nguồn; cần một lát cắt dùng chung khuôn này ở hai cụm trở lên."
nhan: ["giáp cốt lục", "chiêm từ", "cấu trúc dữ liệu"]
---
Khảo sát xếp là "tư tưởng kèm giả thuyết". Kho ghi `gia-thuyet` vì chưa có văn bản duyệt; độ tin cậy ghi `thap` theo vế hình thức (vế tư tưởng được đánh giá vừa).
Phần chứng thực ở trên là ghi chú của người nhập kho, khảo sát không đề xuất phương pháp chứng thực riêng cho đơn vị này.
Đọc tiếp: HANDOVER §3.3 và DAO_LUAN "Trục thiết kế". Thủ Xả (đối chiếu dự kiến với kết quả) là liên hệ khảo sát nêu nhưng chưa gán mã.
