// Product page for eQualitySphere — /services/equalitysphere/
// The overview content comes from equalitysphere/equalitysphere-overview.html, so updating
// that file (and running the build) updates the page. Its images are copied to images/equalitysphere/.
const fs = require('fs');
const path = require('path');
const site = require('../data/site');
const { layout, breadcrumbs } = require('../partials/layout');
const { contactForm } = require('../partials/contact');
const icons = require('../partials/icons');

const ROOT = path.join(__dirname, '..', '..');

// Reads the overview block and adapts it to the site: own fonts, page <h1>, image paths, demo buttons.
function overviewBlock(ctx, p) {
  let html = fs.readFileSync(path.join(ROOT, p.dir, 'equalitysphere-overview.html'), 'utf8');
  html = html
    .replace(/^<!--[\s\S]*?-->\s*/, '')
    .replace(/@import url\([^)]*\);?/, '')
    .replace(/src="images\//g, `src="${ctx.root}images/equalitysphere/`)
    .replace(/<h2 class="eqs-h1">([\s\S]*?)<\/h2>/, '<h1 class="eqs-h1">$1</h1>')
    .replace(/(<p class="eqs-ver">[\s\S]*?<\/p>)/, `$1
<div class="eqs-cta">
  <a href="#demo" class="btn-p">Request a Demo ${icons.arrow()}</a>
  <a href="${site.phoneHref}" class="btn-s">${icons.phone(15)}Talk to Sales</a>
</div>`);
  if (!html.includes('class="eqs-cta"')) throw new Error('equalitysphere-overview.html: could not place the demo buttons (eqs-ver line missing)');
  return html;
}

module.exports = function productPage(ctx, p) {
  const bc = breadcrumbs(ctx, [['Services', '#services'], [p.name, `services/${p.slug}/`]]);

  const body = `<section class="eqs-page">
  <div class="wrap">
    ${bc.html}
    ${overviewBlock(ctx, p)}
  </div>
</section>

<section id="demo" class="eqs-demo">
  <div class="wrap pad">
    <div class="svc-hero-grid">
      <div class="rv">
        <div class="tag">Request a Demo</div>
        <h2>See <em>${p.name}</em> working on your processes</h2>
        <p class="lead">Book a live walkthrough with our team. We show the modules that matter to you, using demonstration data from your industry, and answer your questions on validation, deployment and pricing.</p>
        <ul class="svc-points">
          <li>${icons.check()}A 45-minute online session, at a time that suits you</li>
          <li>${icons.check()}Installed on your own server: your quality data stays with you</li>
          <li>${icons.check()}Help with setup, data migration, training and validation</li>
        </ul>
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
          submit: 'Request Demo →',
          placeholder: 'Your industry, number of users and the modules you are most interested in...',
        })}
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: p.metaTitle,
    description: p.metaDescription,
    ogImage: p.logo,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: p.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, iOS, Android',
        description: p.metaDescription,
        url: `${site.url}/services/${p.slug}/`,
        publisher: { '@type': 'Organization', name: site.name, url: site.url },
      },
      bc.ld,
    ],
    body,
  });
};
