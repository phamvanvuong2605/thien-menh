# TD-03 · Tàng Kinh Các — Kiến Trúc Kho Tri Thức Bền Vững Cho Nhiều Thế Hệ AI

> **Luận điểm nền tảng:** *Không mặc định AI tạo sinh (LLM) có thể thay thế toàn bộ nền tảng tri thức.* LLM là **bộ máy đối thoại, tổng hợp ngữ cảnh và gợi mở sư phạm**, KHÔNG phải kho chân lý bất biến. Nếu giao toàn bộ tri thức dẫn đạo cho trí nhớ tham số của LLM, Thiên Mệnh sẽ đối mặt với bốn thảm họa: (1) lời khuyên nghe rất xuôi tai nhưng sai sự thật (*hallucination*), (2) đổi model AI là đứt gãy toàn bộ triết lý và chất lượng dẫn đạo, (3) không kiểm soát được bằng chứng lỗi thời, và (4) không vận hành được ngoại tuyến với chi phí bền vững.

---

## 1. Tại sao Tàng Kinh Các hiện tại (`main`) chưa thể mở rộng đường dài?

Trên `main` (`8b89d65`), `game/cong-phap-content.js` có một hạt nhân ý tưởng rất đẹp: tách **Cổ thư** (giọng thế giới) khỏi **Kim thư** (bằng chứng khoa học trung thực kèm nguồn trích dẫn) và **Cách luyện**. Tuy nhiên, kiến trúc hiện tại là một **mảng phẳng 12 phần tử cứng**:
- Không có **đồ thị quan hệ** (tiên quyết, bổ trợ, đối lập, thay thế khi thất bại).
- Không có **siêu dữ liệu độ tin cậy, phiên bản, hạn rà soát hay trạng thái lỗi thời**.
- Cơ chế truy xuất là **ngẫu nhiên 25% + mốc ngày cố định**, hoàn toàn mù trước hoàn cảnh thực của người chơi.
- Không tách giữa **tri thức lõi ngoại tuyến** và **tri thức chuyên môn/cập nhật bên ngoài**.

---

## 2. Kiến trúc 4 lớp của Tàng Kinh Các v2 (Kế thừa được qua nhiều thế hệ AI)

Để mọi thế hệ AI trong tương lai (Claude, Gemini, Codex, mô hình nguồn mở cục bộ hay thế hệ sau) đều đọc, mở rộng, phản biện và truy xuất thống nhất mà không lệ thuộc vào một nhà cung cấp AI duy nhất, Tàng Kinh Các được thiết kế thành **4 lớp tách biệt**:

```mermaid
flowchart TB
    L1["Lớp 1 · Lõi Kinh Điển Ngoại Tuyến (Git-versioned JSON/MD)<br/>T1 Nền tảng · T2 Khai mở · T5 Thực hành cốt lõi (~80-150 nút)<br/>Miễn phí vận hành · Chạy 100% offline · Duyệt bằng bằng chứng gốc"]
    L2["Lớp 2 · Đồ Thị Quan Hệ & Quy Tắc Truy Xuất Tất Định<br/>Cạnh: tiên_quyết | bổ_trợ | đối_lập | phương_án_thay_thế | chữa_bẫy<br/>Truy xuất theo hồ sơ Tri Nhân + trạng thái cảnh giới + ràng buộc thực"]
    L3["Lớp 3 · Thư Mục Cầu Nối Chuyên Môn & Học Thuật (Curated Index)<br/>Chỉ mục sách kinh điển, tài liệu mở (MIT OCW, giáo trình, bài báo gốc),<br/>cộng đồng ngành & mốc chứng thực ngoại sinh — KHÔNG sao chép lậu nội dung"]
    L4["Lớp 4 · Lớp Tổng Hợp Động & Cập Nhật Bên Ngoài (Optional Online/AI)<br/>RAG có trích dẫn bắt buộc + kiểm tra ngày hết hạn (TTL) + bộ lọc mâu thuẫn<br/>Khi mất mạng hoặc tắt AI: hệ thống vẫn vận hành đầy đủ trên Lớp 1 + 2 + 3"]

    L1 --> L2
    L3 --> L2
    L2 --> L4
```

---

## 3. Lược đồ chuẩn cho mỗi Nút Tri Thức (*Knowledge Node Schema v1*)

Mọi nút tri thức trong Tàng Kinh Các được lưu dưới dạng văn bản thuần có cấu trúc (JSON/YAML+Markdown) quản lý bằng Git — đọc được bởi con người, kiểm tra tự động được bằng test, và dùng chung được cho mọi AI:

```json
{
  "id": "tkc.k02.deliberate-practice",
  "version": "1.2.0",
  "title_world": "Chùy Luyện Bách Biến",
  "title_plain": "Luyện tập có chủ đích (Deliberate Practice)",
  "tier": "T5",
  "domains": ["K02", "K12"],
  "target_realms": ["luyen-the-p3", "luyen-khi-so", "luyen-khi-trung", "luyen-khi-hau"],
  "triggers": {
    "situations": ["plateau_automation", "big_goal_no_method"],
    "unknown_unknown_signal": "Lặp lại khối lượng lớn nhưng chỉ số đầu ra đi ngang >= 4 tuần"
  },
  "relations": {
    "prerequisites": ["tkc.k01.sleep-floor", "tkc.k02.retrieval-practice"],
    "complements": ["tkc.k04.feedback-error-log"],
    "contrasts_with": ["tkc.k03.tiny-habits-2min"],
    "fallback_when_failed": ["tkc.k05.problem-decomposition", "tkc.k01.recovery-reset"]
  },
  "layers": {
    "co_thu": "Lời dẫn theo chuẩn Văn Đạo (<90 từ)...",
    "kim_thu": "Tóm tắt nguyên lý khoa học trung thực...",
    "boundary_and_counterevidence": "Macnamara et al. (2014) chỉ ra luyện tập có chủ đích giải thích ~26% phương sai ở trò chơi, ~18% thể thao, nhưng chỉ ~4% giáo dục và <1% nghề nghiệp mở ít cấu trúc...",
    "practice_protocol": {
      "duration_days": 14,
      "steps": ["Chọn đúng 1 tiểu kỹ năng yếu nhất", "Đặt tiêu chí sai/đúng đo được", "Tập dưới ngưỡng quá tải 30-45p", "Nhận phản hồi ngoại sinh trong 48h"],
      "stop_loss_rule": "Nếu sau 14 ngày không thấy thay đổi ở lỗi mục tiêu, dừng để kiểm tra lại chẩn đoán điểm nghẽn."
    }
  },
  "epistemic": {
    "evidence_grade": "A-with-boundary",
    "sources": [
      { "citation": "Ericsson, Krampe, & Tesch-Römer (1993)", "role": "foundational" },
      { "citation": "Macnamara, Hambrick, & Oswald (2014)", "role": "counterevidence_boundary" }
    ],
    "reviewed_at": "2026-12-29",
    "review_ttl_days": 730,
    "status": "active"
  },
  "license": {
    "text_origin": "original-synthesis",
    "external_links_only": true
  }
}
```

### Ý nghĩa của 4 cơ chế kiểm soát chất lượng trong lược đồ:
1. **Bắt buộc có trường `boundary_and_counterevidence`:** Cấm viết tri thức một chiều như sách self-help. Mỗi nguyên lý PHẢI ghi rõ *khi nào nó KHÔNG hiệu quả* hoặc *phản chứng lớn nhất của nó là gì*.
2. **Bắt buộc có cạnh `contrasts_with` và `fallback_when_failed`:** Nếu phương pháp A thất bại ở người chơi B (ví dụ *Pomodoro 25p* gây đứt mạch với lập trình viên đang vào flow hoặc điều dưỡng trực ca), Tàng Kinh Các có sẵn đường chuyển sang phương pháp thay thế thay vì bắt người chơi cố thêm.
3. **Bắt buộc có `reviewed_at`, `review_ttl_days` và vòng đời trạng thái:** `draft` → `peer_reviewed` → `active` → `stale_warning` (quá hạn TTL, hiển thị cảnh báo cho người biên tập/AI) → `deprecated` (lưu lịch sử không xóa đột ngột để không hỏng con trỏ cũ) hoặc `retracted` (thu hồi công khai nếu khoa học bác bỏ, kèm ghi chú bài học).
4. **Tách `title_world` (Văn Đạo) khỏi `title_plain` (khoa học thực tế):** Người chơi luôn tra được đúng thuật ngữ gốc bằng tiếng Việt và tiếng Anh để tự kiểm chứng ngoài Thiên Mệnh — chống khép kín thành giáo phái ngôn từ.

---

## 4. Phương pháp truy xuất theo hoàn cảnh người chơi (*Contextual Retrieval*)

Thay vì mở ngẫu nhiên 25% như `main`, việc truy xuất đi qua **bộ lọc 4 bước tất định + 1 bước tinh chỉnh tùy chọn**:

1. **Bước 1 — Lọc an toàn & Ngưỡng sàn:** Nếu người chơi đang ở `0A Dưỡng Thân` hoặc cảnh báo quá tải nặng, **khóa toàn bộ nút tăng tốc/áp lực cao**, chỉ cho phép truy xuất nút hồi phục & cắt tải.
2. **Bước 2 — Lọc tiên quyết (*Prerequisite Gate*):** Nếu người chơi cần nút `X` nhưng chưa có nút tiên quyết `P`, hệ thống hiện **cây phụ thuộc minh bạch** (*"Muốn dùng X hiệu quả, trước tiên cần vững P"*) thay vì giấu kín hoặc ép nhảy cóc.
3. **Bước 3 — Khớp tín hiệu hoàn cảnh & *Unknown Unknowns*:** Dùng hồ sơ Tri Nhân (loại mục tiêu, lịch sử vướng mắc, lịch sử phương pháp đã thử và bị bác bỏ) để chấm điểm ứng viên. **Cấm đề xuất lại phương pháp người chơi đã đánh dấu "không hợp" trong 30 ngày `[Tham số tạm]`** trừ khi hoàn cảnh đổi lớn.
4. **Bước 4 — Trần tải nhận thức (*Anti-Overload Budget*):** Mỗi tuần đẩy chủ động tối đa **1–2 nút tri thức trọng điểm `[Tham số tạm]`** (nhất quán với `Luyện Tâm` *Thẻ Cốt Kinh <90 từ/tuần*). Người chơi luôn có quyền tự mở Tàng Kinh Các để chủ động tra cứu khi cần (*Pull > Push*).
5. **Bước 5 — Lớp AI đối thoại (tùy chọn khi trực tuyến):** Nếu người chơi bật trợ lý AI, AI chỉ được tổng hợp **bám trên các nút Tàng Kinh Các đã truy xuất (RAG)**, bắt buộc trích dẫn `id` nút và nói rõ ranh giới *"phần này từ kho đã thẩm định, phần này là suy luận ngữ cảnh của AI cần bạn tự kiểm chứng"*.

---

## 5. Vận hành Ngoại tuyến vs Trực tuyến & Phân tích Chi phí thực tế (TCO)

| Kiến trúc vận hành | Cách chạy | Ưu điểm | Giới hạn | Ước tính chi phí duy trì `[Ước lượng tham khảo]` |
| :--- | :--- | :--- | :--- | :--- |
| **Chế độ A · Thuần Ngoại tuyến (Mặc định cốt lõi)** | Lớp 1 + 2 + 3 đóng gói thành tệp JSON/ESM tĩnh (~1–3 MB), tìm kiếm BM25/chỉ mục từ khóa cục bộ trên trình duyệt. | **Chi phí máy chủ ~\$0/người dùng**, riêng tư tuyệt đối 100%, tốc độ <10ms, sống bền dù dự án dừng tài trợ cloud. | Không trả lời được câu hỏi chuyên môn tự do ngoài bản đồ; không tự cập nhật tri thức T6. | **~\$0 hạ tầng/tháng** (chỉ tốn công biên soạn & rà soát định kỳ trên Git). |
| **Chế độ B · Lai Ngoại tuyến + BYOK / Local LLM** | Lõi T1/T2/T5 chạy cục bộ; người chơi có thể tự nối khóa API của mình (BYOK) hoặc chạy mô hình cục bộ (Ollama/WebGPU) để đối thoại Socratic trên chính kho Lớp 1–3. | Không tạo gánh nặng đốt tiền API cho dự án; người chơi nắm chủ quyền dữ liệu; mở rộng được cho người chuyên môn cao am hiểu kỹ thuật. | **Rào cản tiếp cận lớn ngoài ngành IT:** Phần lớn chuyên gia y tế, giáo dục, kế toán, kinh doanh hay thủ công tại Việt Nam không quen cấu hình API key và không có máy RAM >= 16GB → **chỉ là tùy chọn kỹ thuật, KHÔNG thay thế cầu nối mentor/đồng nghiệp thật (`TD-07`)**. | **\$0 chi phí API cho dự án**; người chơi tự trả ~\$1–5/tháng nếu dùng API riêng. |
| **Chế độ C · Dịch vụ Trực tuyến + Cập nhật T6 (Tương lai xa)** | Máy chủ tìm kiếm ngữ nghĩa + RAG + biên tập viên/AI cập nhật định kỳ chỉ mục T3/T6 + gói thuê bao tự nguyện. | Trải nghiệm mượt nhất cho đại chúng; cập nhật liên tục tri thức công nghệ/thị trường mới. | **Rủi ro chi phí vượt khả năng duy trì** (TD-10); phát sinh trách nhiệm bảo mật dữ liệu người dùng và chi phí kiểm duyệt. | ~\$0.50–\$3.00/người dùng hoạt động/tháng (API + vector DB + lưu trữ) → **chỉ mở khi có mô hình tài chính bền vững**. |

> **Khuyến nghị kiến trúc (TDD):** Xây **Chế độ A là nền móng bất biến** (đảm bảo Thiên Mệnh sống khỏe mãi mãi ở \$0 chi phí chạy), hỗ trợ **Chế độ B** cho người cần đối thoại sâu, và **chưa phụ thuộc Chế độ C** cho đến khi kiểm chứng được giá trị thật ở Tầng 5.

---

## 6. Bản quyền, Quyền sử dụng & Quyền riêng tư

1. **Bản quyền tri thức (Zero-Piracy Rule):**
   - **Tuyệt đối không** sao chép nguyên văn sách có bản quyền, bài báo đóng phí hay giáo trình vào kho tri thức hay vector DB.
   - Chỉ lưu: (a) **diễn giải nguyên bản** các nguyên lý khoa học/ý tưởng không thuộc phạm vi độc quyền tác giả, (b) **trích dẫn chuẩn học thuật ngắn** đúng luật *fair use / trích dẫn nghiên cứu*, (c) **siêu dữ liệu chỉ mục và liên kết tới nguồn hợp pháp** (sách in, bài báo mở *Open Access / CC-BY*, MIT OCW, Stanford Encyclopedia of Philosophy, PubMed Central).
   - Giữ tệp kiểm toán nguồn & giấy phép rõ ràng (nối tiếp chuẩn `ASSET_LICENSES.md` của kho).
2. **Quyền riêng tư tuyệt đối:**
   - **Lằn ranh bất khả xâm phạm:** Nhật ký cá nhân (`diary`) KHÔNG BAO GIỜ được lập chỉ mục, gửi lên AI, hay dùng làm đầu vào truy xuất Tàng Kinh Các (`GAME_VISION` §7, `Luyện Tâm D-04`).
   - Dữ liệu dùng cho truy xuất ngữ cảnh chỉ gồm **nhãn cấu trúc người chơi chủ động cho phép** (cảnh giới, mũi nhọn đang chọn, nút đã thử/bác bỏ, ràng buộc thời gian).
   - Người chơi có quyền **xem toàn bộ hồ sơ truy xuất, tắt cá nhân hóa, hoặc xuất/xóa trắng trong 1 thao tác**.

---

## 7. Phản biện vai trò của AI tạo sinh trong Tàng Kinh Các

| Điều AI tạo sinh LÀM TỐT | Điều AI tạo sinh KHÔNG THỂ THAY THẾ |
| :--- | :--- |
| Đặt câu hỏi phản biện Socrates theo đúng ngữ cảnh cụ thể của người chơi. | **Chân lý khoa học đã kiểm chứng** và **phản chứng biên** (LLM có xu hướng xu nịnh — *sycophancy*, đồng ý với thiên kiến của người dùng). |
| Diễn đạt lại cùng một nguyên lý theo 3 góc nhìn (ví dụ kỹ sư, điều dưỡng, nghệ nhân). | **Kinh nghiệm thực địa có trách nhiệm pháp lý/nghề nghiệp** (y tế, pháp lý, đầu tư tài chính, tâm lý lâm sàng). |
| Soát lỗ hổng lập luận trong bản nháp giải thích của người chơi (*Giảng Đạo*). | **Tiêu chuẩn chứng thực ngoại sinh** (AI tự chấm bài do chính AI hỗ trợ tạo ra *vòng lặp tự lừa dối kín*). |
| Giúp lập bản đồ câu hỏi cần tra cứu khi bước vào lĩnh vực mới. | **Nhân chứng xã hội và mối quan hệ sư–đồ thật** ngoài đời. |

**Kết luận TD-03:** Tàng Kinh Các phải được xây như **một di sản tri thức độc lập với mọi mô hình AI** — trong đó AI là *người thủ thư biết đối thoại*, còn *tủ sách, mục lục, độ tin cậy, bản quyền và thước đo chứng thực* thuộc về kiến trúc mở minh bạch do con người và nhiều thế hệ AI cùng kiểm toán.
