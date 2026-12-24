/* 03/12/2026 chủ DN «Tải 3d»: văn phòng 3D của gói «Văn phòng AI UNESCO 2.3» (OfficeScene.vue) chuyển sang JavaScript thuần.
   three.js 0.187.0 tải từ registry.npmjs.org, sha512 khớp package-lock của gói (E:\KY THUAT\VAN PHONG\THREE_0_187_0_TAI_VE).
   Chỉ là cảnh minh hoạ: rê chuột / chạm làm robot chào, bấm tên chỉ chọn thẻ bên dưới – không gửi lệnh nào.
   Trạng thái (đang làm / chờ người / chờ việc) do vp23.js truyền vào từ dữ liệu thật. Máy không dựng được WebGL → báo và giữ danh sách. */
import * as THREE from 'three';
import {OrbitControls} from './OrbitControls.js';

const MAU = {white: 0xf7faf8, green: 0x1e9c4b, dark: 0x16743b, blue: 0x3f7fa6, ice: 0xa9d6ee, gold: 0xd4af37};
const KHU = [['accounting', 'KẾ TOÁN'], ['direction', 'ĐIỀU HÀNH'], ['admin', 'HÀNH CHÍNH'], ['knowledge', 'TRI THỨC'], ['care', 'HỒ SƠ KHÁCH'],
  ['sales', 'KINH DOANH'], ['creative', 'NỘI DUNG · SÁNG TẠO'], ['product', 'SẢN PHẨM'], ['commerce', 'THƯƠNG MẠI ĐIỆN TỬ']];
const khuCua = a => /^(commander|coordinator)$/i.test(a.id) ? 'direction' : (a.department || '').startsWith('Kế toán') ? 'accounting'
  : ({'Điều hành': 'direction', 'Kiểm soát chất lượng': 'direction', 'Kinh doanh': 'sales', 'Chăm sóc khách': 'care', 'Tri thức': 'knowledge', 'Hành chính': 'admin', 'Nội dung': 'creative', 'Sáng tạo': 'creative', 'Sản phẩm': 'product', 'Thương mại điện tử': 'commerce'})[a.department] || 'admin';
const ten = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/** ds: [{id,name,nickname,department,greeting,accessory,family,variant}], tt(id) → 'running'|'help'|'idle', chon(id) khi bấm tên robot. */
export function dung(host, ds, tt, chon) {
  const giam = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer, scene, camera, controls, room, frame = 0, shown = true, huy = false, extent = 23, labelsDirty = true, lastDrawAt = 0, chuyenDong = !giam.matches;
  let hovered = '', touched = '', touchTimer, positions = [];
  const robots = new Map(), rings = new Map(), targets = [], materials = new Map(), geometries = new Map(), eyePointer = new THREE.Vector2();
  host.innerHTML = `<div class="v3-wrap"><div class="v3-canvas"></div><div class="v3-labels"></div>
    <div class="v3-top"><div class="v3-brand"><img src="giao_dien/unesco_logo.png" alt=""><div><strong>VĂN PHÒNG AI UNESCO</strong><span>${ds.length} robot · theo việc thật của BOT TỔNG</span></div></div>
      <div class="v3-tools"><label class="v3-motion"><input type="checkbox" ${chuyenDong ? 'checked' : ''}> Chuyển động nhẹ</label><button type="button" class="v3-reset" title="Góc nhìn ban đầu" aria-label="Góc nhìn ban đầu">⟲</button></div></div>
    <div class="v3-greet" hidden></div><span class="v3-hint">Trỏ tới để làm quen · Kéo để xoay · Chạm tên để chọn</span></div>`;
  const wrap = host.firstElementChild, canvasHost = wrap.querySelector('.v3-canvas'), labelsEl = wrap.querySelector('.v3-labels'), greetEl = wrap.querySelector('.v3-greet');
  const attention = () => hovered || touched;
  const material = (color, metalness = 0, roughness = .62) => { const k = `${color}:${metalness}:${roughness}`; if (!materials.has(k)) materials.set(k, new THREE.MeshStandardMaterial({color, metalness, roughness})); return materials.get(k); };
  const geometry = (k, f) => { if (!geometries.has(k)) geometries.set(k, f()); return geometries.get(k); };
  const mesh = (g, m, p, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; p.add(o); return o; };
  const box = (w, h, d, m, p, x, y, z) => mesh(geometry(`b:${w}:${h}:${d}`, () => new THREE.BoxGeometry(w, h, d)), m, p, x, y, z);
  const sphere = (r, m, p, x, y, z, s = [1, 1, 1]) => { const o = mesh(geometry(`s:${r}`, () => new THREE.SphereGeometry(r, 12, 8)), m, p, x, y, z); o.scale.set(s[0], s[1], s[2]); return o; };
  const cylinder = (a, b, h, m, p, x, y, z) => mesh(geometry(`c:${a}:${b}:${h}`, () => new THREE.CylinderGeometry(a, b, h, 16)), m, p, x, y, z);
  function sign(text, w, h, p, dark = false) {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const cx = c.getContext('2d'); if (!cx) return null;
    cx.fillStyle = dark ? '#16743B' : '#F7FAF8'; cx.fillRect(0, 0, 1024, 128); cx.font = '600 49px Segoe UI, sans-serif'; cx.fillStyle = dark ? '#F7FAF8' : '#16743B';
    cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, 512, 67, 960);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const panel = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t}), p, 0, 0, 0); panel.castShadow = false; return panel;
  }
  function station(p, prof) {
    const commander = /^(commander|coordinator)$/i.test(p.id), group = new THREE.Group(); group.position.set(p.x, 0, p.z); group.scale.setScalar(.6); room.add(group);
    const white = material(MAU.white), green = material(MAU.green, .12, .36), metal = material(MAU.blue, .55, .32), gold = material(MAU.gold, .65, .3), screen = material(0x123c43, .2, .35), glass = material(MAU.ice, .25, .22);
    if (commander) { cylinder(2.15, 2.15, .18, white, group, 0, 1.6, -.55); cylinder(2.18, 2.18, .045, gold, group, 0, 1.48, -.55); }
    else { box(4.4, .18, 1.9, white, group, 0, 1.6, -.55); box(4.4, .045, 1.9, gold, group, 0, 1.48, -.55); }
    [-1.9, 1.9].forEach(x => box(.12, 1.5, 1.7, metal, group, x, .72, -.55));
    box(1.65, 1.03, .12, screen, group, 0, 2.25, -.95); box(1.45, .82, .035, glass, group, 0, 2.26, -.87);
    box(.92, .06, .02, white, group, -.12, 2.45, -.84); box(.72, .035, .02, white, group, -.22, 2.24, -.84); box(.11, .4, .11, metal, group, 0, 1.83, -.95); box(.75, .05, .38, metal, group, 0, 1.72, -.95);
    box(1.15, .055, .4, white, group, 0, 1.73, -.05); box(.23, .06, .3, metal, group, .93, 1.73, -.05); box(.52, .055, .62, white, group, -1.6, 1.73, -.5); cylinder(.13, .12, .29, gold, group, 1.6, 1.84, -.65);
    box(1.2, .16, 1.05, green, group, 0, .77, .94); box(1.2, .7, .14, green, group, 0, 1.1, 1.43); cylinder(.07, .07, .65, metal, group, 0, .4, .94);
    const accent = material(prof.id === 'QualityControl' ? 0x9d2a40 : prof.family === 'gold' ? MAU.gold : prof.family === 'blue' ? MAU.blue : MAU.green, .4, .33), face = material(0x10393f, .25, .3), eyeM = material(0xc7f3ec, .08, .35);
    const robot = new THREE.Group(); robot.position.z = 1.02; robot.scale.setScalar(1.08); group.add(robot);
    sphere(.51, white, robot, 0, 1.22, 0, [1, .95, .73]); cylinder(.32, .38, .12, accent, robot, 0, 1.57, 0);
    sphere(.17, accent, robot, 0, 1.27, .36, [1, .88, .35]); sphere(.075, white, robot, 0, 1.28, .42, [.5, 1, .25]);
    [-.25, .25].forEach(x => sphere(.24, white, robot, x, .74, .15, [.85, .65, 1.2]));
    const head = new THREE.Group(); head.position.set(0, 2.03, 0); robot.add(head);
    sphere(.77, white, head, 0, 0, 0, [1.12, .83, .8]); sphere(.65, face, head, 0, -.025, .28, [1.12, .69, .65]);
    [-.82, .82].forEach(x => sphere(.135, accent, head, x, -.035, 0, [.65, 1.55, .8]));
    const eyes = [-.26, .26].map(x => sphere(.085, eyeM, head, x, .015, .672, [.72, 1.3, .38]));
    [-.44, .44].forEach(x => sphere(.075, material(0xe9adb5, .05, .8), head, x, -.15, .62, [1, .44, .25]));
    const mouth = box(.19, .028, .03, eyeM, head, 0, -.22, .68);
    const smile = mesh(geometry('smile', () => new THREE.TorusGeometry(.15, .024, 5, 14, Math.PI)), eyeM, head, 0, -.17, .67); smile.rotation.z = Math.PI;
    cylinder(.035, .035, .24, metal, head, 0, .71, 0); sphere(.105, accent, head, 0, .88, 0);
    const arms = [-.64, .64].map(x => { const arm = new THREE.Group(); arm.position.set(x, 1.49, .02); robot.add(arm); sphere(.15, accent, arm, 0, 0, 0); sphere(.16, white, arm, 0, -.25, .025, [.9, 1.7, .9]); sphere(.18, white, arm, 0, -.5, .06, [.9, 1, .9]); return arm; });
    const accessory = new THREE.Group(); robot.add(accessory);
    if (prof.accessory === 'captain') {
      box(.62, .12, .11, gold, head, 0, .57, .45); [-.2, 0, .2].forEach((x, i) => { const j = box(.12, .12, .06, gold, head, x, .7 + (i === 1 ? .035 : 0), .45); j.rotation.z = Math.PI / 4; });
    } else if (prof.accessory === 'headset') {
      const band = mesh(geometry('headset', () => new THREE.TorusGeometry(.86, .045, 6, 16, Math.PI)), metal, head, 0, -.03, -.04); band.scale.y = .85; box(.06, .35, .06, metal, head, .78, -.23, .13); sphere(.07, accent, head, .77, -.42, .22, [1.6, .7, 1]);
    } else {
      accessory.position.set(-.84, 1.11, .43); accessory.rotation.z = .13;
      if (prof.accessory === 'palette') { sphere(.3, white, accessory, 0, 0, 0, [.9, 1.1, .18]); [[MAU.green, -.13, .1], [MAU.blue, .1, .16], [MAU.gold, .1, -.1]].forEach(([c, x, y]) => sphere(.055, material(c), accessory, x, y, .065, [1, 1, .3])); }
      else if (prof.accessory === 'book') { box(.55, .47, .08, accent, accessory, 0, 0, 0); box(.23, .41, .04, white, accessory, -.13, 0, .07); box(.23, .41, .04, white, accessory, .13, 0, .07); box(.025, .43, .03, gold, accessory, 0, 0, .1); }
      else { box(.5, .62, .08, accent, accessory, 0, 0, 0); box(.42, .53, .04, white, accessory, 0, 0, .06);
        if (prof.accessory === 'chart') [-.12, 0, .12].forEach((x, i) => box(.065, .13 + i * .09, .025, accent, accessory, x, -.1 + i * .045, .1));
        else [-.14, 0, .14].forEach(y => box(.29, .025, .025, accent, accessory, 0, y, .1)); }
    }
    head.scale.x = 1 + (prof.variant % 3) * .025; head.scale.y = 1 - (prof.variant % 2) * .035;
    robots.set(p.id, {body: robot, head, leftArm: arms[0], rightArm: arms[1], eyes, mouth, smile, accessory, variant: prof.variant, greetUntil: 0, lastGreet: -Infinity});
    group.traverse(o => { if (o.isMesh) { o.userData.agentId = p.id; targets.push(o); } });
    const ring = mesh(geometry('ring', () => new THREE.RingGeometry(.88, 1.01, 32)), new THREE.MeshBasicMaterial({color: MAU.blue, transparent: true, opacity: .3, side: THREE.DoubleSide}), room, p.x, .045, p.z + .61);
    ring.rotation.x = -Math.PI / 2; ring.castShadow = false; rings.set(p.id, ring);
  }
  function plant(x, z) {
    const p = new THREE.Group(); p.position.set(x, 0, z); room.add(p);
    cylinder(.36, .27, .57, material(MAU.white, .1, .5), p, 0, .29, 0); cylinder(.365, .365, .05, material(MAU.gold, .6, .3), p, 0, .54, 0); cylinder(.025, .045, 1.3, material(MAU.dark), p, 0, 1, 0);
    for (let i = 0; i < 5; i++) { const a = i * 2.4, l = sphere(.34, material(i % 2 ? MAU.dark : MAU.green), p, Math.cos(a) * .2, .92 + i * .14, Math.sin(a) * .2, [.65, 1.6, .45]); l.rotation.z = Math.cos(a) * .55; }
  }
  function layout() {
    // chỉ dựng khu có robot (các mục đang ẩn tạm không có bàn trống)
    const co = KHU.map(([key, name]) => ({key, name, agents: ds.filter(a => khuCua(a) === key)})).filter(z => z.agents.length);
    const columns = Math.min(3, co.length), rows = Math.ceil(co.length / columns), gap = 1.25;
    co.forEach((z, i) => { z.column = i % columns; z.row = Math.floor(i / columns); });
    const widths = Array(columns).fill(9), depths = Array(rows).fill(4.7);
    co.forEach(z => { const c = z.agents.findIndex(a => /^commander$/i.test(a.id)); if (z.key === 'direction' && c >= 0 && z.agents.length === 3) { const cap = z.agents.splice(c, 1)[0]; z.agents.splice(1, 0, cap); }
      z.columns = Math.max(1, Math.min(z.key === 'accounting' ? 4 : 3, z.agents.length));
      widths[z.column] = Math.max(widths[z.column], z.columns * 3.15 + 1.2); depths[z.row] = Math.max(depths[z.row], Math.ceil(z.agents.length / z.columns) * 2.8 + 1.5); });
    const width = widths.reduce((a, b) => a + b, 0) + gap * (columns - 1) + 3.4, depth = depths.reduce((a, b) => a + b, 0) + gap * (rows - 1) + 3.4;
    co.forEach(z => { z.width = widths[z.column]; z.depth = depths[z.row];
      z.x = -width / 2 + 1.7 + widths.slice(0, z.column).reduce((a, b) => a + b, 0) + gap * z.column + z.width / 2;
      z.z = -depth / 2 + 1.7 + depths.slice(0, z.row).reduce((a, b) => a + b, 0) + gap * z.row + z.depth / 2; });
    return {zones: co, width, depth};
  }
  function buildRoom() {
    room = new THREE.Group(); scene.add(room);
    const {zones, width: w, depth: d} = layout(); extent = Math.max(w * .61, d * .76);
    const white = material(MAU.white), green = material(MAU.dark), blue = material(MAU.blue, .55, .3), gold = material(MAU.gold, .65, .3);
    box(w + .35, .38, d + .35, blue, room, 0, -.3, 0); box(w, .18, d, white, room, 0, -.08, 0); box(w, .045, .07, gold, room, 0, .02, d / 2 - .05); box(.07, .045, d, gold, room, w / 2 - .05, .02, 0);
    box(w, 3.6, .18, white, room, 0, 1.77, -d / 2); box(.18, 2.4, d, white, room, -w / 2, 1.17, 0); box(w, .08, .24, gold, room, 0, 3.6, -d / 2); box(.24, .08, d, gold, room, -w / 2, 2.4, 0);
    box(w, .26, .21, green, room, 0, .2, -d / 2 + .03); box(.21, .26, d, green, room, -w / 2 + .03, .2, 0);
    const glass = new THREE.MeshStandardMaterial({color: MAU.ice, transparent: true, opacity: .38, roughness: .18, metalness: .15, depthWrite: false});
    for (let x = -w / 2 + 2.5; x < w / 2 - 1; x += 3.2) { box(2.9, 2.35, .07, glass, room, x, 2.06, -d / 2 + .13); box(.055, 2.45, .11, blue, room, x - 1.48, 2.06, -d / 2 + .2); box(2.95, .055, .11, blue, room, x, .86, -d / 2 + .2); }
    const back = sign('VĂN PHÒNG AI UNESCO', Math.min(16, w - .8), 1.1, room, true); if (back) back.position.set(0, 2.2, -d / 2 + .24);
    zones.forEach(z => {
      const dir = z.key === 'direction';
      box(z.width - .2, .025, z.depth - .2, material(dir ? 0xe9f3ec : 0xedf3f4), room, z.x, .025, z.z); box(z.width - .2, .035, .045, dir ? gold : blue, room, z.x, .045, z.z - z.depth / 2 + .1);
      box(.065, .5, z.depth - .45, white, room, z.x - z.width / 2 + .1, .27, z.z); box(.075, .035, z.depth - .45, dir ? gold : blue, room, z.x - z.width / 2 + .1, .54, z.z);
      const panel = sign(z.name, Math.min(z.width - 1, 7.4), .52, room, dir); if (panel) { panel.position.set(z.x, .7, z.z - z.depth / 2 + .35); panel.rotation.x = -.28; }
      const rowCount = Math.max(1, Math.ceil(z.agents.length / z.columns));
      z.agents.forEach((a, i) => { const row = Math.floor(i / z.columns), rowSize = Math.min(z.columns, z.agents.length - row * z.columns);
        const p = {id: a.id, name: a.name, nick: a.nickname, x: z.x + (i % z.columns - (rowSize - 1) / 2) * 3.15, z: z.z + (row - (rowCount - 1) / 2) * 2.8 + .18}; positions.push(p); station(p, a); });
    });
    plant(-w / 2 + .85, -d / 2 + .85); plant(w / 2 - .8, -d / 2 + .8); plant(w / 2 - .8, d / 2 - .8); plant(-w / 2 + .85, d / 2 - .8);
    labelsDirty = true; capNhatVong(); fit(); requestRender();
  }
  function capNhatVong() {
    rings.forEach((m, id) => { const s = tt(id), att = id === attention(), mat = m.material;
      mat.color.setHex(s === 'help' ? MAU.gold : s === 'running' ? MAU.blue : att ? MAU.green : 0x9bafb2); mat.opacity = att ? 1 : s === 'idle' ? .27 : .8; m.scale.setScalar(att ? 1.22 : 1); });
    labelsDirty = true; requestRender();
  }
  function projectLabels() {
    const r = canvasHost.getBoundingClientRect(), occ = [];
    const ordered = [...positions].sort((a, b) => Number(b.id === attention()) - Number(a.id === attention()) || Number(tt(b.id) === 'running') - Number(tt(a.id) === 'running'));
    labelsEl.innerHTML = ordered.flatMap(p => {
      const sel = p.id === attention(), cap = sel ? p.name : p.nick, pt = new THREE.Vector3(p.x, 2.5, p.z + .4).project(camera);
      const w = Math.min(sel ? (r.width < 650 ? 170 : 220) : 110, Math.max(48, cap.length * (sel ? 6.6 : 5.8) + 14)), h = sel ? 32 : 24, x = (pt.x * .5 + .5) * r.width, y = (-.5 * pt.y + .5) * r.height;
      if (pt.z < -1 || pt.z > 1 || x - w / 2 < 8 || x + w / 2 > r.width - 8 || y - h < 95 || y > r.height - 34) return [];
      if (occ.some(a => Math.abs(a.x - x) < (a.w + w) / 2 + 4 && Math.abs(a.y - y) < (a.h + h) / 2 + 3)) return [];
      occ.push({x, y, w, h});
      return [`<button type="button" class="v3-label ${sel ? 'attended' : ''} ${tt(p.id)}" data-v3="${ten(p.id)}" style="left:${x}px;top:${y}px" aria-label="Chọn ${ten(p.name)}">${ten(cap)}</button>`];
    }).join('');
    labelsDirty = false;
  }
  function veLoiChao() {
    const id = attention(), a = ds.find(x => x.id === id);
    if (!a) { greetEl.hidden = true; return; }
    const s = tt(id), noi = s === 'running' ? 'đang làm việc' : s === 'help' ? 'có ô chờ người' : 'chờ việc';
    greetEl.hidden = false; greetEl.innerHTML = `<strong>${ten(a.nickname)} · ${ten(a.name)}</strong><small>${ten(a.department)} · ${noi}</small><p>${ten(a.greeting)}</p>`;
  }
  function draw(time = 0) {
    frame = 0; if (huy || !shown || document.hidden || !renderer) return;
    if (time - lastDrawAt < 32) { frame = requestAnimationFrame(draw); return; } lastDrawAt = time;
    let animating = false; const canMove = chuyenDong && !giam.matches;
    robots.forEach((rig, id) => {
      const s = tt(id), working = s === 'running', help = s === 'help', happy = false, att = id === attention();
      const greeting = canMove && rig.greetUntil > time, cycle = time * .003 + rig.variant;
      rig.body.position.y = working && canMove ? Math.sin(cycle) * .045 : 0;
      rig.head.rotation.set(0, 0, help ? .12 : working ? -.07 : 0);
      if (att && canMove) { rig.head.rotation.y = eyePointer.x * .14; rig.head.rotation.x = -eyePointer.y * .07; }
      rig.leftArm.rotation.z = working ? -.3 : .08; rig.rightArm.rotation.z = help ? -1.15 : working ? .3 : -.08;
      if (greeting) { const rem = (rig.greetUntil - time) / 1450; rig.rightArm.rotation.z = -1.85 + Math.sin(time * .018) * .28; rig.head.rotation.z = Math.sin(time * .007) * .08 * rem; }
      else if (working && canMove) { rig.leftArm.rotation.x = Math.sin(cycle) * .12; rig.rightArm.rotation.x = -Math.sin(cycle) * .12; }
      if (!working || !canMove) { rig.leftArm.rotation.x = 0; rig.rightArm.rotation.x = 0; }
      rig.eyes.forEach((eye, i) => { const blink = greeting && Math.sin(time * .012) > .97; eye.scale.y = blink ? .18 : happy ? .45 : help ? 1.08 : 1.3; eye.rotation.z = help ? (i === 0 ? -.12 : .12) : 0; eye.position.x = (i === 0 ? -.26 : .26) + (att && canMove ? eyePointer.x * .025 : 0); });
      rig.mouth.visible = !greeting && s !== 'idle'; rig.smile.visible = greeting || s === 'idle'; rig.mouth.scale.x = help ? .6 : 1;
      rig.accessory.rotation.x = working && canMove ? Math.sin(cycle) * .035 : 0;
      animating = animating || (canMove && working) || greeting;
    });
    renderer.render(scene, camera); if (labelsDirty) projectLabels(); if (animating) frame = requestAnimationFrame(draw);
  }
  function requestRender() { if (!frame && !huy && shown && !document.hidden && renderer) frame = requestAnimationFrame(draw); }
  function cameraChanged() { labelsDirty = true; requestRender(); }
  function fit() { const r = canvasHost.getBoundingClientRect(); if (!r.width || !r.height) return; const ratio = r.width / r.height, v = ratio < 1 ? extent / ratio : Math.max(extent * .7, extent / ratio);
    renderer.setSize(r.width, r.height); camera.left = -v * ratio; camera.right = v * ratio; camera.top = v; camera.bottom = -v; camera.updateProjectionMatrix(); cameraChanged(); }
  function reset() { camera.position.set(32, 44, 44); controls.target.set(0, 0, 0); camera.zoom = 1; camera.updateProjectionMatrix(); controls.update(); cameraChanged(); }
  function greet(id) { const rig = robots.get(id), now = performance.now(); if (rig && chuyenDong && !giam.matches && now - rig.lastGreet > 2000) { rig.greetUntil = now + 1450; rig.lastGreet = now; requestRender(); } }
  function setAttention(fn) { const truoc = attention(); fn(); const sau = attention(); if (sau !== truoc) { if (sau) greet(sau); capNhatVong(); veLoiChao(); } }
  function hit(e) { const r = renderer.domElement.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return '';
    const pt = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), ray = new THREE.Raycaster(); eyePointer.copy(pt); ray.setFromCamera(pt, camera);
    return String((ray.intersectObjects(targets, false)[0] || {object: {userData: {}}}).object.userData.agentId || ''); }
  function choose(id) { setAttention(() => { touched = id; }); clearTimeout(touchTimer); touchTimer = setTimeout(() => setAttention(() => { touched = ''; }), 2500); chon && chon(id); }
  let start = {x: 0, y: 0}, pid, dragged = false, lastHit = 0; const pids = new Set();
  const down = e => { if (e.button !== 0) return; pids.add(e.pointerId); if (pids.size > 1) { dragged = true; setAttention(() => { hovered = ''; }); return; } start = {x: e.clientX, y: e.clientY}; pid = e.pointerId; dragged = false; };
  const move = e => { if (pids.size > 1 || dragged) { setAttention(() => { hovered = ''; }); return; } if (pid !== undefined && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) { dragged = true; setAttention(() => { hovered = ''; }); return; }
    if (e.pointerType !== 'mouse' || pid !== undefined) return; const n = performance.now(); if (n - lastHit < 35) return; lastHit = n; const id = hit(e); setAttention(() => { hovered = id; }); if (id) requestRender(); };
  const leave = () => setAttention(() => { hovered = ''; });
  const cancel = e => { pids.delete(e.pointerId); if (e.pointerId === pid) pid = undefined; dragged = pids.size > 0; setAttention(() => { hovered = ''; }); };
  const up = e => { pids.delete(e.pointerId); if (e.pointerId !== pid) { if (!pids.size) { pid = undefined; dragged = false; } return; } pid = undefined;
    if (dragged || pids.size > 0 || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) { dragged = pids.size > 0; return; } const id = hit(e); if (id) choose(id); };
  const vis = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else requestRender(); };
  let ro, io;
  try {
    scene = new THREE.Scene(); scene.background = new THREE.Color(MAU.white);
    renderer = new THREE.WebGLRenderer({antialias: true, powerPreference: 'low-power'}); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
    renderer.domElement.setAttribute('role', 'img'); renderer.domElement.setAttribute('aria-label', 'Văn phòng AI UNESCO 3D. Trỏ tới robot để làm quen; danh sách robot ở bên dưới.');
    canvasHost.appendChild(renderer.domElement);
    camera = new THREE.OrthographicCamera(-25, 25, 20, -20, .1, 200); controls = new OrbitControls(camera, renderer.domElement);
    Object.assign(controls, {enablePan: false, enableDamping: false, minZoom: .7, maxZoom: 2.4, minPolarAngle: .35, maxPolarAngle: 1.13, minAzimuthAngle: -.7, maxAzimuthAngle: 1}); controls.addEventListener('change', cameraChanged);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x85a296, 2.6)); const sun = new THREE.DirectionalLight(0xffffff, 3.2); sun.position.set(-18, 35, 20); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 100}); sun.shadow.normalBias = .05; scene.add(sun);
    reset(); buildRoom();
    ro = new ResizeObserver(fit); ro.observe(canvasHost);
    io = new IntersectionObserver(en => { shown = !!(en[0] && en[0].isIntersecting); if (shown) requestRender(); else { cancelAnimationFrame(frame); frame = 0; } }); io.observe(canvasHost);
    const el = renderer.domElement; el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up); el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); el.addEventListener('pointercancel', cancel);
    el.addEventListener('webglcontextlost', e => { e.preventDefault(); huy = true; cancelAnimationFrame(frame); wrap.insertAdjacentHTML('beforeend', '<div class="v3-loi v3-loi-de">Trình duyệt tạm dừng phòng 3D (mất WebGL). Danh sách robot bên dưới vẫn dùng được.</div>'); });
    document.addEventListener('visibilitychange', vis);
  } catch (e) {
    host.innerHTML = `<div class="v3-loi">Thiết bị này chưa dựng được phòng 3D (${ten(e.message || e)}). Danh sách robot bên dưới vẫn dùng được.</div>`;
    return {capNhat() {}, huy() {}};
  }
  labelsEl.addEventListener('click', e => { const b = e.target.closest('[data-v3]'); if (b) choose(b.dataset.v3); });
  labelsEl.addEventListener('pointerover', e => { const b = e.target.closest('[data-v3]'); if (b) setAttention(() => { hovered = b.dataset.v3; }); });
  labelsEl.addEventListener('pointerout', e => { const b = e.target.closest('[data-v3]'); if (b && !b.contains(e.relatedTarget)) setAttention(() => { hovered = ''; }); });
  wrap.querySelector('.v3-reset').onclick = reset;
  wrap.querySelector('.v3-motion input').onchange = e => { chuyenDong = e.target.checked; if (!chuyenDong) robots.forEach(r => r.greetUntil = 0); requestRender(); };
  return {
    capNhat() { capNhatVong(); veLoiChao(); },
    huy() { huy = true; cancelAnimationFrame(frame); clearTimeout(touchTimer); ro && ro.disconnect(); io && io.disconnect(); document.removeEventListener('visibilitychange', vis);
      controls.dispose(); scene.traverse(o => { if (o.isMesh) { o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
      renderer.dispose(); renderer.domElement.remove(); }
  };
}
