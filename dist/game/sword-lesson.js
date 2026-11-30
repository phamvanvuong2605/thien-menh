export const swordExercises=[
  {id:'sword-chain',text:'Nối đủ ba thức Kiếm kích trúng đích.'},
  {id:'sword-gale',text:'Phóng Kiếm Khí trúng một đối thủ.'},
  {id:'sword-cleave',text:'Dùng Lạc Diệp chạm ít nhất hai địch cùng một đường quét.'},
  {id:'counter-open',text:'Dùng Thanh Vân Bộ né thật sự một đòn của Thanh Lang.'},
  {id:'sword-counter',text:'Dùng Kiếm kích phản công kẻ vừa đánh hụt.'},
  {id:'path-ready',text:'Tích đủ ba nhịp Kiếm Thế.'},
  {id:'path-hit',text:'Đâm trúng bằng Kinh Hồng Nhất Kiếm.'}
];
export function swordExercise(event){
  if(event.kind==='counter-open')return event.id==='wolf'?'counter-open':'';
  if(['path-ready','path-hit'].includes(event.kind))return event.id==='sword'?event.kind:'';
  return swordExercises.some(exercise=>exercise.id===event.kind)?event.kind:'';
}
