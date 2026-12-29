# Dạng câu trả lời
Ghi MỘT tệp JSON: một đối tượng, khóa là mã ca (A1 … F5, đủ 30 ca), giá trị là danh sách luật theo thứ tự ưu tiên.
Mỗi luật: {"viec":"V2","tu":0,"khi":"luon"}
- "viec": mã việc. "tu": thời điểm sớm nhất được khởi (số nguyên từ 0).
- "khi" là một trong: "luon" · "biet_hong:K1" (đã biết chắc K1 không ổn sẵn) · "chua_co:K1" (K1 chưa chắc chắn có) · "da_co:K1" (K1 chắc chắn đã có) · "that_bai:V1" (đã làm V1 ít nhất một lần mà chưa được).
Cách kế hoạch được thi hành: ở mỗi thời điểm rảnh tay, duyệt danh sách từ trên xuống, khởi việc đầu tiên thỏa "tu", "khi" và còn làm được (còn lượt, trong cửa cho phép, còn kịp). Nếu không có việc nào thì chờ tới thời điểm sau. Việc làm lại được sẽ tự được khởi lại nếu luật của nó vẫn thỏa. Việc đã có kết quả tốt sẽ không bị làm lại.
Chỉ có một đôi tay: phần "bận tay" của các việc không chồng nhau. Phần "đợi" thì chạy song song được. Việc "chỉ tốn vài phút" không chiếm tay.
