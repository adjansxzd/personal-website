// Static site generator: src/pages + src/i18n/*.json -> dist/<lang>/*.html
// No dependencies. Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const LANGS = ['kk', 'ru', 'en'];
const DEFAULT_LANG = 'ru';
const SRC = 'src';
const OUT = 'dist';
// Absolute site URL for hreflang links, e.g. SITE_URL=https://name.free.nf node build.mjs
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  .replace(/\{/g, '&#123;').replace(/\}/g, '&#125;'); // content can never inject template tags

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

const problems = [];

// Cache busting: ../assets/x.css -> ../assets/x.css?v=<content hash>, so returning visitors never get stale CSS/JS/images
const bust = (html) => html.replace(/(\.\.\/assets\/[\w\/.-]+\.(?:css|js|svg|jpg|png|webp))"/g, (_, url) =>
  `${url}?v=${createHash('sha256').update(readFileSync(join(SRC, url.replace('../', '')))).digest('hex').slice(0, 8)}"`);

function render(tpl, ctx, lang, where) {
  // {{#each list.key}} ... {{/each}}  — inside, {{.field}} refers to the item
  tpl = tpl.replace(/\{\{#each ([\w.]+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, key, inner) => {
    const list = get(ctx, key);
    if (!Array.isArray(list)) { problems.push(`[${lang}] ${where}: list "${key}" missing`); return ''; }
    for (const item of list) for (const [f, v] of Object.entries(item)) {
      if (typeof v === 'string' && /TODO/.test(v)) problems.push(`[${lang}] ${where}: "${key}[].${f}" still TODO`);
      if (f === 'url' && v && !/^(https:\/\/|mailto:)/.test(v)) problems.push(`[${lang}] ${where}: unsafe url "${v}"`);
    }
    return list.map((item) => inner.replace(/\{\{\.([\w]+)\}\}/g, (_, f) => esc(item[f] ?? ''))
      .replace(/\{\{#if \.(\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, f, body) => (item[f] ? body.replace(/\{\{\.([\w]+)\}\}/g, (_, g) => esc(item[g] ?? '')) : ''))).join('');
  });
  // {{key.path}} — escaped text
  return tpl.replace(/\{\{([\w.]+)\}\}/g, (_, key) => {
    const v = get(ctx, key);
    if (v == null) { problems.push(`[${lang}] ${where}: key "${key}" missing`); return ''; }
    if (typeof v === 'string' && /TODO/.test(v)) problems.push(`[${lang}] ${where}: "${key}" still TODO`);
    return esc(v);
  });
}

const layout = readFileSync(join(SRC, 'layout.html'), 'utf8');
const pages = readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.html')).map((f) => f.replace('.html', ''));
const dicts = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(join(SRC, 'i18n', `${l}.json`), 'utf8'))]));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
cpSync(join(SRC, 'root'), OUT, { recursive: true });

for (const lang of LANGS) {
  mkdirSync(join(OUT, lang), { recursive: true });
  for (const page of pages) {
    const body = readFileSync(join(SRC, 'pages', `${page}.html`), 'utf8');
    const ctx = {
      ...dicts[lang],
      lang,
      page,
      year: String(new Date().getFullYear()),
      title: get(dicts[lang], `meta.${page}.title`),
      description: get(dicts[lang], `meta.${page}.description`),
    };
    let html = layout.replace('<!--CONTENT-->', body);
    // language switch links + current-page markers
    for (const l of LANGS) html = html.replaceAll(`%LANG_${l}%`, l === lang ? `aria-current="true"` : '');
    for (const p of pages) html = html.replaceAll(`%NAV_${p}%`, p === page ? `aria-current="page"` : '');
    html = html.replace('%HREFLANG%', SITE_URL
      ? LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${SITE_URL}/${l}/${page}.html">`).join('\n')
      : '');
    html = html.replaceAll('%PAGE%', page);
    writeFileSync(join(OUT, lang, `${page}.html`), bust(render(html, ctx, lang, page)));
  }
}

// Key parity check: every key in one language must exist in the others
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) =>
  v && typeof v === 'object' && !Array.isArray(v) ? flat(v, `${p}${k}.`) : [`${p}${k}`]);
const keys = Object.fromEntries(LANGS.map((l) => [l, new Set(flat(dicts[l]))]));
for (const a of LANGS) for (const b of LANGS) for (const k of keys[a]) if (!keys[b].has(k)) problems.push(`key "${k}" in ${a} but not in ${b}`);

const uniq = [...new Set(problems)];
console.log(`Built ${pages.length} pages x ${LANGS.length} languages into ${OUT}/ (default ${DEFAULT_LANG})`);
if (!SITE_URL) uniq.push('SITE_URL not set: hreflang links omitted (set it for the release build)');
if (uniq.length) { console.warn(`${uniq.length} warning(s):\n  ` + uniq.join('\n  ')); if (process.argv.includes('--strict')) process.exit(1); }
