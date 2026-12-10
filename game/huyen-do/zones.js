// Định nghĩa 5 cảnh tranh vẽ độc lập của TL2 (Chặng I: 3 cảnh · Chặng II: Huyền Độ Đàn · Chặng III: Mũi Kênh Tây).
// Vùng đi được thu gọn về tiền cảnh và trung cảnh (đoạn xa chỉ để ngắm); thang phối cảnh gần ~20%, xa >= 11%.
// Hoàn toàn thuần dữ liệu & toán học, độc lập DOM.

export const ZONE_ORDER=['c1-thon-suoi','c1-loi-nuoc','c1-thach-ve','huyen-do-dan','mui-kenh-tay'];
export const STAGE1_ART_MODE='temporary-vertical-3x4';

export const SEGMENTS=[
  {id:'thon-khoi-nguyen',zone:'c1-thon-suoi',name:'Thôn Khởi Nguyên',subtitle:'Cổng thôn · Gờ đất chân núi',yMin:760,yMax:1152,yFocus:960,
    note:'Gờ đất cao hơn lòng suối. Dây thừng buộc sẵn từ cổng xuống bờ nước.'},
  {id:'suoi-thanh-truc',zone:'c1-thon-suoi',name:'Suối Thanh Trúc',subtitle:'Doi đá phía tây · Cầu đá ẩm',yMin:0,yMax:760,yFocus:690,
    note:'Nước chảy chậm, lạnh tay. Hàng trúc dừng gọn trước mép sương.'},
  {id:'loi-nuoc-cu',zone:'c1-loi-nuoc',name:'Lối Nước Cũ',subtitle:'Triền bắc · Máng đá vỡ và bia cổ',yMin:440,yMax:1152,yFocus:780,
    note:'Máng đá bậc thang bỏ hoang bám theo triền núi rêu ẩm.'},
  {id:'them-quan-suong',zone:'c1-loi-nuoc',name:'Thềm Quán Sương',subtitle:'Sườn cao · Ngang tầng biển mây',yMin:0,yMax:440,yFocus:376,
    note:'Mỏm đá mở ra biển mây. Cột đá đo gió và ba rãnh nan quạt.'},
  {id:'bac-thach-ve',zone:'c1-thach-ve',name:'Bậc Thạch Vệ',subtitle:'Chân đền cổ · Hai hàng đối trọng',yMin:810,yMax:1152,yFocus:860,
    note:'Bậc đá dốc gắt lên đỉnh. Vòng đồng treo trên tượng đá kêu khẽ trong sương.'},
  {id:'cong-huyen-do',zone:'c1-thach-ve',name:'Cổng Huyền Độ',subtitle:'Đỉnh Tây Lĩnh · Cửa vào Đàn Nội',yMin:0,yMax:810,yFocus:796,
    note:'Cổng nhiều tầng mái, sương đặc tràn qua bậc xuống hai bên khe.'}
];

export const ZONES={
  // ==================== CẢNH 1: Thôn Khởi Nguyên → Suối Thanh Trúc ====================
  'c1-thon-suoi':{
    id:'c1-thon-suoi',
    artKey:'ascentLower',
    fit:'contain-height',
    name:'Thôn Khởi Nguyên · Suối Thanh Trúc',
    bannerTitle:'Thôn Khởi Nguyên',
    bannerSub:'Gờ đất chân núi · Suối Thanh Trúc',
    stage:'Chặng I · Cảnh 1/3',
    stageIndex:0,
    width:864,height:1152,
    lightDir:{x:1,y:.32},
    surface:'stone',
    relicRadius:112,
    spawn:{x:435,y:1060},
    // Gần ~20.5% (y=1080), xa nhất trên cầu & đầu bậc trúc ~12.8% (y=665) — đoạn bậc xa gần thác chỉ để ngắm!
    perspectiveStops:[[665,.128],[760,.148],[915,.178],[1080,.205]],
    walkPolygons:[
      // Tiền cảnh đường lát đá + bậc trước cổng thôn + mặt cầu đá cong qua suối tới chân bậc rừng trúc
      [[308,1142],[588,1142],[576,1020],[526,928],[462,876],[408,842],[376,772],
       [438,722],[528,690],[646,704],[722,716],[734,682],[694,668],[642,674],
       [524,662],[420,694],[358,748],[336,834],[235,846],[235,868],[308,874],[300,960],[298,1045]]
    ],
    holePolygons:[],
    navNodes:{
      start:{x:435,y:1060},
      postSide:{x:326,y:952},
      stoneSide:{x:482,y:935},
      gateFront:{x:366,y:852},
      gateCorner:{x:368,y:776},
      gateSteps:{x:288,y:856},
      bridgeEntry:{x:402,y:726},
      bridgeMid:{x:526,y:678},
      bridgeEast:{x:660,y:690},
      exitUp:{x:702,y:692}
    },
    navLinks:[
      ['start','postSide'],['start','stoneSide'],['postSide','stoneSide'],
      ['postSide','gateFront'],['stoneSide','gateFront'],['gateFront','gateSteps'],
      ['gateFront','gateCorner'],['gateCorner','bridgeEntry'],
      ['bridgeEntry','bridgeMid'],['bridgeMid','bridgeEast'],['bridgeEast','exitUp']
    ],
    // Vùng cầu đá ẩm (đổi tiếng bước chân sang đá ẩm khi bước qua cầu!)
    surfaceZones:[
      {kind:'wet-stone',polygon:[[388,660],[680,660],[680,742],[388,742]]}
    ],
    // Vùng nước thật trong tranh để vẽ dải lấp lánh trôi đúng hướng (Mục C)
    waterRegions:[
      {kind:'waterfall',x:388,y:442,w:72,h:192,dir:{x:.08,y:1}},
      {kind:'stream',polygon:[[440,748],[618,748],[832,812],[856,912],[622,876],[458,828]],dir:{x:1,y:.32}}
    ],
    hasTrees:true,
    occluders:[
      {id:'coc-day',yBase:1022,polygon:[[212,1026],[214,884],[242,862],[274,874],[282,922],[280,1026]]},
      {id:'den-da-cong',yBase:842,polygon:[[326,845],[332,768],[324,748],[352,722],[376,748],[370,776],[374,845]]},
      {id:'thanh-cau',yBase:702,polygon:[[416,728],[526,690],[658,712],[658,748],[526,724],[416,758]]}
    ],
    portals:[
      {id:'to-c2',x:706,y:692,r:42,targetZone:'c1-loi-nuoc',targetPos:{x:428,y:1065},label:'Theo bậc trúc lên Lối Nước Cũ'}
    ]
  },

  // ==================== CẢNH 2: Lối Nước Cũ → Thềm Quán Sương ====================
  'c1-loi-nuoc':{
    id:'c1-loi-nuoc',
    artKey:'ascentMid',
    fit:'contain-height',
    name:'Lối Nước Cũ · Thềm Quán Sương',
    bannerTitle:'Lối Nước Cũ',
    bannerSub:'Máng đá bỏ hoang · Thềm Quán Sương',
    stage:'Chặng I · Cảnh 2/3',
    stageIndex:1,
    width:864,height:1152,
    lightDir:{x:1,y:.28},
    surface:'wet-stone',
    relicRadius:104,
    spawn:{x:428,y:1065},
    // Gần ~20.6% (y=1085), xa nhất tại Thềm Quán Sương ~11.8% (y=352) — đoạn bậc khuất mây phía trên chỉ để ngắm!
    perspectiveStops:[[352,.118],[520,.140],[750,.168],[945,.192],[1085,.206]],
    walkPolygons:[
      // Bậc đá lát từ đáy lên qua chiếu nghỉ bia cổ tới mặt sân Thềm Quán Sương (dừng ở chân bậc trên y=348)
      [[346,1142],[538,1142],[446,1020],[342,920],[276,832],[282,774],[350,702],
       [402,626],[378,568],[318,504],[356,448],[416,406],[502,400],[592,386],
       [598,358],[486,350],[404,348],[384,358],[338,412],[268,476],[262,516],
       [334,588],[352,630],[286,698],[206,754],[182,812],[216,892],[298,1012]]
    ],
    holePolygons:[
      [[506,352],[554,352],[554,378],[506,378]]
    ],
    navNodes:{
      entryLow:{x:428,y:1065},
      mangMid:{x:316,y:956},
      mangTurn:{x:236,y:844},
      steleRest:{x:226,y:762},
      midStairs:{x:330,y:684},
      midCurve:{x:374,y:618},
      upperBend:{x:294,y:500},
      terraceEntry:{x:378,y:406},
      terraceMid:{x:462,y:376},
      terracePillar:{x:532,y:388},
      terraceRim:{x:572,y:374},
      exitUp:{x:412,y:358}
    },
    navLinks:[
      ['entryLow','mangMid'],['mangMid','mangTurn'],['mangTurn','steleRest'],
      ['steleRest','midStairs'],['midStairs','midCurve'],['midCurve','upperBend'],
      ['upperBend','terraceEntry'],['terraceEntry','terraceMid'],['terraceMid','terracePillar'],
      ['terracePillar','terraceRim'],['terraceMid','exitUp']
    ],
    // Điểm ngồi tĩnh tọa #1: mặt thềm đá Thềm Quán Sương hướng ra biển mây & thác xa!
    meditateSpot:{x:476,y:380,r:82,facing:{x:1,y:0},label:'Thềm Quán Sương'},
    waterRegions:[
      {kind:'waterfall',x:688,y:688,w:42,h:210,dir:{x:-.04,y:1}},
      {kind:'waterfall',x:786,y:740,w:24,h:150,dir:{x:-.05,y:1}}
    ],
    hasTrees:true,
    occluders:[
      {id:'bia-co',yBase:730,polygon:[[120,732],[120,606],[152,580],[184,606],[186,732]]},
      {id:'cot-do-gio',yBase:376,polygon:[[508,376],[514,242],[548,242],[552,376]]}
    ],
    portals:[
      {id:'to-c1',x:436,y:1118,r:46,targetZone:'c1-thon-suoi',targetPos:{x:648,y:688},label:'Xuống Suối Thanh Trúc'},
      {id:'to-c3',x:412,y:356,r:40,targetZone:'c1-thach-ve',targetPos:{x:292,y:1060},label:'Theo bậc mây lên Bậc Thạch Vệ'}
    ]
  },

  // ==================== CẢNH 3: Bậc Thạch Vệ → Cổng Huyền Độ ====================
  'c1-thach-ve':{
    id:'c1-thach-ve',
    artKey:'ascentUpper',
    fit:'contain-height',
    name:'Bậc Thạch Vệ · Cổng Huyền Độ',
    bannerTitle:'Bậc Thạch Vệ',
    bannerSub:'Hai hàng đối trọng · Đường lên Cổng Huyền Độ',
    stage:'Chặng I · Cảnh 3/3',
    stageIndex:2,
    width:864,height:1152,
    lightDir:{x:.6,y:.35},
    surface:'stone',
    relicRadius:104,
    spawn:{x:292,y:1060},
    // Gần ~20.5% (y=1080), xa nhất tại chân nhịp bậc trên chiếu nghỉ Thạch Vệ ~13.4% (y=790) — nhịp bậc đỉnh & cổng để ngắm!
    perspectiveStops:[[790,.134],[855,.156],[970,.184],[1080,.205]],
    walkPolygons:[
      // Tiền cảnh nhịp bậc dưới + chiếu nghỉ rộng giữa hai cặp Thạch Vệ (dừng ở chân nhịp bậc dốc lên đền y=788)
      [[154,1142],[422,1142],[476,970],[526,862],[562,846],[562,812],[532,788],
       [438,788],[416,812],[318,820],[318,852],[276,874],[206,1008]]
    ],
    holePolygons:[],
    navNodes:{
      entryLow:{x:292,y:1060},
      lowerMid:{x:356,y:946},
      landingCenter:{x:440,y:842},
      landingLeft:{x:344,y:836},
      landingRight:{x:536,y:836},
      templeStepsFoot:{x:486,y:798}
    },
    navLinks:[
      ['entryLow','lowerMid'],['lowerMid','landingCenter'],
      ['landingCenter','landingLeft'],['landingCenter','landingRight'],
      ['landingCenter','templeStepsFoot'],['landingRight','templeStepsFoot']
    ],
    waterRegions:[
      {kind:'waterfall',x:172,y:370,w:42,h:155,dir:{x:.04,y:1}},
      {kind:'waterfall',x:58,y:686,w:34,h:140,dir:{x:.08,y:1}}
    ],
    hasTrees:true,
    occluders:[
      {id:'thach-ve-trai-1',yBase:820,polygon:[[196,822],[204,586],[272,582],[292,606],[288,822]]},
      {id:'thach-ve-phai-1',yBase:832,polygon:[[596,834],[600,570],[676,566],[694,592],[692,834]]},
      {id:'lan-can-phai-duoi',yBase:895,polygon:[[426,1152],[546,858],[576,858],[576,942],[474,1152]]}
    ],
    portals:[
      {id:'to-c2-back',x:284,y:1116,r:46,targetZone:'c1-loi-nuoc',targetPos:{x:452,y:376},label:'Xuống Thềm Quán Sương'},
      {id:'to-temple',x:486,y:796,r:44,targetZone:'huyen-do-dan',targetPos:{x:876,y:788},label:'Lên bậc vào Huyền Độ Đàn'}
    ]
  },

  // ==================== CẢNH 4: Chặng II — Huyền Độ Đàn (16:9 hiện trọn khung) ====================
  'huyen-do-dan':{
    id:'huyen-do-dan',
    artKey:'temple',
    fit:'cover',
    name:'Huyền Độ Đàn',
    bannerTitle:'Huyền Độ Đàn',
    bannerSub:'Đàn Nội · Giếng Trầm và bốn pho đối trọng',
    stage:'Chặng II · Đàn Nội',
    stageIndex:3,
    width:1600,height:900,
    lightDir:{x:.18,y:.22},
    surface:'wet-stone',
    relicRadius:114,
    spawn:{x:876,y:788},
    // Gần ~20.6% (bậc nam y=868), giữa sân ~15.5–17.6%, xa nhất sau Giếng Trầm ~12.0% (y=585)!
    perspectiveStops:[[585,.120],[670,.145],[765,.176],[868,.206]],
    walkPolygons:[
      [[634,892],[1346,892],[1240,782],[1218,712],[1248,668],[1142,632],[1034,602],
       [868,584],[584,584],[552,606],[442,616],[336,646],[296,684],[318,722],
       [464,742],[620,762],[628,814]]
    ],
    holePolygons:[
      [[566,674],[594,642],[686,626],[876,626],[968,642],[996,674],
       [970,710],[876,728],[686,728],[594,710]]
    ],
    navNodes:{
      southGate:{x:876,y:854},
      southCourt:{x:876,y:788},
      swRing:{x:516,y:736},
      seRing:{x:1086,y:740},
      westHall:{x:380,y:682},
      eastHall:{x:1158,y:680},
      nwRing:{x:518,y:626},
      neRing:{x:1012,y:624},
      northCourt:{x:778,y:604},
      westCleft:{x:614,y:596}
    },
    navLinks:[
      ['southGate','southCourt'],['southCourt','swRing'],['southCourt','seRing'],
      ['swRing','westHall'],['seRing','eastHall'],['westHall','nwRing'],
      ['eastHall','neRing'],['nwRing','northCourt'],['neRing','northCourt'],
      ['nwRing','westCleft'],['northCourt','westCleft']
    ],
    waterRegions:[],
    hasTrees:false,
    occluders:[
      {id:'lan-can-nam-trai',yBase:776,polygon:[
        [140,868],[140,722],[204,720],[204,690],[228,690],[230,720],
        [366,718],[366,688],[392,688],[394,716],[580,712],[580,684],
        [612,684],[618,716],[626,826]
      ]},
      {id:'lan-can-nam-phai',yBase:776,polygon:[
        [1276,810],[1276,668],[1312,668],[1316,704],[1458,700],[1462,664],
        [1494,664],[1498,698],[1600,694],[1600,828]
      ]},
      {id:'gieng-tram-thanh',yBase:634,polygon:[[572,714],[576,652],[682,638],[880,638],[986,652],[992,714],[882,730],[682,730]]},
      {id:'thach-ve-tay-1',yBase:718,polygon:[[184,732],[194,432],[320,432],[340,546],[320,732]]},
      {id:'thach-ve-dong-1',yBase:728,polygon:[[1278,736],[1286,438],[1396,438],[1414,736]]}
    ],
    portals:[
      {id:'to-ascent',x:876,y:866,r:52,targetZone:'c1-thach-ve',targetPos:{x:440,y:842},label:'Quay ra Bậc Thạch Vệ'},
      {id:'to-behind',x:610,y:594,r:48,targetZone:'mui-kenh-tay',targetPos:{x:1416,y:628},label:'Lách qua khe kênh tây'}
    ]
  },

  // ==================== CẢNH 5: Chặng III — Mũi Kênh Tây (CHỈ đi trên mặt đá khô từ vòm cổng tới cạnh gốc tùng!) ====================
  'mui-kenh-tay':{
    id:'mui-kenh-tay',
    artKey:'canal',
    fit:'cover',
    name:'Mũi Kênh Tây',
    bannerTitle:'Mũi Kênh Tây',
    bannerSub:'Phía sau đền · Kênh gãy nhìn sang thung tây',
    stage:'Chặng III · Phía sau đền',
    stageIndex:4,
    width:1600,height:900,
    lightDir:{x:-.95,y:.30},
    surface:'stone',
    relicRadius:118,
    spawn:{x:1416,y:628},
    // Đi hoàn toàn trên thềm đá khô từ cửa vòm (y=582, 16.0%) tới chỗ đá khô cạnh gốc tùng (y=684, 20.2%).
    // Tuyệt đối không còn lối bước vào lòng nước kênh (x<1260) hay mép tường kênh!
    perspectiveStops:[[575,.158],[635,.180],[692,.204]],
    walkPolygons:[
      // Khít 100% mặt bậc đá lát khô từ cửa vòm cổng đá tới khoảng đá khô rộng cạnh gốc tùng & đầu rãnh!
      [[1428,572],[1480,584],[1450,644],[1414,686],[1364,704],[1290,688],
       [1268,668],[1278,644],[1332,638],[1388,616]]
    ],
    holePolygons:[],
    navNodes:{
      cleftEntry:{x:1454,y:588},
      archSteps:{x:1416,y:628},
      archLanding:{x:1366,y:672},
      pineEdge:{x:1304,y:666},
      canalOutlook:{x:1286,y:660}
    },
    navLinks:[
      ['cleftEntry','archSteps'],['archSteps','archLanding'],
      ['archLanding','pineEdge'],['pineEdge','canalOutlook']
    ],
    // Điểm ngồi tĩnh tọa #2 + điểm ngắm thung lũng: ngay phiến đá phẳng khô cạnh gốc tùng hướng mặt ra mũi kênh & thung lũng thứ hai!
    meditateSpot:{x:1352,y:666,r:86,facing:{x:-1,y:0},label:'Gốc tùng Mũi Kênh Tây'},
    lookout:{x:1318,y:666,r:82},
    waterRegions:[
      {kind:'stream',polygon:[[658,494],[1164,668],[1560,828],[1560,868],[1136,704],[646,522]],dir:{x:-.92,y:-.35}},
      {kind:'waterfall',x:594,y:524,w:58,h:235,dir:{x:-.08,y:1}}
    ],
    hasTrees:true,
    occluders:[
      {id:'vom-cong-phai',yBase:695,polygon:[[1478,708],[1478,418],[1600,418],[1600,742]]}
    ],
    portals:[
      {id:'to-temple-back',x:1454,y:588,r:44,targetZone:'huyen-do-dan',targetPos:{x:748,y:612},label:'Quay lại Huyền Độ Đàn'}
    ]
  }
};

export function perspectiveHeightPct(zoneId,y) {
  const z=ZONES[zoneId];
  if(!z||!z.perspectiveStops?.length)return .16;
  const stops=z.perspectiveStops;
  if(y<=stops[0][0])return stops[0][1];
  const last=stops[stops.length-1];
  if(y>=last[0])return last[1];
  for(let i=0;i<stops.length-1;i++){
    const [y0,p0]=stops[i],[y1,p1]=stops[i+1];
    if(y>=y0&&y<=y1){
      const t=(y-y0)/(y1-y0||1);
      return p0+(p1-p0)*t;
    }
  }
  return last[1];
}

export function progressAt(zoneId,y) {
  const z=ZONES[zoneId];
  if(!z)return 0;
  const idx=z.stageIndex??0;
  const local=Math.max(0,Math.min(1,1-y/z.height));
  if(zoneId==='mui-kenh-tay')return .86+.14*Math.max(0,Math.min(1,(1454-y)/200));
  if(zoneId==='huyen-do-dan')return .68+.16*Math.max(0,Math.min(1,(860-y)/270));
  return (idx+local)/3*.68;
}

export function segmentAt(zoneId,y) {
  if(zoneId==='huyen-do-dan'){
    return {
      id:'huyen-do-dan',name:'Huyền Độ Đàn',subtitle:'Đàn Nội · Giếng Trầm và bốn pho đối trọng',
      elevation:.84,note:'Khoảng trời mở ngay trên miệng Giếng Trầm. Sương dâng chậm theo từng nhịp dài.'
    };
  }
  if(zoneId==='mui-kenh-tay'){
    return {
      id:'mui-kenh-tay',name:'Mũi Kênh Tây',subtitle:'Phía sau đền · Kênh gãy nhìn sang thung tây',
      elevation:1.0,note:'Kênh đá đứt giữa lưng trời. Dưới tầng mây trắng trải ra một thung lũng khác.'
    };
  }
  const list=SEGMENTS.filter(s=>s.zone===zoneId);
  const seg=list.find(s=>y>=s.yMin&&y<=s.yMax)||list[0]||SEGMENTS[0];
  return {...seg,elevation:progressAt(zoneId,y)};
}

// Bảng trộn âm lượng nền đặc trưng cho từng cảnh (Mục D).
export function audioMixAt(zoneId,y) {
  if(zoneId==='c1-thon-suoi'){
    const nearStream=Math.exp(-(((y-700)/240)**2));
    return {scene:zoneId,stream:.24+.36*nearStream,bamboo:.34,wind:.14,drip:0,chime:0,canal:0,courtyard:0};
  }
  if(zoneId==='c1-loi-nuoc'){
    const elev=Math.max(0,Math.min(1,1-y/1152));
    return {scene:zoneId,stream:.06,bamboo:.08,wind:.32+.28*elev,drip:.38,chime:0,canal:0,courtyard:0};
  }
  if(zoneId==='c1-thach-ve'){
    return {scene:zoneId,stream:.04,bamboo:0,wind:.52,drip:.08,chime:.46,canal:0,courtyard:0};
  }
  if(zoneId==='huyen-do-dan'){
    return {scene:zoneId,stream:0,bamboo:0,wind:.28,drip:.12,chime:.26,canal:0,courtyard:.48};
  }
  return {scene:zoneId,stream:0,bamboo:0,wind:.64,drip:0,chime:0,canal:.40,courtyard:0};
}
