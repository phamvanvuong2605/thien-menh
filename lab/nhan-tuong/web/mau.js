// Bảng màu theo cảnh giới. Thứ tự: da, mắt, tóc, áo, lót, quần, đai, giày, chỉ đỏ, gỗ, thép, nón, khoác, vai (cổ áo), dây quấn cán, đồng, vỏ kiếm.
const GOC=['#e8c1a0','#efe6d8','#2a2430','#a98d6c','#e8dfcd','#6d5a49','#4b3a33','#4a3b33','#c2371f','#8a6238','#cfd6d8','#c9ab72','#5f5a4e','#7f6650','#6b5136','#a98848','#2b2a33','#1c1418','#ffffff','#ffffff'];
const bo=o=>{const m=GOC.slice();for(const [k,v] of Object.entries(o))m[k]=v;return m;};
export const BO={
  pham:{mau:bo({0:'#d9a883',12:'#544a55',3:'#a88256',4:'#d9c8a6',5:'#6b5440',6:'#5a4231',13:'#7d5c3e'}),muc:'#4b3527',ngan:.42,nganMem:.30,cu:1,nep:1.0,rung:2.0},
  khi:{mau:bo({0:'#e3b795',3:'#8fa3ab',4:'#ece4d2',5:'#5a6470',6:'#35404d',7:'#3a3a40',13:'#46586a'}),muc:'#26384d',ngan:.36,nganMem:.26,cu:.35,nep:.9,rung:1.4},
  truc:{mau:bo({3:'#d3d9d1',4:'#f4eee0',5:'#aeb4b2',6:'#2f3f49',7:'#34363c',13:'#4c6470'}),muc:'#22343f',ngan:.26,nganMem:.24,cu:0,nep:.75,rung:.9,thuyBa:.7},
  dan:{mau:bo({3:'#e6d9bd',4:'#f3e9d2',5:'#b9ab92',6:'#5b4a3c',7:'#4a4440',13:'#cdbd9b',2:'#2b2531',9:'#6f4b2e'}),muc:'#4a4038',ngan:.05,nganMem:.10,cu:0,nep:.55,rung:.5},
};
// Mặc Vũ: người mặc mực. Áo đen thâm, lót đỏ gạch, chỉ đỏ như mọi người đi con đường này.
export const BO_MAC={...BO.khi,mau:bo({0:'#efcfb4',3:'#4a4e59',4:'#a5472f',5:'#33353d',6:'#8c3a28',7:'#26262b',13:'#24262e'}),muc:'#15171d',mucNet:'#0e0e12'};
export const SANG={
  day:{huong:[-.55,.72,.55],nang:[1.05,.98,.84],troi:[.50,.56,.60],dat:[.34,.33,.27],vien:.5},
  dawn:{huong:[-.75,.42,.5],nang:[1.12,.86,.64],troi:[.44,.50,.60],dat:[.33,.30,.28],vien:.7},
  dusk:{huong:[-.78,.36,.45],nang:[1.18,.74,.46],troi:[.38,.38,.50],dat:[.34,.26,.22],vien:.7},
  night:{huong:[-.45,.8,.35],nang:[.42,.55,.78],troi:[.20,.27,.40],dat:[.12,.14,.19],vien:1.1},
};
// Sắc trời phủ lên tranh vẽ, theo buổi trong ngày
export const TROI={day:[1,.99,.95],dawn:[1.03,.97,.91],dusk:[1.04,.93,.84],night:[.54,.65,.86]};
