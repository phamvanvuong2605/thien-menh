# Thiên Mệnh Thử cho Android

Bản thử lấy mốc 0.4.1, dùng mã ứng dụng `vn.thienmenh.widgettrial` và yêu cầu Android 11 trở lên. Mở Thiên Mệnh Thử để tạo nhân vật và thêm một việc trong **Mục tiêu → Hôm nay**. Nhấn giữ một vùng trống trên màn hình chính, mở **Widget**, rồi kéo **Thiên Mệnh · Việc tiếp theo** ra. Có thể yêu cầu ghim từ **Cài đặt → Thêm widget** trong ứng dụng nếu trình khởi chạy hỗ trợ.

Widget cỡ 4 × 2 hiển thị việc còn mở và đúng lịch hôm nay. Việc ưu tiên cao hiện trước, tiếp đến là hạn gần hơn. Nút bắt đầu mở Bế quan và chạy Pomodoro theo thời lượng dự kiến của việc, mặc định 25 phút và tối đa 120 phút. Khi có phiên, nút mở đúng phiên. **Xác nhận thời gian** ghi phút và phần thưởng bằng quy tắc của Thiên Mệnh. Với nhiệm vụ đo phút, phút được cộng vào nhiệm vụ liên kết.

## Dữ liệu và thời gian

Một ứng dụng đồng hành cần thêm cơ chế đồng bộ định danh, bản lưu và giao dịch thưởng với web. Bản thử dùng WebView ngoại tuyến cùng widget RemoteViews để chạy Sổ, lưu và tính thưởng bằng mã đã có. WebView chỉ mở tài sản đóng gói. Lưu trữ Android giữ JSON v2 và tóm tắt cho widget trong cùng một lần ghi nguyên tử. Hồ sơ của trình duyệt hoặc Sites độc lập. Bản thử hỗ trợ xuất JSON và nhập bản sao qua trình chọn tệp Android.

Widget đọc bản tóm tắt, còn các thao tác đi qua mã tác vụ và Bế quan của ứng dụng. Phiên lưu ID, mốc cuối và thời gian đã ghi trước đó. Khoảng nghỉ do tạm dừng bị loại khỏi thời lượng. Widget cho biết mốc kết thúc theo giờ máy. Số giây còn lại hiện trong Bế quan. App cập nhật widget sau mỗi lần lưu. Android có thể giao chậm các lượt cập nhật hẹn giờ ở cuối phiên hoặc đầu ngày. Lượt cập nhật tiếp theo lấy đúng ngày địa phương. Ảnh chụp trạng thái việc được dự tính trước 14 ngày và làm mới khi mở ứng dụng. Phiên cũ từ web có thể cần xem lại khoảng thời gian chưa xác nhận.

## Build

Cài Node.js 22+, JDK 17 và Android SDK có `platforms;android-35` cùng `build-tools;35.0.0`. Đặt `ANDROID_HOME` và `JAVA_HOME`. Tạo keystore PKCS12 thử với bí danh `thien-menh-trial`, rồi đặt `THIEN_MENH_TRIAL_KEY` là đường dẫn đến khóa và `THIEN_MENH_TRIAL_KEY_PASSWORD` là mật khẩu. Chạy:

```sh
npm ci
npm test
node tools/build-android.js work/Thien-Menh-Widget.apk
```

Để chạy kịch bản giả lập, tạo riêng APK với cờ `--test-webview`, cài bằng ADB vào Android 11 rồi chạy `node tools/android-widget-emulator.js` trên hồ sơ giả lập mới. CI trên nhánh thử thực hiện các bước đó. APK bàn giao được ký bằng khóa thử riêng.
