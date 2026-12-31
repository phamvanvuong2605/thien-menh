# Hợp nhất 02 · Kho song song của Hóa Đạo vào Thiên Tàng (30/12/2026)

Người làm: Claude hợp nhất (Thiên Tàng 02). Mọi đơn vị mới là `de-xuat`, `tich_hop: nhanh`.

**Nguồn đã đọc**
- `research/hoa-dao-01@9b80c43`: `lab/hoa-dao/engine/knowledge-base.js`, `docs/hoa-dao/HD-02-kho-tri-thuc-thuc-su.md`, `docs/hoa-dao/SP-01-kien-truc-hap-thu-chuyen-hoa.md`, `docs/hoa-dao/README.md`.
- `research/truyen-dao-03@985cf9e`: `lab/truyen-dao/engine/knowledge-graph.js` (18 nút `tkc.*`).
- Khảo sát `khao-sat/TRUYEN-HOA.md` §3, §4, §5, §7.

**Cách trích.** Mảng `KNOWLEDGE_UNITS` và `KNOWLEDGE_NODES` được đọc bằng một bộ phân tích cú pháp chỉ hiểu literal JS (chuỗi, số, mảng, đối tượng). Không chạy mã của nhánh. Bộ sinh và bộ kiểm khứ hồi chỉ nằm ở `/tmp/hopnhat/scripts`, không nằm trong kho.

**Kiểm khứ hồi.** Lấy 362 giá trị chuỗi gốc của 16 KU: mọi trường văn bản, từng nguồn, nhãn, phiên bản, TTL, cấp, applicability, `contradicts`, `forIssue81`. Cả 362 giá trị đều tìm thấy nguyên văn trong 16 tệp mới.

**`kiem_kho` cuối:** `ĐẠT: 144 đơn vị, 372 liên kết, 26 cảnh báo`. Ngay sau khi tôi ghi xong, kho có 142 đơn vị; tác nhân khác thêm 2 đơn vị trong lúc tôi làm. Không có lỗi hay cảnh báo nào thuộc TT-HD-101…116. Cả 26 cảnh báo đã có trước khi tôi bắt đầu: thiếu `nguon_goc`, hoặc tin cậy `cao` không có kiểm lại. Chúng thuộc phần việc của tác nhân khác.

## 1. KU → đơn vị Thiên Tàng → đơn vị liên quan

Tin cậy theo thang v0.2. Không đơn vị nào được `cao`, vì không KU nào có bằng chứng `nguoi-that`. Bằng chứng `kiem-lai` duy nhất là kiểm trích dẫn của KU-14, và nó không chứng minh nhân quả.

| KU | TT id | Tên | Loại · tin cậy · chuyển hóa | Liên hệ đã ghi (trong tệp mới) | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| KU-01 | TT-HD-101 | Ý định Thực thi Nếu–Thì | khoa-hoc · thap · vua | TT-HD-102 (mau-thuan), TT-LT-003 (ke-thua), TT-TT-111 (mau-thuan), TT-HD-006 (ho-tro), TT-TCO-005 (ho-tro), TT-HD-002 (lam-ro) | Nguồn chép nguyên lời Hóa Đạo. `phan_chung` và mô tả bằng chứng trỏ tới lỗi Wang 2021 đã biết (TT-TT-111). Không sửa nội dung khoa học. Gói #81 dựa trên KU này. |
| KU-02 | TT-HD-102 | Ngưỡng Hồi phục Sinh học & Tự chủ Quan hệ | khoa-hoc · vua · cao | TT-HD-101 (mau-thuan), TT-LT-005, TT-LT-003, TT-LT-002, TT-TD-006, TT-HD-006, TT-HD-005 (ho-tro), TT-HD-002 (lam-ro) | CONFLICT-02: KU-02 thắng ở 0A. |
| KU-03 | TT-HD-103 | Đảo ngược Hiệu ứng Chuyên gia & Giàn giáo Mờ dần | khoa-hoc · vua · cao | TT-HD-116 (mau-thuan), TT-TD-001 (trung-lap), TT-TD-006, TT-HD-005 (ho-tro), TT-HD-002 (lam-ro) | KU-03 + KU-16 + CONFLICT-01 gần như là TT-TD-001 (Cổng pha). |
| KU-04 | TT-HD-104 | Truy hồi Chủ động Trễ & Phản hồi Trúng Nguyên nhân Lỗi | khoa-hoc · vua · vua | TT-LT-005, TT-KM-007, TT-HD-005 (ho-tro) | |
| KU-05 | TT-HD-105 | Luyện tập Có chủ đích Cấp Tiểu kỹ năng | khoa-hoc · vua · vua | TT-HD-109 (mau-thuan), TT-TD-002 (trung-lap), TT-LT-005, TT-HD-005 (ho-tro), TT-HD-002 (lam-ro) | Hóa Đạo gắn nhãn `[Đã đọc toàn văn]`, nhưng nhãn này kế thừa từ E-29 Luyện Tâm. Thiên Tàng chưa kiểm. |
| KU-06 | TT-HD-106 | Nhận diện Bình cảnh & Tái cấu trúc Chiến lược | khoa-hoc · thap · vua | TT-LT-002, TT-TD-002, TT-HD-005 (ho-tro) | Ngưỡng "≥ 3 chu kỳ" không có nguồn. |
| KU-07 | TT-HD-107 | Cặp Tương phản & Cô lập Một Biến (CVS) | khoa-hoc · vua · cao | TT-TD-001, TT-TCO-009, TT-HD-005 (ho-tro), TT-KM-009 (lam-ro) | |
| KU-08 | TT-HD-108 | Tiền Kiểm Thất Bại (Pre-mortem) | khoa-hoc · thap · vua | TT-TD-002, TT-TCO-005, TT-HD-005 (ho-tro) | Hóa Đạo tự ghi "hỗ trợ một phần". |
| KU-09 | TT-HD-109 | Kind vs Wicked | khoa-hoc · vua · vua | TT-HD-105 (mau-thuan), TT-TD-002 (trung-lap), TT-LT-010, TT-TCO-010, TT-HD-005 (ho-tro), TT-HD-002 (lam-ro) | CONFLICT-03 với KU-05. |
| KU-10 | TT-HD-110 | Điểm Nghẽn Hệ Thống (TOC) | khoa-hoc · thap · vua | TT-TC-001, TT-HD-005 (ho-tro) | KU-10 dẫn Meadows 1999, còn TD-12 dẫn Meadows 2008. Đây là hai tác phẩm khác nhau. |
| KU-11 | TT-HD-111 | Quản trị Tài nguyên Chung (Ostrom) | khoa-hoc · vua · vua | TT-SM-010, TT-HD-005 (ho-tro) | |
| KU-12 | TT-HD-112 | Hỗ trợ Tự chủ Có Hiệu chuẩn | khoa-hoc · vua · vua | TT-TD-006 (ke-thua), TT-LT-003, TT-KM-007, TT-HD-005 (ho-tro), TT-TT-108 (lam-ro) | Vế "giữ thể diện, bối cảnh Việt/Đông Á" không có nguồn. |
| KU-13 | TT-HD-113 | Sổ Quy trình (PDCA) | khoa-hoc · thap · vua | TT-SM-015, TT-KM-001, TT-HD-005 (ho-tro), TT-KM-009 (lam-ro) | |
| KU-14 | TT-HD-114 | Nghịch lý Tự động hóa & Sàn Năng lực | khoa-hoc · vua · vua | TT-TD-003 (trung-lap), TT-LT-001, TT-HD-005 (ho-tro), TT-TT-112 (lam-ro) | Có một bằng chứng `kiem-lai` (Budzyń đúng số, thiết kế quan sát). Mã chéo E33 sai, đúng phải là E21. |
| KU-15 | TT-HD-115 | Tiết độ & Nhịp Bền | gia-thuyet · thap · vua | TT-HD-102 (ke-thua), TT-LD-014, TT-LT-005, TT-HD-006 (ho-tro), TT-TT-107 (lam-ro) | Nguồn văn hóa được ghi ở `phan_chung`, không tính là bằng chứng. |
| KU-16 | TT-HD-116 | Thẩm mỹ Văn Đạo & Biên giới Im lặng | quyet-dinh-thiet-ke · vua · vua | TT-HD-103 (mau-thuan), TT-LD-014 (ke-thua), TT-TD-001 (trung-lap), TT-TT-108, TT-TT-107 (lam-ro), TT-TCO-006 (cung-ten-khac-nghia), TT-HD-005 (ho-tro), TT-HD-002 (lam-ro) | `docs/LAP_DAO.md` không có trên nhánh Hóa Đạo hay main. Tệp nằm ở `docs/lap-dao-so-phat-trien-2026-12-28`. |

Mọi KU được dùng trong một lát cắt đều có thêm một bằng chứng kiểu `mo-phong`. Bằng chứng này ghi số liệu của lát cắt (§7.5) kèm lời nói rõ rằng bộ chấm vòng tròn: nó chứng minh mã chạy đúng kịch bản, không chứng minh hiệu quả trên người. KU-01 là ngoại lệ, vì KU-01 không chạy trong lát cắt nào.

Chọn loại:
- **KU-15 là `gia-thuyet`.** Luận điểm của nó là giả thuyết về cách người chơi tiếp nhận ngôn ngữ, chưa ai thử. Không thể ghi là `tu-tuong`, vì luật 5 chỉ cho `tu-tuong` từ văn bản đã duyệt.
- **KU-16 là `quyet-dinh-thiet-ke`.** Luận điểm của nó là luật mở khóa im lặng theo pha.

## 2. Nút `tkc.*` (TD-12) → đơn vị Thiên Tàng

Bảy cặp "trùng chủ đề" khớp với danh sách khảo sát §5.6. Các cặp "một phần" do tôi đối chiếu thêm, dựa trên nguồn và nội dung của từng nút. Ánh xạ cũng được ghi trong phần thân của từng TT-HD-1xx. Lược đồ chung của 18 nút là TT-TD-007.

| Nút TD-12 | Tên (Kim) | Đơn vị Thiên Tàng | Mức |
| --- | --- | --- | --- |
| tkc.k01.recovery-floor | Ngưỡng sàn giấc ngủ & phục hồi (0A) | TT-HD-102; TT-HD-115 | trùng (cùng Lim & Dinges 2010); một phần |
| tkc.k01.energy-rhythm | Ghép việc khó vào khung tỉnh táo | TT-HD-102 | một phần (ca kíp) |
| tkc.k03.compassionate-release | Cắt tải có nguyên tắc & tự trắc ẩn | TT-HD-115 | một phần |
| tkc.k03.implementation-intentions | If–Then, WOOP, Khởi thế 2 phút | TT-HD-101; TT-LT-003; TT-TT-111 | trùng. Nút TD-12 ghi Wang 2021 đúng (MCII, Front. Psychol. 12:565202) |
| tkc.k03.environment-friction | Ma sát môi trường thay cho gồng ý chí | TT-LT-003 (vế "ý chí như thiết kế môi trường") | một phần; không có KU |
| tkc.k02.retrieval-active | Truy hồi chủ động | TT-HD-104 | trùng (cùng Adesope 2017) |
| tkc.k02.spaced-interleaving | Giãn cách & xen kẽ | TT-HD-104 | một phần |
| tkc.k02.deliberate-practice | Luyện có chủ đích & phá bình cảnh | TT-HD-105; TT-HD-106; TT-TD-002 | trùng; một phần |
| tkc.k02.teach-back-feynman | Tự giải thích & giảng lại | — | chưa có đơn vị |
| tkc.k04.first-principles-root-cause | Phân rã nguyên lý gốc | TT-HD-107 | một phần (Strong Inference và CVS) |
| tkc.k04.steelman-falsification | Lập luận đối lập & phản chứng | TT-HD-108 | một phần |
| tkc.k05.micro-exclusion | Phép thử loại trừ 7 ngày | — | chưa có đơn vị |
| tkc.k05.vertical-slice | Một lát cắt sống | — | chưa có đơn vị |
| tkc.k05.error-mining | Nhật ký giải phẫu lỗi | TT-HD-113 | một phần |
| tkc.k06.inversion-premortem | Pre-mortem & khung dừng lỗ | TT-HD-108; TT-HD-106 | trùng (cùng Klein 2007, Mitchell 1989); một phần |
| tkc.k08.bottleneck-leverage | Điểm nghẽn & đòn bẩy | TT-HD-110 | trùng (cùng Goldratt & Cox 1984) |
| tkc.k09.clear-request-boundary | Giao tiếp rõ, ranh giới, phản hồi | — | chưa có đơn vị |
| tkc.k10.audited-ai-leverage | Dùng AI có kiểm, giữ năng lực gốc | TT-HD-114; TT-TD-003 | trùng chủ đề, khác nguồn (Dell'Acqua, Bastani so với Budzyń, Bainbridge) |

Bốn nút chưa có đơn vị là `teach-back-feynman`, `micro-exclusion`, `vertical-slice`, `clear-request-boundary`. Chúng là ứng viên nhập kho tiếp theo. Cả 18 nút tự ghi `status: 'active'`, `reviewed_at: 2026-12-29`. Nhãn này tự gắn giống `sandbox_verified` của Hóa Đạo: PR #80 là nháp và có 0 review.

## 3. Cặp trùng và đơn vị chính

Chỉ đặt `don_vi_chinh`, bằng `cong-cu/sua_don_vi.py`. Mỗi lần đặt, công cụ tự thêm một dòng `lich_su` ghi lý do. Không sửa trường nào khác của đơn vị có sẵn.

| Đơn vị phụ | Đơn vị chính | Lý do chọn |
| --- | --- | --- |
| TT-TG-001 | TT-LD-002 | Cùng GAME_VISION §1. TT-LD-002 có 4 nguồn (thêm §2, bàn giao, khảo sát) và nội dung bao trùm, có thêm la bàn ba giá trị. |
| TT-LD-010 | TT-TT-001 | Cùng nguyên tắc 29/12. TT-TT-001 có `phe_duyet.nguon_goc` (`vuong-xac-nhan-trong-kenh`) và lịch sử 4 mục. Lưu ý: TT-LD-010 còn giữ hai nguồn mà đơn vị chính chưa có (issue #60, khảo sát LD-10). |
| TT-TG-002 | TT-LD-003 | Cùng GAME_VISION §4. TT-LD-003 có 5 nguồn (§4, §7, PR #31, PR #79, khảo sát). |
| TT-GCL-004 | TT-LD-003 | Cùng ranh giới "sự tự hiểu nằm ngoài cơ chế". TT-GCL-004 vẫn là nơi duy nhất ghi các hướng cụ thể bị loại (Chân Văn, Lab01). |
| TT-SM-012 | TT-LT-011 | Luận điểm của SM-012 là một phần của LT-011. LT-011 có 6 nguồn, 4 bằng chứng, trong đó 1 `kiem-lai`. TT-SM-012 vẫn là nơi ghi vế "không suy can đảm từ né tránh; hỏi cảm xúc gián tiếp". |

**Đã xét nhưng không gộp.** Các cặp dưới đây có liên hệ `trung-lap` trong `BAN_DO_LIEN_KET.md`, nhưng không phải cùng một tri thức:
- **TT-LT-010 / TT-TCO-002.** Chồng nhau một phần (Thành–Chuẩn–Dụng). Hồ sơ TT-TT-109 ghi LT-09 diễn giải lệch Chiêm Cốt. Gộp lại sẽ che mất tranh chấp này.
- **TT-LD-007 / TT-LT-012.** Đây là hai thang khác nhau, và việc còn thiếu là một bảng quy đổi (TT-TT-115). Chọn một bên làm chính là sai.
- **TT-HD-002 / TT-TD-007.** Hai lược đồ song song (TT-TT-112). Đây là đúng vấn đề mà việc hợp nhất này xử lý bằng ánh xạ, không bằng gộp.
- **TT-GCL-001 / TT-VD-007.** Hai vật khác nhau: Cốt Đài bảy ngày và lề sách Tức Kinh. Nhãn `trung-lap` có vẻ đặt nhầm. Đề nghị đổi thành `ho-tro`; tôi chưa sửa, vì đó là đơn vị của người khác.
- **TT-LD-011 / TT-LT-001.** Chỉ chung một ý (bằng chứng chuyển giao không gợi ý).
- **TT-TT-112, TT-TT-115 → các đơn vị khác.** Đây là hồ sơ mâu thuẫn trỏ tới đối tượng của chúng, không phải bản trùng.

**KU mới trùng với đơn vị có sẵn.** Các cặp này chỉ ghi `trung-lap` trong tệp mới, chưa đặt `don_vi_chinh`:
- KU-03, KU-16 ↔ TT-TD-001
- KU-05, KU-09 ↔ TT-TD-002
- KU-14 ↔ TT-TD-003

Lý do: mỗi bên dẫn một bộ nguồn khác nhau, và bên TD là bản tóm của Truyền Đạo Đợt 3, thường gộp hai KU cùng một luật phân xử. Muốn chọn đơn vị chính thì phải đối chiếu nguồn trước. Việc đó nên làm cùng lúc với việc rà trích dẫn đang chạy.

## 4. Hợp nhất có làm mất thông tin không

Không mất chữ nào. Kiểm khứ hồi tìm thấy đủ 362/362 giá trị. Nhưng một số trường mất cấu trúc máy đọc, vì khuôn TT-KU v0.2 không có chỗ tương ứng:

| Trường Hóa Đạo | Nay nằm ở | Cái mất |
| --- | --- | --- |
| `applicability` (đối tượng) | `pham_vi` (văn bản dịch) + phần thân (JSON nguyên văn) | Không lọc được bằng `tra_kho loc` theo pha hay ngưỡng |
| `absorptionLevel` (1..4) | dòng đầu `chuyen_hoa.huong` | Không còn trường số; `chuyen_hoa.kha_nang` là đánh giá riêng của Thiên Tàng |
| `readDepth`, `readDepthNote` | phần thân + mô tả từng bằng chứng | Không có trường riêng; nhãn của từng nguồn (KU-05) vẫn giữ trong mô tả |
| `confidence` (tự đánh giá) | phần thân | Cố ý không đưa vào `do_tin_cay` (luật khuôn) |
| `status: sandbox_verified` | `phe_duyet.bang_chung` | Từ vựng gốc không còn ở dạng trường; nay là `de-xuat` |
| `reviewTtlDays` | `han_ra_soat` + phần thân | Hóa Đạo không có `reviewed_at`, nên `han_ra_soat` = ngày commit + TTL. Đây là giả định của Thiên Tàng. |
| `group`, `groupLabel` | `nhan` + phần thân | Không có trường nhóm |
| `forIssue81` | phần thân + nhãn `issue #81` | Không có trường boolean |
| `KNOWN_CONFLICT_RESOLUTIONS` (điều kiện, căng thẳng, luật, trạng thái) | phần thân của hai đơn vị trong cặp + `lien_he: mau-thuan` | Không dùng quan hệ `giai-quyet`, vì luật do chính tác giả KU viết và chưa ai duyệt |
| `realExample` | phần thân | |

Phần mã của kho Hóa Đạo không nhập thành đơn vị, vì đó là cơ chế chứ không phải tri thức. Phần này gồm `validateKnowledgeUnit`, `enforceGovernanceGuards`, `detectContradictions`, `proposeCandidateInsight`, `EVIDENCE_TIER` và `ABSORPTION_LEVELS`, và đã có trong TT-HD-001, TT-HD-002.

**Phần Thiên Tàng thêm, không có trong bản gốc:**
- `do_tin_cay`, `chuyen_hoa.kha_nang`, `chung_thuc`
- các `lien_he` ra ngoài nhóm KU
- bằng chứng `mo-phong` của lát cắt và bằng chứng `kiem-lai` của KU-14
- các dòng `phan_chung` mở đầu bằng "Thiên Tàng:"

Mỗi chỗ đều ghi rõ là của Thiên Tàng.

**Giới hạn**
- **Liên hệ một chiều.** Chỉ tệp mới ghi liên hệ; đơn vị có sẵn không được thêm liên hệ ngược. `tra_kho xem` vẫn hiện cả hai chiều.
- **Trích dẫn.** Ngoài Budzyń, tôi không kiểm lại trích dẫn nào. Các mức `vua` dựa trên độ nổi tiếng của nguồn qua đánh giá của tôi, không dựa trên việc đọc bài gốc.
- **TT-LD-010 thiếu nguồn ở đơn vị chính.** Đơn vị chính TT-TT-001 chưa có nguồn issue #60 mà đơn vị phụ TT-LD-010 có. Tác nhân phụ trách nguồn gốc nên chép nguồn này sang bằng `sua_don_vi.py`.
