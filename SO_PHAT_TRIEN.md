# Thiên Mệnh · Sổ phát triển

**28/12/2026** · [Lập Đạo](docs/LAP_DAO.md) · [127 mục nghiên cứu](docs/CONG_TRINH.md) · [Phiếu mở](https://github.com/phamvanvuong2605/thien-menh/issues?q=is%3Aissue+is%3Aopen) · [PR đang chờ](https://github.com/phamvanvuong2605/thien-menh/pulls) · [Lịch sử sản phẩm](PROGRESS.md)

## Tiếp nhận trong một phiên mới

1. Đọc [tư tưởng](docs/LAP_DAO.md) và [quy tắc dự án](PROJECT_RULES.md). Hướng được duyệt, tính năng có trong mã và kết quả người chơi đã trải nghiệm là ba điều khác nhau.
2. Tìm công trình trong danh mục trước khi mở việc. Đọc phiếu, bình luận mới nhất, PR và SHA thực tế. Trạng thái bên dưới chỉ đúng tại lần đối chiếu. Nếu có mâu thuẫn, dùng Git cho nội dung mã, dùng quyết định của Vương cho nghiệm thu và xác minh lại trước thao tác có rủi ro.
3. Đọc [tiếp quản](https://github.com/phamvanvuong2605/thien-menh/blob/integration/02-3/docs/TIEP-QUAN.md) và [quy trình nhận việc](https://github.com/phamvanvuong2605/thien-menh/blob/integration/02-3/docs/giao-viec/README.md) tại đúng nền của phiếu. Ghi nhận việc trên phiếu, tránh hai người cùng sửa. Sổ không tự cấp quyền sửa nhánh hay phát hành.

## Những vấn đề còn mở

AI phụ trách chủ động nghiên cứu và thử nghiệm khi công trình liên quan bước vào thực thi. Ví dụ, khi làm Luyện Khí thì kiểm chứng điều kiện đột phá ngoài đời. Khi làm Kiếp Thú thì thử nhịp sinh trưởng và các kịch bản phòng thủ. Ghi vào phiếu căn cứ, phương án đã thử, kết quả, điều còn chưa chắc và đề xuất. Không cần chờ giải đáp toàn bộ câu hỏi mới bắt đầu. Nếu phương án đòi hỏi sửa tư tưởng cốt lõi, trình Vương quyết định và tiếp tục phần độc lập.

## Công việc hiện hành

**Chưa đủ điều kiện đóng gói ứng viên.** [#56](https://github.com/phamvanvuong2605/thien-menh/issues/56) và [#57](https://github.com/phamvanvuong2605/thien-menh/issues/57) ghi nhận mất tiến trình ở mốc 600efca. [PR #58](https://github.com/phamvanvuong2605/thien-menh/pull/58) là bằng chứng kiểm thử. Cần bản sửa và kết luận kiểm lại trên chính SHA sửa.

| Đầu việc | Phụ trách | Trạng thái khi lập sổ | Kết quả cần có |
|---|---|---|---|
| [C-01 · #61](https://github.com/phamvanvuong2605/thien-menh/issues/61) | Claude | Đã giao, chưa thấy xác nhận | Ca lỗi trước và sau sửa, SHA gửi K-01 |
| [G-07 · #62](https://github.com/phamvanvuong2605/thien-menh/issues/62) | Gemini | Có thể làm song song, chưa thấy xác nhận | So sánh sáu tình huống, bằng chứng phát triển năng lực |
| [C-02 · #63](https://github.com/phamvanvuong2605/thien-menh/issues/63) | Claude | Sau khi gửi C-01 kiểm | Xử lý sai lịch im lặng từ [#55](https://github.com/phamvanvuong2605/thien-menh/issues/55) và [PR #59](https://github.com/phamvanvuong2605/thien-menh/pull/59), giữ đề gốc |
| [C-03 · #64](https://github.com/phamvanvuong2605/thien-menh/issues/64) | Claude | Chờ C-02 và G-07 | [Bản vá Ngày mai](https://github.com/phamvanvuong2605/thien-menh/issues/64#issuecomment-8153084058), kiểm từ tối đến sáng và kết ngày |
| [K-01 · #65](https://github.com/phamvanvuong2605/thien-menh/issues/65) | Codex | Chờ SHA sửa từ C-01 | Kiểm hẹp phục hồi, quyền ghi và bảo toàn từng tiến trình |

Các phiếu khác vẫn có hiệu lực theo phạm vi riêng. [#51 đi lại](https://github.com/phamvanvuong2605/thien-menh/issues/51) · [#52 thoại Đào](https://github.com/phamvanvuong2605/thien-menh/issues/52) · [#53 Windows và Firefox](https://github.com/phamvanvuong2605/thien-menh/issues/53) · [#49 hồ sơ PC](https://github.com/phamvanvuong2605/thien-menh/issues/49). Kiểm tra người nhận trước khi tiếp tục. Xem [quyết định Lập Đạo và hàng chờ](https://github.com/phamvanvuong2605/thien-menh/issues/60#issuecomment-8153084846).

## Các mốc sau kiểm kê

| Mốc | Nơi tra | Mức xác nhận và việc kế tiếp |
|---|---|---|
| Sản phẩm chính | [main đối chứng](https://github.com/phamvanvuong2605/thien-menh/commit/8b89d6596cdd94d33f518175a865b2411b92a057) | Mốc đối chiếu ngày lập sổ, không suy ra các nhánh bên dưới đã vào main |
| Codex 01 · Bế quan | [b05c46b](https://github.com/phamvanvuong2605/thien-menh/commit/b05c46b4e9222ce766ae46dcea7635cc65c563a3) | Kế thừa khả năng trở về việc dở, tránh hai luồng ghi giờ |
| Claude 01 · Dòng ngày | [5fd5fbb](https://github.com/phamvanvuong2605/thien-menh/commit/5fd5fbb68797a41553f91e6609d88433da2fb1e8) | Đối chứng nhập câu, lịch và Bây giờ |
| Hội Thẩm 02 đến 02.2 | [Kiểm định](https://github.com/phamvanvuong2605/thien-menh/tree/f59009c2e03103fa91920d5905525b6c5adce40f/docs/kiem-dinh) · [49f1ba3](https://github.com/phamvanvuong2605/thien-menh/commit/49f1ba341e12015b842fb87bd41647ba752877b2) | Thử riêng, giữ nguyên bản Windows. Còn rủi ro nhập bản sao |
| Gemini · Nhân Tâm | [61facf1](https://github.com/phamvanvuong2605/thien-menh/tree/61facf13a3fe8a1acb8f84379db84c2875e662f3) | Bảo lưu nhánh trải nghiệm, nền lưu trữ cũ |
| Hội Thẩm 02.3 | [Mốc kiểm 600efca](https://github.com/phamvanvuong2605/thien-menh/commit/600efca04b87fa0a54a056e530694b57f4dd1617) · [đầu nhánh lúc rà soát](https://github.com/phamvanvuong2605/thien-menh/commit/0b02dea4358a1b475884f632b4beffd8306abcca) | Không đánh đồng báo cáo tự kiểm và kiểm định độc lập |
| Nhập câu tiếng Việt | [G-01](https://github.com/phamvanvuong2605/thien-menh/pull/54) · [G-05](https://github.com/phamvanvuong2605/thien-menh/pull/59) | Bộ đầu 87/108 trước sửa, 105/108 sau xem đề. Bộ mới 56/100 theo PR nháp, khác cấu trúc nên không so trực tiếp |
| Lập Đạo | [#60](https://github.com/phamvanvuong2605/thien-menh/issues/60) | Ưu tiên quản lý thời gian, kế đó kiểm chứng Phàm Nhân đến Luyện Khí. Chưa chốt hệ số hoặc điều kiện diệt vong |

## Di sản và quyết định

[Hồ sơ tiếp nhận](https://github.com/phamvanvuong2605/thien-menh/blob/441f1de9b83d4176b708a9f1adb4e65b5b7251ea/START_HERE.md) · [Kiểm kê Git](https://github.com/phamvanvuong2605/thien-menh/blob/441f1de9b83d4176b708a9f1adb4e65b5b7251ea/GIT_INVENTORY.md) · [Kho tài sản](https://github.com/phamvanvuong2605/thien-menh/blob/441f1de9b83d4176b708a9f1adb4e65b5b7251ea/ASSET_INDEX.md) · [Tồn đọng](https://github.com/phamvanvuong2605/thien-menh/blob/441f1de9b83d4176b708a9f1adb4e65b5b7251ea/UNFINISHED_WORK.md) · [Bài học](https://github.com/phamvanvuong2605/thien-menh/blob/441f1de9b83d4176b708a9f1adb4e65b5b7251ea/LESSONS_LEARNED.md) · [Chuẩn Nghệ Nhân](https://github.com/phamvanvuong2605/thien-menh/blob/62fe3526a8c2cfe808f254e1a33ea90e87eaca16/CREATIVE_STANDARD.md)

[Tra từng mục](docs/CONG_TRINH.md) theo sáu nhóm gồm nền tảng, cốt đạo, thế giới và ASTRA, Văn Đạo và âm nhạc, Thiên Cơ PC, nhân vật và Blender. Theo phân loại ngày 27/12 có 1 mục duyệt và tích hợp, 12 duyệt chưa tích hợp, 78 xong kỹ thuật chưa duyệt, 8 nghiên cứu, 22 tạm dừng hoặc loại và 6 chưa xác minh. 428 mục tài sản gồm cả bản cũ và dẫn xuất.

Giữ hướng hội họa Ngọc Phong R4 trong phạm vi tạo hình. R5 và các thử nghiệm 3D còn cần đối chứng trong sân chơi. Nghiên cứu Kiếp Thú cần đối chiếu Nghịch Thiên và Khai Đạo trước. Chưa mở sản xuất hàng loạt, tiêu credit hay kích hoạt mất mát vĩnh viễn.

## Cập nhật sau mỗi lần bàn giao

Người thực hiện cập nhật Issue và PR trước. Claude hoặc người phụ trách tích hợp đề xuất sửa đúng dòng Sổ khi đổi mốc, quyết định hoặc người tiếp nhận. Giữ bằng chứng cũ trong Git. Ghi phạm vi nghiệm thu và liên kết quyết định. Không sửa lại ảnh chụp lịch sử để phản ánh trạng thái mới. Các liên kết phiếu hiển thị tiến độ trực tiếp, các bảng Markdown cần cập nhật thủ công.

| Ngày | Công trình / mã HS nếu có | Người nhận | Issue, PR, SHA | Đã kiểm và giới hạn | Quyết định của Vương | Bước tiếp |
|---|---|---|---|---|---|---|
| … | … | … | … | … | Chưa duyệt | … |
