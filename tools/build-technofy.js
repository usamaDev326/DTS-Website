// Technofy-based static site generator for the DTS website.
// Run:  node tools/build-technofy.js
//
// Renders our real business content (data/site-data.js) through the
// Technofy template's own component library (assets/css, assets/js) —
// see assets/css/brand-override.css for the (color-only) brand pass.
// Regenerates: index.html, about.html, services/*.html, case-studies/*.html,
// contact.html, privacy-policy.html, terms-of-service.html.

const fs = require('fs');
const path = require('path');
const { SERVICES, CASE_STUDIES, MORE_ENGAGEMENTS } = require('../data/site-data.js');

const ROOT = path.join(__dirname, '..');
const SITE_URL = 'https://dtspk.com';

const SVC_ICON = {
  'web-development': 'fa-solid fa-globe',
  'software-development': 'fa-solid fa-code',
  'mobile-app-development': 'fa-solid fa-mobile-screen-button',
  'it-infrastructure': 'fa-solid fa-server',
  'time-attendance': 'fa-solid fa-clock',
  'ai-chatbot-development': 'fa-solid fa-robot',
};

const ARROW_FIG = (base) => `<figure class="mb-0"><img src="${base}assets/images/button-arrow.png" alt="" class="img-fluid"></figure>`;

// Shorter labels for the footer's "Our Services" list — the column is
// narrow, and the full service titles ("Web Design & Development") wrap
// awkwardly there even at a widened column width.
const FOOTER_SVC_LABEL = {
  'web-development': 'Web Development',
  'software-development': 'Software Development',
  'mobile-app-development': 'Mobile Apps',
  'it-infrastructure': 'IT Infrastructure',
  'time-attendance': 'Time & Attendance',
  'ai-chatbot-development': 'AI Chatbots',
};

// ---------------------------------------------------------------------------
// HEAD / NAV / FOOTER / SHARED BLOCKS
// ---------------------------------------------------------------------------

function headHTML({ base, title, description, pagePath }) {
  const canonical = `${SITE_URL}/${pagePath}`;
  return `<title>${title}</title>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">
<meta charset="utf-8">
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${SITE_URL}/images/logo.png">
<meta property="og:url" content="${canonical}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/png" sizes="32x32" href="${base}images/logo.png">
<link rel="shortcut icon" href="${base}images/logo.png">
<link href="${base}assets/bootstrap/bootstrap.min.css" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.1/css/all.min.css">
<link href="${base}assets/css/style.css" rel="stylesheet" type="text/css">
<link href="${base}assets/css/custom-style.css" rel="stylesheet" type="text/css">
<link href="${base}assets/css/special-classes.css" rel="stylesheet" type="text/css">
<link href="${base}assets/css/responsive.css" rel="stylesheet" type="text/css">
<link rel="stylesheet" href="${base}assets/css/owl.carousel.min.css">
<link rel="stylesheet" href="${base}assets/css/owl.theme.default.min.css">
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<link href="${base}assets/css/brand-override.css" rel="stylesheet" type="text/css">`;
}

function navHTML({ base, active }) {
  const isTop = (id) => (active === id ? ' active' : '');
  return `<nav class="navbar navbar-expand-lg navbar-light">
    <a class="navbar-brand" href="${base}index.html">
        <figure class="mb-0 banner-logo"><img src="${base}assets/images/logo.png" alt="Dynamics Technology Systems" class="img-fluid"></figure>
        <div class="brand-wordmark">
            <strong>Dynamics Technology Systems</strong>
        </div>
    </a>
    <button class="navbar-toggler collapsed" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
        <span class="navbar-toggler-icon"></span>
        <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav">
            <li class="nav-item${isTop('home')}"><a class="nav-link" href="${base}index.html">Home</a></li>
            <li class="nav-item${isTop('about')}"><a class="nav-link" href="${base}about.html">About</a></li>
            <li class="nav-space nav-item dropdown${isTop('services')}">
                <a class="nav-link dropdown-toggle dropdown-color navbar-text-color" href="${base}services/index.html" id="navbarDropdownMenu" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"> Services </a>
                <div class="dropdown-menu drop-down-content">
                    <ul class="list-unstyled drop-down-pages">
                        ${SERVICES.map(s => `<li class="nav-item"><a class="dropdown-item nav-link" href="${base}services/${s.slug}.html">${s.title}</a></li>`).join('\n                        ')}
                    </ul>
                </div>
            </li>
            <li class="nav-space nav-item${isTop('case-studies')}">
                <a class="nav-link" href="${base}case-studies/index.html">Case Studies</a>
            </li>
            <li class="nav-space nav-item${isTop('contact')}">
                <a class="nav-link" href="${base}contact.html">Contact</a>
            </li>
        </ul>
        <div class="last_list">
            <figure class="nav-phoneimage mb-0"><img class="img-fluid" src="${base}assets/images/nav-phoneimage.png" alt=""></figure>
            <div class="content">
                <p class="text-size-18 text-white">Call Anytime:</p>
                <a class="text-decoration-none last_list_atag" href="tel:+923333123428">+92 333 3123428</a>
            </div>
        </div>
    </div>
</nav>`;
}

function subBanner({ base, num, title, crumb, tagline, active }) {
  const cls = num ? ` sub-banner${num}` : '';
  return `<div class="sub-banner${cls}">
    <figure class="sub-bannerleftlayer mb-0">
        <img src="${base}assets/images/sub-bannerleftlayer.png" alt="" class="img-fluid">
    </figure>
    <header class="header">
        <div class="main-header">
            <div class="container-fluid">
                ${navHTML({ base, active: active || null })}
            </div>
        </div>
    </header>
    <section class="banner-section">
        <div class="container">
            <div class="row">
                <div class="col-lg-12 col-md-12 col-sm-12 col-12">
                    <div class="banner_content" data-aos="fade-up">
                        <figure class="service-rightcircle mb-0">
                            <img src="${base}assets/images/service-rightcircle.png" alt="" class="img-fluid">
                        </figure>
                        <h1 class="text-white">${title}</h1>
                        <p>${tagline}</p>
                        <div class="box">
                            <span class="mb-0"><a href="${base}index.html" style="color:inherit">Home</a></span>
                            <figure class="mb-0 arrow"><img src="${base}assets/images/button-arrow.png" alt="" class="img-fluid"></figure>
                            <span class="mb-0 box_span">${crumb}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <figure class="banner-circleright mb-0">
        <img src="${base}assets/images/banner-circleright.png" class="img-fluid" alt="">
    </figure>
    <figure class="sub-bannerrightlayer mb-0">
        <img src="${base}assets/images/sub-bannerrightlayer.png" alt="" class="img-fluid">
    </figure>
</div>`;
}

function consultationCta({ base, eyebrow, title, text, primaryLabel, primaryHref }) {
  return `<section class="consultation-section">
    <div class="container">
        <div class="row">
            <div class="col-lg-7 col-md-7 col-sm-12 col-12">
                <div class="consultation_content" data-aos="fade-right">
                    <h6>${eyebrow}</h6>
                    <h2 class="text-white">${title}</h2>
                    <p class="mb-0">${text}</p>
                </div>
            </div>
            <div class="col-lg-5 col-md-5 col-sm-12 col-12">
                <div class="consultation_wrapper">
                    <figure class="service-rightcircle mb-0">
                        <img src="${base}assets/images/service-rightcircle.png" alt="" class="img-fluid">
                    </figure>
                    <a class="get_started button1 text-white text-decoration-none" href="${primaryHref}">${primaryLabel} ${ARROW_FIG(base)}</a>
                    <a class="get_started button2 text-white text-decoration-none" href="${base}contact.html">Contact Us ${ARROW_FIG(base)}</a>
                </div>
            </div>
        </div>
    </div>
</section>`;
}

function achievementBlock({ base, sectionClass = 'achievement-section', wrapperClass = 'achievement_wrapper' }) {
  const items = [
    { icon: 'achievement-clienticon.png', val: '20', suffix: '+', label: 'Global Clients', cls: 'box1', iconCls: 'icon' },
    { icon: 'achievement-projecticon.png', val: '200', suffix: '+', label: 'Projects Delivered', cls: 'box2', iconCls: 'icon1' },
    { icon: 'achievement-teamicon.png', val: '11', suffix: '+', label: 'Team Experts', cls: 'box3', iconCls: 'icon' },
    { icon: 'achievement-awardicon.png', val: '12', suffix: '+', label: 'Years of Excellence', cls: 'box4', iconCls: 'icon1' },
  ];
  return `<div class="${wrapperClass}">
        <div class="row">
            <figure class="offer-circleimage mb-0">
                <img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid">
            </figure>
            ${items.map(it => `<div class="col-lg-3 col-md-3 col-sm-6 col-6">
                <div class="achievement-box ${it.cls}">
                    <figure class="${it.iconCls} achievement-icon">
                        <img src="${base}assets/images/${it.icon}" alt="" class="img-fluid">
                    </figure>
                    <div class="wrapper">
                        <div class="number">
                            <h3 class="value counter">${it.val}</h3>
                            <span class="plus">${it.suffix}</span>
                        </div>
                        <p class="text text-size-18 mb-0">${it.label}</p>
                    </div>
                </div>
            </div>`).join('\n            ')}
        </div>
    </div>`;
}

function contactSection({ base, withMap, compact }) {
  const mapBlock = withMap ? `
<div class="contact_map_section">
    <div class="row">
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <iframe src="https://maps.google.com/maps?q=C-222%2C%201st%20Floor%20Block%206%2C%20Gulshan-e-Iqbal%2C%20Karachi%2C%20Sindh%2C%20Pakistan&output=embed"
            width="1920" height="450" style="border:0;" allowfullscreen="" loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
    </div>
</div>` : '';
  return `<section class="contact-section${compact ? ' contact-section-compact' : ''}">
    <figure class="offer-toplayer mb-0">
        <img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid">
    </figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-5 col-md-12 col-sm-12 col-12">
                <div class="contact_content" data-aos="fade-right">
                    <h6>Contact Info</h6>
                    <h2>Get in Touch</h2>
                    <div class="contact-box">
                        <div class="box-image">
                            <figure class="contact-location">
                                <img src="${base}assets/images/contact-location.png" alt="" class="img-fluid">
                            </figure>
                        </div>
                        <div class="box-content">
                            <h4>Location:</h4>
                            <p class="text">C-222, 1st Floor, Block 6, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan</p>
                        </div>
                    </div>
                    <div class="contact-box">
                        <div class="box-image">
                            <figure class="contact-email">
                                <img src="${base}assets/images/contact-email.png" alt="" class="img-fluid">
                            </figure>
                        </div>
                        <div class="box-content">
                            <h4 class="heading">Email:</h4>
                            <p><a href="mailto:info@dtspk.com" class="mb-0 text-decoration-none">info@dtspk.com</a></p>
                        </div>
                    </div>
                    <div class="contact-box box-mb">
                        <div class="box-image">
                            <figure class="contact-phone">
                                <img src="${base}assets/images/contact-phone.png" alt="" class="img-fluid">
                            </figure>
                        </div>
                        <div class="box-content">
                            <h4 class="heading">Phone:</h4>
                            <p><a href="tel:+923333123428" class="mb-0 text-decoration-none text">+92 333 3123428</a></p>
                            <p class="mb-0"><span class="pseb-badge">PSEB Reg: Z-25-6968/22</span></p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-7 col-md-12 col-sm-12 col-12">
                <div class="need-section">
                    <figure class="offer-circleimage mb-0">
                        <img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid">
                    </figure>
                    <div class="need_content">
                        <h6 class="text-white">Write to us</h6>
                        <h2 class="text-white">Send us a Message</h2>
                        <form id="dtsContactForm" onsubmit="return false">
                            <div class="row">
                                <div class="col-12">
                                    <div class="form-group mb-0">
                                        <input type="text" class="form_style" placeholder="Your Name:" id="cf-name">
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="form-group mb-0">
                                        <input type="email" class="form_style" placeholder="Your Email:" id="cf-email">
                                    </div>
                                </div>
                                <div class="col-lg-12">
                                    <div class="form-group mb-0">
                                        <textarea class="form_style" placeholder="Message" rows="3" id="cf-message"></textarea>
                                    </div>
                                </div>
                            </div>
                            <div class="manage-button text-center">
                                <button type="button" onclick="sendDtsForm()" class="send_now text-white text-decoration-none">Send Now
                                    <i class="circle fa-thin fa-arrow-right"></i>
                                </button>
                            </div>
                            <p class="text-white text-size-18 mb-0" id="cf-status" style="margin-top:14px"></p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0">
        <img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid">
    </figure>
</section>${mapBlock}`;
}

function footerHTML({ base }) {
  return `<section class="footer-section">
    <div class="container">
        <figure class="mb-0 about-leftcircle">
            <img src="${base}assets/images/about-rightcircle.png" alt="" class="img-fluid">
        </figure>
        <div class="middle-portion">
            <div class="row">
                <div class="col-lg-3 col-md-5 col-sm-6 col-12">
                    <div class="first-column">
                        <a href="${base}index.html">
                            <figure class="footer-logo">
                                <img src="${base}assets/images/logo.png" class="img-fluid" alt="Dynamics Technology Systems">
                                <div class="brand-wordmark"><strong>Dynamics Technology Systems</strong></div>
                            </figure>
                        </a>
                        <p class="text-size-18 footer-text">Pakistan's PSEB-registered IT partner since 2013 — custom software, web, mobile and AI solutions for businesses across Pakistan and beyond.</p>
                        <div class="lower">
                            <div class="lower-content">
                                <figure class="icon">
                                    <img src="${base}assets/images/footer-callicon.png" alt="" class="img-fluid">
                                </figure>
                                <div class="content">
                                    <span class="text-white">Call us:</span>
                                    <a class="text-size-18 mb-0 text text-decoration-none" href="tel:+923333123428">+92 333 3123428</a>
                                </div>
                            </div>
                            <div class="lower-content">
                                <figure class="icon">
                                    <img src="${base}assets/images/footer-emailicon.png" alt="" class="img-fluid">
                                </figure>
                                <div class="content">
                                    <span class="text-white">Email us:</span>
                                    <a href="mailto:info@dtspk.com" class="text-size-18 mb-0 text-decoration-none">info@dtspk.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-2 col-md-3 col-sm-12 col-12 d-md-block d-none">
                    <div class="links list-pd">
                        <h4 class="heading text-white">Quick Links</h4>
                        <ul class="list-unstyled mb-0">
                            <li><a href="${base}index.html" class="text-size-18 text text-decoration-none">Home</a></li>
                            <li><a href="${base}about.html" class="text-size-18 text text-decoration-none">About</a></li>
                            <li><a href="${base}services/index.html" class="text-size-18 text text-decoration-none">Services</a></li>
                            <li><a href="${base}case-studies/index.html" class="text-size-18 text text-decoration-none">Case Studies</a></li>
                            <li><a href="${base}contact.html" class="text-size-18 text text-decoration-none">Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-3 col-md-2 col-sm-12 col-12 d-lg-block d-none">
                    <div class="links">
                        <h4 class="heading text-white">Our Services</h4>
                        <ul class="list-unstyled mb-0">
                            ${SERVICES.map(s => `<li><a href="${base}services/${s.slug}.html" class="text-size-18 text text-decoration-none">${FOOTER_SVC_LABEL[s.slug] || s.title}</a></li>`).join('\n                            ')}
                        </ul>
                    </div>
                </div>
                <div class="col-lg-4 col-md-4 col-sm-6 col-12 d-sm-block d-none">
                    <div class="links">
                        <h4 class="heading mb-0 text-white">Company &amp;</h4>
                        <h4 class="heading text-white">Legal</h4>
                        <p class="text-size-18 footer-text text-white">PSEB Registered · Reg No: Z-25-6968/22 · Karachi, Pakistan</p>
                        <ul class="list-unstyled mb-0">
                            <li><a href="${base}docs/DTS-Profile.pdf" target="_blank" class="text-size-18 text text-decoration-none">Company Profile (PDF)</a></li>
                            <li><a href="${base}privacy-policy.html" class="text-size-18 text text-decoration-none">Privacy Policy</a></li>
                            <li><a href="${base}terms-of-service.html" class="text-size-18 text text-decoration-none">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div class="copyright">
            <div class="container">
                <div class="row copyright-border">
                    <div class="col-lg-6 col-md-6 col-sm-12 co-12 column">
                        <p class="text-size-16">Copyright © 2025 Dynamics Technology Systems. All Rights Reserved.</p>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 co-12 d-md-block d-none">
                        <div class="social-icons position-relative">
                            <ul class="list-unstyled position-absolute">
                                <li><a href="https://www.facebook.com/DynamicsTechnologySystems" target="_blank" class="text-decoration-none"><i class="fa-brands fa-facebook-f social-networks"></i></a></li>
                                <li><a href="https://www.linkedin.com/company/dynamics-technology-systems/" target="_blank" class="text-decoration-none"><i class="fa-brands fa-linkedin-in social-networks"></i></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <figure class="footer-dotimage mb-0">
            <img src="${base}assets/images/footer-dotimage.png" alt="" class="img-fluid">
        </figure>
        <figure class="footer-leftlayer mb-0">
            <img src="${base}assets/images/footer-leftlayer.png" alt="" class="img-fluid">
        </figure>
    </div>
</section>`;
}

function trustMarquee({ base }) {
  const clients = [
    ['changan_150x150.webp', 'Changan'], ['kcci.png', 'KCCI'], ['lucky.png', 'Lucky Cement'],
    ['Abu-Ghazaleh-Intellectual-Property.jpg', 'Abu-Ghazaleh IP'], ['tip.png', 'Textile Institute'],
    ['enar.png', 'Enar Petrotech'], ['kh_international.jpg', 'KH International'], ['kwt.jpg', 'Karachi Water Tech'],
    ['maanew.png', 'MAA International'], ['mazayaholding.png', 'Mazaya Holding'], ['nexgenme.jpg', 'NexGen Technologies'],
    ['uniferoz-pharma.png', 'Uniferoz Pharma'], ['indigo.png', 'Indigo'], ['zaytunacrop.png', 'Zaytuna Farm'],
  ];
  const all = [...clients, ...clients];
  return `<div class="trust-marquee">
        <div class="trust-track">
            ${all.map(([f, n]) => `<div class="trust-chip"><img src="${base}images/${f}" alt="${n}" loading="lazy"></div>`).join('\n            ')}
        </div>
    </div>`;
}

function pageShell({ base, active, title, description, pagePath, bannerBlock, bodyContent, extraScripts = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${headHTML({ base, title, description, pagePath })}
</head>
<body>
${bannerBlock}
${bodyContent}
${footerHTML({ base })}
<script src="${base}assets/js/jquery-3.6.0.min.js"></script>
<script src="${base}assets/js/bootstrap.min.js"></script>
<script src="${base}assets/js/counter.js"></script>
<script src="${base}assets/js/owl.carousel.js"></script>
<script src="${base}assets/js/custom-carousel.js"></script>
<script src="${base}assets/js/custom.js"></script>
<script src="${base}assets/js/dts-contact-form.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="${base}assets/js/animation.js"></script>
${extraScripts}
</body>
</html>
`;
}

function write(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log('wrote', relPath);
}

module.exports = {
  SERVICES, CASE_STUDIES, MORE_ENGAGEMENTS, SVC_ICON, ARROW_FIG,
  headHTML, navHTML, subBanner, consultationCta, achievementBlock,
  contactSection, footerHTML, trustMarquee, pageShell, write,
};
