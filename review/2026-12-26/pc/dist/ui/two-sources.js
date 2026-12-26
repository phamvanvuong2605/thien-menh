import {esc,button} from './markup.js';
export const explicitCompare=t=>typeof t==='string'&&/^đối\s+chiếu\s+\S/iu.test(t.trim());
export function compareSources(a,b){
 const parse=s=>{
  if(s.length>4000)throw Error('Mỗi nguồn tối đa 4.000 ký tự.');
  const rows=s.split(/\r?\n/).filter(x=>x.trim());
  if(!rows.length||rows.length>40)throw Error('Mỗi nguồn cần từ 1 đến 40 dòng.');
  const m=new Map;
  for(const [i,r] of rows.entries()){
   const parts=r.split(/[|\t]/).map(x=>x.trim());
   if(!parts[0]||parts.length>2||parts.some(x=>x.length>120)||parts.length===2&&!parts[1])throw Error('Dòng '+(i+1)+' cần một mã, hoặc mã | giá trị.');
   const [k,v=null]=parts, vs=m.get(k)??[];vs.push(v);m.set(k,vs);
  }return m;
 };
 const read=(s,name)=>{try{return parse(s)}catch(e){throw Error(name+': '+e.message)}};
 const x=read(a,'Nguồn A'),y=read(b,'Nguồn B');
 return [...new Set([...x.keys(),...y.keys()])].map(k=>{
  const a=x.get(k)??[],b=y.get(k)??[];
  return {k,a,b,status:a.length>1||b.length>1?'Mã lặp, chưa đối chiếu':!a.length?'Chỉ có ở B':!b.length?'Chỉ có ở A':a[0]===null&&b[0]===null?'Có mã ở cả hai':a[0]===null||b[0]===null?'Thiếu giá trị để đối chiếu':a[0]===b[0]?'Trùng giá trị':'Khác cách ghi giá trị'};
 });
}
export const formCompare=title=>'<article class="tc-section" data-two-sources><h2>Đối chiếu hai nguồn</h2><p>Việc bạn chọn: <b>'+esc(title)+'</b></p><p>Mỗi dòng ghi một mã, hoặc mã | giá trị. Ví dụ: M01 | 25. Có thể dán trực tiếp hai cột TSV. So chữ đúng như đã nhập, bỏ khoảng trắng ở hai đầu; không tự đổi kiểu số. Bản nghiên cứu chỉ dùng dữ liệu giả lập. Thiên Mệnh không ghi hai ô này vào bản lưu hay gửi nội dung.</p><label>Nguồn A<textarea spellcheck="false" autocomplete="off" rows="3" maxlength="4000" data-compare-a></textarea></label><label>Nguồn B<textarea spellcheck="false" autocomplete="off" rows="3" maxlength="4000" data-compare-b></textarea></label>'+button('Đối chiếu','tc-compare-sources')+'<div tabindex="-1" data-compare-output></div>'+button('Khép lại','close')+'</article>';
export function renderComparison(root){
 const out=root.querySelector('[data-compare-output]');
 try{const rows=compareSources(...['a','b'].map(k=>root.querySelector('[data-compare-'+k+']').value));const print=xs=>xs.length?xs.map(v=>v===null?'(không có giá trị)':esc(v)).join('; '):'—';const good=r=>['Trùng giá trị','Có mã ở cả hai'].includes(r.status);const review=rows.filter(r=>!good(r)), ok=rows.filter(good);const list=rs=>'<ul>'+rs.map(r=>'<li><b>'+esc(r.k)+'</b> · '+r.status+'<br>A: '+print(r.a)+'<br>B: '+print(r.b)+'</li>').join('')+'</ul>';out.innerHTML='<p><b>'+review.length+' mã cần xem lại</b> / '+rows.length+' mã. Mã lặp chưa được ghép.</p>'+(review.length?list(review):'')+(ok.length?'<details><summary>'+ok.length+' mã trùng giá trị hoặc có ở cả hai</summary>'+list(ok)+'</details>':'')}catch(e){out.textContent=e.message}
 out.focus();
}
