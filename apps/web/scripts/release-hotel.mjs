// Usage: node scripts/release-hotel.mjs path/to/new/self-contained-demo.html
// This prepares tracked files for review. Publishing remains a normal push to main.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
if (process.argv.length !== 3) throw Error('Chỉ định đường dẫn đến bản demo HTML mới.');
const incoming = readFileSync(process.argv[2], 'utf8');
const meta = 'src/data/hotel-release.json';
const current = JSON.parse(read(meta));
if (current.product !== 'unesco-hotel-restaurant-ai' || current.channel !== 'demo')
  throw Error('Cần đúng kênh demo của UNESCO Hotel.');
const match = incoming.match(/DemoUpdate\.attach\(window,document,demoVm,'([\d.]+)',(\d+)\)/);
if (!match || incoming.split('DemoUpdate.attach(').length !== 2 || !incoming.includes('id="demo-label">Bản thử ' + match[1] + ' ·') ||
    !incoming.includes('unesco-hotel-restaurant-ai') || !incoming.includes('unesco.hotel.public.demo.state.'))
  throw Error('Tệp không đúng định dạng demo UNESCO Hotel.');
const version = match[1];
const parts = version.split('.').map(Number);
const prev = current.version.split('.').map(Number);
const first = parts.findIndex((n,i) => n !== prev[i]);
if (!/^(0|[1-9]\d{0,4})(\.(0|[1-9]\d{0,4})){2}$/.test(version) || first < 0 || parts[first] < prev[first])
  throw Error('Cần một phiên bản mới hơn ' + current.version + '.');
if (+match[2] !== current.demoSchema) throw Error('Cấu trúc dữ liệu đã đổi. Cần kiểm tra chuyển dữ liệu trước khi phát hành.');
const output = new Map();
function replace(path, marker, count) {
  const text = output.get(path) ?? read(path);
  const old = marker + current.version;
  if (text.split(old).length !== count + 1) throw Error('Cần kiểm tra lại nhãn trong ' + path);
  output.set(path, text.replaceAll(old, marker + version));
}
replace('public/unesco-hotel-ai/index.html', '<span data-version>', 2);
replace('public/unesco-ai-auto/index.html', '../unesco-hotel-ai/labels.js?v=', 1);
replace('public/unesco-ai-auto/index.html', 'giao_dien/industry-models.js?v=hotel-', 1);
replace('public/unesco-ai-auto/giao_dien/industry-models.js', '<span data-uhr-version>', 1);
output.set('public/unesco-hotel-ai/demo/index.html', incoming);
const updatedOn = new Date(Date.now() + 7 * 3600000).toISOString().slice(0,10);
output.set(meta, JSON.stringify({...current,version,updatedOn},null,2) + '\n');
for (const [path, data] of output) writeFileSync(resolve(root,path), data);
console.log('Đã đồng bộ ' + version + '. Cập nhật ghi chú trong ' + meta + ' và chạy npm run build rồi node --test scripts/test-hotel.mjs scripts/test-hotel-update.cjs.');
