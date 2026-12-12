// Định dạng cấu hình nhân vật lắp ráp (thien-menh.character-assembly, phiên bản 1).
// Thuần dữ liệu, không DOM: dùng được trong trình duyệt, node và các phòng thử của Luồng A/C.
// Mô tả đầy đủ: ../CONFIG_FORMAT.md
import {partList,BUILDS} from '../../../gr02-vertical-slice/labs/shared/tt3.js';

export const FORMAT='thien-menh.character-assembly';
export const VERSION=1;

// Xương mà bộ chuyển V3 (bones.js) cung cấp. Thứ tự không quan trọng.
export const V3_BONES=['spine1','spine2','neck','head','upperArm_n','foreArm_n','hand_n','hammer','upperArm_f','foreArm_f','hand_f','chisel','thigh_n','shin_n','foot_n','thigh_f','shin_f','foot_f'];

// Thứ tự vẽ (xa → gần) theo PRODUCTION_PACK mục 2, khớp draw3 của V3.
export const DRAW_ORDER=['thigh_f','shin_f','foot_f','upperarm_f','forearm_f','chisel','hand_f_chisel','belly','chest','sash','thigh_n','shin_n','foot_n','neck','head','upperarm_n','forearm_n','hammer','hand_n_grip'];

// Chất liệu chính của mỗi bộ phận: để kiểm màu so với bảng màu CHARACTER_BIBLE mục 5.
export const MATERIAL={head:'skin',neck:'skin',chest:'cloth',belly:'cloth',sash:'sash',upperarm_n:'cloth',upperarm_f:'cloth',forearm_n:'skin',forearm_f:'skin',
  hand_n_grip:'skin',hand_f_chisel:'skin',thigh_n:'pants',thigh_f:'pants',shin_n:'mixed',shin_f:'mixed',foot_n:'skin',foot_f:'skin',hammer:'mixed',chisel:'steel'};
export const PALETTE={ // gốc / sáng / tối — CHARACTER_BIBLE mục 5 (khối dựng tạm)
  skin:['#8a5f45','#b88663','#5a3b2b'],cloth:['#5b4a3a','#7d6650','#33281f'],pants:['#3f3a33','#5a534a','#25211d'],
  sash:['#6b2f28','#8a4136','#3f1b17'],steel:['#6f7a7c','#c3cccb','#3a4243'],wood:['#6a4a30','#8d6a48','#3e2a1a']};

const idOf=file=>file.replace(/^tt_/,'').replace(/\.(png|webp)$/,'');

// Cấu hình mặc định: dựng từ partList() của rig V3 (nguồn duy nhất cho kích thước, pivot, khớp con).
export function defaultConfig({build='A',pxPerUnit=4}={}){
  const B=BUILDS[build];
  const parts=partList(build,pxPerUnit).map(s=>{
    const id=idOf(s.file);
    const p={id,name:s.name,bone:s.bone,image:s.file,pivot:[...s.pivot],child:s.child?[...s.child]:null,axisDeg:0,
      scale:1,fit:s.child?'length':'none',offset:{x:0,y:0,rot:0},z:DRAW_ORDER.indexOf(id),shade:/_f$|_f_/.test(id)?.18:0,opacity:1,visible:true,
      spec:{w:s.imgW,h:s.imgH,pivot:[...s.pivot],child:s.child?[...s.child]:null,len:+s.len.toFixed(2),halfW:+s.w.toFixed(2),material:MATERIAL[id]||'mixed'},note:s.note||''};
    return p;});
  const by=id=>parts.find(p=>p.id===id);
  // Đai vải: partList ghi xương spine1 nhưng đai nằm NGANG eo (vuông góc cột sống, từ lưng ra bụng) → offset xoay 90°.
  Object.assign(by('sash'),{offset:{x:-1,y:-B.hipW*.95,rot:90},fit:'none'});
  // Đầu: không có khớp con; ảnh vẽ đứng thẳng, mặt hướng +x.
  // Búa, đục: hiện theo tham số tư thế của V3.
  by('chisel').showIf={param:'chisel',gt:.5};
  // Khung thay thế (PRODUCTION_PACK 1.2): khai báo sẵn tên; ảnh để trống tới khi có tranh.
  by('hand_n_grip').variants=[{name:'chat',label:'nắm chặt'},{name:'long',label:'nắm lỏng'},{name:'mo',label:'mở'}];
  by('hand_n_grip').variantRule={by:'param',key:'grip',gt:.8,then:'chat',else:'long'};
  by('hand_f_chisel').variants=[{name:'giuDuc',label:'giữ đục'},{name:'miet',label:'miết đá'},{name:'lau',label:'lau trán'},{name:'chong',label:'chống đùi'}];
  by('hand_f_chisel').variantRule={by:'state',map:{kiemTra:'miet',lauMoHoi:'lau',nghiTay:'chong'},else:'giuDuc'};
  by('head').variants=[{name:'thuong',label:'thường'},{name:'nheo',label:'nheo nhìn mũi đục'},{name:'nghe',label:'nín thở nghe'},{name:'giat',label:'giật mình'},{name:'thoi',label:'thổi bụi'}];
  by('head').variantRule={by:'state',map:{go:'nheo',langNghe:'nghe',thoiBui:'thoi'},else:'thuong'};
  return normalize({format:FORMAT,version:VERSION,
    character:{id:'thach-tam',name:'Thạch Tam',build,official:false,
      note:'Cấu hình nghiên cứu GP01 Luồng B. Ảnh gắn vào chưa phải tranh Thạch Tam chính thức trừ khi chủ dự án đã duyệt.'},
    rig:{adapter:'tt3',bones:[...V3_BONES]},
    pxPerUnit,lightConvention:'axis',
    parts,images:{},atlas:null});
}

// Kiểm tra cấu hình. Trả về {ok, errors[], warnings[]}. Không ném lỗi.
export function validate(cfg,{bones=V3_BONES}={}){
  const errors=[],warnings=[];const E=m=>errors.push(m),W=m=>warnings.push(m);
  if(!cfg||typeof cfg!=='object')return {ok:false,errors:['Không phải đối tượng JSON'],warnings};
  if(cfg.format!==FORMAT)E(`format phải là "${FORMAT}"`);
  if(typeof cfg.version!=='number')E('thiếu version');else if(cfg.version>VERSION)E(`version ${cfg.version} mới hơn công cụ (${VERSION})`);
  if(!(cfg.pxPerUnit>0))E('pxPerUnit phải > 0');
  if(!Array.isArray(cfg.parts))E('parts phải là mảng');
  const ids=new Set(),pt=(v)=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite);
  for(const [i,p] of (cfg.parts||[]).entries()){
    const at=`parts[${i}]${p&&p.id?' ('+p.id+')':''}`;
    if(!p||typeof p!=='object'){E(at+': không hợp lệ');continue;}
    if(!p.id)E(at+': thiếu id');else if(ids.has(p.id))E(at+': trùng id');else ids.add(p.id);
    if(!bones.includes(p.bone))E(`${at}: xương "${p.bone}" không có trong rig`);
    if(!pt(p.pivot))E(at+': pivot phải là [x, y]');
    if(p.child!=null&&!pt(p.child))E(at+': child phải là [x, y] hoặc null');
    if(p.child&&pt(p.pivot)&&Math.hypot(p.child[0]-p.pivot[0],p.child[1]-p.pivot[1])<1)E(at+': child trùng pivot');
    if(!(p.scale>0))E(at+': scale phải > 0');
    if(!['none','length','stretch'].includes(p.fit))E(at+': fit phải là none | length | stretch');
    if(p.fit==='length'&&!p.child)W(at+': fit=length cần child; sẽ dùng none');
    if(p.fit==='stretch')W(at+': fit=stretch kéo ảnh không đều (méo) — chỉ dùng để so sánh');
    if(!Number.isFinite(p.z))E(at+': z phải là số');
    if(p.variants&&!Array.isArray(p.variants))E(at+': variants phải là mảng');
    if(p.variantRule){const r=p.variantRule;if(!['state','param'].includes(r.by))E(at+': variantRule.by phải là state | param');
      const names=new Set((p.variants||[]).map(v=>v.name));for(const n of [r.else,r.then,...Object.values(r.map||{})].filter(Boolean))if(!names.has(n))W(`${at}: variantRule nhắc "${n}" nhưng chưa có khung thay thế đó`);}
    if(typeof p.image==='string'&&cfg.images&&Object.keys(cfg.images).length&&!cfg.images[p.image]&&!(cfg.atlas&&cfg.atlas.frames&&cfg.atlas.frames[p.image]))W(`${at}: chưa có ảnh "${p.image}"`);
  }
  return {ok:errors.length===0,errors,warnings};
}

// Chuẩn hóa một cấu hình đọc vào: điền mặc định cho trường thiếu (để tệp cũ hoặc viết tay vẫn nạp được).
export function normalize(cfg){
  const c=JSON.parse(JSON.stringify(cfg));
  c.images=c.images||{};c.atlas=c.atlas??null;c.lightConvention=c.lightConvention||'axis';
  c.rig=c.rig||{adapter:'tt3',bones:[...V3_BONES]};
  for(const p of c.parts||[]){p.axisDeg=p.axisDeg??0;p.scale=p.scale??1;p.fit=p.fit||(p.child?'length':'none');p.offset={x:0,y:0,rot:0,...(p.offset||{})};
    p.shade=p.shade??0;p.opacity=p.opacity??1;p.visible=p.visible!==false;p.variants=p.variants||[];}
  return c;
}

// Xuất: images giữ siêu dữ liệu (w, h, bytes, sha) và tuỳ chọn nhúng dataURL để tệp tự đủ.
export function serialize(cfg,{embed=false}={}){
  const c=JSON.parse(JSON.stringify(cfg));
  for(const [k,v] of Object.entries(c.images||{})){if(!embed)delete v.src;}
  return JSON.stringify(c,null,1);
}
export function parse(text){const c=normalize(JSON.parse(text));return {cfg:c,check:validate(c)};}

// Gợi ý bộ phận cho một tên tệp (để thả cả thư mục ảnh vào là tự gắn đúng xương).
export function matchPart(cfg,fileName){
  const f=fileName.toLowerCase().replace(/\.(png|webp)$/,'');
  const exact=cfg.parts.find(p=>p.image.toLowerCase().replace(/\.(png|webp)$/,'')===f);if(exact)return {part:exact,variant:null};
  // khung thay thế: tt_head@nghe.png, tt_hand_n_grip@mo.webp
  const m=f.match(/^(.*)@([a-z0-9_-]+)$/);
  if(m){const base=cfg.parts.find(p=>p.image.toLowerCase().replace(/\.(png|webp)$/,'')===m[1]||p.id===m[1].replace(/^tt_/,''));if(base)return {part:base,variant:m[2]};}
  const id=f.replace(/^tt_/,'');const byId=cfg.parts.find(p=>p.id===id);if(byId)return {part:byId,variant:null};
  return null;
}
