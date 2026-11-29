import {groveBoundary,groveTrees} from '../../game/grove-map.js';

const names={none:'Dừng',keyboard:'Bàn phím',mouse:'Chuột/chạm đất',touch:'Nút hướng',auto:'Chạy mẫu'};
const states={idle:'Nghỉ',patrol:'Tuần tra',chase:'Đuổi',approach:'Vào tầm',
  attack:'Tấn công',recovery:'Thu thế',reposition:'Đổi vị trí',stop:'Dừng',locomotion:'Chủ động',
  dodge:'Lướt',reaction:'Phản lực',windup:'Lấy đà',release:'Ra đòn',contact:'Chạm',
  walk:'Đi bộ',run:'Chạy',fallen:'Gục',hurt:'Trúng đòn'};
const value=value=>Number.isFinite(value)?value.toFixed(2):'—';
function vectorText(v){
  return v?'('+value(v.x)+', '+value(v.y)+')':'—';
}

export function movementText(s){
  const {input,command,hero,foes}=s;
  return [
    'FPS: '+(s.fps??'—')+'   Khoảng khung p95: '+(s.frameP95===null?'—':value(s.frameP95)+' ms'),
    'Phím giữ: '+(input.keys.join(', ')||'—')+'   Nút: '+(input.pointers.join(', ')||'—'),
    'Nguồn: '+(names[input.source]??input.source)+'   Lệnh: '+vectorText(command),
    'Chuyển động: '+(states[hero.motion]??hero.motion)+'   Hoạt ảnh: '+(states[hero.animation]??hero.animation),
    'Vận tốc đích: '+vectorText(hero.target)+'   Thực: '+vectorText(hero.actual),
    'Tọa độ mô phỏng: '+vectorText(hero.position)+'   Hiển thị: '+vectorText(hero.render),
    'Đích chuột: '+vectorText(input.goal)+'   Lần dừng gần nhất: '+(Number.isFinite(s.stopMs)?value(s.stopMs)+' ms':'—'),
    ...foes.map(foe=>foe.name+' · '+(states[foe.state]??foe.state)+' · '+(states[foe.animation]??foe.animation)+
      ' · đổi '+(foe.transitions??'—')+' · tính hướng '+(foe.plans??'—'))
  ].join('\n');
}

export function movementJournal(){
  const size=640,entries=[];
  let index=0,sequence=0;
  return {
    add(kind,time,details){
      entries[index]={sequence:++sequence,kind,time,details};
      index=(index+1)%size;
    },
    export(){
      return entries.length===size?entries.slice(index).concat(entries.slice(0,index)):entries.slice();
    }
  };
}

export function saveMovementLog(snapshot,entries){
  const data=new Blob([JSON.stringify({snapshot,entries},null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(data);
  const link=document.createElement('a');
  link.href=url;link.download='thien-menh-movement-'+snapshot.version+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function ellipse(ctx,entity,r,color,dashed=false){
  ctx.beginPath();ctx.ellipse(entity.x,entity.y,r,r*.72,0,0,Math.PI*2);
  ctx.strokeStyle=color;ctx.setLineDash(dashed?[4,3]:[]);ctx.stroke();
}
export function drawMovementDebug(ctx,fight,input,sample){
  ctx.save();ctx.lineWidth=1.1;
  ctx.beginPath();
  for(let i=0;i<groveBoundary.length;i++){
    const [x,y]=groveBoundary[i];
    if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);
  }
  ctx.closePath();ctx.setLineDash([5,5]);ctx.strokeStyle='#ccbe9a9e';ctx.stroke();
  for(const tree of groveTrees)ellipse(ctx,tree,tree.r,'#e4a971');
  for(const unit of [fight.hero,...fight.foes])if(unit.hp){
    ellipse(ctx,unit,unit.radius,unit===fight.hero?'#52e6e6':'#f5b75d');
    ellipse(ctx,sample(unit),unit.radius,'#edede0',true);
  }
  if(input.goal){
    const {x,y}=input.goal;
    ellipse(ctx,input.goal,7,'#81fff2');
    ctx.beginPath();ctx.moveTo(x-11,y);ctx.lineTo(x+11,y);ctx.moveTo(x,y-11);ctx.lineTo(x,y+11);ctx.stroke();
  }
  ctx.restore();
}
