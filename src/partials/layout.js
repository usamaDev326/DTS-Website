// Page shell: <head> with SEO tags, background layers, header, footer and scripts.
const site = require('../data/site');
const header = require('./header');
const footer = require('./footer');
const icons = require('./icons');
const { lineArt } = require('./line-art');
const { esc, href } = require('../lib');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Cache-busting: ?v=<hash of the file>, so a new build always makes browsers and the host's cache fetch the new CSS/JS.
const ver = file => crypto.createHash('md5').update(fs.readFileSync(path.join(__dirname, '..', '..', file))).digest('hex').slice(0, 10);

// Breadcrumb trail + matching BreadcrumbList structured data.
// items: [[label, sitePath], ...] — last item is the current page.
function breadcrumbs(ctx, items) {
  const all = [['Home', ''], ...items];
  const html = all
    .map(([label, path], i) =>
      i === all.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href(ctx, path)}">${esc(label)}</a>`)
    .join('<span class="bc-sep">/</span>');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map(([label, path], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: `${site.url}/${path}` })),
  };
  return { html: `<nav class="breadcrumbs" aria-label="Breadcrumb">${html}</nav>`, ld };
}

function layout(ctx, { title, description, body, jsonLd = [], ogImage = 'images/og-dts.jpg', ogAlt = '', keywords = [], bodyClass = '', preload = '' }) {
  const kw = [...new Set(keywords.filter(Boolean).map(k => String(k).trim()))].slice(0, 25).join(', ');
  // Social preview: the large site image unless the page passes its own
  const og = /\.(jpe?g|png|webp)$/i.test(ogImage) && !/logo/.test(ogImage) ? ogImage : 'images/og-dts.jpg';
  const ogSize = og === 'images/og-dts.jpg' ? '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' : '';
  const url = `${site.url}/${ctx.path}`;
  const fullTitle = ctx.isHome ? title : `${title} | ${site.short}`;
  const ld = jsonLd.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${site.name}">
${kw ? `<meta name="keywords" content="${esc(kw)}">
` : ''}<meta name="theme-color" content="#0b1a33">
<meta name="robots" content="${ctx.noindex ? 'noindex, follow' : 'index, follow'}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_US">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/${og}">
${ogSize}<meta property="og:image:alt" content="${esc(ogAlt || site.name)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${site.url}/${og}">
<link rel="preload" href="${ctx.root}fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.root}fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="${ctx.root}css/styles.css?v=${ver('css/styles.css')}">
<link rel="icon" href="${ctx.root}images/logo.png" type="image/png">
${ld}
</head>
<body class="v2${bodyClass ? ` ${bodyClass}` : ''}">


${header(ctx)}

<main id="main">
${body.replace(/(<section class="page-hero[^"]*"[^>]*>)/, m => m + lineArt())}
</main>

${footer(ctx)}


<div class="toast" id="toast" role="status" aria-live="polite">
  <div class="tt" id="toast-t"></div>
  <div id="toast-b"></div>
</div>

<script src="${ctx.root}js/script.js?v=${ver('js/script.js')}"></script>
</body>
</html>
`;
}

module.exports = { layout, breadcrumbs };
