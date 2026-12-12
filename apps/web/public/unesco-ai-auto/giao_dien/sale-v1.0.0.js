// A local what-if example. No customer input, accounting API or persistent transaction.
export const ui = '1.0.0';
const money = n => n.toLocaleString('vi-VN') + ' ₫';
const products = [
  {name:'Bình giữ nhiệt 500 ml', sku:'BT-500', price:250000, cost:160000, stock:12},
  {name:'Túi vải đeo vai', sku:'TV-025', price:120000, cost:85000, stock:8},
  {name:'Sổ tay bìa cứng', sku:'ST-100', price:50000, cost:46000, stock:24}
];
const clock = t => Math.floor(t/60) + ':' + String(t%60).padStart(2,'0');
const mark = (body) => '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
const bag = mark('<path d="M4 8h16l1 13H3L4 8Zm4 2V6a4 4 0 0 1 8 0v4"/>');
const spark = mark('<path d="m10 3 2.4 6.6L19 12l-6.6 2.4L10 21l-2.4-6.6L1 12l6.6-2.4L10 3ZM19 2v6m-3-3h6"/>');
const play = mark('<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z"/>');
const ledger = mark('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>');

export function calculate(index, quantity, market, paid) {
  if (!Number.isInteger(index) || typeof market !== "boolean") throw RangeError("Mặt hàng hoặc kênh bán không hợp lệ");
  const item = products[index];
  if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > item.stock) throw RangeError('Số lượng không hợp lệ');
  const gross = item.price * quantity;
  const cost = item.cost * quantity;
  const fee = market ? Math.round(gross * 12 / 100) : 0;
  const due = gross - fee;
  const received = paid === null ? due : paid;
  if (!Number.isSafeInteger(received) || received < 0 || received > due) throw RangeError('Tiền thu không hợp lệ');
  return {gross,cost,fee,due,received,remaining:due-received,stock:item.stock-quantity,profit:due-cost};
}

export function portfolio(orders) {
  const stock=products.map(item=>item.stock);
  let gross=0, profit=0, received=0, debt=0;
  for(const order of orders) {
    const {index,qty,market,paid}=order;
    const row=calculate(index,qty,market,paid);
    stock[index]-=qty;
    if(stock[index]<0) throw RangeError('Không đủ hàng');
    gross+=row.gross;profit+=row.profit;received+=row.received;debt+=row.remaining;
  }
  return {stock,gross,profit,received,debt};
}

export function mount(root, release, snapshot) {
  const box = document.createElement('section');
  root.append(box);
  const $ = s => box.querySelector(s);
  const txt = (s,t) => { $(s).textContent = t; };
  const defaults = () => ({index:0,qty:2,market:false,paid:300000});
  let state = snapshot?.state || defaults();
  const orders=(snapshot?.orders||[]).map(row=>({...row}));
  let inventory=portfolio(orders).stock;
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
    <div class="trial">
      <div class="entry">
        <div class="row"><h3>${bag} Đơn bán thử</h3><button id="reset" type="button">Đặt lại</button></div>
        <div class="switch" role="group" aria-label="Kênh bán">
          <button type="button" id="counter">Tại quầy</button><button type="button" id="market">Qua sàn</button>
        </div>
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
  products.forEach((p,i) => product.add(new Option(p.name,String(i))));
  items.forEach((m,i) => guide.add(new Option(m.title, String(i))));
  function update(keepInput=false) {
    const item = products[state.index];
    const {qty,market} = state;
    const available=inventory[state.index];
    const base = calculate(state.index,qty,market,null);
    product.value = String(state.index);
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
    $('#save').disabled=!proposal;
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
    const report=portfolio(orders);
    inventory=report.stock;
    txt('#count','('+orders.length+')');
    $('#undo').disabled=!orders.length;
    for(const k of ['Gross','Received','Debt','Profit'])txt('#sum'+k,money(report[k.toLowerCase()]));
    txt('#journal-note',note || (orders.length?'Các đơn mẫu chỉ lưu trong lượt thử này.':'Bấm Ghi đơn thử để trừ tồn kho và cộng số tiền vào báo cáo.'));
    const rows=$('#rows');
    rows.replaceChildren();
    orders.forEach(({index,qty,market,paid},i)=>{
      const row=calculate(index,qty,market,paid);
      const line=document.createElement('div'), info=document.createElement('div'), title=document.createElement('b'), part=document.createElement('div');
      line.className='row order';
      title.textContent='Đơn '+(i+1)+' · '+qty+' × '+products[index].name;
      part.textContent=(market?'Qua sàn':'Tại quầy')+' · Đã nhận '+money(row.received)+' · Còn thu '+money(row.remaining);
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
    if(!inventory[state.index]){
      const other=inventory.findIndex(n=>n>0);
      if(other>=0) state.index=other;
    }
    state.qty=Math.min(state.qty,Math.max(1,inventory[state.index]));
    state.paid=null;
    update();
  }
  $('#save').onclick=()=>{
    if(!proposal)return;
    editing();
    const sold=proposal;
    proposal=null;
    orders.push(sold);
    ledgerUpdate('Đã ghi đơn '+orders.length+'. '+products[sold.index].name+' còn '+portfolio(orders).stock[sold.index]+' sản phẩm.');
    adjustStock();
  };
  $('#undo').onclick=()=>{
    if(!orders.length)return;
    editing();
    state={...orders.pop()};
    ledgerUpdate('Đã hoàn lại số lượng, tiền thu và công nợ của đơn vừa hủy.');
    update();
  };
  ledgerUpdate();
  const resetPaid=()=>{state.paid=null;editing();update();};
  const toggle=m=>{if (state.market!==m) {state.market=m;resetPaid();}};
  $('#counter').onclick=()=>toggle(false);
  $('#market').onclick=()=>toggle(true);
  product.onchange=()=>{state.index=Number(product.value);state.qty=Math.min(state.qty,Math.max(1,inventory[state.index]));resetPaid();};
  for (const [id,d] of [['#more',1],['#less',-1]]) $(id).onclick=()=>{
    state.qty=Math.max(1,Math.min(inventory[state.index],state.qty+d));
    editing();
    if (state.paid!==null) state.paid=Math.min(state.paid,calculate(state.index,state.qty,state.market,null).due);
    update();
  };
  paid.oninput=()=>{editing();update(true);};
  paid.onblur=()=>{if(paid.getAttribute('aria-invalid')==='false')update();queueMicrotask(idle);};
  $('#all').onclick=resetPaid;
  $('#reset').onclick=()=>{
    if(orders.length && !window.confirm('Xóa các đơn mẫu và khôi phục tồn kho ban đầu?'))return;
    state=defaults();orders.length=0;ledgerUpdate();clearTimeout(timer);timer=undefined;update();idle();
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
  guide.onblur=product.onblur=()=>queueMicrotask(idle);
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
    busy:()=>Boolean(timer) || !video.paused || video.seeking || [paid,guide,product].includes(root.activeElement),
    snapshot:()=>({state:{...state},orders:orders.map(row=>({...row})),selected,proof:$('#proof').open,raw:paid.value,time:video.currentTime}),
    dispose:()=>{clearTimeout(timer);video.onpause=video.onseeked=video.onended=null;video.pause();video.removeAttribute('src');video.load();}
  };
}
