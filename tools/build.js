import {cp,mkdir,rm} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const output=new URL('dist/',root);
await rm(output,{recursive:true,force:true,maxRetries:3,retryDelay:100});
await mkdir(output,{recursive:true});
await Promise.all(['index.html','combat-sandbox.html','assets','game','ui'].map(entry=>
  cp(new URL(entry,root),new URL(entry,output),{recursive:true})
));
