import {execFileSync} from 'node:child_process';
import {cp,mkdir,mkdtemp,readFile,readdir,writeFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {transform} from 'esbuild';

const root=fileURLToPath(new URL('../',import.meta.url));
const android=join(root,'android');
const sdk=process.env.ANDROID_HOME;
const jdk=process.env.JAVA_HOME;
const key=process.env.THIEN_MENH_TRIAL_KEY;
if(!sdk||!jdk||!key||!process.env.THIEN_MENH_TRIAL_KEY_PASSWORD){
  throw Error('Set ANDROID_HOME, JAVA_HOME, THIEN_MENH_TRIAL_KEY and THIEN_MENH_TRIAL_KEY_PASSWORD.');
}

const windows=process.platform==='win32';
const executable=(directory,name)=>join(directory,name+(windows?'.exe':''));
const java=executable(join(jdk,'bin'),'java');
const sdkTools=join(sdk,'build-tools','35.0.0');
const platform=join(sdk,'platforms','android-35','android.jar');
const output=resolve(process.argv[2]||join(root,'work','Thien-Menh-Widget.apk'));
const scratch=join(root,'work');
await mkdir(scratch,{recursive:true});
const staging=await mkdtemp(join(scratch,'android-'));
const assets=join(staging,'assets');
const web=join(assets,'www');
let manifest=join(android,'AndroidManifest.xml');
if(process.argv.includes('--test-webview')){
  const source=await readFile(manifest,'utf8');
  manifest=join(staging,'AndroidManifest.xml');
  await writeFile(manifest,source.replace('<application ','<application android:debuggable="true" '));
}
const generated=join(staging,'generated');
const classes=join(staging,'classes');
const dex=join(staging,'dex');
const compiled=join(staging,'resources.zip');
const unsigned=join(staging,'unsigned.apk');
const aligned=join(staging,'aligned.apk');
const jar=executable(join(jdk,'bin'),'jar');
await Promise.all([mkdir(generated),mkdir(classes),mkdir(dex),mkdir(dirname(output),{recursive:true})]);

const run=(file,...args)=>execFileSync(file,args,{cwd:root,stdio:'inherit'});
const tool=(name,...args)=>run(executable(sdkTools,name),...args);
const jarTool=(name,...args)=>run(java,'-jar',join(sdkTools,'lib',name+'.jar'),...args);
const files=async (dir,extension)=>(await readdir(dir,{withFileTypes:true,recursive:true}))
  .filter(entry=>entry.isFile()&&entry.name.endsWith(extension))
  .map(entry=>join(entry.parentPath,entry.name));

run(process.execPath,join(root,'tools','build.js'),web);
await cp(join(android,'compat.js'),join(web,'android-compat.js'));
for(const page of ['index.html','combat-sandbox.html']){
  const path=join(web,page);
  const html=await readFile(path,'utf8');
  await writeFile(path,html.replace('<script type="module"','<script src="/android-compat.js"></script>\n<script type="module"'));
}
for(const directory of ['game','ui']){
  await Promise.all((await files(join(web,directory),'.js')).map(async path=>{
    const source=await readFile(path,'utf8');
    const {code}=await transform(source,{target:'chrome83',sourcefile:path});
    await writeFile(path,code);
  }));
}

tool('aapt2','compile','--dir',join(android,'res'),'-o',compiled);
tool('aapt2','link','--manifest',manifest,'-I',platform,'-A',assets,'--java',generated,
  '-o',unsigned,compiled);
run(executable(join(jdk,'bin'),'javac'),'-encoding','UTF-8','-source','11','-target','11','-Xlint:-options',
  '-classpath',platform,'-d',classes,...await files(join(android,'src'),'.java'),...await files(generated,'.java'));
run(java,'-cp',join(sdkTools,'lib','d8.jar'),'com.android.tools.r8.D8',
  '--min-api','30','--lib',platform,'--output',dex,...await files(classes,'.class'));
run(jar,'--update','--file',unsigned,'-C',dex,'classes.dex');
tool('zipalign','-f','4',unsigned,aligned);
jarTool('apksigner','sign','--ks',resolve(key),'--ks-key-alias','thien-menh-trial',
  '--ks-pass','env:THIEN_MENH_TRIAL_KEY_PASSWORD','--v4-signing-enabled','false','--out',output,aligned);
jarTool('apksigner','verify','--verbose',output);
console.log(output);
