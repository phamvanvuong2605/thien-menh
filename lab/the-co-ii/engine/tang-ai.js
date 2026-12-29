// Tầng ba, tùy chọn. AI chỉ đọc hộ những dòng mà bộ đọc trong máy không hiểu (không dấu, nói lóng) và chỉ ra
// dòng nào phục vụ dòng nào. Nó không tính ngày, không viết câu, không quyết có nói hay không. Vắng nó mọi thứ vẫn chạy.
import {docDong} from './doc-dong.js';
export const loiMoiAI=dong=>'Dưới đây là các dòng trong một cuốn sổ việc. Hãy chỉ ra những cặp dòng thuộc cùng một chuyện, nghĩa là dòng này phải xong thì dòng kia mới làm được hoặc mới có nghĩa.\n'+
  'Trả về đúng một mảng JSON các cặp [i,j]: dòng i phục vụ dòng j. Không chắc thì bỏ. Không có thì trả []. Không thêm lời nào.\n'+dong.map((t,i)=>i+'. '+JSON.stringify(t)).join('\n');
// Mỗi cặp hợp lệ được gắn một nhãn chung; `noiNhau` sẽ thấy chúng như cùng một tên riêng. Con số vẫn do người chơi ghi.
export function nhanAI(dong,dap){
  const nhan=new Map();
  try{
    for(const c of JSON.parse(/\[[\s\S]*\]/.exec(String(dap))[0]).slice(0,40)){
      if(!Array.isArray(c)||c.length!==2||!c.every(i=>Number.isInteger(i)&&i>=0&&i<dong.length)||c[0]===c[1])continue;
      for(const i of c)nhan.set(dong[i],[...(nhan.get(dong[i])??[]),'#'+c.join('-')]);
    }
  }catch{/* đáp sai khuôn: dùng bộ đọc trong máy */}
  return (x,ghi)=>{const t=docDong(x,ghi);for(const n of nhan.get(x)??[])t.ten.add(n);return t;};
}
