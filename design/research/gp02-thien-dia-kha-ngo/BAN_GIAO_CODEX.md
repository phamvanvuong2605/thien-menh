# Hồ sơ bàn giao Codex · GP02 Thiên Địa Khả Ngộ

> Dành cho Codex **khi chủ dự án cho phép** đưa Hợp Hưởng mới vào lát cắt hoặc vào game. **Chưa làm gì trong game.** Nhánh `research/gp02-thien-dia-kha-ngo` (tách từ `research/gp01-sinh-menh`), không merge, không sửa `main`, không đụng bản lưu.
> Hình trong Master Lab là khối tạm. Mỹ thuật, rig, ánh sáng nhân vật lấy theo GR02/GP01 (xem `gp01-sinh-menh/D-tich-hop/BAN_GIAO_CODEX.md`).

## 0. Trước khi bắt đầu: quyết định cần có

| Quyết định | Nếu chưa duyệt | Nếu duyệt |
| --- | --- | --- |
| Q1 · L-Lan, L-Đầy | `createWorld({relay:false, day:false})`: lõi chạy đúng như Hợp Hưởng GR02 nhưng hợp theo vị trí | Mặc định (`relay`, `day` bật) |
| Q2 · Hòa tiếng | `cfg.hoa=false` | `cfg.hoa=true`, gọi `hoaTieng(W,t)` trước `speak` |
| Q3 · Hưởng khí | Giữ `maxK` của GR02 ở lớp game, ngoài lõi luật | Không chặn vật lý; ghi thành tựu từ sự kiện `converge` |
| Q4 · Lạc Nhi học | Tắt nhánh `learned` trong `npcStep` | Giữ |
| Q5 · Khiếu vào phiến vân | Giữ (tách ngay) | Đổi `strain`: chỉ `src` bắt đầu bằng `hop` mới được tách |

## 1. Tệp và vai trò

| Tệp | Vai trò | Phụ thuộc DOM? |
| --- | --- | --- |
| `lab/luat.js` | **Lõi luật thuần.** `createWorld`, `speak`, `move`, `emit`, `step`, `held`, `hoaTieng`, `inMist`, `clone`, `run`. Hằng số: `NHIP`, `TAU`, `NEAR`, `LOOKAHEAD`, `LINK`, `KHIEU_HOLD`, `DEN_TAI`. | Không |
| `lab/the.js` | Bố trí gờ (16 hốc) cho `master`, `A`, `B`, `C`; NPC Lạc Nhi, Thạch Tam (`npcStep`, `npcReact`), môi trường C (`envStep`); `tick(W,now)` gói tất cả. | Không |
| `lab/doichung.js` | Bộ chuyển cho Hợp Hưởng GR02 nguyên trạng (`gr02-vertical-slice/labs/shared/hophuong.js`), cùng giao diện với lõi mới. | Không |
| `lab/master.js` | Lớp chơi: đầu vào (pointer, phím), camera, vẽ Canvas 2D, lập lịch âm thanh, phụ đề, Vãn Phổ, rung. | Có |
| `lab/index.html` | Trang Master Lab, bảng thiết lập, nút Nghe, xuất nhật ký. | Có |
| `tests/luat.test.js` | 13 kiểm thử luật, NPC, chặn trên số tiếng. | — |
| `tools/mo-phong.mjs`, `tools/kiem-chung.mjs`, `tools/serve.mjs` | Mô phỏng định lượng; kiểm chứng Chromium; máy chủ tĩnh. | — |

Dùng lại (chỉ đọc) từ GR02: `labs/shared/ui.js` (vòng lặp, cổng âm thanh, phụ đề, chế độ capture), `sound.js` (mọi âm), `lab.css`, `noise.js`.

## 2. Hợp đồng của lõi (MUST giữ khi chuyển vào game)

1. `tReturn = tSend + D`. Không hàm nào được đổi `tReturn` của một tiếng đã gửi. `move` mang tiếng theo đá; tách và nứt giữ D.
2. `step(W, now)` trả **mọi** sự kiện sinh ra kể từ lần `step` trước, kể cả sự kiện do `speak`/`move` sinh ra giữa hai lần gọi (`W._seen`). Lớp hình chỉ đọc sự kiện, không tự suy luật.
3. Nhóm hợp chốt trước `LOOKAHEAD` (80 ms) để kịp lập lịch âm thanh. Bất biến: D nhỏ nhất > τ + LOOKAHEAD (`createWorld` ném lỗi nếu vi phạm).
4. Một phiến góp nhiều nhất một tiếng cho mỗi nhóm. Gần hợp (`near`) chỉ là thông tin, không giữ tiếng lại.
5. `pp` (do người chơi gây ra) lan theo chuỗi: lời người chơi; giọt rơi vào đá người chơi đã dời; tiếng chuyền từ một nhóm có thành viên `pp`. NPC chỉ phản ứng với `pp`.
6. NPC gửi tiếng bằng đúng `speak` của người chơi. Không có ngoại lệ luật cho NPC (khác GR02: không còn `maxK` chỉ áp lên người chơi).
7. Không có sự kiện "lỗi", không có điểm. Sự kiện công khai: `noi`, `go`, `giot`, `return`, `converge`, `near`, `lan`, `tach`, `nut`, `nuot`, `denTai`, `sangSuong`, `doi`.

## 3. Thứ tự một khung (đúng như `master.js`)

```
now = audioCtx ? audioCtx.currentTime - clock0 : frameClock     // một đồng hồ cho cả phiên
{evs, acts} = tick(W, now)            // envStep → npcStep → step → npcReact
handle(evs, acts)                     // hình, phụ đề (xếp hàng theo now, không setTimeout), Vãn Phổ, rung
schedule(now)                         // tiếng về, giọt, hợp: lập lịch trước LOOKAHEAD trên đồng hồ âm thanh
draw(now)
```

Đầu vào: thời điểm gửi = lúc chạm xuống (`pointerdown`). Khẽ chốt lúc nhấc tay; giữ tới 1,2 s thì tự phát khiếu ngay lúc đó (để lời không bị trễ quá D nhỏ nhất). Kéo quá 10 px trên phiến rời thì thành dời đá. Bàn phím: ← → hốc, Enter nói (giữ = khiếu), M nhấc/đặt, Space Nghe.

## 4. Việc cần làm khi tích hợp vào game

1. Theo AGENTS.md: nội dung tĩnh (bố trí gờ, tên phiến, câu thì thầm của Lạc Nhi) chuyển vào `game/content.js`; quy tắc giữ độc lập DOM; nếu lưu vết nứt, mảnh tách, việc Lạc Nhi đã đổi cách chơi thì đi qua `game/storage.js`, có kiểm tra dữ liệu và đường chuyển đổi bản lưu cũ.
2. Đổi thời điểm chạm từ "đồng hồ khung gần nhất" sang `event.timeStamp` quy về đồng hồ âm thanh (`AudioContext.getOutputTimestamp()`), để bỏ sai số tối đa một khung.
3. Đọc `AudioContext.outputLatency` để dời **hình** cho khớp tai (như GR02 §6 đề xuất).
4. Âm "mờ": thêm lọc thông thấp trong `sound.js` (V3). Việc này nằm trong GR02; chỉ làm khi được giao.
5. Chạy `npm test` cùng `node --test design/research/gp02-thien-dia-kha-ngo/tests/*.test.js`; cập nhật PROGRESS.md (ghi rõ phạm vi kiểm thử).
6. **Không** nối vào trận chính hay vòng lặp mục tiêu thực tế. Hợp Hưởng không cho chỉ số, không cho vật phẩm.

## 5. Điểm bàn giao nếu dừng giữa chừng

Mọi việc trong nhiệm vụ đã có bản dựng và bằng chứng. Phần còn lại cần người, không cần mã: buổi thử 5 người theo [BAO_CAO_KIEM_THU.md](BAO_CAO_KIEM_THU.md) §6 và đo trên điện thoại thật (V2). Không mở rộng nhiệm vụ sau kỳ reset.
