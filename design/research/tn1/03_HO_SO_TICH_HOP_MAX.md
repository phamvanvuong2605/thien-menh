# TN1 · Hồ sơ tích hợp cho Max

> Trạng thái: **Bảo lưu kỹ thuật**. Hồ sơ này mô tả cách nối *khi chủ dự án quyết định tích hợp*, không phải yêu cầu tích hợp ngay. Không có thay đổi nào vào `game/`, `ui/` hay bản lưu v2 trên nhánh nghiên cứu này.
>
> Giới hạn khảo sát: trên remote chỉ thấy `main` ở `8b89d65` (M1.5 giờ hoàn thành). Chưa thấy nhánh Chấp Mệnh mới nhất của Max, nên các điểm nối dưới đây dựa trên `game/tasks.js`, `game/engine.js`, `game/storage.js` ở `main`. Max cần đối chiếu lại với kiến trúc hiện hành của mình.

## 1. Nguyên tắc: một nguồn sự thật

- **Chấp Mệnh (nền quản lý) sở hữu** việc, mục tiêu, thói quen, lượt hoàn thành, giờ hoàn thành, phiên Bế quan, lịch cố định. TN1 **không giữ bản sao** của những thứ này.
- **Thiên Cơ TN1 sở hữu** đúng một sổ: *Tri Nhân Lục* (quyền, câu trả lời của người chơi, kế hoạch ngày đã chọn, phản hồi, trạng thái giả thuyết, danh sách "đừng đề xuất"). Mọi suy luận được tính lại từ quan sát mỗi lần, không lưu thành dữ kiện.
- TN1 **chỉ thay đổi dữ liệu nền qua cổng lệnh** do nền cung cấp, theo lô, nguyên tử, hoàn tác được. Không có đường ghi trực tiếp nào khác.
- Không thêm phần thưởng (EXP, linh thạch) vào việc làm theo kế hoạch.

## 2. Dữ liệu đọc — hợp đồng Quan sát

Hàm mẫu: `lab/tn1/engine/adapter-thienmenh.js → observe(state, ledger, day)`. Nó là **điểm nối duy nhất** cần viết lại nếu Chấp Mệnh có API riêng.

| Trường quan sát | Nguồn trong bản lưu v2 | Quyền cần |
| --- | --- | --- |
| `items[]`: id, tiêu đề, lĩnh vực, phút ước lượng, hạn, ưu tiên, loại (habit / deadline / flex / goal-step), mục tiêu liên kết | `state.tasks` còn hiệu lực, chưa xong, không phải mục tiêu dài | `tasks` |
| `upcoming[day]` 7 ngày tới | thói quen daily/weekdays/interval; việc once có `start` đúng ngày; việc đã được dời chỉ trên kế hoạch | `tasks` |
| `goals[]` + `lastWorkedDay` | việc `long` và lượt ghi phút gắn mục tiêu | `tasks` + `completions`/`focus` |
| Bằng chứng `completion` (+ giờ nếu được phép) | `state.grants` khóa `task`/`milestone` (+ `hour` M1.5) | `completions` (+ `hours`) |
| Bằng chứng `actual` (phút thật) | grant `focus` gắn việc, cộng theo ngày hoàn thành | `focus` |
| Bằng chứng `review`, câu trả lời | Tri Nhân Lục | `checkins` |
| `lastActiveDay` | chỉ từ grant thuộc nguồn được phép | tương ứng |
| Lịch cố định trong ngày | **tạm** trong Tri Nhân Lục (`answers[day].fixed`); nên chuyển về Chấp Mệnh | `checkins` |

**Không bao giờ đọc:** `diary`, lời khắc, dữ liệu ngoài máy. Có kiểm thử tĩnh và động (`tn1.test.js` "Quyền…").

## 3. Quyền dữ liệu

Năm nguồn bật/tắt độc lập (`ledger.SOURCES`): việc/mục tiêu, lượt hoàn thành, giờ hoàn thành, Bế quan, câu trả lời hỏi đáp và hồi chiếu. Rút một nguồn thì: không còn căn cứ nào dẫn nguồn đó, giả thuyết dựa trên nó không hiện, câu trả lời cũ bị bỏ qua. Người chơi xem, sửa (bác, "tôi đã thay đổi", mở lại), quên từng giả thuyết, xuất sổ ra JSON và xóa toàn bộ sổ (hai lần bấm).

**Khi tích hợp nên đổi:** mặc định hiện là bật hết (opt-out). Đề xuất: lần đầu mở Thiên Cơ, hỏi bật từng nhóm, giải thích một dòng mỗi nhóm.

## 4. Mô hình nhận thức

Bốn bước, tất cả là hàm thuần, chạy cục bộ, không gọi mạng:

1. **Lượng sức** (`model.js`): hệ số lệch ước lượng theo lĩnh vực (co rút Bayes: tiên nghiệm 1,25 → hệ số chung của người chơi → theo lĩnh vực), sức làm theo ngày thường/cuối tuần và theo thứ khi đủ mẫu, độ biến động thành đệm 10–30%, cái thường bị bỏ khi quá tải, giờ làm hiệu quả. Mỗi giả thuyết có căn cứ (id bằng chứng), n, độ tin thấp/vừa/cao, trạng thái (đang dùng / người chơi xác nhận / đã rút / chỉ dùng dữ liệu từ ngày X).
2. **Định thế** (`situation.js`): tải đã hiệu chỉnh so với sức làm trừ đệm → chưa rõ sức / quá tải / sát / còn chỗ; căn cứ có nguồn; điều chưa biết; tối đa 2 câu hỏi, mỗi câu chỉ hỏi khi câu trả lời lật được đề xuất.
3. **Chọn lộ** (`options.js`): các phương án Thủ lộ (giữ hạn, dời phần còn lại), Đàm phán hạn (chỉ đề xuất khi người chơi đã nói hạn không cứng), Tối giản, Giữ cả (không bao giờ là đề xuất), Còn chỗ. Dời việc tìm ngày trống trong 7 ngày, không dời sát hạn nếu không có đệm gấp đôi; mục tiêu bị bỏ đói ≥ 2 ngày được giữ một khối ≤ 30 phút; thói quen rút gọn trước khi bỏ.
4. **Hồi chiếu** (`ledger.review`): cuối ngày người chơi đánh dấu xong, phút thật, giờ làm thật, "vừa sức không", "ngày bất thường". Đây là nguồn học chính.

**Không suy diễn** cảm xúc, động cơ, tính cách, sức khỏe. Không có lời nào nói dự báo là chắc chắn; mọi nhận định có độ tin và căn cứ, người chơi bác được.

## 5. Hợp đồng lệnh v1

`lab/tn1/engine/commands.js`. Một phương án được chọn biên dịch thành **lô lệnh** `{v: 1, batchId, day, optionId, commands[]}`. `batchId` là băm của nội dung, nên bấm lại không nhân đôi.

| op | Ý nghĩa | Thực thi trên bản lưu v2 hiện nay | Nghịch đảo |
| --- | --- | --- | --- |
| `defer` | dời việc sang `toDay` | Việc once chưa có tiến độ: `edit` trường `start`. Còn lại: **chỉ kế hoạch** (ghi ở sổ) | `restore-start`: chỉ trả `start`, từ chối nếu người chơi đã tự đổi |
| `skip-today` | bỏ qua thói quen hôm nay | `skip` với `day` của lệnh | `skip` cùng ngày (là toggle) |
| `minimal` | làm bản rút gọn | chỉ kế hoạch | — |
| `protect-block` | giữ khối phút cho mục tiêu | chỉ kế hoạch | — |
| `negotiate` | xin lùi hạn với người ngoài | chỉ kế hoạch; khi người chơi báo hạn mới trong hồi chiếu thì `edit` trường `due` | — |

Bảo đảm: áp dụng nguyên tử (lỗi giữa chừng thì `restore` toàn bộ); mỗi ngày chỉ một lô đang hiệu lực; hoàn tác nguyên tử, chạy theo ngày của lệnh chứ không theo đồng hồ; mọi thao tác đi qua `game/engine.js apply` nên `storage.decode()` vẫn nhận.

Cổng nền (`port`) gồm 4 hàm: `snapshot()`, `restore(state)`, `run(action)`, `translate(cmd, state)`. Chấp Mệnh chỉ cần cài lại 4 hàm này.

## 6. Trường nền đề xuất (cần phê duyệt, chưa làm)

1. **`plannedDay`** (ngày dự định làm) tách khỏi `start`. Lý do: `start` bị khóa sau khi có tiến độ, nên hiện nay dời việc đã làm dở chỉ ghi được trên kế hoạch và không hiện ở danh sách chính. Đây là thay đổi bản lưu: cần nâng phiên bản, kiểm tra dữ liệu và đường chuyển đổi theo AGENTS.md.
2. **Lịch cố định trong ngày** (họp, đưa đón, ca làm) do Chấp Mệnh sở hữu, thay cho bản tạm trong sổ.
3. **Phiên bản tối giản của thói quen** (số phút hoặc mô tả), người chơi đặt; TN1 hiện mặc định 30%.
4. **Giờ làm khả dụng** mặc định theo thứ, ở cài đặt Chấp Mệnh.

Không trường nào ở trên cần cho phiên bản thử; tất cả là đề xuất cho khi tích hợp.

## 7. Lưu trữ và tương thích

- Sổ ở khóa riêng `thien-menh.tn1` (bản thử dùng `thien-menh.tn1-lab`), phiên bản `LEDGER_VERSION = 1`, có `validLedger` và `importLedger` từ chối tệp hỏng.
- **Không thêm trường vào bản lưu v2.** Xóa sổ không ảnh hưởng game. Gỡ TN1 thì game chạy như cũ.
- Bản sao lưu JSON của game không chứa sổ; nếu muốn, thêm sổ như một mục tùy chọn trong tệp sao lưu, không trộn vào `state`.

## 8. Cách nối (đề xuất thứ tự)

1. Chép `lab/tn1/engine/` vào `game/tn1/` (thuần logic, không DOM). Giữ `voice.js` làm lớp lời, nối Văn Đạo sau.
2. Viết lại `adapter-thienmenh.js` theo API Chấp Mệnh: `observe` và 4 hàm của `port`.
3. Giao diện: một thẻ "Thiên Cơ luận thế" trong màn Sổ hành trình hoặc Chấp Mệnh, mở khi người chơi bấm. **Không** chặn luồng chính, không bắt đọc truyện hay làm nghi thức trước khi nhận giúp. Có thể dùng lại bố cục ở `lab/tn1/` (thẻ tình hình, phương án, hồi chiếu, Tri Nhân Lục).
4. Sau tích hợp mới cân nhắc LLM, **chỉ làm lớp lời**: nhận phương án và căn cứ đã tính, diễn đạt lại; không bao giờ tạo con số hay quyết định. Cần đồng ý gửi dữ liệu ra ngoài riêng.

## 9. Kế hoạch kiểm thử khi tích hợp

- Chạy lại `lab/tn1/tests/tn1.test.js` trên adapter mới (14 kiểm thử: 16 giờ, câu trả lời đổi phương án, áp dụng/hoàn tác/không nhân đôi, nguyên tử, quyền và nhật ký, bị bác, đổi mục tiêu, dữ liệu mỏng, quay lại, cùng kết quả khác hoàn cảnh, xuất/nhập sổ, hoàn tác hôm sau, không ghi đè, rút hết nguồn).
- `npm test` toàn bộ ở ba múi giờ như M0.
- Kiểm thử chuyển đổi bản lưu nếu thêm `plannedDay`.
- Trình duyệt: vòng 16 giờ trên dữ liệu mẫu, tải lại giữ kế hoạch, hoàn tác, 390 px không tràn ngang, 0 lỗi console.
- Kiểm chứng với người thật theo `00_KET_LUAN.md` §7 trước khi bật cho người chơi.

## 10. Rút lui

- Cờ tính năng tắt thẻ Thiên Cơ; dữ liệu nền không đổi.
- Hoàn tác từng lô vẫn chạy kể cả khi tắt cờ (để người chơi lấy lại ngày đã dời).
- Xóa khóa `thien-menh.tn1` là gỡ sạch; bản lưu v2 không mang dấu vết ngoài các `start`/`skip`/`due` người chơi đã đồng ý áp dụng (đều là thao tác game bình thường).

## 11. Cập nhật sau TN2 (17/12/2026)

Chủ dự án duyệt nghiên cứu `plannedDay` với điều kiện **thống nhất hợp đồng dữ liệu với Max trước khi đổi kiến trúc chính thức**. Đề xuất hợp đồng thống nhất (trường mới cho Chấp Mệnh, bằng chứng Thiên Cơ cần đọc, lệnh `release` mới, phần Tri Nhân Lục mở rộng, 6 câu hỏi mở) nằm ở [`../tn2/03_RFC_HOP_DONG_DU_LIEU.md`](../tn2/03_RFC_HOP_DONG_DU_LIEU.md). Mục §6 ở trên được thay bằng RFC đó. Chưa có thay đổi nào vào `game/` hay bản lưu.
