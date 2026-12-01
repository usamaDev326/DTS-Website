// Reusable cards: service card and case-study card.
const services = require('../data/services');
const icons = require('./icons');
const { esc, href, initials } = require('../lib');

function serviceCard(ctx, s, i) {
  const delay = ['', ' d1', ' d2'][i % 3];
  return `<a class="s-card rv${delay}${s.slug === 'ai-chatbots' ? ' hi' : ''}" href="${href(ctx, `services/${s.slug}/`)}">
        <div class="s-icon">${s.icon(s.color)}</div>
        <h3>${s.title}</h3>
        <p>${s.card}</p>
        <span class="s-link">Learn More ${icons.arrow(12)}</span>
      </a>`;
}

function clientMark(ctx, cs) {
  return cs.logo
    ? `<img src="${ctx.root}${cs.logo}" alt="${esc(cs.client)} logo" loading="lazy">`
    : `<span class="cs-initials">${initials(cs.client)}</span>`;
}

function caseCard(ctx, cs, i = 0) {
  const delay = ['', ' d1', ' d2'][i % 3];
  const svcNames = cs.services.map(slug => services.find(s => s.slug === slug)).filter(Boolean).map(s => s.name);
  return `<a class="cs-card rv${delay}" href="${href(ctx, `case-studies/${cs.slug}/`)}" data-services="${cs.services.join(' ')}">
        <div class="cs-card-top">
          <div class="cs-logo">${clientMark(ctx, cs)}</div>
          <div>
            <div class="cs-client">${esc(cs.client)}</div>
            <div class="cs-industry">${esc(cs.industry)}</div>
          </div>
        </div>
        <h3>${esc(cs.title)}</h3>
        <p>${esc(cs.summary)}</p>
        <div class="chips">${svcNames.map(n => `<span class="chip">${n}</span>`).join('')}</div>
        <span class="s-link">Read Case Study ${icons.arrow(12)}</span>
      </a>`;
}

module.exports = { serviceCard, caseCard, clientMark };
