export const SIZE=22;
export const SPAWN={x:11.5,y:13.5};
export const SX=43, SY=23;
export const project=(x,y)=>({x:(x-y)*SX,y:(x+y)*SY});
export const unproject=(x,y)=>({x:(x/SX+y/SY)*.5,y:(y/SY-x/SX)*.5});
export const key=(x,y)=>x+':'+y;
export const streamBank=[
  [7.65,2.13,3.27],[8.5,1.8,3.5],[10,1.63,3.7],[12,1.64,3.95],
  [14,1.85,3.94],[16,1.48,3.92],[17.8,1.52,3.75],[19,1.98,3.36],[19.85,2.62,2.74]
];
export const bridge={x:2.75,y:14.52,minY:14,maxY:15.06};
export function waterAt(x,y) {
  for(let i=1;i<streamBank.length;i++){
    const lo=streamBank[i-1],hi=streamBank[i];
    if(y<lo[0]||y>hi[0]) continue;
    const f=(y-lo[0])/(hi[0]-lo[0]);
    return x>lo[1]+(hi[1]-lo[1])*f && x<lo[2]+(hi[2]-lo[2])*f;
  }
  return false;
}
export const tileAt=(x,y)=>{
  if (x<1||y<1||x>=SIZE-1||y>=SIZE-1) return 'edge';
  return waterAt(x,y) && (y<bridge.minY||y>bridge.maxY)?'water':'ground';
};
export const props=[
  {art:'hall',x:10.7,y:6.6,width:270,r:1.55,smoke:true},
  {art:'home',x:15.2,y:7.4,width:205,r:1.25,smoke:true},
  {art:'cottage',x:5.7,y:5.85,width:181,r:1.12},
  {art:'cottage',x:18.2,y:5.2,width:185,r:1.16,smoke:true},
  {art:'forge',x:17.3,y:11.8,width:225,r:1.25,smoke:true},
  {art:'market',x:7.3,y:14.5,width:179,r:1.05},
  {art:'gate',x:12,y:18.8,width:217,r:0},
  {art:'shrine',x:18.45,y:16.9,width:147,r:.87},
  {art:'board',x:8.3,y:9.3,width:91,r:.52},
  {art:'pine-low',x:4.9,y:8,width:152,offsetX:15,r:.53},
  {art:'spirit-tree',x:14.75,y:13.9,width:228,offsetX:12,r:.55},
  {art:'pine',x:7.1,y:17.8,width:190,r:.56},
  {art:'pine',x:4.6,y:12.5,width:147,r:.5},
  {art:'pine-low',x:18.5,y:8.3,width:161,offsetX:15,r:.55},
  {art:'ginkgo',x:20.4,y:16.3,width:141,r:.53},
  {art:'bamboo',x:5.9,y:15.7,width:130,r:.45},
  {art:'bamboo',x:14,y:5.5,width:144,r:.48},
  {art:'bamboo',x:15.2,y:20.2,width:120,r:.5},
  {art:'bamboo',x:5.2,y:5.1,width:112,r:.5},
  {art:'rock',x:4.5,y:16.7,width:99,r:.58},
  {art:'rock',x:16.1,y:13.6,width:87,r:.45},
  {art:'rock',x:9.5,y:17.1,width:92,r:.5},
  {art:'rock',x:5.8,y:9,width:82,r:.47},
  {art:'bamboo',x:4.5,y:19,width:120,r:.5},
  {art:'bamboo',x:8.4,y:19.8,width:120,r:.5},
  {art:'pine-tall',x:3.5,y:6.5,width:151,offsetX:-17,r:.5},
  {art:'pine',x:15.2,y:3.4,width:136,r:.5},
  {art:'bamboo',x:20,y:12.9,width:147,r:.5},
  {art:'waterfall',x:2.7,y:7.92,width:196,r:.63},
  {art:'steps',x:10.7,y:7.88,width:105,r:0},
  {art:'garden',x:13.3,y:8.5,width:158,r:0},
  {art:'garden',x:17.5,y:14.5,width:145,r:0},
  {art:'garden',x:5.5,y:11.3,width:145,r:0},
  {art:'pine',x:.2,y:9.5,width:225,r:0},
  {art:'pine-tall',x:.2,y:18.9,width:185,offsetX:-21,r:0},
  {art:'ginkgo',x:9.5,y:21.1,width:155,r:0},
  {art:'bamboo',x:21.4,y:15.9,width:190,r:0}
];
// Physical footprint sampled at the painted base of each architecture. The
// arch remains a passage, not a wall; its two grounded piers are solid.
// Screen-world offsets are defined at the asset scale above, not the camera zoom.
const supportsByArt={
 gate:[[-76,-7,.43],[76,-7,.43]],
 hall:[[-83,-18,.52],[83,-18,.52],[-45,-50,.61],[35,-50,.61]],
 home:[[-66,-14,.48],[64,-15,.48],[0,-40,.66]],
 cottage:[[-58,-11,.43],[58,-11,.43],[0,-34,.56]],
 market:[[-57,-10,.35],[48,-8,.35],[0,-35,.51]],
 shrine:[[-44,-9,.29],[43,-9,.38],[0,-34,.42]]
};
export const architecturalSupports=props.flatMap(o=>(supportsByArt[o.art]||[]).map(([dx,dy,r])=>{
 const d=unproject(dx,dy);return {x:o.x+d.x,y:o.y+d.y,r,art:o.art};
}));

export const places=[
  {id:'board',name:'Bảng nhiệm vụ',x:9.4,y:9.7,panel:'tasks'},
  {id:'home',name:'Nhà lữ khách',x:16.65,y:8.05,panel:'character'},
  {id:'forge',name:'Lò rèn',x:15.7,y:11.8,npc:'Thợ rèn Đào',style:6,
    patrol:[{x:15.7,y:11.8},{x:15.5,y:12.5}],
    text:'Đặt đồ cần sửa lên bàn. Ta xem vết trước.',panel:'bag',cta:'Xem trang bị'},
  {id:'market',name:'Sạp hàng',x:8.65,y:14.5,npc:'Thương nhân Lâm',style:4,
    patrol:[{x:8.65,y:14.5},{x:8.75,y:15.9}],
    text:'Thanh Y có lót vải đấy. Cứ xem đã. Nếu trong túi có rồi, mua thêm làm gì?',panel:'bag',cta:'Xem túi đồ'},
  {id:'elder',name:'Trưởng làng',x:11.5,y:8.7,npc:'Trưởng làng An',style:3,
    patrol:[{x:11.5,y:8.7},{x:12.8,y:8.5}],
    text:'Đợi ta chép nốt sổ chia nước. Còn một cái tên ta chưa đọc ra.',panel:'tasks',cta:'Mở bảng nhiệm vụ'},
  {id:'shrine',name:'Khu tu luyện',x:17.25,y:17.25,npc:'Người giữ đèn',style:5,
    patrol:[{x:17.25,y:17.25},{x:17.0,y:18.6}],
    text:'Ngồi xuống, thở chậm, rồi dành trọn một khoảng thời gian cho việc ngươi đã chọn.',panel:'focus',cta:'Bắt đầu tĩnh tu'},
  {id:'spirit-tree',name:'Linh Thụ Bạch Hoa',x:14.25,y:14.68,panel:'landmark'},
  {id:'gate',name:'Cổng làng',x:12.15,y:19.55,panel:'map'},
  {id:'square',name:'Quảng trường',x:11.3,y:11.7,panel:'square'}
];

export const explorationGuest={id:'hermit',name:'Tạ Vân',npc:'Tạ Vân',style:7,panel:'resident',x:13.25,y:15.4};
