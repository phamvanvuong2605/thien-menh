# Nguồn tài sản

## Phiên 1

- `assets/valley.webp`, `assets/portrait.webp`, `assets/portrait-mac-vu.webp` và `assets/portrait-kim-diep.webp` được tạo bằng công cụ tạo ảnh OpenAI riêng cho dự án, sau đó nén sang WebP. Không tích hợp hình ảnh thương mại của các trò chơi tham chiếu.
- Các hình SVG của đối thủ và trang bị được vẽ trong dự án.
- Âm phản hồi được tổng hợp bằng Web Audio trong `ui/audio.js`, tắt mặc định. Dự án không nhúng bản ghi nhạc hay phông chữ của bên thứ ba.

## Phiên 2

- Các WebP trong `assets/art/` do ImageGen tạo riêng cho Thiên Mệnh, gồm phong cảnh Tây Lĩnh, bản đồ, ba lữ khách toàn thân, Người giữ đèn, bốn đối thủ, bốn trang bị, hai tài nguyên và hai trạng thái rương. Các ảnh được tách lớp alpha và nén cục bộ. Không dùng tài sản từ trò chơi thương mại tham chiếu.
- `assets/crest.svg`, `assets/glyphs.svg` và `assets/qi.svg` được vẽ riêng trong dự án.
- Noto Serif do Noto Project cung cấp qua Google Fonts theo SIL Open Font License 1.1. Bản giấy phép có tại `assets/fonts/OFL-NotoSerif.txt`. [Nguồn phông chữ](https://github.com/google/fonts/tree/main/ofl/notoserif)
- Nền thiên nhiên, giai điệu và âm hiệu Phiên 2 phát bằng Web Audio từ mã trong `ui/audio.js`.

## Bố cục 0.2.1

- `assets/art/khoi-nguyen.webp` và phiên bản kích thước nhỏ được tạo bằng ImageGen cho dự án, dựa trên định hướng bố cục và làng do người dùng gửi. SVG phác thảo dùng để tham chiếu cách sắp xếp HUD. Biểu tượng hồ sơ được vẽ trong bộ SVG của dự án.

## Cảnh làng 0.2.2

- Mười ảnh WebP trong `assets/world/` được tạo bằng ImageGen riêng cho Thiên Mệnh từ hai atlas alpha. Ảnh tách ra thành công trình, cổng, sạp, cây, đá và bảng. Bộ phận nhân vật, bóng, địa hình, mặt nước và hiệu ứng là đồ họa vẽ bằng mã Canvas trong dự án.

## Đại tu mỹ thuật 0.2.3

- `assets/cinematic/` chứa texture, cảnh núi, hình alpha cầu/vườn/thác/bậc đá, các tư thế lữ khách và NPC tạo bằng ImageGen riêng cho dự án. Chân dung được cắt từ cùng bản vẽ của từng nhân vật. Các ảnh được cắt, chuẩn hóa kích thước và mã hóa WebP.
- `design/concepts/thon-khoi-nguyen.webp` là tranh ý tưởng ImageGen riêng của Thôn Khởi Nguyên. Bố cục sản xuất dùng tranh làm tiêu chuẩn hướng sáng, tỷ lệ và màu. Không tích hợp tài sản của trò chơi tham khảo.
- Các nhà và cây sử dụng lại những tài sản alpha của Phiên 2.2. Bóng, ánh sáng, đường, bờ nước và sương được dựng riêng bằng mã Canvas.

## Ánh sáng và hoạt ảnh 0.2.4

- Các atlas WebP trong `assets/motion/` bắt nguồn từ tranh ImageGen dành cho dự án và tham chiếu dàn nhân vật Thiên Mệnh 0.2.3. Khâu xử lý làm sạch alpha, căn các tư thế và dựng khung giữa bằng nội suy ảnh. Bộ chào của lữ khách và bộ bước theo nghề của cư dân có tranh riêng.
- Ba vật liệu `*-quilt.webp` ghép và làm mềm các ô lấy từ ảnh ImageGen 0.2.3. Biểu tượng HUD trong `assets/glyphs.svg` được vẽ trong dự án. Mưa, tiếng suối, gió, chim và côn trùng dùng tín hiệu tổng hợp trong `ui/audio.js`.

## Linh Thụ Bạch Hoa 0.2.5

- `assets/cinematic/spirit-tree.webp` là sprite alpha tạo bằng ImageGen cho Thiên Mệnh. Ảnh được cắt theo tán và rễ rồi nén WebP. Cánh hoa và vùng sáng được vẽ bằng Canvas.

## Tủ ngoại hình 0.2.6

- `assets/cinematic/character-hall.webp` là nền đại sảnh được tạo bằng ImageGen cho dự án.
- `assets/cultivator/` gồm các biến thể vải lam ngọc kết xuất từ tranh và atlas gốc của Thiên Mệnh. Mặt nạ giữ tóc, da và nếp vải, dùng cùng vùng alpha và lưới khung với bộ lữ phục. Chân dung cắt từ tư thế đứng của bộ này. Các nét biểu tượng ô trang bị được vẽ trong `assets/glyphs.svg`.

## Thanh Trúc Lâm 0.3.0

- `assets/grove/forest.webp` là tranh môi trường ImageGen nguyên bản dành cho Thiên Mệnh. `wolf.webp` và `wraith.webp` là atlas quái tạo bằng ImageGen và được tách nền, căn điểm chân, nén WebP trong dự án.
- Các atlas lữ khách `teal`, `ink` và `amber` trong `assets/grove/` dùng tranh ImageGen dựa trên chính ngoại hình Thiên Mệnh. Hậu tố `-defense` là bộ né, hộ thể, trúng đòn và khuỵu gối. Hậu tố `-cultivator` là biến thể màu trang phục dựng từ cùng hình gốc.
- Vùng chiến đấu dùng lại cây, đá, biểu tượng và âm báo của dự án. Vệt kiếm, kiếm khí, vòng báo đòn và khiên được vẽ bằng Canvas. Tài sản tạo mới dùng theo điều khoản công cụ tạo ảnh, cùng quy ước tài sản của dự án.

## Võ học 0.3.1

- Các atlas `*-combo*.webp` dùng ImageGen từ bộ nhân vật Thiên Mệnh, với hai cặp tư thế chém ngang và chém kết thúc riêng. Bản Lam Ngọc Pháp Y đổi màu trên cùng khung ảnh. Tài sản mới dùng theo điều khoản công cụ tạo ảnh.
- Atlas `*-spells*.webp` có khung Lạc Diệp Trảm, tư thế gọi sét và ấn pháp băng, tạo từ bộ nhân vật của dự án theo cùng quy trình. Pháp trận, nhánh sét và cung chém vẽ bằng Canvas. Hai biểu tượng Lạc Diệp và Thiên Lôi vẽ mới trong `assets/glyphs.svg`.
- Đồ họa băng tinh, sương bám và dấu choáng tạo bằng mã Canvas. Biểu tượng băng vẽ trong dự án.
- Tiếng vung, va chạm, lôi, băng, khiên và thắng tạo bằng bộ dao động cùng nhiễu ngắn tổng hợp trong `ui/audio.js`.

## Ngộ Linh 0.3.3

- Nghi thức dùng lại Canvas Thôn Khởi Nguyên, Linh Thụ Bạch Hoa và sprite thiền của từng ngoại hình. Cánh hoa, pháp trận, linh khí và ánh sáng được tạo bằng mã. Chuông và gió tạo bằng Web Audio.

## 0.3.4 · Kỳ ngộ Thanh Trúc Lâm

- `assets/cinematic/hermit.webp` và `hermit-portrait.webp` được tạo bằng OpenAI Image Generation cho dự án. Nhân vật Tạ Vân là thiết kế gốc, bản chân dung cắt từ cùng hình. Không dùng ảnh tham chiếu của trò chơi thương mại.
- `assets/cinematic/stele.webp` và `mist-herbs.webp` là hai tài sản gốc tạo bằng OpenAI Image Generation. Tách hai hình từ cùng tấm gốc, cắt viền alpha và đóng gói WebP trong dự án.
- `assets/cinematic/hermit-bank.webp` là tư thế bị thương tạo bằng OpenAI Image Generation, sử dụng hình Tạ Vân gốc của dự án làm ảnh tham chiếu. Bản làng dùng sprite đứng, bóng tiếp đất và chiếu sáng của hệ thống nhân vật hiện có.

## 0.3.4a · Địa hình lối dạo

- `assets/grove/trail.webp` là nền địa hình gốc tạo bằng OpenAI Image Generation cho Thiên Mệnh. Ảnh tham chiếu là `assets/grove/forest.webp` của dự án. Nền đóng gói WebP 1536 × 989. Các sprite nhân vật, cây, đá và đạo cụ kỳ ngộ dùng từ tài sản đã ghi nguồn.

## 0.3.5a · Thanh Lang

- `assets/grove/elite.webp` và `assets/grove/king.webp` dùng tài sản gốc tạo bằng OpenAI Image Generation, tham chiếu atlas Thanh Lang do dự án sở hữu. Mỗi atlas có bốn tư thế tách riêng và căn chung điểm chân. Tinh Anh đeo vòng trúc buộc đồng, Thanh Lang Vương có bờm bạc và phiến đá ngọc. Hiệu ứng vùng báo đòn là Canvas.

## 0.3.5c · Hoạt ảnh và chiến trường

- `teal-follow.webp`, `ink-follow.webp`, `amber-follow.webp` và các biến thể `-cultivator` trong `assets/grove` dùng tư thế mới tạo bằng OpenAI Image Generation, tham chiếu sprite nguyên gốc của dự án. Cắt thành ba ô, căn chân và nhuộm phục trang theo bảng màu sẵn có.
- `wolf-stride.webp`, `wraith-stride.webp`, `elite-stride.webp` và `king-stride.webp` trong `assets/grove` là các tư thế đứng và hai chân tiếp đất mới. Tạo bằng OpenAI Image Generation từ sprite đối thủ có sẵn của dự án, đóng atlas 320 × 303 mỗi ô.
- `assets/grove/arena.webp` là tranh nền tạo bằng OpenAI Image Generation từ nền bãi trúc và phong cách lối dạo sẵn có. Cỏ, rêu và lối mòn là chi tiết bề mặt, tọa độ vật cản dùng bản cũ. Biểu tượng Kiếm Khí, Hộ Thể, Thanh Vân Bộ và ô khóa được vẽ trong `assets/glyphs.svg`. Âm thanh va chạm và bước đất tổng hợp tại chỗ bằng Web Audio.

## 0.3.5d · Đòn đánh và thất bại

- Bốn atlas `assets/grove/*-attacks.webp`, hai atlas `*-life.webp` của Thanh Lang và Trúc Lâm Yêu, cùng ba atlas `*-fall.webp` được tạo bằng ImageGen riêng cho Thiên Mệnh, dùng dàn quái cũ của dự án làm mẫu. Từng tư thế được tách alpha, căn chân, chuẩn hóa tỷ lệ và nén WebP. Nét báo đòn, bụi và lá là hiệu ứng Canvas viết cho trò chơi.

## 0.3.5e · Mỹ thuật của bãi thử

- `teal-benchmark.webp`, `wolf-benchmark.webp`, `arena-benchmark.webp` và `arena-props.webp` do ImageGen tạo riêng cho Thiên Mệnh. Hai atlas động tác theo mẫu Thanh Vân, Thanh Lang trong bản 0.3.5d. Bố cục nền tham chiếu sơ đồ biên va chạm từ mã nguồn. Atlas cây đá dùng nền mới làm mẫu ánh sáng và bảng màu. Ảnh alpha được tách ô theo neo chân và nén WebP.

## 0.3.5f · Hướng đánh của bãi thử

- `teal-rear-benchmark.webp`, `wolf-rear-attacks.webp` và `wraith-rear-attacks.webp` do ImageGen tạo riêng cho Thiên Mệnh từ tư thế Thanh Vân và hai quái đã có. Từng hình được xử lý alpha, cân tỷ lệ và căn theo chân. Cảnh, cây đá, nhạc và hiệu ứng dùng nguồn của các phiên trước.

## 0.3.5h · Khung bước và phản ứng

- `assets/grove/teal-polish.webp` và `assets/grove/wraith-polish-stride.webp` do OpenAI Image Generation tạo cho Thiên Mệnh từ atlas Thanh Vân và Trúc Lâm Yêu của dự án. Hai atlas có tám ô mỗi bộ, được làm sạch alpha, cân tỷ lệ, căn neo chân và nén WebP. Điều khoản sử dụng ảnh tạo sinh áp dụng theo [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/).

## 0.3.7 · Vật phẩm cơ duyên

- `assets/art/oldIron.webp`, `assets/art/reedIron.webp`, `assets/art/dewLeaf.webp` và `assets/art/tornPage.webp` là bốn hình tạo bằng OpenAI Image Generation riêng cho Thiên Mệnh. Tham chiếu chất liệu từ `assets/art/blade.webp` của dự án. Đã làm sạch alpha và đóng WebP 320 × 320. Điều khoản sử dụng ảnh tạo sinh theo [OpenAI Terms of Use](https://openai.com/policies/terms-of-use/).
- Thanh Lang bị thương dùng tư thế nằm từ `assets/grove/wolf-life.webp`. Dấu kiếm, bia đá và ghế đá dùng tài sản môi trường đã có.

## 0.3.8 · Trang bị và pháp bảo

- `assets/art/darkIron.webp`, `bambooBoots.webp`, `trailRobe.webp` và `calmJade.webp` là bốn minh họa do OpenAI Image Generation tạo riêng cho dự án. Tách từ một atlas bốn ô và đóng WebP alpha 320 × 320. [Điều khoản sử dụng ảnh tạo sinh](https://openai.com/policies/terms-of-use/)
- Các ký hiệu giày, nanh và Mộc tinh được vẽ trong bộ biểu tượng SVG của dự án.

## 0.3.9 · Công pháp

- Ba biểu tượng Dẫn Khí, Thanh Mộc và Thiết Cốt được vẽ riêng bằng SVG trong `assets/glyphs.svg`. Nghi thức Khai Mạch dùng lại cảnh Bạch Hoa và hiệu ứng từ Ngộ Linh.

## 0.4.0 · Vấn Đạo

- Ba huy hiệu đường tu được vẽ riêng trong `assets/glyphs.svg`. Vệt kiếm, nét băng lôi và dấu hộ thể dùng nét Canvas tự tạo. Cảnh và động tác nền dùng tài sản của những phiên trước.

## 0.4.0a · Hàn Băng

- Ký hiệu `martial-frost` trong `assets/glyphs.svg` được vẽ cho dự án và dùng chung cho võ học và trạng thái Chậm.

## 0.4.1 · Kiếm đạo

- `assets/sword/teal-*.webp` và `assets/grove/teal-flash.webp` do OpenAI Image Generation tạo cho dự án từ hình Thanh Vân đã có. Các atlas được đóng WebP và căn theo chân. [Điều khoản sử dụng ảnh tạo sinh](https://openai.com/policies/terms-of-use/)
- Biểu tượng Kiếm kích và Kinh Hồng được vẽ cho bộ SVG của dự án. Âm Kinh Hồng được tổng hợp qua Web Audio.

## Phòng thử Nghịch Thiên

- `lab/nghich-thien/art/atlas.webp`: lông, sương, sóng, lau sậy và bóng được vẽ bằng mã trong `lab/nghich-thien/tools/bake-art.mjs`.
- `nen-dem.webp`, `pine-dem.webp`, `rock-dem.webp`, `stele-dem.webp`: ghép và đổi sắc đêm từ tài sản sẵn có của Thiên Mệnh bằng `tools/bake-backdrop.py`. Nhân vật dùng khung hình sẵn có của dự án.
- Âm thanh tổng hợp bằng Web Audio trong `ui/audio.js` của phòng thử. Không dùng bản ghi, dịch vụ trả phí hay tài sản bên ngoài.

## Phòng thử Khai Đạo

Tất cả nằm trong `lab/khai-dao/assets/`, chỉ dùng cho phòng thử. Không mua hay tạo tranh mới từ dịch vụ ngoài. Con rồng vẽ mới hoàn toàn; các tệp còn lại được cắt, phóng nét, đổi ánh sáng từ tranh đã có trong kho. Mã nằm ở `lab/khai-dao/tools/tranh/`.

| Tệp | Dẫn xuất từ |
|---|---|
| `nguoi.webp`, `soi.webp`, `cau.webp` | `assets/motion/`, `assets/grove/`, `assets/cinematic/` (Thanh Vân, Thanh Lang, người câu) |
| `vat.webp`, `dat-da.webp`, `dat-reu.webp`, `co.webp` | `assets/cinematic/`, `assets/grove/`, `assets/world/`; đèn đá từ `assets/cot-dai/` (nhánh `claude/art-lab01-hien-hinh`) |
| `xa.webp`, `go.webp` | Vách từ `assets/cot-dai/linh-canh/` (cùng nhánh trên); thông, trúc tiền cảnh từ `assets/tay-linh/` (nhánh `exp/tl2-huyen-do-dan`) |
| `toan-canh.webp` | `assets/cinematic/vista.webp`, `assets/art/tay-linh.webp`; `assets/tay-linh/` (nhánh `exp/tl2-huyen-do-dan`); tranh thử của nhánh `research/astra04-khai-thien` và `research/astra01-thien-canh` |
| `rong-dau.webp`, `rong-can.webp`, `rong-mat.webp` | **Vẽ mới cho Khai Đạo.** Hình khối, vảy, bờm, răng, mắt và màu đều sinh từ mã trong `tools/tranh/rong-dau/`, dựng sáng bằng Blender Cycles chạy trên máy rồi tô nét cọ. Không dùng tranh hay mô hình có sẵn nào. Bản cũ nắn từ tranh Quy Lão `QL-MASTER-01` đã bỏ |
| `rong-than.webp`, `rong-bom.webp` | Vảy, bụng, bờm vẽ bằng mã (`rong-than.py`) |
| `hac.webp` | Atlas lông của Kính Đầm, vẽ bằng mã |
| Kiếm, hạt, nước, thác, sương, nắng | Vẽ bằng mã trong `lab/khai-dao/ui/` |

- Công cụ xử lý chạy trên máy, không đi kèm sản phẩm: Real-ESRGAN và RIFE (bản ncnn), MiDaS và ISNet (ONNX), Blender 5.3 (gói `bpy`, GPL; ảnh dựng ra không chịu giấy phép ấy).
- Âm thanh tổng hợp bằng Web Audio trong `lab/khai-dao/ui/am-thanh.js`. Không nhạc nền, không bản ghi.
- `lab/khai-dao-3d/` là thử nghiệm đã gác lại: three.js (MIT), mô hình của Quaternius (CC0).
