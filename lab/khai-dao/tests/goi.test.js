// Người chơi Windows mở đúng tệp trong phat-hanh/, nên tệp ấy phải luôn đi cùng mã nguồn.
// Trượt bài này thì chạy: node lab/khai-dao/tools/goi.mjs
import test from 'node:test';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';import {mkdtempSync,readFileSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import {fileURLToPath} from 'node:url';
test('bản một tệp trong phat-hanh khớp mã nguồn hiện tại',()=>{
  const d=mkdtempSync(join(tmpdir(),'khai-dao-')),ra=join(d,'KhaiDao.html');
  try{execFileSync(process.execPath,[fileURLToPath(new URL('../tools/goi.mjs',import.meta.url)),ra],{stdio:'pipe'});assert.ok(readFileSync(ra).equals(readFileSync(new URL('../phat-hanh/KhaiDao.html',import.meta.url))),'phat-hanh/KhaiDao.html cũ hơn mã nguồn: chạy node lab/khai-dao/tools/goi.mjs');}finally{rmSync(d,{recursive:true,force:true});}
});
