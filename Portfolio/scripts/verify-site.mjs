import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(root)) throw new Error('Run npm run build before npm test.');
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
const files = [];
function walk(dir) { for (const entry of readdirSync(dir, { withFileTypes: true })) { const file = join(dir, entry.name); entry.isDirectory() ? walk(file) : files.push(file); } }
walk(root);
const html = files.filter((file) => file.endsWith('.html'));
const errors = [];
for (const file of html) {
  const body = readFileSync(file, 'utf8');
  const ids = new Set([...body.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  for (const [, target] of body.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^(?:https?:|mailto:|data:|tel:)/.test(target)) continue;
    if (target.startsWith('#')) { if (target.length > 1 && !ids.has(target.slice(1))) errors.push(`${relative(root, file)}: missing anchor ${target}`); continue; }
    if (!target.startsWith('/')) continue;
    const url = new URL(target, 'https://local.invalid');
    if (base && !url.pathname.startsWith(`${base}/`) && url.pathname !== base) { errors.push(`${relative(root, file)}: path missing base: ${target}`); continue; }
    const pathname = (base ? url.pathname.slice(base.length) : url.pathname) || '/';
    const candidate = join(root, decodeURIComponent(pathname).replace(/^\//, ''));
    if (!existsSync(candidate) && !existsSync(join(candidate, 'index.html'))) errors.push(`${relative(root, file)}: broken local link ${target}`);
  }
}
if (!files.some((file) => file.endsWith(`${sep}robots.txt`))) errors.push('robots.txt missing');
if (!files.some((file) => file.endsWith(`${sep}sitemap-index.xml`))) errors.push('sitemap-index.xml missing');
if (!html.some((file) => file.endsWith(`${sep}privacy${sep}index.html`))) errors.push('privacy page missing');
if (!html.some((file) => file.endsWith(`${sep}impressum${sep}index.html`))) errors.push('Impressum page missing');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Verified ${html.length} HTML pages, internal paths, anchors, sitemap and robots.txt.`);
