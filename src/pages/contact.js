// Contact Us page — /contact/
const site = require('../data/site');
const { layout, breadcrumbs } = require('../partials/layout');
const { contactForm, socialLinks } = require('../partials/contact');
const icons = require('../partials/icons');

module.exports = function contactPage(ctx) {
  const bc = breadcrumbs(ctx, [['Contact Us', 'contact/']]);
  const mapQuery = encodeURIComponent(site.address.full);

  const cards = [
    [icons.pin(20), 'Visit Us', `${site.address.line1},<br>${site.address.line2},<br>${site.address.region}`, `https://www.google.com/maps/search/?api=1&query=${mapQuery}`, 'Get Directions'],
    [icons.phone(20), 'Call / WhatsApp', site.phone, site.phoneHref, 'Call Now'],
    [icons.mail(20), 'Email Us', site.email, `mailto:${site.email}`, 'Send Email'],
    [icons.doc(20), 'PSEB Registration', site.pseb, null, null],
  ];

  const body = `<section class="page-hero">
  <div class="wrap">
    ${bc.html}
    <div class="tag">Contact Us</div>
    <h1>Let's build something <em>great together</em></h1>
    <p class="lead">Tell us about your project, ask a question or request a quote — the ${site.name} team responds within 24 hours.</p>
  </div>
</section>

<section>
  <div class="wrap pad-top">
    <div class="cp-cards">
      ${cards.map(([ic, label, value, link, cta], i) => `<div class="cp-card rv${['', ' d1', ' d2', ' d3'][i]}">
        <div class="ci-ico lg">${ic}</div>
        <div class="cil">${label}</div>
        <div class="cp-val">${value}</div>
        ${link ? `<a href="${link}"${link.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} class="cp-link">${cta} ${icons.arrow(12)}</a>` : '<span class="cp-link muted">Pakistan Software Export Board</span>'}
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<section id="contact">
  <div class="wrap pad">
    <div class="contact-grid">
      <div class="rv">
        <h2 class="cp-h2">Send us a <em>message</em></h2>
        <p class="ci-intro">Fill in the form and we'll get back to you within one business day. Prefer to talk? Call or WhatsApp us on <a href="${site.phoneHref}">${site.phone}</a>.</p>
        <div class="map-wrap">
          <iframe title="${site.name} office location on Google Maps" src="https://maps.google.com/maps?q=${mapQuery}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div class="cp-follow">
          <div class="cil">Follow Us</div>
          ${socialLinks()}
        </div>
      </div>
      <div class="rv d2">
        ${contactForm({ source: 'Contact Page' })}
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: 'Contact Us — Get a Quote',
    description: `Contact ${site.name} in Karachi. Call ${site.phone}, email ${site.email} or send us a message — we respond within 24 hours.`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: site.name,
        url: site.url,
        image: `${site.url}/images/logo.png`,
        telephone: site.phone,
        email: site.email,
        address: { '@type': 'PostalAddress', streetAddress: site.address.line1, addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
      },
      bc.ld,
    ],
    body,
  });
};
