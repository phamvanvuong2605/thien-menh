# Khảo sát cụm THE-CO — Thế và Cơ, Chiêm Cốt, Giáp Cốt Lục, Cốt Đài, Nhất Niệm

**Người khảo sát:** Claude (phiên phụ của Thiên Tàng 01, Giai đoạn I) · **Ngày:** 30/12/2026 · **Chế độ:** chỉ đọc kho `/home/claude/thien-menh` và GET qua `gh api`. Không sửa nhánh, không mở PR.

**Lưu ý kỹ thuật:** mỗi nhánh trong bản clone chỉ có **một commit** (clone nông), nên không truy được lịch sử sửa đổi trong nhánh. Ngày dưới đây là ngày của commit đầu nhánh hoặc ngày tài liệu tự ghi.

---

## 1. Nguồn đã đọc trực tiếp

| Nguồn | Ngày / commit | Mức đọc | Ghi chú |
|---|---|---|---|
| `main:GAME_VISION.md` | `8b89d65`, 10/12; tài liệu ghi "nghiệm thu 09/12" | Toàn văn mục 0, 4–8 | Mốc chính thức duy nhất có liên quan cụm |
| `main:PROJECT_STATE.md` | `8b89d65` | Lướt | Không có Cốt Đài, Giáp Cốt hay Thế Cơ trong game chính |
| `docs/thien-menh-research-handover:design/research/THIEN_MENH_HANDOVER.md` | `f24224f`, 03/12 | Toàn văn | Bộ nhớ Cốt đạo; có các điểm người chơi đã chấm |
| `docs/md3-chiem-cot-research:design/research/md3-chiem-cot/README.md`, `LUAN_DE_THE_CO.md`, `DINH_HUONG.md`, `QUY_LAO_KHONG_NOI_SE.md` | `79360e7`, 04–05/12 | Toàn văn | Lõi tư tưởng Thế–Cơ vòng Chiêm Cốt |
| `…/TAI_SAN_DE_XUAT.md`, `COT_KINH.md` | như trên | Đọc ~1/3 | |
| `…/LAB01_BAO_CAO.md` | như trên | Đọc §0–§1A và mục lục | Phát hiện dựa trên mô phỏng 30 ngày một người dựng ("Hạ") |
| `…/LAB01_BA_MUOI_NGAY.md`, `MO_PHONG_SAU_TINH_HUONG.md`, `CHIEM_TU_MAU.md`, `HINH_THAI_VA_AM.md`, `MANH_CHIEM_MAU.json` | như trên | Không đọc | Chỉ biết qua README |
| `docs/md3-nhat-niem-thanh-tuu:design/research/md3-nhat-niem/README.md`, `NHAT_NIEM_THANH_TUU.md` | `5d3e13e`, 05/12 | README toàn văn; tài liệu chính đọc §0–§1 (~1/3) | 9.722 từ |
| `claude/md3a3-ngo-dao:design/md3a3/DAO_LUAN.md` (trùng nguyên văn bản ở `design/md3a3-ngo-dao`), `DESIGN_HANDOVER.md` | `f0de1a1` / `2b8ec7a`, 03–04/12 | DAO_LUAN toàn văn; HANDOVER mục "Quyết định" | NGHIEM_DAO chỉ xem đề mục |
| `docs/giap-cot-luc-vision:design/ma-dao/GIAP_COT_LUC_VISION.md` | `31aa4d2`, 03/12 | Toàn văn | |
| `review/cho-duyet-2026-12-26:review/2026-12-26/README.md`, `01-LUAN-DE-VA-CONG-BAO.md`, `04-PROMPT-CLAUDE.md`, `05-MOC-KIEM-DUYET.md` | `03a14b2`, 26/12 | Toàn văn | Hồ sơ chờ Vương duyệt |
| `…/pc/GIAP-COT-LUC.md`, `-SO-HAI-LICH.md`, `-DOI-CHIEU.md`, `-CAI-GIA-TICH-LUY.md` | 23–24/12 | Toàn văn | Giáp Cốt Lục bản PC (Max/Astra) |
| `…/03-DONG-THOI-GIAN.md` | 26/12 | Lướt | Truy nguồn các bàn giao trong Issue #49 |
| `claude/amazing-brown-glst8v:design/research/the-co/00_KET_LUAN.md`, `02_KET_QUA_NGUOI_THAT.md`, `03_KHAO_NGUON.md`, `05_BAN_GIAO.md` | `f1bb60c`, 29/12 | Toàn văn | Vòng I |
| `…/the-co/04_PHUONG_PHAP_VA_PHEP_THU.md` (nửa đầu), `06_PHEP_THU_NGUOI_THAT.md` (đầu trang) | như trên | Lướt | `01_DE_CUONG_KHOA.md` không đọc |
| `…/the-co-ii/00_KET_LUAN.md`, `01_HOI_CO.md`, `05_KET_QUA.md`, `06_BAN_GIAO.md`, `02_NGHIEN_CUU.md` (bản đồ giả thuyết) | như trên | Toàn văn / lướt | `03`, `04` không đọc |
| `…/the-co-iii/00_KET_LUAN.md`, `04_CHUYEN_GIAO.md`, `05_PHAN_BIEN.md`; `01_KHUNG_VA_BAN_DO.md` mục 1, 3, 6; `03_KHAO_NGUON.md` bảng nguồn | như trên | Toàn văn / lướt | `02_HOP_DONG_KIEM_DINH.md` không đọc |
| `…/lab/**` | như trên | Chỉ liệt kê tên tệp và `<title>` | Nguyên mẫu: *Cửa còn mở*, *Một chuyện sắp ngã ngũ* (phiếu người thật), *Dòng ngày biết lúc*, *Khúc suối hạc bỏ*. Không chạy |
| `research/luyen-tam-vong-4:docs/luyen-tam/LT-09/the-va-co.md` | `4c7f145`, 29/12 | Toàn văn | Giống hệt bản ở vòng 2 và 3 (cùng md5) |
| PR #10–#48 (trạng thái), #23, #28 (body), #36 (body); bình luận PR #23, #25, #26, #27, #28 | GitHub | Lướt | |
| Issue #49, các bình luận có chữ "Giáp Cốt Lục" hoặc "Thế Cơ" | 23–24/12 | Chỉ đọc 300 ký tự đầu mỗi bình luận | Mọi bình luận cùng đăng từ tài khoản chủ dự án, nội dung do các agent Max/Astra viết |

## 2. Nguồn chỉ được nhắc đến

| Nguồn | Nhắc ở đâu | Tình trạng |
|---|---|---|
| Bình luận "Xương là phần còn lại" và "Chân Văn — biến hiểu mình thành tu vi" (PR #20) | HANDOVER §3.1, GAME_VISION §4 | Không mở |
| Bình luận "Cốt tu là người đọc vết nứt" (PR #26, 7376257478) | HANDOVER §4, LUAN_DE_THE_CO | Chỉ đọc đoạn đầu do API cắt |
| `exp/nc2-thien-co` (PR #44, Thiên Cơ "Thấy quy luật của chính mình") | LT-09 phần kế thừa | Có nhánh, không đọc. Thuộc cụm Thiên Cơ |
| Kiến Mệnh, TN1, TN2, Truyền Đạo, Lập Đạo, Dòng ngày (`claude/pensive-brown-4mxjs7`, PR #71) | the-co-ii/01 | Không đọc, thuộc cụm khác |
| "Ngã Rẽ", "Quan Mệnh", "Thế Cơ cũ" | the-co/00 cuối trang | Không xác định được nhánh cụ thể |
| Gói ZIP PC trên thư viện ChatGPT | review README, Issue #49 | Không truy cập được |
| Phiên Claude "Thiên Mệnh: Thế và Cơ" ngày 29/12 | đề bài của phiên này | Chỉ thấy sản phẩm trên nhánh; không thấy hội thoại, nên không kiểm được các câu "người sáng lập đã…" |

## 3. Trạng thái phê duyệt

**Đã vào main (chính thức):** chỉ `GAME_VISION.md` (PR #31, merge 09/12; tài liệu ghi *"Chủ dự án nghiệm thu ngày 09/12/2026"*). Nó chạm cụm này ở ba chỗ:
- §4: *"Sự tự hiểu nằm hoàn toàn ngoài cơ chế của game (chủ dự án quyết định ngày 09/12/2026) … Các hướng nghiên cứu xem sự tự hiểu là một nguồn sức mạnh (Chân Văn 'biến hiểu mình thành tu vi', 'Nghiệm → Nhãn quan' ở Lab01) không được đưa vào tầm nhìn."*
- §5: lời người chơi chủ động khắc (ví dụ "ý định, dự liệu, lời tự giải trong Cốt tu") là sự kiện, được lưu và đưa lại cho chính người chơi, kể cả theo nhịp thời gian. Game không diễn giải những lời ấy.
- §6: Quy Lão là "người giữ dấu thời gian", luật *từng, đang, nếu* "đang được nghiên cứu"; *"Phần Quy Lão và lời dẫn trong nguyên mẫu Cốt Đài Ngộ Đạo được chấm Chưa đạt."*

Trong game chính (`main:game/`, `ui/`) không có mã Cốt Đài, Giáp Cốt hay Thế Cơ. Tôi đã kiểm bằng `git grep`.

**PR đóng, không merge, kèm ghi chú "bảo lưu":** #21, #22 (MD3a, MD3a.1), #23 (Giáp Cốt Lục), #24 (MD3a.2), #25, #26 (MD3a.3), #27 (Handover), #28 (Chiêm Cốt). Tất cả đóng ngày 09/12 với cùng một lời: *"Bảo lưu (chủ dự án quyết định ngày 09/12/2026). PR này được đóng để làm gọn danh sách PR, KHÔNG xóa nhánh và không mất dữ liệu; có thể mở lại bất cứ lúc nào."* **Đóng không có nghĩa là bác bỏ.** Đóng là để dọn danh sách sau khi GAME_VISION lên main. Cùng lời ấy cũng nói: *"Những phần đã nghiệm thu (trước tiên là Cốt Đài MD3a.2) sẽ được chắt lọc sang một nhánh mới từ main."* Việc chắt lọc ấy là PR #36, hiện vẫn **mở** ở dạng nháp.

**Điểm chủ dự án đã chấm (theo HANDOVER §2, tài liệu ghi "Các đánh giá là của người chơi"):**
- MD3a.2: 7 tiêu chí Tốt, 5 Khá, không tiêu chí nào Chưa đạt. Nền mỹ thuật "phải bảo toàn".
- MD3a.3 pha A (Cốt Đài Ngộ Đạo): 3 Tốt, 2 Khá, 8 Chưa đạt. Phần Chưa đạt gồm Gieo/Luyện/Khai, Quy Lão, lời dẫn, nhạc, giá trị quản lý thời gian và sức hấp dẫn lâu dài. Ghi rõ *"KHÔNG nghiệm thu toàn bộ/merge."*
- Giáp Cốt Lục: *"tầm nhìn đã được người chơi yêu cầu bảo lưu"* (HANDOVER §3.2). Đây là lệnh bảo lưu, không phải duyệt cơ chế.

**Chưa có PR (nháp trên nhánh):**
- `docs/md3-nhat-niem-thanh-tuu`.
- `claude/lab01-ba-muoi-ngay`: nguyên mẫu `?khac=5`. Tài liệu Nhất Niệm ghi Lab01 *"đang bảo lưu, E1–E10 Chưa đạt"*. Tôi không tìm thấy biên bản gốc của lần chấm này.
- `claude/amazing-brown-glst8v` (Thế và Cơ I–III).
- `review/cho-duyet-2026-12-26`. Bảng `05-MOC-KIEM-DUYET.md` ghi "Giáp Cốt Lục / So hai lịch … Chưa xác nhận".

**Câu "đã duyệt" do tài liệu tự nói, tôi không kiểm được nguồn:**
- `the-co/06_PHEP_THU_NGUOI_THAT.md`: *"chủ dự án đã duyệt bảng ngưỡng ngày 29/12/2026 (giờ UTC), khi chưa mời ai"* và *"TẠM HOÃN theo lệnh của người sáng lập (Thế và Cơ II)"*.
- `the-co-iii/04_CHUYEN_GIAO.md`: *"Theo quyết định của chủ dự án, đây là cải tiến riêng biệt"*. Câu này nói về phiếu "Mai là hạn".
- `the-co-ii/01`: *"Người sáng lập dùng thử: như điền khảo sát"*.

Ba câu này chỉ có trong tài liệu, không có trên GitHub. Không được coi là phê duyệt cơ chế.

**Tài liệu tự gắn trạng thái quá mức:** LT-09 viết *"Thiên Mệnh đã chốt một quy luật cực sắc"* về Thành–Chuẩn–Dụng. Thực tế đó là đề xuất trong PR #28, chưa được duyệt.

---

## 4. Đơn vị tri thức

### TCO-01 · Thế và Cơ: tương lai đã có mặt trong cách bày hiện tại
- **Luận điểm:** Không ai nhìn thấy tương lai. Chỉ thấy được phần của tương lai đã có trong hiện tại. *Thế* là kết cục nếu cứ thế này, cộng với phần còn đổi được. Thế nằm ở **cách bày** (ai phải đợi ai, cái gì cần cái gì), không nằm ở phẩm chất con người. *Cơ* là **một việc gọi được tên, trong một quãng gọi được tên, mà để qua đi thì mất đáng kể**. Vòng I tách hai chữ: 幾 là điềm (để thấy), 機 là lẫy (để bật). Cơ chỉ dùng được khi điềm tới trước lúc lẫy khép.
- **Nguồn:** `docs/md3-chiem-cot-research:…/LUAN_DE_THE_CO.md` §0–§2. `amazing-brown:design/research/the-co/00_KET_LUAN.md` và `03_KHAO_NGUON.md` §1–2.
- **Loại:** tư tưởng kèm quyết định thiết kế. Việc tách 幾/機 được vòng I tự nhận là *"cách phân tích của công trình này, không phải học thuyết cổ"*.
- **Bằng chứng:** cổ văn (Hệ Từ hạ 「知幾其神乎」, Lão Tử 64 「其未兆易謀」, Tôn Tử thiên Thế, Hàn Phi *Nan Thế*). Phần lớn mang dấu \*, tức chưa đối chiếu nguyên văn. Vòng I còn dẫn Jullien và lời phê của Billeter (2006).
- **Phản chứng:** chính vòng I chỉ ra người xưa tự cãi nhau. Ví dụ thiên Hình của Tôn Tử viết 「勝可知而不可為」; điển 守株待兔 chế việc đem lệ cũ áp vào thời mới.
- **Độ tin cậy:** vừa. Đây là khung khái niệm dùng tốt và đã được ba vòng sau giữ lại. Nhưng nó là định nghĩa, không phải phát hiện.
- **Trạng thái:** đề xuất, chưa duyệt.
- **Liên hệ:** Thiên Cơ (NC2), Luyện Tâm LT-09, Kiến Mệnh.
- **Chuyển hóa:** làm từ điển chung cho mọi AI khi nói về thời điểm. Chứng thực: kiểm từng câu thoại, câu nào nhắc tới một "Cơ" phải gọi được tên việc, quãng và cái giá nếu chờ.

### TCO-02 · Thành – Chuẩn – Dụng: không thưởng theo độ khớp dự đoán
- **Luận điểm:** Một lời dự báo "tốt" theo ba nghĩa độc lập nhau. *Thành* là nói thật lòng. *Chuẩn* là khớp với điều xảy ra. *Dụng* là giúp quyết định tốt hơn. Người chiêm chỉ nắm trọn được Thành. Nếu thưởng theo Chuẩn, người chơi sẽ chỉ dám đoán an toàn (Goodhart). Nếu thưởng cho "đoán sai mà có ích", người chơi sẽ cố đoán bi quan để được phá.
- **Nguồn:** `LUAN_DE_THE_CO.md` §1.5, §4.3, §7. LT-09 §1. the-co-ii/01 bảng "Đứng vững".
- **Loại:** có căn cứ khoa học (khung lý thuyết) kèm quyết định thiết kế.
- **Bằng chứng:** Murphy, *Weather and Forecasting* 8 (1993). FitzRoy 1863. Đây là lý thuyết đánh giá dự báo, không phải thực nghiệm trên người.
- **Phản chứng:** Dụng gần như không đo được với từng cá nhân, vì không có nhân chứng cho kịch bản "nếu không chiêm thì sao". LT-09 lại đề nghị *"Chấm điểm Brier trung thực"*, tức là chấm Chuẩn, đi ngược luận điểm này (xem §5.6).
- **Độ tin cậy:** cao về khái niệm, chưa kiểm về hiệu ứng lên người chơi.
- **Trạng thái:** đề xuất. Cần đối chiếu với *Chân Thời* của MD3a.3, vốn thưởng khi giờ bắt đầu khớp giờ hẹn, tức là thưởng theo Chuẩn. Luận đề ghi: "Không đề nghị đổi bây giờ".
- **Liên hệ:** Thiên Cơ, Luyện Tâm (chống tối ưu chỉ số), M1.5 "ghi giờ hoàn thành".
- **Chuyển hóa:** thành luật kiểm cơ chế: không phần thưởng nào được tăng theo độ khớp giữa dự đoán và kết quả. Chứng thực: rà mã, như với Chân Thời; mô phỏng chiến lược "đoán an toàn" xem có lợi hơn không.

### TCO-03 · Chiêm Thế có điều kiện và luật Giô-na: game không nhận công
- **Luận điểm:** "Nếu cứ nếp này, ta sẽ dậy 7:30" là lời *Chiêm Thế*: viết ra để bị phá. Nó khác *Chiêm Định*: dự đoán thật sau khi đã chuẩn bị. Không ai kiểm chứng được phản thực tế trong đời người, nên game **không bao giờ được nói "nhờ lời chiêm, ngươi đã…"**. Vòng III mở rộng luật này thành ranh giới nền: thế giới game chạy lại được nên được quyền kể công; đời người không chạy lại được nên không được.
- **Nguồn:** `LUAN_DE_THE_CO.md` §3.2, §6 mục 4. `LAB01_BAO_CAO.md` §0 điểm 3 (tự rút lại "Thế gãy tự động"). `the-co-iii/01` §1 và `04_CHUYEN_GIAO.md` "Cho Thiên Cơ".
- **Loại:** quyết định thiết kế có nền lý luận nhân quả.
- **Bằng chứng:** vòng III dẫn Pearl 2009 và Halpern & Pearl 2005, kèm mô phỏng nội bộ. Ngụ ngôn Giô-na và Liễu Phàm Tứ Huấn chỉ dùng làm hình ảnh.
- **Phản chứng:** vòng III tự chỉ ra phép "bỏ việc A đi thì sao" bỏ sót trường hợp hai việc đỡ cho nhau. Phải thử bỏ theo cặp.
- **Độ tin cậy:** cao. Đây là ranh giới chặt nhất và nhất quán nhất của cả cụm qua bốn vòng.
- **Trạng thái:** đề xuất. Rất gần GAME_VISION §7: *"không suy diễn cảm xúc, động cơ … phản hồi dựa trên điều đã xảy ra"*.
- **Liên hệ:** Thiên Cơ, Kiến Mệnh, Hóa Đạo (dựng thế giới).
- **Chuyển hóa:** cấm mẫu câu "nhờ A nên B" khi nói về đời người chơi; cho phép mẫu ấy khi nói về thế giới. Chứng thực bằng bộ lọc tự động trên câu sinh ra.

### TCO-04 · Luật ba thì của Quy Lão, luật không Barnum, luật Croesus
- **Luận điểm:** NPC và Thiên Cơ chỉ nói ở thì **TỪNG**, **ĐANG**, **NẾU** về đời thật của người chơi. Chữ "sẽ" chỉ thuộc về người chơi. Mọi dấu hiệu phải sinh từ dữ liệu của chính người ấy, không dùng câu sấm chung cho mọi người. Hình ảnh được phép mơ hồ, nhưng dữ kiện bên dưới luôn xem được nguyên văn.
- **Nguồn:** `QUY_LAO_KHONG_NOI_SE.md` (toàn văn), `LUAN_DE_THE_CO.md` §6, `DINH_HUONG.md` §6 luật 5. Vòng I giữ lại ở `the-co/00` cuối trang, vòng II ở `the-co-ii/06` §2.
- **Loại:** quyết định thiết kế (ngữ pháp lời thoại) và phát hiện độc đáo.
- **Bằng chứng:** Forer 1949 (\*), Oettingen & Mayer 2002, Liễu Phàm Tứ Huấn. Luật này chưa được thử trên người.
- **Phản chứng:** chính tài liệu ghi *"Luật có thể làm lời thoại gượng"*. Trên thực tế, phần Quy Lão của MD3a.3 bị chấm Chưa đạt. Nhưng đó là phiên bản trước khi có luật ba thì, nên chưa nói được gì về luật.
- **Độ tin cậy:** vừa đến cao về tính đúng đắn đạo lý. Chưa biết về sức hấp dẫn.
- **Trạng thái:** GAME_VISION §6 ghi *"đang được nghiên cứu"*. Đây là đơn vị gần với chính thức nhất trong cụm.
- **Liên hệ:** Văn Đạo, Truyền Đạo, giọng NPC (GAME_VISION §5: "không nói thay người chơi").
- **Chuyển hóa:** xem hồ sơ chuyển hóa 6.1.

### TCO-05 · Khắc trước khi lửa chạm; hốc "khi… ta…"
- **Luận điểm:** Bốn điều kiện để một lời chiêm đi tới hành động: (1) cụ thể về lúc và chỗ, không về kết quả; (2) gắn với bối cảnh, không gắn với ý chí; (3) khắc trước, để trí nhớ không sửa được lời đoán; (4) kết thúc không xấu hổ.
- **Nguồn:** `LUAN_DE_THE_CO.md` §2, §3.4 (tổng hợp). DINH_HUONG tầng 2.
- **Loại:** có căn cứ khoa học.
- **Bằng chứng tài liệu dẫn:** Fischhoff & Beyth 1975 (thiên lệch nhìn lại). Gollwitzer & Sheeran 2006, 94 phép thử, d = 0,65. Neal, Wood, Wu & Kurlander 2011 (thí nghiệm bỏng ngô). Buehler, Griffin & Ross 1994. Wohl, Pychyl & Bennett 2010. Oettingen & Mayer 2002. Tôi đối chiếu bằng trí nhớ thì các con số của Gollwitzer–Sheeran và Webb–Sheeran khớp với hiểu biết của tôi, nhưng **không kiểm lại bằng tra cứu trong phiên này**.
- **Phản chứng:** đây là trung bình nhóm, hiệu ứng thật có thể nhỏ hơn do thiên lệch công bố. Nhất Niệm §1.3 ghi MCII qua văn bản có g = 0,277, thấp hơn rõ so với tương tác người–người (0,465).
- **Độ tin cậy:** cao về nền khoa học. Thấp về hình thức trong game: MD3a.3 từng có "dự liệu trước" nhưng bị chấm Chưa đạt (LAB01 §0, phát hiện 1).
- **Trạng thái:** đề xuất.
- **Liên hệ:** Bế quan, Thủ Xả, Luyện Tâm, Nhất Niệm (bước Toản).
- **Chuyển hóa:** cho người chơi ghi điều kiện "khi…" kèm việc nhỏ ngay trước lúc bắt đầu, và lưu lời đoán trước khi biết kết quả. Chứng thực: so tỉ lệ bắt đầu đúng lúc giữa hai nhóm có và không có hốc, trên người thật.

### TCO-06 · Cơ hiếm; im lặng là một năng lực
- **Luận điểm:** Phần lớn thời điểm không có Cơ nào. Một công cụ ngày nào cũng tìm ra "điểm then chốt" là công cụ đang bịa. Thiên Cơ cần nói được những câu như *đã khép*, *để yên cũng tới*, *chưa vội*. Và *"máy im chỉ là máy im"*: không được hiểu sự im lặng là "mọi thứ ổn".
- **Nguồn:** `the-co/04` (G6, phát hiện 3), `the-co/05` mục 2, `the-co-ii/02` (Thuận Thế, "Điều không được tuyên bố"), `the-co-iii/00` phát hiện 4.
- **Loại:** phát hiện độc đáo. Bằng chứng là mô phỏng.
- **Bằng chứng:** tình thế dựng có lời giải biết trước. Ở loại rộng rãi chỉ có 1 trên 2.673 lúc là Cơ. Khi còn rảnh tay và chuyện còn ngỏ, khoảng 25% lúc có giá chờ từ 2 điểm trở lên. Vòng III: hơn nửa số họ mô hình gần như không có điểm đòn bẩy. Nguồn ngoài: O'Brien và cộng sự 2023 (tín hiệu báo trước kém trên dữ liệu hồ thật).
- **Phản chứng:** tỉ lệ này phụ thuộc vào cách dựng tình thế. Mô phỏng không cho biết đời người có bao nhiêu Cơ.
- **Độ tin cậy:** vừa. Hướng thì chắc, con số chỉ thuộc mô phỏng.
- **Trạng thái:** đề xuất.
- **Liên hệ:** Thiên Cơ (Bàn hôm nay, Điểm Xoay), quyền im lặng (GAME_VISION §7).
- **Chuyển hóa:** đặt trần tần suất cho lời gợi ý; trạng thái "không có gì cần làm" là kết quả hợp lệ. Chứng thực: đếm tỉ lệ lời gợi ý bị người chơi tắt hoặc bỏ qua.

### TCO-07 · Hai cửa khép: cửa của luật và cửa của người
- **Luận điểm:** Hạn chót chính thức (cửa của luật) thường khép muộn. Người trong cuộc bỏ đi (cửa của người) thường khép sớm hơn nhiều. Ai chỉ canh hạn chính thức là canh nhầm cửa. Ngay sau một lần vấp có một quãng ngắn, có tên và có hạn, mà ở đó hai nhóm người tách hẳn nhau.
- **Nguồn:** `the-co/02_KET_QUA_NGUOI_THAT.md` §1, §4. `the-co/05` "Còn mở" mục 2.
- **Loại:** có căn cứ trên dữ liệu thật, nhưng chỉ là quan sát.
- **Bằng chứng:** OULAD (Kuzilek và cộng sự 2017; 32.593 lượt học). Trong 13.432 người không qua môn, 18,8% đã rời đi trước ngày khai giảng, 35% trước ngày 56. Hết đường về mặt điểm số thì chỉ xảy ra từ ngày 140. Sau khi bỏ một bài lớn mà vẫn còn ở lớp, chỉ 24% nộp bài kế tiếp. Nhóm nộp có 59,1% qua môn, nhóm không nộp có 6,1%.
- **Phản chứng:** tài liệu tự cảnh báo *"Không được đọc thành 'nộp bài kế thì tỉ lệ qua tăng mười lần'"*, vì đây không phải thử nghiệm can thiệp. Mẫu là người lớn học từ xa ở Anh.
- **Độ tin cậy:** cao về mô tả, thấp về nhân quả. Đây là **đơn vị duy nhất của vòng Thế–Cơ dựa trên dữ liệu người thật quy mô lớn**.
- **Trạng thái:** đề xuất.
- **Liên hệ:** Nhất Niệm (lần trở lại sau quãng vắng; Milkman 2021), Luyện Tâm, Thủ Xả.
- **Chuyển hóa:** chú ý đặc biệt tới khoảnh khắc đầu tiên sau một lần lỡ, nhưng không phạt và không đếm chuỗi. Chứng thực: thử nghiệm ngẫu nhiên, đúng như tài liệu đề xuất.

### TCO-08 · "Người kể có thể bỏ sót" và năm câu hỏi lại: thắng trên AI, thua trên người
- **Luận điểm:** Khi chuyện đã được kể đủ, chọn việc nào không còn khó. Chỗ khó là biết lời kể đang thiếu gì. Vòng I đưa ra một lời báo (người kể có thể bỏ sót) cùng danh mục năm chỗ nên hỏi lại. Gói này giúp trợ lý AI lập kế hoạch tốt hơn. Vòng II bỏ gói này sau khi người sáng lập tự thử và thấy *"như điền khảo sát"*.
- **Nguồn:** `the-co/00`, `04` (G7, G9, G10), `05` mục 1. `the-co-ii/01` bảng "Gãy", `02` bản đồ giả thuyết.
- **Loại:** giả thuyết. Vòng I ủng hộ trên mô phỏng có AI, vòng II bác trên trải nghiệm.
- **Bằng chứng:** G7 trượt (67,9 so với 67,7, tối ưu 68,4). G10a +2,65 [1,19; 4,36] trên 40 chuyện dựng, AI chấm. G9 "hỏi cửa trước" cho kết quả âm. Phản chứng: lần tự thử của người sáng lập (một người, không thuộc mẫu nghiên cứu). Ba công trình khác (Kiến Mệnh, TD) cũng vấp cùng một vấn đề biểu mẫu.
- **Độ tin cậy:** thấp với dạng biểu mẫu. Vòng I tự nhận chưa biết cơ chế: lợi ích *"không tới từ chính các câu được hỏi"*.
- **Trạng thái:** đã bị chính công trình bỏ. Đề cương 32 người thật bị tạm hoãn.
- **Liên hệ:** Kiến Mệnh G3, Truyền Đạo, Thiên Cơ.
- **Chuyển hóa:** chỉ còn một dòng nhắc trong lời dặn hệ thống cho AI, không còn là biểu mẫu cho người. Chứng thực: tách ba nhánh (chỉ lời báo, chỉ danh mục, cả hai), như vòng I tự đề xuất.

### TCO-09 · Cơ của một ngày là hai dòng đã ghi mà chưa ai đặt cạnh nhau
- **Luận điểm:** Cơ là nơi ba điều gặp nhau: có thứ sắp không quay lại được, việc cần làm lúc này còn nhỏ, và người trong cuộc chưa thấy hai điều ấy dính với nhau. Muốn thấy chỗ ấy phải hiểu nghĩa câu chữ, nên luật thì không làm được, AI mạnh thì làm được. Không có AI, sản phẩm chỉ nên làm thay đổi nhỏ nhất: ghi thêm *"Mai là hạn"* trên hàng việc sót.
- **Nguồn:** `the-co-ii/00`, `05`, `06` §1. `the-co-iii/04` "Phiếu riêng cho Dòng ngày". Ý gần nhất có từ LAB01 §0 phát hiện 3: hiểu biết lớn nhất đến từ *"hai câu của chính người chơi nằm cạnh nhau"*.
- **Loại:** phát hiện độc đáo. Bằng chứng là AI viết đề, AI chấm.
- **Bằng chứng:** 48 lần mở sổ. AI lớn trúng 11/12 cảnh nên nói, lỡ lời 0/12 cảnh nên im. Luật chỉ được 4/14. Với AI nhỏ, ba câu tự hỏi nâng số câu đáng nói lên 8/8 (chấm lại 7/6). Con số 24/26 của bản 4 đã bị rút lại vì sai phép đếm. Tài liệu ghi *"Chưa ai ngoài đời dùng thử."* Dữ liệu thật: OULAD 55% nộp sát hạn, nhịp riêng tương quan 0,44 nhưng chỉ giảm sai số 5–10%.
- **Phản chứng:** với mô hình mạnh, Thế Cơ không thêm được gì. AI đọc sổ đụng tới riêng tư và chi phí. Vòng III ghi phần này *"chưa được duyệt"*.
- **Độ tin cậy:** thấp đến vừa. Trực giác tốt, kỷ luật tự phản biện tốt, nhưng chưa có người dùng thật.
- **Trạng thái:** phiếu "Mai là hạn" được tài liệu ghi là cải tiến riêng do chủ dự án quyết; tôi không kiểm được. Phần AI đọc sổ thì chưa duyệt.
- **Liên hệ:** Dòng ngày (PR #71), Thiên Cơ, Kiến Mệnh ("sổ nhớ điều người ta quên kể"). Vòng II còn liệt kê sáu lỗi của Dòng ngày (ví dụ `dayMove` ghi đè ngày cũ).
- **Chuyển hóa:** xem hồ sơ 6.3.

### TCO-10 · Kiến Cơ chỉ chơi được ở nơi game hiểu trọn luật: thế giới của chính nó
- **Luận điểm:** Thiên Mệnh có thể tự có năng lực Thế–Cơ mà không cần AI, nhưng chỉ trong thế giới của nó, vì ở đó chạy lại được và so được phản thực tế. *Khúc suối hạc bỏ* là một nơi mà điều mới chỉ tới khi người chơi đã dọn đường từ trước. Thế giới tự chạy lại rồi mới kể việc nào đã làm nên kết quả. Muốn có Kiến Cơ phải dựng đủ bốn thứ: một cái cửa chỉ mở khi đủ điều kiện; điều kiện cần thời gian mới thành; vài lời giải đều hợp lý nhưng chỉ một cái đúng; và một ngả không ai trong thế giới nhắc tới.
- **Nguồn:** `the-co-iii/00`, `04_CHUYEN_GIAO.md`, `05_PHAN_BIEN.md`. Nguyên mẫu `lab/the-co-iii/khuc-suoi-hac-bo.html`.
- **Loại:** phát hiện độc đáo kèm quyết định thiết kế. Bằng chứng là mô phỏng.
- **Bằng chứng:** 189 thung lũng mô phỏng. Người để ngỏ nhiều lời giải đưa được hạc về ở 95%. Người theo điều mình tin nhất được 49%. Người tin sai mà không sửa được 0%. Ba phiên AI phản biện. Đã rút kết luận chính của bản nháp ("hiểu sai mà tính toán thì tệ hơn chạm bừa"). Nguồn ngoài có DOI, phần lớn đọc qua tóm tắt. Tôi kiểm ngẫu nhiên một nguồn bất thường: việc rút bài Ariely & Wertenbroch 2002 tháng 9/2026 là **có thật** ([Retraction Watch](https://retractionwatch.com/2026/09/03/procrastination-study-duke-dan-ariely-psychological-science-data-colada-tampering-retraction/), [SAGE](https://journals.sagepub.com/doi/full/10.1177/09567976261460772)).
- **Phản chứng:** tài liệu tự ghi lời giải đúng luôn nằm trong ba lẽ của người thôn, còn đời thì không cho trước danh sách ấy. Bấm bừa vẫn hay ra kết quả (128/150). *"Chưa người thật nào chơi thử."*
- **Độ tin cậy:** vừa với tư cách nguyên lý dựng thế giới. Chưa biết gì về trải nghiệm.
- **Trạng thái:** đang chờ chủ dự án quyết. Câu hỏi đặt ra: *"có muốn thế giới Thiên Mệnh có những nơi như khúc suối này không"*.
- **Liên hệ:** Hóa Đạo (PR #82), Tây Lĩnh (PR #38/#39), Kiến Mệnh, GAME_VISION §2 "mục tiêu mở ra điều đáng tò mò".
- **Chuyển hóa:** xem hồ sơ 6.2.

### TCO-11 · Bốn cửa hẹp từ Niệm đến Thành
- **Luận điểm:** Khoảng cách giữa muốn và đạt dồn vào bốn chỗ: lúc bắt đầu, lúc ước lượng, lúc trở lại sau gián đoạn, và lúc biến điều đã biết thành điều dùng được. Lần trở lại đầu tiên sau quãng vắng quan trọng hơn chuỗi ngày không đứt. Quản lý thời gian giúp sống tốt hơn rõ hơn là giúp làm được nhiều hơn.
- **Nguồn:** `docs/md3-nhat-niem-thanh-tuu:…/NHAT_NIEM_THANH_TUU.md` §0–§1.
- **Loại:** có căn cứ khoa học. Phần ghép vào sáu bước bói giáp cốt (Niệm → Toản → Chước → Triệu → Nghiệm → Phục) là luận đề sáng tạo.
- **Bằng chứng tài liệu dẫn:** Webb & Sheeran 2006 (ý định đổi d 0,66, hành vi đổi d 0,36). Milkman và cộng sự 2021, *Nature*, 61.293 người, 54 can thiệp. Buyalskaya và cộng sự 2023, *PNAS*. Aeon và cộng sự 2021, 158 nghiên cứu. Dunlosky và cộng sự 2013. Ghibellini & Meier 2025 (Ovsiankina có, Zeigarnik không phổ quát). Tài liệu dùng nhãn [Tranh cãi] và [Kinh nghiệm] rất có kỷ luật, và chủ động loại các con số lưu hành không có nguồn ("23 phút", "25/5 Buffett", "21 ngày").
- **Phản chứng:** chính tài liệu phê Lab01. Quy Lão gần như im lặng thì mâu thuẫn với dữ liệu MCII (tương tác người–người mạnh hơn). Thưởng theo "Lửa" là thưởng đầu vào, có thể khuếch đại người chăm nhưng sai hướng.
- **Độ tin cậy:** cao về khảo sát. Đây là tài liệu nguồn cẩn thận nhất của cụm.
- **Trạng thái:** nháp, chưa có PR. Tài liệu đề nghị người chơi quyết ba việc; chưa thấy quyết định nào.
- **Liên hệ:** Luyện Tâm, Truyền Đạo (truy hồi và dàn trải), Thiên Cơ, Ngọn Đèn.
- **Chuyển hóa:** thiết kế quanh bốn khoảnh khắc thay vì quanh chuỗi ngày. Chứng thực: đo tỉ lệ quay lại sau 1, 3, 7 ngày vắng.

### GCL-01 · Giáp Cốt Lục: thời gian khắc cốt (tầm nhìn)
- **Luận điểm:** *"Cốt tu không cầu thời gian ngừng trôi, mà khiến thời gian trở thành một phần của chính mình."* Bảy mảnh trên Cốt Đài chỉ là cửa sổ nhìn vào bảy ngày, không phải giới hạn đời người. Mỗi mảnh lưu một phần con người lúc ấy: mục tiêu, trở ngại, dự liệu, hành động, nghỉ, đổi hướng. Một năm sau, giá trị của mảnh không nằm ở độ hiếm hay sức mạnh. Thiên Bàn là thời gian hiện tại, Giáp Cốt Lục là điều thời gian để lại.
- **Nguồn:** `docs/giap-cot-luc-vision:design/ma-dao/GIAP_COT_LUC_VISION.md`. PR #23. HANDOVER §3.2. DAO_LUAN.
- **Loại:** tư tưởng (Thiên Đạo).
- **Bằng chứng:** không có. Đây là tầm nhìn.
- **Giới hạn đã biết:** bản lưu v2 chỉ giữ chi tiết 120 ngày, 400 lượt bắt đầu, 3.660 ngày Ấn ký. DAO_LUAN ghi *"chưa có lưu trữ đầy đủ nhiều năm"*.
- **Độ tin cậy:** không áp dụng. Giá trị của đơn vị này là định hướng.
- **Trạng thái:** người chơi yêu cầu bảo lưu. Nguyên tắc cốt lõi đã thấm vào GAME_VISION §5 (lời khắc là sự kiện, được đưa lại theo nhịp thời gian, người chơi có quyền xóa và xuất). Hình thái Cốt Đài thì đang ngủ: PR #36 vẫn mở, không có vòng mới sau 05/12.
- **Liên hệ:** Thiên Địa Ký (ký ức thế giới), Ngọn Đèn/Hồi Âm (M1), Tàng Kinh Các, Thiên Tàng.
- **Chuyển hóa:** đây là nguyên tắc lưu trữ dài hạn cho mọi dấu vết người chơi. Chứng thực: đặc tả chính sách lưu giữ, xóa và xuất nhiều năm (DAO_LUAN đã nói cần đặc tả này).

### GCL-02 · Bốn phần Giáp Cốt chuyển hóa: Tiền từ, Mệnh từ, Chiêm từ, Nghiệm từ
- **Luận điểm:** Mượn cấu trúc lời bói: thời điểm → ý định → dự liệu → kết quả. Người xưa hỏi trời; Cốt tu hỏi chính mình và dùng hành động để kiểm chứng. Chiêm từ không được giản lược thành bản tổng kết sau mọi việc. Đây là chuyển hóa sáng tạo, không phải phục dựng lịch sử.
- **Nguồn:** HANDOVER §3.3. DAO_LUAN "Trục thiết kế". `LUAN_DE_THE_CO.md` §1.3 (Keightley).
- **Loại:** tư tưởng kèm giả thuyết. Phần lịch sử có học giả dẫn (Keightley, Cừu Tích Khuê) nhưng mang dấu \*.
- **Bằng chứng:** chưa có thử nghiệm. MD3a.3 hiện thực hóa một phần và bị chấm Chưa đạt ở Gieo, Luyện, Khai.
- **Độ tin cậy:** vừa về tư tưởng, thấp về hình thức.
- **Trạng thái:** đề xuất.
- **Liên hệ:** TCO-05 (khắc trước), TCO-02, Thủ Xả (đối chiếu dự kiến với kết quả).
- **Chuyển hóa:** làm cấu trúc dữ liệu chung cho "ý định – dự liệu – kết quả" mà Thiên Cơ, Luyện Tâm và GCL-03 đều có thể dùng chung.

### GCL-03 · Giáp Cốt Lục bản PC: dấu vết lựa chọn (cùng tên, khác chất)
- **Luận điểm:** Ngày 23–24/12, Max và Astra dùng lại tên "Giáp Cốt Lục" cho một **sổ ghi quyết định trong Thiên Cơ**. Sổ chỉ ghi khi người chơi áp dụng một lựa chọn Thủ Xả bỏ đúng một bước có hạn của một mục tiêu, trong lúc vẫn có phương án khác giữ được bước ấy. Sau đó sổ đối chiếu ngày hoàn thành với hạn theo ngày. Nguyên tắc: *"một dấu hoàn thành muộn không tự chứng minh lựa chọn cũ gây ra nó"*. Người chơi phải đồng ý theo từng mục tiêu. Chỉ đưa ra nhận định khi có ít nhất 3 kết quả, trong đó ít nhất 2 muộn. Tối đa 60 dấu. Rút quyền thì xóa dấu, không xóa việc.
- **Nguồn:** `review/cho-duyet-2026-12-26:review/2026-12-26/pc/GIAP-COT-LUC*.md`. Issue #49 (các bình luận 8003692204, 8003979261, 8028574420, 8033007013).
- **Loại:** quyết định thiết kế kèm nguyên mẫu chạy được.
- **Bằng chứng:** native test và Chromium/Linux trên **hồ sơ giả**. Tài liệu ghi *"Chưa kiểm Windows vật lý/người thật, chưa phải chứng minh tác động thực."*
- **Độ tin cậy:** cao về kỷ luật dữ liệu (không suy nhân quả, đồng ý, hoàn tác). Thấp về giá trị: điều kiện ghi hẹp tới mức một người dùng bình thường có thể không bao giờ đạt ngưỡng 3/2. Đây là đánh giá của tôi, chưa có số liệu.
- **Trạng thái:** "Chưa xác nhận" trong sổ kiểm duyệt 26/12.
- **Liên hệ:** Thiên Cơ, Thủ Xả, Tri Nhân, Cái giá. Mâu thuẫn tên với GCL-01 (xem §5.6).
- **Chuyển hóa:** đã chuyển hóa sẵn thành tính năng nháp. Việc còn lại là thử với người thật, đo tần suất dấu thật sự được ghi và số lần người chơi mở phần "Xem căn cứ".

### GCL-04 · Ranh giới: sự tự hiểu nằm ngoài cơ chế
- **Luận điểm:** Các hướng biến sự tự hiểu thành sức mạnh (Chân Văn "biến hiểu mình thành tu vi", Lab01 "Nghiệm → Nhãn quan") **không được đưa vào tầm nhìn**. Sức mạnh chỉ đến từ việc đã làm (lửa). Quả và Khác được đối xử như nhau.
- **Nguồn:** `main:GAME_VISION.md` §4. Trước đó: HANDOVER §3.1 (*"không đóng thành công thức đoán đúng = tu vi"*), DINH_HUONG luật 4. Vòng III tự tuân theo: đã bỏ câu "thấy đúng là thứ mở đường cho mọi sức mạnh" (`the-co-iii/05`, phiên 2).
- **Loại:** tư tưởng (Thiên Đạo), quyết định của chủ dự án.
- **Độ tin cậy:** cao. Có quyết định chính thức.
- **Trạng thái:** **đã thống nhất**, trên main ngày 09/12.
- **Liên hệ:** mọi cụm có cơ chế thưởng, đặc biệt Luyện Tâm (cảnh giới) và Chân Văn trong Cốt Văn MD3a.2.
- **Chuyển hóa:** dùng làm bài kiểm loại trừ cho mọi đề xuất trong cụm này. Chứng thực: rà soát xem có đường nào nối "ghi chép, tự hiểu" với chỉ số nhân vật hay không.

---

## 5. Đánh giá thực chất

**(1) Có giá trị nhất.** Bộ **kỷ luật lời nói** gồm TCO-02, TCO-03, TCO-04 và TCO-06: không thưởng theo độ khớp, không nhận công trong đời người, chỉ nói từng/đang/nếu, được im lặng. Ba vòng Thế–Cơ và LT-09 đều giữ bộ này dù thay hết phần còn lại. Theo tôi kiểm, đây là phần **kế thừa thật**, không phải làm lại. Thứ hai là GCL-04, vì nó là quyết định chính thức và đã định hình lại toàn cụm.

**(2) Độc đáo.**
- Hai cửa khép, cửa luật và cửa người (TCO-07, có dữ liệu thật).
- "Cơ của một ngày là hai dòng chưa ai đặt cạnh nhau" (TCO-09).
- Kiến Cơ chỉ hợp lệ trong thế giới chạy lại được, kèm bốn điều kiện dựng (TCO-10).
- Chữ 兆 vốn là vết nứt mai rùa, ghép với Lão Tử 64 「其未兆易謀」 thành định nghĩa thời gian của Cốt tu (LUAN_DE §1.1). Đây là một hình ảnh mạnh, nhưng tài liệu đánh dấu Lão Tử 64 là \*.

**(3) Có căn cứ khoa học.** Tốt nhất là TCO-05 và TCO-11: các phân tích gộp được dẫn đúng tên công trình, có nhãn mức tin, và tự loại các con số lưu hành không có nguồn. TCO-07 dựa trên dữ liệu mở OULAD và đã nói rõ giới hạn nhân quả. Tài liệu tự nói: vòng I và III phần lớn **đọc qua tóm tắt**, *"Trước khi trích dẫn chính thức phải mở bản gốc"*. Tôi kiểm thấy nguồn bất thường nhất trong bảng của vòng III (bài Ariely bị rút năm 2026) là đúng. Tôi chưa kiểm các nguồn khác.

**Bói toán và huyền học: đánh giá thẳng.**
- Tài liệu tự đặt ranh giới rất rõ: *"Thần trong truyện, văn ngoài đời; game không giả vờ tiên tri"* (HANDOVER §4C), luật không Barnum, ba ấn Sử/Giải/Truyện trong Cốt Kinh. Về **lời nói** thì Chiêm Cốt sạch.
- Rủi ro gây hiểu lầm vẫn còn, và nằm ở **cơ chế và từ vựng**, không ở lời nói:
  - (a) Ngày *Hồi Giáp* trả mảnh xương đúng 60 ngày theo can chi. Ngày Quý mở "Bốc Tuần". LAB01 viết *"Lịch thật là một món quà… Đông chí gắn với quẻ Phục"*. Chu kỳ can chi không liên quan nhân quả gì tới đời người chơi. Đặt sự kiện quan trọng vào các ngày ấy dạy ngầm rằng ngày can chi có nghĩa, tức là nuôi thói quen tìm điềm. Chính LUAN_DE gọi can chi là "chu kỳ thời gian có thật" và là một nguồn của huyền bí. Đúng là có thật như một lịch, nhưng dễ bị đọc thành có thật như một điềm.
  - (b) Liễu Phàm Tứ Huấn kể ông thầy số đoán đúng suốt 20 năm. Tài liệu ghi rõ đây *"không phải bằng chứng tiên tri"*. Nhưng nếu đưa vào game mà không có ấn "Truyện", câu chuyện sẽ hợp thức hóa bói số.
  - (c) Từ vựng Vấn Mệnh, Chiêm, Bốc, Thiên Bàn canh giờ cùng thao tác "nung, đọc vết nứt" mô phỏng một nghi lễ bói.
- Kết luận của tôi: rủi ro **vừa**. Chấp nhận được trong thế giới game nếu có ấn nguồn. Không chấp nhận được nếu kết quả trong game phụ thuộc vào ngày can chi theo cách người chơi có thể hiểu là "hôm nay ngày tốt".
- Vòng I–III đã bỏ hẳn từ vựng bói, chuyển sang khoa học ra quyết định. Bù lại, vòng II tự ghi phần tự đứng *"gần với một người thư ký kỹ tính hơn là một tiếng nói tu tiên"* (Bản sắc: chờ duyệt). Đây là đánh đổi thật giữa hồn và căn cứ mà chưa vòng nào giải.

**(4) Giả thuyết cần kiểm chứng.**
- Tách Chiêm Thế/Chiêm Định có cảm nhận được mà không cần giải thích không (README §Vấn đề còn mở).
- Luật ba thì có làm lời gượng không.
- "Năm câu hỏi" có giúp người thật không. Đề cương 32 người đã soạn nhưng bị hoãn.
- Một câu đúng lúc có làm ai sống khác đi không (vòng II tự ghi: chưa biết).
- Người chơi có thấy mình kiến tạo ở Khúc suối không.
- Mọi kết quả LAB01 ("6/8 quyết định đổi trước khi trở ngại xảy ra") đến từ **một người mô phỏng do AI dựng**. Không được trích như bằng chứng.

**(5) Thành quả quan trọng chưa được kế thừa.**
- Khảo sát của Nhất Niệm (TCO-11) không được vòng Thế–Cơ I–III dẫn. `the-co-ii/01` liệt kê nguồn đã đọc mà không có Nhất Niệm. Kết quả Milkman 2021 (thưởng quay lại) khớp gần như hoàn toàn với "bài kế tiếp sau lần vấp" của vòng I, nhưng hai tài liệu không nối với nhau. Tôi kiểm thấy điều này.
- Cốt Kinh với ba ấn Sử/Giải/Truyện là giải pháp sẵn có cho rủi ro bói toán, nhưng chưa ai dùng tới ngoài cụm Cốt đạo.
- Lỗi "khấn 23:45, bắt đầu 00:20" (HANDOVER §2) được LAB01 nói là đã có lời giải (đơn vị là lời, không phải ngày), nhưng chưa được chuyển sang Dòng ngày hay main. Vòng III ghi trong phiếu nghiệm thu "trước bốn giờ sáng vẫn tính là ngày hôm trước", tức là một cách giải khác.
- Phiếu "Mai là hạn" chưa được thực hiện.

**(6) Mâu thuẫn, trùng lặp, diễn giải lệch.**
- **Trùng tên Giáp Cốt Lục:** GCL-01 (kho ký ức nhiều năm, có mỹ thuật) và GCL-03 (sổ quyết định tối đa 60 dấu trong Thiên Cơ). Cùng tinh thần "giữ dấu, không phán xét" nhưng khác phạm vi và khác chất. Không tài liệu PC nào dẫn về GIAP_COT_LUC_VISION. Thiên Tàng nên giữ hai mã riêng.
- **LT-09 diễn giải lệch Chiêm Cốt.**
  - Gọi Đối Trinh là "đặt hai sự kiện cạnh nhau". Trong Chiêm Cốt, Đối Trinh là cặp lời khẳng/phủ, tức mặt Mệnh và mặt Thế của cùng một mảnh.
  - Khuyên "chấm điểm Brier trung thực", trái TCO-02.
  - Khuyên người chơi tự đặt mốc "nếu đến ngày X…". Vòng I dẫn Boulding và cộng sự 1997 rằng mốc tự đặt có tác dụng yếu.
  - Xếp "nhịp sinh học cá nhân" vào nhóm môi trường quy luật cao mà không có nguồn.
  - Các lời khuyên "skill stacking" và "asymmetric downside" không có nguồn.
  - LT-09 không đổi qua vòng 2–4 (cùng md5), nên đến nay chưa được phản biện.
- **Vòng II "làm lại từ đầu"** (`the-co-ii/01`). Nó giữ kỷ luật lời nói nhưng bỏ năm câu hỏi của vòng I. Vòng III lại đổi đối tượng, từ đời người sang thế giới. Đây là tiến hóa có ghi lý do, không phải trùng lặp. Nhưng ba vòng trong cùng một ngày (29/12, một commit) cho thấy chưa có vòng nào được người thật kiểm trước khi vòng kế tiếp đè lên.
- **Quy Lão im lặng hay nói:** DINH_HUONG và LAB01 v3 muốn "càng hiếm nói càng nặng". Nhất Niệm phản bác bằng dữ liệu MCII (tương tác mạnh hơn văn bản). Chưa có quyết định.
- **Chân Thời (MD3a.3)** thưởng theo Chuẩn, trái TCO-02. Đã được ghi nhận nhưng chưa xử lý.

**(7) Vấn đề đã phát hiện nhưng chưa giải quyết.**
- "Không mài xương cũ" xung đột với quyền xóa dữ liệu. Có đề xuất "trở về đất" nhưng chưa quyết.
- Tầm nhìn lưu trữ nhiều năm vượt khả năng bản lưu v2.
- Nhạc Cốt Đài bị chấm Chưa đạt, chưa có phương án mới.
- Đề cương người thật của vòng I bị hoãn. Đề cương thay thế của vòng II (10–12 người, ba tuần, tung đồng xu để giữ lại một nửa) chưa được duyệt.
- Sáu lỗi Dòng ngày mà vòng II phát hiện đã báo nhưng chưa có ai nhận.
- Lab vòng II phụ thuộc nhánh `claude/pensive-brown-4mxjs7@3b68f03`. CI xanh *"không có nghĩa là lab đã được kiểm"* (`the-co-ii/06`).

---

## 6. Ứng viên hồ sơ chuyển hóa

### 6.1 Ngữ pháp lời nói của Thiên Cơ và NPC (từ TCO-02, 03, 04, 06) · **nên làm trước**
- **Tri thức:** Murphy 1993 (Chuẩn khác Dụng). Phản thực tế không kiểm được trong đời người. Forer (không Barnum). Fischhoff (khắc trước).
- **Nguyên lý:** về đời thật của người chơi, hệ thống chỉ nói điều đã ghi (TỪNG), điều đang diễn ra (ĐANG), hoặc mệnh đề có điều kiện (NẾU). Không nói "sẽ", không nói "nhờ A nên B", và được phép im lặng.
- **Năng lực:** một bộ soát lời viết bằng luật đơn giản, chạy trên mọi câu do Thiên Cơ hoặc NPC sinh ra. Bộ này cần cùng loại kiến trúc với khuôn "AI nói, máy soát" (`soatAI`) mà vòng II đã có.
- **Trải nghiệm người chơi:** lời dẫn không phán xét, không tiên tri, đặt dữ kiện trước mặt rồi lùi lại.
- **Giá trị thực tế:** giảm rủi ro hiểu lầm kiểu bói toán. Giữ quyền tự chủ của người chơi đúng như GAME_VISION §5 và §7.
- **Chứng thực:**
  - (a) Tự động: chạy bộ soát trên toàn bộ câu thoại hiện có và đếm số câu vi phạm.
  - (b) Người thật: đọc to 20 câu mẫu theo hai cách, như `QUY_LAO_KHONG_NOI_SE.md` đã đề xuất. Đo cảm nhận "huyền bí", "muốn hành động" và "bị phán xét".
  - Ngưỡng dừng: nếu quá nửa người đọc thấy câu gượng thì sửa ngữ pháp, không bỏ nguyên lý.

### 6.2 Nơi Kiến Cơ trong thế giới (từ TCO-10) · **thử với người trước khi nhân rộng**
- **Tri thức:** nhân quả phản thực tế (Pearl, Halpern). Giá trị của việc chờ (Dixit–Pindyck). Mô phỏng "để ngỏ nhiều lời giải".
- **Nguyên lý:** ở nơi game hiểu trọn luật, thế giới được quyền kể công, nhưng phải chạy lại thiếu đúng việc ấy rồi mới kể. Điều đáng mong chỉ tới khi người chơi đã dọn đường từ trước.
- **Năng lực:** `engine/the.js` (khoảng 90 dòng) cho công trình dựng thế giới, kèm bốn điều kiện và bốn nguyên tắc kể.
- **Trải nghiệm:** người chơi để ý một dấu hiệu, ghép các lẽ khác nhau, đợi hơn một năm trong game, rồi nghe thôn kể thật việc nào của mình đã làm nên.
- **Giá trị thực tế:** gián tiếp, qua thói quen để ngỏ và chịu sửa. GAME_VISION §4 cấm game tự xác nhận người chơi đã trưởng thành, nên **không được hứa** chuyển giao sang đời.
- **Chứng thực:**
  - 8–12 người chơi 2–3 năm trong game.
  - Đo tỉ lệ tự ghép đúng so với nền bấm bừa (128/150 trong 8 năm mô phỏng).
  - Phỏng vấn mở: "bạn thấy mình kiến tạo hay làm theo lời nhờ?"
  - Đo sức nhớ câu chuyện sau một tuần.
  - Cần chủ dự án duyệt việc mời người.

### 6.3 Hạn trên hàng việc sót và cửa của người (từ TCO-07, TCO-09)
- **Tri thức:** OULAD: cửa người khép trước cửa luật, 55% người nộp sát hạn. Vòng II: màn hình thiếu đúng ba chữ.
- **Nguyên lý:** trước khi thêm một tiếng nói mới, xem màn hình đang thiếu dữ kiện gì.
- **Năng lực:** ghi "Mai là hạn" và đưa hàng ấy lên đầu, khoảng ba dòng mã. Về sau có thể đánh dấu riêng những việc đã gửi đi và đang chờ người khác trả lời.
- **Trải nghiệm:** không có lời nhắc, chỉ có dữ kiện đúng chỗ.
- **Chứng thực:** tung đồng xu theo từng lần đủ điều kiện, như vòng II đề xuất. So tỉ lệ xong trước hạn giữa hai bên. Đây là thử nghiệm rẻ nhất trong cụm.
- **Chưa nên thực thi:** phần **AI đọc cả sổ**. Lý do: chưa có quyết định về riêng tư, mô hình và người trả phí; bằng chứng chỉ là AI chấm AI; và với mô hình mạnh thì khung Thế–Cơ không thêm được gì.
