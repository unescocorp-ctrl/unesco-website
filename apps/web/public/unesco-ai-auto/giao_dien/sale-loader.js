// Each published release points to an immutable, same-directory pair of JS and CSS files.
const interval = 5 * 60 * 1000;
const directory = new URL('./', import.meta.url);
const version = /^(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})\.(0|[1-9]\d{0,5})$/;
const validText = s => typeof s === 'string' && s.trim().length && s.length <= 320;
const validVersion = s => typeof s === 'string' && version.test(s);
const newer = (a,b) => a.split('.').reduce((order,n,i) => order || Number(n) - Number(b.split('.')[i]), 0) > 0;
const validRelease = x => x?.product === 'unesco-sale' && x.schema === 1 &&
  validVersion(x.version) && validVersion(x.ui) && /^\d{4}-\d{2}-\d{2}$/.test(x.published) &&
  Array.isArray(x.notes) && x.notes.length > 0 && x.notes.length < 10 && x.notes.every(validText) &&
  Array.isArray(x.modules) && x.modules.length === 16 &&
  x.modules.every((m,i) => m && [m.title,m.group,m.summary,m.check].every(validText) &&
    Array.isArray(m.steps) && m.steps.length === 3 && m.steps.every(validText) &&
    Number.isInteger(m.chapter) && m.chapter >= 0 && m.chapter < 658 && (!i || m.chapter > x.modules[i-1].chapter));
async function readLocal(name, signal, maxLength) {
  const r = await fetch(new URL(name, directory).href, {cache:'no-store', mode:'same-origin', credentials:'omit', redirect:'error', signal});
  if(!r.ok) throw Error('Asset unavailable');
  const txt = await r.text();
  if (!txt.trim() || txt.length>maxLength || /^\s*</.test(txt)) throw Error('Invalid asset');
  return txt;
}
let lastWorking;
class SaleModel extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<div data-demo></div><div class="sale-versions"><details><summary>Thông tin phiên bản</summary><ul></ul></details><span role="status" aria-live="polite">Đang tải mô hình…</span><button type="button" class="btn small" data-refresh>Kiểm tra cập nhật</button><button type="button" class="btn small" data-install hidden>Áp dụng bản mới</button></div>';
    this.message = this.querySelector('[role="status"]');
    this.refresh = this.querySelector('[data-refresh]');
    this.install = this.querySelector('[data-install]');
    this.refresh.onclick = () => this.check(true);
    this.install.onclick = () => this.apply(this.waiting);
    this.life = new AbortController();
    const opts = {signal:this.life.signal};
    this.timer = setInterval(() => this.check(), interval);
    window.addEventListener('online', () => this.check(), opts);
    document.addEventListener('visibilitychange', () => this.check(), opts);
    this.addEventListener('sale-idle', () => {
      if (this.waiting && !this.refresh.disabled && !document.hidden && !this.view?.busy()) this.apply(this.waiting);
    }, opts);
    if(lastWorking) this.apply(lastWorking);
    this.check();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    this.life.abort();
    this.request?.abort();
    this.view?.dispose();
    this.current = this.view = this.waiting = null;
  }
  async check(manual=false) {
    if (this.refresh.disabled || document.hidden || !this.isConnected) return;
    this.refresh.disabled = this.install.disabled = true;
    if (manual) this.message.textContent = 'Đang kiểm tra…';
    const req = this.request = new AbortController();
    const timeout = setTimeout(() => req.abort(), 12000);
    try {
      const data = JSON.parse(await readLocal('sale-release.json',req.signal,64000));
      if (!validRelease(data)) throw Error('Invalid manifest');
      // A withdrawn release must not stay available for installation.
      if (this.waiting && this.waiting.data.version !== data.version) {
        this.waiting = null;
        this.install.hidden = true;
      }
      if (this.current && !newer(data.version, this.current.version)) {
        if (!this.waiting) this.status();
        return;
      }
      const stem = 'sale-v' + data.ui;
      const aborted = new Promise((_,reject) => {
        if(req.signal.aborted) reject(req.signal.reason);
        else req.signal.addEventListener('abort',()=>reject(req.signal.reason),{once:true});
      });
      const [mod,css] = await Promise.race([aborted,Promise.all([
        import(new URL(stem + '.js',directory).href),
        readLocal(stem + '.css',req.signal,64000)
      ])]);
      if (!this.isConnected || req !== this.request || req.signal.aborted || mod.ui !== data.ui || typeof mod.mount !== 'function') throw Error('Incomplete release');
      const ready = {mod,css,data};
      if (this.view?.busy() || document.hidden) {
        this.waiting = ready;
        this.install.hidden = false;
        this.message.textContent = 'Có bản ' + data.version + '. Sẽ cập nhật sau khi bạn kết thúc thao tác.';
      } else this.apply(ready);
    } catch {
      if (req === this.request && this.isConnected) {
        this.message.textContent = this.current ? 'Chưa kiểm tra được bản mới. Đang giữ bản hiện tại.' : 'Chưa tải được mô hình. Hãy kiểm tra kết nối và thử lại.';
      }
    } finally {
      clearTimeout(timeout);
      if (req === this.request) this.refresh.disabled = this.install.disabled = false;
    }
  }
  status() {
    const now = new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
    this.message.textContent = 'Tự kiểm tra mỗi 5 phút · Đã kiểm tra lúc ' + now;
  }
  apply(release) {
    if (!release || !this.isConnected) return;
    try {
      const {data,css,mod} = release;
      const host = document.createElement('div');
      host.dataset.demo = data.version;
      const root = host.attachShadow({mode:'open'});
      const style = document.createElement('style');
      style.textContent = css;
      root.append(style);
      // Prepare a detached view. Keep the working view intact until the next one renders.
      const next = mod.mount(root,data,this.view?.snapshot());
      if(!next || !['dispose','busy','snapshot'].every(k=>typeof next[k]==='function')) throw Error('Invalid view');
      this.view?.dispose();
      this.querySelector('[data-demo]').replaceWith(host);
      this.current = data;
      this.view = next;
      lastWorking = release;
      this.waiting = null;
      this.install.hidden = true;
      this.querySelector('summary').textContent = 'Bản mô phỏng ' + data.version + ' · ' + data.published.split('-').reverse().join('/');
      this.querySelector('ul').replaceChildren(...data.notes.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));
      this.status();
    } catch {
      this.message.textContent = this.current ? 'Bản mới chưa sẵn sàng. Đang giữ bản hiện tại.' : 'Không thể hiển thị mô hình. Vui lòng thử lại.';
    }
  }
}
if (!customElements.get('unesco-sale-model')) customElements.define('unesco-sale-model', SaleModel);
