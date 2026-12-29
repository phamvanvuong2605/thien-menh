# HĐ-03 — TRI THỨC CHUYỂN HÓA THÀNH SỰ SỐNG CỦA NPC

> **Luận điểm cốt lõi:** Một NPC có chiều sâu không được sinh ra từ 100 câu thoại triết lý hay một tệp tiểu sử dài, mà từ việc **tri thức, điểm mù, giới hạn sinh học và kinh nghiệm tích lũy trực tiếp chi phối cách nhân vật đó hành động, lựa chọn, sai lầm và thay đổi theo thời gian**.

---

## 1. Chẩn đoán hiện trạng NPC trong Thôn Khởi Nguyên
Đối chiếu mã nguồn thực tế (`game/encounter-data.js`, `game/relationships.js`, `ui/world/panels.js`):
- **Điểm mạnh sẵn có cần bảo lưu:** Các NPC cốt lõi (*Trưởng làng An*, *Thợ rèn Đào*, *Thương nhân Lâm*, *Người giữ đèn*, *Tạ Vân*) đã có giọng Văn Đạo bình dị, gắn với các sự kiện bước ngoặt (`rootblade`, `ironforge`, `seed-keeping`, `steward-current`, `stream`) và lịch đi lại cơ bản.
- **Khoảng trống hiện tại:** Hành vi của NPC vẫn chủ yếu là **nhánh thoại phản ứng theo cờ sự kiện tĩnh** (*state-flag dialogue*). Thợ rèn Đào luôn chế tạo ra cùng một kết quả cố định theo công thức tĩnh; Thương nhân Lâm chỉ giữ một sạp cố định; Tạ Vân chưa có cơ chế quan sát lỗi thực tế của người học để đổi phương pháp dẫn dắt. Nếu tắt lời thoại, hầu hết NPC chưa thể hiện sự khác biệt về *tư duy nghề nghiệp* hay *tiến hóa theo kinh nghiệm*.

---

## 2. Kiến Trúc Tác Tử NPC 6 Lớp (Thuần Cục Bộ, Không Cần LLM)

Chi tiết đặc tả kỹ thuật tại [`SP-04-kien-truc-phat-trien-npc.md`](SP-04-kien-truc-phat-trien-npc.md) và mã nguồn chạy được tại [`lab/hoa-dao/engine/npc-agent.js`](../../lab/hoa-dao/engine/npc-agent.js):

1. **Lớp 1 — Sổ Tri Thức & Điểm Mù Riêng (`knowledgeLedger` & `blindSpots`):** Không có NPC "toàn tri". Mỗi nhân vật chỉ nắm một tập con `KU` gắn với nghề của mình và **bắt buộc có ít nhất 1–2 điểm mù chân thực** (VD: Thợ rèn Đào ban đầu chưa biết sốc nhiệt khi tôi nước lạnh trên lưỡi dài; Thương nhân Lâm ban đầu thiên về quay vòng hàng ngắn hạn khi chưa có quy ước kho chung).
2. **Lớp 2 — Khát Vọng & Lệch Góc Nhìn (`aspirations`):** Mục tiêu của các NPC **không đồng nhất** — và chính sự lệch góc nhìn lành mạnh (An ưu tiên ổn định thủy lợi ↔ Lâm ưu tiên lưu thông & dự trữ hạt ↔ Đào ưu tiên lửa lò & nông cụ) mới tạo ra thương lượng và đánh đổi thật thay vì cả làng đồng thanh khen người chơi.
3. **Lớp 3 — Kỹ Năng, Thói Quen & Mệt Mỏi Sinh Học (`skills`, `fatigue`):** NPC có giới hạn sức bền thật (phản chiếu `KU-02` & `KU-15`). Khi mệt mỏi tích tụ, xác suất sai sót tăng lên; NPC đã hấp thụ tri thức sẽ **chủ động tắt bễ nghỉ một nhịp** (chịu giảm sản lượng tức thời) thay vì làm ẩu tạo phế phẩm.
4. **Lớp 4 — Bộ Nhớ Quy Trình & Sổ Kinh Nghiệm (`episodicLog`, `learnedRules`):** Ghi lại cấu trúc *đầu vào → thao tác → kết quả/khuyết tật* từ chính công việc của NPC trong thế giới (tuyệt đối **không đọc `state.diary` của người chơi**). Nhờ sổ này, NPC nhận ra bình cảnh lặp lỗi và ghi lại quy tắc đã kiểm chứng cho các chu kỳ sau.
5. **Lớp 5 — Chính Sách Chọn Hành Động (`Decision Policy`):** Ánh xạ trực tiếp trạng thái quan sát được + `knowledgeLedger` thành hành động cụ thể trên vật phẩm/công trình (đặt *Ví dụ Mẫu* hay *Cặp Tương Phản* hay *Im lặng chỉ dấu*; đổi chậu nước sang chậu dầu ấm; chuyển nhân công sang nút cổ chai).
6. **Lớp 6 — Biểu Đạt Phi Ngôn Ngữ (`Observable Behavioral Expression`):** Mọi hành động đều để lại dấu vết **vật lý/trực quan độc lập với lời thoại** (vật cụ đặt trên bàn, thông số mẻ rèn, trạng thái đèn lò, thanh nhân công) — bảo đảm vượt **Phép thử Câm**.

---

## 3. Những Trường Hợp KHÔNG Nên Mô Phỏng Trên NPC
Để giữ chuẩn khoa học và tránh ảo giác nhân hóa quá mức (*anthropomorphism*):
- **Không mô phỏng chấn thương tâm lý hay chẩn đoán y khoa** lên mối quan hệ NPC–người chơi.
- **Không xây NPC giả làm bạn tâm giao lệ thuộc cảm xúc** (tuân thủ *Anti-Parasocial Guardrail* từ PR #80 `D:92`).
- **Không để NPC đọc trộm hoặc bình phẩm nhật ký riêng tư (`state.diary`)** dưới danh nghĩa "NPC thấu hiểu người chơi".
- **Không dùng LLM tự sinh tính cách trôi nổi** làm vỡ tính nhất quán của Văn Đạo và không thể kiểm thử hồi quy.
