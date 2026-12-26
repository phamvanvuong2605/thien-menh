import {spawn} from 'node:child_process';
export default (png,file)=>new Promise((ok,no)=>{const p=spawn('python3',['-c','import sys,io;from PIL import Image;Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB").save(sys.argv[1],quality=84,method=5)',file]);p.on('close',c=>c?no(Error('không ghi được '+file)):ok());p.stdin.end(png);});
