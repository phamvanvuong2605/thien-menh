// Restore a separate playable copy from the commit-pinned Thiên Mệnh dist.
// Node.js 22+ only. Does not modify the input directory or any browser profile.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const [baseArg,outArg] = process.argv.slice(2);
if(!baseArg||!outArg){console.error('Usage: node restore.mjs /path/to/vanilla/dist /path/to/new/PLAY');process.exit(1)}
const base=fs.realpathSync(baseArg),out=path.resolve(outArg);
if(out===base||out.startsWith(base+path.sep)||fs.existsSync(out))throw Error('Destination must be a new directory outside the source.');
const manifest=JSON.parse(fs.readFileSync(path.join(here,'manifest.json'),'utf8'));
const safe=(root,p)=>{if(typeof p!=='string'||path.isAbsolute(p)||p.split(/[\\/]/).some(s=>s==='..'||!s))throw Error('Invalid path '+p);return path.join(root,...p.split('/'))};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
// Every baseline file is pinned and verified before writing any output.
for(const [rel,expected] of Object.entries(manifest.baseFiles)){
 const f=safe(base,rel);if(!fs.existsSync(f)||sha(fs.readFileSync(f))!==expected)throw Error('Wrong baseline or damaged file: '+rel);
}
const buffers=[];
for(const entry of manifest.changes){
 let b;
 if(entry.encoding==='utf8') b=fs.readFileSync(safe(here,entry.payload));
 else if(entry.encoding==='base64-parts') b=Buffer.from(entry.parts.map(x=>fs.readFileSync(safe(here,x),'utf8').trim()).join(''),'base64');
 else throw Error('Unsupported encoding');
 if(sha(b)!==entry.sha256||b.length!==entry.size)throw Error('Payload failed hash: '+entry.path);
 buffers.push([entry.path,b]);
}
fs.mkdirSync(out,{recursive:false});
for(const rel of Object.keys(manifest.baseFiles)){const dst=safe(out,rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(safe(base,rel),dst)}
for(const [rel,b] of buffers){const dst=safe(out,rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,b)}
// Output hashes include unchanged files and all replacements.
for(const [rel,expected] of Object.entries(manifest.candidateFiles)){
 const f=safe(out,rel);if(sha(fs.readFileSync(f))!==expected)throw Error('Restore candidate mismatch: '+rel)
}
console.log('Restored',Object.keys(manifest.candidateFiles).length,'verified candidate files;',buffers.length,'delta files to',out);
