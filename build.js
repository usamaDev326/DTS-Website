// Static site builder for dtspk.com — no dependencies.
//   node build.js          → builds the site into ./dist
//   node build.js --serve  → builds, then previews at http://localhost:8080
// Upload the contents of ./dist to the web host.
const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'dist');
const ASSETS = ['css', 'js', 'images', 'docs'];

const site = require('./src/data/site');
const services = require('./src/data/services');
const products = require('./src/data/products');
const caseStudies = require('./src/data/case-studies');
const home = require('./src/pages/home');
const servicePage = require('./src/pages/service');
const { productPage, redirectPage } = require('./src/pages/product');
const { listPage, detailPage } = require('./src/pages/case-studies');
const contactPage = require('./src/pages/contact');
const { privacy, terms } = require('./src/pages/legal');
const notFound = require('./src/pages/not-found');

// Each page: site path ('' = home) + render function. Pages are written to <path>/index.html.
const pages = [
  { path: '', active: 'home', isHome: true, render: home },
  ...services.map(s => ({ path: `services/${s.slug}/`, active: 'services', serviceSlug: s.slug, render: ctx => servicePage(ctx, s) })),
  ...products.map(p => ({ path: `products/${p.slug}/`, active: 'products', productSlug: p.slug, render: ctx => productPage(ctx, p) })),
  { path: 'case-studies/', active: 'case-studies', render: listPage },
  ...caseStudies.map(c => ({ path: `case-studies/${c.slug}/`, active: 'case-studies', render: ctx => detailPage(ctx, c) })),
  { path: 'contact/', active: 'contact', render: contactPage },
  { path: 'privacy-policy/', render: privacy },
  { path: 'terms-of-service/', render: terms },
];

function check() {
  const slugs = new Set();
  for (const c of caseStudies) {
    if (slugs.has(c.slug)) throw new Error(`Duplicate case study slug: ${c.slug}`);
    slugs.add(c.slug);
    for (const s of c.services) if (!services.some(x => x.slug === s)) throw new Error(`Case study "${c.slug}" uses unknown service "${s}"`);
    if (c.logo && !fs.existsSync(path.join(ROOT, c.logo))) throw new Error(`Case study "${c.slug}" logo not found: ${c.logo}`);
  }
}

// A product with its own folder (e.g. equalitysphere/) has its logo there; it is served from images/<slug>/.
function copyProductAssets(p) {
  if (!p.dir) return;
  const dest = path.join(OUT, 'images', p.slug);
  fs.cpSync(path.join(ROOT, p.dir, 'images'), dest, { recursive: true });
  // The mark picks its colours from the OS theme; the site is always dark, so pin the dark-theme colours.
  const svg = fs.readFileSync(path.join(ROOT, p.dir, 'logo.svg'), 'utf8').replace(/#243B8C/gi, '#9DB1F5').replace(/#0A9E90/gi, '#3DD6C3');
  fs.writeFileSync(path.join(dest, 'logo.svg'), svg);
}

// Smaller CSS and JS for the live site (the files in css/ and js/ stay readable).
// CSS: comments and extra spaces removed. JS: comment lines and indentation removed; line breaks are kept,
// so the code still runs exactly the same.
function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}
function minifyJs(js) {
  return js
    .replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, '')
    .split('\n')
    .map(l => l.trim())
    .filter(l => l && !l.startsWith('//'))
    .join('\n');
}

// Apache / LiteSpeed rules for the host: one address for the site (https, no www), a 404 page,
// compression, browser caching, and no web access to the mail settings file.
const HTACCESS = `RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\\. [NC]
RewriteRule ^ https://${new URL(site.url).host}%{REQUEST_URI} [L,R=301]

ErrorDocument 404 /404.html

<Files "mail-config.php">
  Require all denied
</Files>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml text/xml application/xml text/plain
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/png "access plus 6 months"
  ExpiresByType image/jpeg "access plus 6 months"
  ExpiresByType image/webp "access plus 6 months"
  ExpiresByType image/svg+xml "access plus 6 months"
  ExpiresByType application/pdf "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
</IfModule>
`;

function build() {
  check();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  for (const dir of ASSETS) fs.cpSync(path.join(ROOT, dir), path.join(OUT, dir), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'css', 'styles.css'), minifyCss(fs.readFileSync(path.join(ROOT, 'css', 'styles.css'), 'utf8')));
  fs.writeFileSync(path.join(OUT, 'js', 'script.js'), minifyJs(fs.readFileSync(path.join(ROOT, 'js', 'script.js'), 'utf8')));
  fs.writeFileSync(path.join(OUT, '.htaccess'), HTACCESS);
  for (const p of products) copyProductAssets(p);
  fs.copyFileSync(path.join(ROOT, 'send-mail.php'), path.join(OUT, 'send-mail.php'));
  fs.copyFileSync(path.join(ROOT, 'mail-templates.php'), path.join(OUT, 'mail-templates.php'));
  fs.copyFileSync(path.join(ROOT, 'mail-config.php'), path.join(OUT, 'mail-config.php'));

  for (const p of pages) {
    const depth = p.path.split('/').filter(Boolean).length;
    const ctx = { ...p, root: '../'.repeat(depth) };
    const file = path.join(OUT, p.path, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, p.render(ctx));
  }
  // eQualitySphere used to live at /services/equalitysphere/: keep that address working.
  fs.mkdirSync(path.join(OUT, 'services', 'equalitysphere'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'services', 'equalitysphere', 'index.html'), redirectPage('../../products/equalitysphere/', `${site.url}/products/equalitysphere/`));
  // Removed services: their old addresses open the services section of the home page.
  for (const slug of ['it-infrastructure', 'time-attendance']) {
    fs.mkdirSync(path.join(OUT, 'services', slug), { recursive: true });
    fs.writeFileSync(path.join(OUT, 'services', slug, 'index.html'), redirectPage('../../#services', `${site.url}/`));
  }
  // There is no products list page: /products/ opens the first product.
  fs.writeFileSync(path.join(OUT, 'products', 'index.html'), redirectPage(`${products[0].slug}/`, `${site.url}/products/${products[0].slug}/`));
  fs.writeFileSync(path.join(OUT, '404.html'), notFound({ path: '404.html', root: '/', noindex: true }));

  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.map(p => `  <url><loc>${site.url}/${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  console.log(`Built ${pages.length + 1} pages into dist/`);
}

function serve(port = 8080) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
  http.createServer((req, res) => {
    let file = path.join(OUT, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(OUT)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!req.url.split('?')[0].endsWith('/')) { res.writeHead(301, { Location: req.url + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    const found = fs.existsSync(file);
    res.writeHead(found ? 200 : 404, { 'Content-Type': types[path.extname(found ? file : '.html')] || 'application/octet-stream' });
    fs.createReadStream(found ? file : path.join(OUT, '404.html')).pipe(res);
  }).listen(port, () => console.log(`Preview: http://localhost:${port}`));
}

build();
if (process.argv.includes('--serve')) serve();
