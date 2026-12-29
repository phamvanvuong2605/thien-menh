// Tầng ba, tùy chọn. AI chỉ làm một việc: đọc những dòng mà bộ đọc trong máy không hiểu (không dấu, nói lóng, ngành lạ).
// Nó không tính ngày, không viết câu, không quyết có nói hay không. Vắng nó thì mọi thứ vẫn chạy.
import {CHO,docLoi} from './doc-loi.js';
export const loiMoiAI=ten=>'Với mỗi việc dưới đây, cho biết kết quả có phải đợi một người hay nơi khác trả lời, duyệt, giao hay làm phần của họ không.\n'+
  'Trả về đúng một mảng JSON, mỗi phần tử {"i":số thứ tự,"doi":"chac|ngo|khong","kieu":"'+Object.keys(CHO).join('|')+'"|null,"ai":"người ấy, giữ nguyên cách gọi"|null}. Không chắc thì ghi "ngo". Không thêm lời nào.\n'+
  ten.map((t,i)=>i+'. '+JSON.stringify(t)).join('\n');
export function nhanAI(ten,dap){
  const bang=new Map();
  try{
    const m=/\[[\s\S]*\]/.exec(String(dap));
    for(const x of JSON.parse(m[0])){
      if(!Number.isInteger(x?.i)||x.i<0||x.i>=ten.length||!['chac','ngo','khong'].includes(x.doi))continue;
      const nha=docLoi(ten[x.i]),kieu=Object.hasOwn(CHO,x.kieu)?x.kieu:nha.kieu??'duyet';
      const goi=typeof x.ai==='string'&&x.ai.trim()&&x.ai.length<=30&&!/[<>{}]/.test(x.ai)?x.ai.trim():null;
      bang.set(ten[x.i],{...nha,doi:x.doi,kieu:x.doi==='khong'?null:kieu,ai:nha.ai??(goi?{goi,khoa:goi.toLocaleLowerCase('vi'),ten:goi.split(' ').at(-1).toLocaleLowerCase('vi'),xung:null}:null)});
    }
  }catch{/* đáp sai khuôn: dùng bộ đọc trong máy */}
  return title=>bang.get(title)??docLoi(title);
}
