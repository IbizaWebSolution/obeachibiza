// Extrae los strings traducibles de los JSON de secciones + pages-meta y mide
// el volumen (nº de cadenas, palabras) para dimensionar la traducción.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const TEXT_KEYS = new Set([
  'title', 'titleHtml', 'heroTitle', 'html', 'introHtml', 'bodyHtml', 'text',
  'label', 'linkText', 'description', 'menuTitle', 'headerTitle', 'headerSubtitle',
  'cursorText', 'credit', 'viewAllText', 'above_link_text',
]);
const SKIP = /^(https?:|\/|#|mailto:|tel:|data:|--)/; // urls, anclas, css vars

const strings = new Set();
function walk(obj) {
  if (Array.isArray(obj)) return obj.forEach(walk);
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string') {
        if (TEXT_KEYS.has(k) && v.trim() && !SKIP.test(v.trim())) strings.add(v.trim());
      } else walk(v);
    }
  }
}

const files = [];
(function rec(d) {
  for (const e of readdirSync(d)) {
    const p = join(d, e);
    if (statSync(p).isDirectory()) rec(p);
    else if (e.endsWith('.json')) files.push(p);
  }
})('src/data/sections');
for (const f of files) { try { walk(JSON.parse(readFileSync(f, 'utf8'))); } catch {} }

// pages-meta
const meta = JSON.parse(readFileSync('src/data/pages-meta.json', 'utf8'));
for (const m of Object.values(meta)) {
  if (m.title) strings.add(m.title.trim());
  if (m.description) strings.add(m.description.trim());
}

const arr = [...strings];
const words = arr.reduce((a, s) => a + s.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length, 0);
const chars = arr.reduce((a, s) => a + s.length, 0);
console.log(`Cadenas traducibles (JSON+meta): ${arr.length}`);
console.log(`Palabras totales: ~${words}`);
console.log(`Caracteres: ~${chars}`);
console.log(`\nDistribución por longitud:`);
console.log(`  cortas (<40 car): ${arr.filter((s) => s.length < 40).length}`);
console.log(`  medias (40-200):  ${arr.filter((s) => s.length >= 40 && s.length < 200).length}`);
console.log(`  largas (>=200):   ${arr.filter((s) => s.length >= 200).length}`);
console.log(`\nMuestras largas:`);
arr.filter((s) => s.length >= 200).slice(0, 3).forEach((s) => console.log('  - ' + s.replace(/<[^>]*>/g, '').slice(0, 90) + '...'));
