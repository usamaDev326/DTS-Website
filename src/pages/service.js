// Service detail page — /services/<slug>/
const site = require('../data/site');
const services = require('../data/services');
const caseStudies = require('../data/case-studies');
const { layout, breadcrumbs } = require('../partials/layout');
const { caseCard } = require('../partials/cards');
const { contactForm } = require('../partials/contact');
const icons = require('../partials/icons');
const { href } = require('../lib');

const process = [
  ['Discover', 'In-depth requirement analysis to understand your goals, users and constraints.'],
  ['Design', 'Architecture, UI/UX and a clear delivery plan you sign off before we build.'],
  ['Build & Test', 'Agile sprints with regular demos and dedicated QA at every stage.'],
  ['Launch & Support', 'Deployment, training and ongoing support after go-live.'],
];

module.exports = function servicePage(ctx, s) {
  const related = caseStudies.filter(c => c.services.includes(s.slug)).slice(0, 3);
  const others = services.filter(o => o.slug !== s.slug);
  const bc = breadcrumbs(ctx, [['Services', '#services'], [s.title, `services/${s.slug}/`]]);

  const body = `<section class="page-hero svc-hero">
  <div class="wrap">
    ${bc.html}
    <div class="svc-hero-grid">
      <div class="svc-hero-text">
        <div class="svc-hero-icon">${s.icon(s.color).replace(/width="20" height="20"/, 'width="26" height="26"')}</div>
        <div class="tag">${s.title}</div>
        <h1>${s.headline}</h1>
        ${s.intro.map(p => `<p class="lead">${p}</p>`).join('\n        ')}
        <ul class="svc-points">
          <li>${icons.check()}${new Date().getFullYear() - site.founded - 1}+ years of delivery experience</li>
          <li>${icons.check()}PSEB-registered company · ${site.pseb}</li>
          <li>${icons.check()}Response within 24 hours</li>
        </ul>
        <div class="svc-direct">
          <a href="${site.phoneHref}">${icons.phone(15)}${site.phone}</a>
          <a href="mailto:${site.email}">${icons.mail(15)}${site.email}</a>
        </div>
      </div>
      <div class="svc-hero-form" id="contact">
        ${contactForm({ source: `Service: ${s.title}`, service: s.title, compact: true, title: 'Get a Free Quote' })}
      </div>
    </div>
  </div>
</section>

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="sec-head rv">
      <div class="tag">What's Included</div>
      <h2>Everything you need, <em>end to end</em></h2>
    </div>
    <div class="feat-grid">
      ${s.features.map(([t, d], i) => `<div class="feat rv${['', ' d1', ' d2'][i % 3]}">
        <div class="feat-num">${String(i + 1).padStart(2, '0')}</div>
        <h3>${t}</h3>
        <p>${d}</p>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="two-col">
      <div class="rv">
        <div class="tag">How We Work</div>
        <h2>A proven <em>delivery</em> process</h2>
        <p class="body-text" style="margin-top:16px">Every engagement follows the same transparent process — so you always know what's happening, what's next and when it will be ready.</p>
      </div>
      <ol class="steps rv d2">
        ${process.map(([t, d], i) => `<li><span class="step-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<hr class="divider">

<section>
  <div class="wrap pad-sm">
    <div class="sec-head center rv">
      <div class="tag tag-c">Technologies</div>
      <h2>Tools &amp; platforms <em>we use</em></h2>
    </div>
    <div class="tech-list rv">
      ${s.tech.map(t => `<span class="tech">${t}</span>`).join('\n      ')}
    </div>
  </div>
</section>

${related.length ? `<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="srv-head">
      <div class="rv">
        <div class="tag">Related Work</div>
        <h2>${s.name} <em>case studies</em></h2>
      </div>
      <div class="rv d2" style="text-align:right">
        <a href="${href(ctx, 'case-studies/')}" class="btn-s">View All Case Studies ${icons.arrow()}</a>
      </div>
    </div>
    <div class="cs-grid">
      ${related.map((c, i) => caseCard(ctx, c, i)).join('\n      ')}
    </div>
  </div>
</section>` : ''}

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="sec-head rv">
      <div class="tag">Explore More</div>
      <h2>Other <em>services</em></h2>
    </div>
    <div class="other-svc rv">
      ${others.map(o => `<a href="${href(ctx, `services/${o.slug}/`)}" class="other-svc-item"><span class="s-icon sm">${o.icon(o.color)}</span>${o.title}${icons.arrow(12)}</a>`).join('\n      ')}
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: s.metaTitle,
    description: s.metaDescription,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.title,
        description: s.metaDescription,
        serviceType: s.title,
        areaServed: 'Worldwide',
        provider: { '@type': 'Organization', name: site.name, url: site.url },
        url: `${site.url}/services/${s.slug}/`,
      },
      bc.ld,
    ],
    body,
  });
};
