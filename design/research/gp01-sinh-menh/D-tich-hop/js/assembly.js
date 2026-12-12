// GP01 · D — Nguồn hình thứ hai: cấu hình lắp ráp của Luồng B (JSON thien-menh.character-assembly + ảnh PNG/WebP).
// Dùng NGUYÊN format.js, runtime.js, bones.js của Luồng B (chỉ import). Vẽ bằng Canvas 2D, lớp cứng chồng lấp (= phương pháp B của Luồng A),
// rồi chiếu sáng ảnh ghép bằng CharRT.light của Luồng C. Mục đích: chứng minh gói xuất từ Assembly Lab chạy được trong phòng thử tích hợp.
import {defaultConfig,parse,matchPart} from '../../B-lap-rap/js/format.js';
import {drawAssembly} from '../../B-lap-rap/js/runtime.js';
import {bonesFromV3} from '../../B-lap-rap/js/bones.js';
const base=n=>String(n).split('/').pop().toLowerCase();
const loadImg=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error('Không đọc được ảnh '+String(src).slice(0,80)));im.src=src;});
export class AssemblySource{
  constructor(){this.cfg=defaultConfig();this.imgs=new Map();this.label='chưa nạp';this.missing=[];}
  // Bộ thử của Luồng B: test-assets/ (vẽ bằng mã, quy ước duỗi trục x = quy tắc hiện hành).
  async loadDefault(dir){this.cfg=defaultConfig();this.imgs.clear();
    await Promise.all(this.cfg.parts.map(async p=>{try{this.imgs.set(base(p.image),await loadImg(dir+p.image));}catch{}}));
    this.label='Bộ thử Luồng B (test-assets, vẽ bằng mã)';this.check();return this;}
  // Nạp tệp người dùng chọn: một .json (cấu hình xuất từ Assembly Lab; nếu "Xuất gói" thì ảnh đã nhúng) và/hoặc ảnh.
  async loadFiles(files){files=[...files];const js=files.find(f=>/\.json$/i.test(f.name));const notes=[];
    if(js){const {cfg,check}=parse(await js.text());this.cfg=cfg;this.imgs.clear();notes.push(...(check.errors||[]).map(e=>'Lỗi cấu hình: '+e));
      for(const [name,meta] of Object.entries(cfg.images||{}))if(meta&&meta.src){try{this.imgs.set(base(name),await loadImg(meta.src));}catch(e){notes.push(e.message);}}
      this.label=js.name;}
    for(const f of files.filter(f=>/\.(png|webp)$/i.test(f.name))){const m=matchPart(this.cfg,f.name);if(!m){notes.push('Không khớp bộ phận: '+f.name);continue;}
      const url=URL.createObjectURL(f),im=await loadImg(url);
      if(m.variant){let v=(m.part.variants||(m.part.variants=[])).find(v=>v.name===m.variant);if(!v)m.part.variants.push(v={name:m.variant,label:m.variant});v.image=f.name;this.imgs.set(base(f.name),im);}
      else this.imgs.set(base(m.part.image),im);}
    if(!js&&files.length)this.label='ảnh người dùng nạp';this.check();this.notes=notes;return notes;}
  check(){this.missing=this.cfg.parts.filter(p=>p.visible!==false&&!this.imgs.has(base(p.image))).map(p=>p.id);return this.missing;}
  // pose: {...S.p, state} như Assembly Lab truyền cho drawAssembly (khung thay thế theo trạng thái).
  draw(x,S,pose){return drawAssembly(x,this.cfg,bonesFromV3(S),pose,name=>{const im=this.imgs.get(base(name));return im?{src:im,sx:0,sy:0,sw:im.naturalWidth||im.width,sh:im.naturalHeight||im.height}:null;});}
  textureBytes(){let b=0;for(const im of this.imgs.values())b+=(im.naturalWidth||im.width)*(im.naturalHeight||im.height)*4;return b;}
}
