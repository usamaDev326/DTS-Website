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
  my: ['Malaysia', '<rect width="30" height="20" fill="#fff"/>' + Array.from({ length: 7 }, (_, i) => `<rect y="${(i * 40 / 14).toFixed(2)}" width="30" height="1.43" fill="#CC0001"/>`).join('') + '<rect width="15" height="11.43" fill="#010066"/><circle cx="6.3" cy="5.72" r="3.9" fill="#FC0"/><circle cx="7.4" cy="5.72" r="3.2" fill="#010066"/><polygon points="11.60,3.02 11.86,4.60 12.77,3.29 12.32,4.82 13.71,4.04 12.64,5.22 14.23,5.12 12.75,5.72 14.23,6.32 12.64,6.22 13.71,7.40 12.32,6.62 12.77,8.15 11.86,6.84 11.60,8.42 11.34,6.84 10.43,8.15 10.88,6.62 9.49,7.40 10.56,6.22 8.97,6.32 10.45,5.72 8.97,5.12 10.56,5.22 9.49,4.04 10.88,4.82 10.43,3.29 11.34,4.60" fill="#FC0"/>'],
  gb: ['United Kingdom', '<rect width="30" height="20" fill="#012169"/><path d="M0,0 30,20M30,0 0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 30,20M30,0 0,20" stroke="#C8102E" stroke-width="1.5"/><path d="M15,0V20M0,10H30" stroke="#fff" stroke-width="6"/><path d="M15,0V20M0,10H30" stroke="#C8102E" stroke-width="3.6"/>'],
  au: ['Australia', '<rect width="30" height="20" fill="#012169"/><path d="M0,0 15,10M15,0 0,10" stroke="#fff" stroke-width="2"/><path d="M0,0 15,10M15,0 0,10" stroke="#E4002B" stroke-width=".8"/><path d="M7.5,0V10M0,5H15" stroke="#fff" stroke-width="3"/><path d="M7.5,0V10M0,5H15" stroke="#E4002B" stroke-width="1.6"/><circle cx="7.5" cy="15" r="1.7" fill="#fff"/><circle cx="22.5" cy="4" r=".9" fill="#fff"/><circle cx="19" cy="9" r=".9" fill="#fff"/><circle cx="25.5" cy="8" r=".9" fill="#fff"/><circle cx="22.5" cy="16" r="1" fill="#fff"/>'],
};
const flag = cc => `<svg class="o-flag" viewBox="0 0 30 20" width="24" height="16" role="img" aria-label="${FLAGS[cc][0]}"><title>${FLAGS[cc][0]}</title>${FLAGS[cc][1]}</svg>`;
const client = (name, cc) => `<span class="o-client">${name}<svg class="o-flag" viewBox="0 0 30 20" width="18" height="12" role="img" aria-label="${FLAGS[cc][0]}">${FLAGS[cc][1]}</svg></span>`;

const products = require('../data/products');
const { badge, ic } = require('../partials/product-badge');
const visuals = require('../partials/visuals');
const LOGO_BG = { 'master-changan-motors-mobile-app': '#c3d1e8', 'maa-international-digital-platform': '#cce3bf', 'mazaya-holding-sharepoint-procurement': '#c8cfe8' };
// Industries we have worked in, with client names from our case studies and client list
const INDUSTRIES = [
  ['truck', 'Automotive', ['Changan Pakistan', 'MyWheels.pk', 'Pakistan Automobile'], 'Our own DeepDMS runs dealer networks'],
  ['heart', 'Healthcare & Pharma', ['Uniferoz Pharma', 'Jamjoom Medical Solutions'], 'Our own eQualitySphere covers GMP quality'],
  ['wrench', 'Manufacturing & Industry', ['Lucky Cement', 'ENSOL Engineering', 'Enar Petrotech', 'MachinoWeb']],
  ['users', 'Non-Profit', ['MAA International', 'Permaculture Research Institute', 'Zaytuna Farm']],
  ['layers', 'Real Estate & Investment', ['Mazaya Holding', 'HENX Investment']],
  ['cap', 'Education', ['Textile Institute of Pakistan', 'Islamic Scholars Academy']],
  ['briefcase', 'Trade Bodies & Services', ['Karachi Chamber of Commerce & Industry', 'Abu-Ghazaleh IP', 'KH International']],
  ['server', 'Technology', ['OverIP', 'NexGen Technologies']],
];
const TINT_ORDER = ['blue', 'teal', 'amber', 'violet', 'rose', 'sky', 'teal', 'blue'];
// Technologies: [name, logo file in images/tech/ (Simple Icons, CC0) or null, colour for our own letter mark, letters]
// Microsoft does not allow its product icons on marketing sites, so those get our own letter marks.
const TECH = [
  ['Microsoft', [['Dynamics 365 CRM', null, '#0b53ce', 'D365'], ['Power Apps', null, '#742774', 'PA'], ['Power Automate', null, '#0066ff', 'AU'], ['Power Pages', null, '#6b3fc4', 'PP'], ['Power BI', null, '#b7791f', 'BI'], ['SharePoint Online', null, '#038387', 'SP'], ['Microsoft Teams', null, '#5059c9', 'T']]],
  ['Mobile', [['React Native', 'react'], ['Flutter', 'flutter'], ['Android', 'android'], ['iOS', 'apple'], ['Swift', 'swift'], ['Kotlin', 'kotlin']]],
  ['Web & backend', [['React.js', 'react'], ['.NET Core', 'dotnet'], ['Laravel', 'laravel'], ['PHP', 'php'], ['Kentico', 'kentico'], ['Next.js', 'nextdotjs'], ['Node.js', 'nodedotjs'], ['REST APIs', null, '#1a66c9', 'API']]],
  ['Data & AI', [['SQL Server', null, '#cc2927', 'SQL'], ['MySQL', 'mysql'], ['Python', 'python'], ['BERT · Hugging Face', 'huggingface'], ['Pinecone', null, '#1c1c1c', 'PC']]],
];
const techTile = ([name, logo, col, abbr]) => `<div class="tk-tile"><span class="tk-mark">${logo
  ? `<img src="images/tech/${logo}.svg" alt="" width="28" height="28" loading="lazy">`
  : `<b style="--c:${col}"${abbr.length > 3 ? ' class="sm"' : ''}>${abbr}</b>`}</span><span>${name}</span></div>`;
const CORE = [['users', 'Dynamics 365 CRM'], ['sliders', 'Power Platform'], ['file', 'SharePoint'], ['layout', 'Web apps'], ['phone', 'Mobile apps'], ['chat', 'AI chatbots']];
const FOUNDER_CLIENTS = [['MAA International', 'au'], ['Lucky Cement', 'pk'], ['Changan Pakistan', 'pk'], ['Karachi Chamber of Commerce & Industry', 'pk'], ['NexGen Technologies', 'ae'], ['Jamjoom Medical Solutions', 'sa'], ['Mazaya Holding', 'kw'], ['Abu-Ghazaleh Intellectual Property', 'jo']];
const CASE_CC = { 'master-changan-motors-mobile-app': 'pk', 'maa-international-digital-platform': 'au', 'mazaya-holding-sharepoint-procurement': 'kw' };
const SV_VIS = { 'dynamics-365': 'crm', sharepoint: 'sharepoint', 'ai-chatbots': 'chat', 'web-development': 'app', 'mobile-app-development': 'app', 'software-development': 'software' };

module.exports = function home(ctx) {
  const years = `${site.experienceYears}+`;
  const featured = caseStudies.filter(c => c.featured).slice(0, 3);

  const productCard = p => `<a class="pr-card" href="${href(ctx, `products/${p.slug}/`)}">
        <div class="pr-top">${badge(ctx, p, 'md')}<div><h3>${p.name}</h3><span>${p.category}</span></div></div>
        <p>${p.short}</p>
        <span class="s-link">View product ${icons.arrow(12)}</span>
      </a>`;

  const body = `<section id="home">
  <div class="hs" id="heroSlider" aria-roledescription="carousel" aria-label="DTS highlights">
    <div class="hs-track">

      <div class="hs-slide is-on" role="group" aria-roledescription="slide" aria-label="1 of 4">
        <img class="hs-bg" src="images/hero/office-night-1920.webp" srcset="images/hero/office-night-960.webp 960w, images/hero/office-night-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="1080" decoding="async" fetchpriority="high" style="object-position:70% 50%">
        <div class="wrap hs-inner">
          <div class="hx-text">
            <p class="hx-kicker">Software company · Karachi, Pakistan · Since ${site.founded}</p>
            <h1 class="hx-h">Technology that moves business <span>forward</span></h1>
            <p class="hx-sub">${site.name} delivers Microsoft D365 CRM, SharePoint, AI chatbots, web and mobile apps and custom software, built with ${years} years of hands-on experience.</p>
            <div class="hx-acts">
              <a href="#services" class="btn-p">Our Services ${icons.arrow()}</a>
              <a href="${href(ctx, 'contact/')}" class="btn-s">Talk to Us</a>
            </div>
            <dl class="hx-stats">
              <div><dt>${years}</dt><dd>Years in IT</dd></div>
              <div><dt>200+</dt><dd>Projects delivered</dd></div>
              <div><dt>20+</dt><dd>Clients</dd></div>
              <div><dt>${products.length}</dt><dd>Own products</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <div class="hs-slide" role="group" aria-roledescription="slide" aria-label="2 of 4">
        <img class="hs-bg" src="images/hero/dynamics-1920.webp" srcset="images/hero/dynamics-960.webp 960w, images/hero/dynamics-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="1368" decoding="async" loading="lazy" style="object-position:60% 50%">
        <div class="wrap hs-inner">
          <div class="hx-text">
            <p class="hx-kicker">Microsoft Dynamics 365 &amp; Power Platform</p>
            <h2 class="hx-h">Your Dynamics 365 team, <span>ready when you are</span></h2>
            <p class="hx-sub">CRM setup, Power Apps, Power Automate and Power Pages, delivered and supported by a dedicated offshore team in Karachi.</p>
            <div class="hx-acts">
              <a href="${href(ctx, 'services/dynamics-365/')}" class="btn-p">Dynamics 365 services ${icons.arrow()}</a>
              <a href="${href(ctx, 'contact/')}" class="btn-s">Talk to Us</a>
            </div>
          </div>
        </div>
      </div>

      <div class="hs-slide" role="group" aria-roledescription="slide" aria-label="3 of 4">
        <img class="hs-bg" src="images/hero/chat-1920.webp" srcset="images/hero/chat-960.webp 960w, images/hero/chat-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="1280" decoding="async" loading="lazy" style="object-position:70% 50%">
        <div class="wrap hs-inner">
          <div class="hx-text">
            <p class="hx-kicker">AI Chatbots &amp; Automation</p>
            <h2 class="hx-h">AI assistants that answer your customers, <span>day and night</span></h2>
            <p class="hx-sub">Chatbots for your website, WhatsApp and apps, trained on your own content and connected to the systems you already use.</p>
            <div class="hx-acts">
              <a href="${href(ctx, 'services/ai-chatbots/')}" class="btn-p">AI chatbot services ${icons.arrow()}</a>
              <a href="${href(ctx, 'contact/')}" class="btn-s">Talk to Us</a>
            </div>
          </div>
        </div>
      </div>

      <div class="hs-slide" role="group" aria-roledescription="slide" aria-label="4 of 4">
        <img class="hs-bg" src="images/hero/dev-1920.webp" srcset="images/hero/dev-960.webp 960w, images/hero/dev-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="1280" decoding="async" loading="lazy" style="object-position:65% 50%">
        <div class="wrap hs-inner">
          <div class="hx-text">
            <p class="hx-kicker">Web &amp; Mobile App Development</p>
            <h2 class="hx-h">Web and mobile apps <span>people enjoy using</span></h2>
            <p class="hx-sub">iOS, Android and web applications designed around your users, from the first idea to the app stores and beyond.</p>
            <div class="hx-acts">
              <a href="${href(ctx, 'services/mobile-app-development/')}" class="btn-p">App development ${icons.arrow()}</a>
              <a href="${href(ctx, 'services/web-development/')}" class="btn-s">Web development</a>
            </div>
          </div>
        </div>
      </div>

    </div>

    <div class="wrap hs-nav">
      <div class="hs-tabs" role="tablist" aria-label="Choose a slide">
        <button type="button" role="tab" class="is-on" aria-selected="true"><span>DTS</span><i></i></button>
        <button type="button" role="tab" aria-selected="false"><span>Dynamics 365</span><i></i></button>
        <button type="button" role="tab" aria-selected="false"><span>AI Chatbots</span><i></i></button>
        <button type="button" role="tab" aria-selected="false"><span>Web &amp; Mobile</span><i></i></button>
      </div>
      <div class="hs-arrows">
        <button type="button" class="hs-prev" aria-label="Previous slide">${icons.arrowLeft(16)}</button>
        <button type="button" class="hs-next" aria-label="Next slide">${icons.arrow(16)}</button>
      </div>
    </div>
  </div>
  <div class="hx-trust">
    <div class="wrap">
      <b>Platforms we work with</b>
      <span>Microsoft Dynamics 365 CRM</span>
      <span>Power Platform</span>
      <span>SharePoint Online</span>
      <span>Azure &amp; Microsoft 365</span>
      <span>AI Assistants &amp; Chatbots</span>
      <span>iOS &amp; Android</span>
    </div>
  </div>
</section>

<section id="clients" class="sx-white cl-sec">
  <div class="wrap">
    <div class="cl-top">
      <div><div class="tag">Our Clients</div><h2>Trusted by organisations in Pakistan, the Gulf and beyond</h2></div>
      <p class="body-text">From national enterprises to international organisations, our clients rely on us to deliver.</p>
    </div>
  </div>
  <div class="cl-panel">
    <div class="cl-scroll"><div class="cl-track" id="clTrack"></div></div>
    <div class="cl-scroll"><div class="cl-track rev" id="clTrack2"></div></div>
  </div>
</section>

<section id="about" class="sx-grey">
  <div class="wrap pad">
    <div class="bn">
      <div class="bn-box bn-main">
        <div class="tag">About DTS</div>
        <h2>Delivering IT solutions since ${site.founded}</h2>
        <p class="body-text">${site.name} is a privately-owned technology company based in Karachi, Pakistan. Founded in ${site.founded}, we have grown into a trusted partner for businesses across multiple sectors, from national enterprises to international organizations.</p>
        <p class="body-text">We bring deep hands-on expertise in Microsoft D365 CRM, SharePoint, web applications, mobile apps, enterprise software and AI-powered solutions. Our team of engineers, designers, and analysts treats quality and punctuality as core values, delivering every project with precision and professionalism.</p>
      </div>
      <div class="bn-box bn-blue">
        <small>Founded</small>
        <b>${site.founded}</b>
        <span>Karachi, Pakistan</span>
      </div>
      <div class="bn-box bn-flags">
        <small>Clients in 8 countries</small>
        <div class="bn-flag-row">${['pk', 'ae', 'sa', 'kw', 'jo', 'my', 'gb', 'au'].map(c => flag(c)).join('')}</div>
        <span>Pakistan, UAE, Saudi Arabia, Kuwait, Jordan, Malaysia, UK, Australia</span>
      </div>
      <div class="bn-box bn-pseb">
        <img src="images/pseb.png" alt="PSEB" width="40" height="40">
        <small>Registered with</small>
        <b>Pakistan Software Export Board</b>
        <span>Reg No ${site.pseb}</span>
      </div>
      <div class="bn-box bn-core">
        <small>Core work</small>
        <div class="bn-chips">${CORE.map(([i, t]) => `<span><i>${ic(i, 14)}</i>${t}</span>`).join('')}</div>
      </div>
      <div class="bn-box bn-mv bn-mission"><div class="mv-art" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="r3" cx="60" cy="60" r="46"/><circle class="r2" cx="60" cy="60" r="31"/><circle class="r1" cx="60" cy="60" r="16"/><circle class="dot" cx="60" cy="60" r="5"/><g class="arrow"><line x1="60" y1="60" x2="104" y2="16"/><path d="M104 16l-13 2 11 11z"/></g></svg></div><div><small>Mission</small><p>To empower businesses with innovative, reliable, and cost-effective IT solutions that drive real, measurable growth.</p></div></div>
      <div class="bn-box bn-mv bn-vision"><div class="mv-art" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="ring" cx="60" cy="60" r="44"/><g class="ticks"><line x1="60" y1="20" x2="60" y2="27"/><line x1="100" y1="60" x2="93" y2="60"/><line x1="60" y1="100" x2="60" y2="93"/><line x1="20" y1="60" x2="27" y2="60"/></g><text x="60" y="15" class="n">N</text><g class="needle"><path class="nn" d="M60 30l8 30h-16z"/><path class="ns" d="M60 90l-8-30h16z"/></g><circle class="hub" cx="60" cy="60" r="5"/></svg></div><div><small>Vision</small><p>To be Pakistan's most trusted digital partner, renowned for excellence, innovation, and lasting client relationships.</p></div></div>
    </div>

    <div class="owner-section ld">
      <div class="owner-grid">
        <div class="owner-avatar"><img src="images/zargham-avatar.png" alt="Zargham Ullah Khan" width="110" height="110" loading="lazy"></div>
        <div class="owner-id">
          <div class="owner-name">Zargham Ullah Khan</div>
          <div class="owner-title">Founder &amp; CEO · ${site.name}</div>
        </div>
        <div class="owner-body">
          <p class="owner-bio">
            Zargham Ullah Khan is a seasoned technology entrepreneur and the visionary behind ${site.name}. With over 30 years of experience in the IT industry spanning software engineering, enterprise systems and digital transformation, Zargham founded DTS in ${site.founded} and has led it from a startup to one of Pakistan's respected IT firms.
          </p>
          <p class="owner-bio">
            His international exposure spans collaborations with clients and technology partners across the Middle East, South Asia, and beyond, including organizations in Saudi Arabia, the UAE, Jordan, Malaysia, the United Kingdom, and Australia. He has steered projects for marquee clients, among others:
          </p>
          <ul class="o-clients">${FOUNDER_CLIENTS.map(([n, cc]) => `<li>${flag(cc)}<span>${n}</span></li>`).join('')}</ul>
          <p class="owner-bio">A firm believer in delivering value through technology, Zargham has built a team culture rooted in precision, accountability, and client-first thinking.</p>
        </div>
      </div>
    </div>

  </div>
</section>

<section id="inside" class="sx-white">
  <div class="wrap pad">
    <div class="vd">
      <div class="vd-text">
        <div class="tag">How We Work</div>
        <h2>How we work with our clients</h2>
        <p class="body-text">Small, focused teams that stay with your project from the first workshop to go-live and beyond. You talk to the people who build your software, not a call center.</p>
        <ul class="vd-points">
          <li><b>Workshops first</b><span>We map your process before writing any code.</span></li>
          <li><b>Demos every sprint</b><span>You see working software every two weeks.</span></li>
          <li><b>Support after launch</b><span>The same team keeps your system running.</span></li>
        </ul>
      </div>
      <div class="vd-media">
        <video class="vd-video" muted loop playsinline preload="none" poster="images/video/team-coding-poster.webp" data-src="images/video/team-coding.mp4" aria-label="A software team reviewing code together"></video>
        <button type="button" class="vd-toggle" aria-label="Pause video"><span class="i-pause"></span></button>
      </div>
    </div>
  </div>
</section>

<section id="services" class="sx-grey">
  <div class="wrap pad">
    <div class="sx-head sx-split">
      <div><div class="tag">What We Do</div><h2>Services built around how your business works</h2></div>
      <p class="body-text">From concept to deployment, we build the software and platforms businesses run on, and stay on to support them.</p>
    </div>
    <div class="sv" id="svTabs">
      <div class="sv-list" role="tablist" aria-label="Services" aria-orientation="vertical">
        ${services.map((sv, i) => `<button type="button" role="tab" class="sv-tab${i ? '' : ' is-on'}" aria-selected="${!i}" id="svt-${i}" aria-controls="svp-${i}"><span class="sv-n">${String(i + 1).padStart(2, '0')}</span><span class="sv-t">${sv.title}</span>${icons.arrow(14)}</button>`).join('\n        ')}
      </div>
      <div class="sv-panels">
        ${services.map((sv, i) => `<div class="sv-panel${i ? '' : ' is-on'}" role="tabpanel" id="svp-${i}" aria-labelledby="svt-${i}">
          <div class="sv-info">
            <div class="s-icon">${sv.icon(sv.color)}</div>
            <h3>${sv.title}</h3>
            <p>${sv.card}</p>
            <ul class="sv-feats">${(sv.features || []).slice(0, 4).map(([t]) => `<li>${icons.check(14, 'currentColor')}${t}</li>`).join('')}</ul>
            <a class="btn-p" href="${href(ctx, `services/${sv.slug}/`)}">Explore service ${icons.arrow()}</a>
          </div>
          <div class="sv-vis vz-stage">${visuals[SV_VIS[sv.slug]] || ''}</div>
        </div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section id="products" class="sx-white">
  <div class="wrap pad">
    <div class="sx-head">
      <div class="tag">Our Products</div>
      <h2>Software we build and own</h2>
      <p class="body-text">Alongside client projects, we develop our own platforms for regulated and industry-specific work.</p>
    </div>
    <div class="pg">
      ${products.map(p => `<article class="pg-card pg-${p.slug}">
        <div class="pg-top">${p.cardLogo ? `<a class="pg-logo" href="${p.cardLogoHref}" target="_blank" rel="noopener" title="Visit DTS Autosoft"><img src="${ctx.root}${p.cardLogo}" alt="DTS Autosoft, makers of ${p.name}" width="300" height="166" loading="lazy"></a>` : badge(ctx, p, 'lg')}<span class="pg-cat">${p.category}</span></div>
        <h3>${p.name}</h3>
        <p>${p.short}</p>
        <div class="pg-tags">${(p.tags || []).map(t => `<span>${t}</span>`).join('')}</div>
        <a class="pg-link" href="${href(ctx, `products/${p.slug}/`)}" aria-label="View ${p.name}">View product <i>${icons.arrow(14)}</i></a>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section id="case-studies" class="sx-grey sx-tint">
  <div class="wrap pad">
    <div class="sx-head sx-head-row">
      <div>
        <div class="tag">Case Studies</div>
        <h2>Recent work</h2>
        <p class="body-text">How we've helped automotive brands, humanitarian organizations and enterprises build the apps and platforms they run on.</p>
      </div>
      <a href="${href(ctx, 'case-studies/')}" class="btn-s">All case studies ${icons.arrow()}</a>
    </div>
    <div class="wk">
      ${featured.map((c, i) => `<a class="wk-card wk-${c.slug.split('-')[0]}${i ? '' : ' wk-big'}" href="${href(ctx, `case-studies/${c.slug}/`)}">
        <div class="wk-logo"${LOGO_BG[c.slug] ? ` style="--lg:${LOGO_BG[c.slug]}"` : ''}>${c.logo ? `<img src="${c.logo}" alt="${c.client} logo" loading="lazy">` : `<b>${c.client}</b>`}</div>
        <div class="wk-body">
          <div class="wk-meta"><span>${c.client}</span>${CASE_CC[c.slug] ? flag(CASE_CC[c.slug]) : ''}<span>${c.industry}</span></div>
          <h3>${c.title.replace(new RegExp(`\\s+for\\s+${c.client}$`), '')}</h3>
          ${i ? '' : `<p>${c.summary}</p>`}
          <div class="chips">${c.services.map(x => services.find(o => o.slug === x)).filter(Boolean).map(o => `<span class="chip">${o.name}</span>`).join('')}</div>
          <span class="wk-go">Read case study <i>${icons.arrow(14)}</i></span>
        </div>
      </a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="px-band" aria-label="Start a project">
  <img class="px-img" src="images/hero/dev-1920.webp" srcset="images/hero/dev-960.webp 960w, images/hero/dev-1920.webp 1920w" sizes="100vw" alt="" width="1920" height="1280" decoding="async" loading="lazy">
  <div class="wrap px-inner">
    <div class="px-text">
      <div class="tag">Let's talk</div>
      <h2>Have a project in mind?</h2>
      <p>Tell us what you need. The ${site.name} team will get back to you within 24 hours.</p>
    </div>
    <div class="px-acts">
      <a href="#contact" class="btn-p">Start a project ${icons.arrow()}</a>
      <a href="${site.phoneHref}" class="btn-s">${icons.phone(15, 'currentColor')} ${site.phone}</a>
    </div>
  </div>
</section>

<section id="industries" class="sx-grey">
  <div class="wrap pad">
    <div class="sx-head sx-split">
      <div><div class="tag">Industries</div><h2>Where our software is at work</h2></div>
      <p class="body-text">We have built for car makers and dealers, pharma companies, manufacturers, non-profits and trade bodies. A few of the organisations in each:</p>
    </div>
    <div class="ind">
      ${INDUSTRIES.map(([icon, name, who, note], i) => `<div class="ind-card tc-${TINT_ORDER[i % TINT_ORDER.length]}">
        <span class="ind-ic">${ic(icon, 20)}</span>
        <h3>${name}</h3>
        <p>${who.join(' · ')}</p>
        ${note ? `<small>${note}</small>` : ''}
      </div>`).join('\n      ')}
    </div>

    <div class="tk">
      <h3 class="tk-title">Technologies we work with</h3>
      <div class="tk-grid">
        ${TECH.map(([group, items]) => `<div class="tk-col"><small>${group}</small><div class="tk-tiles">${items.map(techTile).join('')}</div></div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

${contactSection(ctx, { source: 'Home' })}`;

  return layout(ctx, {
    title: `${site.name} | IT & Software Solutions Pakistan`,
    description: `${site.name} (DTS), Karachi: Microsoft D365 CRM, SharePoint Online, AI chatbots, web, mobile and custom software development since ${site.founded}.`,
    bodyClass: 'is-home v2',
    ogAlt: `${site.name}: technology that moves business forward`,
    keywords: ['software company Pakistan', 'IT company Karachi', ...services.map(s => s.name), ...products.map(p => p.name), ...INDUSTRIES.map(x => `${x[1]} software`), site.name, 'DTS'],
    preload: '<link rel="preload" as="image" href="images/hero/office-night-1920.webp" imagesrcset="images/hero/office-night-960.webp 960w, images/hero/office-night-1920.webp 1920w" imagesizes="100vw" fetchpriority="high">',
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
