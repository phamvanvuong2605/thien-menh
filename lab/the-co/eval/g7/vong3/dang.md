# Dạng kế hoạch
Danh sách luật theo thứ tự ưu tiên. Mỗi luật: {"viec":"V2","tu":0,"khi":"luon"}
- "viec": mã việc. "tu": thời điểm sớm nhất được khởi (số nguyên từ 0).
- "khi": "luon" · "biet_hong:K1" (đã biết chắc K1 không ổn sẵn) · "chua_co:K1" (K1 chưa chắc chắn có) · "da_co:K1" (K1 chắc chắn đã có) · "that_bai:V1" (đã làm V1 ít nhất một lần mà chưa được).
Cách thi hành: ở mỗi thời điểm rảnh tay, duyệt từ trên xuống, khởi việc đầu tiên thỏa "tu", "khi" và còn làm được (còn lượt, trong cửa cho phép, còn kịp). Không có việc nào thì chờ tới thời điểm sau. Việc làm lại được sẽ tự khởi lại nếu luật vẫn thỏa. Việc đã có kết quả tốt không bị làm lại.
Chỉ có một đôi tay: phần "bận tay" của các việc không chồng nhau. Phần "đợi" chạy song song được. Việc "chỉ tốn vài phút" không chiếm tay.
