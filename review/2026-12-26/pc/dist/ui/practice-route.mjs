// Only route a deliberately selected task whose leading verb is a literal
// capability. No other task, subject, feelings or intent is inferred.
const end='(?=$|[\\s:;,.–—-])';
const patterns={
 sketch:new RegExp('^(?:(?:tập|thử|luyện|học|vẽ)\\s+)?(?:ký\\s*họa|phác\\s*họa)'+end,'iu'),
 handoff:new RegExp('^(?:(?:chuẩn bị|soạn lời|viết lời)\\s+)?(?:bàn\\s*giao|chuyển\\s*giao|báo\\s*chậm|xin\\s*lùi)'+end,'iu'),
 compare:new RegExp('^đối\\s+chiếu'+end,'iu'),
};
export function practiceRoute(title,{sketch=true,handoff=false,compare=false}={}){
 if(typeof title!=='string')return null;
 const t=title.normalize('NFC').trim();
 if(!t||t.length>100)return null;
 // A bare verb without context remains an explicit action, but never
 // pretend that a title beginning with a negation is the same request.
 for(const [kind,pattern] of Object.entries(patterns)){
  if(!({sketch,handoff,compare})[kind]||!pattern.test(t))continue;
  const rest=t.slice(t.match(pattern)[0].length).trim();
  if(/^(?:không\s+(?:cần|muốn|phải|làm|thực hiện)|đừng|ngừng|bỏ|hủy|tránh)(?=$|\s)/iu.test(rest))return null;
  return kind;
 }
 return null;
}
