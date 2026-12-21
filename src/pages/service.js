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

// Optional sections, used when a service's data has them (e.g. Dynamics 365, SharePoint).
const sec = (inner, cls = 'pad') => `<hr class="divider">

<section>
  <div class="wrap ${cls}">
    ${inner}
  </div>
</section>`;

function whatIsBlock(w) {
  return sec(`<div class="sx-what">
      <div class="rv">
        <div class="tag">${w.tag}</div>
        <h2>${w.title}</h2>
        ${w.paras.map(p => `<p class="body-text">${p}</p>`).join('\n        ')}
        <ul class="sx-list">${w.list.map(t => `<li>${icons.check()}${t}</li>`).join('')}</ul>
      </div>
      <div class="sx-note rv d2"><h3>${w.note[0]}</h3><p>${w.note[1]}</p></div>
    </div>`);
}

function approachesBlock(a) {
  return sec(`<div class="sec-head rv">
      <div class="tag">${a.tag}</div>
      <h2>${a.title}</h2>
      <p class="body-text" style="margin-top:14px">${a.intro}</p>
    </div>
    <div class="sx-cards">
      ${a.items.map(([k, t, d, pts], i) => `<div class="sx-card rv${['', ' d1', ' d2'][i % 3]}">
        <span class="sx-kicker">${k}</span>
        <h3>${t}</h3>
        <p>${d}</p>
        <ul>${pts.map(x => `<li>${icons.check(13)}${x}</li>`).join('')}</ul>
      </div>`).join('\n      ')}
    </div>`);
}

function audienceTableBlock(s) {
  return sec(`<div class="sec-head rv">
      <div class="tag">Who it's for</div>
      <h2>Built for <em>partners, customers and vendors</em></h2>
    </div>
    <div class="sx-cards">
      ${s.audiences.map(([t, d], i) => `<div class="sx-card rv${['', ' d1', ' d2'][i % 3]}"><h3>${t}</h3><p>${d}</p></div>`).join('\n      ')}
    </div>
    <div class="sx-table-wrap rv">
      <h3 class="sx-table-title">What our team delivers</h3>
      <table class="sx-table">
        <thead><tr><th scope="col">Area</th><th scope="col">Typical work</th></tr></thead>
        <tbody>${s.workTable.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody>
      </table>
    </div>`);
}

function faqBlock(s, ctx) {
  const rel = s.related && services.find(o => o.slug === s.related);
  return sec(`<div class="sx-faq-grid">
      <div class="rv">
        <div class="tag">FAQ</div>
        <h2>Frequently asked <em>questions</em></h2>
        ${rel ? `<a href="${href(ctx, `services/${rel.slug}/`)}" class="sx-rel">
          <span class="s-icon sm">${rel.icon(rel.color)}</span>
          <span><small>Related service</small>${rel.title}</span>${icons.arrow(14)}
        </a>` : ''}
      </div>
      <div class="sx-faq rv d2">
        ${s.faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n        ')}
      </div>
    </div>`);
}

module.exports = function servicePage(ctx, s) {
  const related = caseStudies.filter(c => c.services.includes(s.slug)).slice(0, 3);
  const others = services.filter(o => o.slug !== s.slug && o.slug !== 'it-infrastructure');
  const steps = s.process || process;
  const bc = breadcrumbs(ctx, [['Services', '#services'], [s.title, `services/${s.slug}/`]]);

  const body = `<section class="page-hero svc-hero">
  <div class="wrap">
    <div class="svc-hero-grid">
      <div class="svc-hero-text">
        <div class="svc-hero-icon">${s.icon(s.color).replace(/width="20" height="20"/, 'width="26" height="26"')}</div>
        <div class="tag">${s.title}</div>
        <h1>${s.headline}</h1>
        ${s.intro.map(p => `<p class="lead">${p}</p>`).join('\n        ')}
        <ul class="svc-points">
          <li>${icons.check()}${site.experienceYears}+ years of delivery experience</li>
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

${s.whatIs ? whatIsBlock(s.whatIs) : ''}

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

${s.approaches ? approachesBlock(s.approaches) : ''}
${s.audiences ? audienceTableBlock(s) : ''}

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
        ${steps.map(([t, d], i) => `<li><span class="step-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n        ')}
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

${s.faqs ? faqBlock(s, ctx) : ''}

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
