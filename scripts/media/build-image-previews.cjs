/* Rebuild display-only WebP previews. Original files are never modified. */
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const repo = path.resolve(__dirname,'../..');
const web = path.join(repo,'apps/web'), publicRoot = path.join(web,'public');
const sharp = require(require.resolve('sharp',{paths:[web,process.env.SHARP_ROOT || web]}));
const inputsPath = path.join(__dirname,'image-preview-inputs.json');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const write = process.argv.includes('--write');
(async()=>{
  const manifestPath = path.join(web,'src/data/image-variants.json');
  const previous = JSON.parse(await fs.readFile(manifestPath,'utf8').catch(()=>'{}'));
  let inputs = JSON.parse(await fs.readFile(inputsPath,'utf8'));
  if (process.argv.includes('--refresh-inputs')) {
    const byVariant = new Map();
    for(const [src,entry] of Object.entries(previous)) for(const variant of entry.variants) byVariant.set(variant.src,src);
    const used = new Set();
    async function scan(dir) {
      for(const entry of await fs.readdir(dir,{withFileTypes:true})) {
        const file = path.join(dir,entry.name);
        if(entry.isDirectory()) { if(!['unesco-ai-auto','unesco-security'].includes(entry.name)) await scan(file); }
        else if(entry.name.endsWith('.html')) {
          const html = await fs.readFile(file,'utf8');
          for(const tag of html.match(/<(?:img|video)\b[^>]*>/g)||[]) for(const match of tag.matchAll(/\b(?:src|srcset|poster|data-lazy-poster)="([^"]*)"/g)) for(const part of match[1].split(',')) {
            const url = part.trim().split(/\s+/)[0], src = byVariant.get(url) || url;
            if (/^\/(?:brand|banner|screenshots|huong-dan|chung-nhan|video|videos)\//.test(src) || src === '/san-pham/unesco-security/assets/video-poster.jpg') {
              if (/\.(?:png|jpe?g|webp)$/.test(src) && !/-lon\.|og-|ecosystem-metallic/.test(src)) used.add(src);
            }
          }
        }
      }
    }
    await scan(path.join(web,'dist'));
    inputs = [...used].sort();
    if(write) await fs.writeFile(inputsPath,JSON.stringify(inputs,null,2)+'\n');
  }
  const files = inputs.map(src=>{
    const file=path.resolve(publicRoot,'.'+src);
    if(!file.startsWith(path.resolve(publicRoot)+path.sep)) throw Error('Image outside public root: '+src);
    return file;
  });
  const manifest = {}, report = [], generated = [];
  const destination = path.join(publicRoot,'media/previews');
  if (write) await fs.mkdir(destination,{recursive:true});
  let cursor = 0;
  async function worker() {
    while(cursor < files.length) {
      const file = files[cursor++], input = await fs.readFile(file), meta = await sharp(input).metadata();
      const relative = '/' + path.relative(publicRoot,file).split(path.sep).join('/');
      if (!meta.width || !meta.height || meta.pages > 1) continue;
      const sourceHash = hash(input), variants = [];
      const widths = [...new Set([480,960,1280].map(width=>Math.min(width,meta.width)))];
      for(const width of widths) {
        // Already-small WebP sources remain the display source.
        if (width === meta.width && meta.format === 'webp' && input.length < 50000) continue;
        const data = await sharp(input).rotate().resize({width,withoutEnlargement:true}).webp({quality:92,effort:5}).toBuffer();
        if(data.length >= input.length * .92) continue;
        const name = path.basename(file,path.extname(file)).replace(/[^a-z0-9_-]/gi,'-') + '-' + hash(Buffer.from(relative+sourceHash)).slice(0,10) + '-' + width + '.webp';
        const src = '/media/previews/' + name;
        if(write) await fs.writeFile(path.join(destination,name),data);
        variants.push({src,width,bytes:data.length});
        generated.push({src,bytes:data.length});
      }
      manifest[relative] = {width:meta.width,height:meta.height,bytes:input.length,variants};
      const at = width => [...variants,{src:relative,width:meta.width,bytes:input.length}].sort((a,b)=>a.width-b.width||a.bytes-b.bytes).find(item=>item.width>=Math.min(width,meta.width));
      report.push({source:relative,width:meta.width,height:meta.height,originalBytes:input.length,originalSha256:sourceHash,preview480Bytes:at(480).bytes,preview960Bytes:at(960).bytes,preview1280Bytes:at(1280).bytes,variants});
      if(hash(await fs.readFile(file))!==sourceHash) throw Error('Original changed during generation: '+relative);
    }
  }
  await Promise.all(Array.from({length:3},worker));
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a],[b])=>a.localeCompare(b)));
  report.sort((a,b)=>a.source.localeCompare(b.source));
  const totals = report.reduce((sum,item)=>{for(const key of ['originalBytes','preview480Bytes','preview960Bytes','preview1280Bytes'])sum[key]+=item[key];return sum;},{originalBytes:0,preview480Bytes:0,preview960Bytes:0,preview1280Bytes:0});
  const result = {scope:'Display preview candidates; totals are not initial page transfer. Original download/full-size files unchanged.',quality:92,sizes:[480,960,1280],sourceCount:report.length,generatedCount:generated.length,generatedBytes:generated.reduce((sum,item)=>sum+item.bytes,0),totals,assets:report};
  if(write) {
    // Only remove previously generated previews in this dedicated directory.
    const keep = new Set(generated.map(item=>item.src));
    for(const entry of Object.values(previous)) for(const variant of entry.variants) if(!keep.has(variant.src)) {
      const file = path.resolve(publicRoot,'.'+variant.src), allowed = path.resolve(destination)+path.sep;
      if(!file.startsWith(allowed) || path.extname(file)!=='.webp') throw Error('Unsafe stale preview path');
      const stat = await fs.lstat(file).catch(error=>{if(error.code==='ENOENT')return null;throw error;});
      if(stat) { if(!stat.isFile() || stat.isSymbolicLink()) throw Error('Unexpected preview file type'); await fs.unlink(file); }
    }
    await fs.writeFile(manifestPath,JSON.stringify(sorted,null,2)+'\n');
    await fs.writeFile(path.join(__dirname,'image-preview-report.json'),JSON.stringify(result,null,2)+'\n');
  }
  console.log(JSON.stringify({write,sourceCount:result.sourceCount,generatedCount:result.generatedCount,generatedBytes:result.generatedBytes,totals},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
