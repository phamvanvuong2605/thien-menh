// Canonical IDs are part of the save format. Keep old choices readable when extending the story.
export const explorationPlaces={
  stream:{name:'Suối Thanh Trúc',x:451,y:475,hint:'Theo tiếng nước về phía tây bãi trúc.',
    detail:'Nước từ Tây Lĩnh đổ qua một doi đá cạnh lối rừng.',event:'stream',art:'hermit'}
};

export const encounterResidents={
  hermit:{name:'Tạ Vân',role:'Tu sĩ du phương',portrait:'hermit',
    nature:'Kín tiếng và quan sát kỹ. Có thói quen ghi cả những lối đi bị bỏ quên.',
    purpose:'Vẽ lại lối nước cũ để người qua Tây Lĩnh có đường về.',
    village:{first:'Ngươi đến trước ta thật. Ta mượn được một chiếc ghế ở gốc hoa. Ta sẽ vẽ lại chỗ nước xiết để người sau khỏi trượt như ta.',
      later:'Mép bản đồ này vẫn còn trống. Ta chừa chỗ cho những lối người trong thôn nhớ mà ta chưa biết.'}},
  elder:{name:'Trưởng làng An',role:'Người gìn giữ văn khế của thôn',portrait:'elder',
    nature:'Kiên nhẫn, coi trọng lời hứa đã làm hơn lời hứa đã nói.',
    purpose:'Giữ tên những người từng chăm nom dòng nước Tây Lĩnh.',
    village:{
      first:'Hồi nhỏ, ta từng xóa tên mình khỏi sổ chia nước vì ngại trực phiên sớm. Cha ta bảo: con có thể bỏ phiên, nhưng đừng để người khác phải đoán ai sẽ đến.',
      later:'Ta vừa chép lại sổ chia nước. Chữ nào chưa chắc, ta để trống cho người còn nhớ bổ sung.',
      realm:'Ngươi đã bước vào Luyện Khí. Ta từng mong mình có căn cơ ấy. Còn bây giờ, điều ta muốn nhất là có người nhớ vì sao con suối chảy qua cả hai xóm.',
      milestone:'Nghe nói ngươi vừa giữ được một cột mốc quan trọng. Trong sổ của ta, một lời hứa lớn luôn có nhiều dòng để ghi từng việc nhỏ.'
    }},
  market:{name:'Thương nhân Lâm',role:'Người coi sạp hàng và đường buôn',portrait:'merchant',
    nature:'Thẳng thắn, nhớ xuất xứ của từng món hàng.',
    purpose:'Gây lại sạp hàng bằng những thứ dân thôn có thể giữ và dùng lâu dài.',
    village:{
      first:'Ta từng bán sạch hạt giống dự phòng để có vốn qua đèo. Mùa sau thôn không còn giống để gieo. Giờ ta giữ lại phần để trồng trước khi tính phần đem bán.',
      later:'Thấy món hàng bọc vải kia không? Ta ghi cả nơi nhặt được nó. Một món đồ đi qua nhiều tay quá dễ mất tên.',
      realm:'Đã Luyện Khí rồi à? Ta chỉ biết cân thảo mộc. Nếu ngươi luyện được cách phân biệt cây non và cây già, cho ta theo học một buổi.',
      milestone:'Ngươi theo đuổi được một việc dài hơi đấy. Ta mất cả một mùa mới học được cách để dành giống thay vì bán cho hết phiên chợ.'
    }},
  shrine:{name:'Người giữ đèn',role:'Người chăm đèn và nơi tĩnh tu',portrait:'keeper',
    nature:'Điềm đạm, để người đối diện tự chọn nhịp của mình.',purpose:'Giữ nơi tĩnh tu mở cửa cho dân làng.'},
  forge:{name:'Thợ rèn Đào',role:'Thợ rèn Thôn Khởi Nguyên',portrait:'smith',
    nature:'Ít lời, nhớ từng vết mẻ trên chuôi kiếm.',purpose:'Giữ công cụ và trang bị của dân làng dùng được lâu hơn.'}
};

export const encounterClues={
  'water-path':{title:'Đường người giữ nước',text:'Dọc triền trúc nhìn lên đồi có dấu tích một người giữ dòng nước cũ.'},
  'safe-crossing':{title:'Lối qua nước cạn',text:'Giữ thượng nguồn bên tay trái và theo doi đá về cổng thôn.'}
};

export const encounters={
  stream:{name:'Gặp gỡ bên dòng suối',kind:'Nhân duyên',start:'bank',revisit:'read',
    nodes:{
      bank:{speaker:'hermit',text:'Có người ngồi sát mép nước, tay ép lên vết thương, cuốn sổ đặt trên tảng đá. “Ngươi đứng đó được rồi. Tảng đá dưới chân ta trơn lắm.”',
        choices:{
          help:{label:'Băng vết thương và dìu lên bờ',next:'helped',clues:['safe-crossing'],bond:['hermit','river-care'],world:'Tạ Vân nhận lời về thôn nghỉ.'},
          ask:{label:'Hỏi vì sao ông ở đây',next:'heard',clues:['water-path'],bond:['hermit','river-talk'],world:'Ghi lại lời kể về người giữ nước.'},
          guide:{label:'Chỉ đường về làng',next:'guided',clues:['safe-crossing'],world:'Tạ Vân đánh dấu lối cạn theo lời chỉ của bạn.'},
          decline:{label:'Để ông nghỉ và rời đi',next:'left',world:'Giữ yên bờ suối để Tạ Vân tự nghỉ.'}
        }},
      helped:{speaker:'hermit',text:'“Ta nợ ngươi một chỗ trên bản đồ. Nếu vào thôn trước, cứ để mắt tới khoảng đất cạnh Linh Thụ. Ta sẽ tìm đến đó.”'},
      heard:{speaker:'hermit',text:'“Người xưa đặt đá dọc dòng để nhớ cách chia nước. Lên triền trúc mà tìm, nhìn phía khuất nắng.”'},
      guided:{speaker:'hermit',text:'“Vệt nước cạn, rồi theo lối đất lên cổng. Được rồi. Chờ nước xuống, ta tự đi được.”'},
      left:{speaker:'hermit',text:'Tạ Vân gật nhẹ, kéo cuốn sổ lại gần. Bên doi đá chỉ còn tiếng nước.'}
    }}
};


export const relationshipMoments={
  'river-care':{label:'Dìu Tạ Vân khỏi mép nước',rank:'Quen biết'},
  'river-talk':{label:'Nghe Tạ Vân kể về người giữ nước',rank:'Sơ giao'},
  'village-return':{label:'Gặp lại Tạ Vân cạnh Linh Thụ Bạch Hoa',rank:'Thiện hữu'}
};
