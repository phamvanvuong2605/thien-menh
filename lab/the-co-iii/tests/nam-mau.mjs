import { dauNam, CAU_HOI, so } from '../engine/tay-linh.js';
import { AI, tinVao } from '../engine/nguoi.js';

const G = Object.fromEntries(Object.entries(CAU_HOI).map(([k, c]) => [k, Object.keys(c.giai)])), T = ['va_mang', 'trong_truc', 'giu_nuoc', 'canh_lang', 'gieo_hat', 'giu_hat', 'xua_huou'];
/** Một năm mẫu dựng từ mầm: luật thật, điều mỗi người tin, ba lần giúp. */
export const nam = (m, o = {}) => { const r = (a, i) => a[Math.floor(so(m, 9, i) * a.length)]; return { s: dauNam(m), mam: m, L: Object.fromEntries(Object.keys(G).map((k, i) => [k, r(G[k], i)])), tin: Object.fromEntries(AI.map((a, i) => [a, tinVao(Object.fromEntries(Object.keys(G).map((k, j) => [k, r(G[k], 10 + i * 3 + j)])), 0.8)])), hoc: true, them: [3, 12, 21].map((t, i) => ({ tuan: t + Math.floor(so(m, 4, i) * 6), viec: r(T, 30 + i) })), ...o }; };

