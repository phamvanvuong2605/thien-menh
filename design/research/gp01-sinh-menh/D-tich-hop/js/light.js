// GP01 · D — Tích hợp. Ánh sáng nhân vật trong cảnh: lấy NGUYÊN mô hình theo giờ của Luồng C (lightFor), thêm hai công tắc
// cho hai quyết định đang chờ chủ dự án. Thuần, không DOM (kiểm thử được trong node). KHÔNG đổi PRODUCTION_PACK hay quy chuẩn nào.
import {lightFor,CONDITIONS} from '../../C-ket-xuat-anh-sang-hieu-nang/shared/lightmodel.js';
export {CONDITIONS};

// Quyết định 1 (chờ duyệt): quy tắc vẽ lớp. 'x' là quy tắc HIỆN HÀNH (PRODUCTION_PACK §2), 'live' là ĐỀ XUẤT của Luồng A/B/C.
// 'rest' là phương án trung gian (vẫn vẽ sẵn sáng, nhưng ở hướng model sheet) để thấy được phần nào do hướng vẽ, phần nào do sáng lúc chạy.
export const PAINT_RULES={
  x:{name:'Hiện hành: vẽ sẵn sáng trên-trái, lớp duỗi theo trục x',short:'Hiện hành (§2)'},
  rest:{name:'Trung gian: vẽ sẵn sáng, giữ hướng model sheet',short:'Trung gian'},
  live:{name:'Đề xuất: màu gốc + khối mềm, hướng sáng do hệ thống',short:'Đề xuất'}
};
// Quyết định 2 (chờ duyệt): tách nhân vật khỏi nền khi đứng giữa nắng (Luồng C đo 24–27/255, ngưỡng 30).
// Chỉ là phương án để chủ dự án XEM; mặc định giữ nguyên.
export const SEPARATION={
  giu:{name:'Giữ nguyên (như Luồng C đo)'},
  phoiSang:{name:'Hạ phơi sáng nhân vật khi trong nắng'},
  nenToi:{name:'Làm tối mặt đá ngay sau nhân vật'},
  nenSang:{name:'Làm sáng mặt đá ngay sau nhân vật'}
};
// nenToi là phương án Luồng C nêu; phép đo ở D cho thấy nhân vật TỐI hơn nền (≈50–60 so với ≈95/255) nên làm tối nền lại giảm độ tách.
// nenSang được thêm làm đối chứng theo chiều ngược lại. Cả bốn chỉ để chủ dự án XEM; không phương án nào được áp vào quy chuẩn.
export const SEP_TUNE={expoDrop:.2,backdrop:.24,lighten:.22}; // độ mạnh tối đa (khi nắng = 1); đã chọn bằng phép đo trong tools/verify.mjs
export const SEP_THRESHOLD=30;

export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
// Điều kiện sáng hoàn chỉnh cho phòng thử tích hợp.
export function sceneLight(minute,{sep='giu',key=true,bounce=true,rim=true,x=1372}={}){
  const lt=lightFor(minute,{x});
  if(!key){lt.sun=0;lt.castK=Math.min(lt.castK,.06);}
  if(!bounce)lt.bounceK=0;if(!rim)lt.rimK=0;
  lt.expo=sep==='phoiSang'?1-SEP_TUNE.expoDrop*lt.sun:1;
  lt.backdrop=sep==='nenToi'?SEP_TUNE.backdrop*lt.sun:sep==='nenSang'?-SEP_TUNE.lighten*lt.sun:0;
  // Bóng đổ chỉ khi có nắng thật (Luồng C: trong bóng vách không thể có bóng đổ rõ). Bóng tiếp xúc luôn có.
  lt.castOn=lt.sun>.08;
  return lt;
}
// Tham số shader cho bộ vẽ WebGL (js/glchar.js). Màu 0..1.
export function shaderLight(lt){
  const lz=.55,n=Math.hypot(lt.toLight.x,lt.toLight.y,lz);
  return {
    L:[lt.toLight.x/n,lt.toLight.y/n,lz/n],
    amb:lt.amb.map(v=>v/255*lt.ambK),
    sun:lt.sunColor.map(v=>v/255*lt.sun*1.05),
    bounce:lt.bounce.map(v=>v/255*lt.bounceK*.6),bounceDir:[lt.bounceDir.x,lt.bounceDir.y],
    rim:lt.sunColor.map(v=>v/255*lt.rimK),
    // Lớp vẽ sẵn sáng chỉ nhận màu môi trường (không có hướng): cùng công thức "nhân môi trường" của Luồng C cho lớp vẽ sẵn.
    baked:lt.amb.map((a,i)=>(a*lt.ambK*1.35+lt.sunColor[i]*lt.sun*.28)/255),
    expo:lt.expo??1
  };
}
