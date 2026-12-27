# Hội Thẩm 03 · Nhân Tâm · Gemini

**Nhánh triển khai:** `assessment/gemini-01` (xuất phát từ commit đối chứng `49f1ba341e12015b842fb87bd41647ba752877b2` trên `integration/hoi-tham-02`). Không sửa `main` (`8b89d65`) hay nhánh tích hợp; không tự push/merge/deploy.

**Quy ước nhãn nhận định:**
- **[Bằng chứng khoa học]**: kết quả từ tài liệu tâm lý học hành vi / thiết kế trò chơi đã công bố.
- **[Quan sát trực tiếp]**: tự đọc mã nguồn, chạy kiểm thử hoặc thao tác trực tiếp trên trình duyệt thật.
- **[Giả thuyết]**: suy luận hành vi cần kiểm chứng với người dùng thật qua nhiều ngày.
- **[Nhận định cá nhân]**: đánh giá kiến trúc và định hướng sản phẩm của Gemini.

---

## 1. Nhận định độc lập về Thiên Mệnh

- **Điểm rất mạnh đã có [Quan sát trực tiếp]:**
  - Nền kỹ thuật ở `49f1ba3` cực kỳ chắc chắn: 310/310 bài kiểm thử đạt, `Dòng ngày` không lưu lịch chết (luôn tính lại theo giờ thật), bộ đọc câu tiếng Việt tự nhiên đạt độ phủ cao, khóa ghi đa tab và bản dự phòng đầu ngày hiếm thấy ở ứng dụng web thuần.
  - **Linh hồn thật sự nằm ở `Ngọn Đèn`, `Thiên Mệnh truyện`, `Tàng Kinh Các` và `Ngắm đèn + Hồi Âm`:** giữ được tinh thần không phán xét, không đọc nhật ký cá nhân, không trừng phạt vắng mặt (`GAME_VISION.md §4–§7`).
- **Điểm đứt gãy lớn nhất hiện tại [Nhận định cá nhân]:**
  - Hội Thẩm 01 và 02 đã giải xuất sắc **bài toán Cơ học Thời gian** (nhập câu nhanh, chia khung giờ, bảo vệ giờ nghỉ, giữ đồng hồ giữa nhiều tab).
  - Nhưng **người thật bỏ cuộc không phải vì lịch lệch 5 phút**. Họ bỏ cuộc ở **3 nút thắt Nhân Tâm**:
    1. **Ngưỡng khởi hành:** Biết rõ "Bây giờ: Viết báo cáo · 1 giờ" nhưng vẫn ngại bắt tay vào.
    2. **Vực thẳm trở lại:** Lỡ 2–4 ngày, mở lên gặp tường việc cũ và nhãn quá hạn → mặc cảm / mệt mỏi quyết định → đóng luôn.
    3. **Linh hồn bị chôn & cây cầu đứt đoạn:** Phần đáng quý nhất (Truyện, Tàng Kinh Các, Ngắm đèn, Mộc Kiếm) bị đẩy xuống dưới nếp gấp cuộn ở bảng *Hôm nay*; *Bế quan* không có nút *Xong việc*; dữ liệu giờ M1.5 đã thu thập nhưng chưa từng phản chiếu lại cho người chơi.

## 2. Những phát hiện quan trọng đội ngũ có thể đã bỏ sót

1. **Nghịch lý "Công pháp trong tủ kính" [Quan sát trực tiếp + Bằng chứng khoa học]:**
   - `game/cong-phap-content.js` đã trích dẫn đúng các công trình nền tảng (BJ Fogg 2019 *Tiny Habits*, Gollwitzer & Sheeran 2006 *Implementation Intentions*, Breines & Chen 2012 *Self-Compassion*, Dai et al. 2014 *Fresh Start Effect*), **nhưng toàn bộ bị khóa sau RNG 25% và nằm thụ động trong modal Tàng Kinh Các**.
   - Trong khi đó, nghiên cứu của Sirois & Pychyl (2013) chứng minh trì hoãn là vấn đề **điều tiết cảm xúc trước ngưỡng bắt đầu**, không phải thiếu lịch biểu. Nhắc *"Muộn nhất 17:00 phải bắt tay vào"* trên một việc nặng 1 giờ đôi khi làm tăng áp lực né tránh nếu không có lối vào nhỏ (2 phút).
2. **Bẫy bỏ cuộc của người từng thất bại (*What-the-Hell Effect* — Cochran & Tesser, 1996) [Quan sát trực tiếp + Bằng chứng khoa học]:**
   - Khi vắng 3–4 ngày hoặc tồn 3+ việc từ hôm trước, *Dòng ngày* mở bung toàn bộ danh sách `Còn từ hôm trước` bắt người chơi ra quyết định lẻ cho từng dòng, đồng thời đẩy các việc quá hạn lên thẻ *Bây giờ*. `Hồi Đầu Pháp` chỉ mở *sau khi* người chơi đã tự vượt qua bức tường đó và làm xong một việc.
3. **Linh hồn Văn Đạo bị khuất tầm mắt [Quan sát trực tiếp]:**
   - Trên cả `1366×768` và `390×844`, chỉ cần thêm 3 việc là khối `Ngọn đèn trước sương` (gồm nút `Truyện` có chương mới, `Tàng Kinh Các`, `Ngắm đèn`, và thông báo nhận `Mộc Kiếm`) bị đẩy khuất dưới nếp gấp cuộn của khung `Hôm nay`.
   - `Ngắm đèn` chỉ hiện sau 18:00 — người hoàn thành ngày làm việc sớm lúc 16:30 không có nghi thức khép ngày.
4. **Dữ liệu M1.5 "nợ lời hứa" với người chơi [Quan sát trực tiếp]:**
   - Cài đặt giải thích trò chơi ghi lại giờ hoàn thành *"để sau này Thiên Cơ đọc được nhịp ngày của bạn"*, nhưng hiện chưa có nơi nào phản chiếu lại sự thật ấy một cách trung thực.
5. **5 ma sát thao tác hằng ngày quan sát trực tiếp trong trình duyệt [Quan sát trực tiếp]:**
   - Trong *Bế quan* (`ui/cultivation.js`), phiên đang liên kết việc không có nút *Xong việc*.
   - Hoàn thành việc có chạy đồng hồ ngắn ghép 2 chuỗi thông báo thô (`Đã ghi phiên Bế quan · 0 phút... +0 linh lực. Hoàn thành...`), đồng thời `#toast` và `.evolution-notice` đè lên nhau và che thanh dock.
   - Nhấn `Escape` khi menu *Thao tác* (`.day-more`) đang mở sẽ đóng luôn cả hộp *Sổ hành trình*.
   - Mục *Mọi mục tiêu trong lịch hôm nay* ở tab *Hôm nay* để lọt việc một lần đã hẹn sang ngày mai.
   - Trên mobile `390×844`, nhãn `Tập trung` trên thanh dock bị rớt 2 dòng.

## 3. Giải pháp đã chọn và lý do: Hệ thống **Nhân Tâm**

Thay vì thêm tính năng rời rạc hay chỉ số thưởng mới (dễ gây hiệu ứng suy giảm động lực nội tại — Deci & Ryan, *Self-Determination Theory*), giải pháp tập trung vào **đúng 3 khoảnh khắc quyết định con người có hành động và quay lại hay không**, giữ nguyên 100% nguyên tắc không phán xét và tương thích ngược bản lưu:

1. **Khởi thế 2 phút & Bước mở đầu (`game/nhan-tam.js`, `game/focus.js`, `game/dong-ngay.js`, `ui/dong-ngay.js`):**
   - Việc nặng (>= 45 phút) hoặc có dấu hiệu ma sát thuần sự kiện (`nudges >= 2` lần dời, hoặc nằm chờ >= 2 ngày) tự ưu tiên nút **`Khởi thế 2 phút`** ngay tại *Bây giờ*, kèm tùy chọn đặt 1 dòng **`Bước mở đầu`** (tối đa 120 ký tự).
   - Dùng chính cấu trúc timer `pomodoro` 2 phút sẵn có → tương thích 100% bản lưu cũ. Khi hết 2 phút, hiện ngã rẽ **`Đã qua 2 phút khởi thế`**: **`Làm tiếp`** (`focusContinue` nâng cấp phiên sang `continuous`, giữ trọn 120 giây, không tách 2 phiếu thưởng — tận dụng hiệu ứng *Zeigarnik/Ovsiankina*), **`Xong việc`**, hoặc **`Dừng ở đây · Đủ rồi`** (ghi nhận trọn vẹn 2 phút tập trung, không mặc cảm).
2. **Hồi đầu khi trở lại / Gấp lại hôm qua (`returnContext`, `dayFreshStart`, `dayDismissReturn`):**
   - Khi vắng >= 2 ngày hoặc có >= 3 việc sót từ hôm trước, hiện thẻ bình tĩnh ngay đầu *Dòng ngày* (và bản gọn trong thôn) với 3 lối ra 1 chạm: **`Giữ 1 việc nhẹ nhất cho hôm nay, cất phần còn lại vào Để ngỏ`** (hoàn tác được), **`Cất hết vào Để ngỏ`**, hoặc **`Để tôi tự chọn`** (tôn trọng quyền im lặng cho hết hôm nay).
3. **Thấu kính Nhịp ngày (`rhythmMirror` & `rhythmMarkup`):**
   - Khi `!noHours` và có >= 5 lần hoàn thành có ghi giờ, hiển thị biểu đồ 4 buổi (Sáng / Trưa / Chiều / Tối) thuần sự kiện + tỷ lệ ước tính/thực tế (nếu đủ dữ liệu) trong *Dòng ngày* và *Nhật ký hành trình*, kèm lối tắt sang *Cài đặt* để tạm dừng hoặc xóa giờ bất cứ lúc nào.
4. **Nối liền cây cầu trải nghiệm:**
   - Dải **`lampStrip`** gọn ngay đầu khung *Hôm nay* ở Thôn Khởi Nguyên (số đèn, `Truyện`, `Tàng Kinh Các`, `Ngắm đèn` khi tối/hết ngày/đã xong việc hôm nay, nút 1 chạm `Đeo Mộc Kiếm`).
   - Nút `Xong việc` & `Đà đã lên · Làm tiếp` ngay trong *Bế quan*.
   - Sửa trọn 5 ma sát UX: `Escape` đóng menu trước khi đóng modal, lọc *Hôm nay* không lẫn việc ngày mai, thông báo hoàn thành gọn 1 câu, tách hẳn `#toast` và `.evolution-notice` khỏi thanh dock, mobile dock 1 dòng sạch đẹp ở `390×844`.

## 4. Bằng chứng kiểm định trước và sau cải tiến

| Hạng mục | Trước (`49f1ba3`) | Sau (`assessment/gemini-01`) | Bằng chứng |
| --- | --- | --- | --- |
| Vượt ngưỡng việc nặng / việc dời nhiều lần | Chỉ có `Bắt đầu` khối lớn hoặc `Việc khác trước` | `Khởi thế 2 phút` + `Bước mở đầu` + Ngã rẽ `Làm tiếp` giữ nguyên 120 giây | `tests/nhan-tam.test.js`, Chrome thật |
| Trở lại sau 4 ngày vắng + 3 việc tồn | Mở bung danh sách cũ, bắt chọn từng dòng | Thẻ *Hồi đầu* 1 chạm giữ 1 việc nhẹ nhất + hoàn tác + quyền bỏ qua | `tests/nhan-tam.test.js`, Chrome thật |
| Linh hồn Văn Đạo trên HUD Làng (`1366×768` & `390×844`) | `Truyện`, `TKC`, `Ngắm đèn`, `Mộc Kiếm` bị khuất dưới nếp gấp sau 3 việc | Luôn nằm trên nếp gấp ở đầu thẻ `Hôm nay` (`storyAboveFold: true`) | Chrome thật (`1366×768`, `390×844`) |
| Hoàn thành việc từ *Bế quan* | Không có nút, phải thoát sang màn khác | Nút `Xong việc` trực tiếp, 1 phiếu thưởng duy nhất | `tests/nhan-tam.test.js`, Chrome thật |
| Phản chiếu giờ M1.5 | Ghi dữ liệu nhưng không hiển thị ở đâu | Thấu kính Nhịp ngày 4 buổi thuần sự kiện, tôn trọng `noHours`/`hours-forget` | `tests/nhan-tam.test.js`, Chrome thật |
| Lỗi UX (Escape menu, lẫn việc mai, đè toast/dock, rớt dòng mobile) | Cả 4 lỗi xuất hiện trực tiếp | Đã sửa và kiểm chứng tự động trên Chrome thật | Chrome thật (`escCheck`, `mobCheck`) |
| Kiểm thử đơn vị & tương thích bản lưu | 310/310 đạt | **318/318 đạt** trên `Asia/Ho_Chi_Minh`, `UTC`, `America/New_York`; tương thích 2 chiều với cả `main` (`8b89d65`) và `49f1ba3` | `npm test` |
| Dựng tĩnh & Smoke trình duyệt | Đạt (`339` tệp) | Đạt (**340 tệp** khớp 100%, Smoke M0/M1/M1.5 0 lỗi trên Chrome 158) | `npm run build`, `check:build`, `test:smoke` |

## 5. Ảnh chụp, video trải nghiệm và gói Windows độc lập

- **Video trải nghiệm luồng Nhân Tâm (1280×720, WebM):** [`docs/evidence/hoi-tham-03/demo-nhan-tam.webm`](evidence/hoi-tham-03/demo-nhan-tam.webm)
- **Gói chạy độc lập trên Windows (không cần cài Node.js):** [`releases/Thien-Menh-Hoi-Tham-03-Nhan-Tam-Windows.zip`](../releases/Thien-Menh-Hoi-Tham-03-Nhan-Tam-Windows.zip)
  - Cổng mặc định `4427` (tương thích `tools/windows/may-chu.ps1`), kèm `MANIFEST.json` và 340 tệp `dist/` khớp 100% nguồn.
  - SHA-256: `5796696ac564d294bb4d05937d31933e50257707dfb81cd43a03fdbde1872ec0`
  - Tái dựng gói bất cứ lúc nào bằng: `npm run build && node tools/package-windows.js`
- **Ảnh chụp kiểm chứng trực tiếp trên Chrome thật (`1366×768` & `390×844`):**
  1. [Khởi thế 2 phút trên việc nặng (`01-khoi-the-2-phut.webp`)](evidence/hoi-tham-03/01-khoi-the-2-phut.webp)
  2. [Đồng hồ Khởi thế 2 phút đang chạy (`02-dang-khoi-the.webp`)](evidence/hoi-tham-03/02-dang-khoi-the.webp)
  3. [Ngã rẽ khi hết 2 phút — Đà đã lên (`03-nga-re-da-len.webp`)](evidence/hoi-tham-03/03-nga-re-da-len.webp)
  4. [Bế quan nối liền nút Xong việc (`04-be-quan-xong-viec.webp`)](evidence/hoi-tham-03/04-be-quan-xong-viec.webp)
  5. [Thôn Khởi Nguyên — Dải Ngọn đèn trên nếp gấp (`05-thon-dai-ngon-den.webp`)](evidence/hoi-tham-03/05-thon-dai-ngon-den.webp)
  6. [Hồi đầu sau 4 ngày vắng (`06-hoi-dau-tro-lai.webp`)](evidence/hoi-tham-03/06-hoi-dau-tro-lai.webp)
  7. [Sau 1 chạm Gấp lại hôm qua kèm Hoàn tác (`07-sau-gap-lai-hom-qua.webp`)](evidence/hoi-tham-03/07-sau-gap-lai-hom-qua.webp)
  8. [Thấu kính Nhịp ngày từ dữ liệu M1.5 (`08-thau-kinh-nhip-ngay.webp`)](evidence/hoi-tham-03/08-thau-kinh-nhip-ngay.webp)
  9. [Di động 390×844 sạch gọn, dock 1 dòng (`09-di-dong-390.webp`)](evidence/hoi-tham-03/09-di-dong-390.webp)

## 6. Hạn chế còn tồn tại & giả thuyết cần kiểm với người dùng thật

- **[Giả thuyết chưa kiểm chứng trên người thật]:** Khởi thế 2 phút và Hồi đầu 1 chạm được thiết kế từ bằng chứng tâm lý học hành vi, nhưng hiệu quả duy trì dài hạn (tỷ lệ quay lại sau ngày thứ 7, ngày thứ 14) chỉ có thể xác nhận khi chính chủ dự án và người dùng thật trải nghiệm nhiều ngày liên tiếp.
- **Tàng Kinh Các ↔ Khởi thế:** Hiện người chơi có thể dùng Khởi thế 2 phút ngay từ ngày 1, còn ngày luyện của cuộn *Vi Bộ Khởi Thế* trong Tàng Kinh Các vẫn để người chơi tự ghi theo quy tắc gốc (chưa tự động nối để tránh chấm điểm thay người chơi; cần chủ dự án quyết định xem có muốn gợi ý nhẹ hay không).
- **Môi trường chưa kiểm:** Thiết bị di động vật lý (iOS/Android), Windows thật, Firefox/Safari, và `tools/review-tabs.cjs` (do môi trường không cài sẵn `playwright`).
