// Run after npm run build, using only Node built-ins.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const dist = (path) => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const manifest = JSON.parse(dist('unesco-hotel-ai/release.json'));
const id = 'unesco-hotel-restaurant-ai';
for (const path of ['san-pham', 'bang-gia']) test(path + ' · thẻ chuyên ngành và liên kết', () => {
  const body = dist(path + '/index.html');
  const marker = 'id="unesco-hotel-restaurant-ai"';
  assert.equal(body.split(marker).length, 2);
  const card = body.split(marker)[1].split('</article>')[0];
  for (const old of ['unesco-security', 'unesco-property-ai'])
    assert.equal(body.split('id="' + old + '"').length, 2, old);
  for (const value of ['data-family="chuyen-nganh"', 'Bản thử ' + manifest.version, 'Liên hệ',
    '/unesco-hotel-ai/"', '/unesco-hotel-ai/demo/"', ...manifest.features]) assert.ok(card.includes(value), value);
  assert.ok(card.includes(manifest.summary) && card.includes('13 phân hệ'));
  assert.ok(body.includes('/unesco-hotel-ai/labels.js'));
  assert.ok(!body.includes('HOTEL &amp;amp; RESTAURANT'));
});

test('Mô hình AI · dùng đúng ngành 08 và giữ bảy ngành hiện hữu', () => {
  const ctx = vm.createContext({ROUTE:{q:{nganh:id}},esc:String,ic:()=>'',addEventListener(){}});
  ctx.window = ctx;
  for (const name of ['industry-models-data', 'industry-flow-data', 'industry-flow', 'industry-models'])
    vm.runInContext(dist('unesco-ai-auto/giao_dien/' + name + '.js'), ctx, {timeout:2000});
  const ids = Array.from(ctx.UNESCO_AI_MODELS, m => m.id);
  assert.deepEqual(ids.slice(0,8), ['dich-vu-ke-toan','thuong-mai','cung-ung-ban-le','xay-dung','san-xuat',
    'dich-vu-bao-ve','unesco-property-ai',id]);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes('khach-san-nha-hang'));
  const html = ctx.aiModelsPage();
  const chart = ctx.UNESCO_INDUSTRY_FLOWS[id];
  assert.equal(chart.nodes.length, 8);
  assert.deepEqual(Array.from(chart.nodes, n => n.stage), [0,1,2,3,4,5,6,7]);
  assert.equal(html.split('href="#/mo_hinh_ai?nganh=' + id + '"').length, 2);
  assert.equal(html.split('href="../unesco-hotel-ai/demo/"').length, 2);
  const heading = html.split('<header class="aim-model-head">')[1].split('</header>')[0];
  assert.ok(heading.includes('class="aim-demo-primary" href="../unesco-hotel-ai/demo/">MỞ DEMO'));
  assert.ok(heading.includes('href="../unesco-hotel-ai/#phan-he">13 phân hệ'));
  assert.equal(html.split('class="aim-step"').length - 1, 8);
  for (const s of ['Quản lý Nhà hàng – Khách sạn', 'UNESCO HOTEL & RESTAURANT AI', 'B06', '301', '502',
     '2.600.000', '1.900.000', 'data-uhr-version>' + manifest.version, 'href="../unesco-hotel-ai/"',
     '../unesco-hotel-ai/demo/', '../unesco-hotel-ai/#thu-trong-ca', '../unesco-hotel-ai/huong-dan.pdf']) assert.ok(html.includes(s), s);
  for (const key of ids) {
    ctx.ROUTE.q.nganh = key;
    const page = ctx.aiModelsPage();
    assert.ok(page.includes('data-model-id="' + key + '"'));
    assert.equal(page.includes('data-uhr-version'), key === id);
    if (key === 'unesco-property-ai') assert.ok(page.includes('../san-pham/unesco-property-ai/demo/'));
    if (key === 'dich-vu-bao-ve') assert.ok(page.includes('/san-pham/unesco-security/demo/#dashboard'));
  }
});

test('Bản tối ưu · các tệp JS thực sự được tải có mô hình và sơ đồ mới', () => {
  const index = dist('unesco-ai-auto/index.html');
  const js = Array.from(index.matchAll(/src="(giao_dien\/unesco-runtime-[^"]+\.js)"/g),
    m => dist('unesco-ai-auto/' + m[1])).join('\n');
  for (const token of [id,'data-uhr-version', '2.600.000', 'UNESCO_INDUSTRY_FLOWS']) assert.ok(js.includes(token), token);
  assert.equal(index.split('../unesco-hotel-ai/labels.js?v=' + manifest.version + '"').length, 2);
  assert.ok(dist('unesco-ai-auto/giao_dien/site-navigation.js').includes('"/unesco-hotel-ai/"'));
});

test('Đồng bộ phiên bản, demo, hướng dẫn và sitemap', () => {
  assert.equal(manifest.product, 'unesco-hotel-restaurant-ai');
  assert.equal(manifest.channel, 'demo');
  const demo = dist('unesco-hotel-ai/demo/index.html');
  assert.ok(demo.includes("DemoUpdate.attach(window,document,demoVm,'" + manifest.version + "'," + manifest.demoSchema + ")"));
  assert.ok(demo.includes('Bản thử ' + manifest.version));
  assert.match(demo, /class="[^"]*\bhome-grid\b[^"]*"/);
  assert.match(demo, /\bdata-launch=/);
  const product = dist('unesco-hotel-ai/index.html');
  assert.equal(product.split('<span data-version>' + manifest.version + '</span>').length - 1, 2);
  assert.equal(product.split('<span data-version>').length - 1, 2);
  assert.equal(product.split('id="phan-he"').length - 1, 1);
  assert.deepEqual(Array.from(product.matchAll(/href="\.\/demo\/\?module=(\d+)"/g), m=>Number(m[1])),
    Array.from({length:13}, (_,i)=>i));
  assert.equal(product.split('id="thu-trong-ca"').length - 1, 1);
  const shift = product.split('id="thu-trong-ca"')[1].split('</section>')[0];
  assert.deepEqual(Array.from(shift.matchAll(/href="\.\/demo\/\?module=(\d+)&amp;tab=(\d+)"/g),
    match => [Number(match[1]), Number(match[2])]), [[1,7],[7,2],[8,4]]);
  assert.ok(shift.includes('không dán sao kê thật'));
  assert.ok(product.includes('href="./demo/?huongDan=B06"'));
  assert.ok(dist('unesco-hotel-ai/huong-dan.pdf').startsWith('%PDF-'));
  assert.ok(dist('sitemap.xml').includes('/unesco-hotel-ai/</loc>'));
});
