// Chọn khung tranh nhân vật từ các atlas sẵn có của Thiên Mệnh. Không vẽ lại nhân vật.
const A='/assets/';
const sets={
  traveler:{walk:A+'motion/teal-walk.webp',run:A+'motion/teal-run.webp',idle:A+'cinematic/teal-idle.webp',back:A+'cinematic/teal-back.webp',sit:A+'cinematic/teal-meditate.webp',
    base:A+'grove/teal.webp',combo:A+'grove/teal-combo.webp',defense:A+'grove/teal-defense.webp',follow:A+'grove/teal-follow.webp',polish:A+'grove/teal-polish.webp'},
  cultivator:{walk:A+'cultivator/teal-walk.webp',run:A+'cultivator/teal-run.webp',idle:A+'cultivator/teal-idle.webp',back:A+'cultivator/teal-back.webp',sit:A+'cultivator/teal-meditate.webp',
    base:A+'grove/teal-cultivator.webp',combo:A+'grove/teal-combo-cultivator.webp',defense:A+'grove/teal-defense-cultivator.webp',follow:A+'grove/teal-follow-cultivator.webp'},
  swordrobe:{world:A+'sword/teal-world.webp',combat:A+'sword/teal-combat.webp',motion:A+'sword/teal-motion.webp'}
};
export const heroUrls=[...new Set(Object.values(sets).flatMap(Object.values))];
const box=(url,i,w,h,cols,height)=>({url,cell:[i%cols*w,Math.floor(i/cols)*h,w,h],height});
const whole=(url,w,h,height)=>({url,cell:[0,0,w,h],height});
const strikes=[['base',1,'base',2,'follow',0],['combo',0,'combo',1,'follow',1],['combo',2,'combo',3,'follow',2]];
export function heroFrame(outfit,h,t,gait,engaged){
  const s=sets[outfit],rear=h.face.z<-.25&&Math.abs(h.face.z)>Math.abs(h.face.x)*.62,speed=h.speed??0,moving=speed>16;
  const parry=h.parryAt&&t-h.parryAt<.22,a=h.attack,k=a?(t<a.impact?0:t<a.impact+.12?1:2):0;
  if(outfit==='swordrobe'){
    const c=i=>box(s.combat,i,436,364,4,101),w=i=>box(s.world,i,436,364,3,99),m=i=>box(s.motion,i,436,364,3,99);
    if(h.mode==='down'||h.mode==='kneel')return w(8);if(h.mode==='stagger')return m(0);
    if(h.dash)return m(1);if(a)return c([[1,2,3],[4,5,6],[7,8,9]][a.index][k]);
    if(parry)return c(11);if(h.guarding)return c(0);
    if(moving){const f=Math.floor(gait/(Math.PI/2))%2;return h.running?(rear?m(4+f):w(5+f)):(rear?m(2+f):w(3+f));}
    return engaged&&!rear?c(0):w(rear?1:0);
  }
  const g=(name,i)=>box(s[name],i,280,364,4,106);
  if(h.mode==='down'){const left=h.until-t;if(s.polish)return box(s.polish,left>2.35?5:left>2.1?6:7,400,364,8,106);return g('defense',3);}
  if(h.mode==='kneel')return g('defense',3);if(h.mode==='stagger')return g('defense',2);
  if(h.dash)return g('defense',0);
  if(a){const r=strikes[a.index];return g(r[k*2],r[k*2+1]);}
  if(parry)return g('base',2);if(h.guarding)return g('defense',1);
  if(moving){const f=Math.floor(gait/(Math.PI*2)*8)%8;return box(h.running?s.run:s.walk,f+(rear?8:0),280,364,8,98);}
  if(engaged&&!rear)return g('base',0);
  return rear?whole(s.back,175,460,96):whole(s.idle,170,460,96);
}
