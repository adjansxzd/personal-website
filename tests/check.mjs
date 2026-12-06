// Automated checks on the built site (run after `node build.mjs`): node tests/check.mjs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';

const DIST = 'dist', LANGS = ['kk', 'ru', 'en'];
let pass = 0, fail = 0;
const t = (id, name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'} ${id} ${name}${ok ? '' : ' — ' + detail}`); };

const pages = readdirSync(join(DIST, 'ru')).filter((f) => f.endsWith('.html'));
const all = LANGS.flatMap((l) => pages.map((p) => ({ l, p, file: join(DIST, l, p), html: readFileSync(join(DIST, l, p), 'utf8') })));

t('AT-01', 'same set of pages in every language', LANGS.every((l) => readdirSync(join(DIST, l)).filter((f) => f.endsWith('.html')).join() === pages.join()));
t('AT-02', 'html lang matches folder', all.every((x) => x.html.includes(`<html lang="${x.l}">`)), all.filter((x) => !x.html.includes(`<html lang="${x.l}">`)).map((x) => x.file).join());
t('AT-03', 'UTF-8 declared on every page', all.every((x) => /<meta charset="UTF-8">/i.test(x.html)));
const badTitle = all.filter((x) => !/<title>[^<]{3,}<\/title>/.test(x.html));
t('AT-04', 'every page has a non-empty title', !badTitle.length, badTitle.map((x) => x.file).join());
const titles = new Set(all.map((x) => x.html.match(/<title>(.*?)<\/title>/)?.[1]));
t('AT-05', 'titles are unique across pages and languages', titles.size === all.length);
const h1 = all.filter((x) => (x.html.match(/<h1[\s>]/g) || []).length !== 1);
t('AT-06', 'exactly one h1 per page', !h1.length, h1.map((x) => x.file).join());

const broken = [];
for (const x of all) for (const [, href] of x.html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
  if (/^(https:|mailto:)/.test(href)) continue;
  if (/^http:/.test(href)) { broken.push(`${x.file}: insecure ${href}`); continue; }
  const target = normalize(join(dirname(x.file), href.split('?')[0]));
  if (!existsSync(target) || !statSync(target).isFile()) broken.push(`${x.file}: ${href}`);
}
t('AT-07', 'all internal links and assets resolve; no http:// links', !broken.length, broken.join('; '));

const sw = all.filter((x) => !LANGS.every((l) => x.html.includes(`href="../${l}/${x.p}"`)));
t('AT-08', 'language switch links to the same page in all 3 languages', !sw.length, sw.map((x) => x.file).join());
const imgs = all.flatMap((x) => [...x.html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\balt="[^"]+"/.test(m[0])).map(() => x.file));
t('AT-09', 'every <img> has non-empty alt', !imgs.length, imgs.join());
t('AT-10', 'skip link present on every page', all.every((x) => x.html.includes('class="skip-link" href="#main"')));
t('AT-11', 'no TODO / placeholder text in output', all.every((x) => !/TODO|lorem ipsum|example\.com/i.test(x.html)));
const pii = all.filter((x) => /\+?\d[\d\s()-]{9,}\d/.test(x.html.replace(/<[^>]+>/g, ' ')) || /gmail\.com/i.test(x.html));
t('AT-12', 'no phone numbers or personal email in output', !pii.length, pii.map((x) => x.file).join());
t('AT-13', 'no inline <script> (CSP: script-src self)', all.every((x) => !/<script(?![^>]*\bsrc=)[^>]*>/.test(x.html)) && !/<script(?![^>]*\bsrc=)[^>]*>/.test(readFileSync(join(DIST, 'index.html'), 'utf8')));
t('AT-14', 'no third-party requests (scripts, styles, fonts)', all.every((x) => ![...x.html.matchAll(/<(script|link)\b[^>]*>/g)].some((m) => !/rel="alternate"/.test(m[0]) && /(src|href)="https?:\/\//.test(m[0]))));
const ht = readFileSync(join(DIST, '.htaccess'), 'utf8');
t('AT-15', '.htaccess forces HTTPS and sets 404 page', /RewriteCond %\{HTTPS\} off/.test(ht) && /ErrorDocument 404/.test(ht) && existsSync(join(DIST, '404.html')));
const size = all.map((x) => statSync(x.file).size).reduce((a, b) => Math.max(a, b), 0);
t('AT-16', 'largest HTML page under 30 KB', size < 30000, `${size} bytes`);

const badAnchors = all.flatMap((x) => [...x.html.matchAll(/href="#([^"]+)"/g)].filter((m) => !x.html.includes(`id="${m[1]}"`)).map((m) => `${x.file}#${m[1]}`));
t('AT-17', 'every in-page #anchor has a matching id', !badAnchors.length, badAnchors.join());
t('AT-18', 'theme toggle has both labels in every language', all.every((x) => /data-label-dark="[^"]+" data-label-light="[^"]+"/.test(x.html)));

t('AT-19', 'local CSS/JS/images carry a cache-busting ?v= hash', all.every((x) => [...x.html.matchAll(/(?:href|src)="(\.\.\/assets\/[^"]+)"/g)].every((m) => /\?v=[0-9a-f]{8}$/.test(m[1]))));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
