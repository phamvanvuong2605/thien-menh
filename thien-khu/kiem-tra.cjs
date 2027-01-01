// Run with Node 18+ in this directory. No user data is read or changed.
const html = require('node:fs').readFileSync(__dirname+'/ThienKhu.html','utf8')
const script = html.split('<script>')[1].split('\nboot()\n')[0]
function test(script){

// Offline V8 logic tests. No native browser, disk, or network.
const mem={}, nodes={}, loc={hash:''}, fake={querySelector:k=>nodes[k]??={value:'',style:{},showModal(){},close(){},querySelector(){return {}}}}
const historyStub={replaceState(){},pushState(a,b,url){loc.hash=url}}
let serial=0
const mockStorage={getItem:k=>mem[k],setItem:(k,v)=>mem[k]=v}
let input, alerts=[]
function formData(){return Object.entries(input)}
const run=Function('window','document','location','history','scrollY','scrollTo','localStorage','crypto','FormData','alert',script+
";return (async()=>{"+String.raw`
function ok(v,t){if(!v)throw Error(t)}
await boot()
ok(page.innerHTML.includes('Đọc kết luận'),'home')
for(let k of Object.keys(nav)){go(k);ok(page.innerHTML.length>0,k)}
for(let x of rows)ok(detail(x).length>100,x.id)
go('find','the co')
ok(page.innerHTML.includes('Thế &amp; Cơ'),'search')
ok(get('kho/README.md').r.includes('Thiên Tàng'),'readme')
ok(filters()['Chưa duyệt tại đây'].length===156,'unreviewed')
ok(filters()['Chưa tích hợp'][0].id==='PR83','branch')
compare(kind('Nguyên mẫu')[0].id);compare(kind('Nguyên mẫu')[1].id);go('compare')
ok(page.innerHTML.match(/<iframe/g).length===2,'compare')
go('map','TT-TT-001');ok($('#scene').style.transform&&$('#map').innerHTML.includes('TT-LD-013'),'links')
await add({k:'Quyết định',t:'Test',state:'Duyệt',author:'Đề xuất AI',target:'HSCH-01'})
ok(!state(get('HSCH-01')),'AI')
await add({k:'Quyết định',t:'Test',state:'Duyệt',author:'Vương',target:'HSCH-01'})
await boot();ok(state(get('HSCH-01'))==='Duyệt','reload')
let old=validate(JSON.parse(JSON.stringify(book)));await add({k:'Ghi chú',t:'test2'});await save(old)
ok(book.events.length===2,'restore')
task('HSCH-01')
await form.onsubmit({preventDefault(){}})
ok(kind('Nhiệm vụ')[0].s.includes('HSCH-01')&&kind('Nhiệm vụ')[0].s.includes('Vương · Duyệt'),'prompt')
await add({k:'Tài sản',t:'mất tệp',p:'gone.png'})
ok(filters()['Cần nối lại tệp'].length===1,'missing')
ok(new Set(base.map(x=>x.id)).size===base.length,'unique sources')
ok(kind('Công trình').length===29&&kind('PR').length===67&&kind('Nhánh').length===23,'coverage')
ok(filters()['Đã gộp vào main'].length===5&&filters()['Gộp vào nhánh khác'].length===2,'merge target')
ok(filters()['Đóng mà chưa gộp'].length===35,'closed')
for(let id of ['CT5','CT6'])ok(evidence(get(id)).some(x=>x.id==='gh:Vấn đề:81'),'shared issue')
ok(evidence(get('CT7')).some(x=>x.id==='gh:PR:28'),'chiem cot')
go('detail','CT12');ok(page.innerHTML.includes('Linh Thụ'),'art')
go('home');ok(page.innerHTML.includes('Đối chiếu Ngày 1'),'priority')
await add({k:'Quyết định',author:'Vương',state:'Bảo lưu',target:'gh:Vấn đề:81',t:'test'})
go('home');ok(!page.innerHTML.includes('Đối chiếu Ngày 1'),'respect decision')
for(let keep of [true,false]){
 tie('CT16',keep);FormData.set({ref:'gh:PR:28'});await form.onsubmit({preventDefault(){}})
 await boot();ok(evidence(get('CT16')).some(x=>x.id==='gh:PR:28')===keep,'link edit')
}
ok(validate(JSON.parse(JSON.stringify(book))).events.length>0,'export')
go('atlas','CT5')
ok(page.innerHTML.includes('Truyền Đạo')&&page.innerHTML.includes('81'),'shared sources')
go('gap','CT3:2')
ok(stages(get('CT3'))[2].length===2&&stages(get('CT7'))[2].length===2,'trial links')
go('mirror','CT5~2026-12-01~2026-12-31')
ok(page.innerHTML.includes('Diễn tiến'),'time range')
duel(1)
ok(page.innerHTML.includes('Chạy cả hai')&&page.innerHTML.match(/<iframe/g).length===2,'shared input')
extra=[{k:'Bàn giao mới',t:'Luyện Tâm',v:'a',id:'in:demo.md',d:date()}];rebuild()
ok(fresh().length===1&&pool(get('CT5')).some(x=>x.id==='in:demo.md'),'intake')
await checked('in:demo.md');ok(!fresh().length,'seen')
extra[0].v='b';rebuild();ok(fresh().length===1,'revision')
go('home','focus')
ok(deskID==='in:demo.md','newest intake first')
await pin4('CT5');await boot();go('home','pins')
ok(deskID==='CT5'&&pins().length===1,'pin and reload')
await pin4('CT5');ok(!pins().length,'unpin')
go('home','wait');let target=deskID
quick(target);FormData.set({state:'Bảo lưu',reason:'Nội dung thử',effect:'Chờ'});await form.onsubmit({preventDefault(){}})
ok(state(get(target))==='Bảo lưu'&&!filters()['Chờ quyết định'].some(x=>x.id===target),'decision removes queued record')
go('home','work');let jobId=deskID
ok(get(jobId).k==='Nhiệm vụ','work queue')
result4(jobId);FormData.set({t:'Đã trả kết quả',origin:'Thử'});await form.onsubmit({preventDefault(){}})
ok(!deskRows.length&&!state(get(jobId)),'result without approval')
go('tasks','Có kết quả');ok(page.innerHTML.includes('Xem kết quả'),'closed task')
return [kind('Tri thức').length,kind('Chuyển hóa').length,kind('Nguyên mẫu').length,base.length]
})()`)
input={target:'HSCH-01',t:'thử',agent:'Codex',context:'',scope:'đọc',out:'thử'}
formData.set=v=>{input=v}
return run({},fake,loc,historyStub,0,()=>{},mockStorage,{randomUUID:()=>String(++serial).padStart(36,'0')},formData,s=>alerts.push(s))

}
test(script).then(summary=>console.log('OK',summary)).catch(e=>{console.error(e);process.exitCode=1})
