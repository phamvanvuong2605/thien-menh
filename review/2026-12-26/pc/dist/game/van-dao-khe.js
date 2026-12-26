// Trong nét vẽ của Tạ Vân, không phải sự kiện cốt truyện.
// Vật đầu bài là một tờ vẽ. Mỗi bản có hai hốc sáng:
// a giữ ánh riêng khi người gửi che lửa; b cũng khép một lần;
// n phản chiếu ngay, d lặp lại chậm một lần. Chỉ a/b dời chỗ.
// Số lượt vô hạn. Không đồng hồ, không thưởng, không bấm đúng thời điểm.
export const papers=[['a','n'],['d','b'],['d','n']];
export function begin(page=0){return {page,mine:1,echo:1,changed:false,move:0,send:null}}
function alive(kind){return kind==='a'||kind==='b'}
export function step(state,pick){
  const s={...state};
  if(pick==='again') return begin(s.page);
  if(pick==='next') return begin((s.page+1)%papers.length);
  if(pick==='recall') return {...s,send:null};
  if(s.send!==null)return state;
  if(['west','east','keep'].includes(pick))return {...s,send:pick};
  if(pick==='toggle')return {...s,mine:1-s.mine,echo:s.mine,changed:true,move:0};
  if(pick==='stay')return {...s,echo:s.mine,move:1-s.move};
  return state;
}
export function view(s){
  const observed=papers[s.page].map(k=>({
    glow:k==='d'?s.echo:k==='n'?s.mine:k==='a'||s.move?1:s.mine,
    move:k==='a'||(k==='b'&&s.changed)?s.move:0
  }));
  const arrived=s.send==='west'?alive(papers[s.page][0]):s.send==='east'?alive(papers[s.page][1]):false;
  return {observed,arrived};
}
