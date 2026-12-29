# Giới hạn và điều kiện tiếp tục

## Điều chưa chứng minh được

1. **Chưa một người thật nào dùng.** Người trong đề, người ghi sổ, người chấm đều là mô hình AI, nhiều khả năng cùng thiên lệch. Mọi con số ở hồ sơ 04 chỉ cho biết ý tưởng đáng đem ra thử với người.
2. **Chưa có thành tựu nào.** Thành tựu lớn cần nhiều tháng tới nhiều năm. Hồ sơ này chỉ kiểm chất lượng quyết định.
3. **Người ta có ghi sổ không?** Toàn bộ giá trị ở lần quay lại dựa vào cuốn sổ. Nếu người dùng bỏ ghi sau hai tuần thì giá trị ấy bằng không. Đây là rủi ro lớn nhất.
4. **AI thật trong trang chưa được thử.** Bản chạy thử đã khai quyền gọi Claude, nhưng tôi không đăng nhập được vào claude.ai để bấm. Đường gọi mới chạy với AI giả lập trong Chromium. Đường chép lời mời và dán câu trả lời chạy được không cần quyền nào.

## Chỗ đang yếu

- **Lần gặp đầu không hơn trò chuyện thường.** Cổng G3 trượt cả ba vòng. Đừng quảng bá Kiến Mệnh như một nhà tư vấn giỏi hơn AI.
- **Không có AI thì bản đồ chung chung.** Bảy loại phán quyết và tám lối nghĩ cho ra điều kiện dạng khung. Dùng được để bắt đầu, không thay được hiểu biết về nghề.
- **Sổ thiếu dòng có thể dẫn tới lời khuyên nguy hiểm.** Ca đội báo lũ: sổ đủ thì AI chỉ sang trạm thủy văn và bộ đàm. Sổ lười mất dòng "mất sóng", AI khuyên nhờ hai nhà thượng nguồn gọi điện, đúng cách vừa hỏng trong trận lũ trước. Cả bốn lượt giám khảo ở hai phép thử bền đều nêu chỗ này. Với việc dính tới tính mạng, sức khỏe hay tiền lớn, Kiến Mệnh không được là nguồn quyết định duy nhất. Hiện chỉ có lời dặn an toàn do AI viết, chưa có luật máy nào chặn.
- **Mức chứng do người dùng tự bấm.** Mức "Thực tại đáp lại" đòi kể một câu, nhưng không ai kiểm câu ấy.
- **Hai cách khác tên có thể vẫn là một cách.** Ứng dụng nhắc bấm lại tên cũ, không tự phát hiện được.
- **Kiến Mệnh dừng sớm hơn.** Trong mô phỏng, tỉ lệ tới nơi thấp hơn 3 tới 10 điểm so với người cứ gắng và biết mượn. Đổi lại, công đổ nhầm ít hơn nhiều. Đó là một lựa chọn giá trị, cần chủ dự án biết.
- **Sửa sau vòng 3 chưa được chấm lại:** lời gợi kể tuổi, tiền nong, nỗi sợ; giờ chọn gần đúng; ô dán lời khuyên có sẵn.

## Bước tiếp đáng làm nhất: thử với người thật

- **Ai:** 8 tới 12 người đang theo đuổi một điều thật, dài ít nhất sáu tháng.
- **Bao lâu:** 6 tuần. Một nửa dùng AI trò chuyện như vẫn dùng. Một nửa dùng thêm Kiến Mệnh.
- **Đo gì, viết trước:**
  - Tuần 6 còn ít nhất 4 dòng sổ thật ở quá nửa số người. **Không đạt thì dừng**, vì phần còn lại đứng trên cuốn sổ.
  - Người chấm không biết nhóm nào, đọc quyết định ở tuần 6 cùng sự thật người đó kể. Nhóm có sổ phải nhận đúng điều cần đổi nhiều hơn.
  - Hỏi thẳng: "Có lần nào nó khiến bạn đổi quyết định không? Kể lại."
- **Không tuyển** người mà bước đi có thể gây hại tính mạng hoặc sức khỏe, cho tới khi có cách xử lý sổ thiếu.
- **Dừng hẳn nếu:** quá nửa số người thấy ghi sổ là việc nợ; hoặc có người bỏ một khát vọng chỉ vì câu phân định của máy.

## Trước khi nối vào trò chơi

1. Có kết quả thử với người thật ở trên.
2. Chủ dự án quyết bốn đề nghị phối hợp cuối hồ sơ [03](03-KIEN-TRUC-NANG-LUC.md).
3. Bản đồ có khóa lưu riêng, đi qua `game/storage.js`, có kiểm dữ liệu và xuất cùng bản sao JSON.
4. Lời hỏi AI cần một đường gọi do dự án quản lý, vì `claude.use("sample")` chỉ có trong trang trên claude.ai. Chưa có thì dùng đường chép và dán.
5. Không quy ngọn đèn ra điểm, EXP hay vật phẩm.
