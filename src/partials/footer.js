// Site footer — services, company links, contact details, company profile download and legal links.
const site = require('../data/site');
const services = require('../data/services');
const products = require('../data/products');
const icons = require('./icons');
const { href, homeAnchor } = require('../lib');

module.exports = function footer(ctx) {
  const year = new Date().getFullYear();
  const serviceLinks = services.map(s => `<li><a href="${href(ctx, `services/${s.slug}/`)}">${s.name}</a></li>`).join('\n          ');
  const productLinks = products.map(p => `<li><a href="${href(ctx, `products/${p.slug}/`)}">${p.name}</a></li>`).join('\n          ');

  return `<footer>
  <div class="wrap">
    <div class="ft-grid">
      <div class="ft-brand">
        <div class="ft-logo">
          <img src="${ctx.root}images/logo.png" alt="${site.name}" width="30" height="30">
          <div class="ft-logo-name">${site.name}</div>
        </div>
        <p>Innovative IT company in Pakistan, serving businesses with cutting-edge technology solutions since ${site.founded}.</p>
        <div class="ft-badges">
          <div class="ft-pseb">${icons.home()}<strong>PSEB Registered</strong> · ${site.pseb}</div>
          <a href="${ctx.root}${site.profilePdf}" target="_blank" rel="noopener" class="ft-profile">${icons.download()}Company Profile (PDF)</a>
        </div>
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
      <div class="ft-col">
        <h5>Company</h5>
        <ul>
          <li><a href="${homeAnchor(ctx, 'about')}">About DTS</a></li>
          <li><a href="${href(ctx, 'case-studies/')}">Case Studies</a></li>
          <li><a href="${homeAnchor(ctx, 'clients')}">Our Clients</a></li>
          <li><a href="${homeAnchor(ctx, 'team')}">Our Team</a></li>
          <li><a href="${href(ctx, 'contact/')}">Contact Us</a></li>
        </ul>
      </div>
      <div class="ft-col">
        <ul class="ft-contact">
          <li>${icons.pin(14)}<span class="ft-addr"><span>C-222, 1st Floor,</span> <span>Block 6, Gulshan-e-Iqbal,</span> <span>Karachi, Pakistan</span></span></li>
          <li>${icons.phone(14)}<a href="${site.phoneHref}">${site.phone}</a></li>
          <li>${icons.mail(14)}<a href="mailto:${site.email}">${site.email}</a></li>
        </ul>
        <div class="ft-social">
          <a href="${site.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icons.facebook(15)}</a>
          <a href="${site.social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.linkedin(15)}</a>
        </div>
      </div>
    </div>
    <div class="ft-bottom">
      <div class="ft-copy">© ${year} <span>${site.name}</span>. All rights reserved.</div>
      <div class="ft-mini">
        <a href="${href(ctx, 'privacy-policy/')}">Privacy Policy</a>
        <a href="${href(ctx, 'terms-of-service/')}">Terms of Service</a>
        <a href="${href(ctx, 'contact/')}">Contact Us</a>
      </div>
    </div>
  </div>
</footer>`;
};
