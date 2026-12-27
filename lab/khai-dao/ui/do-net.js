// Giữ khung hình mượt bằng độ nét. Không biết gì về màn hình: nhận thời gian từng khung, trả về tỉ lệ nét 0,5 tới 1.
// Cứ 90 khung lấy một trung vị. Chậm thì thử hạ hai nấc; hạ mà không nhanh hơn (màn hình 30 Hz) thì trả lại và thôi thử ở mức ấy.
// Đủ nhanh một lúc thì nâng thử; nâng mà chậm đi thì lùi lại, ba lần như vậy thì nghỉ rất lâu, để hình không nhấp nháy.
export function taoDoNet(){
  let ds=[],tl=1,thu=null,len=null,on=0,hong=0,nghi=0,vo=0,nen=1;
  const xet=m=>{
    if(thu){if(m<=thu.m*.93)thu=null;else if(thu.lan<2&&tl>.5){thu.lan++;tl=Math.max(.5,tl*.8);return;}else{tl=thu.t;vo=m;thu=null;return;}}
    if(len){const l=len;len=null;if(m>l.m*1.1){tl=l.t;hong++;on=0;return;}}
    nen=Math.min(nen,m);if(hong>=3&&++nghi>240){hong=2;nghi=0;}
    if(m>.0215&&tl>.5&&m>vo*1.15){on=0;thu={m,t:tl,lan:1};tl=Math.max(.5,tl*.8);return;}
    if(tl<1&&hong<3&&(m<.0178||m<=nen*1.08)){if(++on>=4*(1+3*hong)){on=0;len={m,t:tl};tl=Math.min(1,tl*1.13);}}else on=0;
  };
  return {get tyLe(){return tl;},them(dt){ds.push(dt);if(ds.length<90)return;ds.sort((a,b)=>a-b);const m=ds[45];ds=[];xet(m);}};
}
// Số điểm ảnh thật: trần đặt trước, tỉ lệ nét nhân sau, để hạ một nấc thì luôn thật sự nhẹ hơn
export function coAnh(rong,cao,mat,tyLe,toiDa=1920*1080){const d=Math.min(mat||1,2),k=Math.min(d,Math.sqrt(toiDa/Math.max(1,rong*cao)))*tyLe;return [Math.max(2,Math.round(rong*k)),Math.max(2,Math.round(cao*k))];}
