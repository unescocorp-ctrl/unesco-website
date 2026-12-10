/* Dependency-free HTML/SVG workflow viewer. No API or operational actions. */
(function () {
  'use strict';
  let serial = 0;
  const pending = new Map(), bindings = new Set();
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const flowFor = id => (window.UNESCO_INDUSTRY_FLOWS || {})[id];
  const robot = () => '<svg class="iflow-robot" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path class="iflow-robot-metal" d="M27 47h10l7 12H20l7-12Z"/><path d="M32 8V4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="4" r="3" fill="currentColor"/><rect class="iflow-robot-metal" x="5" y="22" width="7" height="18" rx="3.5"/><rect class="iflow-robot-metal" x="52" y="22" width="7" height="18" rx="3.5"/><rect class="iflow-robot-metal" x="10" y="10" width="44" height="40" rx="17"/><rect class="iflow-robot-face" x="16" y="17" width="32" height="26" rx="11"/><path class="iflow-robot-eyes" d="M21 28q3-7 6 0m10 0q3-7 6 0M27 34q5 6 10 0" stroke="white" stroke-width="2.5" stroke-linecap="round"/><path d="M25 54h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function port(node, which) {
    const parts = (which || 'r').split(':'), side = parts[0], offset = parts[1] == null ? .5 : Number(parts[1]);
    return side === 'l' ? [node.x,node.y + node.h * offset] : side === 'r' ? [node.x + node.w,node.y + node.h * offset] : side === 't' ? [node.x + node.w * offset,node.y] : [node.x + node.w * offset,node.y + node.h];
  }
  function edgeMarkup(edge, nodes, uid) {
    const from = nodes.find(n => n.id === edge.from), to = nodes.find(n => n.id === edge.to);
    if (!from || !to) return '';
    const a = port(from, edge.start), b = port(to, edge.end);
    let middle = edge.via || [];
    if (!middle.length && a[0] !== b[0] && a[1] !== b[1]) {
      const vertical = /^[tb]/.test(edge.start);
      middle = vertical ? [[a[0],(a[1]+b[1])/2],[b[0],(a[1]+b[1])/2]] : [[(a[0]+b[0])/2,a[1]],[(a[0]+b[0])/2,b[1]]];
    }
    const points = [a,...middle,b], d = points.map((p,i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
    const position = edge.labelAt || [(a[0]+b[0])/2,(a[1]+b[1])/2-13];
    const kind = edge.kind || 'flow';
    return '<g class="iflow-edge iflow-edge--' + esc(kind) + '"><path d="' + d + '" marker-end="url(#' + uid + '-' + kind + ')"/>' +
      (edge.label ? '<text x="' + position[0] + '" y="' + position[1] + '" text-anchor="middle">' + esc(edge.label) + '</text>' : '') + '</g>';
  }
  function nodeMarkup(node, index, list) {
    return '<button type="button" class="iflow-node' + (list ? ' iflow-node--list' : '') + '" data-flow-node="' + esc(node.id) + '" aria-haspopup="dialog" aria-label="' + esc(node.title + ' – xem công việc, AI hỗ trợ và người phụ trách') + '"' +
      (list ? '' : ' style="left:' + node.x + 'px;top:' + node.y + 'px;width:' + node.w + 'px;height:' + node.h + 'px"') + '>' +
      '<span class="iflow-node-head"><span class="iflow-node-number">' + String(index + 1).padStart(2,'0') + '</span><span class="iflow-node-title">' + esc(node.title) + '</span><span class="iflow-node-open" aria-hidden="true">↗</span></span>' +
      '<span class="iflow-node-text">' + esc(node.text) + '</span><span class="iflow-ai">' + robot() + '<span><b>AI hỗ trợ</b>' + esc(node.ai) + '</span></span></button>';
  }
  window.renderIndustryFlow = function (model) {
    const flow = model && flowFor(model.id);
    if (!flow) return '';
    const uid = 'industry-flow-' + (++serial);
    pending.set(uid, model);
    const marker = kind => '<marker id="' + uid + '-' + kind + '" viewBox="0 0 12 12" refX="10.2" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M1 1 10 6 1 11Z"/></marker>';
    const edgeWords = {flow:'Luồng công việc / hàng hóa',data:'Thông tin đối chiếu',return:model.id === 'thuong-mai' || model.id === 'cung-ung-ban-le' ? 'Hàng trả lại' : 'Nhánh xử lý lại',control:'Giám sát'};
    const connections = flow.edges.map(edge => {
      const from = flow.nodes.find(n => n.id === edge.from), to = flow.nodes.find(n => n.id === edge.to);
      return '<li><b>' + esc(from.title) + '</b> <span aria-hidden="true">→</span> <b>' + esc(to.title) + '</b><span>' + esc(edge.label || edgeWords[edge.kind]) + '</span></li>';
    }).join('');
    return '<section class="iflow iflow--' + esc(flow.theme) + '" id="' + uid + '" data-flow-model="' + esc(model.id) + '" data-view="diagram" aria-label="' + esc(flow.title) + '">' +
      '<div class="iflow-toolbar" role="group" aria-label="Cách xem sơ đồ"><div class="iflow-zoom-tools"><button type="button" data-flow-action="fit">Toàn sơ đồ</button><button type="button" data-flow-action="out" aria-label="Thu nhỏ sơ đồ">−</button><output class="iflow-scale" aria-live="polite">100%</output><button type="button" data-flow-action="in" aria-label="Phóng to sơ đồ">+</button><button type="button" data-flow-action="actual">100%</button></div><button type="button" class="iflow-read" data-flow-action="list" aria-pressed="false">Đọc từng bước</button></div>' +
      '<p class="iflow-help">Bấm một khối để xem chi tiết. Phóng to rồi kéo hoặc vuốt trong khung; dùng “Đọc từng bước” để xem nội dung dạng dọc.</p>' +
      '<div class="iflow-viewport" tabindex="0" role="region" aria-label="Sơ đồ tương tác, có thể phóng to và cuộn"><div class="iflow-canvas"><div class="iflow-board" style="width:' + flow.width + 'px;height:' + flow.height + 'px">' +
      '<div class="iflow-banner">' + robot() + '<div><span>UNESCO AI · MÔ HÌNH ĐỀ XUẤT</span><h3>' + esc(flow.title) + '</h3><p>' + esc(flow.promise) + '</p></div></div>' +
      '<svg class="iflow-connectors" viewBox="0 0 ' + flow.width + ' ' + flow.height + '" width="' + flow.width + '" height="' + flow.height + '" aria-hidden="true"><defs>' + ['flow','data','return','control'].map(marker).join('') + '</defs>' + flow.edges.map(edge => edgeMarkup(edge, flow.nodes, uid)).join('') + '</svg>' +
      flow.nodes.map((node,index) => nodeMarkup(node,index,false)).join('') + '</div></div></div>' +
      '<div class="iflow-list"><h3>' + esc(flow.title) + '</h3><ol>' + flow.nodes.map((node,index) => '<li>' + nodeMarkup(node,index,true) + '</li>').join('') + '</ol><details class="iflow-connections"><summary>Xem đầy đủ ' + flow.edges.length + ' liên kết và nhánh xử lý</summary><ul>' + connections + '</ul></details></div>' +
      '<div class="iflow-legend" aria-label="Chú giải">' + ['flow','data','return'].map(kind => '<span><i class="iflow-key iflow-key--' + kind + '" aria-hidden="true"></i>' + esc(edgeWords[kind]) + '</span>').join('') + '</div>' +
      '<p class="iflow-approval"><span aria-hidden="true">✓</span> AI đề xuất <span aria-hidden="true">·</span> Nhân viên kiểm tra <span aria-hidden="true">·</span> Người có thẩm quyền phê duyệt</p>' +
      '<dialog class="iflow-dialog" aria-labelledby="' + uid + '-detail-title"><div class="iflow-dialog-top"><span>HIỂU RÕ TỪNG BƯỚC</span><button type="button" data-flow-close aria-label="Đóng chi tiết bước">Đóng ×</button></div><div class="iflow-dialog-content"></div></dialog></section>';
  };
  function cleanDetached() {
    for (const binding of bindings) if (!binding.root.isConnected) { binding.dispose(); bindings.delete(binding); }
  }
  window.addEventListener('hashchange', () => requestAnimationFrame(cleanDetached));

  window.bindIndustryFlow = function (container) {
    cleanDetached();
    const host = container || document;
    const roots = host.matches && host.matches('.iflow') ? [host] : Array.from(host.querySelectorAll('.iflow'));
    roots.forEach(root => {
      if (root.dataset.bound === '1') return;
      const flow = flowFor(root.dataset.flowModel), model = pending.get(root.id) || (window.UNESCO_AI_MODELS || []).find(m => m.id === root.dataset.flowModel);
      if (!flow || !model) return;
      pending.delete(root.id);
      root.dataset.bound = '1';
      const viewport = root.querySelector('.iflow-viewport'), canvas = root.querySelector('.iflow-canvas'), board = root.querySelector('.iflow-board'), output = root.querySelector('.iflow-scale');
      const dialog = root.querySelector('.iflow-dialog'), body = root.querySelector('.iflow-dialog-content');
      let scale = 1, fitScale = 1, fitted = true, lastWidth = 0, openedBy = null, drag = null, frame = 0;
      const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function size(next, preserveCenter) {
        const center = [(viewport.scrollLeft + viewport.clientWidth/2)/scale,(viewport.scrollTop + viewport.clientHeight/2)/scale];
        scale = Math.max(fitScale,Math.min(2,next));
        canvas.style.width = flow.width * scale + 'px'; canvas.style.height = flow.height * scale + 'px';
        board.style.transform = 'scale(' + scale + ')';
        output.textContent = Math.round(scale*100) + '%';
        root.querySelector('[data-flow-action="out"]').disabled = scale <= fitScale + .005;
        root.querySelector('[data-flow-action="in"]').disabled = scale >= 1.995;
        if (preserveCenter) viewport.scrollTo(center[0]*scale - viewport.clientWidth/2,center[1]*scale - viewport.clientHeight/2);
        else viewport.scrollTo(0,0);
      }
      function resize() {
        if (root.dataset.view === 'list' || !viewport.clientWidth) return;
        const width = viewport.clientWidth;
        if (Math.abs(width-lastWidth) < .5) return;
        lastWidth = width; fitScale = Math.min(1,width/flow.width);
        size(fitted ? fitScale : scale,!fitted);
      }
      function close() {
        if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      }
      function openNode(id, trigger, event) {
        const node = flow.nodes.find(n => n.id === id), stage = node && model.stages[node.stage];
        if (!node || !stage) return;
        const selection = window.getSelection();
        if (event.detail > 0 && selection && !selection.isCollapsed && trigger.contains(selection.anchorNode) && trigger.contains(selection.focusNode)) return;
        openedBy = trigger;
        body.innerHTML = '<h3 id="' + root.id + '-detail-title">' + esc(node.title) + '</h3><p class="iflow-detail-lead">' + esc(node.text) + '</p><dl>' +
          [['Công việc',stage.work],['AI hỗ trợ đề xuất',stage.ai],['Kết quả đầu ra',stage.output],['Người phụ trách',stage.owner]].map(pair => '<div><dt>' + esc(pair[0]) + '</dt><dd>' + esc(pair[1]) + '</dd></div>').join('') +
          '</dl><p class="iflow-detail-note">Nhân viên kiểm tra căn cứ; người được phân quyền quyết định và phê duyệt.</p><button type="button" class="iflow-analysis" data-flow-analysis="' + node.stage + '">Đọc phần phân tích của bước này <span aria-hidden="true">↓</span></button>';
        if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
      }
      root.addEventListener('click', event => {
        const trigger = event.target.closest('[data-flow-node]');
        if (trigger) { openNode(trigger.dataset.flowNode,trigger,event); return; }
        if (event.target.closest('[data-flow-close]')) { close(); return; }
        const analysis = event.target.closest('[data-flow-analysis]');
        if (analysis) {
          const article = root.closest('.aim-model') || root.closest('.aim-hub') || document;
          const step = article.querySelectorAll('.aim-step')[Number(analysis.dataset.flowAnalysis)];
          if (step) openedBy = null;
          close();
          if (step) {
            step.open = true;
            const focus = step.querySelector('summary') || step;
            focus.focus({preventScroll:true});
            step.scrollIntoView({behavior:reduced() ? 'auto' : 'smooth',block:'start'});
          }
          return;
        }
        const button = event.target.closest('[data-flow-action]');
        if (!button) return;
        const action = button.dataset.flowAction;
        if (action === 'list') {
          const list = root.dataset.view !== 'list';
          root.dataset.view = list ? 'list' : 'diagram';
          button.setAttribute('aria-pressed',String(list)); button.textContent = list ? 'Xem sơ đồ tổng quan' : 'Đọc từng bước';
          root.querySelector('.iflow-zoom-tools').hidden = list;
          if (!list) { lastWidth = 0; resize(); }
          return;
        }
        if (action === 'fit') { fitted = true; size(fitScale,false); }
        else { fitted = false; size(action === 'actual' ? 1 : scale + (action === 'in' ? .25 : -.25),true); }
      });
      dialog.addEventListener('close', () => { if (openedBy && openedBy.isConnected) openedBy.focus({preventScroll:true}); });
      viewport.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('.iflow-node')) return;
        drag = {id:event.pointerId,x:event.clientX,y:event.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
        viewport.setPointerCapture(event.pointerId); viewport.classList.add('is-dragging');
      });
      viewport.addEventListener('pointermove', event => {
        if (!drag || drag.id !== event.pointerId) return;
        viewport.scrollTo(drag.left + drag.x-event.clientX,drag.top + drag.y-event.clientY);
      });
      function endDrag() { drag = null; viewport.classList.remove('is-dragging'); }
      viewport.addEventListener('pointerup',endDrag); viewport.addEventListener('pointercancel',endDrag);
      const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(resize); }) : null;
      if (observer) observer.observe(viewport); else window.addEventListener('resize',resize);
      bindings.add({root,dispose(){if(observer) observer.disconnect();else window.removeEventListener('resize',resize);cancelAnimationFrame(frame);if(dialog.open)close();}});
      resize();
    });
  };
})();
