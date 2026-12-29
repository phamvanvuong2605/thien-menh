const R='/home/user/thien-menh/lab/the-co-iii/';
const { dauNam, LUAT_GOC } = await import(R+'engine/tay-linh.js'); const { chayNam, AI, NGUOI, tinVao } = await import(R+'engine/nguoi.js');
const gia=(nk)=>AI.reduce((g,a)=>g+NGUOI[a].lo(nk.at(-1).sau)+nk.reduce((x,z)=>x+NGUOI[a].lo(z.sau),0)/nk.length,0);
const d=[],A=[],B=[];for(let m=60001;m<=60120;m++){const s=dauNam(m),f=(o)=>{const a=chayNam({s,mam:m,tuan:72,...o});return (gia(a.nk.slice(0,36))+gia(a.nk.slice(36)))/2;};const q=f({cach:'quen'}),n=f({tin:Object.fromEntries(AI.map(a=>[a,tinVao(LUAT_GOC)]))});A.push(q);B.push(n);d.push(n-q);}
const tb=x=>x.reduce((a,b)=>a+b,0)/x.length,se=Math.sqrt(tb(d.map(x=>(x-tb(d))**2))/d.length);console.log('luật gốc 120 mầm: quen',tb(A).toFixed(1),'nhìn đúng',tb(B).toFixed(1),'hiệu',tb(d).toFixed(1),'±',(1.96*se).toFixed(1));
