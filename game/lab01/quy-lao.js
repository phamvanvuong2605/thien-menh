// Lab01 · Quy Lão: sống bằng nhịp, nói bằng dấu. Không phụ thuộc DOM.
// Luật lời (B4): chỉ TỪNG / ĐANG / NẾU / hỏi; không bao giờ "sẽ"; tự nói tối đa một câu mỗi ngày; im lặng sau Quả;
// mỗi câu nói một lần trong đời; câu có biến chỉ nói khi đủ dữ liệu. Chế độ Im lặng tắt lời, không tắt nhịp sống.
import * as L from './lich.js';
import {byId,bocCount} from './manh.js';
import {QUY_LOI,THI,CAM} from './noi-dung.js';

// Ngủ dưới nước giờ Tý, Sửu, Dần (23:00–05:00). Không có nút đánh thức.
export const ngu=hour=>{const h=((hour%24)+24)%24;return h>=23||h<5;};
// Tư thế theo giờ thật và việc vừa xảy ra. Thứ tự ưu tiên: ngủ > kể > rụt sau Quả > ngóc khi có người khắc > nhịp giờ.
export function tuThe(hour,{ke=false,vua=null}={}){
  if(ngu(hour))return 'nuoc';
  if(ke)return 'ke';
  if(vua==='qua')return 'rut';
  if(vua==='khac'||vua==='cham')return 'ngoc';
  const h=((hour%24)+24)%24;
  if(h>=11&&h<13)return 'phoi';
  if(h>=21)return 'lim';
  return 'da';
}
export const TU_THE={nuoc:'ngủ dưới nước',da:'nằm trên đá',lim:'lim dim bên bờ',phoi:'phơi nắng, duỗi cổ',ngoc:'ngóc đầu nhìn',rut:'rụt nửa cổ',ke:'kể chuyện, mắt khép'};
// Khoảng cách tới các mảnh: gần thêm một chút sau mỗi Bốc Tuần (0 xa nhất, 3 gần nhất).
export const gan=s=>Math.min(3,bocCount(s));

export function render(id,vars={}){
  const line=QUY_LOI[id];
  if(!line)return null;
  let ok=true;
  const text=line.text.replace(/\{(\w+)\}/g,(_,k)=>{
    const v=vars[k];
    if(v==null||v===''||typeof v==='number'&&!Number.isFinite(v)){ok=false;return '';}
    return String(v);
  });
  return ok?text:null;
}
export function lint(text,thi){
  const err=[];
  if(typeof text!=='string'||!text.trim())err.push('trống');
  else{
    if(/\{\w+\}/.test(text))err.push('còn biến chưa điền');
    for(const re of CAM)if(re.test(text))err.push('câu cấm: '+re.source);
  }
  if(thi!==undefined&&!THI.includes(thi))err.push('thì lạ: '+thi);
  return err;
}

function candidates(s,events,now,cham){
  const day=L.dayOf(now),out=[];
  const has=t=>events.filter(e=>e.e===t);
  if(cham){
    const t=L.tietOf(day,7);
    if(t?.ten==='Đông chí'&&L.hourOf(now)<17)out.push(['dong',{}]);
    return out;
  }
  for(const e of has('khac'))if(e.dau&&e.kind==='manh')out.push(['dau',{}]);
  for(const e of has('doc'))if(e.qua==='khac'&&e.chamHoc&&e.dungTruoc)out.push(['vet',{thoi:e.thoi}]);
  for(const e of has('le')){
    const m=e.prev.map(id=>byId(s,id));
    if(m.length===3&&m.every(x=>x&&x.lua.length)){
      const p=m.map(x=>x.lua.reduce((a,f)=>a+f.phut,0));
      out.push(['le',{a:p[0],b:p[1],c:p[2]}]);
    }
  }
  for(const e of has('boc'))if(e.mep?.length>=2)out.push(['mep',{}]);
  for(const e of has('boc')){
    const ids=e.manh??[];
    const dung=ids.map(id=>byId(s,id)).find(m=>m?.dung)??(e.mai&&s.mai.find(m=>m.id===e.mai&&Object.values(m.o).some(o=>o.dung)));
    const dau=s.manh.filter(m=>m.kind==='manh').sort((a,b)=>a.at<b.at?-1:1)[0];
    if(dung&&dau&&!ids.includes(dau.id))out.push(['manh',{}]);
  }
  if(has('chi').length)out.push(['cot',{}]);
  if(has('giap').length)out.push(['giap',{}]);
  return out;
}

// Chọn tối đa một câu cho các sự kiện vừa xảy ra. Trả về state đã ghi sổ lời (không đổi gì khác).
export function noi(s,events,now,{cham=false}={}){
  const none={state:s,loi:null};
  if(s.chon.quy==='im'||ngu(L.hourOf(now)))return none;
  if(!cham&&events.some(e=>e.e==='doc'&&e.qua==='qua'))return none;
  const day=L.dayOf(now);
  if(!cham&&s.quy.ngay[day])return none;
  for(const [id,vars] of candidates(s,events,now,cham)){
    if(s.quy.noi[id])continue;
    const text=render(id,vars);
    if(!text||lint(text,QUY_LOI[id].thi).length)continue;
    const n={...s,quy:{noi:{...s.quy.noi,[id]:now},ngay:QUY_LOI[id].tu?{...s.quy.ngay,[day]:id}:s.quy.ngay}};
    return {state:n,loi:{id,text,thi:QUY_LOI[id].thi,tu:QUY_LOI[id].tu,at:now}};
  }
  return none;
}
