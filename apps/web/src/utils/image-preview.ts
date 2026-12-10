import variants from '../data/image-variants.json';
import { ensureBase } from './url';
type Candidate = { src: string; width: number; bytes: number };
type ImageEntry = { width: number; height: number; bytes: number; variants: Candidate[] };
const images = variants as Record<string, ImageEntry>;
const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
function entryFor(src: string) {
  const original = base && src.startsWith(base + '/') ? src.slice(base.length) : src;
  return { original, entry: images[original] };
}
export function imagePreview(src: string, preferredWidth = 1280) {
  const { original, entry } = entryFor(src);
  if (!entry) return { src: ensureBase(src), srcset: undefined, width: undefined, height: undefined };
  const byWidth = new Map<number, Candidate>();
  for (const candidate of [...entry.variants, {src:original,width:entry.width,bytes:entry.bytes}]) {
    const prior = byWidth.get(candidate.width);
    if (!prior || candidate.bytes < prior.bytes) byWidth.set(candidate.width,candidate);
  }
  const choices = [...byWidth.values()].sort((a,b)=>a.width-b.width);
  const chosen = choices.find(candidate=>candidate.width>=Math.min(preferredWidth,entry.width)) || choices[choices.length-1];
  return {src:ensureBase(chosen.src),srcset:choices.map(candidate=>ensureBase(candidate.src)+' '+candidate.width+'w').join(', '),width:entry.width,height:entry.height};
}
