// Builds the static site into dist/: Marathi at /, English at /en/. No dependencies.
// node build.mjs            preview build, hidden from search engines
// SITE_LIVE=1 node build.mjs   public build (only after SCERT has given written permission for publicity, see README)
import { writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { execSync } from 'node:child_process';
import { pages } from './src/pages.mjs';
import { layout } from './src/layout.mjs';

const SITE_URL = (process.env.SITE_URL || 'https://aarogyaaniparyavaran.org').replace(/\/$/, '');
// Sub-folder the site is served from, e.g. /aarogya-ani-paryavaran-website on GitHub Pages. Empty on its own domain.
const BASE_PATH = (process.env.BASE_PATH || '').replace(/\/$/, '');
const LIVE = process.env.SITE_LIVE === '1';
const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('assets', join(OUT, 'assets'), { recursive: true });

const version = Date.now().toString(36);
const urls = [];
for (const lang of ['mr', 'en']) {
  const t = (mr, en) => (lang === 'mr' ? mr : en);
  const base = lang === 'mr' ? '/' : '/en/';
  const url = (slug) => base + (slug ? `${slug}/` : '');
  for (const page of pages) {
    const body = page.body({ t, url, lang });
    const html = layout({ page, body, t, url, lang, version, siteUrl: SITE_URL, live: LIVE })
      .replace(/(href|src)="\/(?!\/)/g, `$1="${BASE_PATH}/`);
    const file = page.slug === '404' ? join(OUT, base, '404.html') : join(OUT, url(page.slug), 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    if (page.slug !== '404') urls.push(page.slug ? `${page.slug}/` : '');
  }
}
writeFileSync(join(OUT, 'robots.txt'), LIVE ? `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
const links = (p) => [['mr', p], ['en', `en/${p}`], ['x-default', p]].map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}/${u}"/>`).join('');
const slugs = [...new Set(urls)];
// Date of the last change to the site's content, so search engines know when to look again.
const lastmod = (() => { try { return execSync('git log -1 --format=%cs -- src assets', { encoding: 'utf8' }).trim(); } catch { return ''; } })()
  || new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${
  ['', 'en/'].flatMap((l) => slugs.map((p) => `  <url><loc>${SITE_URL}/${l}${p}</loc><lastmod>${lastmod}</lastmod>${links(p)}</url>`)).join('\n')}\n</urlset>\n`);
console.log(`Built ${urls.length} pages (${LIVE ? 'PUBLIC' : 'preview, noindex'})`);
