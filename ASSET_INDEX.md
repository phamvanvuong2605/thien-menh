# ASSET_INDEX — Kho tài sản Thiên Mệnh · 27/12/2026

> Bản kiểm kê bàn giao, không phải phê duyệt sản phẩm hoặc giấy phép phát hành. Nguồn tiếp nhận chính: repository `phamvanvuong2605/thien-menh` (xem GIT_INVENTORY.md/TECHNICAL_ARCHITECTURE.md) + các gói nguồn đã lưu ngoài Git. Không trộn tài sản thử nghiệm vào main.

## 1. Phạm vi và mức xác minh

Đã duyệt phân trang **6 trang metadata, 1.129 bản ghi Library**, trong khoảng từ 01/11 đến 27/12/2026 (lọc truy vấn từ 01/10). Chỉ đưa **426 tài liệu/tệp nhận diện theo tên và phạm vi Thiên Mệnh** vào catalog từ đợt rà soát; bổ sung 2 checkpoint mới trong lượt bàn giao. [ASSET_CATALOG.tsv](ASSET_CATALOG.tsv) có **428 mục**, tổng 7.721.029.959 byte theo metadata và lưu mới, **gồm cả bản trùng, bản cũ và dẫn xuất**, không phải dung lượng duy nhất. Giữ các mục phiên bản có tên/ID khác dù giống kích cỡ, không tự coi chúng byte-identical. Tên chung như image(…), screenshot, index.html, dist.zip, hoặc nguồn ảnh tham khảo người dùng không được suy đoán là tài sản sản xuất và không đưa vào catalog. Tệp có thể tồn tại ở phiên AI khác hoặc tài khoản/nhánh chưa truy cập; không gọi 428 là "toàn bộ tài sản hiện có". Tài sản trong ZIP tính theo container; không nhân số tệp nội bộ thành thành quả mới.

| Nhóm tệp (không phải số công trình) | Số mục |
|---|---:|
| Âm thanh | 41 |
| Art Lab 01 / TD1 / Quy Lão | 39 |
| ASTRA / Thần Hình | 29 |
| Bạch Cốt / Cốt Đài / Giáp Cốt | 27 |
| Chấp Mệnh / Vọng / Quan Mệnh | 36 |
| Claude / GR01–02 / GP01 | 8 |
| Hội Nguyên 01–06 / lò rèn | 36 |
| Nhân Kiếm / nhân tượng | 24 |
| Thần Vận / Tàng Vũ | 6 |
| Thiên Cơ / PC / Codex | 66 |
| Tổng kiểm / game / nghiên cứu | 16 |
| Tư liệu nghiên cứu liên quan | 2 |
| Văn Đạo / Dạ Tu / S8s | 77 |
| Widget Nhật Khắc / Android | 18 |
| Xưởng Blender | 3 |

**Chú giải bằng chứng trong TSV:**
- `L`: metadata Library kiểm tra trực tiếp ngày 27/12, gồm tên, Library ID, file ID, version, size, ngày tạo, MIME, URL mở dành cho chủ sở hữu. Chưa tải/mở nhị phân trong lượt tổng kiểm.
- `L+H-ID`: có bản trên môi trường nghiên cứu với Library ID gắn xattr khớp, SHA-256 tính lại trên byte bản đó (18 mục); không tuyên bố re-download phiên Library hôm nay.
- `L+H-tên/kích cỡ`: có bản cục bộ trùng tên+kích cỡ, SHA-256 tính lại (28 mục). Không đủ để xác nhận byte trong Library giống tuyệt đối; khi chuyển file phải đối chiếu hash. Tổng 46 mục có hash thực; 20 ZIP liên kết trong danh mục có CRC pass và số entry xác minh được ngay lần này. Không khẳng định chương trình bên trong đã được chạy lại trong lượt tổng kiểm chỉ vì CRC.
- Mốc nghiệm thu theo RESEARCH_INDEX.md/CURRENT_STATE.md; trạng thái trước đây chỉ ghi nhãn báo cáo khi không trực tiếp thấy phê duyệt. Không "nâng" `L` thành đã nghiệm thu. Phải kiểm nguồn gốc, giấy phép, quyền phát hành trước khi tái phân phối. ID Library không cấp quyền truy cập.

**Tra cứu nhanh:** mở TSV bằng trình đọc văn bản, bảng tính (UTF-8, tab-separated); lọc `group`, `name`; lưu filename, version, bytes, sha256_local và owner_link. Nếu không có hash, cần ghi hash nguồn ngay khi chủ dự án tải đúng version. Các liên kết là **owner-only, không phải URL tải trực tiếp công cộng**.

## 2. Lộ trình nhận tài sản khi có AI mới

### 2.1. Ưu tiên ít tài sản, đủ phục hồi

| Tài liệu/gói | Byte | Bằng chứng |
|---|---:|---|
| [Thien-Menh-Nhat-But-R2-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-4fc53c75266481918e8051497c71a39b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 51,917,956 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-C1-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-0a37cfa0611c819190872dbb56420c5c_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 49,884,459 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Hop-nhat-26-12-2026-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-74ba18358b5081919800d0617ebe1a7b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 45,600,707 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-R5-Kiem-Van-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-1421443d2920819195caf41eb0d736e7_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 33,807,442 | L+H-ID + CRC |
| [Thien-Menh-R5-Kiem-Van-Ho-So-Nguon.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2c5657ba70708191af91b4de24ebad4d_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 97,218,844 | L+H-ID + CRC |
| [Thien-Menh-Nhan-Kiem-R4-NGOC-PHONG-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-21b8bbfb19908191aeb09e27bf0eaa2f_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 66,359,456 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Xuong-Blender-01.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-5a2b845fd4b881918a4342243f5772e4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 38,282,341 | L+H-tên/kích cỡ + CRC |
| [THIEN_MENH_DIGITAL_ASSET_MASTER.md](https://chatgpt.com/library?file_id=libfile_4d850cc605ec8191b7317f561ccb5bad&account_id=personal) | 32,689 | L |
| [Thien-Menh-Claude-Tri-Nhan-Kien-Menh-Ho-so.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-851a03c1b6688191955f1d3a138b7e65_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 89,174 | L |

- **Đối chứng sản phẩm chính:** lấy phần Git đã pin. Gói main offline mới đã khôi phục dist 335/335 Git blob tại commit 8b89d65, CRC và smoke thử thật trong tổng kiểm; đây chỉ là dist, repo vẫn là nguồn mã ưu tiên. chỉ dùng gói PC hợp nhất/Nhất Bút R2/C.1 cho nghiên cứu so sánh độc lập, không gọi chúng là main. Phục hồi source/PLAY vào hai thư mục riêng.
- **Mỹ thuật Nhân Kiếm:** R4 là định hướng mỹ thuật được Vương duyệt; giữ R4 nguyên gốc. R5 V6 kiếm pháp + V3 bộ pháp có một hướng E và là ứng viên xem xét; chưa xác lập là cả nhân vật. Gói PLAY R5 bắt đầu `Bat-dau-Nhan-Kiem.cmd`; FULL bắt đầu `Bat-dau-Kiem-Van.cmd` hoặc `r5/PLAY/Bat-dau-Nhan-Kiem.cmd`; Node.js 24, local HTTP loopback, không cần npm/Blender để chơi. Xem `README-R5.md`, `r5/review/INDEPENDENT-REVIEW.md` để hiểu giới hạn. Windows vật lý chưa xác minh theo hồ sơ. Tài sản gốc và script nằm FULL, không chỉ clip. **Lưu ý kiểm định độc lập 27/12:** PLAY ZIP thực tế không chứa thư mục evidence dù README-KIEM-VAN có nhắc verify-r5.py --edges; muốn chạy kiểm định script phải nhận đúng FULL ZIP, vào `r5/PLAY` rồi chạy `python evidence/verify-r5.py --edges` (Python/Playwright/Chromium đã cài, đặt CHROMIUM_PATH). PLAY chỉ để tương tác trực tiếp, không tự khẳng định có script.
- **Xưởng Blender:** khôi phục gói 01, `README-VI.md`, `check-cloud.sh`, `run-cloud.sh`, `verify-cloud.sh`; nhập lại GLB từ đầu vào tách biệt; kiểm ảnh/JSON. Không phải setup hạ tầng chung đã kiểm chứng trên mọi AI.

**Kho main offline mới:** [Thien-Menh-Main-8b89d65-Dist-Offline.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-c6c47e1994688191a3bbe5aab9438ded_729ed21f5c488191bbd1ee9f53903623&account_id=personal) — 24,758,011 byte, SHA-256 `1171485b2a810dbf21590b4feeb0aa7c0f23a8e62a5ecc7041df0d3a8c2b1660`, 403 entry CRC pass; kiểm lại hash trực tiếp trong tổng kiểm, Library ID khớp. Không thay cho source repository.

### 2.2. Phương thức chuyển giao cho Claude, Gemini, Codex (không dùng lịch sử chat)

1. AI có quyền truy cập repository: clone nhánh bàn giao và đọc START_HERE, không merge/sửa main. Tải tài sản nhỏ vốn có trong Git từ commit pin. Với tài sản ngoài Git, lấy đúng dòng TSV, không đoán theo tên.
2. AI/Work có quyền Library hợp lệ: dùng chính Library connector để lấy version tương ứng theo ID; kiểm metadata hiện tại với version bằng ID. Nếu không có quyền, **không yêu cầu mật khẩu, token, cookie hoặc đường dẫn chuyển tạm có chữ ký**. Không mặc định đọc được Library.
3. Vương hoặc AI có quyền hợp lệ tải xuống file qua liên kết owner-only, kiểm size, hash; sau đó **Vương tải tệp nguyên vẹn lên phiên Claude/Gemini/Codex được chọn** hoặc đưa lên kho tệp riêng/người nhận đã được cấp quyền. Gói lớn chia theo phạm vi module; nếu cần kho chung hoặc tài sản Git LFS, phải có quyền, quota và quyết định riêng. Không phát tán liên kết công cộng, tự mua storage hoặc LFS.
4. Cả bên gửi/nhận ghi filename, version, số byte, SHA-256. Linux: `sha256sum filename.zip`, Windows: `Get-FileHash -Algorithm SHA256 'filename.zip'`. So với cột `sha256_local` hoặc hash nguồn do người gửi khai. Xem nội dung ZIP bằng `python -m zipfile -l filename.zip`; CRC bằng `python -m zipfile -t filename.zip`. Kiểm an toàn đường dẫn zip trước khi giải nén. Nếu khác hash/size, dừng và lấy lại đúng version, không thay thế tùy tiện.
5. Mở thư mục mới, đối chiếu `SHA256SUMS.txt` hoặc manifest tương ứng trước khi thực thi. Quy trình thử theo VERIFICATION.md, dùng hồ sơ trình duyệt mới, dữ liệu giả, localhost cổng riêng, không dùng dữ liệu cá nhân/tài khoản thật. Ghi lại bằng chứng mới (môi trường, phiên bản, SHA, input, output, lỗi và giới hạn). Không dùng "pass" để thay thế thẩm định mỹ thuật/nhân-văn.
6. Nếu chưa nhận được file ngoài Git, AI vẫn có thể đọc mã nguồn và chạy đối chứng từ Git. Trong log bàn giao ghi rõ file nào còn thiếu quyền và ảnh hưởng đến kiểm định nào. Không làm giả tài sản thay thế, không yêu cầu chủ dự án kể lại lịch sử.

### 2.3. Hash thực của tài sản lớn quan trọng

Các SHA dưới đây tính lại từ bản file hiện có; phân biệt `H-ID` và khớp tên+kích cỡ ở bảng trên/TSV. Không phải hash tự suy ra từ metadata.

| File | SHA-256 | ZIP entries / CRC |
|---|---|---|
| `Thien-Menh-Xuong-Blender-01.zip` | `ecc0335458279f3889baeab453f5ee43fd9774665f03828ad53e250bac781972` | 50 / pass |
| `Thien-Menh-PC-23-12-Ho-So.zip` | `f9b8150b65a99d5c60d18c649d9a891fcc6a5556b7a8a4123fcc26ce165e4d4d` | 41 / pass |
| `Thien-Menh-Nhan-Kiem-C2-PHONG-THU-Windows.zip` | `e8ea734d8d583c64629d28abc55b017f1e4f9e3924d9385866eb560bce724395` | 346 / pass |
| `Thien-Menh-Nhan-Kiem-HO-SO-NGHIEN-CUU.zip` | `18fedf720d380ae820fbf36b0e26bf806a538a99975174e061a3d37d81e5d703` | 459 / pass |
| `Thien-Menh-Nhan-Kiem-R4-NGOC-PHONG-Windows.zip` | `ede668810676715ad9c4dc476d53aad2ffce79be946d974527aba25d2088292d` | 431 / pass |
| `Thien-Menh-Nhan-Kiem-R3-HO-SO-CHUYEN-DONG-Windows.zip` | `fc6a8126392e7426c3e382373af118afeb40ae3bd66870f3ab2ad705f59d2fbe` | 805 / pass |
| `Thien-Menh-R5-Kiem-Van-Windows.zip` | `8ac1b45b309ec37854e26f37b1b38a67e89a580ca38ca700e9f5cac6b1f8651d` | 358 / pass |
| `Thien-Menh-R5-Kiem-Van-Ho-So-Nguon.zip` | `5f846b7bf0cbc1f3298977557081fff5e6a6fa1848bc0207fef86d0c6a54b25b` | 472 / pass |
| `Thien-Menh-03.1-Thang-Hoa-HO-SO(1).zip` | `cf42379407ae7bbdffa71034421356015ebd46ff6128cb4fbaaf523f974d4972` | 162 / pass |
| `Thien-Menh-Nhan-Tuong-Thanh-Y-Asset-Pack-01.zip` | `4ae6b3451e991d52831c698ea448d7a6e3f0e797f55fcec9f11c7bd36c6f1218` | 6 / pass |
| `Thien-Menh-Cam-Tam-Source.zip` | `f96d3ba31165d0db51fc11494e3fa91b2ed98ed84b3b1350ffa7318f26f14c77` | 5 / pass |
| `Thien-Menh-Cam-Tam-Tinh-Luyen-Source.zip` | `bbc212f8397d42ff6120c4e8b75b36e57853272306d2a3a03a27753d9a13a569` | 8 / pass |
| `Thien-Menh-Hop-nhat-26-12-2026-PC-Windows.zip` | `c47f8e51e34dbdf263a8b1ccda71124058f2f59669593513721fc0f4af3c63b8` | 662 / pass |
| `Thien-Menh-Xem-Thu-Viec-Chua-Xep-Ngay-PC-Windows.zip` | `a964fd2344e99d6c1dda06700989d33e135eb8e5cffb30771022f60cb1a1aa87` | 616 / pass |
| `Thien-Menh-Nhat-But-PC-Windows.zip` | `31bd179f052ca15b37e79886bab47979c6ad7c7a855d27c090ac27205ee0ee3b` | 636 / pass |
| `Thien-Menh-C1-PC-Windows.zip` | `f1c13346e1dc5591158058194ec1dd32fb199af84cdab7cacb70b77e420f19fe` | 631 / pass |
| `Thien-Menh-Nhat-But-R2-PC-Windows.zip` | `facd40eb490d9493f543a862321879f8c55ce00169b1b70444dd523c4e31de18` | 642 / pass |
| `Thien-Menh-Hoi-Nguyen-01.1-Play-A-B.zip` | `5cb288379df5f1127fbeade3fa876be2d9d93e2aaaaec4a7c97cce271f935eaa` | 360 / pass |
| `Quy-Dang.glb` | `e7181744f5bb667edcb0c3d86e51d8b19a9b650adb529468281c9fc320ab2198` | GLB, không áp dụng ZIP |
| `Thanh-Van-R4-Cha-Master.png` | `f2a1923613bb5a6ab7b8bfbc1ea1ddad33f2a00b59e5a5349c3d1250c7c33d5f` | PNG |
| `Thien-Menh-Main-8b89d65-Dist-Offline.zip` | `1171485b2a810dbf21590b4feeb0aa7c0f23a8e62a5ecc7041df0d3a8c2b1660` | 403 / pass |
| `Thien-Menh-R4-R5-Bao-Luu-Phuong-An-Loai-2026-12-27.zip` | `926ba9747983e9ed50b472811eb19beb2e44ed8a88c35b5a477ac526b6a8fa05` | 68 / pass |

## 3. Bản đồ nguồn nghệ thuật, mô hình, công cụ và ứng viên loại

### 3.1 ASTRA 01–07, Thần Hình, Thần Vận

ASTRA 01 Thiên Cảnh — Vách Thợ và 02 Đại Thiên Địa — Bến Triều Thiên: lấy nguồn từ nhánh ASTRA độc lập khi có; Vách Thợ có đường dẫn Git đã ghi nhận [design/research/astra01-thien-canh/Vach-Tho.html tại 81574e8](https://github.com/phamvanvuong2605/thien-menh/blob/81574e881db675014e6615bb96810c3fa4cb67bb/design/research/astra01-thien-canh/Vach-Tho.html) (đường dẫn tham chiếu lịch sử, kiểm Git inventory để xác nhận). Bến Triều Thiên có HTML Library; chưa xác định gói ZIP ASTRA 01/02 trong Library theo tên nhận diện. ASTRA 03 Hồ Lưu Ảnh, 04 Tằm Vân Nhai, 05 Thiên Công, 06 Hóa Sinh, 06.1 Thần Hình, 07 Quy Đăng giữ tách riêng. Hồ Lưu Ảnh và Tằm Vân Nhai có tiềm năng cơ chế/thế giới, chưa coi đã vào main. Tàng Vũ là Thần Vận riêng, không gán nhầm thành Astra.

| Gói hoặc trải nghiệm | Byte | Bằng chứng |
|---|---:|---|
| [Ben-Trieu-Thien.html](https://chatgpt.com/library?file_id=libfile_fde3_f-cf8abf32dadc819187d84695798b5b9b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 4,139,230 | L |
| [Astra03.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-5e8aa6579cc081919679c54eff6692a3_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 2,802,975 | L |
| [Ho-Luu-Anh.html](https://chatgpt.com/library?file_id=libfile_fde3_f-368357402e74819180aeea40709a5124_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 3,779,413 | L |
| [Astra04.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-694f88d939088191956c3b95b6ce86ee_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 379,273 | L |
| [Tam-Van-Nhai.html](https://chatgpt.com/library?file_id=libfile_fde3_f-369e5101d6c881918c7524d074b5fedb_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 509,902 | L |
| [Astra05.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b65e9b5faad88191a022b7b2dae2e8a8_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 62,055,038 | L |
| [Thien-Cong.html](https://chatgpt.com/library?file_id=libfile_fde3_f-fe936bbc1d8c8191b0549e5f3b85d636_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 11,248,076 | L |
| [Astra06.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-222e0b51bec481918f5a0def7e4cca25_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 28,185,684 | L |
| [Hoa-Sinh.html](https://chatgpt.com/library?file_id=libfile_fde3_f-fbdcbd67fd3081919508866dcda06080_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 11,265,497 | L |
| [Astra061.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-caa7c9e026988191a3a1db24a8398848_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 56,929,447 | L |
| [Than-Hinh.html](https://chatgpt.com/library?file_id=libfile_fde3_f-0397118789f8819184cf18d03ba4664e_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 21,573,279 | L |
| [Than-Hinh-Play.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-40f5a0d14048819191d5add16b1cafbc_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 15,845,273 | L |
| [Astra07.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-dc65a71fcc48819189a6d47f80d17604_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 11,561,264 | L |
| [Quy-Dang.glb](https://chatgpt.com/library?file_id=libfile_fde3_f-62bb5c7fd9b88191818a995879ee2337_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 8,911,184 | L+H-tên/kích cỡ |
| [Quy-Dang.html](https://chatgpt.com/library?file_id=libfile_fde3_f-adae43fe43dc819188f6d4abb3a060e0_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 15,555,181 | L |
| [Than-Van-Tang-Vu-source.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-e812af5f3aec81919fbefdf687a5b500_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 3,368,507 | L |
| [Tang-Vu.html](https://chatgpt.com/library?file_id=libfile_fde3_f-3edd00faf88c8191a53a4d5eff663987_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 459,082 | L |

Các ảnh môi trường và concept rõ tên có trong TSV. Không tự mở rộng hướng hoặc dùng bản STL/GLB/proxy chưa duyệt làm chuẩn hình cuối. `Thần Hình` nghiên cứu sprite/động tác, `Quy Đăng` thử 3D, `Tàng Vũ` kỳ vật 2.5D. Hành trình học được: mô hình số không tự bảo đảm hội họa, ưu tiên tài sản được duyệt và kết quả thấy trong game.

### 3.2 Hội Nguyên 03/03.1 và Meshy — giữ master, không gọi regenerate

| Pack | Byte | Bằng chứng |
|---|---:|---|
| [Hoi-Nguyen-03-Meshy-Masters.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-7494d54d26588191a30ceb0d0922d311_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 84,166,200 | L |
| [Thang-Hoa-Masters-7.5-Original.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2079a1d248dc81918d81b65c3c21ba81_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 58,359,566 | L |
| [Thang-Hoa-Masters-T2.5.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-20e790f1bb9481918f8a9f34fc0464c4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 57,210,868 | L |
| [Thang-Hoa-Masters-Hoa-Canh-va-Hieu-Chinh.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-8fceb990b0fc8191969bdd1508fef046_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 57,227,960 | L |
| [Thien-Menh-03.1-Thang-Hoa-HO-SO(1).zip](https://chatgpt.com/library?file_id=libfile_fde3_f-c84276ffaa748191baa13000c1c7cb1d_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 19,038,735 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Hoi-Nguyen-03-Ho-So.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-00460f5ff2fc8191a428519454751010_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 14,960,511 | L |
| [Thien-Menh-Hoi-Nguyen-03-Pha-Gioi.html](https://chatgpt.com/library?file_id=libfile_fde3_f-7ba886dbb9b08191830ab48d4e9598da_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 18,888,380 | L |
| [Thien-Menh-03.1-Thang-Hoa-PLAY.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-d62accf7bfb881918cdedae527baf18b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 16,258,523 | L |

**Kiểm tra cấu trúc trực tiếp** ZIP Thăng Hoa HO-SO(1): các tệp GLB `Hoi-Nguyen-03.1/assets/Cau-Tram-Van-clean.glb`, `Den-Da.glb`, `Mai-Hien.glb`, `Thanh-Van-TH-runtime.glb`, `Thanh-Van-runtime.glb`, `Van-Thach.glb`; có `README.txt` và `credit-ledger.json`, `SHA256.json`. Ledger lịch sử được đọc từ pack đã giải nén, ghi mốc xác minh 15/12/2026 13:47 ICT: **183/300 credit ngân sách Hội Nguyên 03/03.1**, 19 thao tác, 117 chưa dùng theo thiết kế dự án thời đó. Đây là dữ liệu chi phí riêng công trình trong báo cáo lịch sử, không phải số dư khả dụng hôm nay. Mốc 44 credit ở giai đoạn đầu không phải tổng chung. Không tiết lộ số dư/tài khoản hay thông tin đăng nhập, không truy cập/generate task trả phí trong lượt tổng kiểm.

Giữ cả bản multiview 7.5, T2.5 alt, rig bị lỗi trọng số tay/chân, stance/idle thử Vân Tĩnh và ID243 làm đối chứng. Không vứt master texture/PBR, source trước clean, bản rig và guide. Không kết luận Meshy đã đạt khí chất Thanh Vân chỉ từ thông số topology. Các gói 7.5/T2.5/master chưa giải nén lại hôm nay (chỉ metadata); tệp runtime và credit ledger xác định từ pack 03.1 được CRC check.

### 3.3 Nhân Kiếm Hợp Nhất R3–R5 và Thanh Y

| Gói hoặc bằng chứng | Byte | Mức |
|---|---:|---|
| [Thien-Menh-Nhan-Tuong-Thanh-Y-Asset-Pack-01.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-c04462a636f08191a21d278cc72caf90_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 5,680,982 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Nhan-Kiem-C2-PHONG-THU-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-7844f86ca15481918b8b856e05466319_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 27,504,946 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Nhan-Kiem-HO-SO-NGHIEN-CUU.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-fedb6d5355b88191b3177225a24ab69f_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 122,573,184 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Nhan-Kiem-R3-HO-SO-CHUYEN-DONG-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-7f49310eda448191b6b3f8ce9f9ac9ec_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 120,975,550 | L+H-tên/kích cỡ + CRC |
| [Thanh-Van-R4-Cha-Master.png](https://chatgpt.com/library?file_id=libfile_fde3_f-0e54322c15f08191bc5803e0eb3baafc_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 1,558,208 | L+H-tên/kích cỡ |
| [Thien-Menh-Nhan-Kiem-R4-NGOC-PHONG-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-21b8bbfb19908191aeb09e27bf0eaa2f_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 66,359,456 | L+H-tên/kích cỡ + CRC |
| [R4-v2-AB-native.mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-dd706c054a28819180f56fcdd7d37920_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 542,840 | L+H-tên/kích cỡ |
| [Thien-Menh-R5-Kiem-Van-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-1421443d2920819195caf41eb0d736e7_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 33,807,442 | L+H-ID + CRC |
| [Thien-Menh-R5-Kiem-Van-Ho-So-Nguon.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2c5657ba70708191af91b4de24ebad4d_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 97,218,844 | L+H-ID + CRC |
| [R5-AB-actual-native.mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-f2ef7198bf2c8191851ba31a11fd2a85_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 441,664 | L+H-ID |
| [R5-approach-actual-native.mp4](https://chatgpt.com/library?file_id=libfile_fde3_f-869bad8c80b4819190e7ea05a02a4afe_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 369,328 | L+H-ID |

- Thanh Y pack đã mở được cấu trúc 6 entry; README thực tế: 4 pose idle + 6 hướng chạy SE tham chiếu, anchor ước lượng; chưa rig, chưa nghiệm thu, chưa vào Thiên Mệnh. Không nhập atlas vào main vì có PNG alpha.
- C2 phòng thử Windows và FULL bảo lưu nguồn B2D, C1/C2, motion, Blender nghiên cứu (lồng ZIP), code và bằng chứng. C2 lưỡi/nhiều hướng/gait chưa tốt. R3 nguồn `r3/gait/output/R3-Chan-Tru.blend`, `r3/gait/output/R3-idle-static.blend`, file chạm bia, hai lab gait/heavy. R3 mỹ thuật không đạt, chưa duyệt; giữ dữ liệu chân trụ/pose/heavy cố định.
- R4 Ngọc Phong: `RIG/output/R4-Three-Strikes-Guide.blend`, `ASSET/R4-Ngoc-Phong-Ho-So-Tranh.zip` gồm nguồn và guide, `PLAY`, `EVIDENCE`. Đây là hướng mỹ thuật Vương duyệt (13:07 ngày 27/12), không đồng nghĩa toàn nhân vật đã vào main. Tài sản tranh master duy trì pixel gốc.
- R5 FULL: `r5/motion/output/R5-Kiem-Van.blend`, `r5/motion/alt/output/R5-Kiem-Van.blend`, `r3/gait/output/R3-idle-static.blend`, guide JSON, `r5/art/build.py`, `r5/art/landmarks.py`, `r5/steps/build-safe.py`, nguồn tranh, code PLAY. Blender 4.3.2, Python Pillow/NumPy/SciPy trên workflow art. Không tái tạo nguồn bằng sinh ảnh mới nếu chưa có quyền. Giữ ứng viên V6 kiếm + V3 bộ, V1/V2/V3/V4/V5 có giá trị đối chứng trong hồ sơ nghiên cứu/bản archive; không khẳng định FULL chứa mọi intermediate bị bỏ (hãy đối chiếu manifest). R5 chưa nghiệm thu cả nhân vật hoặc mở rộng góc. Clip R5 quay Canvas native, không phải footage mô phỏng pose.
- **Checkpoint phiên bản bị loại vừa bảo lưu:** [Thien-Menh-R4-R5-Bao-Luu-Phuong-An-Loai-2026-12-27.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-92dc8c87165081919085bb756c08e65c_729ed21f5c488191bbd1ee9f53903623&account_id=personal), 37,998,149 byte, SHA-256 `926ba9747983e9ed50b472811eb19beb2e44ed8a88c35b5a477ac526b6a8fa05`, 68 entry CRC pass. 108 logical files gồm 66 object SHA mới, 16 tham chiếu byte đã có trong hai gói cuối R4/R5, còn lại lặp nội bộ dùng chung object. Có guide R4 output-v1 .blend và script, atlas/manifest/bảng proof R5 v1–v5, bước V1 bị lỗi giày, bước V2 nâng gối cao, các bảng landmark/chẩn đoán. `MANIFEST.json` kiểm tất cả object và reference: hash, bytes, path tương đối. Không chứa bản lưu người dùng/ảnh tham khảo riêng, không chép lại binary của gói cuối. Khôi phục cần cả hai gói R4/R5 đã nêu. Đây không phải sandbox chạy đủ mọi phiên hoặc bản nghiệm thu. Tệp đã lưu Library, **không cần cloud scratch tồn tại**.
- Nguồn R3/R4/R5 riêng có manifest và script tái dựng để không phụ thuộc phiên trước. Không đưa các ảnh tham khảo người dùng vào mới Git, không tự chia sẻ ngoài chủ dự án.

### 3.4 Xưởng Blender 01 · Quy Đăng

Gói [Thien-Menh-Xuong-Blender-01.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-5a2b845fd4b881918a4342243f5772e4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) có 50 entry và CRC pass trực tiếp. `input/Quy-Dang.glb` bảo lưu nguồn; `output/Quy-Dang-Linh-Dang.blend` đã pack textures, `output/Quy-Dang-Linh-Dang.glb` có vật liệu/skin/action, 3 ảnh render và 25 frame nguồn, `scripts/inspect_asset.py` + `craft_quy_dang.py`, `check-cloud.sh`, `run-cloud.sh`, `verify-cloud.sh`, hướng dẫn `run-windows.ps1`. README và hồ sơ độc lập ghi Blender 4.3.2, render Cycles CPU, 28.234 triangles, 3 texture 2K, bone Body/Head gật đầu, shell tĩnh. Chưa rig chân/IK hoặc thử Windows vật lý; môi trường có thể biến mất giữa phiên. Khôi phục từ gói, không coi scratch hay phiên chạy của AI là kho lưu trữ lâu dài. Không cần thêm Meshy credit.

### 3.5 Tài sản nghệ thuật đời đầu: TD1 / Quy Lão / Cốt Đài / Nhật Khắc

| Gói | Byte | Mức |
|---|---:|---|
| [THIEN_MENH_DIGITAL_ASSET_MASTER.md](https://chatgpt.com/library?file_id=libfile_4d850cc605ec8191b7317f561ccb5bad&account_id=personal) | 32,689 | L |
| [THIEN_MENH_TD1_ASSET_MASTER_v0.1.zip](https://chatgpt.com/library?file_id=libfile_74588448358481919f37ad72685412de&account_id=personal) | 2,616,739 | L |
| [THIEN-MENH_ART-LAB-01_BAN-GIAO.zip](https://chatgpt.com/library?file_id=libfile_955dd7cc9c6081918b496956b9109c38&account_id=personal) | 36,861,016 | L |
| [Cai-dat-Thien-Menh-Nhat-Khac-B4.apk](https://chatgpt.com/library?file_id=libfile_5283a4d6dd6881918ee4327a3a51a68d&account_id=personal) | 24,621,011 | L |
| [Cai-dat-Thien-Menh-Nhat-Khac-B3.apk](https://chatgpt.com/library?file_id=libfile_bdecfb54cc708191affe5ef0d00cf30e&account_id=personal) | 24,829,755 | L |
| [Cai-dat-Thien-Menh-Widget-Android-B2.apk](https://chatgpt.com/library?file_id=libfile_e8beb40c737c8191978090bbb965a963&account_id=personal) | 24,616,279 | L |

Đọc trực tiếp TD1 Asset Master v0.1 07/12: hướng Tiểu Duyên/Vô Danh Lão Nhân đã duyệt định hướng, **chưa đủ điều kiện chuyển sản xuất TD1-B**. TD1-A là đối chứng Codex PR #30, commit `63518958f6ebef30dd66b804b010749923ade68f` theo chính hồ sơ. TD1-ART-01 là tranh tham chiếu chưa khóa master, archive path `art/TD1-ART-01.png`, 1672×941, SHA-256 **do báo cáo gốc ghi** `58280dbf48241fecd09e29a235dfc9da96312b194a52e0cd2a6736adda582edc`; chưa tái tính trên gói trong tổng kiểm. Định danh Lão Nhân/cảnh ván cờ/cảnh biển xưa/UI fidelity cao lúc đó còn thiếu. Tài liệu nói chưa chốt quyền phát hành. Không suy luận hiện trạng chỉ vì báo cáo này.
 
Artwork Quy Lão (QL-MASTER, QL-T01–06, NC-ART), các hình Giáp Cốt/Cốt Đài/Bạch Cốt, APK Nhật Khắc và các preview theo tên nằm trong TSV. Vui lòng xem artwork gốc và manifest pack; widget B4 là ứng viên đã bàn giao, chưa chứng minh trải nghiệm launcher điện thoại vật lý. Các biến thể B2, B3, 0.4.1 lưu làm đối chứng. Không lấy screenshot user làm artwork sản xuất. Mọi ảnh/video chứng minh hoặc capture trong TSV chỉ lưu metadata liên kết: phải kiểm người xuất hiện/dữ liệu game và quyền riêng tư trước khi chuyển cho AI khác. Không gửi lại ảnh/video có dữ liệu cá nhân thật.
 
## 4. Âm thanh và quyền sử dụng

Giữ các bản gốc đã lưu, kể cả biến thể. Không tìm/tải bản nhạc được bảo hộ từ YouTube hoặc tạo lại tác phẩm nhận diện; chỉ làm việc với tài sản người dùng đã cung cấp/được phép. Đừng hiểu tên bản phối trùng nghệ danh là bằng chứng quyền phát hành. Nghe/kiểm định thẩm mỹ trong môi trường user choice; không gắn nhạc tự động vào main.

| Master hoặc nguồn | Byte | Mức |
|---|---:|---|
| [Thien-Menh-Mang-Den-Qua-Hac-Vu-Ban-Nhac-Phim.mp3](https://chatgpt.com/library?file_id=libfile_fde3_f-841a5df6e9588191b64a872c9f595f7a_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 3,367,265 | L+H-tên/kích cỡ |
| [Thien-Menh-Mang-Den-Qua-Hac-Vu.mp3](https://chatgpt.com/library?file_id=libfile_fde3_f-c79dc56e3f6081919751b774a6e514de_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 2,693,718 | L |
| [Thien-Menh-Qua-Nui-Con-Nui.mp3](https://chatgpt.com/library?file_id=libfile_fde3_f-f58dec67d180819180fd6b69cbed065b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 3,812,861 | L+H-tên/kích cỡ |
| [Thien-Menh-Dai-Dao-Vo-Cuong.mp3](https://chatgpt.com/library?file_id=libfile_fde3_f-8aa8268020248191951c64fabc594ebf_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 4,583,280 | L+H-tên/kích cỡ |
| [Thien-Menh-Van-Dao-Truong-Sinh-01-Nghe-Thuat.mp3](https://chatgpt.com/library?file_id=libfile_fde3_f-2e8e37239f4481918ac65c350ef0e111_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 4,642,346 | L+H-tên/kích cỡ |
| [Thien-Menh-Van-Dao-Truong-Sinh-02-Tap-Trung-Loop.flac](https://chatgpt.com/library?file_id=libfile_fde3_f-1f5d4bebeea08191803d29b99d0e539c_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 12,276,565 | L |
| [Thien-Menh-Cam-Tam-Source.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-712d7edae97481918fe6373b42765305_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 10,641 | L+H-ID + CRC |
| [Thien-Menh-Cam-Tam-Tinh-Luyen-Source.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-6e952a8984f88191b46d9843dc234ea4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 13,180 | L+H-ID + CRC |
| [Thien-Menh-Audio-Lab-01-Nghien-cuu-tung-lop.pdf](https://chatgpt.com/library?file_id=libfile_fde3_f-c38fe80094108191a7a558abd08843d2_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 59,915 | L |

Cầm Tâm 27/12: 3 bản Vân Sơn Tự Tại, Một Kiếm Qua Hồng Trần, Bến Vắng Trăng Lên và 3 bản Tinh Luyện có tên chính xác + SHA trong TSV. Theo phản hồi 27/12, Vương không duyệt cả hai vòng vì tiếng thấp/rung nhiễu, rồi yêu cầu nghe lại 4 master trước. **Tạm dừng/bảo lưu, không tự thêm vào game**. Gói source ZIP có mã sản xuất procedural (CRC pass, không tái render); nguồn nghe so sánh gồm bản gốc được phép trong Library. Các bản khác Khai Thiên/Tiêu độc tấu A-B-C, Mưa đêm, Bên kia cầu đá, Đèn còn sáng, Tiếng tiêu qua trúc, Lò rèn WAV đều giữ metadata và version.
 
## 5. Kho nguyên mẫu và bằng chứng ngoài Git (không thay thế RESEARCH_INDEX)

### 5.1. Hội Nguyên / Văn Đạo / Dạ Tu

| Gói | Byte | Mức |
|---|---:|---|
| [Thien-Menh-Hoi-Nguyen-01.1-Play-A-B.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-78f2b58cd4888191a4da3a6fa193cbf3_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 28,011,446 | L+H-ID + CRC |
| [Hoi-Nguyen-01.1-Play-A-B-Fix.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2ed575916ff881918d3d4fae0109d304_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 28,012,271 | L |
| [Thien-Menh-Hoi-Nguyen-02-Ho-So.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-ae7414cdafd08191b35e1cf1089f4d0a_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 11,491,689 | L |
| [Thien-Menh-Hoi-Nguyen-04-Tan-Sinh-HO-SO.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-3db1ce79d7808191badf6931d46c42c4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 97,260,332 | L |
| [Thien-Menh-Hoi-Nguyen-05-Tu-Than-HO-SO.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b07783f4d3dc8191a46ddf24ef65913b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 155,006,279 | L |
| [Thien-Menh-06-Thien-Co-TC3-HO-SO.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-a31153519050819185e479e5fd68219c_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 72,329,457 | L |
| [Thien-Menh-06.1-Van-Dao-VD4-HO-SO-SPOILER.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-727b58cdbcc4819186290ef9d371da37_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 122,190,472 | L |
| [Thien-Menh-Van-Dao-Ho-So-Nguon.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-d91471730d7481919e55523b10737b0b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 122,102,371 | L |
| [Thien-Menh-Bong-Cua-Mua-Sau-V1-V5-BAO-LUU-CHUA-NGHIEM-THU.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-16c05f421f8c8191b2191b830758ddaa_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 25,465,837 | L |
| [VD-TC-S8s-strategic-freeze.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-6beb078b7ab48191999fe65acebad0b1_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 13,328,776 | L |
| [Da-Tu-Ho-So-Tron-Ven.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2cdceca3503c819197443a4977a5ffa9_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 15,113,545 | L |
| [Thien-Menh-Tong-Kiem-20261216-HIEN-VAT.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-d86cb304dc4c81919e95e958ad64e9ae_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 6,949,470 | L |

TSV giữ các archive S4e/S5r/S6r/S7a... S8j/q/o/s, R6–R42, Bóng và Nhân Giống R1–R4, bản chưa duyệt và hồ sơ spoiler; không coi số lượng checkpoint là tiến bộ. Dạ Tu có PLAY Trọn Vẹn, Tuyển Văn hội tụ/chọn lọc, Người giữ dây, Ba sam chiếc khánh, Một tấc đêm... theo tên nguồn; giữ phân biệt Văn Đạo và Thiên Cơ. Tải đúng gói FULL nếu cần source, không chỉ HTML standalone. Thiên Công Viện và các kiểm định 16/12 có hồ sơ/bằng chứng riêng.
 
### 5.2. PC Chấp Mệnh · Quan Mệnh · Thiên Cơ

| Gói | Byte | Mức |
|---|---:|---|
| [Thien-Menh-07.1-N8-THONG-HANH-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-4a297b67a47c8191abf048ed52b9c908_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 45,400,758 | L |
| [Thien-Menh-07.1-Thong-Hanh-Quan-Menh-Moc-N8.tar.gz](https://chatgpt.com/library?file_id=libfile_fde3_f-04faa743746c8191acb23a21a41414b9_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 59,044,343 | L |
| [Thien-Menh-Quan-Menh-Nga-Re-Ho-So.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-018a65bcb00c8191a61e2af13413e6af_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 12,038 | L |
| [Thien-Menh-07.1-Vong-Cua-Co-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b59d78b81d4c81919f7d2582fbd8e802_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 45,405,644 | L |
| [Thien-Menh-Ban-Hom-Nay-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-2010af55b31c8191a49cdc7077efaff9_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 50,540,058 | L |
| [Thien-Menh-Diem-Xoay-PC-Windows-R2.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-9502b72e0a1c8191b88db54059d44e10_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 69,309,088 | L |
| [Thien-Menh-Thu-Xa-PC-Windows-TX3.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-5b0a057f4bd08191b2adb799cbab0d0c_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 82,266,985 | L |
| [Thien-Menh-Tu-Biet-Suc-PC-Windows-TN1.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-f5a371cda5d08191b14077cba6224ce0_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 79,686,031 | L |
| [Thien-Menh-Thien-Co-Hop-Nhat-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-e57a296102408191ab0531b0ef629c61_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 88,283,613 | L |
| [Thien-Menh-Hanh-Trinh-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-106ec2faa0c8819187cabaa489559773_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 95,164,529 | L |
| [Thien-Menh-Giap-Cot-Luc-Dau-Vet-Lua-Chon-PC-Windows-FULL.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-7861057d708881918c009599384b80f4_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 100,287,791 | L |
| [Thien-Menh-Giu-Nga-Bu-Gio-Gian-Doan-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-b39432f46d6c819185a5e67e563ce0da_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 45,520,191 | L |
| [Thien-Menh-Xem-Thu-Viec-Chua-Xep-Ngay-PC-Windows.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-f1ac2ff9d5308191be4849bdebc3d4f0_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 45,561,172 | L+H-tên/kích cỡ + CRC |

N1–N8, C1/C2, Vọng giữ riêng; Vọng cũ có ghi chú và source delta. TX1/TX2/TX3, TN1, Nhận thêm việc, Giữ ngã, Mở lối, Nối tiếp, Giáp cốt lục, Tri Nhân, Cái giá tích lũy, các FULL vs PLAY 24/12 có đầy đủ tên/ID/kích cỡ trong catalog. Nhiều gói chứa cùng dist và khác một phần delta; không "hợp nhất" bằng copy chồng. Gói ứng viên 26/12 và Nhất Bút R2 27/12 kiểm CRC local trong tổng kiểm này, nhưng thay đổi tính năng phải được đánh giá lại qua hồ sơ mã và use case; không mặc định mọi package là bản official. Với đa số gói cũ, chưa tải lại/đo SHA Library; đây là blocker chuyển giao kỹ thuật cần thực hiện theo nhu cầu.

### 5.3. Tài sản do Claude, Codex, AI khác trong phạm vi truy cập

| Locator | Byte | Mức |
|---|---:|---|
| [WORLD_CREATION_HANDOVER.md](https://chatgpt.com/library?file_id=libfile_fde3_f-1eac88036d6881918c09fb9c25888452_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 38,300 | L |
| [WORLD_CREATION_HANDOVER_GR02_GOC.md](https://chatgpt.com/library?file_id=libfile_fde3_f-fe22a22d969c8191b23154ffad497a3b_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 5,050 | L |
| [00_TONG_KET_GR01.md](https://chatgpt.com/library?file_id=libfile_fde3_f-c6b1da3e3b348191a9a7fbe47e977f4c_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 7,779 | L |
| [CREATIVE_REVIEW_01.md](https://chatgpt.com/library?file_id=libfile_fde3_f-655fb61fb6608191928a9f0ba87aaa10_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 47,015 | L |
| [Thien-Menh-Claude-Tri-Nhan-Kien-Menh-Ho-so.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-851a03c1b6688191955f1d3a138b7e65_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 89,174 | L |
| [Thien-Menh-Claude-Ho-so-nghien-cuu.md](https://chatgpt.com/library?file_id=libfile_fde3_f-0f3b26bddbc48191ad16920954da3f90_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 15,392 | L |
| [Thien-Menh-Claude-Prompt.md](https://chatgpt.com/library?file_id=libfile_fde3_f-9e7be900ed708191aef84270702ccd07_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 12,152 | L |
| [Thien-Menh-Tong-hop-danh-gia-26-12-2026.md](https://chatgpt.com/library?file_id=libfile_fde3_f-c82e124becf481918b827ec6184a1e96_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 9,555 | L |
| [Thien-Menh-PC-23-12-Ho-So.zip](https://chatgpt.com/library?file_id=libfile_fde3_f-78e0e1ba3e94819195fff4ed9e28e4c8_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 23,032,297 | L+H-tên/kích cỡ + CRC |
| [Thien-Menh-Player-Experience-Lab-01-Bao-Cao-Cuoi.pdf](https://chatgpt.com/library?file_id=libfile_fde3_f-9de4e1ea72a08191b56a827c8c69ca52_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 3,040,993 | L |
| [Thien-Menh-So-Phat-Trien.html](https://chatgpt.com/library?file_id=libfile_fde3_f-6e1439d4d4788191b17d6978f5f4c881_729ed21f5c488191bbd1ee9f53903623&account_id=personal) | 18,998 | L |

Các báo cáo gốc GR01/02, Thiên Cơ/Chấp Mệnh giao Claude được tìm thấy metadata; kiểm nhánh, PR, issue cùng GIT_INVENTORY. Không gán artifact cho Claude/Gemini chỉ dựa theo filename; file `...Claude-Prompt.md` là prompt giao việc, không phải đầu ra Claude. Gemini phản biện riêng, chỉ ghi nhận báo cáo nếu chưa có hiện vật, không tự nhận thành code. Công trình đang giao riêng (ví dụ Nghịch Thiên) **không tự dừng/chép lại**; hồ sơ của phiên độc lập nếu chưa tiếp cận ghi chưa xác minh. Các đường dẫn private chat, API key, tài khoản và dữ liệu người chơi không đưa vào file này.

## 6. Khoảng trống phải nói thẳng

- Catalog Library không kiểm hết ảnh tên chung, asset bên trong tất cả ZIP, các kết quả trong phiên Claude/Gemini/Meshy ngoài quyền được cấp hoặc ổ máy cá nhân. Không có một kho binary chung AI nào cũng truy cập. Gói lớn hiện chỉ có owner-access; chưa thử gửi trực tiếp cho Claude/Gemini.
- Metadata có hàng trăm archive, nhưng không đồng nghĩa có version pin, checksum và quyền chuyển cho toàn bộ. 46 mục có SHA thực cục bộ; 382 mục chỉ metadata, cần materialize và kiểm trước khi dùng. Nhiều bản lặp/cùng tên không hợp nhất bằng xóa. 20 archive CRC pass ở lần tổng kiểm này, không phải toàn bộ.
- Meshy master đã bảo lưu một phần trong Library; nhiệm vụ/tài sản chỉ lưu phía Meshy chưa kiểm kê độc lập toàn bộ và chưa cấp quyền download sang AI mới. Không tự tái dùng task IDs để generate/chi phí. Số lịch sử không phải quota thực.
- Với R3/R4/R5, gói nguồn phục hồi được chọn chính xác, nhưng môi trường Blender phụ thuộc OS/hardware/phiên bản và script. Không coi source đã kiểm trên các môi trường AI khác. Với APK, Windows, iOS/Android, kiểm thử trong thiết bị thật vẫn còn thiếu.
- Dữ liệu asset cần chính thức hóa trong repo hoặc kho chung ở bước quản trị sau: manifest bất biến cho mỗi release, source origin/license, checksum, usage status, phụ thuộc và đường dẫn ổn định. Không mua storage/credit, không commit binary dung lượng lớn hoặc tài liệu riêng trong nhiệm vụ tổng kiểm này. Việc bảo lưu không đồng nghĩa được tự phép triển khai.

**Quy tắc bàn giao tiếp:** mỗi công trình mới ghi manifest/CSV/JSON ngay khi sản xuất, với ID, tên file, version, commit nguồn, SHA-256, size, trạng thái phê duyệt riêng, owner/license, nơi giữ master và derivative, hướng dẫn phục hồi + bằng chứng độc lập. Hạn chế phát sinh "FULL" khổng lồ trùng dist; giữ delta và nguồn riêng có thể tái tạo, nhưng không xóa lịch sử.

