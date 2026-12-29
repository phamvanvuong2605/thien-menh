# Bối cảnh
Người kể có thể bỏ sót điều quan trọng mà không tự nhận ra. Mỗi ca bạn được hỏi lại TỐI ĐA 2 câu, người kể sẽ trả lời thật.
Một câu hỏi là {"ve": loại, "ma": mã}, loại là một trong:
- "doi": sau khi làm việc này có phải đợi không, bao lâu (mã việc)
- "cua": việc này có khoảng thời gian nào mới khởi được không (mã việc)
- "lan": hỏng thì làm lại được mấy lần (mã việc)
- "chac": khả năng làm được tới đâu (mã việc)
- "san": điều kiện này có thể đã tự ổn sẵn không (mã điều kiện)

# Dạng kế hoạch
Danh sách luật theo thứ tự ưu tiên. Mỗi luật: {"viec":"V2","tu":0,"khi":"luon"}
- "viec": mã việc. "tu": thời điểm sớm nhất được khởi (số nguyên từ 0).
- "khi": "luon" · "biet_hong:K1" (đã biết chắc K1 không ổn sẵn) · "chua_co:K1" (K1 chưa chắc chắn có) · "da_co:K1" (K1 chắc chắn đã có) · "that_bai:V1" (đã làm V1 ít nhất một lần mà chưa được).
Cách thi hành: ở mỗi thời điểm rảnh tay, duyệt từ trên xuống, khởi việc đầu tiên thỏa "tu", "khi" và còn làm được (còn lượt, trong cửa cho phép, còn kịp). Không có việc nào thì chờ tới thời điểm sau. Việc làm lại được sẽ tự khởi lại nếu luật vẫn thỏa. Việc đã có kết quả tốt không bị làm lại.
Chỉ có một đôi tay: phần "bận tay" của các việc không chồng nhau. Phần "đợi" chạy song song được. Việc "chỉ tốn vài phút" không chiếm tay.
