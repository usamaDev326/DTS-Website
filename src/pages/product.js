// Product pages (/products/<slug>/).
// Look follows the product flyers: dark navy hero, light content sections, dark demo band.
// Content lives in src/data/products.js.
const site = require('../data/site');
const { layout, breadcrumbs } = require('../partials/layout');
const { contactForm } = require('../partials/contact');
const icons = require('../partials/icons');
const { ic, badge } = require('../partials/product-badge');
const { lineArt } = require('../partials/line-art');
// Social preview: a real screen of the product where we have one
const PRODUCT_OG = { equalitysphere: 'images/equalitysphere/home.jpg', deepdms: 'images/deepdms/distributor-dashboard.png' };

// Hero lines in each product's own colours
const LINES = { equalitysphere: ['#1f74e0', '#4aa8ff', '#a9d4ff'], stewardarc: ['#4a4fd0', '#8b93ff', '#c9ccff'], deepdms: ['#0168a3', '#38baba', '#86e3e3'] };
// Light colours for cards (same set as the service pages), and a mix of wide and narrow cards
const TINTS = ['blue', 'teal', 'violet', 'amber', 'rose', 'sky'];
const ROWS = [[6, 3, 3], [3, 3, 6], [4, 4, 4], [8, 4], [4, 8]];
function spans(n) {
  const out = []; let r = 0;
  while (n - out.length > 3) { const row = ROWS[r++ % ROWS.length]; if (n - out.length >= row.length) out.push(...row); else break; }
  const left = n - out.length;
  out.push(...({ 0: [], 1: [12], 2: [6, 6], 3: [4, 4, 4] })[left]);
  return out;
}
let tintAt = 0;
const nextTint = () => TINTS[tintAt++ % TINTS.length];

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
  cards: b => { const bento = !b.small && (b.cols || 4) === 4; const sp = b.spans || spans(b.items.length); return `${head(b)}
    <div class="pp-cards cols-${b.cols || 4}${b.small ? ' small' : ''}${b.big ? ' big' : ''}${bento ? ' pp-bento' : ''}">
      ${b.items.map(([i, t, d], k) => `<div class="pp-card rv tc-${nextTint()}${bento && sp[k] >= 6 ? ' wide' : ''}"${bento ? ` style="--sp:${sp[k]}"` : ''}><div class="pp-card-top"><span class="pp-ic">${ic(i)}</span><h3>${t}</h3></div><p>${d}</p></div>`).join('')}
    </div>`; },
  checks: b => `<div class="pp-checks">${b.panels.map(x => `<div class="pp-check rv tc-${nextTint()}"><h3><span class="pp-ic">${ic(x.icon)}</span>${x.title}</h3>${ticks(x.items)}</div>`).join('')}</div>`,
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
  shot: (b, ctx) => `<div class="pp-shot${b.flip ? ' flip' : ''}">
      <div class="pp-shot-text">${b.eyebrow ? `<span class="pp-eyebrow">${b.eyebrow}</span>` : ''}<h2>${b.title}</h2><p>${b.text}</p>${ticks(b.items)}</div>
      <a class="pp-shot-img" href="${ctx.root}${b.img}" target="_blank" rel="noopener"><img src="${ctx.root}${b.img}" alt="${b.alt}" width="1915" height="918" loading="lazy"></a>
    </div>`,
  gallery: (b, ctx) => `${head(b)}
    <div class="pp-gal" data-gal>
      <div class="pp-gal-tabs" role="tablist" aria-label="Screens">${b.items.map(([t], k) => `<button type="button" role="tab" class="${k ? '' : 'is-on'}" aria-selected="${!k}">${t}</button>`).join('')}</div>
      <div class="pp-gal-frame">
        <div class="pp-gal-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="pp-gal-shots">${b.items.map(([t, img, alt], k) => `<img class="${k ? '' : 'is-on'}" src="${ctx.root}${img}" alt="${alt}" width="1400" height="875" loading="lazy">`).join('')}</div>
      </div>
    </div>`,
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
  tintAt = Object.keys(LINES).indexOf(p.slug) + 1;
  const bc = breadcrumbs(ctx, [[p.name, `products/${p.slug}/`]]);
  const display = p.fullName || p.name;
  const sections = p.blocks.map((b, i) => `<section class="pp-sec${i % 2 ? ' alt' : ''}"><div class="wrap">${blocks[b.type](b, ctx)}</div></section>`).join('\n');

  // The hero can show a sample panel beside the text (p.panel).
  const theme = p.theme ? ` t-${p.theme}` : '';
  const panel = p.panel ? `<div class="pp-req">
      <div class="pp-req-head"><div><b>${p.panel.title}</b><small>${p.panel.sub}</small></div><span class="pp-req-tag">${p.panel.tag}</span></div>
      <ol>${p.panel.steps.map(([t, d]) => `<li><span>${ic('tick', 12)}</span><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    </div>` : '';
  const stats = `<div class="pp-stats">${p.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>`;

  const body = `<div class="pp${theme}">
<section class="pp-hero">
  ${lineArt(LINES[p.slug], `la-${p.slug}`)}
  <div class="wrap">
    <div class="pp-hero-top">
      <div class="pp-brand">${badge(ctx, p, 'lg')}<span class="pp-name">${p.nameHtml || display.replace(/(\S+)$/, '<em>$1</em>')}</span></div>
      <span class="pp-pill">${p.category}</span>
    </div>
    <div class="${panel ? 'pp-hero-grid' : ''}"><div>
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
    </div>${panel}</div>
    ${stats}
  </div>
</section>
<div class="pp-body">
${sections}
</div>
</div>

<section id="demo" class="pp-demo${theme}">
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
          title: `Request ${/^[aeiou]/i.test(p.name) ? 'an' : 'a'} <span class="f-prod">${p.name}</span> Demo`,
          submit: 'Request Demo',
          demo: true,
        })}
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: p.metaTitle,
    description: p.metaDescription,
    ogImage: PRODUCT_OG[p.slug] || 'images/og-dts.jpg',
    ogAlt: `${display}: ${p.category}`,
    keywords: [display, p.category, p.kicker, ...(p.tags || []), ...p.blocks.filter(b => b.type === 'cards').flatMap(b => b.items.map(it => it[1])), `${p.category} software`, site.name],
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

// Page that sends visitors on to another one. `to` is relative (works in the local preview too);
// `canonical` is the full address, for search engines.
function redirectPage(to, canonical) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Moved</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + location.hash)</script></head>
<body><p>This page has moved to <a href="${to}">${canonical}</a>.</p></body></html>`;
}

module.exports = { productPage, redirectPage };
