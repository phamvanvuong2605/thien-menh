import {cp,mkdir} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const output=new URL('dist/',root);
await mkdir(output,{recursive:true});
await Promise.all(['index.html','combat-sandbox.html','assets','game','ui'].map(entry=>
  cp(new URL(entry,root),new URL(entry,output),{recursive:true})
));
