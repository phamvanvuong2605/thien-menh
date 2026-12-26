// Mã GLSL dùng chung: ánh sáng, bóng, sương, mây, trời. Mọi vật trong cảnh đi qua cùng một bộ luật này.
import {MAY} from '../../game/dia-hinh.js';
export const CHUNG=/* glsl */`
precision highp float;precision highp int;precision highp sampler2D;
uniform float uTime;uniform vec3 uCam,uSun,uSunCol,uAmbUp,uAmbDn;uniform sampler2D uNoise;
uniform vec4 uTear[3];uniform vec3 uFogLo,uFogHi,uCeil,uSkyA,uSkyB;uniform vec4 uFogP;uniform vec4 uWind;uniform float uKhi;
const float MD=${MAY.duoi.toFixed(1)},MT=${MAY.tren.toFixed(1)};
vec4 nz(vec2 p){return texture(uNoise,p);}
float sat(float v){return clamp(v,0.,1.);}
// phần hở của tầng mây tại một điểm (0 kín, 1 hở)
float rach(vec2 p){float o=0.;for(int i=0;i<3;i++){vec4 t=uTear[i];if(t.w<=0.)continue;float d=length(p-t.xy)+(nz(p*.012).r-.5)*t.z*.9;o=max(o,t.w*(1.-smoothstep(t.z*.45,t.z,d)));}return o;}
vec3 troi(vec3 d){
  float h=d.y;float s=max(dot(d,uSun),0.);
  vec3 c=mix(uSkyB,uSkyA,pow(sat(h*1.15+.02),.55));
  c+=uSunCol*(.24*pow(s,5.)+.55*pow(s,60.))+vec3(1.,.93,.8)*3.2*smoothstep(.9992,.9996,s);
  // núi xa: các lớp mực loãng dần
  float az=atan(d.z,d.x);
  for(int i=0;i<4;i++){float f=float(i);vec2 q=vec2(az*(.42+f*.17)+f*3.1,f*.37+.13);float m=nz(q*vec2(.55,1.)).r*.6+nz(q*vec2(2.1,1.)).g*.3+nz(q*vec2(7.,1.)).b*.1;
    float y=.005+(m-.32)*(.21-f*.034)-f*.006;float e=smoothstep(y+.0035,y-.0035,h);
    vec3 mc=mix(uSkyB*1.02,uAmbDn*vec3(.55,.66,.86),.20+.13*f);mc=mix(mc,uSkyB*1.05,smoothstep(y,-.06,h)*.9);c=mix(c,mc,e*(.62));}
  float ci=nz(vec2(d.x,d.z)/(h+.22)*.16+uTime*.0006).g*nz(vec2(d.x,d.z)/(h+.22)*.05).r;c=mix(c,uSunCol*.55+uSkyB*.7,smoothstep(.24,.5,ci)*smoothstep(.03,.3,h)*.5);
  return c;}
float expInt(float y0,float y1,float H){float a=exp(-max(y0,-40.)/H),b=exp(-max(y1,-40.)/H),d=y1-y0;return abs(d)<.5?a:H*(a-b)/d;}
float mayCao(vec2 p){vec2 w=vec2(uTime*.0009,uTime*.0004);float a=nz(p*.0021+w).r,b=nz(p*.0074-w*1.7).g,c=nz(p*.021+w*2.).b;return MT-16.+34.*a*a*1.25+9.*b+2.6*c-46.*rach(p);}
// màu tán xạ và độ trong từ mắt tới điểm p
vec4 suong(vec3 ro,vec3 p){
  vec3 v=p-ro;float L=length(v)+1e-3;vec3 d=v/L;
  float lo=uFogP.x*expInt(ro.y,p.y,uFogP.y)*L;                       // sương đáy vực
  float y0=min(ro.y,p.y),y1=max(ro.y,p.y);float hi=max(0.,y1-MD);
  lo+=uFogP.z*L;
  float s=max(dot(d,uSun),0.);float ym=mix(ro.y,p.y,.6);float up=smoothstep(MD-8.,MT+10.,ym);
  vec3 a=mix(uFogLo,uCeil*.94,smoothstep(0.,MD,ym));vec3 b=uFogHi+uSunCol*(.3*pow(s,4.)+.16*pow(s,24.));
  // ánh sáng rơi qua chỗ mây rách
  float r=0.;for(int i=0;i<3;i++){vec4 t=uTear[i];if(t.w<=0.)continue;vec2 q=ro.xz-t.xy,e=d.xz;float k=dot(e,e);float tt=k>1e-4?clamp(-dot(q,e)/k,0.,L):0.;
    vec3 at=ro+d*tt;vec2 c=t.xy-uSun.xz/max(uSun.y,.2)*(MD-at.y);float w=length(at.xz-c)/t.z;r+=t.w*exp(-w*w*2.6)*sat(L/70.)*(.35+.65*sat((at.y+30.)/90.));}
  a+=uSunCol*r*.34;
  return vec4(mix(a,b,up),exp(-lo));}
// xuyên tầng mây: trả màu mây và độ trong
vec4 tangMay(vec3 ro,vec3 d,float L){
  vec3 col=vec3(0.);float T=1.;
  if(ro.y<MD+6.){ // nhìn từ dưới lên
    if(d.y>.004){float t=(MD-ro.y)/d.y;if(t<L&&t>0.){vec2 q=ro.xz+d.xz*t;float n=nz(q*.0031+uTime*.0011).r*.62+nz(q*.0105-uTime*.0016).g*.28+nz(q*.034).b*.14;
      float r=rach(q);float a=sat((L-t)*d.y/7.);float vien=r*(1.-r)*4.;
      vec3 c=uCeil*(.66+.62*smoothstep(.26,.74,n));c+=uSunCol*vien*(.8+.6*n);
      float bong=0.;for(int i=0;i<3;i++){vec4 u=uTear[i];if(u.w>0.)bong+=u.w*exp(-pow(length(q-u.xy)/(u.z*2.6),2.));}c+=uSunCol*bong*.32;
      T=mix(1.,r,a);col=c*(1.-T);}}
    return vec4(col,T);}
  // nhìn từ trên hoặc trong mây: dò mặt mây
  float t=0.,chan=smoothstep(.004,-.035,d.y);if(ro.y>MT+24.){if(d.y>-.001)return vec4(0.,0.,0.,1.);t=(MT+24.-ro.y)/d.y;if(t>L+12.)return vec4(0.,0.,0.,1.);}
  if(ro.y<mayCao(ro.xz)&&ro.y>MD-4.){float dd=sat((mayCao(ro.xz)-ro.y)/9.);float e=exp(-min(L,60.)*.09*dd);vec3 c=mix(uCeil*1.05,uFogHi*1.05,smoothstep(MD,MT,ro.y));return vec4(c*(1.-e),e);}
  float st=2.5;bool h=false;float pt=t;
  for(int i=0;i<46;i++){vec3 p=ro+d*t;float g=p.y-mayCao(p.xz);if(g<0.){h=true;break;}if(p.y<MD-6.||t>L+12.||t>1500.)break;pt=t;st=max(1.6,g*.72)+t*.004;t+=st;}
  if(!h){if(d.y<-.001&&(t>1400.||L>1400.)){float k=chan;vec3 f=uFogHi+uSunCol*.3*pow(max(dot(d,uSun),0.),4.);return vec4(f*k,1.-k);}return vec4(0.,0.,0.,1.);}
  for(int i=0;i<5;i++){float m=(t+pt)*.5;vec3 p=ro+d*m;if(p.y<mayCao(p.xz))t=m;else pt=m;}
  vec3 p=ro+d*t;float e=5.+t*.02;float g=mayCao(p.xz);vec3 n=normalize(vec3(mayCao(p.xz-vec2(e,0.))-mayCao(p.xz+vec2(e,0.)),2.*e,mayCao(p.xz-vec2(0.,e))-mayCao(p.xz+vec2(0.,e))));
  float l=sat(dot(n,uSun)*.62+.38);float dl=sat((g-(MT-14.))/30.);
  vec3 c=mix(uAmbDn*vec3(1.02,1.04,1.22),uAmbUp*1.12+uSunCol*.62,smoothstep(.16,.86,l*(.55+.6*dl)));
  c=mix(c,uFogHi+uSunCol*.3*pow(max(dot(d,uSun),0.),4.),1.-exp(-t*.0017));
  float a=sat((L-t)/9.);a=a*a*(3.-2.*a);a*=mix(1.,chan,smoothstep(700.,1300.,t));return vec4(c*a,1.-a);}
vec3 apSuong(vec3 c,vec3 ro,vec3 p){vec3 v=p-ro;float L=length(v);vec4 f=suong(ro,p);c=c*f.a+f.rgb*(1.-f.a);vec4 m=tangMay(ro,v/max(L,1e-3),L);return c*m.a+m.rgb;}
`;
export const BONG=/* glsl */`
uniform sampler2D uShN,uShF;uniform mat4 uShNM,uShFM;
float sh1(sampler2D t,vec3 q,float bias,float tx){float o=0.;for(int i=0;i<4;i++){vec2 e=(vec2(i&1,i>>1)-.5)*tx*1.6;o+=step(q.z-bias,texture(t,q.xy+e).r);}return o*.25;}
float bong(vec3 p,vec3 n){
  vec4 a=uShNM*vec4(p+n*.05,1.);vec3 q=a.xyz*.5+.5;vec4 b=uShFM*vec4(p+n*1.2,1.);vec3 r=b.xyz*.5+.5;
  float f=(all(greaterThan(r.xy,vec2(.01)))&&all(lessThan(r.xy,vec2(.99)))&&r.z<1.)?sh1(uShF,r,.0016,1./1024.):1.;
  float e=max(abs(q.x-.5),abs(q.y-.5));if(e>.495||q.z>1.)return f;
  float nn=sh1(uShN,q,.0011,1./2048.);return min(nn,mix(1.,f,smoothstep(.42,.49,e)));}
`;
export const SANG=/* glsl */`
// Tô kiểu lụa: ba mảng sáng tối, mép mảng run theo thớ cọ.
vec3 to(vec3 alb,vec3 n,vec3 p,float ao,float brush){
  float up=smoothstep(MD-20.,MT,p.y);float r=rach(p.xz+uSun.xz/max(uSun.y,.2)*max(0.,MD-p.y));
  float key=mix(.30+.95*r,1.,up);                        // dưới mây chỉ còn sáng tản
  float s=bong(p,n);float nl=dot(n,uSun)*.5+.5;float b=(brush-.5)*.24;
  float lit=smoothstep(.40,.62,nl+b)*.62+smoothstep(.72,.94,nl+b)*.38;lit*=mix(.38,1.,s);
  float h=n.y*.5+.5;vec3 amb=mix(uAmbDn,uAmbUp,h+b*.6)*mix(.92,1.,up);
  vec3 c=alb*(amb*ao+uSunCol*lit*key*mix(.6,1.,ao));
  float l=dot(c,vec3(.3,.6,.1));return mix(c,l*vec3(.86,.98,1.1),.14*(1.-lit)*(1.-.4*up));}
`;
export const DAU=/* glsl */`layout(location=0) out vec4 oCol;layout(location=1) out vec4 oNor;
void ra(vec3 c,vec3 n,float ink){oCol=vec4(c,1.);oNor=vec4(n*.5+.5,ink);}
`;
