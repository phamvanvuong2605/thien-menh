// Chỉ ĐỌC tổng số việc ngoài đời đã hoàn thành. Không đọc tên, nội dung mục tiêu hay nhật ký.
// Không ghi vào bất kỳ khóa lưu nào.
export const SAVE_KEY='thien-menh.save';
const COUNTED=new Set(['task','milestone']);
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);

export function countCompletedRealLifeTasks(raw) {
  if(raw===null||raw===undefined||raw==='')return {count:0,status:'empty'};
  if(typeof raw!=='string')return {count:0,status:'corrupt'};
  let parsed;
  try{parsed=JSON.parse(raw);}catch{return {count:0,status:'corrupt'};}
  if(!plain(parsed))return {count:0,status:'corrupt'};
  if(parsed.grants===undefined)return {count:0,status:'empty'};
  if(!plain(parsed.grants))return {count:0,status:'corrupt'};
  let count=0;
  for(const grant of Object.values(parsed.grants)){
    // Chỉ xét kiểu của từng khoản ghi nhận. Chiến đấu, tập trung, kỳ ngộ không được tính.
    if(plain(grant)&&COUNTED.has(grant.type))count++;
  }
  return {count,status:'ok'};
}

export function readCompletedCountFromStorage(storage) {
  let raw=null;
  try{raw=storage.getItem(SAVE_KEY);}catch{return {count:0,status:'unavailable'};}
  return countCompletedRealLifeTasks(raw);
}

export function readBrowserCompletedCount() {
  try{
    if(typeof globalThis.localStorage==='undefined')return {count:0,status:'unavailable'};
    return readCompletedCountFromStorage(globalThis.localStorage);
  }catch{
    return {count:0,status:'unavailable'};
  }
}
