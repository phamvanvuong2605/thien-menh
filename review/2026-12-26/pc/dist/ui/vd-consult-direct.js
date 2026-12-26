// A door to a real tool. No part of the user's task text enters this decision.
// Aim carries the intent. A method inferred from an unclear aim does not turn
// into a recommended action without that explicit choice.
const doors=Object.freeze({
 continue:{kind:'resume',method:'resume',title:'Làm tiếp việc đang dở'},
 space:{kind:'agenda',method:'choose',title:'Dành giờ cho việc quan trọng'},
 explore:{kind:'world',method:'probe',title:'Thử điều chưa chắc'}
});
export function consultationDoor(v){
 if(v.status!=='current'||v.paused||!v.permission||v.permission.veto?.length||v.course?.plan)return null;
 const door=doors[v.permission.aim];
 return door&&door.method===v.method?door:null;
}
export function consultationClick(v,rev,{advanced=false}={}){
 if(typeof rev!=='string'||rev!==v.rev||v.status!=='current'||v.paused||
  !v.permission||v.permission.veto?.length||v.course?.plan||!v.method)return null;
 if(advanced)return {kind:'advanced',method:v.method,pace:v.pace};
 const tool=consultationDoor(v);
 return tool&&(tool.kind!=='resume'||v.permission.taskId)?{kind:tool.kind,taskId:tool.kind==='world'?null:v.permission.taskId}:null;
}
