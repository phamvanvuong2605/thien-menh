// GP01 · D — Tích hợp. Ánh sáng nhân vật trong cảnh: lấy NGUYÊN mô hình theo giờ của Luồng C (lightFor), thêm hai công tắc
// cho hai quyết định đang chờ chủ dự án. Thuần, không DOM (kiểm thử được trong node). KHÔNG đổi PRODUCTION_PACK hay quy chuẩn nào.
import {lightFor,CONDITIONS} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/lightmodel.js';
export {CONDITIONS};

// Quyết định 1 — Decision Gate 01 (12/12/2026): THỬ quy chuẩn mới TRONG PHẠM VI GP01; giữ quy chuẩn cũ làm đối chứng.
// 'live' là quy chuẩn mới (mặc định của GP01), 'x' là quy chuẩn cũ (PRODUCTION_PACK §2, vẫn là quy chuẩn chính thức của Thiên Mệnh).
// 'rest' là phương án trung gian (vẫn vẽ sẵn sáng, nhưng ở hướng model sheet), giữ để thấy phần nào do hướng vẽ, phần nào do sáng lúc chạy.
export const PAINT_RULES={
  live:{name:'Mới (GP01): màu gốc + sắc độ mềm, hướng sáng do hệ thống',short:'Mới'},
  x:{name:'Cũ (đối chứng): vẽ sẵn sáng trên-trái, lớp duỗi trục x',short:'Cũ'},
  rest:{name:'Trung gian: vẽ sẵn sáng, giữ hướng model sheet',short:'Trung gian'}
};
// Quyết định 2 — Gate 01: cải thiện độ tách bằng ánh sáng phản chiếu tự nhiên, tương phản cục bộ, khả năng đọc hình dáng.
// KHÔNG tăng sáng toàn thân, KHÔNG viền nhân tạo, KHÔNG phá thống nhất của cảnh. Ngưỡng 30/255 chỉ là tham chiếu.
// 'tuongPhan' là hướng được chọn để thử. Ba phương án cũ giữ làm đối chứng (đã đo, không được chọn).
export const SEPARATION={
  giu:{name:'Gốc (chưa xử lý)'},
  tuongPhan:{name:'Tương phản cục bộ + ánh dội từ sân (hướng Gate 01)'},
  phoiSang:{name:'Đối chứng: hạ phơi sáng toàn thân (không chọn)'},
  nenToi:{name:'Đối chứng: làm tối đá sau lưng (không chọn)'},
  nenSang:{name:'Đối chứng: làm sáng đá sau lưng (không chọn)'}
};
// nenToi: Luồng C nêu; đo ở D cho thấy nhân vật TỐI hơn nền nên làm tối nền lại giảm độ tách (kết quả thất bại, giữ lại).
export const SEP_TUNE={expoDrop:.2,backdrop:.24,lighten:.22,shadowK:.7,ground:.3};
export const SEP_THRESHOLD=30;
// Sân đá vôi sáng dưới nắng (màu mặt sân của scene.js), phản chiếu lên mặt dưới của nhân vật.
const FLOOR=[196,186,164];

export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
// Điều kiện sáng hoàn chỉnh cho phòng thử tích hợp.
export function sceneLight(minute,{sep='giu',key=true,bounce=true,rim=false,x=1372}={}){
  const lt=lightFor(minute,{x});
  if(!key){lt.sun=0;lt.castK=Math.min(lt.castK,.06);}
  if(!bounce)lt.bounceK=0;if(!rim)lt.rimK=0;
  lt.shadowK=sep==='tuongPhan'?SEP_TUNE.shadowK*lt.sun:0;
  lt.ground=FLOOR.map((c,i)=>sep==='tuongPhan'?c/255*lt.sunColor[i]/255*SEP_TUNE.ground*lt.sun:0);
  lt.expo=sep==='phoiSang'?1-SEP_TUNE.expoDrop*lt.sun:1;
  lt.backdrop=sep==='nenToi'?SEP_TUNE.backdrop*lt.sun:sep==='nenSang'?-SEP_TUNE.lighten*lt.sun:0;
  // Bóng đổ chỉ khi có nắng thật (Luồng C: trong bóng vách không thể có bóng đổ rõ). Bóng tiếp xúc luôn có.
  lt.castOn=lt.sun>.08;
  return lt;
}
// Tham số shader cho bộ vẽ WebGL (js/glchar.js). Màu 0..1.
export function shaderLight(lt,{flatHands=false}={}){
  const lz=.55,n=Math.hypot(lt.toLight.x,lt.toLight.y,lz);
  return {
    L:[lt.toLight.x/n,lt.toLight.y/n,lz/n],
    amb:lt.amb.map(v=>v/255*lt.ambK),
    sun:lt.sunColor.map(v=>v/255*lt.sun*1.05),
    bounce:lt.bounce.map(v=>v/255*lt.bounceK*.6),bounceDir:[lt.bounceDir.x,lt.bounceDir.y],
    rim:lt.sunColor.map(v=>v/255*lt.rimK),
    // Lớp vẽ sẵn sáng chỉ nhận màu môi trường (không có hướng): cùng công thức "nhân môi trường" của Luồng C cho lớp vẽ sẵn.
    baked:lt.amb.map((a,i)=>(a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.28)/255),
    expo:lt.expo??1,shadowK:lt.shadowK||0,ground:lt.ground||[0,0,0],flatHands
  };
}
