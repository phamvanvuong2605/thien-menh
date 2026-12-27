// Ngọn núi Khai Đạo: toàn bộ địa hình, nơi chốn và gió là dữ liệu tĩnh. Trục y hướng lên, một thân người cao 104 đơn vị.
// khoi: mặt trên là đường gấp khúc trái→phải, đặc từ mặt trên xuống tới "day". ke: gờ đá một chiều, nhảy xuyên từ dưới lên.
export const CAO=96,RONG=15;
export const KHOI=[
  {id:'thung-lung',day:-900,top:[[-3700,900],[-3520,520],[-3400,150],[-3240,-10],[-3140,-34],[-2400,-38],[-1780,-34],[-1640,0],[-1480,30],[-1200,46],[-860,62],[-500,70],[80,70],[420,66],[640,50],[900,70],[1180,116],[1480,126],[1720,98],[2050,90],[2700,92],[3120,90],[3400,122],[3680,178],[4000,192],[4380,150],[4540,70],[4620,26],[4960,24],[5040,92],[5200,120]]},
  {id:'nui',day:-900,top:[[5200,1900],[5600,2300],[7000,2700]]},
  {id:'mom-vong',day:1392,top:[[2900,1564],[3060,1560],[3400,1544],[3800,1526],[4180,1520],[4340,1520]]},
  {id:'tru-1',day:1340,top:[[2470,1580],[2560,1584],[2680,1580]],chan:true},
  {id:'tru-2',day:1330,top:[[2000,1622],[2150,1618]],chan:true},
  {id:'tru-3',day:1320,top:[[1370,1650],[1470,1656],[1570,1650]],chan:true},
  {id:'doan-kieu',day:1500,top:[[-420,1800],[-300,1768],[0,1760],[300,1760],[540,1752]],chan:true},
  {id:'van-hai',day:3120,top:[[-640,3330],[-460,3308],[-100,3300],[300,3300],[520,3296]],chan:true},
  {id:'van-dai',day:3800,top:[[4240,3892],[4330,3902],[4470,3900],[4640,3900],[4720,3890]]} // chỉ ngự kiếm mới tới: cao hơn mọi cột khí, xa hơn mọi cú lướt
];
export const KE=[
  {id:'bac-1',x0:4110,x1:4390,y:400},{id:'bac-2',x0:4450,x1:4660,y:592},{id:'bac-3',x0:4160,x1:4380,y:784},
  {id:'hang-thac',x0:4430,x1:4760,y:968},{id:'bac-5',x0:4110,x1:4340,y:1152},{id:'bac-6',x0:4390,x1:4580,y:1334},
  {id:'may-1',x0:700,x1:920,y:2060},{id:'may-2',x0:60,x1:280,y:2420},{id:'may-3',x0:640,x1:850,y:2800}
];
export const NUOC=[
  {id:'kinh-dam',x0:-3190,x1:-1640,y:0,guong:true},
  {id:'chan-thac',x0:4560,x1:5010,y:56}
];
export const THAC={x0:4790,x1:4920,y0:56,y1:1900};
// Gió thường trực. kieu 'nhip': thổi theo nhịp, 'cot': cột khí bốc lên.
export const GIO=[
  {id:'khe-gio',kieu:'nhip',x0:620,x1:2880,y0:1460,y1:2500,vx:520,vy:0,chu:5.6,thoi:2.5,nhuong:.7},
  {id:'cot-1',kieu:'cot',x0:548,x1:690,y0:1740,y1:2620,vx:0,vy:560},
  {id:'cot-2',kieu:'cot',x0:300,x1:440,y0:2380,y1:3420,vx:0,vy:560},
  {id:'cot-khe',kieu:'cot',x0:960,x1:1120,y0:1300,y1:1980,vx:0,vy:430}
];
// Bờ của thế giới: đi bộ, đạp vách hay ngự kiếm đều dừng ở đây; ngoài kia không có gì để đứng lên
export const BIEN={x0:-3480,x1:5170,y1:4420};
export const VUNG=[
  {id:'kinh-dam',ten:'Kính Đầm',x0:-3700,x1:-1500,y0:-900,y1:900},
  {id:'am',ten:'Am Vọng Vân',x0:-1500,x1:900,y0:-900,y1:1100},
  {id:'rung-suong',ten:'Rừng Sương',x0:900,x1:3900,y0:-900,y1:1100},
  {id:'chan-thac',ten:'Chân Thác',x0:3900,x1:5200,y0:-900,y1:1380},
  {id:'mom-vong',ten:'Mỏm Vọng',x0:2800,x1:5200,y0:1380,y1:2700},
  {id:'khe-gio',ten:'Khe Gió',x0:600,x1:2800,y0:1100,y1:1990},
  {id:'doan-kieu',ten:'Đoạn Kiều',x0:-1500,x1:600,y0:1100,y1:2100},
  {id:'vach-may',ten:'Vách Mây',x0:-1500,x1:2800,y0:1990,y1:3000},
  {id:'van-hai',ten:'Đỉnh Vân Hải',x0:-2000,x1:2800,y0:3000,y1:4600},
  {id:'van-dai',ten:'Vân Đài',x0:3800,x1:5200,y0:3400,y1:4600}
];
// Nơi chốn chạm tới được. Lời khắc là của một người đã leo núi này từ rất lâu, theo thứ tự ông đi.
export const NOI=[
  {id:'am',loai:'am',x:-60,y:70,ten:'Am Vọng Vân'},
  {id:'huyet-am',loai:'huyet',x:-560,y:69,ten:'Linh huyệt gốc mai',nhip:[1.5,1.5,1.5,1.5]},
  {id:'huyet-suong',loai:'huyet',x:3560,y:154,ten:'Linh huyệt rừng sâu',nhip:[1.0,2.2,1.0,2.2]},
  {id:'huyet-thac',loai:'huyet',x:4600,y:968,ten:'Linh huyệt sau màn nước',nhip:[2.1,1.1,1.5,1.1]},
  {id:'huyet-kieu',loai:'huyet',x:-120,y:1763,ten:'Linh huyệt Đoạn Kiều',nhip:[.9,.9,1.9,1.9]},
  {id:'loi-thac',loai:'thac',x:4850,y:24,ten:'Dưới lòng thác'},
  {id:'loi-1',loai:'khac',x:760,y:59,ten:'Vết khắc cũ',loi:'Ngày đầu. Chân đau. Trên kia có gì mà trời cứ tối đi?'},
  {id:'loi-2',loai:'khac',x:4270,y:784,ten:'Vết khắc cũ',loi:'Nó bay qua. Ta quỳ. Không phải vì sợ, vì gió. Về nhà nghĩ mãi: thật là vì gió ư?'},
  {id:'loi-3',loai:'khac',x:4120,y:1521,ten:'Vết khắc cũ',loi:'Hôm nay đứng được. Chỉ vậy thôi mà ngồi cười một mình tới tối.'},
  {id:'loi-4',loai:'khac',x:1400,y:1652,ten:'Vết khắc cũ',loi:'Tới đây là hết sức.'},
  {id:'loi-5',loai:'khac',x:180,y:1760,ten:'Vết khắc cũ',loi:'Hóa ra câu trước viết hơi sớm.'},
  {id:'loi-6',loai:'khac',x:-420,y:3306,ten:'Vết khắc cuối',loi:'Mai ta nhảy.'},
  {id:'loi-7',loai:'khac',x:4590,y:3900,ten:'Bàn trà',loi:'Hai cái chén. Một cái còn ấm.'}
];
export const MOC={am:{x:0,y:70},mom:{x:3900,y:1523},cau:{x:2968,y:1563},dinh:{x:80,y:3300},ho:{x:-1500,y:28}};
export const vungTai=(x,y)=>VUNG.find(v=>x>=v.x0&&x<v.x1&&y>=v.y0&&y<v.y1)||VUNG[1];
// Độ mạnh của luồng gió theo nhịp tại thời điểm t (0..1): lên dần, giữ, rồi tắt hẳn.
export const nhipGio=(f,t)=>{const p=t%f.chu;return p<f.thoi?Math.min(1,p/.5)*Math.min(1,(f.thoi-p)/.35):0;};
