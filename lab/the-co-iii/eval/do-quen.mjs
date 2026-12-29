// Dò ngưỡng thói quen trên mầm dựng 1–60. In bộ tốt nhất; chép tay vào engine/nguoi.js.
import { dauNam, so } from '../engine/tay-linh.js'; import { chayNam, Q, NGUOI, AI } from '../engine/nguoi.js';
const gia = () => { let g = 0; for (let i = 1; i <= 60; i++) { const { cuoi, nk } = chayNam({ s: dauNam(i), mam: i, cach: 'quen' }); for (const a of AI) g += NGUOI[a].lo(cuoi) + nk.reduce((n, z) => n + NGUOI[a].lo(z.sau), 0) / 36; } return g / 60; };
let nhat = { ...Q }, it = gia(), k = 0; console.log('đầu', it.toFixed(1));
for (let v = 0; v < 2500; v++) { const thu = { ...nhat }; for (const x of Object.keys(thu)) if (so(v, 1, k++) < 0.35) thu[x] = Math.round(Math.max(0, Math.min(90, thu[x] + 30 * (so(v, 2, k++) - 0.5)))); Object.assign(Q, thu); const g = gia(); if (g < it) { it = g; nhat = thu; } }
console.log(it.toFixed(1), JSON.stringify(nhat));
