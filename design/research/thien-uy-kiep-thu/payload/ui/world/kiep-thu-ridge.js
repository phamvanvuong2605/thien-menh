/** Thiên Uy – palette-matched far valley with editable parallax occlusion.
 * Master image native dimensions 1672×941. The ridge silhouette anchors the
 * titan's feet behind the inhabited terrace, not on the playable paths.
 * Render offscreen into one same-size/dynamic-resolution layer; apply a bottom
 * alpha feather ONLY after drawing the distant creature and occlusion.
 * This module does not mutate gameplay, input, or saved data.
 */
const ridge=[
 [0,473],[42,461],[77,480],[108,475],[155,499],[181,553],
 [205,602],[229,582],[260,595],[274,572],[310,595],[338,602],
 [355,575],[375,587],[409,609],[431,605],[464,641],[492,650],
 [512,635],[542,608],[571,599],[588,570],[610,550],[634,557],
 [661,568],[684,594],[715,574],[746,572],[773,561],[800,525],
 [825,513],[862,520],[888,499],[916,522],[945,541],[967,563],
 [987,574],[1018,566],[1048,583],[1081,580],[1102,581],[1125,574],
 [1156,564],[1181,575],[1207,584],[1239,598],[1262,574],[1298,570],
 [1319,553],[1342,550],[1361,526],[1384,529],[1408,520],[1433,504],
 [1465,519],[1494,503],[1520,468],[1538,459],[1563,470],[1598,460],
 [1625,475],[1655,467],[1672,485]
];
const W=1672,H=941;
export const valleySize={width:W,height:H};

/** Build natural occlusion from the same painted ridge, in source coordinates. */
export function makeRidge(valley){
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const ctx=c.getContext('2d'); ctx.drawImage(valley,0,0,W,H);
 const mask=document.createElement('canvas'); mask.width=W;mask.height=H;
 const m=mask.getContext('2d'); m.filter='blur(4px)'; m.fillStyle='#fff';
 m.beginPath();m.moveTo(...ridge[0]);
 for(const [x,y] of ridge.slice(1))m.lineTo(x,y);
 m.lineTo(W,H);m.lineTo(0,H);m.closePath();m.fill();
 ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0);
 return c;
}

/** Creature drawn in these exact source-image coordinates:
 * world mountain valley at x≈870 and feet at y≈565, scale target visible h240–360.
 * Ridge bears the foreground occlusion; no artificial cutout horizon line.
 * Draw rear image, then independently posed creature, then returned ridge.
 */
export function drawDistanceComposition(ctx,valley,occluder,monster,{phase='day',weather='clear',time=0,wrap,creatureHeight=365,creatureX=870,creatureFoot=590,breath=1}={}){
 ctx.save();ctx.drawImage(valley,0,0,W,H);
 if(monster&&monster.naturalWidth){
  const h=creatureHeight*(1+.006*Math.sin(time*.55)*breath);
  const w=h*monster.naturalWidth/monster.naturalHeight;
  ctx.drawImage(monster,creatureX-w*.5,creatureFoot-h,w,h);
  // A lightly drifting atmospheric veil at the creature's feet. Subtlety is
  // intentional: even when the creature stops moving its scale still reads.
  const m=ctx.createLinearGradient(0,creatureFoot-80,0,creatureFoot+8);
  m.addColorStop(0,'rgba(170,190,181,0)');m.addColorStop(.67,'rgba(170,190,181,0.13)');m.addColorStop(1,'rgba(170,190,181,0)');
  ctx.fillStyle=m;ctx.fillRect(creatureX-w*.65,creatureFoot-80,w*1.3,88);
 }
 if(occluder)ctx.drawImage(occluder,0,0,W,H);
 // Match main scene climate. Night tint is visually checked at game scale by builder.
 if(phase==='night'){
  ctx.fillStyle='rgba(17,36,72,.55)';ctx.fillRect(0,0,W,H);
 }else if(phase==='dusk'){
  ctx.fillStyle='rgba(131,80,52,.12)';ctx.fillRect(0,0,W,H);
 }else if(phase==='dawn'){
  ctx.fillStyle='rgba(255,198,136,.08)';ctx.fillRect(0,0,W,H);
 }
 if(weather!=='clear'){
  const a=weather==='fog'?.19:weather==='rain'?.12:.07;
  ctx.fillStyle=`rgba(145,164,165,${a})`;ctx.fillRect(0,0,W,H);
 }
 ctx.restore();
}

/** Native scene integration helper: camera's projected x gives parallax. Keep
 * real village props and actors drawn AFTER this layer; never replace them.
 * Source aspect is preserved, with no fixed panorama stretch.
 */
let transferCanvas;
export function drawValleyPlate(ctx,layer,width,height,camera,{zoom=1,ratio=1,cover=.44,feather=.22}={}){
 const topH=Math.ceil(height*cover);
 const c=transferCanvas??=document.createElement('canvas');
 const pw=Math.ceil(width*ratio),ph=Math.ceil(topH*ratio);
 if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph;}
 const d=c.getContext('2d');d.setTransform(ratio,0,0,ratio,0,0);d.clearRect(0,0,width,topH);d.globalCompositeOperation='source-over';
 const imgW=Math.max(width*1.15,topH*2.15),imgH=imgW*H/W;
 // Clip to central valley; 22% parallax maintains a sense of persistent distance.
 const offset=Math.max(-width*.055,Math.min(width*.055,-camera.x*.15*zoom));
 d.drawImage(layer,(width-imgW)*.5+offset,-imgH*.19,imgW,imgH);
 const g=d.createLinearGradient(0,topH*(1-feather),0,topH);
 g.addColorStop(0,'#ffffffff');g.addColorStop(1,'#ffffff00');
 d.globalCompositeOperation='destination-in';d.fillStyle=g;d.fillRect(0,0,width,topH);
 ctx.drawImage(c,0,0,width,topH);
}
