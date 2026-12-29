// Ghép phiếu thành một tệp.   node lab/the-co/nguoi-that/dung.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const d = (f) => new URL(f, import.meta.url), s = readFileSync(d('phieu.html'), 'utf8').replace('/*TRANG*/', () => readFileSync(d('phieu.js'), 'utf8'));
writeFileSync(d('mot-chuyen-sap-nga-ngu.html'), s); console.log('đã ghép');
