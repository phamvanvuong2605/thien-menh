// Định nghĩa 3 chặng liền mạch của Tây Lĩnh — Đường lên Huyền Độ Đàn.
// Đường đi gấp khúc bám chính xác mặt bậc đá, cầu, sân đền và bờ kênh trong bộ tranh gốc assets/tay-linh/.
// Thuần dữ liệu và hình học, hoàn toàn độc lập DOM.

export const ZONE_ORDER=['duong-len','huyen-do-dan','mui-kenh-tay'];

// 6 địa điểm Đường Lên trên cuộn tranh dọc 1440 x 4880 (3 ảnh 3:4 nối liền mạch).
export const SEGMENTS=[
  {id:'thon-khoi-nguyen',name:'Thôn Khởi Nguyên',subtitle:'Cổng thôn · Gờ đất chân núi',yMin:4260,yMax:4880,yFocus:4580,
    note:'Gờ đất cao hơn lòng suối. Dây thừng buộc sẵn từ cổng xuống bờ nước.'},
  {id:'suoi-thanh-truc',name:'Suối Thanh Trúc',subtitle:'Doi đá phía tây · Cầu đá ẩm',yMin:3440,yMax:4260,yFocus:4100,
    note:'Nước chảy chậm, lạnh tay. Hàng trúc dừng gọn trước mép sương.'},
  {id:'loi-nuoc-cu',name:'Lối Nước Cũ',subtitle:'Triền bắc · Máng đá vỡ và bia cổ',yMin:2420,yMax:3440,yFocus:2845,
    note:'Máng đá bậc thang bỏ hoang bám theo triền núi rêu ẩm.'},
  {id:'them-quan-suong',name:'Thềm Quán Sương',subtitle:'Sườn cao · Ngang tầng biển mây',yMin:1840,yMax:2420,yFocus:2170,
    note:'Mỏm đá mở ra biển mây. Cột đá đo gió và ba rãnh nan quạt.'},
  {id:'bac-thach-ve',name:'Bậc Thạch Vệ',subtitle:'Chân đền cổ · Hai hàng đối trọng',yMin:980,yMax:1840,yFocus:1392,
    note:'Bậc đá dốc gắt lên đỉnh. Vòng đồng treo trên tượng đá kêu khẽ trong sương.'},
  {id:'cong-huyen-do',name:'Cổng Huyền Độ',subtitle:'Đỉnh Tây Lĩnh · Cửa vào Đàn Nội',yMin:0,yMax:980,yFocus:682,
    note:'Cổng nhiều tầng mái, sương đặc tràn qua bậc xuống hai bên khe.'}
];

export const ZONES={
  'duong-len':{
    id:'duong-len',
    name:'Đường Lên Tây Lĩnh',
    stage:'Chặng I · Đường lên',
    width:1440,height:4880,
    spawn:{x:748,y:4720},
    waypoints:{
      // Đoạn 1: Thôn Khởi Nguyên (ascent-lower.webp, y = 2960..4880)
      gate:{x:748,y:4720},
      villagePost:{x:620,y:4505},
      ropeBranch:{x:475,y:4548},
      waterStoneBranch:{x:855,y:4490},
      gateSteps:{x:606,y:4326},

      // Đoạn 2: Suối Thanh Trúc (cầu đá cong & bậc rừng trúc)
      bridgeWest:{x:678,y:4170},
      bridgeCrown:{x:892,y:4102},
      bridgeEast:{x:1148,y:4138},
      bambooEdge:{x:1192,y:4066},
      bambooSteps:{x:1136,y:3940},
      waterfallTurn:{x:1164,y:3786},
      paperRockBranch:{x:1084,y:3756},
      lowerExit:{x:878,y:3594},
      seamLowerMid:{x:752,y:3436},

      // Đoạn 3: Lối Nước Cũ (ascent-mid.webp, y = 1520..3440)
      midEntry:{x:660,y:3306},
      aqueductLow:{x:508,y:3094},
      aqueductBranch:{x:586,y:3064},
      steleBend:{x:362,y:2846},
      steleNiche:{x:316,y:2742},
      cliffStairs:{x:588,y:2576},
      cliffUpper:{x:520,y:2346},

      // Đoạn 4: Thềm Quán Sương (thềm đá trên biển mây & cột đo gió)
      terraceCenter:{x:748,y:2182},
      terracePillar:{x:890,y:2164},
      terraceRim:{x:946,y:2174},
      midExit:{x:604,y:2020},
      seamMidUpper:{x:466,y:1884},

      // Đoạn 5: Bậc Thạch Vệ (ascent-upper.webp, y = 0..1920)
      upperEntry:{x:490,y:1804},
      guardApproach:{x:632,y:1574},
      guardLanding:{x:720,y:1392},
      guardLeftBranch:{x:568,y:1388},
      guardRightBranch:{x:868,y:1392},
      guardStairs:{x:848,y:1152},

      // Đoạn 6: Cổng Huyền Độ
      upperTurn:{x:736,y:942},
      templeSteps:{x:836,y:798},
      templeGate:{x:920,y:684}
    },
    links:[
      ['gate','villagePost',58],
      ['villagePost','ropeBranch',44],
      ['villagePost','waterStoneBranch',46],
      ['villagePost','gateSteps',54],
      ['gateSteps','bridgeWest',48],
      ['bridgeWest','bridgeCrown',40],
      ['bridgeCrown','bridgeEast',40],
      ['bridgeEast','bambooEdge',40],
      ['bridgeEast','bambooSteps',42],
      ['bambooEdge','bambooSteps',40],
      ['bambooSteps','waterfallTurn',42],
      ['waterfallTurn','paperRockBranch',40],
      ['waterfallTurn','lowerExit',44],
      ['lowerExit','seamLowerMid',48],
      ['seamLowerMid','midEntry',48],
      ['midEntry','aqueductLow',46],
      ['aqueductLow','aqueductBranch',42],
      ['aqueductLow','steleBend',46],
      ['steleBend','steleNiche',42],
      ['steleBend','cliffStairs',44],
      ['cliffStairs','cliffUpper',44],
      ['cliffUpper','terraceCenter',48],
      ['terraceCenter','terracePillar',52],
      ['terracePillar','terraceRim',42],
      ['terraceCenter','midExit',46],
      ['midExit','seamMidUpper',46],
      ['seamMidUpper','upperEntry',48],
      ['upperEntry','guardApproach',50],
      ['guardApproach','guardLanding',56],
      ['guardLanding','guardLeftBranch',46],
      ['guardLanding','guardRightBranch',46],
      ['guardLanding','guardStairs',48],
      ['guardStairs','upperTurn',46],
      ['upperTurn','templeSteps',46],
      ['templeSteps','templeGate',52]
    ],
    clearings:[
      ['gate',82],
      ['villagePost',68],
      ['steleBend',58],
      ['terraceCenter',74],
      ['terracePillar',54],
      ['guardLanding',78],
      ['templeGate',64]
    ],
    obstacles:[
      {x:256,y:2690,r:24,kind:'stele'},
      {x:878,y:2112,r:20,kind:'column'},
      {x:430,y:1330,r:34,kind:'guard'},
      {x:1066,y:1344,r:34,kind:'guard'}
    ],
    portals:[
      {id:'to-temple',x:920,y:672,r:62,targetZone:'huyen-do-dan',targetPos:{x:864,y:768},label:'Bước vào Huyền Độ Đàn'}
    ]
  },

  'huyen-do-dan':{
    id:'huyen-do-dan',
    name:'Huyền Độ Đàn',
    stage:'Chặng II · Đàn Nội',
    width:1600,height:900,
    spawn:{x:864,y:768},
    waypoints:{
      southGate:{x:876,y:850},
      southCourt:{x:864,y:768},
      swRing:{x:516,y:752},
      seRing:{x:1084,y:756},
      westHall:{x:388,y:680},
      eastHall:{x:1148,y:678},
      nwRing:{x:514,y:644},
      neRing:{x:1032,y:640},
      northCourt:{x:760,y:618},
      westCleft:{x:578,y:606}
    },
    links:[
      ['southGate','southCourt',64],
      ['southCourt','swRing',52],
      ['southCourt','seRing',52],
      ['swRing','westHall',50],
      ['seRing','eastHall',50],
      ['westHall','nwRing',50],
      ['eastHall','neRing',50],
      ['nwRing','northCourt',46],
      ['neRing','northCourt',46],
      ['nwRing','westCleft',44],
      ['northCourt','westCleft',44]
    ],
    clearings:[
      ['southGate',66],
      ['southCourt',74],
      ['westHall',62],
      ['eastHall',62],
      ['northCourt',64],
      ['westCleft',58]
    ],
    // Giếng Trầm nhìn chéo theo phối cảnh ngang (hình elip 184 x 46) cùng 4 khối Thạch Vệ đối trọng.
    obstacles:[
      {x:778,y:706,rx:184,ry:46,kind:'well'},
      {x:252,y:664,r:34,kind:'guard'},
      {x:394,y:586,r:28,kind:'guard'},
      {x:1036,y:586,r:28,kind:'guard'},
      {x:1320,y:674,r:36,kind:'guard'}
    ],
    portals:[
      {id:'to-ascent',x:876,y:866,r:56,targetZone:'duong-len',targetPos:{x:836,y:798},label:'Quay ra Cổng Huyền Độ'},
      {id:'to-behind',x:568,y:596,r:56,targetZone:'mui-kenh-tay',targetPos:{x:1376,y:654},label:'Lách qua khe kênh tây'}
    ]
  },

  'mui-kenh-tay':{
    id:'mui-kenh-tay',
    name:'Mũi Kênh Tây',
    stage:'Chặng III · Phía sau đền',
    width:1600,height:900,
    spawn:{x:1376,y:654},
    waypoints:{
      cleftEntry:{x:1438,y:604},
      archSteps:{x:1376,y:654},
      rubblePass:{x:1264,y:702},
      canalStart:{x:1076,y:652},
      canalMid:{x:904,y:598},
      steleLedge:{x:772,y:558},
      canalTip:{x:670,y:528}
    },
    links:[
      ['cleftEntry','archSteps',50],
      ['archSteps','rubblePass',48],
      ['rubblePass','canalStart',44],
      ['canalStart','canalMid',40],
      ['canalMid','steleLedge',38],
      ['steleLedge','canalTip',40]
    ],
    clearings:[
      ['cleftEntry',56],
      ['archSteps',60],
      ['rubblePass',58],
      ['steleLedge',50],
      ['canalTip',56]
    ],
    obstacles:[
      {x:1144,y:612,r:40,kind:'boulder'},
      {x:752,y:496,r:22,kind:'stele'}
    ],
    portals:[
      {id:'to-temple-back',x:1446,y:594,r:56,targetZone:'huyen-do-dan',targetPos:{x:618,y:626},label:'Quay lại Huyền Độ Đàn'}
    ],
    lookout:{x:670,y:528,r:86}
  }
};

// Tỷ lệ hiển thị nhân vật theo phối cảnh chiều sâu trong từng bức tranh
// (chân luôn chạm mặt đường, cao khoảng 7–10% chiều cao màn hình và hơi nhỏ lại khi đứng xa).
export function actorDepthScale(zoneId,y) {
  if(zoneId==='huyen-do-dan'){
    const t=Math.max(0,Math.min(1,(y-590)/280));
    return .62+.24*t;
  }
  if(zoneId==='mui-kenh-tay'){
    const t=Math.max(0,Math.min(1,(y-510)/230));
    return .58+.24*t;
  }
  // Chặng I: trên từng đoạn tranh, chân đường ở phía dưới gần máy quay hơn đỉnh bậc ở phía trên.
  const elev=Math.max(0,Math.min(1,1-y/ZONES['duong-len'].height));
  return .78-.18*elev;
}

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
  const stream=Math.exp(-(((y-4100)/520)**2));
  const guard=Math.exp(-(((y-1392)/460)**2));
  return {
    water:.05+.34*stream+.08*(1-elev),
    wind:.14+.52*elev,
    chime:.42*guard
  };
}
