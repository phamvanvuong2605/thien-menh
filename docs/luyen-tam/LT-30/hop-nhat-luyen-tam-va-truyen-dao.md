# LT-30 — HỢP NHẤT LUYỆN TÂM × TRUYỀN ĐẠO (ĐỒNG BỘ NĂNG LỰC NGƯỜI TU LUYỆN VỚI NĂNG LỰC DẪN ĐẠO CỦA THIÊN MỆNH)

> **Thuộc công trình:** Thiên Mệnh — Luyện Tâm · 煉心 (Giai đoạn II · Vòng 4 — Tham Ngộ Đại Đạo)
> **Trạng thái:** **Tầng 1 — Đã hoàn thành nghiên cứu** *(đã qua phản biện chéo độc lập 4 góc nhìn Vòng 4 & kiểm toán trực tiếp trên mã nguồn JS)*
> **Cơ sở đối chiếu trực tiếp:** PR #76 (*Luyện Tâm Vòng 3* @ `21b0f11`), PR #77 (*Truyền Đạo Đợt 1* — `research/truyen-dao-01` @ `71c22d0`), chỉ đạo Vòng 4 (`#issuecomment-8177228385`), chỉ đạo Truyền Đạo Đợt 2 (`#issuecomment-8176904783`), và kiểm toán trực tiếp mã nguồn hiện hành (`game/tu-hanh.js`, `game/cong-phap-content.js`, `game/realms.js`, `game/encounter-data.js`, `game/relationships.js`, `ui/app.js`, `ui/world/layout.js`, `ui/world/panels.js`, `ui/tu-hanh.js`, `ui/journey.js`, `ui/gear-trader.js`, `tests/world.test.js`).

---

## 1. Nguyên Lý Hợp Nhất Tối Cao & Tách Lớp UX Cho "Readiness Gates Phi-Chặn"

- **Luyện Tâm** xác định: *Người tu luyện phải mạnh đến đâu, đi qua phương pháp nào và chứng thực thế nào?*
- **Truyền Đạo** xác định: *Thiên Mệnh phải có đủ tri thức, sư phạm, công cụ, nguồn lực và chứng cứ nào để xứng đáng đồng hành cùng họ?*
- **Hóa giải triệt để UX của Readiness Gates Phi-Chặn (đã sửa lỗi "nửa nạc nửa mỡ" sau phản biện #4):**
  Tách rạch ròi **2 lớp hiển thị & trạng thái** bằng **100% ngôn ngữ tu tiên** (TUYỆT ĐỐI không dùng câu công văn kỹ thuật kiểu *"hệ thống chưa mở dẫn đạo chính thức bậc này"*!):
  1. **Sổ Dấu Ấn Đời Thực (*Giáp Cốt Lục* — luôn mở 100%, KHÔNG bị Gate chặn):** Nơi người chơi tự khắc mọi thành tựu ngoài đời có chứng cứ ở bất kỳ bậc nào với dấu ấn thuần tu tiên ***"Tự chứng ngoài cõi"*** (không bị phủ nhận, không bị xóa lịch sử, hỗ trợ nạp chứng cứ quay lại theo `D-14`).
  2. **Mạch Dẫn Đạo Thôn Khởi Nguyên (chịu quản lý của *System Readiness Gate*):** Quản lý quyền app mở chương trình huấn luyện & nghi thức ấn chứng cảnh giới chính thức trong game. Người chơi RPL có thành tựu vượt bậc app đang mở được **bỏ qua phần tân thủ** (vào ngay bậc cao nhất mà app đã qua Gate), **nhưng không nhảy cóc cấp cảnh giới game chưa mở** (giữ vững cả kỷ luật Gate lẫn danh dự người chơi!).

---

## 2. Hòa Giải Trọn Vẹn 6 Điểm Căng Thẳng Giữa Luyện Tâm (PR #76) × Truyền Đạo (PR #77) × Mã Nguồn Thật

| # | Điểm bất đồng / lỗ hổng kiến trúc | Phương án hòa giải & sửa lỗi mã nguồn tại Vòng 4 |
| :-: | :--- | :--- |
| **1** | **Readiness Gates (`TDD-01`) vs Thành tựu ngoài đời (`D-10`, `D-16`)** | Tách 2 lớp rõ ràng như §1 (*Sổ Dấu Ấn Đời Thực — "Tự chứng ngoài cõi"* vs *Mạch Dẫn Đạo Thôn Khởi Nguyên*). |
| **2** | **Kiến trúc làng, `shrine`, `Tạ Vân` missable & `state.diary`** | - **Giữ `forge` (Đào) = Thể Đạo** + công nhận cặp **`Đào ↔ Lâm`** (`TD-06`); tách chức năng mua bán/chiến khí ở `market`, `forge` và cả **`shrine` (`gearTraderLink('shrine')`, `ui/gear-trader.js:11`)** sang tab phụ / khu ngoại vi khi mở rộng bản đồ sau này.<br/>- **Sửa lỗi nhận định `shrine`:** Kiểm toán `ui/app.js:471, 473` xác nhận `unlocked` đã được truyền cứng **`true` 100% — `shrine` ĐÃ MỞ tĩnh tu từ Ngày 1!** Chuỗi ở `ui/world/panels.js:30` chỉ là nhánh legacy còn được `tests/world.test.js:62, 112` kiểm thử *(KHÔNG phải nút chặn Ngày 1; không tự ý xóa nhánh làm gãy test!)*.<br/>- **Sửa lỗi `Tạ Vân` (`hermit`) bỏ lỡ vĩnh viễn:** Trong `game/encounter-data.js:67–79` & `game/relationships.js:3`, chỉ duy nhất lựa chọn `help` đưa Tạ Vân về làng (`3/4` nhánh `ask/guide/decline` khiến Tạ Vân **không bao giờ về làng vĩnh viễn**!). **Luật bắt buộc:** Không khóa cứng tính năng lõi GĐ 3 (*Kỳ Đổi Cốt*, Chỉ mục T3, phản biện bình cảnh) vào duy nhất `returnedHermit(state)` — phải có **đường dự phòng tại Bia Linh Thụ / An HOẶC kỳ ngộ tái ngộ**.<br/>- **Chính xác vị trí `state.diary` & `echoFor()`:** `state.diary` nằm ở `ui/journey.js:120` (không phải `home` vốn mở `character` ở `ui/app.js:475`); bảo lưu duy nhất ngoại lệ đọc nguyên văn không suy diễn của **`echoFor()` (`game/tu-hanh.js:196–202`)** trong `TD-INV-01`. |
| **3** | **Tương thích `game/realms.js` (Luyện Khí `145 tu vi` đang sống trong game!)** | Điểm mù lớn bị phát hiện ở phản biện #4: `game/content.js:120–125` & `game/realms.js` **ĐÃ CÓ** `Luyện Khí` 4 kỳ (`145/240/390/560` tu vi, nối với `calmJade`, `realmTrace`, `realmStats`, thoại NPC) và **CHƯA CÓ** `Luyện Thể`. **Trình Vương chọn 1 trong 2 phương án sạch:** *(A — Khuyến nghị cho GĐ 0a–0b):* Giữ nguyên `state.realm` hiện hữu không phá save cũ, chạy lớp `Tu Hành Đời Thực` song song; *(B — Từ GĐ 2):* Chuyển đổi (`migrate`) `qi` cũ sang `Luyện Thể` / tách 2 lớp mà bảo toàn 100% `calmJade`, `realmTrace` & chỉ số chiến đấu. |
| **4** | **Phạm vi Lát cắt Ngày 1 & Mốc dừng lỗ *Kỳ Đổi Cốt*** | - **Mốc dừng lỗ *Kỳ Đổi Cốt*:** **`4–6 tuần` VÀ tối thiểu `>= 12–18 buổi` thực hành** `[Tham số tạm]` *(công bằng với người làm 2 việc/khối vi mô)*.<br/>- **Chống *Scope Creep* ở GĐ 0:** Chẻ đôi thành **`GĐ 0a` (Cực gọn — 3 việc cốt lõi chạm Tầng 4 trong 1–2 tuần!)** và **`GĐ 0b` (Hậu Tầng 4 đầu tiên)** — xem §3 & [`IMPLEMENTATION-BRIEF-GD0.md`](../dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md)! |
| **5** | **Hai code-base (`PR #71` vs `lab/truyen-dao/`) & Ranh giới `Tri Nhân` vs `D-03`** | - **Chủ sở hữu schema duy nhất:** Claude giữ quyền sở hữu `game/storage.js` nối tiếp PR #71; `lab/truyen-dao/` (PR #77) giữ làm **sandbox tham khảo/đối chứng** (tránh Codex kiểm định trùng 2 lần trước khi hợp nhất!).<br/>- **Ranh giới dữ liệu `Tri Nhân Cấp 1–2` vs `D-03` ("không phán xét/suy diễn"):** Ngay ở GĐ 1, Tri Nhân Cấp 1–2 **CHỈ được hiển thị giả thuyết mẫu hành vi kèm sự kiện gốc cụ thể + nút bác bỏ 1 chạm (trọng số `0` + khóa `30n`)** — tuyệt đối không kết luận bản chất/tính cách người chơi. *Thiên Cơ Trực Ngôn* vẫn chỉ mở Opt-in từ Luyện Khí+ sau *Vietnamese cold-reader test*. |
| **6** | **Đề cương thực địa Tầng 4 & Tầng 5 (`HO-SO` vs `TD-09`)** | Hợp nhất thành **Tầng 5a (`$0`, $N=20\text{--}40$, Multiple-Baseline / Waitlist **Feasibility Pilot** 30–60n cho Luyện Thể & độ tin cậy thước đo — KHÔNG dùng ABAB và không quá tải kiểm ITT/phân nhóm)** → **Tầng 5b (RCT đa nhánh đủ công suất `n >= 175–350/nhánh` phân tích cuối, tuyển `~250–500/nhánh`, ITT + MNAR, chấm mù + *Blinded Observer* + thang tác dụng phụ chuẩn hóa `OLBI/ISI/Passion`)** (`SP-09`). |

---

## 3. Kiểm Toán Chính Xác Mã Nguồn Ngày 1 (`main` @ `8b89d65`) & Chẻ Đôi `GĐ 0a / GĐ 0b`

Kiểm toán trực tiếp mã nguồn JS xác nhận **2 nhóm nút chặn thật** (đã loại bỏ "bóng ma `shrine`" và sửa nhầm lẫn `on-co` vs `hoi-dau`):
1. **5 chốt chặn cứng + RNG trong `game/tu-hanh.js` & `ui/tu-hanh.js`:**
   - (a) `RANDOM_CHANCE = 0.25`, `FIND_GAP = 3` (`game/tu-hanh.js:12`) và `hash01(day+':hoc') < 0.5` (`:74`);
   - (b) **`t.story.open.length > 1` (`game/tu-hanh.js:111`)**: chặn cứng 100% kỳ ngộ công pháp trong Ngày 1;
   - (c) **`nhuoc-tuc` có `activeDay: 2` (`game/cong-phap-content.js:34`) + `if (!found(t, 'nhuoc-tuc')) return null` (`game/tu-hanh.js:67, 81`)**: khóa sạch mọi công pháp khác trước ngày thứ 2 thắp đèn;
   - (d) **`IN_PRACTICE_LIMIT = 2` (`game/tu-hanh.js:12, 55, 70`)** + **`foundToday(t, day)` (`:90, 111, 119, 182`)**;
   - (e) **Ẩn nút Tàng Kinh Các khi `cp` rỗng (`ui/tu-hanh.js:29`)**.
2. **Công cụ `tool: none` thật sự & Giới hạn schema `e.tool`:**
   - **`on-co` (`game/cong-phap-content.js:98–108`) ĐÃ CÓ `tool: { type: 'spacing' }`**, có `spacingDue()` (`game/tu-hanh.js:205–210`) và nhắc trên HUD (`ui/tu-hanh.js:40–41, 117–118`)!
   - **3 công cụ thật sự có `tool: { type: 'none' }`** là **`tu-van` (`:117`), `giang-dao` (`:129`), và `hoi-dau` (`:141`)** trong `game/cong-phap-content.js`.
   - Lưu ý schema: `game/tu-hanh.js:168, 252` khóa cứng mọi trường trong `e.tool` là **string phẳng `<= 160` ký tự** → nâng cấp `tu-van`/`giang-dao`/`hoi-dau` thành vòng tương tác nhiều lượt đòi hỏi đổi schema `validTuHanh()` (`:240–257`) + migration `storage.js`, nên tách sang **GĐ 0b** để không chặn GĐ 0a!

**Thiết kế GĐ 0a (Cực gọn — 3 việc cốt lõi, chạm Tầng 4 ngay trong 1–2 tuần):**
1. Kế thừa nền PR #71 + gỡ đủ 5 chốt chặn Ngày 1 trong `game/tu-hanh.js` & `ui/tu-hanh.js` để người mới Ngày 1 mở được ngay công pháp lõi (gồm cả `on-co` sẵn có!) không qua RNG.
2. **1 cửa vào 1 chạm (`<= 30 giây`, không khảo sát dài):** *Đang kiệt sức → Ấn Dưỡng Thương / Chưa rõ việc → 1 đề mồi ràng buộc hẹp `5p` / Đã có việc → Khế Ước Tuần `Nếu–Thì` + Khoảng Lắng `6h/qua đêm`*.
3. **Đèn Tĩnh Thất 3 chế độ nhịp sống** tại `shrine` (đã mở sẵn Ngày 1!) + Codex kiểm **đúng các bất biến có mã thật của GĐ 0a** (chưa bắt test `TD-INV-02/03/05` khi chưa xây Tri Nhân & Knowledge Node!).
- *(GĐ 0b — chỉ làm sau vòng thử Tầng 4 đầu tiên của 0a:* nâng cấp `tu-van` từ `tool: none` kèm migration `e.tool`, Bảng Kiểm Nguồn Lực 4 Câu, và luồng RPL 4 chốt khóa có khung đối chiếu.)*

---

## 4. Tóm Tắt Liên Kết & Trách Nhiệm 4 Đội
- **Đơn hàng thực thi duy nhất `<= 150 dòng` cho kỹ sư GĐ 0a:** [`IMPLEMENTATION-BRIEF-GD0.md`](../dai-dien-tu-hanh/IMPLEMENTATION-BRIEF-GD0.md) *(Claude/Codex không cần đọc hết 30 `LT` + 10 `SP` + 15 `TD` mới code được lát cắt Ngày 1!)*.
- **Gemini:** Biên soạn 25 nút lõi GĐ 1 + 15 nút GĐ 2 + Chỉ mục/Rubric T3 cho 6 miền + kịch bản *Vietnamese Cold-Reader Test*.
- **Claude:** Chủ sở hữu duy nhất schema `game/storage.js`; triển khai **GĐ 0a** sau khi Vương duyệt.
- **Codex:** Kiểm định Tầng 3 theo từng giai đoạn (nhóm bất biến có mã thật của GĐ 0a, migration `storage.js` & `state.realm`, 3 chế độ nhịp sống).
- **Max & Astra:** Giữ toàn quyền tuyến Thiên Uy (PR #72, PR #75); phối hợp nối tầm đứng chân thực ở GĐ 3 & tách khu chiến khí ở bản đồ mở rộng sau này.

---

## 5. Điều Kiện Bác Bỏ (*Falsification Criteria*)
1. Nếu **GĐ 0a** thử nghiệm ở Tầng 4 (5–10 người thật) mất `> 5 phút` để tạo bước hành động có ích đầu tiên, hoặc người chưa định hướng / người làm ca kíp bỏ ngang vì quá tải, phải cắt giản tiếp giao diện trước khi bước sang GĐ 0b.
2. Nếu người chơi tự học đơn độc `$0` ngoài ngành IT thử nghiệm Tầng 4/5a không thấy giá trị thực tế vượt trội so với ghi chú thường + AI miễn phí, phải đánh giá lại thiết kế giá trị lõi của Chế độ A ngoại tuyến.
