// Lab01 · Hình tạm cho những thứ chưa có tài sản: Quy Lão (sáu tư thế), bó Cốt Kinh, mai tuần, bả cốt chí, vệt nước.
// Vẽ bằng SVG, cùng tông ngà–ngọc–đồng của MD3a.2. Sẽ thay bằng tranh của ChatGPT theo brief trong báo cáo Lab01.

// Quy Lão nhìn nghiêng, quay mặt về phía đài. Tư thế đổi bằng thuộc tính data-tu trên gốc SVG (CSS chuyển động).
// Trên mai có những vết 卜 cũ mờ như vân đá và một hốc bầu dục chưa xém: chỉ thấy khi nhìn kỹ.
export const QUY_SVG=`<svg viewBox="0 0 200 120" class="ql" aria-hidden="true" data-tu="da">
  <defs>
    <radialGradient id="ql-mai" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#6f8f74"/><stop offset=".55" stop-color="#3e5c4c"/><stop offset="1" stop-color="#22362d"/></radialGradient>
    <linearGradient id="ql-da" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f9a86"/><stop offset="1" stop-color="#4d6656"/></linearGradient>
    <linearGradient id="ql-nuoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(40,80,90,.0)"/><stop offset=".25" stop-color="rgba(30,70,80,.75)"/><stop offset="1" stop-color="rgba(10,30,40,.95)"/></linearGradient>
    <clipPath id="ql-tren"><rect x="0" y="0" width="200" height="84"/></clipPath>
  </defs>
  <ellipse class="bong" cx="96" cy="104" rx="70" ry="7"/>
  <g class="than">
    <g class="chan"><path d="M52 92q-6 12 4 14h12q2-8-4-14z"/><path d="M118 94q2 12 12 12h10q0-9-10-14z"/><path d="M40 86q-14 2-18 10q8 4 20-2z"/></g>
    <g class="dau"><path class="co" d="M140 78q14-6 26-2q8 3 14-2q8-5 12 2q4 8-4 13q-8 5-16 1q-8-4-18 2q-8 3-16-4z"/>
      <ellipse class="mat" cx="183" cy="79" rx="2.2" ry="2"/><path class="mi" d="M180 79q3 2 6 0"/><path class="mieng" d="M185 86q4 0 6-2"/></g>
    <path class="yem" d="M44 92q50 10 98 0q4-6 0-10q-50 8-98 0q-4 4 0 10z"/>
    <path class="mai" d="M38 86q2-44 58-50q52-2 58 46q-2 8-10 8q-50 6-98 2q-8-1-8-6z"/>
    <g class="van"><path d="M96 40v46M68 46q-6 18 0 40M124 44q6 18 2 40M50 70q46-10 92 0M58 56q38-8 78 0"/>
      <path class="boc" d="M80 52v14l7-6M110 56v12l-6-5M90 74v10l6-4"/></g>
    <ellipse class="hoc" cx="112" cy="64" rx="3.4" ry="5.2"/>
  </g>
  <g class="nuoc-lop"><rect x="0" y="70" width="200" height="50" fill="url(#ql-nuoc)"/><path class="song" d="M10 72q20-4 40 0t40 0t40 0t40 0t30 0"/>
    <g class="bot"><circle cx="150" cy="60" r="2.4"/><circle cx="158" cy="48" r="1.6"/><circle cx="146" cy="38" r="1.2"/></g></g>
</svg>`;

// Bó Cốt Kinh: thẻ xương xâu dây gai. Dây lỏng dần khi có thẻ mới hiện mà chưa đọc (data-long = số thẻ chờ, tối đa 3).
export const KINH_SVG=`<svg viewBox="0 0 80 64" class="kb" aria-hidden="true" data-long="0">
  <g class="the"><rect x="14" y="10" width="9" height="44" rx="2"/><rect x="25" y="8" width="9" height="46" rx="2"/><rect x="36" y="9" width="9" height="45" rx="2"/>
    <rect x="47" y="11" width="9" height="43" rx="2"/><rect x="58" y="12" width="9" height="42" rx="2"/></g>
  <path class="day chat" d="M10 30q30 4 62 0"/><path class="day long" d="M8 31q20 12 34 6q14-6 32 2"/>
  <path class="nut" d="M40 31l-6 10M40 31l5 11"/>
</svg>`;

// Mai tuần tạm: mai lớn mười ô mang tên mười can.
export function maiSvg(ten,o={},lua={}){
  const can=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  const cells=can.map((c,k)=>{
    const a=-Math.PI*0.9+k/9*Math.PI*0.8,x=60+Math.cos(a)*40,y=58+Math.sin(a)*34;
    const cls=(o[k]?'hoc ':'')+(lua[k]?'nut':'');
    return `<g class="o ${cls}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5"/><text x="${x.toFixed(1)}" y="${(y+3.4).toFixed(1)}">${c}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 120 76" class="mt" aria-hidden="true"><path class="vo" d="M8 66q4-58 52-60q48 2 52 60q-52 10-104 0z"/>
    <path class="vien" d="M18 62q6-44 42-46q36 2 42 46"/>${cells}<text class="ten" x="60" y="70">${ten}</text></svg>`;
}

// Bả cốt chí: mảnh xương cao dựng sau đài, sắc lạnh, đứng sẵn từ ngày đầu. Chỉ đỏ nối về những gì đã làm.
export function chiSvg(chi){
  const noi=chi?.noi?.length??0;
  const threads=Array.from({length:Math.min(6,noi)},(_,i)=>`<path class="chi-do" d="M${30+i*3} ${150-i*6}q${-30-i*8} 30 ${-40-i*10} 60"/>`).join('');
  return `<svg viewBox="0 0 80 220" class="bc${chi?' khac':''}" aria-hidden="true">
    <defs><linearGradient id="bc-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dfe0"/><stop offset="1" stop-color="#8c979d"/></linearGradient></defs>
    <path class="xuong" d="M12 20q12-12 28-8q16-6 28 6q4 40-6 80q-6 30-14 54q-4 14-2 30q-6 6-12 0q2-16-2-30q-8-24-14-54q-10-40-6-78z"/>
    ${chi?'<g class="khac-chi"><path d="M40 40v70M30 58h20M32 84h16"/></g>':''}${threads}</svg>`;
}

// Vệt nước: Quy Lão bò lên đài lúc không ai nhìn, đẩy mảnh còn để ngỏ ra mép trước, rồi trở xuống hồ.
export const VET_SVG=`<svg viewBox="0 0 200 60" class="vn" aria-hidden="true" preserveAspectRatio="none">
  <path d="M6 52q40-6 70-18t72-18q24-2 46 4" /><path class="b" d="M10 56q42-8 72-20t70-16q22 0 42 6"/></svg>`;
