import {serve} from './serve.js';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const port=4416;
const url='http://127.0.0.1:'+port+'/?view=today';
const server=serve({root,port,host:'127.0.0.1',onListening(){
  console.log('Thiên Mệnh · Hợp nhất 26/12 — '+url);
  console.log('Đây là bản nghiên cứu, dữ liệu riêng trên cổng '+port+'. Đóng cửa sổ này để dừng.');
  if(process.platform==='win32'){
    const opener=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',"Start-Process '"+url+"'"],{stdio:'ignore',windowsHide:true});
    opener.on('error',()=>console.log('Hãy tự mở URL ở trên trong Chrome/Edge.'));
  }
}});
server.once('error',e=>{
  console.error('Không thể mở cổng '+port+'. Có thể bản nghiên cứu đang chạy. Không mở nhầm bản khác. '+e.code);
  process.exitCode=1;
});
