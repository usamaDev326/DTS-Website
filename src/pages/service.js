// Service detail page — /services/<slug>/
const site = require('../data/site');
const services = require('../data/services');
const caseStudies = require('../data/case-studies');
const { layout, breadcrumbs } = require('../partials/layout');
const { caseCard } = require('../partials/cards');
const { contactForm } = require('../partials/contact');
const icons = require('../partials/icons');
const { href } = require('../lib');
const visuals = require('../partials/visuals');

// Card layouts: each service page gets its own mix of wide and narrow cards (12-column rows)
// and its own order of light colours, so no two pages look the same.
const BENTO = {
  'dynamics-365': [[8, 4], [4, 4, 4], [4, 8], [6, 6]],
  sharepoint: [[4, 8], [6, 6], [4, 4, 4], [8, 4]],
  'ai-chatbots': [[7, 5], [5, 7], [6, 6]],
  'web-development': [[8, 4], [4, 4, 4], [12]],
  'mobile-app-development': [[4, 8], [6, 6], [8, 4]],
  'software-development': [[4, 4, 4], [7, 5], [12]],
};
const TINTS = ['blue', 'teal', 'violet', 'amber', 'rose', 'sky'];
function bento(slug, n) {
  const spans = (BENTO[slug] || []).flat();
  while (spans.length < n) spans.push(4);
  const off = Math.max(0, Object.keys(BENTO).indexOf(slug));
  return Array.from({ length: n }, (_, i) => ({ span: spans[i], tint: TINTS[(i + off) % TINTS.length] }));
}
const tintOf = (slug, i) => TINTS[(i + Math.max(0, Object.keys(BENTO).indexOf(slug)) + 2) % TINTS.length];


// 'In practice' picture next to a short text, on the services that have one
const PRACTICE = {
  'dynamics-365': ['crm', 'Your sales process, <em>in one place</em>', 'Leads, opportunities and approvals tracked in Dynamics 365, with Power Automate handling the follow-ups and Power Pages giving your customers a portal of their own.'],
  'ai-chatbots': ['chat', 'Conversations that <em>get things done</em>', 'Your assistant answers questions, books appointments and hands over to your team when needed, on your website, on WhatsApp and inside your apps.'],
  'web-development': ['app', 'Built for <em>every screen</em>', 'One design that works on desktop, tablet and phone, so your customers get the same experience wherever they open it.'],
  'mobile-app-development': ['app', 'Apps that feel <em>right at home</em>', 'iOS and Android apps with a companion web portal, designed together so the experience is the same on every device.'],
};
function practiceBlock(slug) {
  const p = PRACTICE[slug];
  if (!p) return '';
  return sec(`<div class="vz-sec">
      <div class="rv">
        <div class="tag">In practice</div>
        <h2>${p[1]}</h2>
        <p class="body-text" style="margin-top:14px">${p[2]}</p>
      </div>
      <div class="vz-stage rv d2">${visuals[p[0]]}</div>
    </div>`);
}

const process = [
  ['Discover', 'In-depth requirement analysis to understand your goals, users and constraints.'],
  ['Design', 'Architecture, UI/UX and a clear delivery plan you sign off before we build.'],
  ['Build & Test', 'Agile sprints with regular demos and dedicated QA at every stage.'],
  ['Launch & Support', 'Deployment, training and ongoing support after go-live.'],
];

// Optional sections, used when a service's data has them (e.g. Microsoft D365 CRM, SharePoint).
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
      ${a.items.map(([k, t, d, pts], i) => `<div class="sx-card rv${['', ' d1', ' d2'][i % 3]} tc-${TINTS[(i + 1) % TINTS.length]}">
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
      ${s.audiences.map(([t, d], i) => `<div class="sx-card rv${['', ' d1', ' d2'][i % 3]} tc-${TINTS[(i + 3) % TINTS.length]}"><h3>${t}</h3><p>${d}</p></div>`).join('\n      ')}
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
  const others = services.filter(o => o.slug !== s.slug);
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
${practiceBlock(s.slug)}

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="sec-head rv">
      <div class="tag">What's Included</div>
      <h2>Everything you need, <em>end to end</em></h2>
    </div>
    <div class="feat-grid">
      ${(() => { const B = bento(s.slug, s.features.length); return s.features.map(([t, d], i) => `<div class="feat rv${['', ' d1', ' d2'][i % 3]} tc-${B[i].tint}${B[i].span >= 12 ? ' b-full' : B[i].span >= 7 ? ' b-w' : ''}" style="--sp:${B[i].span}" data-n="${String(i + 1).padStart(2, '0')}">
        <div class="feat-num">${String(i + 1).padStart(2, '0')}</div>
        <h3>${t}</h3>
        <p>${d}</p>
      </div>`).join('\n      '); })()}
    </div>
  </div>
</section>

${s.approaches ? approachesBlock(s.approaches) : ''}
${s.audiences ? audienceTableBlock(s) : ''}

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="sec-head rv">
      <div class="tag">How We Work</div>
      <h2>A proven <em>delivery</em> process</h2>
      <p class="body-text" style="margin-top:16px">Every engagement follows the same transparent process, so you always know what's happening, what's next and when it will be ready.</p>
    </div>
    <ol class="steps rv d2">
      ${steps.map(([t, d], i) => `<li class="tc-${tintOf(s.slug, i)}"><span class="step-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n      ')}
    </ol>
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
    ogAlt: `${s.title} by ${site.name}`,
    keywords: [s.name, `${s.name} Pakistan`, `${s.name} Karachi`, ...s.features.map(([t]) => t), ...(s.tech || []), site.name, 'DTS'],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.title,
        description: s.metaDescription,
        serviceType: s.name,
        areaServed: ['Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'Kuwait', 'Jordan', 'Malaysia', 'United Kingdom', 'Australia'],
        keywords: s.features.map(([t]) => t).join(', '),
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
