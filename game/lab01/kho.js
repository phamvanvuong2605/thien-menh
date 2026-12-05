// Lab01 · Kho của Cửa riêng: một khóa duy nhất, có phiên bản và kiểm dữ liệu. Không đụng khóa nào khác
// (bản lưu chính, nghi thức v2, thiết lập MD3a.3). Cửa Hạ không dùng kho này.
// Bộ nhớ được truyền vào (localStorage trên trang, bộ nhớ giả trong kiểm thử) để kiểm được mọi lần đọc ghi.
import {PHIEN,fresh,sanitize} from './manh.js';

export const KHO_KEY='thien-menh.lab01';

export function createKho(storage){
  // Đọc: trả {state} khi hợp lệ, {state: mới} khi chưa có gì, {state:null, hong: chuỗi gốc} khi không đọc được.
  // Dữ liệu hỏng không bị ghi đè: người chơi chọn tải bản gốc hoặc trả về đất.
  function read(){
    let raw;
    try{raw=storage.getItem(KHO_KEY);}catch{return {state:fresh(),tam:true};}
    if(raw==null)return {state:fresh(),moi:true};
    try{
      const parsed=JSON.parse(raw);
      const state=sanitize(parsed);
      if(state)return {state};
      return {state:null,hong:raw,ly:parsed?.v!==PHIEN?'Phiên bản dữ liệu lạ: '+String(parsed?.v):'Cấu trúc không đọc được.'};
    }catch{return {state:null,hong:raw,ly:'Không phải JSON.'};}
  }
  function write(state){
    try{storage.setItem(KHO_KEY,JSON.stringify(state));return true;}catch{return false;}
  }
  // Trả xương về đất: xóa trọn khóa.
  function clear(){try{storage.removeItem(KHO_KEY);return true;}catch{return false;}}
  return {read,write,clear,key:KHO_KEY};
}

// Bản xuất: toàn bộ dữ liệu của người chơi, kèm thời điểm và khóa, đọc được bằng mắt.
export function exportText(state,{at}={}){
  return JSON.stringify({kho:KHO_KEY,phien:PHIEN,xuatLuc:at??null,ghiChu:'Lab01 · Cốt Đài · dữ liệu Cửa riêng. Không có điểm, chuỗi hay độ chính xác.',du:state},null,2);
}
// Đọc lại bản xuất (hoặc dữ liệu thô) qua cùng bộ kiểm.
export function importText(text){
  try{const o=JSON.parse(text);return sanitize(o?.du??o);}catch{return null;}
}
