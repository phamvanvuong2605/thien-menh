// 15 dấu tích rải dọc 5 cảnh tranh vẽ (Chặng I: 3 cảnh · Chặng II: Huyền Độ Đàn · Chặng III: Mũi Kênh Tây).
// GIỮ NGUYÊN 100% nội dung và ID; các dấu tích từng nằm ở vùng xa đã dời về điểm gần nhất nhìn thấy vật thể.
import {ZONES} from './zones.js';

export const RELIC_RADIUS=108;

export const RELICS=[
  // Cảnh 1 — Thôn Khởi Nguyên → Suối Thanh Trúc (4 dấu tích)
  {id:'coc-day-cong',zone:'c1-thon-suoi',stageGroup:'duong-len',place:'Thôn Khởi Nguyên',x:252,y:948,lx:78,ly:-46,
    title:'Cọc dây đầu cổng',
    text:'Ba nấc sơn mờ trên thân gỗ lim, mỗi nấc cách nhau mười bước chân. Đầu dây thừng buộc sẵn vào khoen sắt đã sẫm màu vì ẩm sương.'},
  {id:'da-vach-luot',zone:'c1-thon-suoi',stageGroup:'duong-len',place:'Thôn Khởi Nguyên',x:556,y:918,lx:-16,ly:-40,
    title:'Đá vạch lượt nước',
    text:'Phiến đá cạnh rãnh đầu xóm chằng chịt nét đục nông sâu. Vạch mới cắt đè lên vạch cũ, dấu mực tối vẫn đọng ngang mép nước.'},
  {id:'ranh-truc-dung',zone:'c1-thon-suoi',stageGroup:'duong-len',place:'Suối Thanh Trúc',x:652,y:704,lx:-42,ly:-46,
    title:'Ranh trúc dừng',
    text:'Hàng trúc mọc dày dọc doi đá rồi đứng lại gọn ghẽ trước vệt sương lạnh. Qua khỏi ranh ấy chỉ còn đá rêu và lá rụng ướt đen.'},
  {id:'manh-giay-ket-da',zone:'c1-thon-suoi',stageGroup:'duong-len',place:'Suối Thanh Trúc',x:590,y:668,lx:-56,ly:-42,
    title:'Mảnh giấy kẹt đá',
    text:'Một góc giấy bản vẽ vội vài nhánh suối cạn, mép mực đã nhòe nước. Nếp gấp còn in hình sống gáy một cuốn sổ sờn.'},

  // Cảnh 2 — Lối Nước Cũ → Thềm Quán Sương (4 dấu tích)
  {id:'bac-mang-can',zone:'c1-loi-nuoc',stageGroup:'duong-len',place:'Lối Nước Cũ',x:374,y:932,lx:54,ly:-36,
    title:'Bậc máng cạn',
    text:'Lòng máng đá đã khô nhiều mùa nhưng mặt trong vẫn nhẵn như vừa có nước chảy qua. Bậc thứ ba vỡ vát một góc, để lộ lớp cát suối trộn vôi cổ.'},
  {id:'khoang-trong-mat-bia',zone:'c1-loi-nuoc',stageGroup:'duong-len',place:'Lối Nước Cũ',x:176,y:706,lx:76,ly:-44,
    title:'Khoảng trống mặt bia',
    text:'Ba gợn nước khắc sâu dưới lời ước dành lượt sớm nhất cho ruộng mới gieo. Ô vuông nhỏ ở cuối hàng dành cho tên người dựng còn nguyên mặt đá phẳng, chưa từng có nét đục.'},
  {id:'cot-da-do-gio',zone:'c1-loi-nuoc',stageGroup:'duong-len',place:'Thềm Quán Sương',x:530,y:352,lx:-82,ly:-48,
    title:'Cột đá đo gió',
    text:'Trụ đá dựng giữa thềm có vạch ngang chia đều từ gốc lên quá đầu người. Ba vạch thấp nhất bị hơi lạnh bào tròn cạnh, các vạch trên vẫn sắc nét.'},
  {id:'ba-ranh-nan-quat',zone:'c1-loi-nuoc',stageGroup:'duong-len',place:'Thềm Quán Sương',x:586,y:376,lx:24,ly:36,
    title:'Ba rãnh nan quạt',
    text:'Ba đường rãnh xòe từ chân cột chạy thẳng ra mép vực. Rãnh giữa nhẵn bóng và lạnh buốt, hai rãnh hai bên lấm tấm rêu khô.'},

  // Cảnh 3 — Bậc Thạch Vệ → Cổng Huyền Độ (2 dấu tích)
  {id:'vong-dong-ket-khe',zone:'c1-thach-ve',stageGroup:'duong-len',place:'Bậc Thạch Vệ',x:294,y:826,lx:66,ly:-42,
    title:'Vòng đồng kẹt khe',
    text:'Một đĩa đồng có lỗ tròn nằm nghiêng trong kẽ bậc đá, dây treo đã mục đứt. Mặt trên còn nét khắc một chữ "Trầm", mặt dưới mòn trơn.'},
  {id:'vet-lom-chieu-nghi',zone:'c1-thach-ve',stageGroup:'duong-len',place:'Bậc Thạch Vệ',x:586,y:832,lx:-64,ly:-42,
    title:'Vết lõm chiếu nghỉ',
    text:'Mặt đá hai bên chiếu nghỉ mòn lõm thành hình vòng cung ngắn, nằm sát chân tượng chứ không nằm ở giữa lối đi. Dưới rêu ẩm có vệt đá trượt qua lại nhiều lần.'},

  // Cảnh 4 — Chặng II: Huyền Độ Đàn (3 dấu tích)
  {id:'bien-da-mon-chu',zone:'huyen-do-dan',stageGroup:'huyen-do-dan',place:'Cổng Huyền Độ',x:876,y:796,lx:94,ly:-22,
    title:'Biển đá mòn chữ',
    text:'Tấm biển treo dưới mái cổng chỉ còn ba hốc chữ mờ nét vì gió núi. Nét đầu đã vỡ cạnh, không rõ vốn là chữ "Huyền" hay một chữ khác cùng bộ.'},
  {id:'nac-do-thanh-gieng',zone:'huyen-do-dan',stageGroup:'huyen-do-dan',place:'Huyền Độ Đàn · Đàn Nội',x:778,y:624,lx:116,ly:-34,
    title:'Nấc đo thành giếng',
    text:'Mặt trong Giếng Trầm đục bảy bậc nhỏ đi xuống bóng tối. Bậc trên cùng phủ dày vân lục ướt, nơi sương đặc tràn qua mỗi khi lòng núi trở nhịp.'},
  {id:'thanh-da-doi-trong',zone:'huyen-do-dan',stageGroup:'huyen-do-dan',place:'Huyền Độ Đàn · Hành lang',x:322,y:672,lx:86,ly:-42,
    title:'Thanh đá đối trọng',
    text:'Dưới chân pho Thạch Vệ phía tây, một thanh đá dài ăn sâu vào hộc tường nối về phía giếng. Một hòn sỏi chèn chặt ở khe trục giữ pho đá nghiêng đúng nửa tấc.'},

  // Cảnh 5 — Chặng III: Phía sau đền · Mũi Kênh Tây (2 dấu tích đọc ngay từ mặt đá khô cạnh gốc tùng!)
  {id:'tang-da-chan-kenh-tay',zone:'mui-kenh-tay',stageGroup:'mui-kenh-tay',place:'Khe đá sạt',x:1352,y:644,lx:-44,ly:-48,
    title:'Tảng đá chặn kênh tây',
    text:'Khối đá lớn sạt xuống bít quá nửa lòng kênh dẫn sang sườn tây. Rễ một cây tùng già đã mọc xuyên qua kẽ vỡ, thân to hơn vòng tay người ôm.'},
  {id:'bia-mat-tay',zone:'mui-kenh-tay',stageGroup:'mui-kenh-tay',place:'Mũi Kênh Tây',x:1244,y:648,lx:-74,ly:-46,
    title:'Bia mặt tây',
    text:'Tấm bia thấp đứng cạnh đầu máng gãy, quay lưng về phía Thôn Khởi Nguyên và hướng mặt chữ xuống thung lũng bên kia. Trên đá khắc cùng ba gợn nước như tấm bia ở Lối Nước Cũ.'}
];

export const RELIC_IDS=new Set(RELICS.map(r=>r.id));
export const relicById=id=>RELICS.find(r=>r.id===id)||null;
export const relicsInZone=zoneId=>RELICS.filter(r=>r.zone===zoneId);
export const relicsInGroup=groupId=>RELICS.filter(r=>r.stageGroup===groupId);
export const relicRadiusFor=zoneId=>ZONES[zoneId]?.relicRadius??RELIC_RADIUS;

export function nearbyRelics(zoneId,point,radius=relicRadiusFor(zoneId)) {
  return relicsInZone(zoneId)
    .map(r=>({relic:r,dist:Math.hypot(point.x-r.x,point.y-r.y)}))
    .filter(item=>item.dist<=radius)
    .sort((a,b)=>a.dist-b.dist);
}

export function nearestRelic(zoneId,point,radius=relicRadiusFor(zoneId)) {
  return nearbyRelics(zoneId,point,radius)[0]?.relic??null;
}

export function sentenceCount(text) {
  return String(text).split(/[.!?…]+/).map(s=>s.trim()).filter(Boolean).length;
}
