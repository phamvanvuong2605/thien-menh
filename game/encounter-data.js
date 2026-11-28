// Canonical IDs are part of the save format. Keep old choices readable when extending the story.
export const explorationPlaces={
  stream:{name:'Suối Thanh Trúc',x:451,y:475,hint:'Theo tiếng nước về phía tây bãi trúc.',
    detail:'Nước từ Tây Lĩnh đổ qua một doi đá cạnh lối rừng.',event:'stream',art:'hermit'}
};

export const encounterResidents={
  hermit:{name:'Tạ Vân',role:'Tu sĩ du phương',portrait:'hermit',
    nature:'Kín tiếng và quan sát kỹ. Có thói quen ghi cả những lối đi bị bỏ quên.',
    purpose:'Vẽ lại lối nước cũ để người qua Tây Lĩnh có đường về.'}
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
