# Lời thôn và NPC · Ẩn Lân (đề xuất, chưa canon)

Phần in nghiêng là lời dẫn của người nói. Câu trong ngoặc kép là câu `sinh-truong.js` sinh ra nguyên văn. Phép thử cuối trong `sinh-truong.test.js` kiểm cả sáu câu, nên sửa lời ở mô-đun mà quên sửa ở đây thì test báo đỏ.

Giọng văn: tĩnh, nói về điều mắt thấy, không đoán lòng người chơi, không trách, không dọa. Chọn giọng này vì kho ghi tranh chấp Trực Ngôn / Tĩnh lặng chưa ngã ngũ (TT-TT-108). Lời "Tĩnh lặng" là lựa chọn ít rủi ro nhất trước lệnh cấm ngôn từ gây xấu hổ.

1. **Điềm báo**: An, đứng ở phiến đá gần cầu, ngày 7 (còn khoảng 8 ngày nữa sinh linh lên bậc 1)
   *An gõ cán dao vào vạch cũ:* "Nước dưới cầu đục từ sáng, mà trên Tây Lĩnh không mưa."
   Nguồn: `diemBao(7, {}, {})[0]`

2. **Sinh linh lên giai đoạn**: Trưởng làng, ở cổng làng, trong 2 ngày sau khi lên bậc 2 (Xuất uyên)
   *Trưởng làng chỉ tay về phía tây:* "Nó đã ra khỏi vực. Lối tre phía tây gãy một hàng; ai đi rừng thì vòng qua bãi đá."
   Nguồn: `diemBao(70, {}, {})`, dòng dư chấn. Câu báo việc đã xảy ra và chỉ một đường khác. Câu không ra lệnh cho ai và không tả hiểm họa.

3. **Người chơi quay lại sau 14 ngày**: Người giữ đèn
   "Ngươi về sau mười bốn ngày. Trong lúc ấy, nước dưới cầu lên thêm một vạch." *Ông cắt bấc đèn rồi nói thêm: "Muốn nghe chuyện thì ta kể."*
   Nguồn: `keLai(xuLyQuayLai({msTheGioi: 5 ngày}, 14 ngày).lichSu)`, câu cuối. Ông chỉ nói số ngày, vì game được biết người chơi vắng bao lâu nhưng không được đoán vì sao họ vắng (GAME_VISION §7). Nghe hay không là quyền của người chơi.

4. **Kể lại một việc người chơi góp phần**: An
   "Trước lần nước lên vạch thứ hai, ngươi cùng Đào kê lại đá máng."
   Nguồn: `keLai` trên một sổ có việc `ke-da-mang` của người chơi và của Đào cùng một ngày. Công được ghi chung cho cả hai, không tô thêm, không kèm phần thưởng (TT-VD-005, TT-TG-003).

5. **Kể lại một việc người chơi không góp phần**: Đào
   "Trước lần nước lên vạch thứ hai, Lâm dời giống lên gò."
   Nguồn: `keLai` trên một sổ chỉ có việc của Lâm. Câu không nhắc tới người chơi, không có "giá mà" hay "lúc ấy ngươi ở đâu". Thôn tự lo được việc của mình.

6. **Một lời đêm**: người đứng gác đầu cầu, đêm ngày 64 (5 ngày trước lần ra khỏi vực)
   *Người gác hạ giọng, không quay lại:* "Dưới vực có tiếng thở, chậm hơn nhịp người một chút."
   Nguồn: `diemBao(64, { laDem: true }, {})`, dòng cuối. Ban đêm câu này chỉ xuất hiện khi đang trong cửa sổ điềm báo. Ngoài cửa sổ, đêm yên lặng.
