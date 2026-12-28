# Sơn Hà Cảm Ứng · Sinh mệnh Khuyết Mạch
**Phạm vi:** một chuỗi sinh học có trọng lượng gắn đồng hồ thiên địa, không thay đổi thiết kế R2, chưa tự tuyên bố đạt Thiên Uy hay động lực.

## Phương pháp
- Nền chính xác R2: son-mien.webp 1000×667, eye-open.webp/eye-closed.webp/gills.webp đăng ký tọa độ cũ. Không tái dựng tạo hình, không ImageGen, không Meshy.
- Thường ngày (ngoài t12–78): renderer giữ đúng lớp R2, hơi thở nhỏ và mắt nửa mở, sinh linh vẫn đọc được từ xa.
- Khí Động và hút hơi: t12–27 đầu/vòm nâng, mang mở và mi che hoàn toàn mắt. T28.8–35, mi mở khe hẹp dần ra, đầu giữ nhịp. T35.5–42, đầu/vòm nghiêng xuống phía làng, mang chuyển, t42–50 giữ lực. T50–78 hạ lực trở về R2. Không giật máy, flash hoặc glow.
- eye-khai-muc.webp là dẫn xuất lossless cục bộ từ patch R2 eye-open.webp: Python scipy inverse remap theo đường mi nghiêng, giữ alpha và viền patch, mở rộng mống mắt thật. Cùng iris/đồng tử, không tạo mới cơ quan, không tăng ánh sáng/saturation; biến thể dùng riêng thời điểm Khai Mục. Mã derive-khai-muc-eye.py lưu để tái lập.
- Chuyển trọng tâm: grid 9×8 chia 112 tam giác affine, đầu/vòm và cổ/mang dịch bằng trường suy giảm mượt, y≥540 trong ảnh 1000×667 neo tuyệt đối. Hút hơi đầu +14/−24 px, hạ đầu −59/+35 px trong ảnh nguồn, thân/mang chuyển động riêng. Canvas có 80px padding tránh lọt mất crest; clip tam giác overlap 1.35px, source padding 3px tránh seam. Không tăng scale cả vật để thay thế động tác.
- drawKhaiMucBody(ctx,{beast,closedEye,openEye,gillPatch,wideEye,x,y,w,h,age,sonha,moving}) phụ thuộc duy nhất trạng thái chung truyền vào. Khi tắt chuyển động, vẫn hiển thị trạng thái mi/mang thay vì dịch đầu. Không truy cập input, nhiệm vụ, save, giờ hệ thống.
- Pose cache 12Hz theo sonha.t, không cho restBreath làm invalid trong cùng slot; camera/native controls vẫn dùng clock gốc. Tối đa 12 lần tái tạo lưới mỗi giây trừ thay đổi readiness/toggle.
- kiep-thu.js dùng sonha.t cho dốc gió/sạt thay vì lặp sự kiện R2 độc lập. Gọi drawSonhaValley của Astra thiên tượng trước ridge. Không thay route/NPC/kiến trúc.
- Bản nhắm/mở cần nhìn ở zoom thật: không coi hình phóng lớn đơn lẻ là tiêu chí đạt.

## Thử nghiệm và phản biện
Vòng 1: bản đóng mi thấy rõ ở crop nhưng mắt mở khó phân biệt với nghỉ; head shift nhỏ không có trọng lượng. Mesh seam dọc/chéo quanh mắt và crest là lỗi rõ ở 1366/1920.
Vòng 2: derive mở iris, tăng head shift, source margin & clip overlap; phát hiện crest lệch ngoài pad32 ở t42, tăng PAD80.
Vòng cuối: actual native R2 bản sao độc lập, Chromium 1366×768 và 1920×1080, cùng camera mặc định, synthetic age7 và t0/25/31/35/42/82. Không pageerror. Montage giữ nguyên pixel crop, không sửa hình. T25 mi nhắm, t31 khe mở, t35 mở rộng, t42 vị trí đầu-vòm hạ/ngả trái rõ; t82 trở về trạng thái R2. Crop 1920 không còn thấy lưới/tam giác/truncation rõ từ vòng 1. Những ảnh này là checkpoint riêng của module, **không** phải đối chứng toàn hệ quả gameplay; độc lập final tích hợp do Astra review/Max thực hiện. Chưa xác nhận Windows vật lý, FPS trên cấu hình người chơi hay cảm giác lâu dài.
121086 phép kiểm điểm neo y≥540 qua 961 mẫu t, 0 sai lệch.

## Tệp chuyển giao
- sonha-life.js, kiep-thu.js, eye-khai-muc.webp (đưa patch vào assets/thien-uy)
- derive-khai-muc-eye.py, eye-wide-comparison.jpg; nguồn R2 gốc là branch PR69 và gói R2
- evidence/Khai-Muc-{1366,1920}-native-crops.jpg, evidence-final.log, render-final.py và verify-cache.py (test hook bản sao riêng; không phải thiết kế state thật)
- Không cần gói test-dist (bản sao R2 tạm), ảnh thô tất cả phase chỉ cần giữ vài mốc phục vụ kiểm chứng.
