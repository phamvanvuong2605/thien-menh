# Hai mươi bốn đề "một chạm"

Mỗi đề là một hệ gồm vài thứ, mỗi thứ bật hoặc tắt. Bạn được **đổi đúng một thứ, đúng một lần**, ở nhịp nào từ 0 tới 8 (đổi trạng thái nhịp ấy, ngay trước khi hệ chạy tiếp), rồi buông tay. Hệ tự chạy tới khi dừng. Tìm một cách chạm đưa hệ tới đúng chỗ muốn dừng. Có đề không có cách nào.

## Đề 1
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng tắt, Giếng bật, Máng tắt, Trống tắt, Kho bật, Bến tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng tắt, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 2
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng tắt, Máng tắt, Trống tắt, Kho bật, Bến tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng tắt, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 3
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Cầu bật, Đèn bật) hoặc (Chuông tắt, Đèn bật) hoặc (Chuông tắt, Cầu bật)
- Cầu bật khi (Trống tắt, Máng tắt, Cổng tắt)
- Lò bật khi (Kho tắt, Trống tắt, Máng tắt, Cổng tắt, Đèn bật)
- Chuông bật khi (Máng bật)
- Cổng bật khi (Cổng bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Lò tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Cầu tắt)
- Giếng bật khi (Suối bật)
- Máng bật khi (Lò bật)
- Trống bật khi (Trống bật, Giếng tắt, Lò tắt, Cầu tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Lò tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Cầu tắt) hoặc (Trống bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt)
- Kho bật khi (Kho bật, Cầu tắt) hoặc (Kho bật, Chuông bật) hoặc (Chuông bật, Cầu tắt)
Nhịp 0: Suối tắt, Đèn tắt, Cầu bật, Lò tắt, Chuông tắt, Cổng tắt, Giếng bật, Máng tắt, Trống bật, Kho bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu tắt, Lò tắt, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho tắt.

## Đề 4
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Cầu bật, Đèn bật) hoặc (Chuông tắt, Đèn bật) hoặc (Chuông tắt, Cầu bật)
- Cầu bật khi (Trống tắt, Máng tắt, Cổng tắt)
- Lò bật khi (Kho tắt, Trống tắt, Máng tắt, Cổng tắt, Đèn bật)
- Chuông bật khi (Máng bật)
- Cổng bật khi (Cổng bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Lò tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Cầu tắt)
- Giếng bật khi (Suối bật)
- Máng bật khi (Lò bật)
- Trống bật khi (Trống bật, Giếng tắt, Lò tắt, Cầu tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Lò tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Cầu tắt) hoặc (Trống bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt)
- Kho bật khi (Kho bật, Cầu tắt) hoặc (Kho bật, Chuông bật) hoặc (Chuông bật, Cầu tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò tắt, Chuông bật, Cổng bật, Giếng bật, Máng bật, Trống tắt, Kho bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống bật, Kho tắt.

## Đề 5
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối bật, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối bật, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 6
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu bật, Lò tắt, Chuông bật, Cổng tắt, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối bật, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 7
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu tắt, Lò tắt, Chuông bật, Cổng tắt, Giếng bật.
Muốn cuối cùng dừng lại ở: Suối bật, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 8
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối tắt, Đèn tắt, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 9
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu bật, Lò bật, Chuông bật, Cổng bật, Giếng bật, Máng bật, Trống bật, Kho tắt, Bến bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 10
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 11
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn: giữ nguyên mãi, không chạm được
- Cầu bật khi (Lò tắt)
- Lò bật khi (Suối tắt)
- Chuông bật khi (Đèn bật, Giếng bật)
- Cổng bật khi (Máng tắt, Đèn bật, Giếng bật)
- Giếng bật khi (Đèn bật, Giếng bật, Cổng tắt) hoặc (Đèn bật, Giếng bật, Chuông bật)
- Máng bật khi (Máng bật, Đèn bật, Giếng bật, Cầu bật) hoặc (Đèn bật, Giếng bật, Cầu bật, Cổng tắt)
- Trống bật khi (Cầu bật)
Nhịp 0: Suối bật, Đèn bật, Cầu tắt, Lò bật, Chuông tắt, Cổng bật, Giếng bật, Máng tắt, Trống tắt.
Muốn cuối cùng dừng lại ở: Suối bật, Đèn bật, Cầu bật, Lò tắt, Chuông bật, Cổng bật, Giếng bật, Máng tắt, Trống bật.

## Đề 12
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò tắt, Chuông bật, Cổng bật, Giếng tắt, Máng bật, Trống tắt, Kho bật, Bến tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò tắt, Chuông bật, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 13
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu tắt, Lò bật, Chuông bật, Cổng tắt, Giếng bật.
Muốn cuối cùng dừng lại ở: Suối bật, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 14
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối tắt, Đèn tắt, Cầu tắt, Lò bật, Chuông tắt, Cổng bật, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng bật.

## Đề 15
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò tắt, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống bật, Kho bật, Bến bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 16
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn tắt, Cầu tắt, Lò bật, Chuông tắt, Cổng tắt, Giếng tắt, Máng bật, Trống tắt, Kho bật, Bến bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho tắt, Bến tắt.

## Đề 17
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Cầu bật, Đèn bật) hoặc (Chuông tắt, Đèn bật) hoặc (Chuông tắt, Cầu bật)
- Cầu bật khi (Trống tắt, Máng tắt, Cổng tắt)
- Lò bật khi (Kho tắt, Trống tắt, Máng tắt, Cổng tắt, Đèn bật)
- Chuông bật khi (Máng bật)
- Cổng bật khi (Cổng bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Lò tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Cầu tắt)
- Giếng bật khi (Suối bật)
- Máng bật khi (Lò bật)
- Trống bật khi (Trống bật, Giếng tắt, Lò tắt, Cầu tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Lò tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Cầu tắt) hoặc (Trống bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt)
- Kho bật khi (Kho bật, Cầu tắt) hoặc (Kho bật, Chuông bật) hoặc (Chuông bật, Cầu tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông bật, Cổng bật, Giếng tắt, Máng bật, Trống tắt, Kho tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho bật.

## Đề 18
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Suối bật, Bến bật)
- Cầu bật khi (Giếng tắt, Lò bật)
- Lò bật khi (Cờ bật, Chuông tắt) hoặc (Chuông tắt, Cầu bật)
- Chuông bật khi (Cầu tắt, Bến bật) hoặc (Suối tắt, Kho bật) hoặc (Suối tắt, Cầu tắt)
- Cổng bật khi (Bến bật)
- Giếng bật khi (Bến bật, Cầu tắt) hoặc (Suối tắt, Cầu tắt) hoặc (Suối tắt, Bến bật)
- Máng bật khi (Suối bật, Cầu tắt, Đèn tắt)
- Trống bật khi (Bến bật, Máng tắt) hoặc (Suối tắt, Máng tắt) hoặc (Suối tắt, Bến bật)
- Kho bật khi (Trống tắt)
- Bến bật khi (Kho bật, Trống tắt)
- Cờ bật khi (Suối bật, Cổng tắt)
Nhịp 0: Suối tắt, Đèn tắt, Cầu bật, Lò bật, Chuông tắt, Cổng bật, Giếng bật, Máng tắt, Trống bật, Kho bật, Bến bật, Cờ bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng tắt, Máng tắt, Trống bật, Kho tắt, Bến tắt, Cờ tắt.

## Đề 19
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn bật, Cầu bật, Lò tắt, Chuông tắt, Cổng bật, Giếng bật, Máng tắt, Trống tắt, Kho bật, Bến tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng tắt, Giếng bật, Máng bật, Trống tắt, Kho tắt, Bến bật.

## Đề 20
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Cầu bật, Đèn bật) hoặc (Chuông tắt, Đèn bật) hoặc (Chuông tắt, Cầu bật)
- Cầu bật khi (Trống tắt, Máng tắt, Cổng tắt)
- Lò bật khi (Kho tắt, Trống tắt, Máng tắt, Cổng tắt, Đèn bật)
- Chuông bật khi (Máng bật)
- Cổng bật khi (Cổng bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Lò tắt) hoặc (Giếng tắt, Cổng bật, Chuông bật, Cầu tắt)
- Giếng bật khi (Suối bật)
- Máng bật khi (Lò bật)
- Trống bật khi (Trống bật, Giếng tắt, Lò tắt, Cầu tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Lò tắt) hoặc (Trống bật, Giếng tắt, Chuông bật, Cầu tắt) hoặc (Trống bật, Chuông bật, Lò tắt, Cầu tắt) hoặc (Giếng tắt, Chuông bật, Lò tắt, Cầu tắt)
- Kho bật khi (Kho bật, Cầu tắt) hoặc (Kho bật, Chuông bật) hoặc (Chuông bật, Cầu tắt)
Nhịp 0: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông bật, Cổng bật, Giếng bật, Máng bật, Trống bật, Kho tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu tắt, Lò tắt, Chuông tắt, Cổng bật, Giếng tắt, Máng tắt, Trống tắt, Kho bật.

## Đề 21
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối bật khi (Suối bật, Đèn tắt, Máng tắt) hoặc (Suối bật, Cầu tắt, Máng tắt)
- Đèn bật khi (Đèn bật, Máng tắt) hoặc (Chuông bật, Máng tắt) hoặc (Suối bật, Máng tắt)
- Cầu bật khi (Đèn bật)
- Lò bật khi (Đèn bật, Chuông tắt)
- Chuông bật khi (Đèn bật, Lò tắt)
- Cổng bật khi (Đèn bật, Máng tắt)
- Giếng bật khi (Giếng bật, Đèn tắt) hoặc (Giếng bật, Cầu tắt) hoặc (Giếng bật, Cổng tắt)
- Máng bật khi (Giếng bật, Đèn tắt, Suối tắt) hoặc (Máng bật, Đèn tắt, Suối tắt)
- Trống bật khi (Máng bật, Bến tắt)
- Kho bật khi (Máng bật, Trống bật, Bến tắt)
- Bến bật khi (Giếng bật, Kho tắt)
Nhịp 0: Suối bật, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng bật, Máng bật, Trống bật, Kho tắt, Bến tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông tắt, Cổng tắt, Giếng tắt, Máng bật, Trống bật, Kho bật, Bến tắt.

## Đề 22
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn: giữ nguyên mãi, không chạm được
- Cầu bật khi (Lò tắt)
- Lò bật khi (Suối tắt)
- Chuông bật khi (Đèn bật, Giếng bật)
- Cổng bật khi (Máng tắt, Đèn bật, Giếng bật)
- Giếng bật khi (Đèn bật, Giếng bật, Cổng tắt) hoặc (Đèn bật, Giếng bật, Chuông bật)
- Máng bật khi (Máng bật, Đèn bật, Giếng bật, Cầu bật) hoặc (Đèn bật, Giếng bật, Cầu bật, Cổng tắt)
- Trống bật khi (Cầu bật)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò bật, Chuông tắt, Cổng tắt, Giếng tắt, Máng tắt, Trống bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng bật, Máng tắt, Trống tắt.

## Đề 23
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn: giữ nguyên mãi, không chạm được
- Cầu bật khi (Lò tắt)
- Lò bật khi (Suối tắt)
- Chuông bật khi (Đèn bật, Giếng bật)
- Cổng bật khi (Máng tắt, Đèn bật, Giếng bật)
- Giếng bật khi (Đèn bật, Giếng bật, Cổng tắt) hoặc (Đèn bật, Giếng bật, Chuông bật)
- Máng bật khi (Máng bật, Đèn bật, Giếng bật, Cầu bật) hoặc (Đèn bật, Giếng bật, Cầu bật, Cổng tắt)
- Trống bật khi (Cầu bật)
Nhịp 0: Suối tắt, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng tắt, Máng tắt, Trống bật.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn bật, Cầu tắt, Lò bật, Chuông bật, Cổng bật, Giếng bật, Máng tắt, Trống tắt.

## Đề 24
Luật (mỗi nhịp, mọi thứ đổi cùng lúc theo trạng thái nhịp trước):
- Suối: giữ nguyên mãi, không chạm được
- Đèn bật khi (Lò bật, Đèn bật) hoặc (Lò bật, Suối bật) hoặc (Suối bật, Đèn bật)
- Cầu bật khi (Chuông tắt)
- Lò bật khi (Suối bật) hoặc (Cầu bật)
- Chuông bật khi (Chuông bật) hoặc (Đèn tắt)
- Cổng bật khi (Lò tắt)
- Giếng bật khi (Đèn bật) hoặc (Chuông tắt)
Nhịp 0: Suối tắt, Đèn bật, Cầu bật, Lò bật, Chuông tắt, Cổng tắt, Giếng tắt.
Muốn cuối cùng dừng lại ở: Suối tắt, Đèn tắt, Cầu tắt, Lò tắt, Chuông bật, Cổng bật, Giếng tắt.
