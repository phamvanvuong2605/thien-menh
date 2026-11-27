export const SIZE=22;
export const SPAWN={x:11.5,y:13.5};
export const SX=43, SY=23;
export const project=(x,y)=>({x:(x-y)*SX,y:(x+y)*SY});
export const unproject=(x,y)=>({x:(x/SX+y/SY)*.5,y:(y/SY-x/SX)*.5});
export const key=(x,y)=>x+':'+y;
export const tileAt=(x,y)=>{
  if (x<1||y<1||x>=SIZE-1||y>=SIZE-1) return 'edge';
  if (x<=3 && y>=8 && y<=18) return 'water';
  if ((x>=8&&x<=14&&y>=9&&y<=14) || (x===11||x===12) ||
      (y>=10&&y<=11&&x>=4&&x<=19) || (y===16&&x>=6&&x<=18)) return 'stone';
  return 'grass';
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
  {art:'pine',x:14.6,y:13.8,width:187,r:.55},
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
  {art:'bamboo',x:20,y:12.9,width:128,r:.5}
];
export const places=[
  {id:'board',name:'Bảng nhiệm vụ',x:9.4,y:9.7,panel:'tasks'},
  {id:'home',name:'Nhà lữ khách',x:14.9,y:9.1,panel:'character'},
  {id:'forge',name:'Lò rèn',x:15.7,y:11.8,panel:'bag'},
  {id:'market',name:'Sạp hàng',x:8.65,y:14.5,npc:'Thương nhân Lâm',style:4,
    patrol:[{x:8.65,y:14.5},{x:8.75,y:15.9}],
    text:'Đồ ta thu gom đều có dấu vết của Hắc Vụ. Rèn kiếm trước khi ra cổng. Hiện ta có thể giúp ngươi kiểm tra vật phẩm đang mang.',panel:'bag',cta:'Xem túi đồ'},
  {id:'elder',name:'Trưởng làng',x:11.5,y:8.7,npc:'Trưởng làng An',style:3,
    patrol:[{x:11.5,y:8.7},{x:12.8,y:8.5}],
    text:'Ngọn đèn của thôn sáng trở lại nhờ từng việc ngươi làm ngoài đời. Hãy ghi việc tiếp theo lên bảng nhiệm vụ.',panel:'tasks',cta:'Mở bảng nhiệm vụ'},
  {id:'shrine',name:'Khu tu luyện',x:16.1,y:16.2,npc:'Người giữ đèn',style:5,
    patrol:[{x:16.1,y:16.2},{x:15.7,y:17.7}],
    text:'Ngồi xuống, thở chậm, rồi dành trọn một khoảng thời gian cho việc ngươi đã chọn.',panel:'focus',cta:'Bắt đầu tĩnh tu'},
  {id:'gate',name:'Cổng làng',x:12,y:17.7,panel:'map'},
  {id:'square',name:'Quảng trường',x:11.3,y:11.7,panel:'square'}
];
