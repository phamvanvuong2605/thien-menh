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
  {art:'home',x:15.2,y:7.4,width:218,r:1.25,smoke:true},
  {art:'forge',x:17.3,y:11.8,width:225,r:1.25,smoke:true},
  {art:'market',x:7.3,y:14.5,width:185,r:1.05},
  {art:'gate',x:12,y:18.8,width:217,r:0},
  {art:'shrine',x:17.3,y:16,width:177,r:.85},
  {art:'board',x:8.3,y:9.3,width:91,r:.52},
  {art:'pine',x:6.8,y:8,width:180,r:.53},
  {art:'spirit-tree',x:14.6,y:13.8,width:260,offsetX:12,r:.55},
  {art:'pine',x:7.1,y:17.8,width:190,r:.56},
  {art:'pine',x:4.6,y:12.5,width:147,r:.5},
  {art:'pine',x:18.5,y:8.3,width:175,r:.55},
  {art:'pine',x:18.9,y:17.6,width:164,r:.53},
  {art:'bamboo',x:5.9,y:15.7,width:130,r:.45},
  {art:'bamboo',x:14,y:5.5,width:144,r:.48},
  {art:'bamboo',x:15.9,y:19.1,width:138,r:.5},
  {art:'bamboo',x:7.5,y:5,width:128,r:.5},
  {art:'rock',x:4.5,y:16.7,width:99,r:.58},
  {art:'rock',x:16.1,y:13.6,width:87,r:.45},
  {art:'rock',x:9.5,y:17.1,width:92,r:.5},
  {art:'rock',x:5.8,y:9,width:82,r:.47},
  {art:'bamboo',x:4.5,y:19,width:120,r:.5},
  {art:'bamboo',x:8.4,y:19.8,width:120,r:.5},
  {art:'pine',x:3.5,y:6.5,width:150,r:.5},
  {art:'pine',x:15.7,y:4,width:160,r:.5},
  {art:'bamboo',x:20,y:12.9,width:147,r:.5},
  {art:'waterfall',x:2.7,y:7.92,width:196,r:.63},
  {art:'steps',x:10.7,y:7.88,width:105,r:0},
  {art:'garden',x:13.3,y:8.5,width:158,r:0},
  {art:'garden',x:17.5,y:14.5,width:145,r:0},
  {art:'garden',x:5.5,y:11.3,width:145,r:0},
  {art:'pine',x:.2,y:9.5,width:225,r:0},
  {art:'pine',x:.2,y:18.9,width:250,r:0},
  {art:'pine',x:9.5,y:21.1,width:220,r:0},
  {art:'bamboo',x:21.4,y:15.9,width:190,r:0}
];
export const places=[
  {id:'board',name:'Bảng nhiệm vụ',x:9.4,y:9.7,panel:'tasks'},
  {id:'home',name:'Nhà lữ khách',x:14.9,y:9.1,panel:'character'},
  {id:'forge',name:'Lò rèn',x:15.7,y:11.8,npc:'Thợ rèn Đào',style:6,
    patrol:[{x:15.7,y:11.8},{x:15.5,y:12.5}],
    text:'Mỗi vết xước trên kiếm đều có chuyện riêng. Đưa ta xem trang bị của ngươi trước khi qua cổng làng.',panel:'bag',cta:'Xem trang bị'},
  {id:'market',name:'Sạp hàng',x:8.65,y:14.5,npc:'Thương nhân Lâm',style:4,
    patrol:[{x:8.65,y:14.5},{x:8.75,y:15.9}],
    text:'Đồ ta thu gom đều có dấu vết của Hắc Vụ. Rèn kiếm trước khi ra cổng. Hiện ta có thể giúp ngươi kiểm tra vật phẩm đang mang.',panel:'bag',cta:'Xem túi đồ'},
  {id:'elder',name:'Trưởng làng',x:11.5,y:8.7,npc:'Trưởng làng An',style:3,
    patrol:[{x:11.5,y:8.7},{x:12.8,y:8.5}],
    text:'Ngọn đèn của thôn sáng trở lại nhờ từng việc ngươi làm ngoài đời. Hãy ghi việc tiếp theo lên bảng nhiệm vụ.',panel:'tasks',cta:'Mở bảng nhiệm vụ'},
  {id:'shrine',name:'Khu tu luyện',x:16.1,y:16.2,npc:'Người giữ đèn',style:5,
    patrol:[{x:16.1,y:16.2},{x:15.7,y:17.7}],
    text:'Ngồi xuống, thở chậm, rồi dành trọn một khoảng thời gian cho việc ngươi đã chọn.',panel:'focus',cta:'Bắt đầu tĩnh tu'},
  {id:'spirit-tree',name:'Linh Thụ Bạch Hoa',x:14.25,y:14.68,panel:'landmark'},
  {id:'gate',name:'Cổng làng',x:12,y:17.7,panel:'map'},
  {id:'square',name:'Quảng trường',x:11.3,y:11.7,panel:'square'}
];

export const explorationGuest={id:'hermit',name:'Tạ Vân',npc:'Tạ Vân',style:7,panel:'resident',x:13.25,y:15.4};
