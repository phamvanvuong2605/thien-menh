# Kiểm định tiếp nhận độc lập — Thiên Mệnh · 27/12/2026

**Kết luận:** có thể tiếp nhận và khởi chạy đối chứng chính từ hồ sơ GitHub, nếu có quyền repo đọc và quyền nhận ZIP chính xác. Ca này không cần lịch sử chat, bản lưu thật, PC cá nhân, hay môi trường nghiên cứu cũ. Không ghi repo, không sáng tác mới, không tiêu tài nguyên trả phí. Đây là kiểm định kỹ thuật của AI, không phải nghiệm thu sản phẩm hoặc thử nghiệm người chơi thật.

## 1. Đi từ hồ sơ mới đến đúng baseline

Bắt đầu ở `START_HERE.md` nhánh `handover/thien-menh-2026-12-27`, rồi lấy PROJECT_VISION, GAME_VISION, CURRENT_STATE, GIT_INVENTORY, TECHNICAL_ARCHITECTURE, VERIFICATION, RESEARCH_INDEX, ASSET_INDEX, UNFINISHED_WORK, LESSONS_LEARNED; đọc/tra cứu thêm nguồn AGENTS, PROJECT_RULES, ART_DIRECTION, PROJECT_STATE, README, SYSTEMS, CHANGELOG, ASSET_CATALOG.tsv và CREATIVE_STANDARD tại commit riêng đã dẫn. Không dùng bất cứ dữ liệu quá khứ ngoài các tài liệu được chỉ dẫn. Connector GitHub trả nội dung, không cần hỏi người dùng kể lại lịch sử.

- **Main chính xác:** `8b89d6596cdd94d33f518175a865b2411b92a057`; package 0.4.1, có M0/M1/M1.5. Connector compare SHA ↔ main độc lập trả identical, 0 ahead/behind. 
- Compare SHA ↔ handover trả 14 commits ahead / 0 behind, chỉ thêm 13 đường dẫn tài liệu/TSV/log; không thấy đổi runtime. 
- Site live không chứng minh cùng SHA; không xác minh.
- Kiến trúc: web tĩnh JS ESM, Canvas 2D, Web Audio, localStorage/hệ thống grant; game/ luật và dữ liệu, ui/ tương tác; source là nơi sửa, dist dựng lại.
- La bàn: Hữu ích nền móng, Tu tiên động lực, Văn Đạo linh hồn, Thiên Cơ dẫn đường; không coi công cụ là thành quả. Tự do người chơi, 7 bước nghệ nhân, bảo lưu tài sản và quyết định.

## 2. Phân loại các công trình, không nâng trạng thái

| Mục | Trạng thái xác định qua hồ sơ | Giới hạn |
|---|---|---|
| GAME_VISION 09/12 / Kim chỉ nam | S1: nghiệm thu và tích hợp | Chỉ tài liệu/định hướng tương ứng. |
| Main M0/M1/M1.5 | S3: hoàn thành kỹ thuật, đã tích hợp Git | Không suy ra trải nghiệm toàn game được duyệt. Kiểm trực tiếp smoke ở mục 3. |
| R4 Ngọc Phong | S2: duyệt **hướng mỹ thuật**, chưa tích hợp | Không phải toàn nhân vật. |
| R5 Kiếm Vận V6 + bước V3 | S3: ứng viên một hướng E | Chưa chứng minh các hướng khác, né/chạy, Windows/người thật; giữ điểm yếu chuyển trụ/hông, tóc/tà, tween. |
| PR47 điều hướng | S3, draft chưa main | Kết quả A/B được ghi, chưa được người này chạy lại. |
| TN1/TN2 Claude PR48 / Quan Mệnh | TN1 bảo lưu, PR draft chưa main; Quan Mệnh S4 | Không nhầm TN1 Claude với TN1 Tự biết sức của Max. Chưa chứng minh lợi ích khác trợ lý thường. |
| Bàn Hôm nay / N8 / PC C.1 / Điểm Xoay R2 / Thủ Xả | S3 cho lát cắt kỹ thuật | Không một bản latest tự hợp nhất tất cả. Nhất Bút R2 còn lỗi giờ tròn đơn theo report. |
| Văn Đạo / Dạ Tu | S4 và từng tác phẩm bảo lưu | Không coi toàn bộ canon. |
| Cầm Tâm / Tinh Luyện | S5, bị phản hồi chưa ổn | Không tự thay nhạc cũ. |
| Xưởng Blender 01 | S3 năng lực cloud cụ thể | Chưa xác minh Blender trên mọi môi trường. |

Các trạng thái trên là **đọc hồ sơ**, không phải tái thẩm định người duyệt. S6 được giữ khi thiếu chứng cứ, chẳng hạn Site live.

## 3. Kiểm chạy thật độc lập

Môi trường Linux Debian 13 (x86_64), Node v24.24.0, TZ hệ thống +07, Chromium HeadlessChrome/156.0.8078.159. Hồ sơ trình duyệt synthetic do official smoke tạo, origin localhost riêng, không nhập save thật.

1. `GIT_TERMINAL_PROMPT=0 git clone https://github.com/phamvanvuong2605/thien-menh.git thien-menh-readonly` thất bại: `fatal: could not read Username for 'https://github.com': terminal prompts disabled`. Connector có quyền đọc không tự cấp Git credential cho shell. Không xin token/mật khẩu.
2. Dùng đúng Library ID được ghi tại VERIFICATION để materialize **Thien-Menh-Main-8b89d65-Dist-Offline.zip**, version 0, file mới trong thư mục độc lập. Tính lại: **24,758,011 bytes; SHA-256 1171485b2a810dbf21590b4feeb0aa7c0f23a8e62a5ecc7041df0d3a8c2b1660**. CRC: 403 entries, không lỗi; kiểm đường dẫn ZIP không tuyệt đối/traversal/symlink, giải nén `fresh-main/`. `sha256sum -c SHA256SUMS.txt`: 402/402; 335/335 hàng DIST_BLOBS.tsv tự tính lại kích thước + SHA-256 + Git blob SHA-1 trùng (so manifest kèm gói, không phải 335 blob API live).
3. `sh Bat-dau-Linux.sh` in OPEN_URL cổng ngẫu nhiên. GET index từ chính launcher, byte-identical dist/index.html. Dừng server sau kiểm. Không cần npm install.
4. Lần đầu `CHROMIUM_PATH=/usr/bin/chromium npm run test:smoke` fail trước browser: wrapper có nhưng `/usr/lib/chromium/chromium` không tồn tại, code 127. Thử official Playwright install vào scratch riêng, CDN trả 403; cloud browser tới localhost từ scratch bị ERR_CONNECTION_REFUSED. Không dùng hồ sơ người thật thay.
5. **Khắc phục không cần root:** từ Debian pool chính thức liệt kê và chọn hai gói trùng version cho Debian 13 amd64, tải/giải nén vào scratch mới; chạy binary trực tiếp (không đổi OS hoặc package repo):
```sh
mkdir -p deb-browser && cd deb-browser
for p in chromium-common chromium-headless-shell; do
  curl -fSL "https://deb.debian.org/debian/pool/main/c/chromium/${p}_156.0.8078.159-1~deb13u1_amd64.deb" -o "$p.deb"
  dpkg-deb -x "$p.deb" extracted
done
extracted/usr/lib/chromium/chromium-headless-shell --version
# Chromium 156.0.8078.159; ldd không có "not found"
cd ../fresh-main
CHROMIUM_PATH="$PWD/../deb-browser/extracted/usr/lib/chromium/chromium-headless-shell" \
SMOKE_TRACE=1 SMOKE_SCREENSHOT_DIR="$PWD/../smoke-screens" npm run test:smoke
```
6. **PASS chính thức**: M0 1366×768, mobile 390×844, 375×667, 320×720; M1 Vòng Ngọn Đèn 1920×1080, 1366×768; M1.5 Ghi giờ 1920×1080 cổng 4176. 0 lỗi; log `independent-smoke.log`. Đây là official CDP script cùng gói main, có tương tác bàn phím, hoàn thành mục tiêu, Thử Kiếm đạo, Dạo Thanh Trúc Lâm, F5, M1/M1.5 trên hồ sơ sạch. 
7. Trực tiếp xem ảnh native mới: `smoke-screens/01-desktop-village.png` 1366×768 thấy Thôn Khởi Nguyên phong cảnh hội họa, nhân vật giả “Lữ khách kiếm thử”, HUD 0/0 và một nút ghi; `03-desktop-trail.png` thấy Thanh Trúc Lâm, biên nhận “Hoàn thành Đọc 10 trang sách · +25 EXP · +6 linh thạch · +8 linh lực”. 12 ảnh mới gồm làng, sân thử, dạo rừng, cài đặt, mobile, chương M1 và reload, M1.5. Hình và luồng thật đã chạy, không phải ảnh dựng.
   
**Chưa thực hiện:** clone full source, npm ci / npm test / check-build full source, Windows hoặc điện thoại vật lý, kiểm Site live, thử tương tác R5 hay Blender, người chơi thật hoặc đánh giá chất lượng mỹ thuật. Không gọi smoke PASS là chất lượng trải nghiệm đã nghiệm thu.

## 4. Hai tài sản lấy từ tài liệu

- **Repo:** dùng manifest/TECHNICAL_ARCHITECTURE để xác định asset `assets/art/actor-0.webp` ở baseline SHA. GitHub connector base64 thực sự trả byte; lưu `repo-actor-0.webp` (70,810 byte), Git blob `88e33119008c04590baf5191e62f3beaa4fb0b59`, SHA-256 `9eeb62be8ede6533864289e33c5492a9984074349c49204c17a94156527f0aa0`. Byte-identical với dist/assets/art/actor-0.webp trong archive. Đã mở xem ảnh: RGBA 346×620, tranh tu sĩ áo xanh, vàng thêu, nền trong. Không tạo lại asset.
- **Ngoài Git / nghiên cứu:** đúng `Thien-Menh-R5-Kiem-Van-Windows.zip` (version 0) theo ASSET_INDEX. Materialize thành công bởi quyền Library hiện tại, tính lại **33,807,442 byte**; SHA-256 **8ac1b45b309ec37854e26f37b1b38a67e89a580ca38ca700e9f5cac6b1f8651d**, 358 ZIP entries, CRC sạch, đường dẫn an toàn, `fresh-r5/`; SHA256SUMS 357/357. README-KIEM-VAN.md/README-R5.md ghi Node24, Windows wrapper, A=R4/B=R5, phím 1 và D/→, một hướng E, hiệu ứng mặc định tắt. Có dist và 3 manifest ảnh nk/r4/r5. Đây không phải main, không chứa toàn nguồn; đã đọc không chạy. Không tự chấp nhận báo cáo 33 damage như kiểm mới.

## 5. Khả năng trao cho AI không có Library; điểm cần sửa sau kiểm

**Có thể tiếp tục** đọc tài liệu và source repo nếu chủ dự án cấp quyền GitHub. Để khởi chạy main trong môi trường không clone được, chủ dự án tải đúng ZIP offline ở Library rồi đính kèm file thực vào phiên đích; AI kiểm tên, bytes, SHA, manifest. Muốn làm kỹ thuật phát triển, cần source clone/ZIP GitHub đúng SHA, không dùng dist thay source. Muốn nghiên cứu R5 hay Blender, nhận riêng đúng gói FULL, không phải PLAY, không tái tạo tài sản từ đầu. Không cần chuyển cả 7.7GB catalog cho mọi AI. Không coi URL Library là public.

- **Nút thắt thực tế:** môi trường sạch thiếu Chrome executable, PATH lại có wrapper hỏng. VERIFICATION yêu cầu browser cài sẵn nhưng chưa có lối phục hồi. Nên thêm kiểm `chromium --version` trước smoke và phương án tải đúng gói OS trên source chính thức vào thư mục riêng như trên; không mặc định CDN Playwright luôn truy cập được.
- R5 README-KIEM-VAN ghi `evidence/verify-r5.py --edges`; gói PLAY thực tế không chứa evidence/ thư mục này. README-R5 giải thích có gói nguồn riêng. Hãy chỉ rõ ngay tại dòng lệnh chứng minh rằng cần FULL; PLAY mở chơi, không đủ tự chạy verify R5. Đây là một điểm dễ làm AI mới hiểu nhầm.
- Một số README nguồn ghi phiên 0.4.1 / hướng dẫn lịch sử; tài liệu kỹ thuật mới làm rõ baseline pin + M0/M1/M1.5. Không có blocker ở thứ tự đọc, nhưng cần tiếp tục giữ mã bất biến và ghi version cùng source.
- Đây là ca độc lập có connector được cấp quyền, không phải chứng minh Claude/Gemini ngoài tài khoản tự mở file. Khi quyền Library không có, việc chủ dự án chuyển bytes vẫn là điều kiện bắt buộc và có thể kiểm được.


## 6. Đính chính đã ghi sau phản biện (Max, 27/12)
Đã bổ sung hướng dẫn phục hồi Chromium từ package Debian đúng phiên bản trong VERIFICATION.md, và lưu ý script R5 nằm trong FULL chứ không phải PLAY tại VERIFICATION.md/ASSET_INDEX.md. Giữ nguyên các ZIP đã lưu, không tự sửa nguồn hoặc main. Kết luận kỹ thuật không đổi. Tệp log độc lập và hai ảnh synthetic native được bảo lưu trong thư mục `independent-evidence/` của hồ sơ portable; không dùng bản lưu của Vương.
