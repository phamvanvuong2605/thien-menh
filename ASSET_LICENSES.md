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

## Xưởng hoạt ảnh độc lập

- RobotExpressive và các clip gốc dùng trong xưởng có giấy phép CC0. Tác giả là Tomás Laulhé (Quaternius), có chỉnh sửa của Don McCurdy. Phần kiếm và các hiệu chỉnh động tác được thực hiện cho nguyên mẫu Thiên Mệnh. [Tệp nguồn, mã băm và quyền sử dụng](toolchain/asset-library/catalog.json)

## Thanh Vân 0.4.1-G1

- Cơ thể, morph và rig `game_engine` từ MPFB 2.0.18. Da, mắt, tóc, lông mày và lông mi từ MakeHuman System Assets. Các nguồn đã dùng mang giấy phép CC0. Kiếm bào, đường viền, giày, đai, trâm và trường kiếm là phần làm cho mẫu Thiên Mệnh. [Nguồn và mã băm](toolchain/asset-library/catalog.json)

## Thanh Vân 0.4.1-G1a

- Bốn bản đồ vải 1K từ Terlenka và Quatrefoil Jacquard Fabric dùng trong mẫu Blender G1a. Ảnh do colormass thực hiện, xử lý bởi Rico Cilliers. Poly Haven phát hành theo CC0. [Terlenka](https://polyhaven.com/a/terlenka) · [Quatrefoil Jacquard Fabric](https://polyhaven.com/a/quatrefoil_jacquard_fabric) · [Mã băm tệp nguồn](toolchain/asset-library/catalog.json)

## Thanh Vân 0.4.1-G1b

- **Ancient Chinese Scholar Male Character** của WANG MING artModels. Fab ghi giấy phép Creative Commons Attribution (CC BY) trong cả trang tài sản và hộp tải. Mẫu G1b cắt vùng mặt và tà lót từ GLB gốc, chỉnh tỷ lệ và tông vải, giữ UV rồi gắn trọng số vào rig Thanh Vân. [Tài sản gốc](https://www.fab.com/listings/2549154a-a3dc-444a-89e7-125157b58980) · [Điều khoản giấy phép](https://creativecommons.org/licenses/#licenses-40) · [Mã băm tệp](toolchain/asset-library/catalog.json)

## 0.4.1-G1c · Bãi thử chuyển động

- **Low-Poly Samurai – Trial Pack v1.1.1** của Oedo TIME! cung cấp nhân vật, y phục, rig, katana, texture và hoạt ảnh chạy. Điều khoản đóng trong ZIP cho phép chỉnh sửa và sử dụng trong game. Tệp mô hình gốc và đã sửa được lưu riêng theo hạn chế phát tán của tác giả. [Trang tải và giấy phép](https://oedo-time.itch.io/free-3d-model-low-poly-samurai-trial-pack-with-run-animation)
- **Universal Animation Library** và **Universal Animation Library 2**, bản Standard của Quaternius, cung cấp `Sword_Idle`, `Sword_Attack` và `Sword_Dash`. Cả hai tải từ trang tác giả theo CC0 1.0. [UAL 1](https://quaternius.com/packs/universalanimationlibrary.html) · [UAL 2](https://quaternius.com/packs/universalanimationlibrary2.html) · [Mã băm và đường dẫn](toolchain/asset-library/catalog.json)

## 0.4.1-GR · Thanh Phong Kiếm Bào

- `assets/sword/gr-move.webp`, `gr-action.webp` và `gr-rear.webp` được đóng từ ba bảng tư thế tạo cho dự án, tham chiếu trực tiếp sprite Thanh Phong Kiếm Bào 0.4.1 của dự án. Bản nguồn RGBA và mã đóng gói được lưu cùng workspace. [Nguồn ảnh](design/gr/source/) · [Mã tạo atlas](tools/gr-atlas.py)
- Hình vẽ động của Kiếm Khí, vệt kiếm, lớp ánh sáng và âm thanh GR được làm bằng Canvas và Web Audio trong dự án. Bản thử dùng lại cảnh quan, Thanh Lang và giao diện 0.4.1 theo nguồn đã ghi trước đó.

## 0.4.1-GR2 · Tư thế tiếp xúc

- `assets/sword/gr2-contact.webp` là năm tư thế dẫn xuất từ atlas GR do dự án tạo và sprite Thanh Vân 0.4.1. Mặt nạ xóa riêng lưỡi kiếm để vẽ lại từ tâm bàn tay. Tệp nguồn và điều kiện sử dụng kế thừa các atlas gốc. Dựng lại bằng `python3 tools/gr-atlas.py --contact`. [Mã tạo atlas](tools/gr-atlas.py)

- `assets/sword/gr2-strike.webp` dẫn xuất từ hai ô Thanh Vân trong `gr2-contact.webp`. Điều kiện sử dụng kế thừa atlas GR2 của dự án. [Mã dựng lại](tools/gr2-strike-atlas.py)

## MD1 · Ma đạo – Cốt đạo

- `design/concepts/ma-dao/` gồm ba tranh khái niệm Cốt đạo do người dùng cung cấp cho dự án (Bạch Cốt Đạo Nhân, giao chiến với Thanh Lang, U Cốt Lâm). Đây là chuẩn thẩm mỹ của Ma đạo.
- `assets/ma-dao/u-cot-lam.webp` (nền, đã xóa nhân vật vẽ sẵn ở tâm trận) và `assets/ma-dao/bach-cot-dao-nhan.webp` (nhân vật tách nền, bỏ kiếm) dẫn xuất từ hai tranh trên. Dựng lại bằng `python3 tools/md1-assets.py`. Điều kiện sử dụng kế thừa tranh gốc.
- Bạch Cốt Binh, kiếm xương, giáp vai vuốt xương, vải, hồn hỏa, dấu triệu hồi và mọi hạt hiệu ứng được vẽ thủ tục bằng Canvas trong dự án. Thanh Lang dùng lại atlas `assets/grove/wolf-*.webp` theo nguồn đã ghi.
- `design/concepts/ma-dao/chatgpt/2026-12-01/P1.png`: tư thế P1 của Bạch Cốt Đạo Nhân do ChatGPT tạo cho dự án theo đặc tả `DAC_TA_TAI_SAN.md`, người dùng cung cấp. `assets/ma-dao/dao-nhan/P1.webp` (đã gỡ lửa vẽ sẵn) và `P1-lua-goc.webp` dẫn xuất bằng `tools/md1-assets.py`.
- `design/concepts/ma-dao/chatgpt/2026-12-01b/` (P5–P7 trên một tờ, P5 đơn lẻ) do ChatGPT tạo cho dự án, người dùng cung cấp. `assets/ma-dao/dao-nhan/P5.webp`, `P6.webp`, `P7.webp` dẫn xuất bằng `tools/md1-assets.py`.
- `design/concepts/ma-dao/f2/bach-cot-tuong-f2-concept.webp`: bảng khái niệm Bạch Cốt Tướng F2 do người dùng cung cấp (tạo cùng ChatGPT). `assets/ma-dao/f2/bach-cot-tuong.webp` dẫn xuất bằng `tools/md1-assets.py` (`f2_general`).
- `design/concepts/ma-dao/cot-thu/bang-1..3.webp`: bảng khái niệm Cốt Thứ do người dùng cung cấp (tạo cùng ChatGPT). Mũi xương, hồn hỏa, vệt bay và va chạm trong `ui/ma-dao/cot-thu.js` được vẽ thủ tục.
- `design/concepts/ma-dao/cot-thu/md2a2/` (Cốt Châm, Cốt Lao, Cốt Mệnh, Cốt Ấn, Cốt Hoa) do ChatGPT tạo cho dự án, người dùng cung cấp. `assets/ma-dao/cot-thu/` dẫn xuất bằng `tools/md2a2-assets.py`.
- MD3a · Cốt Đài (`ui/cot-dai/`): đài đá, đài sen, xương bả vai, lỗ khoét, nhiệt nung, vết nứt, Vân Nghỉ và Chân Văn đều vẽ thủ tục bằng Canvas, không thêm tài sản mới. Bảng Hoán Cốt dùng lại `assets/ma-dao/cot-thu/lao.webp` (dòng MD2a.2 ở trên). Ba ảnh tham khảo Cốt Đài người dùng gửi trong phiên MD3a chỉ dùng làm cảm hứng, không lưu vào kho.
- MD3a.1 · Cốt Đài Linh Cảnh (`ui/cot-dai/linh-canh/`): trời theo giờ, núi, lầu, trúc, Thiên Bàn, chòm Long Cốt, xà và chuông Giáp Cốt, đài đá, đỉnh lửa và đèn đá đều vẽ thủ tục bằng Canvas. Mảnh xương dựng bản đồ độ cao bằng Canvas rồi chiếu sáng bằng shader WebGL2 tự viết. Không thêm tài sản mới. Chữ canh giờ dùng phông hệ thống. Ảnh bằng chứng `design/md3a1/` là ảnh chụp trình duyệt của dự án. Ảnh tham khảo ChatGPT người dùng gửi trong phiên MD3a.1 chỉ dùng làm cảm hứng, không lưu vào kho.
- MD3a.2 · Linh Cảnh Hóa Hình (`assets/cot-dai/linh-canh/`): dẫn xuất từ ảnh gốc ChatGPT trong `assets/cot-dai/originals/`, gồm sơn thủy 01_06_03, vách núi 07_38_24, tiền cảnh 01_06_06, Cốt Đài 01_06_09, Thiên Bàn 01_06_17 và `Giá treo.png`. Ảnh được tạo cho Thiên Mệnh bằng công cụ tạo ảnh, quyền sử dụng theo điều khoản của tài khoản tạo ảnh, như ghi ở `assets/cot-dai/ASSET_HANDOVER.md`. `tools/md3a2-assets.py` chỉ cắt, thu nhỏ, khoét lõi, làm mờ mép và tách bản đồ khí/tự sáng; không vẽ thêm. Chuông dùng bộ sản xuất `giap-cot-luc/` và `cot-van/`; xương dùng `xuong-albedo.webp` và `xuong-cao.webp`. Ảnh bằng chứng `design/md3a2/` là ảnh chụp trình duyệt của dự án.
- ART LAB 3.1 · Quy Lão Hiện Hình: `assets/quy-lao/originals/` lưu nguyên byte gói bàn giao ART LAB 01 do ChatGPT chuẩn bị, người dùng cung cấp (QL-MASTER-01, QL-REF-01, sáu trạng thái, ba tranh Nhập Cảnh, công cụ HTML và hai dẫn xuất alpha), kèm `BAN_GIAO.md` và `MANIFEST.tsv` (SHA-256 được `tests/quy-lao.test.js` kiểm). Quyền sử dụng theo điều khoản của tài khoản tạo ảnh. Không nạp khi chạy. `assets/quy-lao/hien-hinh/quan-sat.png` và `an-mien.png` là bản sao nguyên byte của `04-kiem-chung-tam/QL-T03-Quan-Sat-alpha-tam.png` và `QL-T02-An-Mien-alpha-tam.png`; nhuộm giờ, bóng tiếp xúc và ánh đèn đá vẽ bằng Canvas lúc chạy. Ảnh bằng chứng `design/art-lab-3-1/` là ảnh chụp trình duyệt của dự án, riêng bảng 05 có cắt dẫn xuất và MASTER để chú thích.
- ART LAB 3.2 · Sinh Tức: không thêm tài sản ảnh. Hơi thở, đầu, mí, lá phong, đom đóm và chuông đồng đều dựng bằng Canvas/Web Audio từ hai dẫn xuất sẵn có. Video và ảnh trong `design/art-lab-3-2/` là bản ghi trình duyệt của dự án.
