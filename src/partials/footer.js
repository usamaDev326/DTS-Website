// Site footer: logo and social links on top, then about text with company, services and products links.
const site = require('../data/site');
const services = require('../data/services');
const products = require('../data/products');
const icons = require('./icons');
const { href, homeAnchor } = require('../lib');

module.exports = function footer(ctx) {
  const year = new Date().getFullYear();
  const serviceLinks = services.map(s => `<li><a href="${href(ctx, `services/${s.slug}/`)}">${s.name}</a></li>`).join('\n          ');
  const productLinks = products.listed.map(p => p.soon ? `<li><span class="ft-soon">${p.name}<span class="soon-tag">Coming soon</span></span></li>` : `<li><a href="${href(ctx, `products/${p.slug}/`)}">${p.name}</a></li>`).join('\n          ');

  return `<footer>
  <div class="wrap">
    <div class="ft-top">
      <a href="${ctx.isHome ? '#home' : href(ctx, '')}" class="ft-logo">
        <img src="${ctx.root}images/logo.png" alt="DTS logo" width="44" height="44">
        <span class="ft-logo-name">${site.name}</span>
      </a>
      <div class="ft-social">
        <a href="${site.social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin(18)}</a>
        <a href="${site.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icons.facebook(18)}</a>
      </div>
    </div>
    <div class="ft-grid">
      <div class="ft-brand">
        <p>${site.name} is a software company in Karachi, Pakistan, delivering Microsoft D365 CRM, SharePoint Online, AI chatbots, web, mobile and custom software for businesses since ${site.founded}.</p>
        <div class="ft-badges">
          <div class="ft-pseb">${icons.home()}<strong>PSEB Registered</strong> · ${site.pseb}</div>
          <a href="${ctx.root}${site.profilePdf}" target="_blank" rel="noopener" class="ft-profile">${icons.download()}Company Profile (PDF)</a>
        </div>
      </div>
      <div class="ft-col">
        <h5>Company</h5>
        <ul>
          <li><a href="${homeAnchor(ctx, 'about')}">About DTS</a></li>
          <li><a href="${href(ctx, 'case-studies/')}">Case Studies</a></li>
          <li><a href="${homeAnchor(ctx, 'clients')}">Our Clients</a></li>
          <li><a href="${href(ctx, 'contact/')}">Contact Us</a></li>
          <li><a href="${href(ctx, 'privacy-policy/')}">Privacy Policy</a></li>
          <li><a href="${href(ctx, 'terms-of-service/')}">Terms of Service</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <h5>Services</h5>
        <ul>
          ${serviceLinks}
        </ul>
      </div>
      <div class="ft-col">
        <h5>Products</h5>
        <ul>
          ${productLinks}
        </ul>
      </div>
    </div>
    <div class="ft-bottom">
      <div class="ft-copy">© ${year} <span>${site.name}</span>. All rights reserved.</div>
    </div>
  </div>
</footer>`;
};
