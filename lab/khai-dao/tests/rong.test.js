// Tranh đầu rồng phải khớp các khung ghi trong mã, nếu không mắt và cận cảnh sẽ lệch khỏi mặt.
import test from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {DAU,CAN,O_MAT,TAM_MAT,chop} from '../ui/rong-ve.js';
const co=async k=>{const b=await readFile(new URL(`../assets/${k}.webp`,import.meta.url));assert.equal(b.toString('latin1',12,16),'VP8X');return [b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1];},gan=(a,b,ten)=>a.forEach((v,i)=>assert.ok(Math.abs(v-b[i])<=2,`${ten}: ${a} khác ${b}`));
test('ba tranh đầu rồng đúng cỡ; con mắt nằm giữa khung mắt và khung cận cảnh',async()=>{gan(await co('rong-dau'),DAU,'đầu');gan(await co('rong-can'),[CAN[2]*2,CAN[3]*2],'cận cảnh');gan(await co('rong-mat'),[O_MAT[2]*2*3,O_MAT[3]*2],'mắt');
  for(const [x,y,w,h] of [O_MAT,CAN])gan([x+w/2,y+h/2],TAM_MAT,'tâm mắt');});
test('rồng chớp mắt nhanh, vài giây một lần, lúc nào cũng trong khoảng 0..1',()=>{let khep=0,n=0;for(let t=-20;t<200;t+=1/120){const c=chop(t);assert.ok(c>=0&&c<=1);n++;if(c>0)khep++;}assert.ok(khep/n>.02&&khep/n<.1,'phần thời gian khép: '+khep/n);assert.ok(chop(.15)>.98);});
