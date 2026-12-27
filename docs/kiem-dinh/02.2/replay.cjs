// Execute selected original scenarios, unchanged assertions, one context at a time.
const fs=require('node:fs');
const src=fs.readFileSync('tools/review-tabs.cjs','utf8')
  .replace('chromium.launch()', "chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'})");
const start=src.indexOf('const queue=[...steps]');
const end=src.indexOf("console.log('lỗi trang'",start);
if(start<0||end<0)throw Error('Unexpected harness version');
const script=src.slice(0,start)+`
for(const n of process.argv.slice(3)){
  try{await steps[Number(n)-1]();}
  catch(e){bad++;console.log('Scenario',n,e.message);}
  finally{for(const context of b.contexts())await context.close();}
}
`+src.slice(end);
require('node:vm').runInNewContext(script,{require,process,console,Buffer,setTimeout,clearTimeout});
