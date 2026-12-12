import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import manifest from '../../data/hotel-release.json';

// Never advertise a new release when the actual demo or product still targets an older build.
export const GET: APIRoute = async () => {
  const dir = join(process.cwd(), 'public', 'unesco-hotel-ai');
  const [demo, product] = await Promise.all(['demo/index.html', 'index.html'].map(f => readFile(join(dir, f), 'utf8')));
  if (manifest.product !== 'unesco-hotel-restaurant-ai' || manifest.channel !== 'demo'
    || !/^(0|[1-9]\d{0,4})(\.(0|[1-9]\d{0,4})){2}$/.test(manifest.version)
    || !Number.isSafeInteger(manifest.demoSchema) || manifest.demoSchema < 1
    || !demo.includes(`DemoUpdate.attach(window,document,demoVm,'${manifest.version}',${manifest.demoSchema})`)
    || !product.includes(`<span data-version>${manifest.version}</span>`)) {
    throw Error('Bản phát hành khách sạn chưa đồng bộ với trang giới thiệu và demo.');
  }
  return new Response(JSON.stringify(manifest), {headers: {'content-type': 'application/json; charset=utf-8'}});
};
