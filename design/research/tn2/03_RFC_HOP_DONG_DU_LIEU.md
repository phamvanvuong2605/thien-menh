# RFC · Hợp đồng dữ liệu thống nhất giữa Chấp Mệnh và Thiên Cơ

> **Trạng thái: ĐỀ XUẤT, chờ Max phản biện.** Chưa thay đổi kiến trúc chính thức: không đụng `game/`, `ui/`, bản lưu v2 hay `main`. Chủ dự án yêu cầu (17/12/2026): *"nghiên cứu trường plannedDay, nhưng hãy phối hợp với Max để xác định hợp đồng dữ liệu thống nhất trước khi thay đổi kiến trúc chính thức."*
>
> Căn cứ khảo sát: `main` ở `8b89d65` (M1.5 giờ hoàn thành). Không thấy nhánh Chấp Mệnh riêng trên remote; PR 44 (NC2 Thiên Cơ, nháp) là bản mẫu tĩnh, chưa có hợp đồng dữ liệu. Nếu Max đã có thiết kế Chấp Mệnh khác, **thiết kế của Max thắng**, RFC này chỉ cần ánh xạ lại.

## 0. Vì sao cần hợp đồng chung

TN1 và TN2 cho thấy ba chỗ Thiên Cơ phải tự giữ dữ liệu lẽ ra thuộc về nền quản lý, vi phạm nguyên tắc "không xây hai hệ quản lý trùng nhau":

1. **Dời việc đã làm dở** chỉ ghi được trên kế hoạch của Thiên Cơ, vì `start` bị khóa khi có tiến độ. Danh sách chính không thấy việc đã dời.
2. **Lịch cố định trong ngày** (họp, đưa đón) đang nằm tạm trong Tri Nhân Lục (`answers[day].fixed`).
3. **Giảm cam kết** (TN2) cần "buông", "thu nhỏ", "lùi hạn" thành trạng thái thật của việc, không chỉ là ghi chú kế hoạch.

Nguyên tắc giữ nguyên từ TN1: **Chấp Mệnh sở hữu mọi dữ liệu về việc và thời gian; Thiên Cơ chỉ sở hữu Tri Nhân Lục** (quyền, câu trả lời, giả thuyết, dự đoán, phản hồi). Thiên Cơ đọc qua `observe`, ghi qua cổng lệnh có hoàn tác.

## 1. Trường đề xuất thêm vào việc (Chấp Mệnh sở hữu)

| Trường | Kiểu | Ý nghĩa | Ai ghi | Vì sao cần |
| --- | --- | --- | --- | --- |
| `plannedDay` | `YYYY-MM-DD` \| `''` | Ngày người chơi định làm. Tách khỏi `start` (ngày việc bắt đầu tồn tại) và `due` (hạn). | Người chơi; Thiên Cơ qua lệnh `defer` khi người chơi đồng ý | Dời được việc đã có tiến độ, danh sách chính hiển thị đúng |
| `hard` | `boolean` \| không có | Hạn này có lùi được không. Không có = chưa biết. | Chỉ người chơi | TN2 không bao giờ đề xuất buông hay lùi việc `hard: true`; hiện phải hỏi lại mỗi ngày |
| `minimal` | `{minutes, text}` | Phiên bản tối giản của thói quen hay việc | Người chơi | TN1 đang mặc định 30%, nên để người chơi đặt |
| `state` | thêm `released` bên cạnh `paused` | Đã buông có chủ ý, kèm `releasedAt`, `releaseKind: drop|shrink|renegotiate` | Người chơi; Thiên Cơ qua lệnh `release` khi người chơi đồng ý | Phân biệt "bỏ vì quá tải, có thể nhặt lại" với "xóa" |

**`plannedDay` cụ thể:**
- Chỉ ảnh hưởng hiển thị và gợi ý ngày; **không** đổi phần thưởng, chuỗi ngày, mốc hay kỳ thưởng. Không đổi cách tính `start` hiện có.
- `current(task, day)` coi việc là "của hôm nay" khi `plannedDay === day`, hoặc `plannedDay` rỗng và quy tắc cũ đúng.
- Việc có `plannedDay < today` mà chưa xong: hiện ở nhóm "Đã định mà chưa làm", không tự đẩy. Đây cũng là bằng chứng `plan-outcome` cho Thiên Cơ.
- Chuyển đổi bản lưu: v2 → v3 thêm `plannedDay: ''` cho mọi việc, có bản sao lưu `PRE_PLANNED_BACKUP` theo mẫu các lần chuyển trước. Gỡ được: bỏ trường thì game chạy như v2.

**Câu hỏi cho Max:** `plannedDay` nên áp cho cả thói quen (dời một lần) hay chỉ việc `once` và bước mục tiêu? Đề xuất: chỉ `once` và bước mục tiêu; thói quen dùng `skip` như hiện nay.

## 2. Lịch cố định trong ngày

```
fixed: [{id, day | weekdays[], from: 'HH:MM', to: 'HH:MM', title, kind: 'meeting'|'care'|'shift'|'other'}]
```

- Chấp Mệnh sở hữu, ở cấp người chơi (không gắn với việc).
- Thiên Cơ chỉ đọc tổng phút theo ngày; không cần tiêu đề nếu người chơi không muốn (cho phép `title: ''`).
- Thay cho `ledger.answers[day].fixed`. Khi có, Thiên Cơ bỏ câu hỏi "lịch cố định hôm nay".

## 3. Sức làm mặc định (cài đặt Chấp Mệnh)

`settings.capacity: {weekday: phút, weekend: phút}` hoặc theo từng thứ, người chơi đặt. Thiên Cơ coi là **lời tự báo** (một nguồn), không phải sự thật: trong mô phỏng TN2, khi lời tự báo lạc quan (P9 báo cao hơn thật 35%), chỉ dựa lời tự báo làm sai sức làm rất xa, còn dấu vết kéo về được. Thiên Cơ hiển thị con số mình dùng và nguồn của nó.

## 4. Bằng chứng Thiên Cơ cần đọc (hợp đồng Quan sát v2)

Đây là phần quan trọng nhất của TN2: học từ **dấu vết** thay vì chỉ từ lời tự báo. Tất cả đã suy ra được từ bản lưu v2 hiện nay, **không cần trường mới**, chỉ cần Chấp Mệnh giữ nguyên ý nghĩa.

| Bằng chứng | Trường | Nguồn hiện tại | Quyền |
| --- | --- | --- | --- |
| `completion` | `day, taskId, hour?, estimate, due, goalId, pulled, recurring` | `state.grants` khóa `task`/`milestone`; `hour` từ M1.5; `pulled` = xong trước `start`/`plannedDay` | `completions` (+ `hours` cho `hour`) |
| `actual` | phút Bế quan gắn việc đã xong | grant `focus` | `focus` |
| `focus` (dở dang) | phút Bế quan gắn việc **chưa** xong | grant `focus` | `focus` |
| `plan-outcome` | `day, planned, unfinished, partial, skipped, started` | kế hoạch đã chọn trong Tri Nhân Lục đối chiếu với lượt xong và Bế quan | `completions` + `checkins` |
| `fixed` | phút cố định theo ngày | §2 (hiện tạm ở sổ) | `tasks` |

Định nghĩa "ngày làm tới cạn sức" (dùng để đo sức làm từ dấu vết): ngày có ít nhất một việc **đã bắt đầu mà dở dang** (`partial`). Dữ liệu cũ không có `partial` thì dùng `unfinished > 0`. Định nghĩa này đã được thử ba lần trong mô phỏng; hai định nghĩa trước bị nhiễu bởi việc người chơi tự bỏ qua.

**Không bao giờ đọc:** `diary`, lời khắc, mọi thứ ngoài máy. Giữ kiểm thử tĩnh và động hiện có.

**Câu hỏi cho Max:** Chấp Mệnh có định ghi "bắt đầu làm" (start event) riêng không? Nếu có, `partial` sẽ chính xác hơn nhiều so với suy từ Bế quan.

## 5. Hợp đồng lệnh v2 (mở rộng v1)

| op | Ý nghĩa | Thực thi khi có trường mới | Khi chưa có (hiện nay) | Nghịch đảo |
| --- | --- | --- | --- | --- |
| `defer` | dời sang `toDay` | `edit plannedDay` | `start` nếu chưa có tiến độ, không thì chỉ kế hoạch | trả `plannedDay` cũ, từ chối nếu người chơi đã tự đổi |
| `skip-today` | bỏ thói quen hôm nay | `skip` | như cũ | `skip` (toggle) |
| `minimal` | làm bản tối giản | dùng `task.minimal` | chỉ kế hoạch | — |
| `protect-block` | giữ khối cho mục tiêu | chỉ kế hoạch | chỉ kế hoạch | — |
| `negotiate` | xin lùi hạn | khi người chơi báo hạn mới: `edit due` | như cũ | `edit due` cũ |
| **`release`** (mới) | giảm cam kết: `kind: drop | shrink | renegotiate`, `minutes` khi thu nhỏ, `toDay` khi lùi | `drop` → `state: released`; `shrink` → `edit minutes` cho hôm nay; `renegotiate` → như `negotiate` | chỉ kế hoạch | khôi phục trạng thái và trường cũ |

Ràng buộc bắt buộc cho `release` (đã có kiểm thử trong `tn2.test.js`):
- Mỗi mục buông cần người chơi chọn **Đồng ý** hoặc **Giữ lại** riêng; không chọn thì không áp dụng được phương án.
- Không bao giờ đề xuất buông việc `hard: true`, lịch cố định, thói quen hay bước mục tiêu.
- Người chơi bảo "đừng đề xuất bớt việc này" thì im 14 ngày.
- Không xóa việc. `released` luôn nhặt lại được.

## 6. Tri Nhân Lục (Thiên Cơ sở hữu) sau TN2

Khóa riêng `thien-menh.tn1`, `LEDGER_VERSION = 1`, thêm hai nhánh tương thích ngược (thiếu thì tạo rỗng):

```
predictions: {[day]: {p, regime, outcome?}}            // tự hiệu chỉnh xác suất khả thi
insight: {
  aspirations: {[field]: {confirmed: true, day}},       // CHỈ người chơi xác nhận
  diagnoses:   {[goalId]: {want?, blocked?, rejected: [cause], accepted?}},
  experiments: {[id]: {state: running|stopped|declined, start}}
}
```

Không trộn vào `state` của game. Xóa sổ không ảnh hưởng game. Xuất sổ là một tệp riêng.

**Câu hỏi cho Max:** khát vọng người chơi xác nhận có nên là dữ liệu của Chấp Mệnh (cùng chỗ với mục tiêu dài) thay vì của Thiên Cơ không? Đề xuất của tôi: **có**, vì đó là lời người chơi nói về chính mình, không phải suy luận. Thiên Cơ chỉ giữ phần suy luận.

## 7. Thứ tự đề xuất (khi Max và chủ dự án đồng ý)

1. Max duyệt hoặc sửa §1–§5. Không ai sửa `game/` trước bước này.
2. `plannedDay` + chuyển đổi v2→v3 + kiểm thử chuyển đổi, trên nhánh của Max.
3. Lịch cố định và sức làm mặc định trong cài đặt Chấp Mệnh.
4. `state: released` và lệnh `release`.
5. Viết lại `adapter-thienmenh.js` theo API mới; chạy lại `tn1.test.js` và `tn2.test.js`.

## 8. Những gì KHÔNG đề xuất

- Không thêm phần thưởng cho việc làm theo kế hoạch của Thiên Cơ.
- Không để Thiên Cơ tự ghi bất kỳ trường nào ở trên khi người chơi chưa đồng ý từng lô.
- Không gửi dữ liệu ra ngoài máy. Nếu sau này dùng mô hình ngôn ngữ làm lớp lời, cần một quyền riêng và chỉ gửi phần đã tính, không gửi bản lưu.

## 9. Câu hỏi mở cho Max (tóm tắt)

1. Chấp Mệnh đã có thiết kế khác cho dời việc hay lịch cố định chưa? Nếu có, RFC này ánh xạ theo.
2. `plannedDay` cho thói quen: có hay không?
3. Có ghi sự kiện "bắt đầu làm" không?
4. Khát vọng đã xác nhận thuộc Chấp Mệnh hay Thiên Cơ?
5. `released` là trạng thái mới hay dùng `paused` với lý do?
6. Bản lưu v3 có nằm trong lộ trình gần không, hay nên gom các trường này vào một lần chuyển đổi chung?
