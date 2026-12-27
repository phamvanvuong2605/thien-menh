// Trúc thử kiếm: một thân trúc tách từ tranh gốc của làng, chém thì đứt theo đường kiếm, khúc trên đổ xuống đất. Đơn vị Canvas, y hướng lên. Phần tính không chạm DOM.
export const TI=.345,CAO=112,BE=6.6;      // tỉ lệ tranh → Canvas, chiều cao thân kể cả ngọn, bề ngang thân
const NANG=530,MOC=.55,CHO=1.5;             // trọng lực, thời gian mọc lại, thời gian nghỉ trước khi mọc
// nhát 1 đâm rung thân, nhát 2 hất ngược lên cắt ngang tầm ngực, nhát 3 bổ xuống cắt sát gối: [cao, độ dốc vết cắt, âm là vết đi lên]
export const NHAT=[null,[56,-.62],[27,.78]];
export class TrucThu{
  constructor(x,z,huong=1){this.x=x;this.z=z;this.huong=huong;this.moi();}
  moi(){this.dinh=CAO;this.doc=0;this.khuc=[];this.dam=[];this.vun=[];this.lac=null;this.tg=0;this.nghi=null;this.lon=0;this.sang=null;}
  get dung(){return this.lon>=1&&this.dinh>40;}
  // d: nhát thứ mấy. Trả true nếu trúng thân.
  trung(d,cao=40){if(this.lon<1)return false;const n=NHAT[d];this.lac={t:0,k:d===0?3.4:1.8};this.nghi=0;
    if(!n){if(this.dinh>cao)this.dam.push(cao);this.no(cao,5,1);return true;}
    const [h,doc]=n;if(this.dinh<=h+6)return false;const dai=this.dinh-h;
    // khúc trên: một thanh cứng, trọng tâm ở giữa, đáy trượt theo mặt cắt ra xa người chém
    this.khuc.push({y0:h,y1:this.dinh,d0:doc,d1:this.doc,cx:0,cy:h+dai/2,q:0,vx:this.huong*(d===2?64:46),vy:-6,w:this.huong*(d===2?2.5:1.5),t:0,dai});
    this.dinh=h;this.doc=doc;this.dam=this.dam.filter(v=>v<h-3);this.sang={t:0,h,doc};this.no(h,d===2?14:9,d===2?1.5:1.15);return true;}
  no(h,n,k){for(let i=0;i<n;i++){const a=(i*2.399)%6.283,v=(38+((i*37)%60))*k;this.vun.push({x:0,y:h,vx:Math.cos(a)*v*.7+this.huong*34*k,vy:Math.abs(Math.sin(a))*v+30,q:a,w:(i%2?1:-1)*(6+i%5*3),t:0,la:i%3===0,s:.7+(i*13%10)/14});}}
  buoc(dt){this.tg+=dt;if(this.lon<1)this.lon=Math.min(1,this.lon+dt/MOC);
    if(this.lac&&(this.lac.t+=dt)>1.1)this.lac=null;if(this.sang&&(this.sang.t+=dt)>.13)this.sang=null;
    if(this.nghi!==null){this.nghi+=dt;if(this.nghi>CHO*(this.khuc.length?1:2)&&(this.khuc.length||this.dam.length)&&this.khuc.every(k=>k.t>CHO))this.moi();}
    for(const v of this.vun){v.t+=dt;if(v.y>0||v.vy>0){v.vy-=NANG*(v.la?.22:.8)*dt;if(v.la)v.vy=Math.max(v.vy,-26);v.x+=v.vx*dt;v.y=Math.max(0,v.y+v.vy*dt);v.vx*=Math.exp(-2.2*dt);v.q+=v.w*dt;if(v.y===0)v.vy=0;}}this.vun=this.vun.filter(v=>v.t<1.5);
    for(const k of this.khuc){k.t+=dt;const n=Math.max(1,Math.ceil(dt/.003)),h=dt/n,I=k.dai*k.dai/12;
      for(let i=0;i<n;i++){k.vy-=NANG*h;const s=Math.sin(k.q),c=Math.cos(k.q);
        for(const e of [-.5,.5]){const rx=s*k.dai*e,ry=c*k.dai*e,y=k.cy+ry-BE*.42*Math.abs(s);if(y<0){const vy=k.vy-k.w*rx,vx=k.vx+k.w*ry,N=Math.max(0,-y*5200-vy*46);const F=-Math.max(-N*.5,Math.min(N*.5,vx*24));k.vy+=N*h;k.vx+=F*h;k.w+=(-rx*N+ry*F)/I*h;}}
        if(k.cy<k.dai*.3){k.w*=Math.exp(-3*h);k.vx*=Math.exp(-3*h);}
        k.cx+=k.vx*h;k.cy+=k.vy*h;k.q+=k.w*h;}}}
  // Vẽ quanh gốc thân (0,0), y Canvas hướng xuống. nen: đã tô sắc trời.
  ve(c,anh,toi=1){const w=anh.width*TI,H=anh.height*TI,lon=1-(1-this.lon)**3,B=BE/2+1;
    const manh=(y0,y1,d0,d1)=>{const s=this.huong;c.beginPath();c.moveTo(-w,-y1-d1*B*(s>0?1:-1));c.lineTo(-B,-y1-d1*B*s);c.lineTo(B,-y1+d1*B*s);c.lineTo(w,-y1+d1*B*s);c.lineTo(w,-y0+d0*B*s);c.lineTo(B,-y0+d0*B*s);c.lineTo(-B,-y0-d0*B*s);c.lineTo(-w,-y0-d0*B*s);c.closePath();c.clip();c.drawImage(anh,-w/2,-H,w,H);};
    const l=this.lac,lac=l?l.k*Math.exp(-5.5*l.t)*Math.sin(l.t*34)*this.huong:0;
    c.save();c.transform(1,0,-(lac/CAO)-.004*Math.sin(this.tg*1.3),lon,0,0);c.save();manh(-4,this.dinh>=CAO?H+4:this.dinh,0,this.doc);c.restore();
    for(const h of this.dam){c.fillStyle='#17230f';c.globalAlpha=.75*toi;c.beginPath();c.ellipse(-this.huong*.4,-h,1.5,.55,0,0,6.3);c.fill();c.globalAlpha=1;}
    if(this.dinh<CAO){const q=Math.atan(this.doc)*this.huong;c.translate(0,-this.dinh);c.rotate(q);c.fillStyle='#7f9a4c';c.beginPath();c.ellipse(0,0,BE/2/Math.cos(q)+.1,1.9,0,0,6.3);c.fill();c.fillStyle='#dfe3b4';c.beginPath();c.ellipse(0,.05,BE/2/Math.cos(q)-.55,1.35,0,0,6.3);c.fill();c.fillStyle='#8d9a62';c.beginPath();c.ellipse(.2,.15,BE/2/Math.cos(q)-1.7,.72,0,0,6.3);c.fill();}
    c.restore();
    for(const k of this.khuc){c.save();c.globalAlpha=Math.max(0,Math.min(1,(CHO+.1-k.t)/.4));c.translate(k.cx,-k.cy);c.rotate(k.q);c.translate(0,k.y0+k.dai/2);manh(k.y0,k.y1>=CAO?H+4:k.y1,k.d0,k.d1);c.restore();}
    for(const v of this.vun){c.save();c.globalAlpha=Math.min(1,(1.5-v.t)/.5);c.translate(v.x,-v.y);c.rotate(v.q);if(v.la){c.fillStyle='#8fb53a';c.beginPath();c.ellipse(0,0,3.1*v.s,.95*v.s*(.4+.6*Math.abs(Math.cos(v.q*1.3))),0,0,6.3);c.fill();}else{c.fillStyle=v.w>0?'#d9dfa6':'#6f8f35';c.fillRect(-1.3*v.s,-.45*v.s,2.6*v.s,.9*v.s);}c.restore();}
    if(this.sang){const u=this.sang.t/.13,q=Math.atan(this.sang.doc)*this.huong,r=10+9*u;c.save();c.translate(0,-this.sang.h);c.rotate(q);c.globalAlpha=(1-u)**1.5;c.fillStyle='#fffdf0';c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-2.1*(1-u),r,0);c.quadraticCurveTo(0,2.1*(1-u),-r,0);c.fill();c.restore();}
    c.globalAlpha=1;}
}
