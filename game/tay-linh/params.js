// Tham số thử trên địa chỉ: ?gio=0..23 và ?den=N. Tham số sai bị bỏ qua.
const MAX_DEN=100000;

export function parseHour(value) {
  if(value===null||value===undefined||String(value).trim()==='')return null;
  const n=Number(value);
  return Number.isFinite(n)&&n>=0&&n<24?n:null;
}
export function parseDen(value) {
  if(value===null||value===undefined||String(value).trim()==='')return null;
  const text=String(value).trim();
  if(!/^\d+$/.test(text))return null;
  const n=Number(text);
  return Number.isSafeInteger(n)&&n<=MAX_DEN?n:null;
}
export function currentHour(now=new Date()) {
  return now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
}
export function parseLabParams(search='',now=new Date()) {
  const q=new URLSearchParams(search);
  const hourOverride=parseHour(q.get('gio'));
  return {
    hour:hourOverride??currentHour(now),
    hourOverride,
    denOverride:parseDen(q.get('den')),
    light:q.get('nhe')==='1',
    reduced:q.get('tinh')==='1',
    skipIntro:q.get('vao')==='1'
  };
}
