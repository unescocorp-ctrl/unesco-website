/* node scripts/test_construction_workflows.cjs [absolute path to jsdom] */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),publicDir=path.join(root,'apps/web/public/san-pham');
const source=fs.readFileSync(path.join(publicDir,'unesco-construction-workflows.js'),'utf8');
const context={module:{exports:{}},console};vm.runInNewContext(source,context);const E=context.module.exports;
let count=0,seq=0;const checks=[];
function check(name,fn){fn();count++;checks.push(name);}
function command(s,type,args={}){return E.reduce(s,{type,requestId:'test-'+(++seq),rev:s.rev,...args});}
function ok(s,type,args={}){const r=command(s,type,args);assert.equal(r.ok,true,r.error);assert(E.valid(r.state));return r.state;}
function blocked(s,type,args={}){const before=JSON.stringify(s),r=command(s,type,args);assert.equal(r.ok,false);assert.equal(JSON.stringify(s),before);assert.equal(r.state,s);return r.error;}
let s=E.initial();
check('Bộ số gốc: 600 + 150 + 280 = 1030; phải thu 15',()=>{assert.equal(E.totals(s).forecast,1030);assert.equal(E.totals(s).due,15);assert.equal(E.totals(s).profit,-30);});
check('Ghi nhận 50 từ đơn giữ dự báo 1030',()=>{s=ok(s,'cost-recognize',{id:'PO-001',version:1,amount:50});assert.equal(E.totals(s).actual,650);assert.equal(E.totals(s).committed,100);assert.equal(E.totals(s).forecast,1030);});
for(const amount of [-1,0,101,NaN,Infinity,.001])check('Chặn chi phí sai: '+amount,()=>blocked(s,'cost-recognize',{id:'PO-001',version:2,amount}));
check('Chặn phiên bản cũ',()=>blocked(s,'cost-recognize',{id:'PO-001',version:1,amount:1}));
check('Chặn sửa đơn đã ghi nhận',()=>blocked(s,'order-edit',{id:'PO-001',version:2,amount:260}));
check('Nháp mua 30 chưa đổi dự báo',()=>{s=ok(s,'order-create',{title:'MFC mẫu',amount:30});assert.equal(E.totals(s).committed,100);assert.equal(E.totals(s).remaining,280);});
check('Chặn duyệt chưa trình',()=>blocked(s,'order-approve',{id:'PO-002',version:1,actor:'manager'}));
s=ok(s,'order-submit',{id:'PO-002',version:1});
for(const actor of ['maker','bot','unknown'])check('Chặn người duyệt '+actor,()=>blocked(s,'order-approve',{id:'PO-002',version:2,actor}));
check('Duyệt 30: giảm chưa cam kết, dự báo không đổi',()=>{s=ok(s,'order-approve',{id:'PO-002',version:2,actor:'manager'});assert.equal(E.totals(s).remaining,250);assert.equal(E.totals(s).committed,130);assert.equal(E.totals(s).forecast,1030);});
check('Sửa đơn đã duyệt đưa về nháp, trả phần cam kết',()=>{s=ok(s,'order-edit',{id:'PO-002',version:3,amount:60});assert.equal(s.orders[1].status,'draft');assert.equal(E.totals(s).remaining,280);assert.equal(E.totals(s).forecast,1030);});
check('Chặn ghi nhận đơn bị mất hiệu lực duyệt',()=>blocked(s,'cost-recognize',{id:'PO-002',version:4,amount:1}));
s=ok(s,'order-submit',{id:'PO-002',version:4});
check('Chặn quản lý duyệt 60 vượt hạn mức',()=>blocked(s,'order-approve',{id:'PO-002',version:5,actor:'manager'}));
check('Giám đốc duyệt 60 và ghi nhận 20 không tính trùng',()=>{s=ok(s,'order-approve',{id:'PO-002',version:5,actor:'director'});s=ok(s,'cost-recognize',{id:'PO-002',version:6,amount:20});assert.equal(E.totals(s).actual,670);assert.equal(E.totals(s).committed,140);assert.equal(E.totals(s).remaining,220);assert.equal(E.totals(s).forecast,1030);});
check('Chặn nghiệm thu vượt phạm vi chưa có phụ lục',()=>blocked(s,'acceptance-submit'));
s=ok(s,'amendment-submit');
check('Phụ lục chờ duyệt không đổi hợp đồng',()=>assert.equal(s.contract,1000));
for(const actor of ['manager','maker','bot'])check('Chặn người duyệt phụ lục '+actor,()=>blocked(s,'amendment-approve',{actor}));
check('Duyệt phụ lục không tự tăng nghiệm thu, tiền thu',()=>{s=ok(s,'amendment-approve',{actor:'director'});assert.equal(s.contract,1010);assert.equal(s.scope,110);assert.equal(s.signed,100);assert.equal(E.totals(s).due,15);assert.equal(E.totals(s).profit,-20);});
check('Chặn duyệt lại phụ lục',()=>blocked(s,'amendment-approve',{actor:'director'}));
s=ok(s,'acceptance-submit');
for(const actor of ['maker','bot'])check('Chặn tự ký nghiệm thu '+actor,()=>blocked(s,'acceptance-approve',{actor}));
check('Ký bổ sung: 110 - 5.5 - 20 - 60 = 24.5',()=>{s=ok(s,'acceptance-approve',{actor:'manager'});assert.equal(s.signed,110);assert.equal(E.totals(s).retained,5.5);assert.equal(E.totals(s).due,24.5);});
check('Chặn ký biên bản lần hai',()=>blocked(s,'acceptance-approve',{actor:'manager'}));
check('Khoản thu 10 giảm còn phải thu 14.5',()=>{s=ok(s,'receipt-add',{ref:' GB-2026-129 ',amount:10});assert.equal(E.totals(s).due,14.5);});
check('Chặn mã trùng dù viết thường hoặc thêm khoảng trắng ngoài',()=>blocked(s,'receipt-add',{ref:' gb-2026-129 ',amount:1}));
for(const args of [{ref:'NEW-01',amount:15},{ref:'NEW-01',amount:0},{ref:'a',amount:1},{ref:'AA BB',amount:1},{ref:'<script>',amount:1}])check('Chặn khoản thu không hợp lệ '+JSON.stringify(args),()=>blocked(s,'receipt-add',args));
check('Thu đủ còn 0; không cho thu quá',()=>{s=ok(s,'receipt-add',{ref:'GB-2026-130',amount:14.5});assert.equal(E.totals(s).due,0);blocked(s,'receipt-add',{ref:'GB-2026-131',amount:1});});
check('Dữ liệu hồi phục giữ chống trùng',()=>{s=E.decode(JSON.stringify(s));assert(E.valid(s));blocked(s,'receipt-add',{ref:'GB-2026-129',amount:1});});
check('Chặn gửi lại cùng mã yêu cầu',()=>blocked(s,'order-create',{title:'x',amount:1,requestId:s.requests[0]}));
check('Chặn toàn bộ thay đổi khi ngoại tuyến',()=>blocked(s,'order-create',{title:'x',amount:1,offline:true}));
check('Chặn lệnh từ phiên dữ liệu cũ',()=>blocked(s,'order-create',{title:'x',amount:1,rev:0}));
check('Chặn dữ liệu lưu hỏng',()=>{assert.equal(E.decode('{broken'),null);const bad=E.initial();bad.orders[0].recognized=300;assert.equal(E.decode(JSON.stringify(bad)),null);});
check('Nhật ký đủ số thao tác và phiên bản',()=>{assert.equal(s.events.length,s.rev);assert.equal(s.requests.length,s.rev);assert(s.events.every((e,i)=>e.rev===i+1));});

let domCount=0;
if(process.argv[2]){
 const {JSDOM,VirtualConsole}=require(process.argv[2]);
 const html=fs.readFileSync(path.join(publicDir,'unesco-construction-demo.html'),'utf8');
 const scripts=[...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
 function app(stored){const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/navigation|Not implemented/.test(e.message))errors.push(e.message);});const dom=new JSDOM(html,{url:'https://www.unescosoft.com/san-pham/unesco-construction-demo.html',runScripts:'outside-only',virtualConsole:vc});const w=dom.window;w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;};w.URL.createObjectURL=()=> 'blob:sample';w.URL.revokeObjectURL=()=>{};if(stored)w.localStorage.setItem('unesco-construction-workflow-2.1',stored);for(const script of scripts)vm.runInContext(script,dom.getInternalVMContext());for(const runtime of [...html.matchAll(/<script[^>]*src="([^"?]+)(?:\?[^"\x20]*)?"[^>]*><\/script>/g)])vm.runInContext(fs.readFileSync(path.join(publicDir,runtime[1]),"utf8"),dom.getInternalVMContext());return {dom,w,d:w.document,errors};}
 let a=app();let {w,d}=a;
 const click=(selector)=>{const el=d.querySelector(selector);assert(el,'Missing '+selector);assert(!el.disabled,'Disabled '+selector);el.click();};
 const fill=(id,value)=>{const el=d.getElementById(id);assert(el,'Missing '+id);el.value=value;};
 check('DOM: mở đủ 20 phân hệ và 80 tab không lỗi',()=>{for(const m of w.UNESCO_DESIGN.modules){w.UNESCO_DESIGN.go(m.id);assert.equal(d.querySelector('h1').textContent,m.name);for(let i=0;i<4;i++){click('[data-tab="'+i+'"]');assert.equal(d.querySelector('[data-tab="'+i+'"]').getAttribute('aria-selected'),'true');domCount++;}}assert.equal(a.errors.length,0,a.errors.join('\n'));});
 check('DOM: lưu đơn, trình, chặn BOT, duyệt quản lý',()=>{w.UNESCO_DESIGN.go('M08');click('[data-action="wf-new"]');fill('wfTitle','Vật tư thử');fill('wfAmount','30');click('[data-action="wf-save-order"]');click('[data-action="wf-submit"][data-id="PO-002"]');click('[data-action="wf-approve"][data-id="PO-002"]');fill('wfActor','bot');click('[data-action="wf-confirm-approve"]');assert.match(d.querySelector('#wfMessage').textContent,/BOT/);fill('wfActor','manager');click('[data-action="wf-confirm-approve"]');assert.match(d.querySelector('#wfMessage').textContent,/Duyệt PO-002/);});
 check('DOM: M08 ghi 50, M16 và M00 cùng dự báo',()=>{click('[data-action="wf-recognize"][data-id="PO-001"]');fill('wfAmount','50');click('[data-action="wf-confirm-cost"]');w.UNESCO_DESIGN.go('M16');assert.match(d.querySelector('#main').textContent,/650/);assert.match(d.querySelector('#main').textContent,/1\.030/);w.UNESCO_DESIGN.go('M00');assert.match(d.querySelector('#main').textContent,/1\.030/);});
 check('DOM: nhãn nguồn và chân trang theo đúng phiên',()=>{w.UNESCO_DESIGN.go('M00');assert.match(d.querySelector('.statusbar').textContent,/Giao diện 2\.2/);assert(!d.querySelector('.statusbar').textContent.includes('2.0'));const rev=JSON.parse(w.localStorage.getItem('unesco-construction-workflow-2.1')).rev;assert.match(d.querySelector('#copilot [data-action="ai-source"]').textContent,new RegExp('phiên '+rev));});
 check('DOM: giữ đúng căn cứ tiến độ và mô phỏng quyền',()=>{click('#copilot [data-action="insight"][data-index="1"]');assert.match(d.querySelector('#drawer').textContent,/KH-003/);w.UNESCO_DESIGN.go('M19');click('#copilot [data-action="insight"][data-index="0"]');assert.match(d.querySelector('#drawer').textContent,/Mô phỏng quyền/);});
 check('DOM: phụ lục và nghiệm thu cùng cập nhật công nợ',()=>{w.UNESCO_DESIGN.go('M05');click('[data-action="wf-amend-submit"]');click('[data-action="wf-amend-approve"]');fill('wfActor','director');click('[data-action="wf-confirm-amend"]');w.UNESCO_DESIGN.go('M14');click('[data-action="wf-accept-submit"]');click('[data-action="wf-accept-approve"]');fill('wfActor','manager');click('[data-action="wf-confirm-accept"]');w.UNESCO_DESIGN.go('M15');assert.match(d.querySelector('#main').textContent,/24,5/);});
 check('DOM: thu 10 và chặn trùng, kết quả còn 14.5',()=>{click('[data-action="wf-receipt"]');fill('wfAmount','10');click('[data-action="wf-confirm-receipt"]');assert.match(d.querySelector('#wfMessage').textContent,/Phân bổ/);click('[data-action="wf-duplicate"]');assert.match(d.querySelector('#drawer').textContent,/đã phân bổ/);w.UNESCO_DESIGN.go('M00');assert.match(d.querySelector('#main').textContent,/14,5/);});
 check('DOM: tải lại phiên giữ trạng thái và lịch sử',()=>{const stored=w.localStorage.getItem('unesco-construction-workflow-2.1');a.dom.window.close();a=app(stored);({w,d}=a);assert.match(d.querySelector('#main').textContent,/14,5/);click('[data-action="wf-history"]');assert.match(d.querySelector('#drawer').textContent,/GB-2026-129/);});
 check('DOM: AI giải thích theo phiên hiện tại',()=>{w.UNESCO_DESIGN.go('M15');fill('tableSearch','');const input=d.querySelector('#aiForm input');input.value='Công nợ còn phải thu?';d.querySelector('#aiForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));assert.match(d.querySelector('#drawer').textContent,/14,5/);});
 check('DOM: trạng thái offline chặn thay đổi',()=>{w.UNESCO_DESIGN.go('M08');click('[data-action="offline"]');click('[data-action="wf-new"]');fill('wfTitle','Ngoại tuyến');fill('wfAmount','10');click('[data-action="wf-save-order"]');assert.match(d.querySelector('#wfMessage').textContent,/ngoại tuyến/);click('[data-action="offline"]');});
 check('DOM: đặt lại có bước xác nhận, giữ nháp cũ riêng',()=>{click('[data-action="wf-history"]');click('[data-action="wf-reset"]');assert(d.querySelector('[data-action="wf-confirm-reset"]'));click('[data-action="wf-confirm-reset"]');w.UNESCO_DESIGN.go('M15');assert.match(d.querySelector('#main').textContent,/15 tr/);assert.equal(w.localStorage.getItem('unesco-construction-workflow-2.1'),null);assert.equal(a.errors.length,0,a.errors.join('\n'));});
 a.dom.window.close();
}
const result={passed:count,domTabChecks:domCount,checks};
console.log(JSON.stringify(result,null,2));
