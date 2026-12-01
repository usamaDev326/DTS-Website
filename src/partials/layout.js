// Page shell: <head> with SEO tags, background layers, header, footer and scripts.
const site = require('../data/site');
const header = require('./header');
const footer = require('./footer');
const icons = require('./icons');
const { esc, href } = require('../lib');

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

function layout(ctx, { title, description, body, jsonLd = [], ogImage = 'images/logo.png', bodyClass = '' }) {
  const url = `${site.url}/${ctx.path}`;
  const fullTitle = ctx.isHome ? title : `${title} | ${site.name}`;
  const ld = jsonLd.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const floatHref = ctx.isHome ? '#contact' : href(ctx, 'contact/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${site.name}">
<meta name="robots" content="${ctx.noindex ? 'noindex, follow' : 'index, follow'}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/${ogImage}">
<meta name="twitter:card" content="summary">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${ctx.root}css/styles.css">
<link rel="icon" href="${ctx.root}images/logo.png" type="image/png">
${ld}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>

<div class="cursor" id="cursor"></div>
<div class="cursor-ring" id="cursorRing"></div>
<div class="aurora" id="aurora"></div>
<div class="stars" id="stars"></div>
<div class="mesh-bg"></div>

${header(ctx)}

<main id="main">
${body}
</main>

${footer(ctx)}

<a href="${floatHref}" class="float">${icons.chat()}Get a Quote</a>

<div class="toast" id="toast" role="status" aria-live="polite">
  <div class="tt" id="toast-t"></div>
  <div id="toast-b"></div>
</div>

<script src="${ctx.root}js/script.js"></script>
</body>
</html>
`;
}

module.exports = { layout, breadcrumbs };
