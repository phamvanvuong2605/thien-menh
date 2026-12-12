// Phục vụ thư mục nghiên cứu để mở các phòng thử (ES modules cần http, không chạy được bằng file://).
// Dùng: node design/research/gr02-vertical-slice/tools/serve-labs.mjs  → mở http://127.0.0.1:5177/labs/
import {serve} from './capture.mjs';
const {srv,base}=await serve();
console.log('Phòng thử: '+base+'/labs/  (Ctrl+C để dừng)');
process.on('SIGINT',()=>{srv.close();process.exit(0);});
