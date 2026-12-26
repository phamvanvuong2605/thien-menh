// Research-only contextual practice. Explicitly copies the current scenic
// game frame; no state, goal title, profile, Diary or network access.
export function threeValues(bytes){
 const bins=new Uint32Array(256); let count=0;
 const lum=(r,g,b)=>Math.round(r*.2126+g*.7152+b*.0722);
 for(let i=0;i<bytes.length;i+=4){if(bytes[i+3]===0)continue;bins[lum(bytes[i],bytes[i+1],bytes[i+2])]++;count++;}
 if(!count)return null;
 const quantile=f=>{let n=0;for(let k=0;k<256;k++){n+=bins[k];if(n>=count*f)return k;}return 255;};
 const low=quantile(.30),high=quantile(.70),out=new Uint8ClampedArray(bytes);
 if(high-low<16)return null; // no manufactured contrast for near-flat frame
 for(let i=0;i<out.length;i+=4){if(out[i+3]===0)continue;const v=lum(out[i],out[i+1],out[i+2]),q=v<=low?42:v>=high?223:128;out[i]=out[i+1]=out[i+2]=q;}
 return {pixels:out,low,high};
}
export function captureSketchFrame(canvas){
 if(!canvas||!canvas.width||!canvas.height)return null;
 const output=document.createElement('canvas'),scale=Math.min(1,1280/Math.max(canvas.width,canvas.height));
 output.width=Math.round(canvas.width*scale);output.height=Math.round(canvas.height*scale);
 const ctx=output.getContext('2d',{willReadFrequently:true});
 if(!ctx)return null;
 try{
  ctx.drawImage(canvas,0,0,output.width,output.height);
  const original=output.toDataURL('image/jpeg',.94);
  // Full-detail grayscale: preserve the actual contours and remove only hue.
  const pixels=ctx.getImageData(0,0,output.width,output.height);
  for(let i=0;i<pixels.data.length;i+=4){const g=Math.round(.2126*pixels.data[i]+.7152*pixels.data[i+1]+.0722*pixels.data[i+2]);pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=g;}
  ctx.putImageData(pixels,0,0);
  return {original,study:output.toDataURL('image/png'),width:output.width,height:output.height};
 }catch{return null;}
}
export function sketchMarkup(frame){
 if(!frame)return '<article class="tc-section"><h2>Chưa lấy được cảnh</h2><p>Hãy trở lại cảnh, chờ tranh hiện đủ rồi thử lại.</p><button type="button" data-action="close">Khép lại</button></article>';
 const controls=frame.study?'<div class="row-actions"><button type="button" data-action="tc-sketch-original" data-sketch-mode="original" aria-pressed="true">Ảnh gốc</button><button type="button" data-action="tc-sketch-study" data-sketch-mode="study" aria-pressed="false">Sắc độ xám</button></div>':'';
 return '<article class="tc-section" data-sketch-practice><header><h2>Một cảnh để ký họa</h2><p>Giữ lại góc bạn đang ngắm. Nếu muốn luyện 15 phút, đi từ mảng lớn trước, đừng vội tả chi tiết.</p></header>'+controls+
 '<img alt="Cảnh hiện tại của Thiên Mệnh" data-sketch-image src="'+frame.original+'" style="display:block;width:100%;max-height:56vh;object-fit:contain;background:#172625;border-radius:.5rem">'+
 (frame.study?'<p data-sketch-hint hidden>Bỏ màu để nhìn rõ tương quan sáng tối; so lại với ảnh gốc khi cần phân biệt chất liệu.</p>':'')+
 '<div class="row-actions"><a data-sketch-download href="'+frame.original+'" download="Thien-Menh-mau-ky-hoa.jpg" class="primary" style="display:inline-block;padding:.65rem .8rem;border-radius:.4rem">Lưu ảnh mẫu</a><button type="button" data-action="close">Trở lại cảnh</button></div></article>';
}
export function setSketchMode(root,frame,mode){
 const study=mode==='study'&&frame?.study;if(!root||!frame)return false;
 const kind=study?'study':'original';
 root.querySelector('[data-sketch-image]').src=study||frame.original;
 const dl=root.querySelector('[data-sketch-download]');dl.href=study||frame.original;dl.download=study?'Thien-Menh-sac-do-xam.png':'Thien-Menh-mau-ky-hoa.jpg';
 for(const b of root.querySelectorAll('[data-sketch-mode]'))b.setAttribute('aria-pressed',String(b.dataset.sketchMode===kind));
 const hint=root.querySelector('[data-sketch-hint]');if(hint)hint.hidden=!study;return true;
}
