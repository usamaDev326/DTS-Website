// Home page — /index.html
const site = require('../data/site');
const services = require('../data/services');
const caseStudies = require('../data/case-studies');
const { layout } = require('../partials/layout');
const { serviceCard, caseCard } = require('../partials/cards');
const { contactSection } = require('../partials/contact');
const icons = require('../partials/icons');
const { href } = require('../lib');

// Small country flags (inline SVG, 3:2) shown after client names in the founder bio.
const FLAGS = {
  pk: ['Pakistan', '<rect width="30" height="20" fill="#01411C"/><rect width="7.5" height="20" fill="#fff"/><circle cx="19" cy="10" r="5.6" fill="#fff"/><circle cx="20.6" cy="8.9" r="5" fill="#01411C"/><polygon points="22.3,6.1 22.9,7.9 24.8,7.9 23.3,9 23.8,10.8 22.3,9.7 20.8,10.8 21.3,9 19.8,7.9 21.7,7.9" fill="#fff"/>'],
  ae: ['United Arab Emirates', '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#00732F"/><rect y="13.33" width="30" height="6.67" fill="#000"/><rect width="8" height="20" fill="#FF0000"/>'],
  kw: ['Kuwait', '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#007A3D"/><rect y="13.33" width="30" height="6.67" fill="#CE1126"/><polygon points="0,0 7.5,6.67 7.5,13.33 0,20" fill="#000"/>'],
  jo: ['Jordan', '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#007A3D"/><polygon points="0,0 15,10 0,20" fill="#CE1126"/><circle cx="5" cy="10" r="1.4" fill="#fff"/>'],
  sa: ['Saudi Arabia', '<rect width="30" height="20" fill="#006C35"/><path d="M8 7.5h14M9 9.5h3M13.5 9.5h3M18 9.5h3" stroke="#fff" stroke-width=".9" stroke-linecap="round"/><path d="M8.5 13.5h12.5" stroke="#fff" stroke-width=".8"/><path d="M21 13.5h1.6" stroke="#fff" stroke-width="1.6"/>'],
  au: ['Australia', '<rect width="30" height="20" fill="#012169"/><path d="M0,0 15,10M15,0 0,10" stroke="#fff" stroke-width="2"/><path d="M0,0 15,10M15,0 0,10" stroke="#E4002B" stroke-width=".8"/><path d="M7.5,0V10M0,5H15" stroke="#fff" stroke-width="3"/><path d="M7.5,0V10M0,5H15" stroke="#E4002B" stroke-width="1.6"/><circle cx="7.5" cy="15" r="1.7" fill="#fff"/><circle cx="22.5" cy="4" r=".9" fill="#fff"/><circle cx="19" cy="9" r=".9" fill="#fff"/><circle cx="25.5" cy="8" r=".9" fill="#fff"/><circle cx="22.5" cy="16" r="1" fill="#fff"/>'],
};
const client = (name, cc) => `<span class="o-client">${name}<svg class="o-flag" viewBox="0 0 30 20" width="18" height="12" role="img" aria-label="${FLAGS[cc][0]}">${FLAGS[cc][1]}</svg></span>`;

// Our Team: share of our work by service, drawn as a donut. Colours stay in the site's blue / teal / indigo
// family and alternate light / dark around the ring so neighbouring slices are easy to tell apart.
const TEAM_WORK = [
  ['Web Development', 18, '#38bdf8'],
  ['Mobile App Development', 17, '#0d9488'],
  ['Custom Software & ERP', 17, '#a5b4fc'],
  ['Microsoft D365 CRM & Power Platform', 16, '#2563eb'],
  ['Microsoft SharePoint Online', 16, '#5eead4'],
  ['AI Chatbots & Automation', 16, '#4f46e5'],
];
function teamDonut() {
  const R = 80, C = 2 * Math.PI * R, GAP = 3;
  let start = 0;
  const segs = TEAM_WORK.map(([, pct, col], i) => {
    const len = C * pct / 100;
    const seg = `<circle class="dn-seg" data-i="${i}" cx="100" cy="100" r="${R}" style="--c:${col};--d:${(len - GAP).toFixed(2)};--o:${(-start).toFixed(2)}"/>`;
    start += len;
    return seg;
  }).join('');
  const items = TEAM_WORK.map(([name, pct, col], i) =>
    `<button type="button" class="dn-item" data-i="${i}" style="--c:${col}"><i></i><span>${name.replace('&', '&amp;')}</span><b>${pct}%</b></button>`).join('\n        ');
  return `<div class="dn">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="dn-base" cx="100" cy="100" r="${R}"/>${segs}</svg>
        <div class="dn-center" aria-live="polite"><strong id="dnNum">100%</strong><span id="dnName">Our work by service</span></div>
      </div>
      <div class="dn-list">
        ${items}
      </div>`;
}

module.exports = function home(ctx) {
  const year = new Date().getFullYear();
  const years = `${site.experienceYears}+`;
  const featured = caseStudies.filter(c => c.featured).slice(0, 3);
  const H = "font-family='Plus Jakarta Sans,sans-serif'";
  const M = "font-family='Inter,sans-serif'";

  const body = `<section id="home">
  <div class="wrap">
    <div class="hero-wrap">
      <div>
        <h1 class="hero-h">
          Technology That<br>
          <span class="accent-word">Moves Business</span>
          Forward
        </h1>
        <p class="hero-sub">
          <span class="dts-highlight">${site.name}</span> delivers Microsoft D365 CRM, SharePoint, AI chatbots, web and mobile apps and custom software, built with ${years} years of deep technical expertise you can trust.
        </p>
        <div class="hero-acts">
          <a href="#services" class="btn-p">Explore Services ${icons.arrow()}</a>
          <a href="${href(ctx, 'contact/')}" class="btn-s">Talk to Us</a>
        </div>
      </div>

      <div class="hero-right" aria-hidden="true">
        <div class="orbital-scene">
          <div class="orbit orbit-1"></div>
          <div class="orbit orbit-2"></div>
          <div class="orbit orbit-3"></div>
          <div class="orbit orbit-1" style="border:none">
            <div class="orbit-node on1-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20"/></svg></div>
            <div class="orbit-node on1-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2dd4bf" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
          </div>
          <div class="orbit orbit-2" style="border:none">
            <div class="orbit-node on2-a"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="1.8"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M12 2a3 3 0 013 3v6H9V5a3 3 0 013-3z"/></svg></div>
            <div class="orbit-node on2-b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="1.8"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1" fill="#a78bfa"/></svg></div>
            <div class="orbit-node on2-c"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
          </div>
          <div class="orb-center"><img src="images/logo.png" alt="DTS logo"></div>
          <div class="hero-card hcard-1"><div class="hc-top">Founded</div><div class="hc-val">${site.founded}</div><div class="hc-label">Karachi, Pakistan</div></div>
          <div class="hero-card hcard-2"><div class="hc-top">Projects</div><div class="hc-val">200+</div><div class="hc-label">Successfully Delivered</div></div>
          <div class="hero-card hcard-3"><div class="hc-top">Products</div><div class="hc-val">3</div><div class="hc-label">Built in-house</div></div>
        </div>
      </div>

      <div class="hero-strip">
        <div class="hero-meta">
          <div><div class="hm-num">${years}</div><div class="hm-lab">Years of Excellence</div></div>
          <div><div class="hm-num">200+</div><div class="hm-lab">Projects Delivered</div></div>
          <div><div class="hm-num">20+</div><div class="hm-lab">Global Clients</div></div>
        </div>
        <div class="pseb-chip">
          <img src="images/pseb.png" alt="PSEB" width="18" height="18">
          PSEB Registered &nbsp;·&nbsp; <strong>Reg No: ${site.pseb}</strong>
        </div>
      </div>
    </div>
  </div>
</section>

<div class="ticker" aria-hidden="true">
  <div class="ticker-inner">
    <em>MICROSOFT D365 CRM</em> · SHAREPOINT ONLINE · <em>AI CHATBOTS</em> · WEB DEVELOPMENT · <em>MOBILE APPS</em> · SOFTWARE DEVELOPMENT · SINCE ${site.founded} · KARACHI, PAKISTAN ·&nbsp;&nbsp;
    <em>MICROSOFT D365 CRM</em> · SHAREPOINT ONLINE · <em>AI CHATBOTS</em> · WEB DEVELOPMENT · <em>MOBILE APPS</em> · SOFTWARE DEVELOPMENT · SINCE ${site.founded} · KARACHI, PAKISTAN ·&nbsp;&nbsp;
  </div>
</div>

<hr class="divider">

<section id="about">
  <div class="wrap pad">
    <div class="about-head rv">
      <div class="tag">About DTS</div>
      <h2>Delivering <em>Dynamic IT</em> Solutions Since ${site.founded}</h2>
    </div>
    <div class="about-grid">
      <div class="about-visual rv">
        <div class="about-svg-wrap">
          <svg viewBox="0 0 460 330" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;padding:24px" role="img" aria-label="DTS timeline: founded ${site.founded}, expanded 2018">
            <defs>
              <linearGradient id="ga" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity=".85"/>
                <stop offset="100%" stop-color="#2dd4bf" stop-opacity=".85"/>
              </linearGradient>
            </defs>
            <line x1="44" y1="165" x2="424" y2="165" stroke="rgba(56,189,248,.15)" stroke-width="1.5" stroke-dasharray="6 10"/>
            <circle cx="84" cy="165" r="7" fill="#38bdf8" opacity=".5"><animate attributeName="opacity" values=".5;.95;.5" dur="3s" repeatCount="indefinite"/></circle>
            <text x="84" y="145" text-anchor="middle" fill="#6b84a0" ${M} font-size="11">${site.founded}</text>
            <text x="84" y="189" text-anchor="middle" fill="#8aa4c0" ${H} font-size="10.5">Founded</text>
            <circle cx="184" cy="165" r="7" fill="#38bdf8" opacity=".65"><animate attributeName="opacity" values=".65;1;.65" dur="3.5s" repeatCount="indefinite"/></circle>
            <text x="184" y="145" text-anchor="middle" fill="#6b84a0" ${M} font-size="11">2018</text>
            <text x="184" y="189" text-anchor="middle" fill="#8aa4c0" ${H} font-size="10.5">Expanded</text>
            <circle cx="394" cy="165" r="10" fill="url(#ga)"><animate attributeName="r" values="10;13;10" dur="2.5s" repeatCount="indefinite"/></circle>
            <text x="394" y="143" text-anchor="middle" fill="#38bdf8" ${M} font-size="11" font-weight="700">${year}</text>
            <text x="394" y="191" text-anchor="middle" fill="#8aa4c0" ${H} font-size="10.5">Today</text>
            <rect x="38" y="44" width="114" height="80" rx="11" fill="#0c1424" stroke="rgba(56,189,248,.18)" stroke-width="1"/>
            <text x="56" y="76" fill="#38bdf8" ${H} font-weight="800" font-size="28">${years}</text>
            <text x="56" y="96" fill="#8aa4c0" ${H} font-size="10.5">Years in</text>
            <text x="56" y="110" fill="#8aa4c0" ${H} font-size="10.5">IT Industry</text>
            <rect x="178" y="44" width="114" height="80" rx="11" fill="#0c1424" stroke="rgba(45,212,191,.18)" stroke-width="1"/>
            <text x="196" y="76" fill="#2dd4bf" ${H} font-weight="800" font-size="28">200+</text>
            <text x="196" y="96" fill="#8aa4c0" ${H} font-size="10.5">Projects</text>
            <text x="196" y="110" fill="#8aa4c0" ${H} font-size="10.5">Delivered</text>
            <rect x="318" y="44" width="114" height="80" rx="11" fill="#0c1424" stroke="rgba(56,189,248,.18)" stroke-width="1"/>
            <text x="336" y="76" fill="#38bdf8" ${H} font-weight="800" font-size="28">20+</text>
            <text x="336" y="96" fill="#8aa4c0" ${H} font-size="10.5">Global</text>
            <text x="336" y="110" fill="#8aa4c0" ${H} font-size="10.5">Clients</text>
            <rect x="38" y="232" width="70" height="30" rx="7" fill="rgba(56,189,248,.07)" stroke="rgba(56,189,248,.2)" stroke-width="1"/>
            <text x="73" y="251" text-anchor="middle" fill="#38bdf8" ${H} font-size="10" font-weight="700">Web Apps</text>
            <rect x="118" y="232" width="70" height="30" rx="7" fill="rgba(45,212,191,.07)" stroke="rgba(45,212,191,.2)" stroke-width="1"/>
            <text x="153" y="251" text-anchor="middle" fill="#2dd4bf" ${H} font-size="10" font-weight="700">Mobile</text>
            <rect x="198" y="232" width="70" height="30" rx="7" fill="rgba(251,146,60,.07)" stroke="rgba(251,146,60,.2)" stroke-width="1"/>
            <text x="233" y="251" text-anchor="middle" fill="#fb923c" ${H} font-size="10" font-weight="700">AI Bots</text>
            <rect x="278" y="232" width="70" height="30" rx="7" fill="rgba(56,189,248,.07)" stroke="rgba(56,189,248,.2)" stroke-width="1"/>
            <text x="313" y="251" text-anchor="middle" fill="#38bdf8" ${H} font-size="10" font-weight="700">Software</text>
            <rect x="358" y="232" width="70" height="30" rx="7" fill="rgba(167,139,250,.07)" stroke="rgba(167,139,250,.2)" stroke-width="1"/>
            <text x="393" y="251" text-anchor="middle" fill="#a78bfa" ${H} font-size="10" font-weight="700">D365 CRM</text>
          </svg>
        </div>
        <div class="about-badge">
          <div class="bnum">${years}</div>
          <div class="blab">Years in IT</div>
        </div>
      </div>

      <div class="rv d2">
        <p class="body-text" style="margin-top:0;max-width:100%">
          <span class="dts-highlight">${site.name}</span> is a privately-owned technology company based in Karachi, Pakistan. Founded in ${site.founded}, we have grown into a trusted partner for businesses across multiple sectors, from national enterprises to international organizations.
        </p>
        <p class="body-text" style="margin-top:12px;max-width:100%">
          We bring deep hands-on expertise in Microsoft D365 CRM, SharePoint, web applications, mobile apps, enterprise software and AI-powered solutions. Our team of engineers, designers, and analysts treats quality and punctuality as core values, delivering every project with precision and professionalism.
        </p>
      </div>
    </div>
    <div class="mv-pair about-mv rv">
      <div class="mv">
        <svg class="mi" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="13" stroke="rgba(56,189,248,.18)" stroke-width="1"/>
          <circle cx="14" cy="14" r="4" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
          <line x1="14" y1="2" x2="14" y2="7" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="14" y1="21" x2="14" y2="26" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="2" y1="14" x2="7" y2="14" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="21" y1="14" x2="26" y2="14" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <h3>Mission</h3>
        <p>To empower businesses with innovative, reliable, and cost-effective IT solutions that drive real, measurable growth.</p>
      </div>
      <div class="mv">
        <svg class="mi" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M14 3L6 8v6c0 5 3.6 9.6 8 11 4.4-1.4 8-6 8-11V8L14 3z" stroke="#2dd4bf" stroke-width="1.5" fill="none"/>
          <polyline points="9,14 13,18 19,11" stroke="#2dd4bf" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h3>Vision</h3>
        <p>To be Pakistan's most trusted digital partner, renowned for excellence, innovation, and lasting client relationships.</p>
      </div>
    </div>
  </div>
</section>

<hr class="divider">

<section id="services">
  <div class="wrap pad">
    <div class="srv-head stack">
      <div class="rv">
        <div class="tag">What We Do</div>
        <h2>Services That <em>Shape</em> Your Digital Future</h2>
      </div>
      <div class="rv d2">
        <p class="body-text">From concept to deployment, <span class="dts-highlight">${site.name}</span> builds the digital infrastructure modern businesses depend on.</p>
      </div>
    </div>
    <div class="srv-grid">
      ${services.map((s, i) => serviceCard(ctx, s, i)).join('\n      ')}
    </div>
  </div>
</section>

<hr class="divider">

<section id="case-studies">
  <div class="wrap pad">
    <div class="srv-head stack">
      <div class="rv">
        <div class="tag">Case Studies</div>
        <h2>Work That <em>Delivers</em> Real Results</h2>
      </div>
      <div class="rv d2">
        <p class="body-text">A look at how we've helped automotive brands, humanitarian organizations and enterprises build the apps and platforms they run on.</p>
      </div>
    </div>
    <div class="cs-grid">
      ${featured.map((c, i) => caseCard(ctx, c, i)).join('\n      ')}
    </div>
    <div class="cs-more rv">
      <a href="${href(ctx, 'case-studies/')}" class="btn-s">View All Case Studies ${icons.arrow()}</a>
    </div>
  </div>
</section>

<hr class="divider">

<section id="clients">
  <div class="wrap pad-sm">
    <div class="cl-head rv">
      <div class="tag tag-c">Trusted By</div>
      <h2>Clients Who <em>Trust</em> DTS</h2>
      <p class="body-text" style="margin:14px auto 0">From national enterprises to international organizations, our clients rely on us to deliver.</p>
    </div>
  </div>
  <div class="wrap cl-wrap">
    <div class="cl-panel rv">
      <div class="cl-scroll"><div class="cl-track" id="clTrack"></div></div>
      <div class="cl-scroll"><div class="cl-track rev" id="clTrack2"></div></div>
    </div>
  </div>
</section>

<hr class="divider">

<section id="team">
  <div class="wrap pad">
    <div class="tm-head rv">
      <div class="tag">Our Team</div>
      <h2>Built by <em>Talented</em> Professionals</h2>
      <p class="body-text">
        Our diverse team collaborates across disciplines to deliver exceptional results. Each member brings deep expertise and a passion for technology, all under the leadership of <span class="dts-highlight">${site.name}</span>.
      </p>
    </div>

    <div class="tm-main rv d2">
      ${teamDonut()}
    </div>

    <ul class="tm-points rv">
      <li>Highly qualified &amp; experienced professionals</li>
      <li>End-to-end project management</li>
      <li>Quality &amp; punctuality as core values</li>
      <li>New &amp; challenging assignments welcomed</li>
      <li>${years} years of proven industry expertise</li>
      <li>Transparent communication throughout</li>
    </ul>

    <div class="tm-stats rv">
      <div><b>100%</b><span>Client satisfaction focus</span></div>
      <div><b>200+</b><span>Projects</span></div>
      <div><b>20+</b><span>Clients</span></div>
      <div><b>5+</b><span>Countries</span></div>
    </div>

    <div class="owner-section rv">
      <div class="owner-grid">
        <div class="owner-avatar"><img src="images/zargham-avatar.png" alt="Zargham Ullah Khan" width="110" height="110" loading="lazy"></div>
        <div class="owner-id">
          <div class="owner-name">Zargham Ullah Khan</div>
          <div class="owner-title">Founder &amp; CEO · ${site.name}</div>
        </div>
        <div class="owner-body">
          <p class="owner-bio">
            Zargham Ullah Khan is a seasoned technology entrepreneur and the visionary behind <span class="dts-highlight">${site.name}</span>. With over 30 years of experience in the IT industry spanning software engineering, enterprise systems and digital transformation, Zargham founded DTS in ${site.founded} and has led it from a startup to one of Pakistan's respected IT firms.
          </p>
          <p class="owner-bio">
            His international exposure spans collaborations with clients and technology partners across the Middle East, South Asia, and beyond, including organizations in Saudi Arabia, the UAE, Jordan, and Australia. He has steered projects for marquee clients such as ${client('MAA International', 'au')}, ${client('Lucky Cement', 'pk')}, ${client('Changan Pakistan', 'pk')}, ${client('Karachi Chamber of Commerce & Industry', 'pk')}, ${client('NexGen Technologies', 'ae')}, ${client('Jamjoom Medical Solutions', 'sa')}, ${client('Mazaya Holding', 'kw')} and ${client('Abu-Ghazaleh Intellectual Property', 'jo')}, among others. A firm believer in delivering value through cutting-edge technology, Zargham has built a team culture rooted in precision, accountability, and client-first thinking.
          </p>
          <div class="owner-tags">
            <span class="o-tag">IT Leadership</span>
            <span class="o-tag">Digital Transformation</span>
            <span class="o-tag">Enterprise Software</span>
            <span class="o-tag">AI &amp; Automation</span>
            <span class="o-tag">Global Delivery</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<hr class="divider">

${contactSection(ctx, { source: 'Home' })}`;

  return layout(ctx, {
    title: `${site.name} | IT & Software Solutions Pakistan`,
    description: `${site.name} (DTS), Karachi: Microsoft D365 CRM, SharePoint Online, AI chatbots, web, mobile and custom software development since ${site.founded}.`,
    bodyClass: 'is-home',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      alternateName: site.short,
      url: site.url,
      logo: `${site.url}/images/logo.png`,
      foundingDate: String(site.founded),
      email: site.email,
      telephone: site.phone,
      address: { '@type': 'PostalAddress', streetAddress: site.address.line1, addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
      sameAs: Object.values(site.social),
    }],
    body,
  });
};
