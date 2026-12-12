// GP01 · D — Máy chủ tĩnh cho design/research (dùng lại máy chủ của Luồng C, chỉ import).
// Dùng: node design/research/gp01-sinh-menh/D-tich-hop/tools/serve.mjs [cổng] [--lan]
import {serve} from '../../C-ket-xuat-anh-sang-hieu-nang/tools/serve.mjs';
import {fileURLToPath} from 'node:url';
export {serve};
export const BASE_PATH='/gp01-sinh-menh/D-tich-hop/';
if(process.argv[1]===fileURLToPath(import.meta.url)){const lan=process.argv.includes('--lan');const port=+(process.argv.find(a=>/^\d+$/.test(a))||5198);
  const {base}=await serve(port,lan?'0.0.0.0':'127.0.0.1');console.log('Phòng thử tích hợp: '+base.replace('0.0.0.0','<địa-chỉ-máy>')+BASE_PATH+'  (Ctrl+C để dừng)');}
