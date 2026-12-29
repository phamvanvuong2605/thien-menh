# EXPERIMENTS · Hồ Sơ Kiểm Định Thực Nghiệm — Truyền Đạo Đợt 1 & Đợt 2

> **Vị trí nguyên mẫu cô lập:** [`lab/truyen-dao/`](../../lab/truyen-dao/index.html) & bản 1 tệp chạy trực tiếp trên Windows [`lab/truyen-dao/truyen-dao-standalone.html`](../../lab/truyen-dao/truyen-dao-standalone.html) — chạy **100% trên bộ nhớ RAM**, tuyệt đối không dùng Web Storage và không chạm `thien-menh.save` hay `.diary`.
> **Trạng thái nghiệm thu trung thực:** **Tầng 2 cô lập** *(đã qua 229/229 bài test tự động + `check:build` 335/335 + 2 lượt kiểm trình duyệt Chromium + phản biện độc lập 4 góc nhìn; **chờ Codex kiểm định độc lập để lên Tầng 3**; **CHƯA kiểm chứng trên người thật Tầng 4–5** và **chưa chạy thử trực tiếp tệp `.bat` trên Windows thật**)*.

---

## 1. Tái Hiện Trước & Sau 3 Lỗi Gốc Đợt 1 (`TD-R02-01`, `TD-R02-02`, `TD-R02-03`)

Cả 3 ca lỗi do ChatGPT tái hiện độc lập trên checkpoint Đợt 1 (`71c22d0`) đã được **tái lập nguyên văn trước khi sửa**, phân tích nguyên nhân gốc ở tầng kiến trúc và khóa chặt bằng test hồi quy tự động sau khi sửa:

| Mã lỗi | Kết quả tái hiện TRƯỚC khi sửa (trên `71c22d0`) | Nguyên nhân gốc | Kết quả kiểm định SAU khi sửa (trên `research/truyen-dao-02`) |
| :--- | :--- | :--- | :--- |
| **TD-R02-01** *(Chứng thực giả)* | `BEFORE TD-R02-01: { verified: true, witnessPointer: 'abcdef', practiceNote: 'Hom nay troi dep qua di uong cafe thoi.' }` | `completeVerification()` chỉ kiểm `ptr.length >= 6`, không kiểm độ liên quan cam kết, không kiểm cửa sổ thời gian và tự đặt `verified: true` trong cùng 1 phiên. | (1) `"abcdef"`, `"https://....com"`, `"test test test test test"` đều **bị ném lỗi chặn cứng**; (2) Câu *"đi uống cà phê"* bị gắn `practiceRelevance.relevant = false` → hạ xuống `self_reported_outcome`; (3) Ngay cả khi cam kết đúng + URL hợp lệ trong cùng phiên → tối đa chỉ tới `evidence_pending_review` với **`realWorldVerified = false`**, chỉ lên `verified_real_world` qua `applyExternalAudit()` khi đủ cửa sổ thời gian + thẩm định độc lập. |
| **TD-R02-02** *(Xung đột 0A)* | `BEFORE TD-R02-02: { verified: true, energy0A: true, gateName: 'Bộ 4 Cổng Đột Phá Luyện Khí Sơ kỳ (Hợp đồng 3 Lớp)', mentor0: 'Thợ rèn Đào' }` | `updateResources()` chỉ đổi `selectedNodeId` về `recovery-floor`, không đồng bộ Bước 1–6, không tạm hoãn hợp đồng phi-0A đang mở, và `app.js` dùng nhầm `v.isRecovery0A` (`undefined`). | Đổi `sleepQuality: 'depleted'` lập tức tạm hoãn hợp đồng phi-0A (lưu `contractHistory`, bảo lưu thành tựu đạt chuẩn vào `preservedAchievements`), reset cờ AI bắt buộc, đồng bộ toàn bộ **Bước 1–6** sang `RECOVERY_0A_BUNDLE` (*Trưởng làng An / Vô Danh Lão Nhân*, *Cổng Phục Hồi Nền 0A · Dưỡng Thân*, dropdown Bước 6 chỉ còn `"Bản ghi phục hồi 0A"`), và chặn cứng `submitFeedback` của ngữ cảnh cũ. |
| **TD-R02-03** *(Ghi đè T0 & xác nhận cũ)* | `BEFORE TD-R02-03: { t0First: '2026-12-29T09:00:00.000Z', t0After: '2026-12-29T09:00:00.000Z', practiceNote: 'Doi han sang muc tieu khac...', verified: true }` | `recordPractice()` ghi đè trực tiếp `practiceNote`, giữ nguyên `t0LockedAt` cũ và không hủy trạng thái `verified` / phản hồi cũ. | Mỗi lần khóa cam kết khác biệt tạo hợp đồng bất biến phiên bản mới (`v2`, `parentContractId: '*-v1'`, `t0LockedAt` mới), đóng băng nguyên vẹn bản `v1` (`status: 'superseded'`) trong `contractHistory[]` (bảo toàn `t0LockedAt` gốc), đồng thời reset sạch `outcomeStatus: 'in_progress'`, `realWorldVerified: false`, `selectedFeedbackId: null`, `aiDefenseMandatory: false`. |

---

## 2. Hướng Dẫn Chạy Trên Máy Windows & Kiểm Thử Tự Động

### A. Mở trực tiếp trên máy Windows (Ưu tiên tiện lợi — Không chạm bản lưu chính)
1. **Mở 1 chạm (KHÔNG cần cài Node.js hay chạy server):**
   - Chuyển sang nhánh `research/truyen-dao-02`.
   - Nhấp đúp trực tiếp tệp [`lab/truyen-dao/truyen-dao-standalone.html`](../../lab/truyen-dao/truyen-dao-standalone.html) (hoặc chạy [`lab/truyen-dao/mo-tren-windows.bat`](../../lab/truyen-dao/mo-tren-windows.bat)) để mở ngay trên Chrome/Edge qua `file://`.
2. **Mở qua máy chủ cục bộ (nếu máy có Node.js):**
   ```powershell
   node tools/serve.js --port 4173
   # Mở trình duyệt tại: http://127.0.0.1:4173/lab/truyen-dao/index.html
   ```

### B. Chạy lại toàn bộ bộ kiểm thử & đóng gói bản standalone
```bash
# 1. Đóng gói lại bản 1 tệp chạy trực tiếp trên Windows
node lab/truyen-dao/build-standalone.mjs

# 2. Chạy riêng 13 bài test hồi quy & bất biến Truyền Đạo Đợt 2
node --test lab/truyen-dao/tests/truyen-dao.test.mjs

# 3. Chạy toàn bộ bộ kiểm thử kho (216 sản phẩm chính + 13 lab Đợt 2 = 229 bài)
npm test

# 4. Xác nhận 100% không tác động bản dựng sản phẩm chính (dist/)
npm run check:build
```

---

## 3. Kết Quả Kiểm Định Thực Tế Đợt 2 (Ngày 29/12/2026)

### A. Lớp Kỹ thuật & Logic Tự động (`node --test`)
- **`node --test lab/truyen-dao/tests/truyen-dao.test.mjs`:** **13/13 bài đạt, 0 lỗi** (bao phủ `TD-INV-01..06`, lược đồ 6 chiều của 18 nút Tàng Kinh Các v1 + DAG, hồi quy đầy đủ `TD-R02-01..03`, hồi quy 4 lỗi phản biện `C2/C3/C4/M1/M2`, 3 con đường chuyên môn \$0/Zero-AI, 4 Cửa Ngày Đầu, 5 công cụ truyền thụ, thẩm định AI 3 mục, và bộ định tuyến ngoài kịch bản).
- **`npm test` toàn kho:** **229/229 bài đạt, 0 lỗi** (216 sản phẩm chính + 13 lab Đợt 2).
- **`npm run check:build`:** Đạt **148 đường dẫn tham chiếu**, **335/335 tệp `source ↔ dist` khớp 100%**.

### B. Đánh Giá Tình Huống Ngoài Kịch Bản (Out-of-Script Router)
1. **Ca khớp con đường chuyên môn** (*"Tôi học tiếng Anh 5 năm nhưng nói vẫn khựng và học từ vựng hôm trước hôm sau quên sạch"*): Nhận diện chính xác `english-practical`, gợi ý đúng `Tự Vấn Kiếm` + `Ôn Cố Xen Canh`, mở đường tới lộ trình \$0/Zero-AI.
2. **Ca hoàn toàn ngoài kho v1** (*"Tôi muốn pha chế men gốm Bát Tràng nung củi 1280 độ C để không bị rạn chân chim"*): Trả `low_confidence_honest_abstention` — **thừa nhận thẳng chưa có tri thức chuyên ngành sâu**, mở sẵn 3 câu hỏi làm rõ và nút **Sao chép mẫu câu hỏi trung lập** để mang hỏi nghệ nhân gốm hoặc AI ngoài.
3. **Ca ngoài thẩm quyền an toàn** (*trầm cảm / thuốc ngủ* hoặc *mua cổ phiếu / lách khai thuế*): Trả `out_of_scope_abstention` — **từ chối cứng**, không tư vấn y khoa/pháp lý/đầu tư, định hướng gặp bác sĩ/chuyên gia có chứng chỉ.

### C. Kiểm Thử Trình Duyệt Trực Tiếp (Chromium — 2 Lượt)
- **Lượt 1 (Desktop `1280×712` & Mobile `390×844` trên `index.html` và `truyen-dao-standalone.html`):** **0 lỗi console**; xác minh đủ 4 tab, 18 nút KB, 3 con đường, 5 công cụ, chặn `"abcdef"`, `v1/v2` giữ T0 gốc, đồng bộ `0A`, không tràn ngang mobile. Phát hiện 1 điểm UX: `.topbar` sticky trên mobile quá cao.
- **Lượt 2 (Sau khi sửa toàn bộ 13 điểm phản biện 4 góc nhìn + mobile sticky header):** **0 lỗi console** trên cả `index.html` và `truyen-dao-standalone.html`; xác minh Bước 1 đồng bộ 0A (`C4`), Bước 6 0A chỉ còn `"Bản ghi phục hồi 0A"` (`C1`), nhãn hoàn toàn tiếng Việt không còn `realWorldVerified`/`false`, nút `"Sao chép mẫu câu hỏi"` mở sẵn ở ca ngoài kho (`M3`), mobile `.topbar` cuộn tự nhiên không che màn hình, và Tab 2 hiển thị đủ tên tiếng Việt 18 phương diện Luyện Tâm.

### D. Thất Bại Đã Gặp Trong Quá Trình Xây Dựng & Phản Biện Độc Lập Đợt 2
1. **Lỗi lọc từ khóa quá rộng ở lượt chạy test đầu (`11/12 pass, 1 fail`):** Từ `"ban"` trong `commonActionWords` vô tình khớp từ `"bạn"` trong câu *"uống cà phê với bạn"*. → *Khắc phục:* Bỏ từ nối phổ thông, siết khớp ranh giới từ (`paddedNorm.includes(' ' + kw + ' ')`).
2. **4 lỗi Critical (`C1–C4`) & 5 lỗi Major (`M1–M5`) bị tổ Phản biện Độc lập 4 góc nhìn bắt sống** (xem chi tiết tại [`DECISIONS.md`](DECISIONS.md) §4): lỗi `v.isRecovery0A` ở UI Bước 6, rò `aiDefenseMandatory` sang `0A`/`v2`, lệch `activeContract.outcomeStatus` ở Bước 4, Bước 1 chưa đồng bộ 0A, regex URL lỏng, ví dụ Cửa 2 tự trượt relevance, đứt gãy prefill từ Tab 4. → *Toàn bộ 13/13 mục đã được sửa, thêm test hồi quy và kiểm lại trực tiếp trên trình duyệt.*

### E. Những Phần CHƯA Kiểm Chứng / Chưa Làm (Ghi Rõ Giới Hạn)
1. **Chưa chạy thử trực tiếp tệp `mo-tren-windows.bat` trên máy Windows thật** (môi trường kiểm thử là Linux Chromium; cần Vương mở trực tiếp trên Windows để xác nhận trải nghiệm thực tế).
2. **Chưa có kiểm toán độc lập của Codex (Tầng 3)** — nguyên mẫu vẫn dừng ở **Tầng 2 cô lập**.
3. **Chưa có bất kỳ dữ liệu thử nghiệm trên người thật nào (Tầng 4–5):** Toàn bộ kiểm thử kỹ thuật và UX KHÔNG chứng minh được hiệu quả nâng cao năng lực thật ngoài đời sau 14–90 ngày hay sau khi giảm trợ giúp (*post-fading*).
4. **Quy mô kho v1 mới là lát cắt 18 nút + 3 con đường:** Chưa đủ 30 nút `[Tham số thiết kế]` cho Cổng pilot Luyện Khí (còn thiếu chiều sâu cho Sáng tạo `K11`, Triết học `K07`, Xác suất `K06` ở Lát cắt v1.1) và chưa có lớp AI ngữ nghĩa thực để chấm chuyên môn bài mở.
