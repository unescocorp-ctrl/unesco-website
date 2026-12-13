// A local what-if example. No customer input, accounting API or persistent transaction.
export const ui = '1.2.0';
const money = n => n.toLocaleString('vi-VN') + ' ₫';
const products = [
  {name:'Bình giữ nhiệt 500 ml', sku:'BT-500', price:250000, cost:160000, stock:12, branch:0},
  {name:'Túi vải đeo vai', sku:'TV-025', price:120000, cost:85000, stock:8, branch:3},
  {name:'Sổ tay bìa cứng', sku:'ST-100', price:50000, cost:46000, stock:24, branch:5}
];
const places=['Kho chính','Kho chi nhánh'];
const transferIcon=markTransfer();
function markTransfer(){
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/></svg>';
}
const totalSeed = item => item.stock + item.branch;
const clock = t => Math.floor(t/60) + ':' + String(t%60).padStart(2,'0');
const mark = (body) => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
const bag = mark('<path d="M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4"/>');
const spark = mark('<path d="m10 3 2.4 6.6L19 12l-6.6 2.4L10 21l-2.4-6.6L1 12l6.6-2.4L10 3ZM19 2v6m-3-3h6"/>');
const play = mark('<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z"/>');
const ledger = mark('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>');

export function calculate(index, quantity, market, paid) {
  if (!Number.isInteger(index) || typeof market !== "boolean") throw RangeError("Mặt hàng hoặc kênh bán không hợp lệ");
  const item = products[index];
  if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > totalSeed(item)) throw RangeError('Số lượng không hợp lệ');
  const gross = item.price * quantity;
  const cost = item.cost * quantity;
  const fee = market ? Math.round(gross * 12 / 100) : 0;
  const due = gross - fee;
  const received = paid === null ? due : paid;
  if (!Number.isSafeInteger(received) || received < 0 || received > due) throw RangeError('Tiền thu không hợp lệ');
  return {gross,cost,fee,due,received,remaining:due-received,stock:totalSeed(item)-quantity,profit:due-cost};
}

export function portfolio(events, scope=null) {
  const stock=[products.map(p=>p.stock),products.map(p=>p.branch)];
  let gross=0, profit=0, received=0, debt=0, orders=0;
  for(const e of events) {
    const {index,qty}=e;
    if(!Number.isInteger(index)||!products[index]||!Number.isInteger(qty)||qty<1) throw RangeError('Mặt hàng hoặc số lượng không hợp lệ');
    if(e.type==='transfer'){
      const {source,target}=e;
      if(!places[source]||!places[target]||source===target||stock[source][index]<qty)throw RangeError('Kho xuất không đủ hàng hoặc kho nhận không hợp lệ');
      stock[source][index]-=qty;
      stock[target][index]+=qty;
    } else if (e.type==='sale') {
      const w=e.warehouse;
      if(!places[w]||stock[w][index]<qty)throw RangeError('Kho bán không đủ hàng');
      const row=calculate(index,qty,e.market,e.paid);
      stock[w][index]-=qty;
      if(scope===null||scope===w){
        gross+=row.gross;profit+=row.profit;received+=row.received;debt+=row.remaining;orders++;
      }
    } else throw RangeError('Thao tác không hợp lệ');
  }
  return {stock,gross,profit,received,debt,orders};
}

export function restoreEvents(snapshot) {
  if(snapshot?.events)return snapshot.events.map(e=>({...e}));
  return (snapshot?.orders||[]).map(order=>({...order,warehouse:0,type:'sale'}));
}

export function mount(root, release, snapshot) {
  const box = document.createElement('section');
  root.append(box);
  const $ = s => box.querySelector(s);
  const txt = (s,t) => { $(s).textContent = t; };
  const defaults = () => ({index:0,warehouse:0,qty:2,market:false,paid:300000});
  let state = {...defaults(),...snapshot?.state};
  const events=restoreEvents(snapshot);
  const orders=events.filter(e=>e.type==='sale');
  let inventory=portfolio(events).stock;
  let scope=snapshot?.scope??null;
  let transferDraft={source:0,target:1,index:0,qty:'4',...snapshot?.transferDraft};
  const cap=200;
  let proposal;
  let timer;
  let selected = snapshot?.selected ?? 4;
  let manual = false;
  const idle = () => root.host.dispatchEvent(new CustomEvent('sale-idle',{bubbles:true}));
  function editing() {
    clearTimeout(timer);
    timer=setTimeout(()=>{timer=undefined;idle();},15000);
  }
  box.innerHTML = `
    <section class="warehouse-panel" aria-labelledby="warehouse-heading">
      <header class="row"><div><div class="label">MÔ PHỎNG NHIỀU KHO · DỮ LIỆU MẪU</div><h3 id="warehouse-heading">${transferIcon} Chuyển hàng giữa hai kho</h3></div>
        <button id="warehouse-toggle" type="button" aria-expanded="true" aria-controls="warehouse-editor">Thu gọn</button></header>
      <div id="warehouse-editor">
        <div class="transfer-form">
          <label for="move-item">Mặt hàng<select id="move-item"></select></label>
          <label for="move-source">Kho xuất<select id="move-source"></select></label>
          <label for="move-target">Kho nhận<select id="move-target"></select></label>
          <label for="move-qty">Số lượng chuyển<input id="move-qty" type="number" step="1" min="1" inputmode="numeric"></label>
        </div>
        <div class="warehouse-stock" aria-live="polite"><div><span>Kho chính</span><b id="wh-main"></b></div><div><span>Kho chi nhánh</span><b id="wh-branch"></b></div><div><span>Tổng hai kho</span><b id="wh-total"></b><small id="wh-value"></small></div></div>
        <div class="row transfer-actions"><button class="commit" id="move" type="button">Ghi chuyển kho thử</button><button id="sell-here" type="button">Bán thử ở kho nhận ↓</button></div>
        <p id="move-check" class="fine" role="status"></p>
        <details id="movement"><summary id="movement-title">Lịch sử chuyển kho</summary><div id="movements"></div></details>
      </div>
    </section>
    <div class="trial">
      <div class="entry">
        <div class="row"><h3>${bag} Đơn bán thử</h3><button id="reset" type="button">Đặt lại</button></div>
        <div class="switch" role="group" aria-label="Kênh bán">
          <button type="button" id="counter">Tại quầy</button><button type="button" id="market">Qua sàn</button>
        </div>
        <div class="sale-warehouse"><label for="sale-warehouse">Kho bán<select id="sale-warehouse"></select></label></div>
        <label for="product">Mặt hàng</label>
        <select id="product"></select>
        <div class="fine" id="item"></div>
        <div class="row qty"><span id="qtylabel">Số lượng</span><div class="counter" role="group" aria-labelledby="qtylabel">
          <button type="button" id="less" aria-label="Giảm số lượng">−</button>
          <output id="qty" aria-label="Số lượng bán"></output>
          <button type="button" id="more" aria-label="Tăng số lượng">+</button>
        </div></div>
        <div class="row"><label id="paylabel" for="paid">Tiền khách đã trả (₫)</label><button id="all" type="button">Thu đủ</button></div>
        <input id="paid" inputmode="numeric" autocomplete="off" maxlength="12" aria-describedby="hint">
        <div class="fine" id="hint" role="status"></div>
        <button class="commit" id="save" type="button">Ghi đơn thử</button>
      </div>
      <div class="result">
        <div class="row"><h3>${ledger} Kết quả dự kiến</h3><small>Dữ liệu mẫu</small></div>
        <dl class="receipt">
          <div><dt>Tiền hàng</dt><dd id="gross"></dd></div>
          <div><dt>Giá vốn</dt><dd id="cost"></dd></div>
          <div><dt id="feeTitle">Phí sàn</dt><dd id="fee"></dd></div>
          <div class="profit"><dt>Lãi sau phí</dt><dd id="profit"></dd></div>
        </dl>
        <div class="pair" aria-live="polite" aria-atomic="true"><div><span id="debtTitle">Còn phải thu</span><b id="debt"></b></div><div><span>Tồn sau bán</span><b id="stock"></b></div></div>
        <details id="proof"><summary>Xem cách tính</summary><p id="explain"></p></details>
      </div>
    </div>
    <aside><strong>${spark} Gợi ý kiểm tra</strong><p id="advice" aria-live="polite"></p></aside>
    <p class="limit">Mô phỏng theo quy tắc với số liệu mẫu, chưa tính thuế và các chi phí khác. Thao tác tại đây không tạo đơn thật, phát hành hóa đơn hay ghi sổ.</p>
    <section class="book" aria-label="Kết quả các đơn bán thử">
      <div class="row"><h3>Đơn đã ghi <span id="count"></span></h3><button id="undo" type="button">Hoàn tác đơn cuối</button></div>
      <label class="scope" for="scope">Xem báo cáo theo kho <select id="scope"></select></label>
      <div class="totals"><div>Tiền hàng<b id="sumGross"></b></div><div>Đã nhận<b id="sumReceived"></b></div><div>Phải thu<b id="sumDebt"></b></div><div>Lãi sau phí<b id="sumProfit"></b></div></div>
      <p role="status" id="journal-note"></p><div id="rows"></div>
    </section>
    <div class="learn">
      <div class="label">QUY TRÌNH ĐỀ XUẤT</div><h3>Khám phá 16 phân hệ</h3>
      <p>Chọn một nghiệp vụ để xem các bước và đoạn video tương ứng. Tính năng AI và kết nối thực tế tùy phiên bản triển khai.</p>
      <div class="guide">
        <div class="instructions">
          <label for="module">Phân hệ</label><select id="module"></select>
          <div aria-live="polite"><p class="brief" id="summary"></p><ol></ol><p class="check"><b>Cần kiểm tra</b> <span></span></p></div>
        </div>
        <div class="movie">
          <video controls playsinline preload="none" src="giao_dien/sale-demo.mp4" aria-label="Video mô phỏng UNESCO Sale" poster="../videos/unesco-sale-huong-dan.webp">
            <track default kind="captions" label="Tiếng Việt" srclang="vi" src="giao_dien/sale-demo.vtt">
          </video>
          <div class="row tools"><button class="go" id="watch" type="button">${play}<span></span></button><button id="intro" type="button">Xem từ đầu</button></div>
          <p class="fine" id="video-note">Video mô phỏng · 10 phút 58 giây · Có phụ đề tiếng Việt</p>
        </div>
      </div>
    </div>`;
  const product = $('#product'), paid = $('#paid'), video = $('video'), guide = $('#module');
  const items = release.modules;
  const saleWarehouse=$('#sale-warehouse'), scopeSelect=$('#scope'), moveItem=$('#move-item');
  const moveSource=$('#move-source'), moveTarget=$('#move-target'), moveQty=$('#move-qty');
  const count = n => n+' sản phẩm';
  const currentStock = () => inventory[state.warehouse];
  const inStock = () => currentStock()[state.index];
  scopeSelect.add(new Option('Tất cả kho',''));
  places.forEach((p,i)=>{
    for(const select of [saleWarehouse,scopeSelect,moveSource,moveTarget]) select.add(new Option(p,String(i)));
  });
  scopeSelect.value=scope===null?'':String(scope);
  products.forEach((p,i) => [product,moveItem].forEach(select=>select.add(new Option(p.name,String(i)))));
  // A restored draft may refer to a previously used warehouse. Keep it as selected.
  function warehouseView(note=''){
    const {index,source,target}=transferDraft;
    moveItem.value=String(index);moveSource.value=String(source);moveTarget.value=String(target);
    for(const opt of moveTarget.options)opt.disabled=Number(opt.value)===source;
    moveQty.value=transferDraft.qty;
    const quantity=Number(moveQty.value);
    const ceiling=inventory[source][index];
    moveQty.max=String(ceiling);
    const valid=Number.isInteger(quantity)&&quantity>0&&quantity<=ceiling;
    moveQty.setAttribute('aria-invalid',String(!valid));
    $('#move').disabled=!valid||events.length>=cap;
    $('#sell-here').disabled=inventory[target][index]<1;
    txt('#wh-main',count(inventory[0][index]));txt('#wh-branch',count(inventory[1][index]));
    const total=inventory[0][index]+inventory[1][index];
    txt('#wh-total',count(total));
    txt('#wh-value',money(total*products[index].cost)+' trị giá mẫu');
    txt('#move-check',note||(events.length>=cap?'Đã đạt giới hạn 200 thao tác. Chọn Đặt lại để thử lượt mới.':
      ceiling===0?'Kho xuất hiện hết mặt hàng này. Chọn kho hoặc sản phẩm khác.':valid?'Kho xuất còn '+ceiling+' sản phẩm. Trị giá dự kiến chuyển '+money(products[index].cost*quantity)+'.':
      'Nhập số lượng từ 1 đến '+ceiling+' tại kho xuất.'));
  }
  function transferLog(){
    const records=events.filter(e=>e.type==='transfer');
    txt('#movement-title','Lịch sử chuyển kho ('+records.length+')');
    const target=$('#movements');
    target.replaceChildren(...records.slice().reverse().map((e,i)=>{
      const l=document.createElement('p');
      l.textContent='CK-'+String(records.length-i).padStart(3,'0')+' · '+places[e.source]+' → '+places[e.target]+
        ' · '+count(e.qty)+' · '+products[e.index].sku+' · '+money(e.qty*products[e.index].cost);
      return l;
    }));
  }
  items.forEach((m,i) => guide.add(new Option(m.title, String(i))));
  function update(keepInput=false) {
    const item = products[state.index];
    const {qty,market} = state;
    const available=inStock();
    const base = calculate(state.index,qty,market,null);
    product.value = String(state.index);
    saleWarehouse.value=String(state.warehouse);
    $('#market').setAttribute('aria-pressed',String(market));
    $('#counter').setAttribute('aria-pressed',String(!market));
    txt('#qty', qty);
    txt('#item',item.sku+' · '+ money(item.price)+' / sản phẩm · Có '+available+' trong kho');
    $('#less').disabled = qty<=1;
    $('#more').disabled = qty>=available;
    txt('#feeTitle',market?'Phí sàn mẫu (12%)':'Phí sàn');
    txt('#paylabel',market?'Sàn đã chuyển (₫)':'Tiền khách đã trả (₫)');
    txt('#debtTitle',market?'Sàn còn phải trả':'Khách còn nợ');
    txt('#all',market?'Nhận đủ':'Thu đủ');
    if (!keepInput) paid.value = (state.paid ?? base.due).toLocaleString('vi-VN');
    const raw = paid.value.trim();
    const amount = /^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(raw) ? Number(raw.replaceAll('.','')) : NaN;
    const valid = Number.isSafeInteger(amount) && amount>=0 && amount<=base.due;
    paid.setAttribute('aria-invalid',String(!valid));
    txt('#hint',valid? (market?'Dự kiến nhận sau phí ':'Tổng cần thu ')+money(base.due):'Nhập số tiền từ 0 đến '+money(base.due)+'.');
    const out = valid ? calculate(state.index,qty,market,amount) : base;
    if (valid) state.paid = amount === base.due ? null : amount;
    for(const key of ['gross','cost','fee','profit']) txt('#'+key,money(out[key]));
    $('#profit').classList.toggle('loss',out.profit<0);
    txt('#debt',valid?money(out.remaining):'Chưa xác định');
    const stock=available-qty;
    proposal=valid && stock>=0?{...state,paid:amount}:null;
    $('#save').disabled=!proposal||events.length>=cap;
    txt('#stock',stock>=0?stock+' sản phẩm':'Hết hàng');
    txt('#explain', 'Lãi sau phí = '+ money(out.gross)+' − '+money(out.cost)+' − '+money(out.fee)+'. '+
      (valid?'Còn phải thu = '+money(out.due)+' − '+money(amount)+'. ':'')+
       (stock>=0?'Tồn sau bán = '+available+' − '+qty+'.':'Đã hết hàng.'));
    const advice=[];
    if(!valid) advice.push('Kiểm tra lại số tiền đã nhận trước khi đối chiếu.');
    else if(out.remaining>0) advice.push((market?'Đối chiếu bảng kê của sàn với khoản còn thiếu ':'Theo dõi khoản phải thu của khách là ')+money(out.remaining)+'.');
    else advice.push(market?'Đã nhận đủ sau phí. Đối chiếu mã đơn với bảng kê của sàn.':'Khách đã trả đủ tiền hàng.');
    if(out.profit<0) advice.push('Đơn này lỗ '+money(-out.profit)+' sau phí. Hãy kiểm tra giá bán và phí sàn.');
    if(stock>=0 && stock<=3) advice.push('Chỉ còn '+stock+' sản phẩm trong kho sau đơn này. Kiểm tra kế hoạch nhập hàng.');
    if(stock<0){advice.length=0;advice.push('Hết mặt hàng này. Chọn sản phẩm khác hoặc hoàn tác đơn cuối.');}
    txt('#advice',advice.join(' '));
  }
  function ledgerUpdate(note='') {
    const report=portfolio(events,scope);
    inventory=report.stock;
    warehouseView();
    transferLog();
    txt('#count','('+report.orders+')');
    $('#undo').disabled=!orders.length || (scope!==null&&orders.at(-1).warehouse!==scope);
    $('#undo').title=$('#undo').disabled&&orders.length?'Chọn Tất cả kho để hoàn tác đơn gần nhất.':'';
    for(const k of ['Gross','Received','Debt','Profit'])txt('#sum'+k,money(report[k.toLowerCase()]));
    txt('#journal-note',note || (orders.length?'Các đơn mẫu chỉ lưu trong lượt thử này.':'Bấm Ghi đơn thử để trừ tồn kho và cộng số tiền vào báo cáo.'));
    const rows=$('#rows');
    rows.replaceChildren();
    orders.forEach(({index,qty,market,paid,warehouse},i)=>{
      if(scope!==null&&warehouse!==scope)return;
      const row=calculate(index,qty,market,paid);
      const line=document.createElement('div'), info=document.createElement('div'), title=document.createElement('b'), part=document.createElement('div');
      line.className='row order';
      title.textContent='Đơn '+(i+1)+' · '+qty+' × '+products[index].name;
      part.textContent=places[warehouse]+' · '+(market?'Qua sàn':'Tại quầy')+' · Đã nhận '+money(row.received)+' · Còn thu '+money(row.remaining);
      info.append(title,part);line.append(info);
      if(row.remaining){
        const settle=document.createElement('button');
        settle.type='button';
        settle.textContent='Thu đủ '+money(row.remaining);
        settle.setAttribute('aria-label',settle.textContent+' cho đơn '+(i+1));
        settle.onclick=()=>{editing();orders[i].paid=row.due;ledgerUpdate('Đã thu đủ đơn '+(i+1)+'. Tồn kho không đổi.');};
        line.append(settle);
      }
      rows.prepend(line);
    });
  }
  function adjustStock(){
    if(!inStock()){
      const other=currentStock().findIndex(n=>n>0);
      if(other>=0) state.index=other;
    }
    state.qty=Math.min(state.qty,Math.max(1,inStock()));
    state.paid=null;
    update();
  }
  $('#save').onclick=()=>{
    if(!proposal||events.length>=cap)return;
    editing();
    const sold={...proposal,type:'sale'};
    proposal=null;
    orders.push(sold);events.push(sold);
    ledgerUpdate('Đã ghi đơn '+orders.length+' tại '+places[sold.warehouse]+'.');
    adjustStock();
  };
  $('#undo').onclick=()=>{
    if(!orders.length)return;
    editing();
    const last=orders.pop();
    events.splice(events.lastIndexOf(last),1);
    const {warehouse,index,qty,market,paid} = last;
    state={warehouse,index,qty,market,paid};
    ledgerUpdate('Đã hoàn lại số lượng, tiền thu và công nợ của đơn vừa hủy.');
    update();
  };
  ledgerUpdate();
  const onTransferChange=() => {
    editing();
    transferDraft={source:Number(moveSource.value),target:Number(moveTarget.value),index:Number(moveItem.value),qty:moveQty.value};
    if(transferDraft.source===transferDraft.target)transferDraft.target=1-transferDraft.source;
    warehouseView();
  };
  moveSource.onchange=moveTarget.onchange=moveItem.onchange=onTransferChange;
  moveQty.oninput=onTransferChange;
  $('#move').onclick=()=>{
    if($('#move').disabled||events.length>=cap)return;
    const {source,target,index}=transferDraft, qty=Number(moveQty.value);
    const next={type:'transfer',source,target,index,qty};
    const summary=portfolio([...events,next]);
    events.push(next);
    inventory=summary.stock;
    editing();transferLog();
    warehouseView('Đã chuyển '+count(qty)+' từ '+places[source]+' sang '+places[target]+'. Tổng tồn không đổi.');
    if(state.index===index&&state.qty>inStock()){
      state.qty=Math.max(1,inStock());
      state.paid=null;
      update();
    } else update(true);
  };
  $('#sell-here').onclick=()=>{
    state={...defaults(),warehouse:transferDraft.target,index:transferDraft.index,qty:1,paid:null};
    editing();update();saleWarehouse.focus();
  };
  saleWarehouse.onchange=()=>{
    state.warehouse=Number(saleWarehouse.value);
    editing();adjustStock();
  };
  scopeSelect.onchange=()=>{
    scope=scopeSelect.value===''?null:Number(scopeSelect.value);
    editing();ledgerUpdate();
  };
  function setCollapsed(collapsed){
    $('#warehouse-editor').hidden=collapsed;
    $('#warehouse-toggle').setAttribute('aria-expanded',String(!collapsed));
    txt('#warehouse-toggle',collapsed?'Mở chuyển kho':'Thu gọn');
  }
  setCollapsed(Boolean(snapshot?.collapsed));
  $('#warehouse-toggle').onclick=()=>setCollapsed(!$('#warehouse-editor').hidden);
  $('#movement').open=Boolean(snapshot?.movement);
  const resetPaid=()=>{state.paid=null;editing();update();};
  const toggle=m=>{if (state.market!==m) {state.market=m;resetPaid();}};
  $('#counter').onclick=()=>toggle(false);
  $('#market').onclick=()=>toggle(true);
  product.onchange=()=>{state.index=Number(product.value);state.qty=Math.min(state.qty,Math.max(1,inStock()));resetPaid();};
  for (const [id,d] of [['#more',1],['#less',-1]]) $(id).onclick=()=>{
    state.qty=Math.max(1,Math.min(inStock(),state.qty+d));
    editing();
    if (state.paid!==null) state.paid=Math.min(state.paid,calculate(state.index,state.qty,state.market,null).due);
    update();
  };
  paid.oninput=()=>{editing();update(true);};
  paid.onblur=()=>{if(paid.getAttribute('aria-invalid')==='false')update();queueMicrotask(idle);};
  $('#all').onclick=resetPaid;
  $('#reset').onclick=()=>{
    if(events.length && !window.confirm('Xóa các đơn mẫu, phiếu chuyển mẫu và khôi phục tồn kho ban đầu?'))return;
    state=defaults();orders.length=0;events.length=0;scope=null;scopeSelect.value='';
    transferDraft={source:0,target:1,index:0,qty:'4'};
    ledgerUpdate();clearTimeout(timer);timer=undefined;update();idle();
  };
  $('#proof').open=Boolean(snapshot?.proof);
  update();
  if(snapshot?.raw!=null){paid.value=snapshot.raw;update(true);}
  function choose(i) {
    selected = i;
    guide.value=String(i);
    const m=items[i];
    txt('#summary',m.summary);
    $('ol').replaceChildren(...m.steps.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));
    txt('.check span',m.check);
    txt('#watch span','Xem từ '+clock(m.chapter));
    $('#watch').setAttribute('aria-label','Xem '+m.title+' từ '+clock(m.chapter));
  }
  function playFrom(time) {
    video.currentTime=time;
    video.play().catch(error=>{
      if(error.name!=='AbortError') txt('#video-note','Hãy nhấn phát trên video hoặc mở hướng dẫn sử dụng bên dưới.');
    });
  }
  video.addEventListener('error',()=>txt('#video-note','Chưa tải được video. Bạn có thể xem hướng dẫn sử dụng bên dưới.'));
  video.onended=idle;
  video.onpause=()=>{if(!video.ended)editing();};
  video.onplay=()=>{manual=false;};
  video.onseeked=()=>{if(video.paused)editing();};
  for(const control of [guide,product,saleWarehouse,moveQty,moveItem,moveSource,moveTarget])control.onblur=()=>queueMicrotask(idle);
  video.ontimeupdate=()=>{
    if (video.paused || manual) return;
    const index=items.reduce((found,m,i)=>m.chapter<=video.currentTime?i:found,-1);
    if(index>=0 && index!==selected && video.currentTime<560)choose(index);
  };
  guide.onchange=()=>{manual=true;editing();video.pause();choose(+guide.value);};
  $('#watch').onclick=()=>{manual=false;playFrom(items[selected].chapter);};
  $('#intro').onclick=()=>{manual=false;playFrom(0);};
  choose(selected);
  if (snapshot?.time) video.currentTime=snapshot.time;
  return {
    busy:()=>Boolean(timer) || !video.paused || video.seeking || [paid,guide,product,saleWarehouse,moveQty,moveItem,moveSource,moveTarget].includes(root.activeElement),
    snapshot:()=>({state:{...state},events:events.map(row=>({...row})),scope,transferDraft:{...transferDraft},collapsed:$('#warehouse-editor').hidden,movement:$('#movement').open,selected,proof:$('#proof').open,raw:paid.value,time:video.currentTime}),
    dispose:()=>{clearTimeout(timer);video.onpause=video.onseeked=video.onended=null;video.pause();video.removeAttribute('src');video.load();}
  };
}
