
from pathlib import Path
import re,sys,json
root=Path(__file__).resolve().parents[1]
pages=root/'apps/web/src/pages'
# route map
routes={'/'}
astro_noindex=set()
data=root/'apps/web/src/data'
article_slugs=set(re.findall(r"slug: '([a-z0-9\-]+)'", (data/'articles.ts').read_text(encoding='utf-8')))
article_slugs|={a['slug'] for a in json.loads((data/'erp-articles.json').read_text(encoding='utf-8'))}
article_slugs|={a['slug'] for a in json.loads((data/'xii-customer-articles.json').read_text(encoding='utf-8'))}
article_slugs|={a['slug'] for a in json.loads((data/'xii-monthly-articles.json').read_text(encoding='utf-8'))}
article_slugs|={a['slug'] for a in json.loads((data/'xii-visual-articles.json').read_text(encoding='utf-8'))}
article_slugs|={a['slug'] for a in json.loads((data/'ai-business-articles.json').read_text(encoding='utf-8'))}
video_source=(data/'videos.ts').read_text(encoding='utf-8')
video_slugs=set(re.findall(r"(?:\bv\(|slug: )'([a-z0-9\-]+)'",video_source))
video_slugs|={v['slug'] for v in json.loads((data/'erp-videos.json').read_text(encoding='utf-8'))}
video_slugs|={v['slug'] for v in json.loads((data/'xii-monthly-videos.json').read_text(encoding='utf-8'))}
routes|={f'/kien-thuc/{s}/' for s in article_slugs}
routes|={f'/video/{s}/' for s in video_slugs}
security_dir=root/'apps/web/public/san-pham/unesco-security/content'
security_slugs={json.loads(p.read_text(encoding='utf-8'))['slug'] for p in security_dir.glob('*.json')}
routes|={f'/san-pham/unesco-security/bai-viet/{s}/' for s in security_slugs}
for p in pages.rglob('*.astro'):
 rel=p.relative_to(pages)
 if '[' in str(rel): continue  # getStaticPaths routes are expanded from content above
 if rel.name=='404.astro': continue
 if rel.name=='index.astro': route='/'+'/'.join(rel.parts[:-1])+'/' if rel.parts[:-1] else '/'
 else: route='/'+'/'.join(rel.with_suffix('').parts)+'/'
 routes.add(route.replace('//','/'))
 text=p.read_text(encoding='utf-8')
 if re.search(r'<(?:BaseLayout|ContentLayout|SecurityLayout)\b[^>]*\snoindex(?:\s|>)',text) or re.search(r'<meta\s+name="robots"\s+content="noindex(?:,|")',text): astro_noindex.add(route.replace('//','/'))
# trang HTML tĩnh trong public/ (vd public/cshhl/index.html -> /cshhl/) cũng là route hợp lệ
public=root/'apps/web/public'
for p in public.rglob('index.html'):
 parts=p.relative_to(public).parts[:-1]
 if parts: routes.add('/'+'/'.join(parts)+'/')
errors=[]
# import targets
for p in (root/'apps/web/src').rglob('*.astro'):
 text=p.read_text(encoding='utf-8')
 for imp in re.findall(r"from ['\"](\.{1,2}/[^'\"]+)['\"]",text):
  target=(p.parent/imp).resolve()
  
  candidates=[target,Path(str(target)+'.ts'),Path(str(target)+'.js'),Path(str(target)+'.astro'),target.with_suffix('.ts'),target.with_suffix('.js'),target.with_suffix('.astro')]
  if not any(c.exists() for c in candidates): errors.append(f'Missing import: {p.relative_to(root)} -> {imp}')
# internal href route checks, ignore fragments/static/legal dynamic none
for p in (root/'apps/web/src').rglob('*.astro'):
 text=p.read_text(encoding='utf-8')
 hrefs=re.findall(r'href=["\'](/[^"\']*)["\']',text)
 if hrefs: errors.append(f'Hardcoded root-relative href (use url() for GitHub Pages base path): {p.relative_to(root)} -> {hrefs[0]}')
 hrefs+=re.findall(r'href=\{url\([\'"](/[^\'"]*)[\'"]\)\}',text)
 for href in hrefs:
  clean=href.split('#')[0].split('?')[0]
  if not clean or clean=='/': continue
  if clean.startswith('/favicon') or clean.startswith('/og-'): continue
  if (root/'apps/web/public'/clean.lstrip('/')).is_file(): continue  # tệp tĩnh trong public/
  if not clean.endswith('/'): clean+='/'
  if clean not in routes: errors.append(f'Broken internal href: {p.relative_to(root)} -> {href}')
# internal links declared in data files (rendered through url())
for p in (root/'apps/web/src').rglob('*.ts'):
 text=p.read_text(encoding='utf-8')
 for href in re.findall(r"['\"](/(?:[a-z0-9\-]+/)+)['\"]",text):
  if p.name in ('sitemap.xml.ts',) or 'utils' in p.parts or href.startswith('/api/'): continue
  if href not in routes: errors.append(f'Broken internal link in data: {p.relative_to(root)} -> {href}')
# sitemap must list every route
sm=(pages/'sitemap.xml.ts').read_text(encoding='utf-8')
listed=set(re.findall(r'"(/[^"]*)"',sm))
# sitemap tự thêm bài viết từ data/articles.ts (/kien-thuc/<slug>/)
if 'articles.map' in sm:
 listed|={f'/kien-thuc/{s}/' for s in article_slugs}
if 'videos.map' in sm:
 listed|={f'/video/{s}/' for s in video_slugs}
if 'securityArticles.map' in sm:
 listed|={f'/san-pham/unesco-security/bai-viet/{s}/' for s in security_slugs}
# trang demo tĩnh không cần đưa vào sitemap (noindex)
static_noindex={r for r in routes if (public/r.strip('/')/'index.html').is_file() and 'noindex' in (public/r.strip('/')/'index.html').read_text(encoding='utf-8',errors='ignore')[:3000]}
for r in sorted(routes-listed-static_noindex-astro_noindex): errors.append(f'Route missing from sitemap: {r}')
for r in sorted(listed-routes): errors.append(f'Sitemap lists unknown route: {r}')
# required config
for f in ['apps/web/package.json','apps/api/UNESCO.Web.sln','database/migrations/001_init.sql','.github/workflows/website-ci.yml']:
 if not (root/f).exists(): errors.append('Missing required '+f)
if errors:
 print('[FAIL] source validation')
 for e in errors: print(' -',e)
 sys.exit(1)
print(f'[PASS] source validation: {len(routes)} web routes, imports and static hrefs OK')
