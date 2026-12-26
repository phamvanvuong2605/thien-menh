// Trường sóng mặt đầm: phương trình sóng 2D trên lưới 8 đơn vị. Bóng vỡ là do sóng thật, không phải hiệu ứng bật tắt.
import {shoreZ} from '../game/lake.js';
export const GRID={x:-1000,z:-640,w:2000,h:1472,cell:8};
export const NX=GRID.w/GRID.cell,NZ=GRID.h/GRID.cell;
export function createRipples(){
  let now=new Float32Array(NX*NZ),old=new Float32Array(NX*NZ);
  const wet=new Float32Array(NX*NZ),C=.26;let stillness=0;
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){
    const x=GRID.x+i*8,z=GRID.z+j*8,edge=Math.min(i,j,NX-1-i,NZ-1-j);
    wet[j*NX+i]=(z<shoreZ(x)-4?1:0)*Math.min(1,.86+edge*.014);
  }
  return {
    get data(){return now;},
    still(v){stillness=v;},
    push(x,z,r,power){
      const ci=(x-GRID.x)/8,cj=(z-GRID.z)/8,rr=r/8;
      for(let j=Math.max(1,Math.floor(cj-rr));j<=Math.min(NZ-2,Math.ceil(cj+rr));j++)for(let i=Math.max(1,Math.floor(ci-rr));i<=Math.min(NX-2,Math.ceil(ci+rr));i++){
        const d=Math.hypot(i-ci,j-cj)/rr;if(d<1)now[j*NX+i]+=power*(.5+.5*Math.cos(d*Math.PI));
      }
    },
    step(){
      const damp=.9925-stillness*.09;
      for(let j=1;j<NZ-1;j++){let k=j*NX+1;for(let i=1;i<NX-1;i++,k++){
        const lap=now[k-1]+now[k+1]+now[k-NX]+now[k+NX]-4*now[k];
        let v=(now[k]*2-old[k]+C*lap);v=now[k]+(v-now[k])*damp;v*=(.9985-stillness*.05)*wet[k];
        old[k]=v>1.6?1.6:v<-1.6?-1.6:v;
      }}
      [now,old]=[old,now];
    },
    clarity(x,z,r=130){let sum=0,n=0;const ci=(x-GRID.x)/8|0,cj=(z-GRID.z)/8|0,rr=r/8|0;
      for(let j=cj-rr;j<=cj+rr;j+=2)for(let i=ci-rr;i<=ci+rr;i+=2)if(i>0&&j>0&&i<NX-1&&j<NZ-1){const k=j*NX+i;sum+=Math.abs(now[k+1]-now[k-1])+Math.abs(now[k+NX]-now[k-NX]);n++;}
      return 1/(1+sum/Math.max(1,n)*9);}
  };
}
