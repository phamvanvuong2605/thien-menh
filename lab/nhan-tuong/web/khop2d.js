// Phép 2D dùng chung cho mọi bức tranh có khớp: chiếu, nối đoạn, xoay quanh khớp, lò xo mềm cho vải và tóc.
export const PX=96/460;                    // một pixel tranh đứng = PX đơn vị Canvas của game (người cao 96, đúng cỡ hiện tại)
export const S=250,NGANG=.535;
export const kep=(v,a,b)=>Math.max(a,Math.min(b,v)),tron=(a,b,u)=>a+(b-a)*u,muot=(a,b,x)=>{x=kep((x-a)/(b-a),0,1);return x*x*(3-2*x);};
export const cong=(a,b)=>[a[0]+b[0],a[1]+b[1]],tru=(a,b)=>[a[0]-b[0],a[1]-b[1]],ap=(m,p)=>[m[0]*p[0]+m[1]*p[1]+m[4],m[2]*p[0]+m[3]*p[1]+m[5]];
export const DONVI=[1,0,0,1,0,0];
export async function taiTranh(url){const j=await fetch(url+'.json').then(r=>r.json()),im=new Image();im.src=url+'.webp';await im.decode();return {j,im};}
// biến đổi 2D đưa đoạn a→b về a2→b2, co giãn dọc theo đoạn, giữ bề ngang
export function doan(a,b,a2,b2,m0=.6,m1=1.22){const ux=b[0]-a[0],uy=b[1]-a[1],l=Math.hypot(ux,uy)||1,vx=b2[0]-a2[0],vy=b2[1]-a2[1],m=Math.hypot(vx,vy)||1,k=kep(m/l,m0,m1),cx=ux/l,cy=uy/l,dx=vx/m,dy=vy/m;
  const A=dx*k*cx+dy*cy,B=dx*k*cy-dy*cx,C=dy*k*cx-dx*cy,D=dy*k*cy+dx*cx;return [A,B,C,D,a2[0]-A*a[0]-B*a[1],a2[1]-C*a[0]-D*a[1]];}
export const quanh=(o,g,o2,sx=1,sy=1)=>{const c=Math.cos(g),s=Math.sin(g),A=c*sx,B=-s*sy,C=s*sx,D=c*sy;return [A,B,C,D,o2[0]-A*o[0]-B*o[1],o2[1]-C*o[0]-D*o[1]];};
export const xoay2=(v,g)=>{const c=Math.cos(g),s=Math.sin(g);return [v[0]*c-v[1]*s,v[0]*s+v[1]*c];};
// Khớp gối hoặc khuỷu của hai đoạn dài A, B nối từ p tới q; chieu=±1 chọn phía gập. Với quá tầm thì duỗi thẳng.
export function gap(p,q,A,B,chieu){const dx=q[0]-p[0],dy=q[1]-p[1],d=Math.hypot(dx,dy)||1,t=Math.min(d,(A+B)*.999),c=(A*A+t*t-B*B)/(2*A*t),s=Math.sqrt(Math.max(0,1-c*c))*chieu,ux=dx/d,uy=dy/d,k=A*(d>A+B?d/(A+B):1);return [p[0]+k*(c*ux-s*uy),p[1]+k*(c*uy+s*ux)];}
// Lớp lưới sống: đỉnh gốc V0 theo thước tranh đứng, bộ đệm lò xo
export function lopSong(l,k=1){const n=l.mem.length;return {...l,n,V0:Float32Array.from(l.V,v=>v*k),P:new Float32Array(n*2),D:new Float32Array(n*2),E:new Float32Array(n*2),U:new Float32Array(n*2),dau:true};}
// Lò xo của một đỉnh mềm. c: {tg, wx, uy, bien (biên độ phất), nhip, h (dt)}; X, Y là vị trí theo xương.
export function loXo(l,i,X,Y,x,y,c){const s=l.mem[i],o=i*2,{D,E,U,P}=l;
  if(s<=.004){P[o]=X;P[o+1]=Y;return;}
  if(l.dau){E[o]=E[o+1]=U[o]=U[o+1]=0;}else{const vx=(X-D[o])*.55+c.wx*.16,vy=(Y-D[o+1])*.5+c.uy*.06;E[o]-=kep(vx,-22,22)*s*.62;E[o+1]-=kep(vy,-14,14)*s*.45;}
  const om=tron(17,6.5,s),g=s*c.bien,pha=c.tg*c.nhip-y*.021+x*.027,fx=g*Math.sin(pha)*om*om*.9+g*Math.sin(pha*1.83+x*.05)*om*om*.35;
  for(let k=0,m=Math.max(1,Math.round(c.h/.0085)),e=c.h/m;k<m;k++){U[o]+=(-om*om*E[o]-2*.42*om*U[o]+fx)*e;U[o+1]+=(-om*om*1.4*E[o+1]-2*.55*om*U[o+1]+fx*(c.doc??0))*e;E[o]+=U[o]*e;E[o+1]+=U[o+1]*e;}
  const gh=c.gh??46;E[o]=kep(E[o],-gh,gh);E[o+1]=kep(E[o+1],-22,22);D[o]=X;D[o+1]=Y;P[o]=X+E[o];P[o+1]=Y+E[o+1]-Math.abs(E[o])*.16*s;}
// Đặt cả lớp theo ma trận khớp M (số khớp = l.nb), rồi cho vải mềm đuổi theo
export function datLop(l,M,c){const {V0,W,nb}=l;for(let i=0;i<l.n;i++){const x=V0[i*2],y=V0[i*2+1];let X=0,Y=0;for(let b=0;b<nb;b++){const w=W[i*nb+b];if(w){const m=M[b];X+=w*(m[0]*x+m[1]*y+m[4]);Y+=w*(m[2]*x+m[3]*y+m[5]);}}loXo(l,i,X,Y,x,y,c);}l.dau=false;}
