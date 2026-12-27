# Kiến trúc kỹ thuật Thiên Mệnh

**Mốc kiểm kê 27/12/2026.** Repository: [phamvanvuong2605/thien-menh](https://github.com/phamvanvuong2605/thien-menh). `main` được kiểm tra trực tiếp bằng GitHub Compare và trùng commit **`8b89d6596cdd94d33f518175a865b2411b92a057`**, package version **0.4.1**. Version package không đủ phân biệt các ứng viên (nhiều nghiên cứu giữ 0.4.1); luôn ghi SHA/nhánh/gói. Tài liệu mô tả chính commit này, không gộp các nguyên mẫu trong Library thành tính năng đã phát hành. [Commit đối chứng](https://github.com/phamvanvuong2605/thien-menh/commit/8b89d6596cdd94d33f518175a865b2411b92a057).

## 1. Cấu trúc mã / triển khai

- JavaScript ESM thuần, HTML/CSS, Canvas 2D, Web Audio. Không có runtime dependency npm, server ứng dụng, cơ sở dữ liệu hay dịch vụ AI bắt buộc trong baseline này. `package.json` chỉ khai báo dev dependency `linkedom@0.18.15` (khóa qua `package-lock.json`). Node.js >=22 theo README; CI 22; môi trường kiểm mới Node 24.24.0. Chơi cục bộ khi đã có Node, không cần `npm install`. Không phải ứng dụng native Windows: file CMD ở các gói nghiên cứu khởi động localhost cho web.
- `index.html` → `ui/app.js`; màn hình DOM, HUD, hộp thoại, import JSON ở entry này. `combat-sandbox.html` → `ui/grove/sandbox.js` là phòng thử độc lập. **Ở mốc này liên kết sandbox bị ẩn khỏi giao diện Khám phá**, vẫn truy cập URL trực tiếp. Không suy hướng dẫn README lịch sử “Cổng làng → Mở bãi thử” còn đúng cho main mới.
- `game/`: quy tắc và dữ liệu nội dung; tách DOM. `ui/`: điều khiển, render, audio, trạng thái màn hình; `assets/`: ảnh WebP/PNG, SVG, WOFF2 và tài sản tĩnh, phân nhóm `art`, `world`, `cinematic`, `motion`, `grove`, `cultivator`, `sword`, `fonts`.
- `tools/serve.js`: HTTP server bằng Node, mặc định chỉ loopback 127.0.0.1:4173, phục vụ mã nguồn ở root. `npm run build` gọi `tools/build.js`: xóa **dist/** rồi sao chép nguyên vẹn index.html, combat-sandbox.html, assets/, game/, ui/. Không bundler; **không chỉnh dist trực tiếp thay cho source, không build trong gói chỉ có dist**.
- `tools/check-build.js` kiểm tham chiếu HTML/CSS/import/asset và từng byte nguồn ↔ dist, kể cả file thừa/thiếu. `tests/` dùng Node test runner; `tools/browser-smoke.mjs` dùng Chromium CDP, tạo profile tạm/localhost riêng. `.github/workflows/ci.yml` kiểm PR main (trừ đổi chỉ Markdown) và manual dispatch: npm ci, npm test với TZ UTC và Asia/Bangkok, check-build, build, check-build, git diff dist sạch, browser smoke. Trạng thái CI không thay thế nghiệm thu người thật.
- Tài liệu nguồn cần đọc: [README](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/README.md), [AGENTS](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/AGENTS.md), [PROJECT_RULES](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/PROJECT_RULES.md), [PROJECT_STATE](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/PROJECT_STATE.md), [SYSTEMS](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/SYSTEMS.md), GAME_DESIGN.md, BALANCE.md, PROGRESS.md, ROADMAP.md, ART_DIRECTION.md, ASSET_LICENSES.md, RELEASE_0.4.1.md. Một phần tài liệu mô tả các mốc lịch sử, kiểm code hiện hành trước khi thực thi. Chuẩn Nghệ Nhân riêng: nhánh `docs/chuan-nghe-nhan-2026-12-27`, CREATIVE_STANDARD.md (không tự coi đã merge).
- Sites chính: [Thiên Mệnh – Hành Trình Trưởng Thành](https://thien-menh-hanh-trinh.bolddragonfly2.chatgpt.site/). README mô tả site riêng tư dùng bản dựng tĩnh; phiên kiểm trước gặp trang đăng nhập, **không xác minh SHA live deploy hay bản lưu thật**. Không suy "main = Sites đang phát hành". Triển khai live là một quyết định riêng, không tự publish.
- Khi nhận giao việc mới, clone hoặc lấy bản sao baseline trên nhánh riêng. Không dùng nhánh handover làm nhánh phát triển chức năng; giữ hồ sơ gốc. Các PR/nghiên cứu tách riêng, tìm đúng mốc ở GIT_INVENTORY.md và RESEARCH_INDEX.md.

## 2. Luồng hành động và ranh giới nhân sinh / nhập vai

```
index.html -> ui/app.js: render / đọc người dùng / dispatch(action)
                         |
       Web Locks (nếu hỗ trợ, khóa cùng SAVE_KEY)
                         v
game/storage.read -> decode + validate + migrate -> state gốc
                         |
                         v
game/engine.apply(original, action, Date, id)
  structuredClone; route theo hệ thống; giao dịch/sổ grant
                         |
         thay đổi? -> storage.write -> localStorage
                         |
       UI đọc kết quả -> rewardReceipt, render, Canvas
                         |
         Ngọn Đèn/truyện là sự kiện nối hoạt động thật,
         không phải nhiệm vụ thưởng tự phát từ hoạt ảnh.
```

`engine.apply` nhận ngày/ID có thể tiêm ở test, trả `{state,message,tuHanh?}`; không đụng DOM. `ui/app.js` dùng `navigator.locks.request(SAVE_KEY, fn)` nếu browser hỗ trợ, đọc lại state **trong khóa** trước thao tác, tránh dùng bản cũ của tab. Nếu không có Web Locks thì nhánh fallback gọi trực tiếp, **không bảo đảm tuần tự liên tab**. Tạo giao dịch bằng engine, không sửa JSON hoặc "thưởng" bằng renderer riêng.

| Khu vực | Module và trách nhiệm |
|---|---|
| Sổ, thời gian lịch dân sự | `game/tasks.js`: `today`, `cycle`, `available`, `taskInput`, mode check/count/minutes/percent/steps, ngày/thứ/tuần/tháng/khoảng N ngày/một lần/dài hạn; tuần bắt đầu Thứ Hai. `journey.js`: add/edit/delete/copy/complete/step/undo/undoWork, group, rest, diary, copy/carry week, liên kết cha; `journey-work.js` biên nhận đóng góp, không nhân thưởng; `journey-save.js` nâng v1→v2/validate; `journey-stats.js` và `ui/journey*.js` hiển thị. |
| Bế quan / nghỉ | `game/focus.js`, `focus-save.js`, `ui/cultivation.js`: pomodoro / continuous tới 120 phút, nghỉ 1–30 phút riêng; checkpoint 5.000ms, max gap 75.000ms; review/confirm/cancel/pause/resume, mã phiên/tab, grant duy nhất. Minutes có thể góp cho occurrence task đã chọn khi bắt đầu nếu còn hợp lệ; phiên sửa/đóng không được cưỡng ghi thời gian. `seconds` là tổng đã ghi, không suy từ số lần hoặc từ timer nền. Không cấp thưởng cho nghỉ. |
| Kinh tế / danh tính | `economy.js` tính tổng/giới hạn thưởng, `character.js` chỉ số/hành trang, `identity.js` ngoại hình; `equipment*.js` trang bị, công thức, phiếu sở hữu/chi; `combat.js` trận theo lượt. |
| Tu hành / Ngọn Đèn M1 | `game/tu-hanh.js`: lampCount đếm grant task/milestone, 12 ô đèn hiển thị; một chương mới cho ngày đầu có grant, không cộng dồn ngày trống; `truyen-content.js`, `cong-phap-content.js`, `ui/tu-hanh.js/css`, `ui/world/lamps.js` nối truyện và đèn. Kỳ ngộ/gợi mở ghi sự kiện, không chấm điểm tự hiểu. |
| M1.5 ghi giờ | `engine.js` gắn hour 0–23 theo giờ địa phương cho grant task/milestone mới nếu có quyền ghi `!noHours`, `focus.js` ghi cho grant focus theo điều kiện riêng; `hours-toggle` chỉ bật/tạm dừng thu thập, `hours-forget` xóa riêng field hour, không xóa grant/EXP/truyện/đèn. Không đồng nhất hour với deadline hoặc tổng thời gian. |
| Làng / đi lại | `ui/world/layout.js` tọa độ, vật cản, phép chiếu; `movement.js` walkable, route, keyboard, camera, fixed step 1/120; `scene.js` quản input/render/vị trí; `terrain.js, actors.js, sword-art.js, lighting.js, routines.js, climate.js, air.js, water.js, artwork.js` hình ảnh; lịch NPC theo buổi. Đây là Canvas 2D phối cảnh isometric, không engine 3D realtime. PR #47 là hướng điều hướng chưa merge, đừng giả hiện diện ở main. |
| Thanh Trúc Lâm / thế giới | `game/trail-layout.js`, `trail-movement.js`, `ui/grove/walk.js` lối dạo an toàn; `exploration.js`, `encounter-data.js`, `relationships.js`, `inheritance.js`, `destiny-*` điều kiện, lựa chọn, nhân duyên, truyền thừa, Thiên Địa Ký/chronicle, vật phẩm/sửa kiếm. |
| Chiến đấu thực & thử | `game/grove.js` và các module `grove-ai/auto/status/map/quests/ledger/paths` xử lý trận chính; ledger nối tiêu hao/chiến lợi phẩm vào trạng thái. `ui/grove/scene.js` render/input, `paint.js`, `combat-clock.js`, `vfx.js`, `fx-pool.js`. Thử đạo/đồ mượn giữ trạng thái riêng. Sandbox `game/grove-sandbox.js` chọn 0.3.5d/e/f/g/h; nhánh mới sử dụng `grove-duel*.js`, va chạm `grove-kinematics.js` và `ui/grove/duel-paint.js`. Sandbox không phải engine tự động của trận chính. |
| Cảnh giới / đường tu | `realms.js`, `dao*.js`, `martial.js`, `cultivation-paths.js`, `sword-content.js`, `sword-lesson.js`, `path-content.js` và các UI cùng chủ đề. Main có Kiếm/Pháp/Thể, Vấn Đạo, Ngộ Linh/Khai Mạch trong Luyện Khí, Kiếm kích, Kiếm Thế/Kinh Hồng. Trúc Cơ và chuyên tinh chưa được xác nhận hoàn thiện. |
| Âm thanh / mỹ thuật | `ui/audio.js` Web Audio (oscillator và bộ đệm tiếng tự nhiên tạo tại chỗ), mặc định tắt. `ui/preferences.js` đọc graphics/reduced motion; `artwork.js` nạp ảnh. Tài sản sản xuất Blender/Meshy và bản nhạc master ở ngoài repo không tự phát trong main. Đọc ASSET_LICENSES.md và ASSET_INDEX.md trước đưa vào. |

**Điểm phải giữ khi tích hợp Thiên Cơ/Sổ:** main đã có mục tiêu, mốc giờ hoàn thành, Bế quan và grant; nhưng các đề xuất xếp lịch/nhận thêm việc/Ngã rẽ/Tự biết sức, Nhất Bút và các package PC mới không vì thế mà hiện diện ở main. Mọi hướng gợi ý phải tôn trọng lịch hẹn/giới hạn/unknown và quyền chọn; áp dụng/hoàn tác thực qua action native, không tự dời việc hoặc tự xác nhận hoàn thành. Cần dùng RESEARCH_INDEX.md để tìm đúng phiên bản, so với baseline thật và thử dữ liệu tổng hợp. Không phân tích nhật ký riêng mặc định.

**Điểm phải giữ khi tích hợp Nhân Kiếm:** R4 chỉ duyệt định hướng mỹ thuật; R5 V6 + V3 là phòng luyện một hướng E, không mới hóa toàn game. Không copy toàn thư mục dist R5 lên main. Engine giờ/tầm/va chạm giữ nguyên; phân biệt route thử `grove-duel` và route trận thật `grove`. Bản thử rộng góc nhìn cần minh chứng trong bối cảnh native, đối chứng cùng camera và quy tắc; giữ hoạt ảnh cũ khi chưa được duyệt. Sản xuất dùng Blender 4.3.2 background + bpy đã kiểm cloud, nhưng đây là tool offline chế tác; Python/NumPy/SciPy/Pillow hỗ trợ builder riêng, không là runtime dependency. .blend/GLB/atlas nguồn xem ASSET_INDEX.md, không phụ thuộc Meshy API cho chơi hay build.

## 3. Schema lưu & dữ liệu riêng

Nguồn chuẩn: [game/storage.js](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/game/storage.js), [game/engine.js](https://github.com/phamvanvuong2605/thien-menh/blob/8b89d6596cdd94d33f518175a865b2411b92a057/game/engine.js). Không đưa dữ liệu người chơi vào tài liệu.

- LocalStorage **`thien-menh.save`**, JSON **version:2**. `storage.decode` parse/migrate version 1 qua `upgradeJourney`; version không hỗ trợ hoặc validate lỗi → từ chối trước khi thay đổi. `restore` decode trước, giữ bản cũ tại `thien-menh.save.previous`, sau đó write. `write` giữ các backup mốc nếu điều kiện đúng/dung lượng hỗ trợ: `.v1`, `.pre-grove`, `.pre-plans`, `.pre-exploration`, `.pre-combat-integration`, `.pre-destiny`, `.pre-equipment`, `.pre-dao`, `.pre-paths` (cùng prefix). Backup có thể không ghi được do quota; không bảo đảm mọi mốc tồn tại.
- `fresh()` tạo {version:2, profile:null, tasks:[], grants:{}, groups:[], rest:[], diary:{}, spent:0, equipped:{}, battle:null, result:null, timer:null, seconds:0, log:[], muted:true}. Optional `journeyWork`, `focusPlan`, `tuHanh`, `noHours`, `chronicle`, tiến trình/trận/cảnh giới/đạo/phiếu trang bị được validate bằng các module riêng. Không tự thêm khóa ngoài schema rồi kỳ vọng tương thích.
- `tasks` có ID stable, recurrence theo ngày địa phương, `grants` là sổ biên nhận. Key task `<id>:<cycle/all>`, mốc `milestone:<taskId>:<point>`, các loại grant: task, milestone, battle, focus, grove, grove-haul, encounter, destiny-haul. Không cấp thưởng lại từ animation/reload. Xóa task giữ thưởng lịch sử, hoàn tác đúng kỳ có thể thu hồi; `spent` và tài nguyên có quy tắc riêng. `log` có tối đa 300 dòng; `diary` ngày YYYY-MM-DD, ghi chú có thể là dữ liệu cá nhân. Không trích khỏi profile người chơi.
- `tuHanh` optional v1 trong save v2; giữ ngày lit, story open/read, cp, pending, lastFind, ngam, flags. `freshTuHanh` và `validTuHanh` quy định, không nhầm thành version toàn bộ save.
- `thien-menh.visual` cấu hình đồ họa/âm thanh/thời tiết; `thien-menh.position.<identity>` vị trí làng riêng (state export không gồm vị trí), origin và profile browser xác định riêng vùng lưu. Browser private/new profile + localhost cổng riêng cho thử; không mở Sites thật với test seed. Export/import qua UI chỉ khi được phép; trong tổng kiểm chỉ dùng synthetic profile.
- Không đưa API key, mật khẩu, tài khoản thanh toán, session, cookie, dữ liệu người chơi, nhật ký, save thực vào repo/gói. Không cài cơ chế đồng bộ cloud dữ liệu cá nhân chỉ để tiện test. LocalStorage không thay thế backup lâu dài; sao lưu cục bộ do chủ dự án quản lý.

## 4. Bằng chứng và giới hạn

Tại ngày kiểm, 15 đường dẫn trọng yếu nguồn=Git dist=local dist theo blob SHA (xem VERIFICATION.md). Snapshot 335 file từng đối chứng từng blob 23/12, tái kiểm 27/12 đủ 335/335 theo metadata tree đã lưu ngày 23/12, compare SHA còn identical và spot-check live 15 tệp, chạy lại official browser smoke đầy đủ. Không có git clone xác thực ở môi trường kiểm này, trực tiếp lấy file từ GitHub connector và dùng snapshot dist có sẵn. **Không** coi là đã chạy lại toàn bộ unit test source, check-build hay live deployment. Xem kết quả kiểm mới trong VERIFICATION.md và evidence log.
