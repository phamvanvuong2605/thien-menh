# SP-04 — KIẾN TRÚC PHÁT TRIỂN NPC

> **Ánh xạ nghiên cứu:** [`HD-03`](HD-03-su-song-npc.md) · **Mã nguồn đối chứng:** [`lab/hoa-dao/engine/npc-agent.js`](../../lab/hoa-dao/engine/npc-agent.js) · **Tương thích mã chính:** `game/encounter-data.js`, `game/relationships.js`, `ui/world/panels.js`.

---

## 1. Cấu Trúc Dữ Liệu Tác Tử NPC 6 Lớp (100% Cục Bộ, Không Phụ Thuộc AI Ngoài)

```js
NpcAgent = {
  id, name, role, mode,              // 'baseline' | 'absorbed'
  knowledgeLedger: ['KU-..'],        // Lớp 1a: Chỉ nắm tri thức đúng nghề, không toàn tri
  blindSpots: ['...'],               // Lớp 1b: Điểm mù ban đầu có thể vượt qua qua sự kiện thật
  aspirations: ['...'],              // Lớp 2: Mục tiêu riêng tạo ma sát góc nhìn lành mạnh
  skills: { ... }, fatigue: 0,       // Lớp 3: Tay nghề & giới hạn sinh học (mệt → nghỉ/sai)
  episodicLog: [...],                // Lớp 4a: Sổ quy trình / sự kiện thế giới (CẤM đọc state.diary!)
  learnedRules: [...],               // Lớp 4b: Bài học có phiên bản đúc kết từ lịch sử thật
  resources: { ... },                // Lớp 5: Tài nguyên cục bộ gắn công trình
  actionTrace: [...]                 // Lớp 6: Chuỗi hành vi cấu trúc tách riêng khỏi dialogue
}
```

---

## 2. Bản Đồ 5 Cư Dân Cốt Lõi Của Thôn Khởi Nguyên Theo Kiến Trúc Hóa Đạo

| NPC (`layout.js`) | Sổ Tri Thức cốt lõi | Điểm mù ban đầu (tạo chiều sâu thật) | Khát vọng & Điểm va chạm tự nhiên | Biểu đạt hành vi khi tắt lời thoại |
|---|---|---|---|---|
| **Tạ Vân** (`hermit` + đường dự phòng Linh Thụ/An) | `KU-02, 03, 04, 07, 12, 14, 15, 16` | Không thể thay người học làm việc đời thực; không suy diễn từ nhật ký riêng. | Trao trả tự chủ hoàn toàn, không giữ học trò lệ thuộc. | Đổi 7 cấu hình vật cụ bàn luyện, giữ `0` vi phạm im lặng `P0`, rút giàn giáo `2.5 → 0`. |
| **Thợ rèn Đào** (`forge`) | `KU-02, 05, 06, 07, 12, 13, 14` | Ban đầu chưa biết sốc nhiệt tôi nước trên lưỡi dài; hay muốn giữ lửa lò ngay cả khi làng thiếu nước. | Rèn ổn định *Thanh Trúc Kiếm* và truyền được tay nghề cho học việc. | Ghi Sổ Lò 4 cột, thử giả thuyết sai trước rồi đổi dầu ấm + ram vàng rơm, tự nghỉ lò khi mệt, giao học việc tự rèn. |
| **Trưởng làng An** (`elder`) | `KU-08, 10, 11` *(kèm `KU-01` ở `#81`)* | Đôi khi thiên về giữ ổn định lâu năm, chậm đổi cách khi chưa có sự kiện cảnh báo. | Giữ giếng không cạn, thôn không đứt lương và lưu lại *Thôn Chí* cho thế hệ sau. | Đưa đề xuất thủy lợi riêng, hòa giải kho chung với Lâm & Đào, ghi bài học vào *Thôn Chí*. |
| **Thương nhân Lâm** (`market`) | `KU-08, 09, 11` | Khi chưa có quy ước Ostrom dễ ưu tiên quay vòng hàng ngắn hạn hơn dự phòng chung. | Giữ nguồn hạt giống và lưu thông trao đổi bền vững qua mùa mất mùa. | Đóng góp & giải ngân quỹ hạt dự phòng theo ngưỡng mùa thay vì xả kho cục bộ. |
| **Người giữ đèn** (`shrine`) | `KU-02, 04, 15, 16` | Không phán xét đạo đức, không đo năng lực chuyên môn ngoài đời. | Giữ nhịp sáng đều của đèn mà không đốt cạn dầu sinh học. | Chuyển 3 chế độ nhịp sống (`standard / shift12 / micro`), bật *Ấn Dưỡng Thương `0A`*. |

---

## 3. Khắc Phục Điểm Mù Kỹ Thuật Hiện Có Trên Mã Nguồn
- **Đường dự phòng cho Tạ Vân (`game/encounter-data.js:67–79`):** Hiện chỉ 1/4 nhánh sự kiện `stream` (`help → helped`) đưa Tạ Vân về làng. Khi tích hợp Hóa Đạo vào giai đoạn sau, cần giữ nguyên 4 nhánh `stream` cũ nhưng bổ sung con đường gặp lại/tiếp nhận truyền thừa qua `spirit-tree` hoặc Trưởng làng An để không làm đứt chuỗi Lát cắt A ở 75% bản lưu.
- **Tách rạch ròi `actionCode` khỏi `dialogue`:** Mọi tương tác NPC mới phải ghi rõ cấu trúc hành động trước, rồi mới gắn 1–2 câu Văn Đạo ngắn — tuyệt đối không viết NPC chỉ có đoạn văn mà không đổi trạng thái/vật phẩm/quy trình.
