// Ghép cảnh Vách Thợ: lớp tĩnh + lớp động + nhân vật + Hồi Điểu. Dùng chung cho Lab 01, 03, 06.
// Mọi phần tử sống có công tắc riêng (opts.live) để đo xem phần tử nào làm cảnh rối mắt.
import {buildScene,frameCamera,applyLayer,lightAt,drawLayers,drawFog,drawShaft,makeDust,drawDust,makeDrips,drawDrips,makeGrass,drawGrass,makeRope,drawScaffold,drawGrade,drawStone,PLACES,WORLD} from './scene.js';
import {makeThachTam,poseThachTam,drawThachTam,makeLacNhi,poseLacNhi,drawLacNhi,makeBirds,stepBirds,drawBirds,TT_CYCLE} from './rig.js';

export const LIVE_KEYS=['fog','shaft','dust','water','grass','rope','birds','thachTam','lacNhi','stones'];
export function createVachTho({seed=7}={}){
  const scene=buildScene({seed});
  const S={scene,dust:makeDust(110),drips:makeDrips(),grass:makeGrass(),rope:makeRope(),
    tt:makeThachTam({refined:true}),ln:makeLacNhi(),birds:makeBirds(4),stoneFx:{},cracks:new Set(),ttKick:0,hooks:{}};
  // Hồi Điểu bị hút về phiến đang ấm (nếu có), không thì về cột sáng
  S.attract={x:1000,y:760};
  S.render=function(ctx,viewW,viewH,t,dt,o={}){
    const live=o.live||{},on=k=>live[k]!==false;
    const min=o.minute??(840+Math.min(270,t*1.2));
    const L=lightAt(min);
    const cam=frameCamera(viewW,viewH,{focusX:o.focusX??1060,mode:o.mode||'auto'});
    if(o.camOffset){cam.cx+=o.camOffset.x||0;cam.cy+=o.camOffset.y||0;}
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,viewW,viewH);
    const layerOn=id=>!(o.hideLayers&&o.hideLayers.includes(id));
    // nền và lớp xa
    for(const l of scene.layers){if(l.front||!layerOn(l.id))continue;if(l.id==='L3_santho'){
        // sương đáy dâng giữa lớp xa và sân
        if(on('fog'))drawFog(ctx,scene,cam,viewW,viewH,t,{alpha:L.fogAlpha,band:1220,p:.5,speed:5,scale:2.2,layer:0});
      }
      applyLayer(ctx,cam,l.p,viewW,viewH);ctx.drawImage(l.canvas,0,0,l.canvas.width*l.scale,l.canvas.height*l.scale);}
    // sân: giàn, đá, nước, cỏ
    if(on('rope'))drawScaffold(ctx,cam,viewW,viewH,S.rope,t,dt,L.wind,S.ttKick);else drawScaffold(ctx,cam,viewW,viewH,S.rope,0,0,.5,0);
    S.ttKick=Math.max(0,S.ttKick-dt*4);
    applyLayer(ctx,cam,1,viewW,viewH);
    for(const [id,s] of Object.entries(PLACES.stones)){
      const fx=S.stoneFx[id]||{};drawStone(ctx,s,{hi:fx.hi||0,warm:on('stones')?(fx.warm||0)+(id==='VT1'?.08+.06*Math.sin(t*.4):0):0,crack:S.cracks.has(id),seed:id.length*13+id.charCodeAt(2)});
    }
    if(on('water'))drawDrips(ctx,cam,viewW,viewH,S.drips,t,S.hooks.drip);
    // nhân vật
    applyLayer(ctx,cam,1,viewW,viewH);
    // đá Lạc Nhi ngồi
    ctx.fillStyle='#262f31';ctx.beginPath();ctx.moveTo(650,1262);ctx.quadraticCurveTo(655,1215,700,1218);ctx.quadraticCurveTo(735,1222,738,1262);ctx.fill();
    ctx.fillStyle='rgba(217,212,199,.12)';ctx.fillRect(660,1219,70,2);
    const ttT=on('thachTam')?t:2.5+.001,lnT=on('lacNhi')?t:1;
    const P=poseThachTam(S.tt,(S.ttT!==undefined&&on('thachTam'))?(S.ttT<7.4?S.ttT:S.ttT>S.ttLen-.4?7.64-(S.ttLen-S.ttT)*.6:7.4-.05*Math.sin(S.ttT*1.7)):ttT+(o.ttPhase||0),on('thachTam')?dt:0,{wind:L.wind-.3});if(o.ttDraw)o.ttDraw(ctx,L);else if(!o.hideTT)drawThachTam(ctx,S.tt,P,{rim:L.t>.6?'rgba(226,170,96,.7)':'rgba(227,205,150,.6)'});
    const N=poseLacNhi(S.ln,lnT,on('lacNhi')?dt:0,{wind:L.wind-.3,events:S.lnEvents||[]});S.lnEvents=[];drawLacNhi(ctx,S.ln,N);
    if(on('grass'))drawGrass(ctx,cam,viewW,viewH,S.grass,t,L.wind);else drawGrass(ctx,cam,viewW,viewH,S.grass,0,.4);
    if(on('shaft'))drawShaft(ctx,cam,viewW,viewH,L,t);
    if(on('dust'))drawDust(ctx,cam,viewW,viewH,L,S.dust,t,S.dustBoost||0);
    S.dustBoost=Math.max(0,(S.dustBoost||0)-dt*.8);
    if(o.underlay){applyLayer(ctx,cam,1,viewW,viewH);o.underlay(ctx,cam);}
    if(o.overlay){applyLayer(ctx,cam,1,viewW,viewH);o.overlay(ctx,cam);}
    if(on('birds')){applyLayer(ctx,cam,1,viewW,viewH);stepBirds(S.birds,dt,S.attract,S.hooks.bird);drawBirds(ctx,S.birds);}
    // sương gần, tiền cảnh
    if(on('fog'))drawFog(ctx,scene,cam,viewW,viewH,t,{alpha:L.fogAlpha*.45,band:1300,p:1.1,speed:9,scale:1.4,layer:1});
    if(layerOn('L5_tiencanh'))drawLayers(ctx,scene,cam,viewW,viewH,{front:true});
    drawGrade(ctx,viewW,viewH,L);
    S.cam=cam;S.L=L;S.pose={tt:P,ln:N};S.vw=viewW;S.vh=viewH;
    return {cam,L,P,N};
  };
  // từ toạ độ màn hình về thế giới (lớp p=1)
  S.toWorld=(sx,sy)=>{const c=S.cam,{W,H}=WORLD;return {x:(sx-S.vw/2)/c.zoom+c.cx,y:(sy-S.vh/2)/c.zoom+c.cy};};
  return S;
}
export {PLACES,WORLD,TT_CYCLE};
