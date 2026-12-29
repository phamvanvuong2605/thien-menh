// Dựng bản lưu bằng chính bộ máy của game: gõ dòng, dời ngày, đánh dấu xong. Không bịa thẳng vào dữ liệu.
import {layNen} from '../../lay-nen.mjs';
layNen();
const {apply,fresh}=await import('../../nen/game/engine.js');
const {plannedDay}=await import('../../nen/game/dong-ngay.js');
const {moSo,theoDoi}=await import('../engine/so-rieng.js');
export const D=(day,h=8,m=0)=>{const [y,a,b]=day.split('-').map(Number);return new Date(y,a-1,b,h,m);};
export function moSach(d){
  let n=0;
  const id=()=>'v'+(++n),k={s:apply(fresh(),{type:'create',name:'Thử',avatar:'Thanh Vân'},d,id).state,r:moSo(),d,
    lam(a,go=[]){const x=apply(k.s,a,k.d,id);k.r=theoDoi(k.r,k.s,x.state,k.d.getFullYear()+'-'+String(k.d.getMonth()+1).padStart(2,'0')+'-'+String(k.d.getDate()).padStart(2,'0'),go,plannedDay);k.s=x.state;return x;},
    ghi(...dong){const cu=k.s.tasks.length;k.lam({type:'dayAdd',text:dong.join('\n')},dong);return k.s.tasks.slice(cu).map(t=>t.id);},
    doi(i,to){k.lam({type:'dayMove',moves:[{id:i,to}]});},
    xong(i){k.lam({type:'complete',id:i,amount:1});},
    dich(ten,donVi,dich,han){k.lam({type:'add',data:{title:ten,field:'Kỷ luật',period:'long',priority:'Vừa',difficulty:1,mode:'count',target:dich,unit:donVi,minutes:0,notes:'',description:'',start:'',due:han,horizon:'custom'}});return k.s.tasks.at(-1).id;},
    them(i,so){k.lam({type:'complete',id:i,amount:so});}};
  return k;
}
