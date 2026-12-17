// Tạo một bản sao lưu MẪU (dữ liệu giả lập của tình huống "traces", không phải dữ liệu thật) để thử nút nạp bản sao.
//   node lab/tn1/eval/make-sample-save.mjs [/tmp/mau-ban-luu.json]
import {writeFileSync} from 'node:fs';
import {buildTraces} from '../sim/fixture-16h.js';
const out = process.argv[2] ?? '/tmp/mau-ban-luu.json';
const state = buildTraces().holder.state;
state.diary = {'2026-12-16': 'NHAT-KY-MAU-KHONG-DUOC-GIU'};  // để kiểm rằng phòng thử bỏ nhật ký khi nạp
writeFileSync(out, JSON.stringify(state));
console.log('Đã ghi', out);
