// Vẽ thung lũng từ trạng thái. Mọi nét đều là số thật của thế giới: suối rộng hẹp, trúc dày thưa, kho đầy vơi.
import { mua, troi } from '../engine/tay-linh.js';
const R = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const TROI = { Xuân: ['#dfe8e2', '#f3efe2'], Hạ: ['#cfe0e6', '#f1eedd'], Thu: ['#e9dcc6', '#f5ecd9'], Đông: ['#d3d8de', '#ecebe6'] };
const DAT = { Xuân: '#a9b98c', Hạ: '#96ad78', Thu: '#c0ac78', Đông: '#c3c2b4' };
const LUA = { Xuân: '#7fa15a', Hạ: '#6f9a4a', Thu: '#c99a3c', Đông: '#b3a684' };
const CHO = { va_mang: [430, 292], giu_nuoc: [330, 262], trong_truc: [250, 300], canh_lang: [716, 262], hai_thao: [830, 330], giu_hat: [812, 338], gieo_hat: [848, 344], don_cui: [214, 312], ren: [612, 300], xua_huou: [770, 250], nghi: null };
const NHA = { an: [560, 306], lam: [690, 314], dao: [628, 304] }, AO = { an: '#3f5f73', lam: '#6d7d3f', dao: '#8c4a33' };
export const KT = [960, 420];
export function ve(c, s, t, viec = {}, ban = [], mam = 1, pha = 0, tinh = false) {
  const m = mua(t), r = troi(mam, t), [W, H] = KT; c.clearRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, 0, 260), T = r.loai === 'mưa lớn' ? ['#8f9aa3', '#c9cdc9'] : r.loai === 'hạn' ? ['#efdcb4', '#f7eccf'] : TROI[m]; g.addColorStop(0, T[0]); g.addColorStop(1, T[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const nui = (y, bien, mau, h) => { c.fillStyle = mau; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 12) c.lineTo(x, y - bien * (Math.sin(x / 97 + h) * 0.5 + Math.sin(x / 41 + h * 2) * 0.22 + Math.sin(x / 190 + h * 3))); c.lineTo(W, H); c.fill(); };
  nui(150, 52, m === 'Đông' ? '#b9c1c6' : '#a9b9b8', 1.2); nui(196, 34, m === 'Đông' ? '#a3adad' : '#8aa296', 4.1); nui(250, 10, DAT[m], 2);
  // suối từ núi xuống, rộng hẹp theo nước nguồn
  const w = 3 + s.nguon * 0.42, x0 = 300; c.fillStyle = '#6f97a8'; c.beginPath(); c.moveTo(x0 - 1, 176); c.bezierCurveTo(x0 + 26, 230, x0 - 60 - w * 0.4, 280, x0 - 40 - w, H); c.lineTo(x0 - 40 + w, H); c.bezierCurveTo(x0 - 50 + w * 0.5, 280, x0 + 34, 230, x0 + 2, 176); c.fill();
  // rừng xa: hươu và sói
  for (let i = 0; i < 26; i++) { const x = 690 + R(i) * 260, y = 236 + R(i + 40) * 14; c.fillStyle = m === 'Đông' ? '#7d8a83' : '#5f7a62'; c.beginPath(); c.moveTo(x, y - 30 - R(i + 9) * 16); c.lineTo(x - 8, y); c.lineTo(x + 8, y); c.fill(); }
  const thu = (x, y, k, mau, soi) => { c.fillStyle = mau; c.beginPath(); c.ellipse(x, y, 7 * k, 3.4 * k, 0, 0, 7); c.fill(); c.fillRect(x - 5 * k, y, 1.3 * k, 6 * k); c.fillRect(x + 4 * k, y, 1.3 * k, 6 * k); c.beginPath(); c.ellipse(x + 8 * k, y - (soi ? 1 : 5) * k, 2.8 * k, 2 * k, 0, 0, 7); c.fill(); if (!soi) { c.strokeStyle = mau; c.lineWidth = k; c.beginPath(); c.moveTo(x + 6 * k, y - 1); c.lineTo(x + 8 * k, y - 5 * k); c.moveTo(x + 8 * k, y - 6 * k); c.lineTo(x + 6 * k, y - 10 * k); c.moveTo(x + 8 * k, y - 6 * k); c.lineTo(x + 11 * k, y - 10 * k); c.stroke(); } };
  for (let i = 0; i < Math.round(s.huou / 9); i++) thu(700 + R(i + 60) * 235 + (tinh ? 0 : Math.sin(pha / 40 + i) * 5), 254 + R(i + 80) * 12, 0.85, '#9a7048', false);
  const xuong = viec.soi; for (let i = 0; i < Math.round(s.soi / 13); i++) thu((xuong ? 668 + i * 17 : 880 + R(i + 20) * 60), (xuong ? 282 + (i % 2) * 8 : 246 + i * 5), 0.95, '#454b52', true);
  // trúc trên bờ
  const n = Math.round(s.truc * 0.75); for (let i = 0; i < n; i++) { const ben = i % 3 ? -1 : 1, y = 262 + R(i + 100) * 130, x = x0 - 40 + ben * (w + 14 + R(i + 200) * (ben < 0 ? 180 : 46)), h = 42 + R(i + 300) * 40, ng = tinh ? 0 : Math.sin(pha / 22 + i) * (r.mua / 14); c.strokeStyle = ['#5f7f52', '#6f9160', '#4d6c48'][i % 3]; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 1, y - h / 2, x + 3 + ng, y - h); c.stroke(); c.lineWidth = 1; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(x + 2 + ng * (q / 5), y - h * (0.45 + q * 0.16)); c.lineTo(x + (q % 2 ? 14 : -10) + ng, y - h * (0.45 + q * 0.16) - 3); c.stroke(); } }
  // ruộng
  for (let h = 0; h < 5; h++) { const y = 330 + h * 17; c.fillStyle = `rgba(111,151,168,${(0.1 + 0.4 * Math.min(1, s.nguon / 60) * s.mang / 100).toFixed(2)})`; c.beginPath(); c.moveTo(420 - h * 16, y); c.lineTo(740 + h * 12, y); c.lineTo(746 + h * 12, y + 12); c.lineTo(412 - h * 16, y + 12); c.fill(); if (s.lua > 1) { c.strokeStyle = LUA[m]; c.lineWidth = 1.4; for (let i = 0; i < 46; i++) { const x = 420 - h * 14 + i * (330 + h * 24) / 46, k = 2 + s.lua * 0.2 + R(i + h * 50) * 3; c.beginPath(); c.moveTo(x, y + 11); c.lineTo(x + (tinh ? 1 : Math.sin(pha / 18 + i) * 1.5), y + 11 - k); c.stroke(); } } }
  // máng nước: từng đoạn, hỏng thì đứt
  c.lineWidth = 5; for (let i = 0; i < 12; i++) { const x = 306 + i * 13, y = 266 + i * 3.2, lanh = s.mang > (i * 37 % 12) * 6.5 + 8; c.strokeStyle = lanh ? '#7b5b3c' : 'rgba(123,91,60,.28)'; c.beginPath(); c.moveTo(x, y + (lanh ? 0 : 7)); c.lineTo(x + 12, y + 3 + (lanh ? 0 : 11)); c.stroke(); }
  // nhà, kho, lò
  const nha = (x, y, k, mai) => { c.fillStyle = '#d9c8a5'; c.fillRect(x - 17 * k, y - 16 * k, 34 * k, 18 * k); c.fillStyle = mai; c.beginPath(); c.moveTo(x - 26 * k, y - 15 * k); c.quadraticCurveTo(x, y - 24 * k, x, y - 35 * k); c.quadraticCurveTo(x, y - 24 * k, x + 26 * k, y - 15 * k); c.fill(); };
  nha(540, 290, 1, '#7a6a55'); nha(610, 286, 0.9, '#6d5346'); nha(676, 296, 1, '#7d7358');
  c.fillStyle = '#5a4a3a'; c.fillRect(566, 268, 26, 30); c.fillStyle = '#e0b04c'; const hk = 26 * Math.min(1, s.luong / 85); c.fillRect(568, 296 - hk, 22, hk);
  if (viec.lam?.dao === 'ren') { c.fillStyle = 'rgba(224,112,50,.85)'; c.beginPath(); c.arc(620, 293, 4, 0, 7); c.fill(); }
  // vạt linh thảo
  for (let i = 0; i < Math.round(s.thao * 0.8); i++) { const x = 790 + R(i + 400) * 150, y = 318 + R(i + 500) * 74; c.strokeStyle = '#5f8a63'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 8); c.stroke(); c.fillStyle = m === 'Đông' ? '#c9cfd4' : ['#b9a2d8', '#d9c4ea', '#8fb7c9'][i % 3]; c.beginPath(); c.arc(x, y - 9, 2.4, 0, 7); c.fill(); }
  const nguoi = (x, y, ao, dam) => { c.fillStyle = ao; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x - 2.6, y - 14); c.lineTo(x + 2.6, y - 14); c.lineTo(x + 5, y); c.fill(); c.fillStyle = '#e9cfae'; c.beginPath(); c.arc(x, y - 17, 3.2, 0, 7); c.fill(); c.fillStyle = dam ? '#b23a2e' : '#4a3f35'; c.beginPath(); c.moveTo(x - 6, y - 18); c.lineTo(x, y - 23); c.lineTo(x + 6, y - 18); c.fill(); };
  ['an', 'lam', 'dao'].forEach((a, i) => { const p = CHO[viec.lam?.[a]] || NHA[a]; nguoi(p[0] + i * 11, p[1] + i * 3, AO[a]); });
  ban.forEach((v, i) => { const p = CHO[v]; if (p) nguoi(p[0] - 15 - i * 10, p[1] + 6, '#efe9dc', true); });
  if (viec.lo) { c.fillStyle = '#8a6a4a'; c.beginPath(); c.ellipse(x0 + 20, 292, 34, 12, 0.3, 0, 7); c.fill(); }
  if (r.mua > 9) { c.strokeStyle = r.loai === 'mưa lớn' ? 'rgba(60,80,95,.5)' : 'rgba(90,115,125,.24)'; c.lineWidth = 1; const k = Math.min(240, r.mua * 5); for (let i = 0; i < k; i++) { const x = R(i + 700) * (W + 60), y = (R(i + 900) * H + (tinh ? 0 : pha * (r.loai === 'mưa lớn' ? 9 : 5))) % H; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 14); c.stroke(); } }
  if (m === 'Đông' && r.mua > 4) { c.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc(R(i + 30) * W, (R(i + 70) * H + (tinh ? 0 : pha * 0.9)) % H, 1.4, 0, 7); c.fill(); } }
}
