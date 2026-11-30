export const cultivationTracks={
  sword:{
    name:'Kiếm đạo',icon:'path-sword',site:'bladecliff',teacher:'Dấu kiếm trên vách đá',
    requirement:'Theo lối dạo Thanh Trúc Lâm, đọc dấu kiếm trên vách đá và chọn diễn lại nhịp kiếm.',
    lesson:'Nét cuối dừng ngay trước vệt rêu. Người khắc kiếm đã để lại một khoảng lấy đà giữa hai thức. Bạn thử lại, chờ mũi kiếm về đúng tầm rồi nối sang thức kế tiếp.',
    skills:['strike','leaf','gale','dash'],
    identity:'Đọc sơ hở, nối kiếm thức và dứt đòn đúng nhịp.',
    cue:'Kiếm Thế',duration:2.4,cooldown:5,bonus:5,follow:'Dùng Lạc Diệp hoặc Kiếm Khí.',confirm:'Đòn kiếm nối trúng.',
    tactic:'Đánh trúng đòn thứ ba của một chuỗi Kiếm kích liền mạch hoặc đánh trúng Kiếm kích khi phản công sau né. Trong 2,4 giây, đòn trúng đầu tiên của Lạc Diệp hoặc Kiếm Khí gây thêm 5 sát thương trước phòng ngự thế thủ.',
    tradeoff:'Đánh hụt làm đứt nhịp tích thế. Cần đến gần để mở thế và trả linh lực như thường khi dùng đòn kết thúc.',
    equipment:'Kiếm Sắt Thanh Khê rút ngắn thu thế Lạc Diệp. Dẫn Khí Quyết hỗ trợ tu vi, còn Thiết Cốt Công tăng phòng ngự khi đấu cận chiến.'
  },
  spell:{
    name:'Pháp đạo',icon:'path-spell',site:'baihoa',teacher:'Dấu mạch Bạch Hoa',
    requirement:'Sau Ngộ Linh, trở lại Linh Thụ Bạch Hoa và ghi dấu mạch.',
    lesson:'Người giữ đèn đặt một sợi cỏ lên bia ướt. “Sương giữ đường, lôi theo đường. Khi lôi đã qua, đường sương cũng tan. Con phải chọn lúc dùng cả hai.”',
    skills:['frost','thunder'],
    identity:'Giữ cự ly, gom mục tiêu và cân nhắc khi nào dùng linh lực để ngắt đòn.',
    cue:'Cộng Hưởng Băng Lôi',duration:.26,cooldown:6,confirm:'Lôi tiêu sương trên mục tiêu và kéo dài choáng.',
    tactic:'Thiên Lôi trúng đối thủ đang chậm do Hàn Băng sẽ tiêu trạng thái chậm và cộng 0,26 giây choáng trước khi tính kháng. Cần 5 linh lực cho cả cặp chiêu.',
    tradeoff:'Mỗi mục tiêu có hồi riêng 6 giây. Đòn không thể ngắt vẫn giữ nguyên. Dùng lôi ngay có thể mất phần làm chậm còn lại.',
    equipment:'Thanh Trúc Ngoa giúp giữ cự ly. Dẫn Khí Quyết hỗ trợ tích tu vi khi tĩnh tu. Học Hàn Băng và Thiên Lôi trong Võ học để gắn cả hai.'
  },
  body:{
    name:'Thể đạo',icon:'path-body',site:'forge',teacher:'Thợ rèn Đào',
    requirement:'Thắng lượt tuần rừng, gặp Đào và học Thiết Cốt Công trong mục Công pháp.',
    lesson:'Đào gõ búa xuống đe rồi đỡ cán ngay lúc búa nảy. “Giữ thế lúc lực vừa tới. Người vững chân còn đủ đà trả lại một đòn. Cứ đứng nhận búa thì sớm muộn cũng ngã.”',
    skills:['ward','strike'],
    identity:'Canh điểm chạm để hộ thể rồi phản kích chính kẻ vừa ra đòn.',
    cue:'Hộ Thể Phản Kích',duration:1.65,cooldown:5.5,timing:.70,bonus:4,
    follow:'Dùng Kiếm kích lên kẻ vừa đánh bạn.',confirm:'Đã trả đòn trúng kẻ vừa phá thế.',
    tactic:'Nếu Hộ Thể thực sự giảm sát thương trong 0,7 giây từ lúc bật, Kiếm kích kế tiếp trúng đúng kẻ vừa đánh được thêm 4 sát thương trước thế thủ. Cửa sổ phản kích dài 1,65 giây.',
    tradeoff:'Vẫn nhận phần sát thương chưa chặn. Hồi 5,5 giây, mỗi lần chỉ trả một đòn và không hồi máu khi chịu đòn.',
    equipment:'Thiết Cốt Công tăng phòng ngự, Tĩnh Vân Ngọc giữ Hộ Thể lâu hơn. Canh đòn chạm vẫn dùng cùng cửa sổ 0,7 giây.'
  }
};
