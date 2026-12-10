// Định nghĩa 5 cảnh tranh vẽ độc lập của TL2 (Chặng I: 3 cảnh · Chặng II: Huyền Độ Đàn · Chặng III: Mũi Kênh Tây).
// Mỗi cảnh = 1 bức tranh hiện trọn khung, có đa giác đi được (walkPolygons), lỗ cấm (holePolygons),
// thang phối cảnh đo từ vật thể thật (perspectiveStops), mặt nạ vật che tách từ chính tranh (occluders) và lối chuyển cảnh.
// Hoàn toàn thuần dữ liệu & toán học, độc lập DOM.

export const ZONE_ORDER=['c1-thon-suoi','c1-loi-nuoc','c1-thach-ve','huyen-do-dan','mui-kenh-tay'];

// Ghi rõ trạng thái tranh Chặng I để kiểm thử & báo cáo minh bạch.
export const STAGE1_ART_MODE='temporary-vertical-3x4';

export const SEGMENTS=[
  {id:'thon-khoi-nguyen',zone:'c1-thon-suoi',name:'Thôn Khởi Nguyên',subtitle:'Cổng thôn · Gờ đất chân núi',yMin:760,yMax:1152,yFocus:960,
    note:'Gờ đất cao hơn lòng suối. Dây thừng buộc sẵn từ cổng xuống bờ nước.'},
  {id:'suoi-thanh-truc',zone:'c1-thon-suoi',name:'Suối Thanh Trúc',subtitle:'Doi đá phía tây · Cầu đá ẩm',yMin:0,yMax:760,yFocus:680,
    note:'Nước chảy chậm, lạnh tay. Hàng trúc dừng gọn trước mép sương.'},
  {id:'loi-nuoc-cu',zone:'c1-loi-nuoc',name:'Lối Nước Cũ',subtitle:'Triền bắc · Máng đá vỡ và bia cổ',yMin:440,yMax:1152,yFocus:780,
    note:'Máng đá bậc thang bỏ hoang bám theo triền núi rêu ẩm.'},
  {id:'them-quan-suong',zone:'c1-loi-nuoc',name:'Thềm Quán Sương',subtitle:'Sườn cao · Ngang tầng biển mây',yMin:0,yMax:440,yFocus:370,
    note:'Mỏm đá mở ra biển mây. Cột đá đo gió và ba rãnh nan quạt.'},
  {id:'bac-thach-ve',zone:'c1-thach-ve',name:'Bậc Thạch Vệ',subtitle:'Chân đền cổ · Hai hàng đối trọng',yMin:520,yMax:1152,yFocus:835,
    note:'Bậc đá dốc gắt lên đỉnh. Vòng đồng treo trên tượng đá kêu khẽ trong sương.'},
  {id:'cong-huyen-do',zone:'c1-thach-ve',name:'Cổng Huyền Độ',subtitle:'Đỉnh Tây Lĩnh · Cửa vào Đàn Nội',yMin:0,yMax:520,yFocus:425,
    note:'Cổng nhiều tầng mái, sương đặc tràn qua bậc xuống hai bên khe.'}
];

export const ZONES={
  // ==================== CẢNH 1: Thôn Khởi Nguyên → Suối Thanh Trúc ====================
  'c1-thon-suoi':{
    id:'c1-thon-suoi',
    artKey:'ascentLower',
    fit:'contain-height', // tranh dọc tạm 864x1152 hiện trọn chiều cao, hai bên nền sương mềm
    name:'Thôn Khởi Nguyên · Suối Thanh Trúc',
    stage:'Chặng I · Cảnh 1/3',
    stageIndex:0,
    width:864,height:1152,
    lightDir:{x:1,y:.32}, // nắng sáng từ trên-trái -> bóng đổ chếch xuống-phải
    relicRadius:105,
    spawn:{x:435,y:1060},
    // Mốc đo phối cảnh thật theo cọc dây (~12%), cửa cổng thôn (~12.5%), cầu đá & bậc xa gần thác
    perspectiveStops:[[325,.036],[565,.052],[705,.072],[895,.092],[1080,.105]],
    walkPolygons:[
      // Lối đá lát chính từ đáy tranh lên trước cổng thôn, tránh cọc dây trái và suối nước phải
      [[308,1142],[588,1142],[576,1020],[526,928],[462,876],[408,842],[374,772],
       [438,722],[528,690],[646,704],[716,716],[732,684],[688,618],[678,566],
       [716,510],[686,476],[600,442],[526,386],[586,334],[560,322],[494,380],
       [572,448],[676,492],[648,556],[654,622],[686,684],[642,676],[524,662],
       [420,694],[358,748],[336,834],[235,846],[235,868],[308,874],[300,960],[298,1045]]
    ],
    holePolygons:[],
    navNodes:{
      start:{x:435,y:1060},
      postSide:{x:326,y:952},
      stoneSide:{x:482,y:935},
      gateFront:{x:366,y:852},
      gateCorner:{x:366,y:778},
      gateSteps:{x:288,y:856},
      bridgeEntry:{x:402,y:726},
      bridgeMid:{x:526,y:678},
      bridgeEast:{x:664,y:694},
      bambooFoot:{x:706,y:696},
      stepsLow:{x:672,y:618},
      stepsMid:{x:666,y:564},
      stepsBend:{x:692,y:496},
      stepsHigh:{x:584,y:442},
      stepsTop:{x:516,y:382},
      exitUp:{x:568,y:332}
    },
    navLinks:[
      ['start','postSide'],['start','stoneSide'],['postSide','stoneSide'],
      ['postSide','gateFront'],['stoneSide','gateFront'],['gateFront','gateSteps'],
      ['gateFront','gateCorner'],['gateCorner','bridgeEntry'],
      ['bridgeEntry','bridgeMid'],['bridgeMid','bridgeEast'],
      ['bridgeEast','bambooFoot'],['bambooFoot','stepsLow'],
      ['stepsLow','stepsMid'],['stepsMid','stepsBend'],['stepsBend','stepsHigh'],
      ['stepsHigh','stepsTop'],['stepsTop','exitUp']
    ],
    // Mặt nạ vật che tách từ chính tranh: cọc gỗ buộc dây, đèn đá cổng, thành cầu đá phía trước
    occluders:[
      {id:'coc-day',yBase:1022,polygon:[[212,1026],[214,884],[242,862],[274,874],[282,922],[280,1026]]},
      {id:'den-da-cong',yBase:842,polygon:[[326,845],[332,768],[324,748],[352,722],[376,748],[370,776],[374,845]]},
      {id:'thanh-cau',yBase:702,polygon:[[416,728],[526,690],[658,712],[658,748],[526,724],[416,758]]}
    ],
    portals:[
      {id:'to-c2',x:568,y:332,r:44,targetZone:'c1-loi-nuoc',targetPos:{x:428,y:1065},label:'Lên Lối Nước Cũ'}
    ]
  },

  // ==================== CẢNH 2: Lối Nước Cũ → Thềm Quán Sương ====================
  'c1-loi-nuoc':{
    id:'c1-loi-nuoc',
    artKey:'ascentMid',
    fit:'contain-height',
    name:'Lối Nước Cũ · Thềm Quán Sương',
    stage:'Chặng I · Cảnh 2/3',
    stageIndex:1,
    width:864,height:1152,
    lightDir:{x:1,y:.28},
    relicRadius:98,
    spawn:{x:428,y:1065},
    // Mốc đo phối cảnh thật: bậc tiền cảnh (~10.2%), bia đá cổ (~7.2%), cột đá đo gió cao quá đầu người (~5.5%), đỉnh bậc xa (~3.4%)
    perspectiveStops:[[215,.034],[375,.055],[695,.072],[900,.088],[1080,.102]],
    walkPolygons:[
      // Bám sát lòng bậc đá bên trái thành máng cạn lên tới mặt sân Thềm Quán Sương và bậc đá đỉnh
      [[346,1142],[538,1142],[446,1020],[342,920],[276,832],[282,774],[350,702],
       [402,626],[378,568],[318,504],[356,448],[416,406],[502,400],[592,386],
       [598,358],[486,350],[428,340],[372,282],[280,214],[246,220],[326,288],
       [384,352],[338,412],[268,476],[262,516],[334,588],[352,630],[286,698],
       [206,754],[182,812],[216,892],[298,1012]]
    ],
    holePolygons:[
      // Thân chân cột đá đo gió trên Thềm Quán Sương (không đi xuyên qua chân cột!)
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
      terraceExit:{x:404,y:348},
      topStairs:{x:346,y:284},
      exitUp:{x:264,y:220}
    },
    navLinks:[
      ['entryLow','mangMid'],['mangMid','mangTurn'],['mangTurn','steleRest'],
      ['steleRest','midStairs'],['midStairs','midCurve'],['midCurve','upperBend'],
      ['upperBend','terraceEntry'],['terraceEntry','terraceMid'],['terraceMid','terracePillar'],
      ['terracePillar','terraceRim'],['terraceMid','terraceExit'],['terraceExit','topStairs'],
      ['topStairs','exitUp']
    ],
    occluders:[
      {id:'bia-co',yBase:730,polygon:[[120,732],[120,606],[152,580],[184,606],[186,732]]},
      {id:'cot-do-gio',yBase:376,polygon:[[508,376],[514,242],[548,242],[552,376]]}
    ],
    portals:[
      {id:'to-c1',x:436,y:1118,r:46,targetZone:'c1-thon-suoi',targetPos:{x:546,y:364},label:'Xuống Suối Thanh Trúc'},
      {id:'to-c3',x:264,y:220,r:42,targetZone:'c1-thach-ve',targetPos:{x:292,y:1060},label:'Lên Bậc Thạch Vệ'}
    ]
  },

  // ==================== CẢNH 3: Bậc Thạch Vệ → Cổng Huyền Độ ====================
  'c1-thach-ve':{
    id:'c1-thach-ve',
    artKey:'ascentUpper',
    fit:'contain-height',
    name:'Bậc Thạch Vệ · Cổng Huyền Độ',
    stage:'Chặng I · Cảnh 3/3',
    stageIndex:2,
    width:864,height:1152,
    lightDir:{x:.6,y:.35},
    relicRadius:96,
    spawn:{x:292,y:1060},
    // Mốc đo phối cảnh thật: bậc dưới gần (~10.4%), chiếu nghỉ giữa 4 Thạch Vệ (~7.2%), cửa Cổng Huyền Độ trên đỉnh (~4.4%)
    perspectiveStops:[[415,.044],[610,.056],[835,.072],[1070,.104]],
    walkPolygons:[
      // Lòng bậc đá sạch giữa hai hàng lan can đá từ chân lên ngưỡng Cổng Huyền Độ
      [[154,1142],[422,1142],[476,970],[526,862],[562,846],[562,818],[592,740],
       [586,668],[478,566],[524,492],[588,434],[588,414],[506,414],[456,488],
       [402,556],[470,664],[426,772],[416,812],[318,820],[318,852],[276,874],[206,1008]]
    ],
    holePolygons:[],
    navNodes:{
      entryLow:{x:292,y:1060},
      lowerMid:{x:356,y:946},
      landingCenter:{x:440,y:842},
      landingLeft:{x:344,y:836},
      landingRight:{x:536,y:836},
      midStairsLow:{x:508,y:740},
      midStairsHigh:{x:524,y:668},
      upperTurn:{x:442,y:562},
      topSteps:{x:496,y:486},
      templeGate:{x:548,y:424}
    },
    navLinks:[
      ['entryLow','lowerMid'],['lowerMid','landingCenter'],
      ['landingCenter','landingLeft'],['landingCenter','landingRight'],
      ['landingCenter','midStairsLow'],['landingRight','midStairsLow'],
      ['midStairsLow','midStairsHigh'],['midStairsHigh','upperTurn'],
      ['upperTurn','topSteps'],['topSteps','templeGate']
    ],
    occluders:[
      {id:'thach-ve-trai-1',yBase:820,polygon:[[196,822],[204,586],[272,582],[292,606],[288,822]]},
      {id:'thach-ve-phai-1',yBase:832,polygon:[[596,834],[600,570],[676,566],[694,592],[692,834]]},
      {id:'lan-can-phai-duoi',yBase:895,polygon:[[426,1152],[546,858],[576,858],[576,942],[474,1152]]}
    ],
    portals:[
      {id:'to-c2-back',x:284,y:1116,r:46,targetZone:'c1-loi-nuoc',targetPos:{x:296,y:254},label:'Xuống Thềm Quán Sương'},
      {id:'to-temple',x:548,y:422,r:44,targetZone:'huyen-do-dan',targetPos:{x:876,y:788},label:'Bước vào Huyền Độ Đàn'}
    ]
  },

  // ==================== CẢNH 4: Chặng II — Huyền Độ Đàn (16:9 hiện trọn khung) ====================
  'huyen-do-dan':{
    id:'huyen-do-dan',
    artKey:'temple',
    fit:'cover',
    name:'Huyền Độ Đàn',
    stage:'Chặng II · Đàn Nội',
    stageIndex:3,
    width:1600,height:900,
    lightDir:{x:.18,y:.22}, // ánh sáng giếng trời rọi gần như thẳng đứng -> bóng mềm gọn dưới chân
    relicRadius:108,
    spawn:{x:876,y:788},
    // Thang phối cảnh thật đo theo lan can nam gần (~11%), thành Giếng Trầm giữa (~9%), và chân cột hành lang bắc xa (~6.2%)
    perspectiveStops:[[575,.062],[655,.074],[745,.092],[865,.110]],
    walkPolygons:[
      // Mặt sân đá phẳng Đàn Nội + bậc nam vào sân, loại trừ lan can hai bên, bệ 4 Thạch Vệ và đống đá sạt
      [[634,892],[1346,892],[1240,782],[1218,712],[1248,668],[1142,632],[1034,602],
       [868,582],[582,582],[552,606],[442,616],[336,646],[296,684],[318,722],
       [464,742],[620,762],[628,814]]
    ],
    holePolygons:[
      // Toàn bộ khối bệ đá & miệng Giếng Trầm giữa sân (đo khít finegrid-temple.jpg: x=566..996, y=624..728)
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
    // Mặt nạ vật che tách từ chính tranh: ôm KHÍT đúng đường tay vịn & trụ quả cầu của lan can đá (không che khoảng trống phía trên!)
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
      {id:'to-ascent',x:876,y:866,r:52,targetZone:'c1-thach-ve',targetPos:{x:516,y:462},label:'Quay ra Cổng Huyền Độ'},
      {id:'to-behind',x:610,y:594,r:48,targetZone:'mui-kenh-tay',targetPos:{x:1416,y:626},label:'Lách qua khe kênh tây'}
    ]
  },

  // ==================== CẢNH 5: Chặng III — Mũi Kênh Tây (16:9 hiện trọn khung) ====================
  'mui-kenh-tay':{
    id:'mui-kenh-tay',
    artKey:'canal',
    fit:'cover',
    name:'Mũi Kênh Tây',
    stage:'Chặng III · Phía sau đền',
    stageIndex:4,
    width:1600,height:900,
    lightDir:{x:-.95,y:.30}, // nắng từ trên-phải -> bóng đổ chếch xuống-trái
    relicRadius:112,
    spawn:{x:1416,y:626},
    // Mốc phối cảnh thật: bậc đá gần dưới cổng vòm (~10.4%), thềm đá giữa (~8.6%), mũi kênh xa cạnh Bia mặt tây (~6.2%)
    perspectiveStops:[[522,.062],[615,.076],[715,.092],[805,.104]],
    walkPolygons:[
      // Đo khít trên finegrid-canal.jpg:
      // 1) Bậc lát đá từ cửa vòm cổng (1465,580) xuống thềm đá sáng nắng (1345,672)
      // 2) Cổ bước hẹp qua bờ rãnh (1260,715) nối sang thềm lát đá khô tiền cảnh (1135..1285, 745..808)
      // 3) Mặt trên phẳng của bờ tường đá trước lòng kênh (HOÀN TOÀN NGOÀI lòng nước kênh & tảng đá rễ tùng!)
      [[1434,568],[1482,582],[1446,646],[1388,690],[1318,712],[1286,744],[1302,804],
       [1162,808],[1112,756],[1012,704],[892,650],[774,598],[678,552],[668,530],
       [706,530],[808,572],[928,620],[1046,668],[1154,716],[1238,714],[1292,672],
       [1352,650],[1402,610]]
    ],
    holePolygons:[],
    navNodes:{
      cleftEntry:{x:1456,y:586},
      archSteps:{x:1416,y:626},
      archLanding:{x:1352,y:672},
      rubbleStep:{x:1264,y:716},
      rubbleTerrace:{x:1202,y:766},
      canalStart:{x:1118,y:726},
      canalMid:{x:946,y:648},
      steleOpposite:{x:786,y:580},
      canalTip:{x:692,y:538}
    },
    navLinks:[
      ['cleftEntry','archSteps'],['archSteps','archLanding'],['archLanding','rubbleStep'],
      ['rubbleStep','rubbleTerrace'],['rubbleTerrace','canalStart'],['rubbleStep','canalStart'],
      ['canalStart','canalMid'],['canalMid','steleOpposite'],['steleOpposite','canalTip']
    ],
    // Mặt nạ vật che tách từ chính tranh: trụ đá bên phải của vòm cổng, thân Bia mặt tây
    occluders:[
      {id:'vom-cong-phai',yBase:695,polygon:[[1478,708],[1478,418],[1600,418],[1600,742]]},
      {id:'bia-mat-tay-da',yBase:516,polygon:[[730,518],[730,400],[786,400],[786,518]]}
    ],
    portals:[
      {id:'to-temple-back',x:1456,y:586,r:46,targetZone:'huyen-do-dan',targetPos:{x:748,y:612},label:'Quay lại Huyền Độ Đàn'}
    ],
    lookout:{x:692,y:538,r:76}
  }
};

// Nội suy thang phối cảnh thật (tỷ lệ chiều cao nhân vật so với chiều cao bức tranh tại độ sâu y).
export function perspectiveHeightPct(zoneId,y) {
  const z=ZONES[zoneId];
  if(!z||!z.perspectiveStops?.length)return .085;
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

// Tính tiến trình 0..1 trên thanh độ cao bên phải theo 5 cảnh.
export function progressAt(zoneId,y) {
  const z=ZONES[zoneId];
  if(!z)return 0;
  const idx=z.stageIndex??0;
  const local=Math.max(0,Math.min(1,1-y/z.height));
  if(zoneId==='mui-kenh-tay')return .86+.14*Math.max(0,Math.min(1,(760-y)/240));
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
      id:'mui-kenh-tay',name:'Mũi Kênh Tây',subtitle:'Phía sau đền · Bờ kênh gãy nhìn sang thung tây',
      elevation:1.0,note:'Kênh đá đứt giữa lưng trời. Dưới tầng mây trắng trải ra một thung lũng khác.'
    };
  }
  const list=SEGMENTS.filter(s=>s.zone===zoneId);
  const seg=list.find(s=>y>=s.yMin&&y<=s.yMax)||list[0]||SEGMENTS[0];
  return {...seg,elevation:progressAt(zoneId,y)};
}

// Trộn âm lượng môi trường theo cảnh và độ cao.
export function audioMixAt(zoneId,y) {
  if(zoneId==='huyen-do-dan')return {water:.03,wind:.32,chime:.55};
  if(zoneId==='mui-kenh-tay')return {water:.16,wind:.62,chime:.04};
  if(zoneId==='c1-thon-suoi'){
    const nearStream=Math.exp(-(((y-690)/260)**2));
    return {water:.14+.34*nearStream,wind:.16,chime:0};
  }
  if(zoneId==='c1-loi-nuoc'){
    const elev=Math.max(0,Math.min(1,1-y/1152));
    return {water:.06,wind:.24+.28*elev,chime:.04};
  }
  const nearGuard=Math.exp(-(((y-835)/240)**2));
  return {water:.04,wind:.44,chime:.14+.38*nearGuard};
}
