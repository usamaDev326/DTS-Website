// Case Studies listing — /case-studies/  and detail pages — /case-studies/<slug>/
const site = require('../data/site');
const services = require('../data/services');
const caseStudies = require('../data/case-studies');
const { layout, breadcrumbs } = require('../partials/layout');
const { caseCard, clientMark } = require('../partials/cards');
const { contactSection } = require('../partials/contact');
const icons = require('../partials/icons');
const { esc, href } = require('../lib');

function listPage(ctx) {
  const bc = breadcrumbs(ctx, [['Case Studies', 'case-studies/']]);
  const used = services.filter(s => caseStudies.some(c => c.services.includes(s.slug)));

  const body = `<section class="page-hero">
  <div class="wrap">
    <div class="tag">Case Studies</div>
    <h1>Our work, <em>in detail</em></h1>
    <p class="lead">Selected projects from ${caseStudies.length} engagements across automotive, humanitarian, real estate, education and technology, designed, built and supported by ${site.name}.</p>
  </div>
</section>

<section>
  <div class="wrap pad-top">
    <div class="filters" role="group" aria-label="Filter case studies by service">
      <button type="button" class="filter on" data-filter="all" aria-pressed="true">All</button>
      ${used.map(s => `<button type="button" class="filter" data-filter="${s.slug}" aria-pressed="false">${s.name}</button>`).join('\n      ')}
    </div>
    <div class="cs-grid" id="csGrid">
      ${caseStudies.map((c, i) => caseCard(ctx, c, i)).join('\n      ')}
    </div>
  </div>
</section>

<hr class="divider">

<section class="cta-band">
  <div class="wrap pad-sm">
    <div class="cta-inner rv">
      <div>
        <h2>Have a project <em>like these?</em></h2>
        <p class="body-text">Tell us what you're building and we'll get back to you within 24 hours.</p>
      </div>
      <a href="${href(ctx, 'contact/')}" class="btn-p">Start a Conversation ${icons.arrow()}</a>
    </div>
  </div>
</section>`;

  return layout(ctx, {
    title: 'Case Studies: Apps, Websites & Software We Built',
    description: `Case studies from ${site.name}: apps, websites, ERP, SharePoint and AI projects for Changan Pakistan, MAA International and more.`,
    keywords: ['case studies', 'portfolio', ...new Set(caseStudies.map(c => c.industry)), ...caseStudies.map(c => c.client), 'software development Pakistan', site.name],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Case Studies',
        url: `${site.url}/case-studies/`,
        hasPart: caseStudies.map(c => ({ '@type': 'CreativeWork', name: c.title, url: `${site.url}/case-studies/${c.slug}/` })),
      },
      bc.ld,
    ],
    body,
  });
}

function detailPage(ctx, cs) {
  const bc = breadcrumbs(ctx, [['Case Studies', 'case-studies/'], [cs.client, `case-studies/${cs.slug}/`]]);
  const svc = cs.services.map(slug => services.find(s => s.slug === slug)).filter(Boolean);
  const i = caseStudies.indexOf(cs);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const more = caseStudies.filter(c => c !== cs && c.services.some(s => cs.services.includes(s))).slice(0, 3);
  const moreList = more.length >= 2 ? more : caseStudies.filter(c => c !== cs).slice(0, 3);

  const body = `<section class="page-hero">
  <div class="wrap">
    <div class="csd-hero">
      <div>
        <div class="tag">Case Study · ${esc(cs.industry)}</div>
        <h1>${esc(cs.title)}</h1>
        <p class="lead">${esc(cs.summary)}</p>
      </div>
      <div class="csd-logo">${clientMark(ctx, cs)}</div>
    </div>
    <dl class="csd-meta">
      <div><dt>Client</dt><dd>${esc(cs.client)}</dd></div>
      <div><dt>Industry</dt><dd>${esc(cs.industry)}</dd></div>
      <div><dt>Services</dt><dd>${svc.map(s => `<a href="${href(ctx, `services/${s.slug}/`)}">${s.name}</a>`).join(', ')}</dd></div>
      <div><dt>Platforms</dt><dd>${cs.platforms.map(esc).join(', ')}</dd></div>
    </dl>
  </div>
</section>

<section>
  <div class="wrap pad-top">
    <div class="csd-grid">
      <article class="csd-body">
        <div class="csd-block rv">
          <h2>Overview</h2>
          <p>${esc(cs.overview)}</p>
        </div>
        <div class="csd-block rv">
          <h2>The Challenge</h2>
          <p>${esc(cs.challenge)}</p>
        </div>
        <div class="csd-block rv">
          <h2>Our Solution</h2>
          <p>${esc(cs.solution)}</p>
        </div>
        <div class="csd-block rv">
          <h2>Key Features</h2>
          <ul class="check-list">
            ${cs.features.map(f => `<li>${icons.check(15)}<span>${esc(f)}</span></li>`).join('\n            ')}
          </ul>
        </div>
      </article>
      <aside class="csd-side">
        <div class="side-card rv">
          <h3>Technology Stack</h3>
          <div class="tech-list left">${cs.tech.map(t => `<span class="tech">${esc(t)}</span>`).join('')}</div>
        </div>
        <div class="side-card rv">
          <h3>What We Delivered</h3>
          <ul class="tc-list">${cs.deliverables.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>
        <div class="side-card side-cta rv">
          <h3>Need something similar?</h3>
          <p>Let's talk about your project.</p>
          <a href="#contact" class="btn-p">Get a Quote ${icons.arrow()}</a>
        </div>
      </aside>
    </div>

    <nav class="csd-nav" aria-label="More case studies">
      <a href="${href(ctx, `case-studies/${prev.slug}/`)}" class="csd-nav-item"><span>${icons.arrowLeft(12)}Previous</span>${esc(prev.client)}</a>
      <a href="${href(ctx, 'case-studies/')}" class="csd-nav-all">All Case Studies</a>
      <a href="${href(ctx, `case-studies/${next.slug}/`)}" class="csd-nav-item right"><span>Next${icons.arrow(12)}</span>${esc(next.client)}</a>
    </nav>
  </div>
</section>

<hr class="divider">

<section>
  <div class="wrap pad">
    <div class="sec-head rv">
      <div class="tag">More Work</div>
      <h2>Related <em>case studies</em></h2>
    </div>
    <div class="cs-grid">
      ${moreList.map((c, k) => caseCard(ctx, c, k)).join('\n      ')}
    </div>
  </div>
</section>

<hr class="divider">

${contactSection(ctx, { source: `Case Study: ${cs.client}`, service: svc[0] ? svc[0].title : '' })}`;

  return layout(ctx, {
    title: `${cs.client} Case Study: ${svc[0].name}`,
    description: cs.summary,
    ogAlt: `${cs.client}: ${cs.title}`,
    keywords: [cs.client, cs.industry, ...svc.map(x => x.name), ...(cs.platforms || []), ...(cs.tech || []), 'case study', site.name],
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: cs.title,
        description: cs.summary,
        about: cs.client,
        keywords: [...cs.tech, cs.industry].join(', '),
        author: { '@type': 'Organization', name: site.name, url: site.url },
        publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/images/logo.png` } },
        mainEntityOfPage: `${site.url}/case-studies/${cs.slug}/`,
        ...(cs.logo ? { image: `${site.url}/${cs.logo}` } : {}),
      },
      bc.ld,
    ],
    body,
  });
}

module.exports = { listPage, detailPage };
