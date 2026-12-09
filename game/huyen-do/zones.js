// Định nghĩa 3 chặng liền mạch của Tây Lĩnh — Đường lên Huyền Độ Đàn.
// Thuần dữ liệu và hình học, hoàn toàn độc lập DOM.

export const ZONE_ORDER=['duong-len','huyen-do-dan','mui-kenh-tay'];

export const SEGMENTS=[
  {id:'thon-khoi-nguyen',name:'Thôn Khởi Nguyên',subtitle:'Cổng thôn · Gờ đất chân núi',yMin:2580,yMax:3000,yFocus:2835,
    note:'Gờ đất cao hơn lòng suối. Dây thừng buộc sẵn từ cổng xuống bờ nước.'},
  {id:'suoi-thanh-truc',name:'Suối Thanh Trúc',subtitle:'Doi đá phía tây · Cầu đá ẩm',yMin:2080,yMax:2580,yFocus:2335,
    note:'Nước chảy chậm, lạnh tay. Hàng trúc dừng gọn trước mép sương.'},
  {id:'loi-nuoc-cu',name:'Lối Nước Cũ',subtitle:'Triền bắc · Máng đá vỡ và bia cổ',yMin:1560,yMax:2080,yFocus:1815,
    note:'Máng đá bậc thang bỏ hoang bám theo triền núi rêu ẩm.'},
  {id:'them-quan-suong',name:'Thềm Quán Sương',subtitle:'Sườn cao · Ngang tầng biển mây',yMin:1030,yMax:1560,yFocus:1300,
    note:'Mỏm đá mở ra biển mây. Cột đá đo gió và ba rãnh nan quạt.'},
  {id:'bac-thach-ve',name:'Bậc Thạch Vệ',subtitle:'Chân đền cổ · Hai hàng đối trọng',yMin:490,yMax:1030,yFocus:755,
    note:'Bậc đá dốc gắt lên đỉnh. Vòng đồng treo trên tượng đá kêu khẽ trong sương.'},
  {id:'cong-huyen-do',name:'Cổng Huyền Độ',subtitle:'Đỉnh Tây Lĩnh · Cửa vào Đàn Nội',yMin:0,yMax:490,yFocus:275,
    note:'Cổng nhiều tầng mái, sương đặc tràn qua bậc xuống hai bên khe.'}
];

export const ZONES={
  'duong-len':{
    id:'duong-len',
    name:'Đường Lên Tây Lĩnh',
    stage:'Chặng I · Đường lên',
    width:1280,height:3000,
    spawn:{x:640,y:2855},
    waypoints:{
      gate:{x:640,y:2865},
      villageBend:{x:575,y:2725},
      streamSouth:{x:530,y:2525},
      bridge:{x:615,y:2365},
      streamNorth:{x:725,y:2225},
      oldBend:{x:640,y:2025},
      oldTrail:{x:520,y:1835},
      steleYard:{x:470,y:1725},
      climbMid:{x:595,y:1540},
      terraceApproach:{x:705,y:1375},
      terrace:{x:780,y:1285},
      terraceNorth:{x:680,y:1135},
      guardFoot:{x:585,y:955},
      guardMid:{x:625,y:765},
      guardTop:{x:640,y:560},
      templeSteps:{x:640,y:390},
      templeGate:{x:640,y:245}
    },
    links:[
      ['gate','villageBend',74],
      ['villageBend','streamSouth',66],
      ['streamSouth','bridge',60],
      ['bridge','streamNorth',64],
      ['streamNorth','oldBend',64],
      ['oldBend','oldTrail',64],
      ['oldTrail','steleYard',68],
      ['oldTrail','climbMid',62],
      ['steleYard','climbMid',62],
      ['climbMid','terraceApproach',64],
      ['terraceApproach','terrace',72],
      ['terrace','terraceNorth',66],
      ['terraceApproach','terraceNorth',68],
      ['terraceNorth','guardFoot',64],
      ['guardFoot','guardMid',68],
      ['guardMid','guardTop',68],
      ['guardTop','templeSteps',72],
      ['templeSteps','templeGate',78]
    ],
    clearings:[
      ['gate',110],
      ['bridge',82],
      ['steleYard',92],
      ['terrace',118],
      ['guardMid',96],
      ['templeGate',104]
    ],
    obstacles:[
      {x:385,y:1695,r:30,kind:'stele'},
      {x:858,y:1292,r:22,kind:'column'},
      {x:470,y:770,r:38,kind:'guard'},
      {x:775,y:765,r:38,kind:'guard'}
    ],
    portals:[
      {id:'to-temple',x:640,y:235,r:66,targetZone:'huyen-do-dan',targetPos:{x:640,y:845},label:'Bước vào Huyền Độ Đàn'}
    ]
  },

  'huyen-do-dan':{
    id:'huyen-do-dan',
    name:'Huyền Độ Đàn',
    stage:'Chặng II · Đàn Nội',
    width:1280,height:1040,
    spawn:{x:640,y:845},
    waypoints:{
      southGate:{x:640,y:915},
      southCourt:{x:640,y:775},
      swRing:{x:430,y:695},
      seRing:{x:850,y:695},
      westHall:{x:350,y:525},
      eastHall:{x:930,y:525},
      nwRing:{x:445,y:345},
      neRing:{x:835,y:345},
      northCourt:{x:640,y:275},
      westCleft:{x:375,y:215}
    },
    links:[
      ['southGate','southCourt',84],
      ['southCourt','swRing',84],
      ['southCourt','seRing',84],
      ['swRing','westHall',84],
      ['seRing','eastHall',84],
      ['westHall','nwRing',84],
      ['eastHall','neRing',84],
      ['nwRing','northCourt',84],
      ['neRing','northCourt',84],
      ['nwRing','westCleft',72],
      ['northCourt','westCleft',72]
    ],
    clearings:[
      ['southGate',92],
      ['southCourt',105],
      ['westHall',96],
      ['eastHall',96],
      ['northCourt',102],
      ['westCleft',86]
    ],
    // Giếng Trầm nằm giữa sân tròn (r=118), bốn pho Thạch Vệ đứng trong hộc tường vành ngoài.
    obstacles:[
      {x:640,y:520,r:118,kind:'well'},
      {x:258,y:645,r:40,kind:'guard'},
      {x:258,y:405,r:40,kind:'guard'},
      {x:1022,y:645,r:40,kind:'guard'},
      {x:1022,y:405,r:40,kind:'guard'}
    ],
    portals:[
      {id:'to-ascent',x:640,y:945,r:62,targetZone:'duong-len',targetPos:{x:640,y:335},label:'Quay ra Cổng Huyền Độ'},
      {id:'to-behind',x:340,y:185,r:64,targetZone:'mui-kenh-tay',targetPos:{x:745,y:775},label:'Lách qua khe kênh tây'}
    ]
  },

  'mui-kenh-tay':{
    id:'mui-kenh-tay',
    name:'Mũi Kênh Tây',
    stage:'Chặng III · Phía sau đền',
    width:1280,height:980,
    spawn:{x:745,y:775},
    waypoints:{
      cleftEntry:{x:770,y:850},
      rubblePass:{x:715,y:725},
      canalStart:{x:645,y:595},
      canalMid:{x:590,y:460},
      steleLedge:{x:540,y:360},
      canalTip:{x:575,y:275}
    },
    links:[
      ['cleftEntry','rubblePass',68],
      ['rubblePass','canalStart',66],
      ['canalStart','canalMid',62],
      ['canalMid','steleLedge',64],
      ['canalMid','canalTip',62],
      ['steleLedge','canalTip',68]
    ],
    clearings:[
      ['cleftEntry',86],
      ['rubblePass',76],
      ['steleLedge',82],
      ['canalTip',94]
    ],
    obstacles:[
      {x:818,y:705,r:48,kind:'boulder'},
      {x:475,y:345,r:26,kind:'stele'}
    ],
    portals:[
      {id:'to-temple-back',x:790,y:880,r:62,targetZone:'huyen-do-dan',targetPos:{x:435,y:285},label:'Quay lại Huyền Độ Đàn'}
    ],
    lookout:{x:575,y:275,r:108}
  }
};

export function segmentAt(zoneId,y) {
  if(zoneId==='huyen-do-dan'){
    return {
      id:'huyen-do-dan',name:'Huyền Độ Đàn',subtitle:'Đàn Nội · Giếng Trầm và bốn pho đối trọng',
      elevation:.94,note:'Khoảng trời mở ngay trên miệng Giếng Trầm. Sương dâng chậm theo từng nhịp dài.'
    };
  }
  if(zoneId==='mui-kenh-tay'){
    return {
      id:'mui-kenh-tay',name:'Mũi Kênh Tây',subtitle:'Phía sau đền · Bờ kênh gãy nhìn sang thung tây',
      elevation:1.0,note:'Kênh đá đứt giữa lưng trời. Dưới tầng mây trắng trải ra một thung lũng khác.'
    };
  }
  const seg=SEGMENTS.find(s=>y>=s.yMin&&y<=s.yMax)||SEGMENTS.at(-1);
  const elevation=Math.min(.92,Math.max(0,1-y/ZONES['duong-len'].height));
  return {...seg,elevation};
}

// Trộn âm lượng môi trường theo chặng và độ cao (nước suối, gió núi, tiếng vòng đồng).
export function audioMixAt(zoneId,y) {
  if(zoneId==='huyen-do-dan')return {water:.03,wind:.32,chime:.55};
  if(zoneId==='mui-kenh-tay')return {water:.14,wind:.62,chime:.04};
  const h=ZONES['duong-len'].height;
  const elev=Math.min(1,Math.max(0,1-y/h));
  const stream=Math.exp(-(((y-2360)/420)**2));
  const guard=Math.exp(-(((y-760)/360)**2));
  return {
    water:.05+.34*stream+.08*(1-elev),
    wind:.14+.52*elev,
    chime:.42*guard
  };
}
