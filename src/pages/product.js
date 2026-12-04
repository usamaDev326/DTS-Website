// Product pages (/products/<slug>/) and the products overview (/products/).
// Look follows the product flyers: dark navy hero, light content sections, dark demo band.
// Content lives in src/data/products.js.
const site = require('../data/site');
const products = require('../data/products');
const { layout, breadcrumbs } = require('../partials/layout');
const { contactForm } = require('../partials/contact');
const icons = require('../partials/icons');
const { href, esc } = require('../lib');

const { ic, badge } = require('../partials/product-badge');

const head = (b, cls = '') => (b.eyebrow || b.title || b.note)
  ? `<div class="pp-head${b.note ? ' has-note' : ''} ${cls}">
      <div>${b.eyebrow ? `<span class="pp-eyebrow">${b.eyebrow}</span>` : ''}${b.title ? `<h2>${b.title}</h2>` : ''}</div>
      ${b.note ? `<p class="pp-note">${b.note}</p>` : ''}
    </div>` : '';

const ticks = items => `<ul class="pp-ticks">${items.map(t => `<li>${ic('tick', 15)}<span>${t}</span></li>`).join('')}</ul>`;

/* ---------- Blocks ---------- */
const parts = list => list.map(x => {
  if (x.dark) return `<div class="pp-darkcard"><h3>${x.h}</h3><dl>${x.defs.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`;
  let h = `<h3>${x.h}</h3>`;
  if (x.chips) h += `<div class="pp-chips">${x.chips.map(c => `<span>${c}</span>`).join('')}</div>`;
  if (x.steps) h += `<ol class="pp-points">${x.steps.map((s, i) => `<li><b>${i + 1}</b>${s}</li>`).join('')}</ol>`;
  if (x.text) h += `<p>${x.text}</p>`;
  if (x.list) h += ticks(x.list);
  if (x.table) h += `<table class="pp-table">${x.table.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`;
  return `<div class="pp-part">${h}</div>`;
}).join('');

const blocks = {
  cards: b => `${head(b)}
    <div class="pp-cards cols-${b.cols || 4}${b.small ? ' small' : ''}${b.big ? ' big' : ''}">
      ${b.items.map(([i, t, d]) => `<div class="pp-card rv"><div class="pp-card-top"><span class="pp-ic">${ic(i)}</span><h3>${t}</h3></div><p>${d}</p></div>`).join('')}
    </div>`,
  checks: b => `<div class="pp-checks">${b.panels.map(x => `<div class="pp-check rv"><h3><span class="pp-ic">${ic(x.icon)}</span>${x.title}</h3>${ticks(x.items)}</div>`).join('')}</div>`,
  split: b => `<div class="pp-split"><div class="pp-box">${parts(b.left)}</div><div class="pp-box">${parts(b.right)}</div></div>`,
  compare: b => `${head(b)}
    <div class="pp-compare">
      <div class="pp-compare-head"><span>${b.before}</span><span>${b.after}</span></div>
      ${b.rows.map(([a, c]) => `<div class="pp-compare-row"><span class="pp-was">${ic('cross', 13)}${a}</span><span class="pp-now">${c}</span></div>`).join('')}
    </div>`,
  swap: b => `<div class="pp-swap">
      <div class="pp-swap-box was"><h3>${b.before.title}</h3><ul>${b.before.items.map(t => `<li>${ic('cross', 13)}${t}</li>`).join('')}</ul></div>
      <span class="pp-swap-arrow">${icons.arrow(18)}</span>
      <div class="pp-swap-box now"><h3>${b.after.title}</h3><ul>${b.after.items.map(t => `<li>${ic('tick', 14)}${t}</li>`).join('')}</ul></div>
    </div>`,
  flow: b => `${head({ ...b, note: null })}
    <ol class="pp-flow">${b.steps.map(([i, t, d], n) => `<li class="${n === b.steps.length - 1 ? 'last' : ''}"><span class="pp-flow-ic">${ic(i, 22)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    ${b.note ? `<p class="pp-flow-note">${ic('lock', 16)}<span>${b.note}</span></p>` : ''}`,
  steps: b => `${head(b)}
    <ol class="pp-steps">${b.steps.map(([t, d], n) => `<li class="${n === b.steps.length - 1 ? 'last' : ''}"><b>${t}</b><small>${d}</small></li>`).join('')}</ol>`,
  facts: b => `<div class="pp-facts">${b.items.map(([i, t, d]) => `<div><span class="pp-ic solid">${ic(i, 16)}</span><p><b>${t}</b>${d}</p></div>`).join('')}</div>`,
  chips: b => `${head({ ...b, note: null })}<div class="pp-chips big">${b.items.map(c => `<span>${c}</span>`).join('')}</div>${b.note ? `<p class="pp-foot">${b.note}</p>` : ''}`,
  spotlight: b => {
    const e = b.example;
    return `<div class="pp-spot">
      <div class="pp-spot-text">
        <p class="pp-spot-kick"><span>${b.badge}</span>${b.eyebrow}</p>
        <h2>${b.name}</h2>
        <p class="pp-spot-lead">${b.lead}</p>
        <p>${b.text}</p>
        <div class="pp-spot-items">${b.items.map(([i, t, d]) => `<div><span class="pp-ic">${ic(i, 16)}</span><p><b>${t}</b>${d}</p></div>`).join('')}</div>
        <div class="pp-chips">${b.chips.map(c => `<span>${c}</span>`).join('')}</div>
      </div>
      <div class="pp-spot-card" aria-label="Example screen">
        <div class="pp-spot-who"><span>S</span><p><b>${e.who}</b>${e.sub}</p></div>
        <div class="pp-spot-checks">${e.checks.map(([k, v]) => `<div><small>${k}</small>${v}</div>`).join('')}</div>
        <p class="pp-spot-quote">${e.note}</p>
        <p class="pp-spot-area">${e.area}</p>
        <div class="pp-spot-terms">${e.terms.map(([t, v]) => `<div><small>${t}</small>${v}</div>`).join('')}</div>
        <p class="pp-spot-foot">${e.foot}</p>
      </div>
    </div>`;
  },
};

/* ---------- Product page ---------- */
function productPage(ctx, p) {
  const bc = breadcrumbs(ctx, [['Products', 'products/'], [p.name, `products/${p.slug}/`]]);
  const display = p.fullName || p.name;
  const sections = p.blocks.map((b, i) => `<section class="pp-sec${i % 2 ? ' alt' : ''}"><div class="wrap">${blocks[b.type](b)}</div></section>`).join('\n');

  const body = `<div class="pp">
<section class="pp-hero">
  <div class="wrap">
    <div class="pp-hero-top">
      <div class="pp-brand">${badge(ctx, p, 'lg')}<span class="pp-name">${display.replace(/(\S+)$/, '<em>$1</em>')}</span></div>
      <span class="pp-pill">${p.category}</span>
    </div>
    <p class="pp-kicker">${p.kicker}</p>
    <h1>${p.title}</h1>
    <p class="pp-intro">${p.intro}</p>
    ${p.flow
      ? `<div class="pp-hflow">${p.flow.map((f, i) => `<span class="${i === 1 ? 'on' : ''}">${f}</span>`).join(`<i>${icons.arrow(16)}</i>`)}</div>`
      : `<div class="pp-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`}
    <div class="pp-cta">
      <a href="#demo" class="btn-p">Request a Demo ${icons.arrow()}</a>
      <a href="${site.phoneHref}" class="btn-s">${icons.phone(15, 'currentColor')}${site.phone}</a>
    </div>
    <div class="pp-stats">${p.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  </div>
</section>
<div class="pp-body">
${sections}
</div>
</div>

<section id="demo" class="pp-demo">
  <div class="wrap pad">
    <div class="svc-hero-grid">
      <div class="rv">
        <div class="pp-brand small">${badge(ctx, p, 'md')}<span class="pp-name">${display}</span></div>
        <h2>${p.demo.title}</h2>
        <p class="lead">${p.demo.text}</p>
        <ul class="svc-points">${p.demo.points.map(t => `<li>${icons.check()}${t}</li>`).join('')}</ul>
        <div class="svc-direct">
          <a href="${site.phoneHref}">${icons.phone(15)}${site.phone}</a>
          <a href="mailto:${site.email}">${icons.mail(15)}${site.email}</a>
        </div>
      </div>
      <div class="svc-hero-form rv d2">
        ${contactForm({
          source: `Demo request: ${p.name}`,
          service: `${p.name} demo`,
          compact: true,
          title: `Request a ${p.name} Demo`,
          submit: 'Request Demo',
        })}
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: p.metaTitle,
    description: p.metaDescription,
    ogImage: p.logo || 'images/logo.png',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: display,
        applicationCategory: 'BusinessApplication',
        description: p.metaDescription,
        url: `${site.url}/products/${p.slug}/`,
        publisher: { '@type': 'Organization', name: site.name, url: site.url },
      },
      bc.ld,
    ],
    body,
  });
}

/* ---------- /products/ overview ---------- */
function productsIndex(ctx) {
  const bc = breadcrumbs(ctx, [['Products', 'products/']]);
  const body = `<div class="pp">
<section class="pp-hero short">
  <div class="wrap">
    <span class="pp-pill">Products by ${site.short || 'DTS'}</span>
    <h1>Software we build, <em>run and support ourselves.</em></h1>
    <p class="pp-intro">Products for quality and safety, logistics, ERP data, suppliers and education. Each one can be configured to your processes, and every product comes with a live demo.</p>
  </div>
</section>
<section class="pp-body pp-sec"><div class="wrap">
  <div class="pp-list">
    ${products.map(p => `<a class="pp-item rv" href="${href(ctx, `products/${p.slug}/`)}">
      <div class="pp-brand">${badge(ctx, p, 'md')}<span class="pp-name">${p.fullName || p.name}</span></div>
      <span class="pp-eyebrow">${p.category}</span>
      <p>${p.short}</p>
      <span class="pp-more">View product ${icons.arrow()}</span>
    </a>`).join('\n    ')}
  </div>
</div></section>
</div>`;
  return layout(ctx, {
    title: `Products | ${site.name}`,
    description: `Software products by ${site.name}: ${products.map(p => p.fullName || p.name).join(', ')}.`,
    jsonLd: [bc.ld],
    body,
  });
}

// Old address of the eQualitySphere page: sends visitors (and search engines) to the new one.
function redirectPage(to) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Moved</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script></head>
<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>`;
}

module.exports = { productPage, productsIndex, redirectPage };
