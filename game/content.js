import {swordMartial} from './sword-content.js';
export {swordMartial,swordMomentum} from './sword-content.js';
import {newEquipment} from './equipment-content.js';
export {daoMethods,masteryRanks,masterySpecs} from './dao-content.js';
export {equipmentOffers} from './equipment-content.js';

export const fields = {
  'Học tập':'Trí tuệ', 'Công việc':'Năng lực', 'Sức khỏe':'Thể chất',
  'Tài chính':'Tài phú', 'Kỷ luật':'Ý chí', 'Tinh thần':'Tâm cảnh',
  'Quan hệ xã hội':'Tâm cảnh', 'Nghỉ ngơi':'Tâm cảnh', 'Tùy chỉnh':'Năng lực'
};
export const difficulties = ['Rất dễ','Dễ','Trung bình','Khó','Rất khó'];
export const priorities = ['Thấp','Vừa','Cao'];
export const periods = {daily:'Hằng ngày', weekdays:'Theo thứ trong tuần', weekly:'Hằng tuần', monthly:'Hằng tháng', interval:'Mỗi N ngày', long:'Dài hạn', once:'Một lần'};
export const avatars = ['Thanh Vân','Mặc Vũ','Kim Diệp'];
export const items = {
  sword:{name:'Mộc Kiếm',slot:'weapon',stat:'Công kích',power:6,quality:'Phàm phẩm',value:3,source:'Mục tiêu đầu tiên',
    description:'Kiếm gỗ đầu tiên được người giữ đèn trao cho lữ khách.'},
  charm:{name:'Ngọc Trúc',slot:'charm',stat:'Phòng ngự',power:2,quality:'Phàm phẩm',value:8,source:'Ảnh Nha hoặc Thanh Lang Tinh Anh',
    description:'Miếng ngọc xanh giúp lữ khách vững thế phòng ngự.'},
  armor:{name:'Áo Huyền Lâm',slot:'armor',stat:'Phòng ngự',power:4,quality:'Linh phẩm',value:14,source:'Thạch Vệ hoặc Thanh Lang Vương',
    description:'Áo bảo hộ dệt sợi xanh đậm, bền khi cọ qua cành rừng.'},
  blade:{name:'Kiếm Trấn Vụ',slot:'weapon',stat:'Công kích',power:12,quality:'Linh phẩm',value:22,source:'Vụ Linh',
    description:'Lưỡi kiếm từ đỉnh đền được khắc theo vệt sương sớm.'},
  reedIron:{name:'Kiếm Sắt Thanh Khê',slot:'weapon',stat:'Công kích',power:5,quality:'Tinh phẩm',value:9,
    level:2,strikeRecovery:.055,leafRecovery:.04,source:'Cơ duyên Ba nét lửa ở lò rèn',
    description:'Thanh kiếm nhẹ tay do Đào phục hồi. Giảm tối đa 55 ms thu Kiếm kích và giảm 40 ms thu Lạc Diệp Trảm ở bãi trúc.'},
  ...newEquipment
};
export const enemies = [
  {name:'Vụ Hồ',detail:'Linh hồ bị Hắc Vụ lôi kéo quanh cổng làng.',icon:'fox',hp:22,attack:5,defense:1,cost:3,level:1,xp:20,stone:8},
  {name:'Ảnh Nha',detail:'Bầy quạ ẩn giữa những ngọn trúc ven thôn.',icon:'crow',hp:39,attack:10,defense:2,cost:5,level:2,xp:35,stone:14,loot:'charm'},
  {name:'Thạch Vệ',detail:'Tượng đá canh giữ chân đền cổ.',icon:'guard',hp:58,attack:14,defense:4,cost:7,level:3,xp:55,stone:22,loot:'armor'},
  {name:'Vụ Linh',detail:'Chủ nhân của màn sương trên đỉnh đền.',icon:'boss',hp:90,attack:19,defense:5,cost:10,level:4,xp:100,stone:40,loot:'blade'}
];

export const focusPresets=[15,25,45,60,90];
export const cultivationMethods=[
  {name:'Bế quan',icon:'focus',detail:'Làm việc hoặc học tập theo phiên. Thời gian đã xác nhận nuôi dưỡng linh lực.'},
  {name:'Ngộ đạo',icon:'tasks',detail:'Ghi việc đọc và nghiên cứu trong nhóm Học tập để rèn Trí tuệ.'},
  {name:'Luyện thể',icon:'slot-armor',detail:'Ghi buổi vận động trong nhóm Sức khỏe để rèn Thể chất.'},
  {name:'Dưỡng tâm',icon:'crest',detail:'Ghi thiền hoặc chăm sóc tinh thần trong nhóm Tinh thần để rèn Tâm cảnh.'},
  {name:'Tĩnh dưỡng',icon:'moon',detail:'Dành một khoảng nghỉ. Tổng thời gian tập trung và thành quả đã nhận vẫn được giữ.'}
];
export const focusMilestones=[
  [1,'Tĩnh Tâm Sơ Nhập'],[5,'Bền Tâm'],[10,'Ngưng Thần'],[25,'Trúc Tâm'],
  [50,'Tĩnh Hải'],[100,'Vân Tâm'],[250,'Thiền Nguyệt'],[500,'Minh Tâm'],[1000,'Thiên Tâm']
];

export const groveEnemies={
  wolf:{name:'Thanh Lang',hp:25,attack:6,defense:2,speed:151,aggro:298,
    patterns:['wolfBite','wolfPounce'],lane:-1,stunScale:1,slowScale:1,grade:'Thường · Cấp 1',
    radius:25,art:'wolf',start:{x:475,y:397},xp:35,stone:11},
  wraith:{name:'Trúc Lâm Yêu',hp:40,attack:8,defense:4,speed:72,aggro:301,
    patterns:['wraithSweep','wraithSlam'],lane:1,stunScale:.9,slowScale:.91,grade:'Thường · Cấp 2',
    radius:30,art:'wraith',start:{x:847,y:342},xp:55,stone:18},
  elite:{name:'Thanh Lang Tinh Anh',hp:70,attack:10,defense:4,speed:170,aggro:340,
    patterns:['elitePounce','eliteBite','eliteDouble'],lane:-1,stunScale:.82,slowScale:.80,grade:'Tinh anh · Cấp 3',
    radius:26,guard:.48,art:'elite',start:{x:590,y:361},xp:18,stone:8,loot:'charm'},
  king:{name:'Thanh Lang Vương',hp:140,attack:12,defense:6,speed:124,aggro:384,
    patterns:['kingCharge','kingPounce','kingDouble'],phaseTwo:['kingRing','kingDouble','kingCharge','kingPounce'],
    lane:-1,stunScale:.68,slowScale:.70,grade:'Thủ lĩnh · Cấp 4',
    radius:34,guard:.18,art:'king',start:{x:665,y:345},xp:30,stone:13,loot:'armor'}
};
// Contact times are measured from the first pose, independent of render rate.
export const groveAttackPatterns={
  wolfBite:{name:'Cắn',shape:'arc',reach:62,radius:71,half:1.00,windup:.29,marks:[.45],recovery:.35,cooldown:.68,row:0},
  wolfPounce:{name:'Vồ',shape:'circle',reach:119,radius:35,travel:83,mouth:36,windup:.37,marks:[.62],
    recovery:.42,cooldown:.57,row:1,bonus:1,heavy:true,impact:'landing'},
  wraithSweep:{name:'Quét tay',shape:'arc',reach:104,radius:111,half:1.25,windup:.47,marks:[.65],
    recovery:.59,cooldown:1.18,row:0,impact:'sweep'},
  wraithSlam:{name:'Đập đất',shape:'circle',reach:102,radius:110,windup:.71,marks:[.97],
    recovery:.68,cooldown:.85,row:1,bonus:2,heavy:true,impact:'earth'},
  elitePounce:{name:'Vồ nhanh',shape:'line',reach:134,radius:26,travel:154,windup:.45,marks:[.74],
    recovery:.43,cooldown:.62,row:1,bonus:1,retreat:.51,exposure:.49,heavy:true,impact:'landing'},
  eliteBite:{name:'Cắn',shape:'arc',reach:72,radius:79,half:1.00,windup:.28,marks:[.44],
    recovery:.45,cooldown:.71,row:0,retreat:.24},
  eliteDouble:{name:'Cắn liên hoàn',shape:'arc',reach:81,radius:89,half:1.25,windup:.34,marks:[.51,.89],
    recovery:.52,cooldown:.73,row:0,bonus:[-1,2],impact:'sweep',retreat:.49,exposure:.61},
  kingPounce:{name:'Vồ mạnh',shape:'circle',reach:142,radius:47,travel:98,mouth:47,windup:.51,marks:[.83],
    recovery:.68,cooldown:.92,row:0,bonus:1,heavy:true,exposure:.66,impact:'landing'},
  kingCharge:{name:'Xé Rừng',shape:'line',reach:157,radius:31,travel:192,windup:.49,marks:[.86],
    recovery:.68,cooldown:.75,row:1,heavy:true,exposure:.74,impact:'landing'},
  kingDouble:{name:'Liên Nha',shape:'arc',reach:97,radius:108,half:1.33,windup:.43,marks:[.63,1.05],
    recovery:.64,cooldown:.89,row:2,bonus:[-2,0],exposure:.47,impact:'sweep'},
  kingRing:{name:'Vòng Chấn Sơn',shape:'ring',reach:168,radius:165,inner:61,windup:.78,marks:[1.14],
    recovery:.83,cooldown:1.02,row:3,bonus:4,heavy:true,interruptible:false,exposure:.96,impact:'earth'}
};
export const groveEncounters={
  patrol:{name:'Tuần rừng',foes:['wolf','wraith']},
  elite:{name:'Đấu Thanh Lang Tinh Anh',foes:['elite']},
  king:{name:'Thách đấu Thanh Lang Vương',foes:['king']}
};
export const groveSkills={
  flash:swordMartial.flash,
  strike:{path:'sword',name:'Kiếm kích',key:'1',icon:'martial-strike',range:92,windup:.16,cooldown:.68},
  gale:{path:'sword',name:'Thanh Phong Kiếm Khí',key:'2',icon:'martial-gale',range:460,windup:.20,cooldown:2.25,cost:2,bonus:6,speed:610},
  ward:{path:'body',name:'Linh Khí Hộ Thể',key:'3',icon:'martial-ward',cooldown:5.1,duration:1.35,multiplier:.42},
  dash:{path:'body',name:'Thanh Vân Bộ',key:'Space / 4',icon:'martial-dash',cooldown:2.1,duration:.23,speed:590},
  leaf:{path:'sword',name:'Lạc Diệp Trảm',key:'5',icon:'martial-leaf',range:126,arc:-.12,windup:.27,recover:.34,cost:2,cooldown:3.8,bonus:4},
  thunder:{path:'spell',name:'Thiên Lôi Quyết',key:'6',icon:'martial-thunder',range:386,radius:82,windup:.44,recover:.32,cost:3,cooldown:7.6,bonus:5,stun:.94,target:'ground'},
  frost:{path:'spell',name:'Hàn Băng Quyết',key:'7',icon:'martial-frost',range:380,radius:98,windup:.34,recover:.29,cost:2,cooldown:6.2,bonus:1,slow:3.1,target:'ground'}
};

export const groveCombo=[
  {label:'Chém nhanh',range:92,arc:.35,windup:.16,recover:.29,bonus:0},
  {label:'Chém ngang',range:103,arc:.18,windup:.21,recover:.27,bonus:2},
  {label:'Chém kết thúc',range:112,arc:.28,windup:.29,recover:.33,bonus:5}
];
export const groveComboWindow=1.02;

export const groveStatuses={
  ward:{label:'Hộ thể',icon:'slot-charm'},
  stun:{label:'Choáng',icon:'martial-thunder'},
  slow:{label:'Chậm',icon:'martial-frost',speed:.54}
};

export const realms={
  mortal:{name:'Phàm Nhân',hp:0,defense:0},
  qi:{name:'Luyện Khí',hp:4,defense:1,stages:[
    [145,'Sơ kỳ'],[240,'Trung kỳ'],[390,'Hậu kỳ'],[560,'Viên mãn']
  ]}
};
export const realmInsights={
  strength:{name:'Sức mạnh',line:'Ta muốn đủ sức che chở những gì mình trân trọng.'},
  knowledge:{name:'Tri thức',line:'Ta muốn hiểu những điều chưa thể gọi tên.'},
  freedom:{name:'Tự do',line:'Ta muốn có thể tự chọn đường đi của mình.'},
  harmony:{name:'Hòa hợp',line:'Ta muốn học cách sống cùng vạn vật quanh ta.'}
};

export {cultivationPaths,encounterClues,encounterResidents,encounters,explorationPlaces,inheritances,relationshipMoments} from './encounter-data.js';
export {destinyItems,ironRepair} from './destiny-content.js';

// In-memory sandbox 0.3.5f. Contact values are seconds from the start of the pose.
export const duelFoes={
  wolf:{hp:28,attack:7,defense:2,radius:31,hurt:13,walk:82,run:169,close:71,aggro:305,side:-1,
    attacks:['wolfPounce','wolfBite'],foot:[79,99]},
  wraith:{hp:43,attack:10,defense:4,radius:36,hurt:23,walk:71,run:91,close:93,aggro:325,side:1,
    attacks:['wraithSweep','wraithSlam'],foot:[76,88]}
};
export const duelAttacks={
  wolfBite:{id:'wolfBite',name:'Cắn',shape:'line',reach:64,width:11,startRange:76,release:.32,contact:.47,end:.79,
    pause:.64,row:0,bonus:0},
  wolfPounce:{id:'wolfPounce',name:'Vồ',shape:'circle',reach:30,startRange:142,minRange:79,release:.43,contact:.70,end:1.12,
    pause:.79,travel:98,row:1,bonus:1,heavy:true,impact:'landing'},
  wraithSweep:{id:'wraithSweep',name:'Quét tay',shape:'arc',reach:84,half:1.12,startRange:97,release:.57,contact:.81,end:1.32,
    pause:1.11,row:0,bonus:0,heavy:true,impact:'sweep'},
  wraithSlam:{id:'wraithSlam',name:'Đập đất',shape:'circle',reach:89,startRange:109,release:.72,contact:1.03,end:1.58,
    pause:1.04,row:1,bonus:2,heavy:true,impact:'earth'}
};
export const duelSword=[
  {id:'strike',shape:'blades',reach:60,width:8,angles:[-.49,-.14,.25],release:.115,contact:.226,end:.51,advance:9,bonus:0,row:0},
  {id:'strike',shape:'blades',reach:68,width:9,angles:[-.58,-.20,.31,.58],release:.105,contact:.215,end:.49,advance:10,bonus:2,row:1},
  {id:'strike',shape:'blades',reach:76,width:9,angles:[-.39,0,.27],release:.17,contact:.294,end:.62,advance:11,bonus:4,row:2,heavy:true}
];
export {cultivationTracks} from './path-content.js';
export const duelPolish={
  groupContactGap:.60,groupTellGap:.20,openingGrace:.18,stepCounterBonus:2
};
export const duelDodge={duration:.245,iframesFrom:.025,iframesUntil:.216,cooldown:1.95,distance:103};
export const groveMaterials={
  fang:{name:'Nanh Thanh Lang',type:'Nguyên liệu',description:'Dùng pha thuốc dưỡng thương hoặc chế tác Thanh Trúc Ngoa.',source:'Thanh Lang'},
  wood:{name:'Mộc tinh',type:'Nguyên liệu',description:'Dùng pha thuốc dưỡng thương hoặc chế tác Thanh Trúc Ngoa.',source:'Trúc Lâm Yêu'}
};
export const groveHarvest={wolf:'fang',wraith:'wood'};
export const groveRemedy={name:'Thuốc dưỡng thương',heal:12,ingredients:{fang:1,wood:1},quantity:1,source:'Túi đồ'};
export const groveQuestSpecs=[
  {name:'Chuyến đi đầu tiên',steps:{
    place:'Phát hiện một địa điểm trên lối dạo Thanh Trúc Lâm',
    wolf:'Hạ Thanh Lang trong lượt tuần rừng',
    wraith:'Hạ Trúc Lâm Yêu trong lượt tuần rừng'
  }},
  {name:'Chuẩn bị đường dài',steps:{
    harvest:'Thu thập Nanh Thanh Lang và Mộc tinh',
    remedy:'Dùng thuốc dưỡng thương',
    realm:'Nhập cảnh giới Luyện Khí'
  }},
  {name:'Đồ nghề lữ khách',steps:{
    purchased:'Mua trang bị từ Đào hoặc Lâm',
    repaired:'Phục hồi Kiếm Sắt Thanh Khê qua cơ duyên ở lò rèn',
    madeBoots:'Chế tác Thanh Trúc Ngoa từ nguyên liệu bãi trúc'
  }},
  {name:'Mở đường tu đạo',steps:{
    daoLearned:'Lĩnh ngộ một công pháp',
    daoPracticed:'Ghi một dấu luyện võ sau khi thắng lượt tập hoặc thực chiến',
    daoOpened:'Khai Mạch tới Luyện Khí Trung kỳ'
  }}
];
export const tieuDuyenEncounters = [
  {
    title: 'Chén trà thứ hai',
    teaser: 'Hai chén còn nóng. Một chỗ ngồi bỏ trống.',
    scene: 'Mưa gõ trên mái ngói. Lão Nhân rót đầy hai chén, xoay miệng chén thứ hai để chỗ sứt quay về phía mình.',
    line: 'Ngồi đi. Chén ấy có người rồi. Chờ lâu quá, ta quên mất lần cuối mình đã bảo ông ấy ghé vào hôm nào.',
    choices: [
      {
        label: 'Hỏi về người ông đang đợi',
        scene: 'Ông đặt ấm xuống. Nắp ấm khẽ kêu một tiếng.',
        line: 'Ông ấy uống trà nóng đến bỏng miệng, rồi lần nào cũng trách ta. Hôm cuối, ta cáu quá, bảo lần sau tự pha lấy. Chẳng ngờ ông ấy nghe lời đến thế.'
      },
      {
        label: 'Xin một chén, cùng ông uống trà',
        scene: 'Lão Nhân lục trong tay áo, lấy ra một chén men xanh nhỏ bằng nửa hai chén kia.',
        line: 'Chén này của ta hồi mới học uống. Hồi ấy ta chê trà đắng. Về sau mới biết mình pha dở. Mời ngươi thử xem tay nghề ta đã khá hơn chưa.'
      },
      {
        label: 'Ngồi xuống, lặng lẽ nghe mưa',
        scene: 'Bạn ngồi nép sang một bên, chừa nguyên chỗ đối diện. Sau một hồi, ông đẩy đĩa mứt về phía bạn.',
        line: 'Cứ ăn đi. Đĩa mứt thì chẳng chờ ai cả.'
      }
    ]
  },
  {
    title: 'Ván cờ chưa kết',
    teaser: 'Quân đen còn một nước. Chỗ quân trắng vẫn để nguyên.',
    scene: 'Lão Nhân gỡ một chiếc lá tùng mắc giữa hai quân trắng. Một góc bàn cờ đã mòn đến nỗi đường kẻ gần như biến mất.',
    line: 'Ông bạn ta bảo ván này ta thua rồi. Ta bảo còn một nước. Nói xong, cả hai đứng dậy tránh mưa tạt. Chỗ trống này vẫn còn từ bữa ấy.',
    choices: [
      {
        label: 'Tranh luận về nước cờ cuối',
        scene: 'Bạn chỉ ra chỗ quân đen đã bị vây. Ông lần theo ngón tay bạn, đếm lại từng khí.',
        line: 'Ừ, góc ấy hết cứu. Nhưng ngươi tính chuyện nhấc quân lên rồi. Ta còn muốn xem ông bạn ta sẽ gõ quân xuống bàn mạnh đến đâu khi thắng.'
      },
      {
        label: 'Ngồi xuống, xin cầm quân đen',
        scene: 'Bạn đặt một quân đen ngoài vòng vây. Lão Nhân đưa tay về phía hộp quân trắng, dừng một thoáng rồi chọn viên sứt cạnh.',
        line: 'Hay. Ta cứ mải cứu góc ấy. Đợi ta xoay bàn một chút… ngồi phía bên này mới biết ông ấy nhìn thấy những gì.'
      },
      {
        label: 'Hỏi vì sao ông giữ nguyên bàn cờ',
        scene: 'Ông vuốt vết mòn nơi mép bàn, vừa đúng chỗ một khuỷu tay thường tựa.',
        line: 'Lúc đầu để cãi tiếp. Dạo này, mỗi lần nhớ mặt ông ấy không rõ, nhìn thế cờ lại nhớ được cái tật cứ sắp thắng là ngồi sát vào bàn.'
      }
    ]
  },
  {
    title: 'Biển xưa dưới chân núi',
    teaser: 'Sương kín thung lũng. Ông buột miệng nhắc đến thủy triều.',
    scene: 'Từ mép đình, từng lớp sương trườn qua chân núi. Lão Nhân nghiêng đầu về phía một mỏm đá có cây tùng mọc lệch.',
    line: 'Lần đầu ta đến, nước biển còn vỗ vào mép đá kia. Hồi ấy muốn lên đây phải đợi triều xuống. À… hôm nay ngươi đi lối nào?',
    choices: [
      {
        label: '“Ở độ cao này mà có biển sao?”',
        scene: 'Ông nheo mắt nhìn ra màn mưa, như thể vừa đo lại một khoảng cách.',
        line: 'Ngươi hỏi đúng chỗ ta hay kể sai nhất. Có khi đó là một bờ khác. Mà ta nhớ con cua kẹp chân mình ở ngay chỗ cây tùng kia cơ.'
      },
      {
        label: 'Hỏi ông còn nhớ gì về bờ biển ấy',
        scene: 'Ông dùng một giọt trà vẽ đường cong trên bàn. Vừa đến khúc ngoặt, ông lấy tay áo lau đi.',
        line: 'Có bà bán bánh đứng đợi người chèo đò. Bà gói cho ta một cái mang đi, dặn hôm sau trả tiền. Ta còn nhớ giá tiền. Tên bà thì… thôi, để ta nghĩ thêm.'
      },
      {
        label: 'Kể về lối mòn bạn vừa đi qua',
        scene: 'Bạn kể về bậc đá trơn dưới gốc tùng. Lão Nhân nhích chiếc đèn ra sát mép bàn, phía nhìn thấy được từ lối xuống.',
        line: 'Bậc thứ ba à? Lần về đặt chân sát bên trái. Nếu đèn còn sáng, cứ nhìn về phía này mà đi.'
      }
    ]
  }
];
