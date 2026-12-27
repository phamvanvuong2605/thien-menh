# Thiên Mệnh — hiện trạng đã xác minh
**Mốc bàn giao:** 27/12/2026 (giờ Việt Nam). **Không thay đổi code runtime/main.** Các dữ kiện dưới đây là ảnh chụp trạng thái, không tự nhận nghiệm thu.

## 1. Mã chính thức và môi trường
- Repository riêng tư: [phamvanvuong2605/thien-menh](https://github.com/phamvanvuong2605/thien-menh).
- Đã đối chiếu trực tiếp GitHub: nhánh mặc định `main` tại [8b89d6596cdd94d33f518175a865b2411b92a057](https://github.com/phamvanvuong2605/thien-menh/commit/8b89d6596cdd94d33f518175a865b2411b92a057), merge PR #46 M1.5 (10/12/2026 16:13 UTC). Compare base SHA ↔ main = identical tại tổng kiểm. Ở nguồn README/PROJECT_STATE, RPG ghi 0.4.1; **main có thêm M0, M1, M1.5**. Không thay main bằng phiên bản 0.4.1 cũ, PR47, PR48 hay một ZIP.
- Bản phát hành Site [Thiên Mệnh – Hành Trình](https://thien-menh-hanh-trinh.bolddragonfly2.chatgpt.site/) có quyền truy cập riêng. Đợt này không xác minh fingerprint của deployment so với main, không đăng nhập/đọc dữ liệu chơi. Mọi báo cáo “bản chính” phải nêu commit; trạng thái Site thực tế **Chưa xác minh được**.
- Snapshot dist đã phục hồi 335 tệp từ GitHub theo SHA blob (mốc kiểm cũ). Đợt này kiểm lại 15 tệp trọng yếu: blob nguồn = blob dist = bản local. Chạy trực tiếp official browser-smoke tại SHA trên Node 24.24.0 / Chromium 156 Linux: M0 desktop 1366 / mobile 390, 375, 320; M1 1920/1366; M1.5 1920 đạt, 0 lỗi. Đây là kiểm kỹ thuật cloud, không Windows vật lý/người thật. Git clone không có credential ở cloud; không thể tuyên bố đã chạy lại toàn bộ npm ci/test/check-build full checkout. Xem [VERIFICATION.md](VERIFICATION.md) và bằng chứng độc lập.

## 2. Nhánh và tình trạng tích hợp
Bản chụp trực tiếp trước khi tạo nhánh bàn giao: 68 nhánh (14 ahead main, 48 diverged, 5 behind, 1 identical); 48 PR #1–48 (7 open draft #36, 38, 39, 41, 44, 47, 48; 6 merge tính cả #1 vào develop; 35 closed unmerged). Một issue điều phối #49 (123 bình luận tại lần đọc), không tự đóng/chuyển trạng thái. Nhánh bàn giao là nhánh mới ngoài con số 68. Danh mục chi tiết commit/SHA và trạng thái **Git** ở [GIT_INVENTORY.md](GIT_INVENTORY.md).
- PR merge vào main: #31 GAME_VISION (đã có nghiệm thu chủ dự án), #37 kim chỉ nam sáng tạo (quyết định chủ dự án được ghi), #43 M0, #45 M1 và #46 M1.5 (**đã tích hợp kỹ thuật**, không suy ra từng trải nghiệm đã được Vương nghiệm thu nếu không có quyết định riêng). #45 có cherry-pick từ #40/#42, vì vậy đóng PR không chứng minh mọi feature không ở main.
- [PR47](https://github.com/phamvanvuong2605/thien-menh/pull/47) draft, head `afba58e`, phục hồi/điều hướng; không main. [PR48](https://github.com/phamvanvuong2605/thien-menh/pull/48) draft, head `7a14d18`, TN1 + TN2; TN1 được bảo lưu, không phải nghiệm thu sản phẩm.
- PR #33 chứa hai câu thoại lò rèn được PR body ghi Vương duyệt 09/12; đọc main `game/relationships.js` không có hai câu đó. Giữ trạng thái “Đã được nghiệm thu nhưng chưa tích hợp” cho **hai câu**, không tự gán cả PR.
- [Chuẩn Nghệ Nhân](https://github.com/phamvanvuong2605/thien-menh/blob/62fe3526a8c2cfe808f254e1a33ea90e87eaca16/CREATIVE_STANDARD.md) nhánh `docs/chuan-nghe-nhan-2026-12-27`: chỉ dẫn chủ dự án ngày 27/12, không main.
- Nhánh riêng của Claude: `claude/cool-cerf-0v58lo` (Nghịch Thiên), `claude/nghich-thien-ii-khai-dao`, `claude/funny-brown-awah53` (Nhân Tướng Thanh Y). Đều ahead main tại snapshot, có hồ sơ nhưng không tự nhận toàn bộ đã được duyệt. Không sửa, dừng, tái giao. Chi tiết ở nghiên cứu.

## 3. Phân biệt 6 trạng thái
Áp dụng cho từng công trình hoặc phạm vi cụ thể, không cho cả repo bằng một nhãn:
1. **Đã được Vương nghiệm thu và tích hợp**: có quyết định chủ dự án và tích hợp được kiểm tra.
2. **Đã được nghiệm thu nhưng chưa tích hợp**: có quyết định đúng phạm vi nhưng chưa vào main. Ví dụ *định hướng mỹ thuật* R4; không bao gồm toàn bộ nhân vật.
3. **Đã hoàn thành kỹ thuật nhưng chưa nghiệm thu**: có kết quả triển khai/thử kỹ thuật, chưa có quyết định nghiệm thu. Nếu chỉ một phần hoạt động, ghi rõ giới hạn.
4. **Đang nghiên cứu**: có tài liệu/việc đang thực hiện, chưa đủ đầu ra để xếp 3.
5. **Tạm dừng hoặc bị loại bỏ**: có quyết định ngừng/loại/bảo lưu như bản không đạt. Bảo lưu không xóa.
6. **Chưa xác minh được**: thiếu nguồn, chứng cứ, quyền hoặc mốc trạng thái.
“Đã merge”, “có file” và “test pass” là **thuộc tính chứng cứ riêng**, không tự kích hoạt 1 hoặc 2.

## 4. Bản thử / tài sản then chốt (không main)
- PC N8/Chấp Mệnh, Cửa Cơ, Hành Trình, Điểm Xoay R2, TX/TN, C.1, Nhất Bút R2. Chủ dự án ưu tiên giảm thời gian nhập/cảm nhận hữu ích. Đây là các gói nghiên cứu có đầu vào phiên bản khác nhau, không một bản “latest” ghép tất cả. Nhất Bút R2 đã sửa khoảng giờ nhưng Codex báo lỗi giờ tròn đơn ở #49; chưa có kết quả sửa/duyệt.
- R4 Ngọc Phong: nghiệm thu **hướng mỹ thuật** theo chủ dự án trực tiếp 27/12 13:07 VN; chưa tích hợp và chưa duyệt toàn nhân vật. R5 Kiếm Vận V6 + bộ pháp V3: bản chơi một hướng E, so A=R4 và B=R5 tại cùng sân, 3 hit / 33 damage, vào/nhả phím, xuất kiếm, ngắt hoặc nối đòn muộn; độc lập Chromium và phục hồi gói. Vẫn còn mềm nét tween, xoay hông/chân I/II, tóc/tà; chưa Windows/thực tế người chơi. [Bằng chứng #49](https://github.com/phamvanvuong2605/thien-menh/issues/49#issuecomment-8113783380).
- Xưởng Blender 01: thử thực tế 4.3.2 Linux background/bpy, Quy Đăng GLB nhập/chỉnh/material/rig/animation/render, xuất và nhập lại, gói phục hồi. Kiểm chứng trên cloud của Max/Astra, không mọi AI/Windows; chưa tiêu Meshy mới. Chủ dự án yêu cầu chỉ xác nhận năng lực khi chạy thật, kết quả này giới hạn đúng môi trường.
- Cầm Tâm/Tinh Luyện 27/12 bị phản hồi chưa ổn, không dùng làm nhạc thay thế. Bốn bản nhạc cũ là bản gốc bảo lưu, trạng thái sử dụng phải kiểm riêng.

## 5. Cổng tiếp nhận
Đọc [START_HERE.md](START_HERE.md), [PROJECT_VISION.md](PROJECT_VISION.md), [RESEARCH_INDEX.md](RESEARCH_INDEX.md), [ASSET_INDEX.md](ASSET_INDEX.md), [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md), [UNFINISHED_WORK.md](UNFINISHED_WORK.md), [LESSONS_LEARNED.md](LESSONS_LEARNED.md), [VERIFICATION.md](VERIFICATION.md). Đối chiếu file/nguồn thật, không cần lịch sử chat. Ai mới phải báo rõ phần tự chạy và phần chỉ có báo cáo. Nếu nhìn thấy nhánh mới hơn sau mốc này, cập nhật snapshot, không tự thay trạng thái.

## 6. Kết quả kiểm định tiếp nhận độc lập
AI ngữ cảnh mới đã bắt đầu chỉ từ START_HERE trên nhánh bàn giao, xác định đúng main & phân loại nghiên cứu, nhận ZIP main và R5 PLAY từ Library theo chính danh mục, kiểm kích thước/hash/CRC, xác minh byte của asset repo so với dist. Main offline khởi chạy, smoke M0/M1/M1.5 PASS 0 lỗi trên Chromium Linux sau khi phục hồi dependency trong scratch. Hai thiếu sót phát hiện (Chromium wrapper hỏng; script verify R5 nằm FULL, không phải PLAY) đã đính chính trong VERIFICATION/ASSET_INDEX. AI này có connector được cấp quyền; đối với AI ngoài tài khoản, cần chủ dự án chuyển đúng bytes và cấp quyền repo. Chưa clone source authenticated shell, chưa Windows vật lý, chưa xác minh Site hoặc cảm nhận người chơi. Xem [INDEPENDENT_ONBOARDING.md](INDEPENDENT_ONBOARDING.md).
