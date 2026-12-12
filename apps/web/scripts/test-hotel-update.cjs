const {test}=require('node:test');
const A=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path');
// Test the exact updater shipped in the local build, including all persistence guards.
const html=fs.readFileSync(path.resolve(__dirname,'../dist/unesco-hotel-ai/demo/index.html'),'utf8');
const begin=html.indexOf('const DemoUpdate = (() => {');
const end=html.indexOf("if (typeof module !== 'undefined') module.exports = DemoUpdate;",begin);
A.ok(begin > 0 && end > begin);
const U=require('node:vm').runInThisContext('(()=>{'+html.slice(begin,end)+';return DemoUpdate;})()');
function storage() {
  const map=new Map();
  return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
}
const seed=()=>({rev:2,users:[{id:'U01',role:0,active:true}],orders:[]});
const stats=()=>({total:123});
function fixture(m={},initialURL='https://unescosoft.com/unesco-hotel-ai/demo/'){
  const nodes={},ev={},intervals={},requests=[],routes=[];
  let now=550000,release={product:'unesco-hotel-restaurant-ai',channel:'demo',version:'1.1.1',demoSchema:1,...m},allow=false;
  const vm={uid:'U01',form:null,persistent:true,d:seed(),m:2,tab:0,rights:[0,2],go:(...a)=>routes.push(a)};
  const doc={hidden:false,getElementById:id=>(nodes[id]??={}),addEventListener:(e,cb)=>ev[e]=cb};
  const win={
    location:{href:initialURL,protocol:new URL(initialURL).protocol,replace:x=>routes.push(x)},
    sessionStorage:storage(),localStorage:storage(),Date:{now:()=>now},confirm:()=>allow,
    addEventListener:(e,cb)=>ev[e]=cb,setTimeout:()=>1,clearTimeout:()=>{},
    setInterval:(cb,ms)=>intervals[ms]=cb,
    fetch:async(url,params)=>{
      requests.push([url.href,params]);
      if(release==='offline')throw Error();
      return {ok:true,json:async()=>release};
    }
  };
  win.localStorage.setItem(U.stateKey(1),JSON.stringify(vm.d));
  const api=U.attach(win,doc,vm,'1.1.0',1);
  return {doc,win,vm,nodes,api,ev,requests,routes,intervals,advance:ms=>now+=ms,
    release:x=>release=x,allow:()=>allow=true,wait:()=>new Promise(resolve=>setImmediate(resolve))};
}
test('So sánh số phiên bản theo từng thành phần, loại chuỗi lạ',()=>{
  for(const bad of ['2.0','1.1.0.1','1.1.10-rc1','01.2.3',null,{},'1.2.0/abc',3])A.equal(U.newer(bad,'1.1.0'),false);
  A.ok(U.newer('1.10.0','1.2.9'));A.ok(!U.newer('1.1.0','1.1.0'));A.ok(!U.newer('1.0.9','1.1.0'));
});
test('Kiểm tra đúng cùng miền khi mở trang, chu kỳ 5 phút và quay lại',async()=>{
  const t=fixture({version:'1.1.0'});await t.wait();
  const [url,options]=t.requests[0];
  A.equal(url,'https://unescosoft.com/unesco-hotel-ai/release.json');
  A.equal(options.credentials,'omit');A.equal(options.redirect,'error');A.equal(options.cache,'no-store');
  A.equal(t.nodes['demo-action'].textContent,'Kiểm tra cập nhật');
  t.advance(300000);await t.intervals[300000]();t.advance(4000);t.ev.visibilitychange();await t.wait();
  A.equal(t.requests.length,3);
  t.advance(180000);t.intervals[5000]();A.equal(t.routes.length,0);
});
test('Tự nâng sau 90 giây, bỏ qua URL từ tệp phiên bản và không tải hai lần',async()=>{
  const t=fixture({url:'https://example.org/other'});await t.wait();
  t.advance(89999);t.intervals[5000]();A.equal(t.routes.length,0);
  t.advance(1);t.intervals[5000]();t.intervals[5000]();
  A.deepEqual(t.routes,['https://unescosoft.com/unesco-hotel-ai/demo/?demoVersion=1.1.1']);
});
test('Không tải khi đang làm việc, chọn phòng, nhập liệu, xử lý, đóng tab hoặc đổi vai trò',async()=>{
  for(const props of [{busy:true},{sel:'S1'},{drawer:true},{form:{cmd:'route'}},{uid:''}]){
    const t=fixture();await t.wait();Object.assign(t.vm,props);t.advance(95000);t.intervals[5000]();A.equal(t.routes.length,0);
  }
  const t=fixture();await t.wait();t.advance(120000);t.ev.input();t.intervals[5000]();A.equal(t.routes.length,0);
  t.advance(95000);t.doc.hidden=true;t.intervals[5000]();A.equal(t.routes.length,0);
  t.doc.hidden=false;t.doc.activeElement={matches:()=>true};t.intervals[5000]();A.equal(t.routes.length,0);
});
test('Hoãn 30 phút kể cả khi kiểm tra lại',async()=>{
  const t=fixture();await t.wait();t.nodes['demo-later'].onclick();t.advance(1799999);
  await t.api.check();t.intervals[5000]();A.equal(t.routes.length,0);
  t.advance(1);t.intervals[5000]();A.equal(t.routes.length,1);
});
test('Thủ công cũng chặn biểu mẫu đang mở',async()=>{
  const t=fixture();await t.wait();t.vm.form={};t.nodes['demo-action'].onclick();A.equal(t.routes.length,0);
  t.vm.form=null;t.nodes['demo-action'].onclick();A.equal(t.routes.length,1);
});
test('Khi cấu trúc mới khác, cần xác nhận thủ công',async()=>{
  const t=fixture({demoSchema:2});await t.wait();t.advance(100000);t.intervals[5000]();t.nodes['demo-action'].onclick();A.equal(t.routes.length,0);
  t.allow();t.nodes['demo-action'].onclick();A.equal(t.routes.length,1);
});
test('Không lặp khi CDN trả lại HTML cũ',async()=>{
  const t=fixture({},'https://unescosoft.com/unesco-hotel-ai/demo/index.html?demoVersion=1.1.1');
  await t.wait();t.advance(120000);t.intervals[5000]();A.equal(t.routes.length,0);
});
test('Không tự tải khi bộ nhớ bị chặn hoặc trạng thái chưa lưu',async()=>{
  for(const k of ['localStorage','sessionStorage']){
    const t=fixture();await t.wait();Object.defineProperty(t.win,k,{get(){throw Error()}});t.advance(120000);t.intervals[5000]();A.equal(t.routes.length,0);
  }
  const t=fixture();await t.wait();t.vm.d.rev++;t.advance(120000);t.intervals[5000]();A.equal(t.routes.length,0);
});
test('Dữ liệu sai dạng không ghi đè và dữ liệu theo schema độc lập',()=>{
  const raw=storage(),wrong='{"schema":"old"}';raw.setItem(U.stateKey(1),wrong);
  A.equal(U.readState(()=>raw,1,seed,stats).persistent,false);
  A.equal(raw.getItem(U.stateKey(1)),wrong);A.equal(U.readState(()=>raw,2,seed,stats).persistent,true);
  const v={...seed(),rev:13};raw.setItem(U.stateKey(2),JSON.stringify(v));
  A.deepEqual(U.readState(()=>raw,2,seed,stats).saved,v);
  A.equal(U.readState(()=>{throw Error()},1,seed,stats).persistent,false);
});
test('Mất mạng, tệp lỗi, hạ phiên bản không buộc tải lại', async()=>{
  const t=fixture();await t.wait();
  for(const m of ['offline',{},null,{version:'1.0.0',channel:'demo',product:'unesco-hotel-restaurant-ai',demoSchema:1}]){
    t.release(m);await t.api.check();t.advance(200000);t.intervals[5000]();A.equal(t.routes.length,0);
  }
});
test('Trang web công khai không dùng API nội bộ hay nhập thông tin xác thực',()=>{

  for(const term of ['this.api(', 'async api(', "method:'POST'", 'type="password"', 'U01 dùng 123456','@change="restore"','unesco.hr.trial.v1.2']) A.equal(html.includes(term),false,term);
  A.ok(html.includes('DemoUpdate.attach(window,document,demoVm'));
});

test('Bỏ qua bản phát hành sai sản phẩm, sai kênh hoặc thiếu cấu trúc',async()=>{
  for (const delta of [{product:'other'},{channel:'stable'},{demoSchema:null},{demoSchema:0}]) {
    const t=fixture(delta);await t.wait();t.advance(100000);t.intervals[5000]();A.equal(t.routes.length,0);
  }
});
