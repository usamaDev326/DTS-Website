// Site header: desktop navigation (with Services dropdown) + mobile menu.
const site = require('../data/site');
const services = require('../data/services');
const products = require('../data/products');
const { href, homeAnchor } = require('../lib');
const { badge } = require('./product-badge');

const act = (ctx, key) => (ctx.active === key ? ' class="active"' : '');

module.exports = function header(ctx) {
  const serviceLinks = services
    .map(s => `<li><a href="${href(ctx, `services/${s.slug}/`)}"${ctx.serviceSlug === s.slug ? ' class="active"' : ''}><span class="si">${s.icon('currentColor').replace(/width="20" height="20"/, 'width="14" height="14"')}</span>${s.name}</a></li>`)
    .join('\n        ');

  const productLinks = products.listed
    .map(p => p.soon
      ? `<li><span class="n-soon"><span class="si">${badge(ctx, p, 'sm')}</span><span class="n-sub-txt">${p.name}<small>${p.category}</small></span><span class="soon-tag">Coming soon</span></span></li>`
      : `<li><a href="${href(ctx, `products/${p.slug}/`)}"${ctx.productSlug === p.slug ? ' class="active"' : ''}><span class="si">${badge(ctx, p, 'sm')}</span><span class="n-sub-txt">${p.name}<small>${p.category}</small></span></a></li>`)
    .join('\n        ');

  const mobServices = services.map(s => `<a href="${href(ctx, `services/${s.slug}/`)}" class="mob-sub">${s.name}</a>`).join('\n    ');
  const mobProducts = products.listed.map(p => p.soon
    ? `<span class="mob-sub">${p.name}<span class="soon-tag">Coming soon</span></span>`
    : `<a href="${href(ctx, `products/${p.slug}/`)}" class="mob-sub">${p.name}</a>`).join('\n    ');

  // Header buttons: open the eQualitySphere page, and "Request a Demo" = the demo form of the
  // product being viewed (eQualitySphere's on every other page).
  const demoPage = `products/${products[0].slug}/`;
  const onProduct = ctx.path === demoPage;
  const productHref = onProduct ? '#' : href(ctx, demoPage);
  const demo = ctx.productSlug ? '#demo' : `${href(ctx, demoPage)}#demo`;

  return `<nav id="nav">
  <a href="${ctx.isHome ? '#home' : href(ctx, '')}" class="n-logo" aria-label="${site.name}, Home">
    <div class="n-logo-wrap">
      <img src="${ctx.root}images/logo.png" alt="DTS" width="36" height="36">
      <div class="n-logo-text">
        <span class="n-logo-main">${site.name}</span>
        <span class="n-logo-sub">We Engineer Business Evolution.</span>
      </div>
    </div>
  </a>

  <ul class="n-links">
    <li><a href="${homeAnchor(ctx, 'home')}" data-section="home"${act(ctx, 'home')}>Home</a></li>
    <li><a href="${homeAnchor(ctx, 'about')}" data-section="about">About</a></li>
    <li class="n-drop">
      <a href="${homeAnchor(ctx, 'services')}" data-section="services" aria-haspopup="true"${act(ctx, 'services')}>Services</a>
      <ul class="n-sub">
        ${serviceLinks}
      </ul>
    </li>
    <li class="n-drop">
      <a href="${href(ctx, demoPage)}" aria-haspopup="true"${act(ctx, 'products')}>Products</a>
      <ul class="n-sub n-sub-products">
        ${productLinks}
      </ul>
    </li>
    <li><a href="${href(ctx, 'case-studies/')}" data-section="case-studies"${act(ctx, 'case-studies')}>Case Studies</a></li>
    <li><a href="${homeAnchor(ctx, 'clients')}" data-section="clients">Clients</a></li>
  </ul>

  <div class="n-actions">
    <a href="${productHref}" class="n-btn ghost n-new"><img src="${ctx.root}${products[0].mark}" alt="${products[0].name} logo" width="16" height="16">${products[0].name}</a>
    <a href="${demo}" class="n-btn fill">Request a Demo</a>
  </div>

  <button class="n-burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobMenu">
    <span></span><span></span><span></span>
  </button>
</nav>

<div class="nav-veil" aria-hidden="true"></div>

<div class="mob-menu" id="mobMenu">
  <a href="${homeAnchor(ctx, 'home')}">Home</a>
  <a href="${homeAnchor(ctx, 'about')}">About Us</a>
  <div class="mob-group">
    <a href="${homeAnchor(ctx, 'services')}">Services</a>
    ${mobServices}
  </div>
  <div class="mob-group">
    <a href="${href(ctx, demoPage)}">Products</a>
    ${mobProducts}
  </div>
  <a href="${href(ctx, 'case-studies/')}">Case Studies</a>
  <a href="${homeAnchor(ctx, 'clients')}">Clients</a>
  <div class="mob-acts">
    <a href="${productHref}" class="n-btn ghost n-new">${products[0].name}</a>
    <a href="${demo}" class="n-btn fill">Request a Demo</a>
  </div>
</div>`;
};
