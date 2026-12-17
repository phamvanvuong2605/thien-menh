// GIỌNG — cùng một nhận định, hai cách nói. "doi": đời thường, bỏ hết thuật ngữ tu tiên
// (phép thử: không có lớp áo vẫn phải đáng dùng). "menh": giọng Thiên Cơ trong Thiên Mệnh.
// Giọng chỉ đổi lời, không đổi căn cứ, con số hay phương án.
import {fmtDay, hours} from './util.js';

const pct = r => Math.round((r - 1) * 100);
const T = {
  doi: {you: 'bạn', You: 'Bạn', situation: 'Tình hình hôm nay', grounds: 'Căn cứ', unknowns: 'Điều chưa biết', options: 'Phương án',
    ledger: 'Hiểu biết về bạn', review: 'Nhìn lại cuối ngày', hyp: 'Nhận định', confidence: 'Độ chắc', recommend: 'Đề xuất'},
  menh: {you: 'đạo hữu', You: 'Đạo hữu', situation: 'Thế cục hôm nay', grounds: 'Căn cứ', unknowns: 'Điều chưa tỏ', options: 'Các lộ',
    ledger: 'Tri Nhân Lục', review: 'Hồi chiếu', hyp: 'Thiên hướng', confidence: 'Độ tin', recommend: 'Thiên Cơ chọn'},
};
export const term = (reg, k) => T[reg][k];

export function headline(r, reg) {
  const y = T[reg].you, Y = T[reg].You;
  const cap = r.capacity.minutes;
  if (r.state === 'unknown-capacity') return reg === 'menh'
    ? `Thiên Cơ chưa biết hôm nay ${y} có bao nhiêu sức. Hỏi một câu trước khi luận.`
    : `Chưa biết hôm nay ${y} có bao nhiêu giờ làm việc. Trả lời một câu để có phương án.`;
  if (r.state === 'overload') {
    const base = `Danh sách trông như ${hours(r.rawLoad)}, tính theo nhịp thật của ${y} là khoảng ${hours(r.load)}, trong khi sức làm khoảng ${hours(cap)}.`;
    const tail = r.flags.impossible ? ` Kể cả chỉ giữ lịch cố định và việc đến hạn vẫn vượt sức: hôm nay cần một quyết định đánh đổi, không phải cố thêm.`
      : ` Không làm hết được; nên chọn trước cái gì giữ, cái gì dời.`;
    return (reg === 'menh' ? 'Thế cục quá tải. ' : 'Hôm nay quá tải. ') + base + tail;
  }
  if (r.state === 'tight') return `${reg === 'menh' ? 'Thế cục vừa sức, không còn chỗ dư.' : 'Hôm nay vừa khít.'} Khoảng ${hours(r.load)} việc trên ${hours(cap)} sức làm; một việc phát sinh là vỡ kế hoạch.`;
  return `${reg === 'menh' ? 'Thế cục thong thả.' : 'Hôm nay còn chỗ.'} Khoảng ${hours(r.load)} việc trên ${hours(cap)} sức làm, dư khoảng ${hours(cap - r.load)}.`;
}

const capBasis = (g, reg) => g.capBasis === 'asked' ? `${T[reg].you} vừa cho biết` : g.capBasis === 'trace' ? `đo từ những ngày ${T[reg].you} đã làm tới cạn sức` : g.capBasis === 'learned'
  ? `trung vị ${g.capN} lần nhìn lại gần nhất` : `giờ làm ${T[reg].you} đặt trong cài đặt`;

export function groundText(g, reg) {
  const y = T[reg].you, Y = T[reg].You;
  switch (g.key) {
    case 'load': return `Tổng tải ${hours(g.load)} so với sức làm ${hours(g.cap)} (${capBasis(g, reg)}): ${g.gap > 0 ? 'vượt ' + hours(g.gap) : 'còn ' + hours(-g.gap)}.`;
    case 'capacity-drift': return `${Y} đặt ${hours(g.stated)} mỗi ngày làm việc, nhưng ${g.n} lần nhìn lại gần nhất cho thấy thường làm được khoảng ${hours(g.learned)}. Thiên Cơ dùng con số thực tế.`;
    case 'buffer': return g.asked ? `Vì ${y} vừa cho biết sức làm hôm nay, kế hoạch chỉ chừa ${Math.round(g.buffer * 100)}% cho việc lệch ước lượng.`
      : g.capN >= 4 || g.estN >= 5 ? `Sức làm của ${y} dao động khoảng ±${Math.round(g.capCV * 100)}% giữa các ngày và thời gian thật lệch quanh ước lượng, nên kế hoạch chừa ${Math.round(g.buffer * 100)}% để không vỡ.`
      : `Chưa đủ dữ liệu về độ dao động của ${y}; tạm chừa ${Math.round(g.buffer * 100)}% theo giả định chung.`;
    case 'fixed': return `${g.count} lịch cố định chiếm ${hours(g.minutes)}, không dời được.`;
    case 'due': return `Đến hạn hôm nay: ${g.titles.join(', ')} (khoảng ${hours(g.minutes)} sau hiệu chỉnh).`;
    case 'bias': return `Việc ${g.field} của ${y} thường mất gấp ${g.ratio.toFixed(2).replace('.', ',')} lần ước lượng (${g.n} lần có số phút Bế quan thật), nên cộng thêm khoảng ${hours(g.extra)}.`;
    case 'bias-global': return `Các việc ${g.fields.join(', ')} chưa có số đo riêng; dùng nhịp chung của ${y} (gấp ${g.ratio.toFixed(2).replace('.', ',')} lần, ${g.n} lần đo), cộng khoảng ${hours(g.extra)}.`;
    case 'bias-prior': return `Chưa có số đo thời gian thật của ${y}; tạm dùng giả định chung là người ta thường ước lượng thiếu khoảng 25% (cộng ${hours(g.extra)}). Giả định này sẽ được thay khi có dữ liệu.`;
    case 'goal-starved': return `Mục tiêu "${g.title}" ${g.days != null ? g.days + ' ngày chưa có phút nào' : 'chưa được bắt đầu'}.` +
      (g.displacement ? ` Trong ${g.displacement.n} ngày quá tải gần đây, ${Math.round(g.displacement.rate * g.displacement.n)} ngày nó là thứ bị bỏ trước.` : '');
    case 'chronic': return `"${g.title}" đã bị dời ${g.count} lần. Có thể nó quá lớn, hoặc không còn quan trọng: đáng quyết dứt khoát.`;
    case 'overcommit': return `Bảy ngày tới đã kín: ${g.titles.join(', ')} không còn chỗ. Dời tiếp chỉ đẩy quá tải đi chỗ khác; đáng cân nhắc bỏ, chia nhỏ hoặc giao lại.`;
    case 'impossible': return `Chỉ riêng lịch cố định và việc đến hạn đã cần ${hours(g.must)}, nhiều hơn sức làm ${hours(g.cap)}.`;
    case 'overdue': return g.returning ? `Trong lúc vắng, ${g.titles.length} việc đã qua hạn (${g.titles.slice(0, 3).join(', ')}${g.titles.length > 3 ? '…' : ''}). Chúng không tự thành việc phải làm hôm nay: hãy quyết lại từng việc là làm, xin hạn mới hay bỏ.`
      : `Đã quá hạn: ${g.titles.join(', ')}.`;
    case 'returning': return `${Y} vừa trở lại sau một quãng nghỉ. Không có gì phải bù; chỉ cần chọn bước mở lại.`;
    case 'trace-capacity': return `Sức làm được đo từ ${g.n} ngày ${y} đã làm tới khi dừng (lượt xong, phút Bế quan, việc làm dở): khoảng ${hours(g.minutes)} hôm nay.`;
    case 'report-bias': return g.ratio > 1 ? `Những lần nhìn lại, ${y} thường ghi nhiều hơn khoảng ${Math.round((g.ratio - 1) * 100)}% so với số phút dấu vết cho thấy (${g.n} ngày). Thiên Cơ trừ phần chênh này khi dùng lời ${y} báo.`
      : `Những lần nhìn lại, ${y} thường ghi ít hơn khoảng ${Math.round((1 - g.ratio) * 100)}% so với dấu vết (${g.n} ngày). Thiên Cơ cộng phần chênh này.`;
    case 'capacity-change': return `Từ ${fmtDay(g.since)}, sức làm thật của ${y} ${g.factor < 1 ? 'thấp hơn' : 'cao hơn'} trước khoảng ${Math.abs(Math.round((g.factor - 1) * 100))}% (${g.n} ngày). Thiên Cơ không đoán lý do; nếu muốn, ${y} có thể cho biết.`;
    case 'horizon': return `Bảy ngày tới có khoảng ${hours(g.load)} việc, trong khi sức làm cả tuần khoảng ${hours(g.cap)} (gấp ${g.ratio.toFixed(2).replace('.', ',')} lần). Sắp xếp lại không còn đủ: cần bớt hoặc đổi cam kết.` +
      (g.noLever ? ` Thiên Cơ chưa tìm được việc nào an toàn để đề xuất bớt; ${y} là người biết rõ việc nào có thể buông.` : '');
    case 'insufficient': return `Cả phương án tốt nhất chỉ có khoảng ${Math.round(g.p * 100)}% khả năng làm xong. Sắp lại trong ngày không đủ.`;
    case 'self-record': return g.n >= 7 ? `Khả năng phương án đề xuất xong trọn: khoảng ${Math.round(g.p * 100)}%. Con số này đã được Thiên Cơ tự chấm với ${g.n} lần đoán trước (sai số bình phương ${g.brier.toFixed(2).replace('.', ',')}).`
      : `Khả năng phương án đề xuất xong trọn: khoảng ${Math.round(g.p * 100)}%. Thiên Cơ mới đoán ${g.n} lần, chưa đủ để tự chấm độ đúng.`;
    default: return g.key;
  }
}

export function unknownText(u, reg) {
  const y = T[reg].you;
  if (u.key === 'capacity') return `Sức làm hôm nay của ${y}.`;
  if (u.key === 'unestimated') return `"${u.title}" chưa có ước lượng; tạm tính 45 phút.`;
  if (u.key === 'hard') return `Hạn của "${u.title}" là cứng hay lùi được. Tạm coi là cứng.`;
  return u.key;
}

export function questionText(q, reg) {
  const y = T[reg].you;
  if (q.kind === 'capacity' && q.cv) return `Hôm nay ${y} có khoảng bao nhiêu giờ làm việc? Sức làm của ${y} dao động ±${Math.round(q.cv * 100)}% giữa các ngày, và con số hôm nay đổi phương án.`;
  if (q.kind === 'capacity') return q.soft ? `Hôm nay ${y} thực sự có khoảng bao nhiêu giờ làm việc? (Đang dùng giờ trong cài đặt.)`
    : `Hôm nay ${y} thực sự có khoảng bao nhiêu giờ làm việc?`;
  if (q.kind === 'hard') return `Hạn "${q.title}" hôm nay là hạn cứng, hay có thể xin lùi một ngày? Câu trả lời đổi phương án được đề xuất.`;
  if (q.kind === 'estimate') return `"${q.title}" ${y} đoán mất bao lâu? Nó quyết định hôm nay có vừa hay không.`;
  if (q.kind === 'goal') return `"${q.title}" đã lâu chưa được đụng tới. Nó còn là ưu tiên của ${y} lúc này không?`;
  if (q.kind === 'change') return `Từ ${fmtDay(q.since)}, sức làm của ${y} có vẻ đã ${q.factor < 1 ? 'giảm' : 'tăng'} khoảng ${Math.abs(Math.round((q.factor - 1) * 100))}%. Gần đây có điều gì thay đổi không? (Không bắt buộc trả lời.)`;
  if (q.kind === 'goal-want') return `"${q.title}" chưa tiến triển. Nó còn quan trọng với ${y} lúc này không?`;
  if (q.kind === 'goal-block') return `Có điều gì ngoài ${y} đang chặn "${q.title}" không (chờ người khác, thiếu công cụ, chưa đủ điều kiện)?`;
  if (q.kind === 'aspiration') return `Trong vài tháng tới, ${y} muốn phát triển điều gì nhất? Thiên Cơ chỉ dùng câu trả lời này để đề xuất thử nghiệm nhỏ; ${y} sửa hoặc xóa được bất cứ lúc nào.`;
  return q.id;
}

const OPT = {
  protect: {doi: 'Giữ hạn, dời phần còn lại', menh: 'Thủ lộ · giữ hạn, dời phần còn lại'},
  negotiate: {doi: 'Xin lùi một hạn', menh: 'Hoán lộ · xin lùi một hạn'},
  minimal: {doi: 'Ngày tối giản', menh: 'Tĩnh lộ · ngày tối giản'},
  keepAll: {doi: 'Giữ nguyên, chấp nhận làm thêm', menh: 'Cường lộ · giữ nguyên, làm quá sức'},
  room: {doi: 'Làm theo kế hoạch, dành chỗ cho mục tiêu', menh: 'Thuận lộ · thuận thế, nuôi mục tiêu'},
  release: {doi: 'Bớt cam kết, giữ phần quan trọng', menh: 'Xả lộ · buông bớt để giữ cái chính'},
};
export const optionTitle = (o, reg) => OPT[o.strategy][reg];

export function optionSummary(o, cap, reg) {
  const y = T[reg].you;
  const parts = [o.fits ? `Tải ${hours(o.used)} / ${hours(cap)}, ${o.comfortable ? 'còn chỗ cho việc phát sinh' : 'vừa khít'}.`
    : `Tải ${hours(o.used)} / ${hours(cap)}: phải làm thêm khoảng ${hours(o.overtime)}.`];
  if (o.deferredCount) parts.push(`Dời ${o.deferredCount} việc sang ngày còn chỗ trống.`);
  if (o.goalsProtected) parts.push(`Giữ một khối nhỏ cho mục tiêu dài hạn.`);
  if (o.minimals) parts.push(`${o.minimals} thói quen làm bản ngắn hoặc nghỉ hôm nay, không bị phạt.`);
  if (o.external) parts.push(`Cần ${y} nhắn người nhận để xin lùi hạn${o.conditional ? ' (chỉ khi hạn lùi được)' : ''}.`);
  if (o.snowball) parts.push(`Cảnh báo: ${o.snowball} việc chưa tìm được ngày trống trong 7 ngày tới.`);
  if (o.strategy === 'keepAll') parts.push(`Theo nhịp thật của ${y}, phần cuối danh sách nhiều khả năng không xong.`);
  if (o.strategy === 'release') parts.push(`Đề xuất bớt ${o.releases.length} cam kết (giải phóng khoảng ${hours(o.freed)} trong tuần). ${T[reg].You} quyết từng việc; không gì tự xảy ra.`);
  if (o.p != null) parts.push(`Khả năng xong trọn: khoảng ${Math.round(o.p * 100)}%.`);
  return parts.join(' ');
}

export function decisionText(d, reg) {
  switch (d.action) {
    case 'keep': return `Giữ · ${d.title} · ${hours(d.minutes)}`;
    case 'minimal': return `Bản ngắn · ${d.title} · ${hours(d.minutes)} (thay vì ${hours(d.full)})`;
    case 'skip': return `Nghỉ hôm nay · ${d.title}`;
    case 'defer': return `Dời · ${d.title} → ${fmtDay(d.toDay)}${d.noSlot ? ' (chưa có ngày trống)' : ''}`;
    case 'add-block': return `Thêm khối · ${d.title} · ${hours(d.minutes)}${d.when ? ' · buổi ' + d.when : ''}`;
    case 'negotiate': return `Xin lùi hạn · ${d.title} → ${fmtDay(d.toDay)}${d.conditional ? ' (nếu được)' : ''}`;
    case 'release': return d.release === 'drop' ? `Buông · ${d.title} (bỏ khỏi danh sách nếu ${T[reg].you} đồng ý)`
      : d.release === 'shrink' ? `Thu nhỏ · ${d.title} → bản đủ dùng ${hours(d.shrinkTo)} (thay vì ${hours(d.full)})`
      : `Xin lùi hạn · ${d.title} → ${fmtDay(d.toDay)}${d.hard == null ? ' (nếu hạn lùi được)' : ''}`;
    default: return d.title;
  }
}

export function hypothesisText(h, reg) {
  const y = T[reg].you;
  if (h.kind === 'estimate') return h.subject === '*' ? `Nhìn chung việc của ${y} mất gấp khoảng ${(h.value ?? 1).toFixed(2).replace('.', ',')} lần ước lượng.`
    : `Việc ${h.subject} thường mất gấp ${(h.value ?? 1).toFixed(2).replace('.', ',')} lần ước lượng.`;
  const dn = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  if (h.kind === 'capacity' && h.dow !== undefined) return `${dn[h.dow]}, ${y} thường làm được khoảng ${hours(h.value ?? 0)} (khác mức chung ${hours(h.group)}).`;
  if (h.kind === 'capacity') return `Ngày ${h.subject === 'weekday' ? 'làm việc' : 'cuối tuần'}, ${y} thường làm được khoảng ${hours(h.value ?? 0)}.`;
  if (h.kind === 'displacement') return `Khi quá tải, "${h.subject}" thường là thứ bị bỏ trước (${Math.round((h.value ?? 0) * 100)}% số ngày quá tải).`;
  if (h.kind === 'time-of-day') return `Việc ${h.subject} thường xong vào buổi ${h.value} (${Math.round((h.share ?? 0) * 100)}%).`;
  return h.id;
}

export const confidenceText = c => ({'thấp': 'thấp', 'vừa': 'vừa', 'cao': 'cao'})[c] ?? c;
export {pct};

// ---------- Tri Nhân Đồ ----------
export const LAYER = {
  circumstance: {doi: 'Hoàn cảnh', menh: 'Thời thế'},
  tendency: {doi: 'Thiên hướng', menh: 'Thiên hướng'},
  aspiration: {doi: 'Điều bạn muốn', menh: 'Chí hướng'},
  diagnosis: {doi: 'Luận giải', menh: 'Luận giải'},
  growth: {doi: 'Thử nghiệm nhỏ', menh: 'Khai lộ'},
};
const CAUSE = {'no-slot': 'không còn chỗ trong ngày', 'too-big': 'bước quá lớn', 'not-wanted': 'không còn quan trọng như trước', 'blocked': 'bị chặn bởi điều ngoài tầm tay'};
export const causeText = c => CAUSE[c] ?? c;

export function insightText(h, reg) {
  const y = T[reg].you, Y = T[reg].You;
  if (h.key === 'load-rhythm') return h.value === 'chronic' ? `${h.overDays} trong ${h.n} ngày gần nhất quá tải. Đây là nhịp, không phải một ngày xấu.`
    : h.value === 'busy' ? `Tuần này bận: ${h.overDays} trong ${h.n} ngày quá tải.` : `Tuần này nhịp khá êm (${h.overDays}/${h.n} ngày quá tải).`;
  if (h.key === 'capacity-change') return `Sức làm ${h.value === 'down' ? 'giảm' : 'tăng'} khoảng ${Math.abs(Math.round((h.factor - 1) * 100))}% từ ${fmtDay(h.since)}.${h.confirmed ? ` ${Y} đã xác nhận.` : ' Chưa rõ vì sao; Thiên Cơ không đoán.'}`;
  if (h.key === 'returning') return `${Y} vừa trở lại sau quãng nghỉ.`;
  if (h.key === 'deadline-style') return h.value === 'early'
    ? `Khi được tự chọn, ${y} hay làm trước những việc còn xa hạn (${Math.round(h.share * 100)}% trong ${h.n} lần).`
    : `Việc còn xa hạn thường chưa được bắt đầu cho tới sát hạn (${h.notStarted} lần đã xếp mà chưa bắt đầu).`;
  if (h.key === 'free-choice') return h.signal === 'order'
    ? `Trong ngày, việc ${h.value} thường được ${y} làm trước (${h.n} lần quan sát).`
    : `Khi có thời gian dư, ${y} hay chọn việc ${h.value} (${Math.round(h.share * 100)}% số lần tự chọn).`;
  if (h.key === 'stated') return `${Y} muốn phát triển: ${h.value}.` + (h.gap ? ` Hai tuần qua nó nhận dưới 10% thời gian.` : '');
  if (h.key === 'possible') return `Có vẻ ${y} hay tìm tới ${h.value}. Đây có phải điều ${y} muốn phát triển không? (Chỉ là câu hỏi.)`;
  return h.id;
}

export function diagnosisText(d, reg) {
  const y = T[reg].you;
  const order = Object.entries(d.posterior).sort((a, b) => b[1] - a[1]);
  const lines = order.map(([c, p]) => `${causeText(c)}: ${Math.round(p * 100)}%${d.rejected.includes(c) ? ' (đã bị bác)' : ''}`);
  const f = d.facts;
  const facts = `Trong ${f.days} ngày: ${f.notPlanned} ngày không có chỗ trong kế hoạch, ${f.plannedFull} lần xếp bước đầy đủ (xong ${f.fullDone}), ${f.plannedSmall} lần xếp bước nhỏ (xong ${f.smallDone}), ${f.notStarted} lần đã xếp mà chưa bắt đầu.`;
  return {facts, lines, verdict: d.settled ? `Khả năng lớn nhất: ${causeText(d.top)}.` : `Chưa đủ căn cứ để chọn một nguyên nhân.`,
    treatment: d.treatment?.text ?? null};
}

export function experimentText(e, reg) {
  const y = T[reg].you;
  const what = e.goalId ? `bước ${e.action.minutes} phút cho mục tiêu, ${e.action.perWeek} lần/tuần` : `${e.action.minutes} phút ${e.field}, ${e.action.perWeek} buổi/tuần${e.action.part ? ', buổi ' + e.action.part : ''}`;
  return `Thử ${e.days} ngày: ${what}. Dự đoán: ${e.prediction.text} ${e.stop}`;
}
