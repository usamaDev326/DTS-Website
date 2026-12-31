// Contact Us page — /contact/
const site = require('../data/site');
const { layout, breadcrumbs } = require('../partials/layout');
const { contactForm, socialLinks } = require('../partials/contact');
const icons = require('../partials/icons');

module.exports = function contactPage(ctx) {
  const bc = breadcrumbs(ctx, [['Contact Us', 'contact/']]);
  const mapQuery = encodeURIComponent(site.address.full);

  const rows = [
    [icons.phone(16), 'Call / WhatsApp', `<a href="${site.phoneHref}">${site.phone}</a>`],
    [icons.mail(16), 'Email us', `<a href="mailto:${site.email}">${site.email}</a>`],
  ];

  const body = `<section class="page-hero">
  <div class="wrap">
    <div class="tag">Contact Us</div>
    <h1>Let's build something <em>great together</em></h1>
    <p class="lead">Tell us about your project, ask a question or request a quote. The ${site.name} team responds within 24 hours.</p>
  </div>
</section>

<section id="contact" class="cp">
  <div class="wrap">
    <div class="cp-grid">
      <div class="cp-info rv">
        <div class="cp-rows">
          ${rows.map(([ic, label, value]) => `<div class="cp-row"><span class="cp-row-ic">${ic}</span><div><small>${label}</small>${value}</div></div>`).join('\n          ')}
        </div>
        <div class="cp-loc">
          <small>Our location</small>
          <p>${site.address.full}</p>
        </div>
        <div class="map-wrap">
          <iframe title="${site.name} office location on Google Maps" src="https://maps.google.com/maps?q=${mapQuery}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <div class="cp-follow">
          <div class="cil">Follow Us</div>
          ${socialLinks()}
        </div>
      </div>
      <div class="rv d2">
        ${contactForm({ source: 'Contact Page', title: 'Send us a message', sub: 'Fill in the form and we will get back to you within one business day.', single: true })}
      </div>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: 'Contact Us | Get a Quote',
    keywords: ['contact DTS', 'software company Karachi', 'IT company Pakistan', 'get a quote', 'Microsoft D365 CRM partner Pakistan', site.name],
    description: `Contact ${site.name} in Karachi. Call ${site.phone}, email ${site.email} or send us a message. We respond within 24 hours.`,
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
