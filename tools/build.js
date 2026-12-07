import {cp,mkdir} from 'node:fs/promises';
import {resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=new URL('../',import.meta.url);
const output=process.argv[2]?pathToFileURL(resolve(process.argv[2])+sep):new URL('dist/',root);
await mkdir(output,{recursive:true});
await Promise.all(['index.html','combat-sandbox.html','assets','game','ui'].map(entry=>
  cp(new URL(entry,root),new URL(entry,output),{recursive:true})
));
