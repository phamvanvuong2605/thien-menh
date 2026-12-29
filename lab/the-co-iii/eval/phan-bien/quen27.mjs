import { readFileSync } from 'node:fs';
const R='/home/user/thien-menh/lab/the-co-iii/';
const { so, dauNam, CAU_HOI } = await import(R+'engine/tay-linh.js'); const { chayNam, AI, NGUOI, Q } = await import(R+'engine/nguoi.js');
const G=Object.fromEntries(Object.entries(CAU_HOI).map(([k,c])=>[k,Object.keys(c.giai)])),LUAT=[];for(const lo of G.lo)for(const soi of G.soi)for(const thao of G.thao)LUAT.push({lo,soi,thao});
const gia=(nk)=>AI.reduce((g,a)=>g+NGUOI[a].lo(nk.at(-1).sau)+nk.reduce((x,z)=>x+NGUOI[a].lo(z.sau),0)/nk.length,0);
const mot=(mam,L)=>{const a=chayNam({s:dauNam(mam),mam,L,tuan:72,cach:'quen'});return (gia(a.nk.slice(0,36))+gia(a.nk.slice(36)))/2;};
const goc={...Q}; const D=[0,1,2].flatMap(i=>readFileSync(`th${i}.txt`,'utf8').trim().split('\n').map(JSON.parse)); const m=+process.argv[2];
for(let l=m;l<27;l+=3){Object.assign(Q,goc);const L=LUAT[l];const dg=()=>{let g=0;for(let i=1;i<=40;i++)g+=mot(i,L);return g/40;};let nhat={...Q},it=dg(),k=0;
 for(let v=0;v<900;v++){const thu={...nhat};for(const x of Object.keys(thu))if(so(v,1,k++)<0.35)thu[x]=Math.round(Math.max(0,Math.min(90,thu[x]+30*(so(v,2,k++)-0.5))));Object.assign(Q,thu);const g=dg();if(g<it){it=g;nhat=thu;}}
 Object.assign(Q,nhat);let h=0,c=0,n=0;for(let q=0;q<12;q++){h+=mot(40000+q*27+l,L);const r=D[q*27+l];if(r.L!==l)throw 1;c+=(r.dung[0]+r.dung[1])/2;n++;}console.log(l,(h/n).toFixed(1),(c/n).toFixed(1));}
