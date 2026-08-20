// Page builders for the Technofy-based DTS site.
// Run:  node tools/build-technofy-pages.js
const {
  SERVICES, CASE_STUDIES, MORE_ENGAGEMENTS, SVC_ICON, ARROW_FIG,
  navHTML, subBanner, consultationCta, achievementBlock, contactSection,
  trustMarquee, pageShell, write,
} = require('./build-technofy.js');

const SUB_VARIANTS = [1, 2, 3, 4, 5, null];
function variantFor(i) { return SUB_VARIANTS[i % SUB_VARIANTS.length]; }

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------
function buildHome() {
  const base = '';
  const homeServices = SERVICES.slice(0, 4);

  const bannerBlock = `<div class="banner_outer">
    <header class="header">
        <div class="main-header">
            <div class="container-fluid">
                ${navHTML({ base, active: 'home' })}
            </div>
        </div>
    </header>
    <figure class="banner-layerright mb-0">
        <img src="${base}assets/images/banner-layerright.png" class="img-fluid" alt="">
    </figure>
    <section class="banner-section">
        <div class="container-fluid">
            <div class="row">
                <div class="col-lg-5 col-md-12 col-sm-12 col-12" data-aos="fade-right">
                    <div class="social-icons position-relative" data-aos="fade-up">
                        <ul class="list-unstyled position-absolute">
                            <li><a href="https://www.facebook.com/DynamicsTechnologySystems" target="_blank" class="text-decoration-none"><i class="fa-brands fa-facebook-f social-networks"></i></a></li>
                            <li><a href="https://www.linkedin.com/company/dynamics-technology-systems/" target="_blank" class="text-decoration-none"><i class="fa-brands fa-linkedin-in social-networks"></i></a></li>
                        </ul>
                    </div>
                    <div class="banner_content">
                        <figure class="banner-line mb-0"><img src="${base}assets/images/banner-line.png" alt="" class="img-fluid"></figure>
                        <h6 class="text-white">PAKISTAN'S TRUSTED IT PARTNER · EST. 2013</h6>
                        <h1 class="text-white">IT Services &amp; Solutions</h1>
                        <p>Custom software, web, mobile and AI solutions built with 12+ years of hands-on technical expertise and a PSEB-registered reputation you can trust.</p>
                        <a class="get_started button1 text-white text-decoration-none" href="${base}services/index.html">Explore Services ${ARROW_FIG(base)}</a>
                        <a class="get_started button2 text-white text-decoration-none" href="${base}contact.html">Contact Us ${ARROW_FIG(base)}</a>
                        <figure class="banner-circleleft mb-0">
                            <img src="${base}assets/images/banner-circleleft.png" class="img-fluid" alt="">
                        </figure>
                        <figure class="banner-dotleft mb-0">
                            <img src="${base}assets/images/banner-dotleft.png" class="img-fluid" alt="">
                        </figure>
                    </div>
                </div>
                <div class="col-lg-7 col-md-12 col-sm-12 col-12">
                    <div class="banner_wrapper">
                        <figure class="mb-0 banner-image">
                            <img src="${base}assets/images/banner-image.jpg" alt="" class="img-fluid">
                        </figure>
                        <figure class="banner-circleright mb-0">
                            <img src="${base}assets/images/banner-circleright.png" class="img-fluid" alt="">
                        </figure>
                        <figure class="banner-dotright mb-0">
                            <img src="${base}assets/images/banner-dotright.png" class="img-fluid" alt="">
                        </figure>
                    </div>
                </div>
            </div>
        </div>
    </section>
</div>`;

  const bodyContent = `
<!-- Service -->
<section class="service-section">
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <figure class="service-dotimage mb-0"><img src="${base}assets/images/service-dotimage.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-6 col-md-12 col-sm-12 col-12">
                <div class="service_contentbox">
                    ${[[0, 1, true], [2, 3, false]].map(([a, b, mb]) => `<div class="row">
                        <div class="col-lg-6 col-md-6 col-sm-6 col-12">
                            <div class="service-box${mb ? ' box-mb' : ''}">
                                <figure class="svc-icon-fa"><i class="${SVC_ICON[homeServices[a].slug]}"></i></figure>
                                <h4>${homeServices[a].title}</h4>
                                <p class="text-size-18">${homeServices[a].short}</p>
                                <a class="arrow text-decoration-none" href="${base}services/${homeServices[a].slug}.html"><i class="circle fa-thin fa-arrow-right"></i></a>
                            </div>
                        </div>
                        <div class="col-lg-6 col-md-6 col-sm-6 col-12">
                            <div class="box-top">
                                <div class="service-box${mb ? ' box-mb' : ''}">
                                    <figure class="svc-icon-fa"><i class="${SVC_ICON[homeServices[b].slug]}"></i></figure>
                                    <h4>${homeServices[b].title}</h4>
                                    <p class="text-size-18">${homeServices[b].short}</p>
                                    <a class="arrow text-decoration-none" href="${base}services/${homeServices[b].slug}.html"><i class="circle fa-thin fa-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>`).join('\n                    ')}
                </div>
            </div>
            <div class="col-lg-6 col-md-12 col-sm-12 col-12">
                <div class="service_content position-relative" data-aos="fade-right">
                    <figure class="service-rightcircle mb-0"><img src="${base}assets/images/service-rightcircle.png" alt="" class="img-fluid"></figure>
                    <h6>Our Services</h6>
                    <h2>BEST IT SOLUTIONS FOR YOUR BUSINESS</h2>
                    <p>From concept to deployment, Dynamics Technology Systems builds the digital infrastructure modern businesses depend on — across six core service lines.</p>
                    <ul class="list-unstyled mb-0">
                        <li class="text"><i class="circle fa-duotone fa-check"></i>PSEB-registered and trusted since 2013</li>
                        <li class="text"><i class="circle fa-duotone fa-check"></i>12+ years of hands-on technical expertise</li>
                        <li class="text"><i class="circle fa-duotone fa-check"></i>200+ projects delivered across industries</li>
                        <li class="text text1"><i class="circle fa-duotone fa-check"></i>Dedicated in-house team of 11+ specialists</li>
                    </ul>
                    <a class="get_started text-white text-decoration-none" href="${base}services/index.html">See All Services ${ARROW_FIG(base)}</a>
                </div>
            </div>
        </div>
    </div>
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>

<!-- Offer -->
<section class="offer-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="offer_content" data-aos="fade-up">
                    <h6>What We Offer</h6>
                    <h2>Why You Should Choose Us</h2>
                    <p>A PSEB-registered technology partner with over a decade of delivery experience across web, mobile, software, and IT infrastructure.</p>
                </div>
            </div>
        </div>
        <div class="row position-relative">
            <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
            <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12 article_padding">
                <div class="offer_boxcontent">
                    <div class="upper_portion">
                        <figure class="mb-0"><img src="${base}assets/images/offer-image1.jpg" class="article_img" alt=""></figure>
                        <div class="image_content"><figure class="offer-icon"><img src="${base}assets/images/offer-icon1.png" alt="" class="img-fluid"></figure></div>
                    </div>
                    <div class="lower_portion_wrapper"><div class="lower_portion"><h4 class="mb-0">PSEB-Registered, Trusted Since 2013</h4></div></div>
                </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12 article_padding">
                <div class="offer_boxcontent">
                    <div class="upper_portion">
                        <figure class="mb-0"><img src="${base}assets/images/offer-image2.jpg" class="article_img" alt=""></figure>
                        <div class="image_content"><figure class="offer-icon offer-icon2"><img src="${base}assets/images/offer-icon2.png" alt="" class="img-fluid"></figure></div>
                    </div>
                    <div class="lower_portion_wrapper"><div class="lower_portion"><h4 class="mb-0">12+ Years of Proven Delivery</h4></div></div>
                </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12 article_padding">
                <div class="offer_boxcontent mb-0">
                    <div class="upper_portion">
                        <figure class="mb-0"><img src="${base}assets/images/offer-image3.jpg" class="article_img" alt=""></figure>
                        <div class="image_content"><figure class="offer-icon"><img src="${base}assets/images/offer-icon3.png" alt="" class="img-fluid"></figure></div>
                    </div>
                    <div class="lower_portion_wrapper"><div class="lower_portion"><h4 class="mb-0">200+ Projects, 20+ Clients Worldwide</h4></div></div>
                </div>
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>

<!-- About -->
<section class="about-section">
    <div class="container">
        <div class="row">
            <div class="col-lg-6 col-md-12 col-sm-12 col-12 order-lg-1 order-2">
                <div class="about_wrapper">
                    <figure class="mb-0 about-image1"><img src="${base}assets/images/about-image1.jpg" alt=""></figure>
                    <figure class="mb-0 about-image2"><img src="${base}assets/images/about-image2.jpg" alt="" class="img-fluid"></figure>
                    <div class="image-circle">
                        <div class="years">
                            <span class="text-white value counter">12</span><sup class="text-white mb-0 plus">+</sup>
                            <span class="text-white text">Years of Experience</span>
                        </div>
                        <figure class="mb-0 about-imagecircle"><img src="${base}assets/images/about-imagecircle.png" alt=""></figure>
                    </div>
                    <figure class="mb-0 about-dot"><img src="${base}assets/images/about-dot.png" alt="" class="img-fluid"></figure>
                    <figure class="mb-0 about-leftcircle"><img src="${base}assets/images/about-leftcircle.png" alt="" class="img-fluid"></figure>
                    <figure class="mb-0 about-layer"><img src="${base}assets/images/about-layer.png" alt="" class="img-fluid"></figure>
                </div>
            </div>
            <div class="col-lg-6 col-md-12 col-sm-12 col-12 order-lg-2 order-1">
                <div class="about_content" data-aos="fade-right">
                    <h6>About Us</h6>
                    <h2 class="text-white">We help clients invent their digital future.</h2>
                    <p class="text1">Dynamics Technology Systems is a privately-owned, PSEB-registered technology company based in Karachi, Pakistan. Founded in 2013, we've grown into a trusted partner for businesses across multiple sectors.</p>
                    <p class="text2">Deep hands-on expertise in web applications, enterprise software, mobile apps, IT infrastructure, and AI-powered solutions.</p>
                    <a class="read_more text-white text-decoration-none" href="${base}about.html">Read More ${ARROW_FIG(base)}</a>
                </div>
            </div>
        </div>
    </div>
    <figure class="mb-0 about-rightimage"><img src="${base}assets/images/about-rightimage.png" alt="" class="img-fluid"></figure>
    <figure class="mb-0 about-rightcircle"><img src="${base}assets/images/about-rightcircle.png" alt="" class="img-fluid"></figure>
</section>

<!-- Achievements -->
<section class="achievement-section">
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-5 col-md-12 col-sm-12 col-12">
                <div class="achievement_content" data-aos="fade-right">
                    <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
                    <h6>Achievements</h6>
                    <h2>A Track Record You Can Verify</h2>
                    <p>Every number here traces back to a real, PSEB-registered engagement — not a marketing estimate.</p>
                    <a class="get_started text-white text-decoration-none" href="${base}about.html">About Us ${ARROW_FIG(base)}</a>
                </div>
            </div>
            <div class="col-lg-7 col-md-12 col-sm-12 col-12">
                ${achievementBlock({ base })}
            </div>
        </div>
    </div>
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>

<!-- Project / Case Studies -->
<section class="project-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container-fluid">
        <div class="row">
            <div class="col-12">
                <div class="project_content" data-aos="fade-right">
                    <h6>RECENT PROJECTS</h6>
                    <h2>Our Latest Case Studies</h2>
                    <p>Real platforms, apps, and enterprise systems built for clients across Pakistan and the region. <a href="${base}case-studies/index.html" class="text-decoration-none" style="color:var(--e-global-color-accent);font-weight:600">View All Case Studies →</a></p>
                    <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="owl-carousel owl-theme">
                ${CASE_STUDIES.map((cs, i) => `<div class="item">
                    <div class="case-box${i % 3 === 0 ? '1' : i % 3 === 2 ? '2' : ''} case-box overlay">
                        <a href="${base}case-studies/${cs.slug}.html" class="text-decoration-none">
                        <div class="overlay-image">
                            <figure class="image mb-0"><img src="${base}assets/images/case-image${(i % 6) + 1}.jpg" alt="${cs.client}"></figure>
                        </div>
                        <div class="content">
                            <span class="text-white">${cs.category}</span>
                            <h5 class="text-white">${cs.client}</h5>
                            <p class="text-white text-size-18">${cs.tagline}</p>
                            <i class="circle fa-thin fa-arrow-right"></i>
                        </div>
                        </a>
                    </div>
                </div>`).join('\n                ')}
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>

<!-- Trust / Testimonial -->
<section class="testimonial-section position-relative">
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12 text-center" data-aos="fade-up">
                <div class="heading">
                    <h6>Trusted By</h6>
                    <h2>Organizations Across Pakistan &amp; Beyond</h2>
                </div>
            </div>
        </div>
        <div class="row" style="margin-top:36px">
            <div class="col-12">
                ${trustMarquee({ base })}
            </div>
        </div>
    </div>
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>
`;

  write('index.html', pageShell({
    base, active: 'home',
    title: 'Dynamics Technology Systems — IT & Software Solutions Pakistan',
    description: "Dynamics Technology Systems (DTS) — Pakistan's trusted IT company since 2013. Custom web development, software, mobile apps, AI chatbots, and IT infrastructure. PSEB Registered.",
    pagePath: 'index.html', bannerBlock, bodyContent,
  }));
}

// ---------------------------------------------------------------------------
// ABOUT
// ---------------------------------------------------------------------------
const TEAM = [
  { name: 'Zargham Ullah Khan', role: 'Founder &amp; CEO', years: '12+ Years Leading DTS', photo: 'images/team-ceo.jpg' },
  { name: 'Talha Farooqi', role: 'Team Lead / Senior Full-Stack Developer', years: '8 Years — ERP, Mobile &amp; Web' },
  { name: 'Rehan Ahmed Waghu', role: 'Senior System Analyst', years: '15 Years — Data &amp; SDLC' },
  { name: 'Muhammad Arif', role: 'Senior Designer &amp; Web Developer', years: '10 Years — UI/UX &amp; Front-End' },
];

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function buildAbout() {
  const base = '';
  const bannerBlock = subBanner({ base, num: 1, title: 'About Us', crumb: 'About', active: 'about', tagline: "Pakistan's PSEB-registered technology partner since 2013." });

  const bodyContent = `
<!-- Aboutus -->
<section class="aboutus-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-6 col-md-12 col-sm-12 col-12 order-lg-1 order-2">
                <div class="about_wrapper">
                    <figure class="mb-0 aboutus-image1"><img src="${base}assets/images/aboutus-image1.jpg" alt=""></figure>
                    <figure class="mb-0 aboutus-image2"><img src="${base}assets/images/aboutus-image2.jpg" alt="" class="img-fluid"></figure>
                    <div class="image-circle">
                        <div class="years">
                            <span class="text-white value counter">12</span><sup class="text-white mb-0 plus">+</sup>
                            <span class="text-white text">Years of Experience</span>
                        </div>
                        <figure class="mb-0 about-imagecircle"><img src="${base}assets/images/about-imagecircle.png" alt=""></figure>
                    </div>
                </div>
            </div>
            <div class="col-lg-6 col-md-12 col-sm-12 col-12 order-lg-2 order-1">
                <div class="service_content position-relative" data-aos="fade-right">
                    <figure class="service-rightcircle mb-0"><img src="${base}assets/images/service-rightcircle.png" alt="" class="img-fluid"></figure>
                    <h6>About Us</h6>
                    <h2>Delivering Dynamic IT Solutions Since 2013</h2>
                    <p>Dynamics Technology Systems is a privately-owned, PSEB-registered technology company based in Karachi, Pakistan. Founded in 2013, we've grown into a trusted partner for businesses across multiple sectors — from national enterprises to international organizations.</p>
                    <ul class="list-unstyled mb-0">
                        <li class="text"><i class="circle fa-duotone fa-check"></i>PSEB Registration No: Z-25-6968/22</li>
                        <li class="text"><i class="circle fa-duotone fa-check"></i>Deep expertise in web, software, mobile &amp; AI</li>
                        <li class="text"><i class="circle fa-duotone fa-check"></i>Quality and punctuality as core values</li>
                        <li class="text text1"><i class="circle fa-duotone fa-check"></i>Transparent communication throughout every project</li>
                    </ul>
                    <a class="get_started text-white text-decoration-none" href="${base}contact.html">Get Started ${ARROW_FIG(base)}</a>
                </div>
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>

<!-- Mission / Vision as Achievements -->
<section class="aboutoffer-section">
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="offer_content">
                    <h6>What We Offer</h6>
                    <h2>Our Track Record</h2>
                    <p>Deep hands-on expertise in web applications, enterprise software, mobile apps, IT infrastructure, and AI-powered solutions — delivered by a team that treats quality and punctuality as core values.</p>
                </div>
            </div>
        </div>
        ${achievementBlock({ base, sectionClass: 'aboutoffer-section' })}
    </div>
</section>

<!-- Experts -->
<section class="expert-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-6 col-md-12 col-sm-12 col-12">
                <div class="expert_content" data-aos="fade-right">
                    <h6>Expert People</h6>
                    <h2>Our Professional Team Members</h2>
                    <p class="text1">Our diverse team collaborates across disciplines to deliver exceptional results — engineers, designers, and analysts under one roof.</p>
                    <p class="text2">Developers &amp; engineers make up the majority of our 11+ person team, backed by dedicated project managers, business development, and QA.</p>
                    <a class="get_started text-white text-decoration-none" href="${base}contact.html">Work With Us ${ARROW_FIG(base)}</a>
                </div>
            </div>
            <div class="col-lg-6 col-md-12 col-sm-12 col-12">
                <div class="expert_wrapper">
                    <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
                    <div class="row">
                        ${TEAM.slice(0, 2).map(t => `<div class="col-lg-6 col-md-6 col-sm-6 col-12">
                            <div class="team-box">
                                <figure>${t.photo ? `<img src="${base}${t.photo}" alt="${t.name}" class="img-fluid">` : `<div class="avatar-mono">${initials(t.name)}</div>`}</figure>
                                <div class="content">
                                    <h4>${t.name}</h4>
                                    <span class="text-size-18">${t.role}</span>
                                </div>
                            </div>
                        </div>`).join('\n                        ')}
                    </div>
                    <div class="team-downcontent">
                        <div class="row">
                            ${TEAM.slice(2, 4).map(t => `<div class="col-lg-6 col-md-6 col-sm-6 col-12">
                                <div class="team-box">
                                    <figure>${t.photo ? `<img src="${base}${t.photo}" alt="${t.name}" class="img-fluid">` : `<div class="avatar-mono">${initials(t.name)}</div>`}</figure>
                                    <div class="content">
                                        <h4>${t.name}</h4>
                                        <span class="text-size-18">${t.role}</span>
                                    </div>
                                </div>
                            </div>`).join('\n                            ')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>
` + consultationCta({
    base, eyebrow: 'WE ARE HERE TO GUIDE YOU', title: 'NEED A CONSULTATION?',
    text: "Tell us about your project and the DTS team will respond within 24 hours.",
    primaryLabel: 'Get a Quote', primaryHref: `${base}contact.html`,
  });

  write('about.html', pageShell({
    base, active: 'about',
    title: 'About Us — Dynamics Technology Systems',
    description: "Dynamics Technology Systems is a privately-owned, PSEB-registered IT company based in Karachi, Pakistan, delivering web, software, mobile and AI solutions since 2013.",
    pagePath: 'about.html', bannerBlock, bodyContent,
  }));
}

// ---------------------------------------------------------------------------
// SERVICES
// ---------------------------------------------------------------------------
function buildServicesIndex() {
  const base = '../';
  const bannerBlock = subBanner({ base, num: 4, title: 'Our Services', crumb: 'Services', active: 'services', tagline: 'Six core service lines, one PSEB-registered technology partner.' });

  const bodyContent = `
<section class="servicepage-section service-section">
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <figure class="service-dotimage mb-0"><img src="${base}assets/images/service-dotimage.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="servicepage_content" data-aos="fade-right">
                    <h6>Our Services</h6>
                    <h2>Best IT Solutions For Your Business</h2>
                    <p>From concept to deployment — Dynamics Technology Systems builds the digital infrastructure modern businesses depend on.</p>
                    <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
                </div>
            </div>
        </div>
        <div class="service_contentbox">
            <div class="row">
                <div class="owl-carousel owl-theme">
                    ${SERVICES.map(s => `<div class="item">
                        <div class="service-box">
                            <figure class="svc-icon-fa"><i class="${SVC_ICON[s.slug]}"></i></figure>
                            <h4>${s.title}</h4>
                            <p class="text-size-18">${s.short}</p>
                            <a class="arrow text-decoration-none" href="${base}services/${s.slug}.html"><i class="circle fa-thin fa-arrow-right"></i></a>
                        </div>
                    </div>`).join('\n                    ')}
                </div>
            </div>
        </div>
    </div>
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>
` + consultationCta({
    base, eyebrow: 'WE ARE HERE TO GUIDE YOU', title: 'NEED A CONSULTATION?',
    text: 'Not sure which service fits your project? Tell us what you need and we will point you in the right direction.',
    primaryLabel: 'Get a Quote', primaryHref: `${base}contact.html`,
  });

  write('services/index.html', pageShell({
    base, active: 'services',
    title: 'Our Services — Dynamics Technology Systems',
    description: 'Web design & development, software development, mobile apps, IT infrastructure, time & attendance, and AI chatbot development — from Dynamics Technology Systems.',
    pagePath: 'services/index.html', bannerBlock, bodyContent,
  }));
}

function buildServiceDetail(svc, i) {
  const base = '../';
  const bannerBlock = subBanner({ base, num: variantFor(i), title: svc.title, crumb: svc.title, active: 'services', tagline: svc.short });

  const capList = svc.capabilities.map(c => `<li class="text"><i class="circle fa-duotone fa-check"></i>${c.title}${c.desc ? ` — ${c.desc}` : ''}</li>`).join('\n                        ');

  const processBlock = svc.process ? `
<section class="offer-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="offer_content" data-aos="fade-up">
                    <h6>How We Work</h6>
                    <h2>Our Process</h2>
                </div>
            </div>
        </div>
        <div class="row position-relative">
            <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
            ${svc.process.map((p, idx) => `<div class="col-lg-${svc.process.length > 3 ? 3 : 4} col-md-4 col-sm-6 col-xs-12 article_padding">
                <div class="offer_boxcontent${idx === svc.process.length - 1 ? ' mb-0' : ''}">
                    <div class="upper_portion">
                        <figure class="mb-0"><img src="${base}assets/images/offer-image${(idx % 3) + 1}.jpg" class="article_img" alt=""></figure>
                        <div class="image_content"><figure class="offer-icon${(idx % 3) === 1 ? ' offer-icon2' : ''}"><img src="${base}assets/images/offer-icon${(idx % 3) + 1}.png" alt="" class="img-fluid"></figure></div>
                    </div>
                    <div class="lower_portion_wrapper"><div class="lower_portion"><h4 class="mb-0">${idx + 1}. ${p.title}</h4></div></div>
                </div>
            </div>`).join('\n            ')}
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>` : '';

  const bodyContent = `
${contactSection({ base, withMap: false, compact: true })}
<hr style="border-color:#ececec;margin:0">
<section class="service-section">
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-12">
                <div class="service_content position-relative" data-aos="fade-right" style="padding-left:0">
                    <h6>${svc.eyebrow}</h6>
                    <h2>${svc.title}</h2>
                    <p style="max-width:760px">${svc.intro}</p>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-lg-8">
                <ul class="list-unstyled mb-0" style="margin-top:20px">
                    ${capList}
                </ul>
            </div>
        </div>
    </div>
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>
${processBlock}
` + consultationCta({
    base, eyebrow: 'READY WHEN YOU ARE', title: `START YOUR ${svc.title.toUpperCase()} PROJECT`,
    text: 'Tell us about your project and the DTS team will respond within 24 hours.',
    primaryLabel: 'Get a Quote', primaryHref: `${base}contact.html`,
  });

  write(`services/${svc.slug}.html`, pageShell({
    base, active: 'services',
    title: `${svc.title} — Dynamics Technology Systems`,
    description: svc.short,
    pagePath: `services/${svc.slug}.html`, bannerBlock, bodyContent,
  }));
}

// ---------------------------------------------------------------------------
// CASE STUDIES
// ---------------------------------------------------------------------------
function caseCoverContent(cs, base) {
  return cs.logo
    ? `<div class="content"><span class="text-white">${cs.category}</span><h5 class="text-white">${cs.client}</h5><p class="text-white text-size-18">${cs.tagline}</p><i class="circle fa-thin fa-arrow-right"></i></div>`
    : `<div class="content"><span class="text-white">${cs.category}</span><h5 class="text-white">${cs.client}</h5><p class="text-white text-size-18">${cs.tagline}</p><i class="circle fa-thin fa-arrow-right"></i></div>`;
}

function buildCaseStudiesIndex() {
  const base = '../';
  const bannerBlock = subBanner({ base, num: 2, title: 'Our Case Studies', crumb: 'Case Studies', active: 'case-studies', tagline: 'Real projects delivered for real clients across Pakistan and the region.' });

  const grid1 = CASE_STUDIES.slice(0, 3);
  const grid2 = CASE_STUDIES.slice(3, 6);
  function caseBox(cs, idx, boxClass) {
    return `<div class="col-lg-4 col-md-4 col-sm-6 col-12">
                    <div class="${boxClass} case-box overlay">
                        <a href="${cs.slug}.html" class="text-decoration-none">
                        <div class="overlay-image">
                            <figure class="image mb-0"><img src="${base}assets/images/case-image${idx + 1}.jpg" alt="${cs.client}"></figure>
                        </div>
                        <div class="content">
                            <span class="text-white">${cs.category}</span>
                            <h5 class="text-white">${cs.client}</h5>
                            <p class="text-white text-size-18">${cs.tagline}</p>
                            <i class="circle fa-thin fa-arrow-right"></i>
                        </div>
                        </a>
                    </div>
                </div>`;
  }

  const bodyContent = `
<section class="project-section projectpage-section">
    <figure class="offer-toplayer mb-0"><img src="${base}assets/images/offer-toplayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="project_content" data-aos="fade-right">
                    <h6>RECENT PROJECTS</h6>
                    <h2>Our Latest Case Studies</h2>
                    <p>A selection of platforms, apps, and enterprise systems designed, built, and supported by Dynamics Technology Systems.</p>
                    <figure class="offer-circleimage mb-0"><img src="${base}assets/images/offer-circleimage.png" alt="" class="img-fluid"></figure>
                </div>
            </div>
        </div>
        <div class="project_wrapper">
            <div class="row" data-aos="fade-up">
                ${grid1.map((cs, i) => caseBox(cs, i, i === 1 ? 'case-box2' : '')).join('\n                ')}
            </div>
            <div class="lower-images">
                <div class="row">
                    ${grid2.map((cs, i) => caseBox(cs, i + 3, i === 0 ? 'case-box1' : '')).join('\n                    ')}
                </div>
            </div>
        </div>

        <div class="row" style="margin-top:100px">
            <div class="col-12">
                <div class="project_content" data-aos="fade-right">
                    <h6>MORE ENGAGEMENTS</h6>
                    <h2>Additional Projects</h2>
                    <p>Further client engagements spanning ERP, attendance systems, chatbots, and more.</p>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-12">
                ${MORE_ENGAGEMENTS.map(m => `<div class="engagement-row" data-aos="fade-up">
                    <div class="engagement-logo">${m.logo ? `<img src="${base}${m.logo}" alt="${m.name}">` : `<span style="font-size:12px;font-weight:700;color:#9a9a9a">${initials(m.name)}</span>`}</div>
                    <div class="engagement-name">${m.name}</div>
                    <div class="engagement-type">${m.type}</div>
                    <div class="engagement-tech">${m.tech}</div>
                </div>`).join('\n                ')}
            </div>
        </div>
    </div>
    <figure class="offer-bottomlayer mb-0"><img src="${base}assets/images/offer-bottomlayer.png" alt="" class="img-fluid"></figure>
</section>
` + consultationCta({
    base, eyebrow: 'LIKE WHAT YOU SEE', title: 'START YOUR OWN PROJECT',
    text: 'Tell us about your project and the DTS team will respond within 24 hours.',
    primaryLabel: 'Get a Quote', primaryHref: `${base}contact.html`,
  });

  write('case-studies/index.html', pageShell({
    base, active: 'case-studies',
    title: 'Case Studies — Dynamics Technology Systems',
    description: 'Selected mobile apps, websites, and enterprise platforms built by Dynamics Technology Systems for clients across Pakistan and the region.',
    pagePath: 'case-studies/index.html', bannerBlock, bodyContent,
  }));
}

function buildCaseStudyDetail(cs, i) {
  const base = '../';
  const bannerBlock = subBanner({ base, num: variantFor(i + 2), title: cs.client, crumb: cs.client, active: 'case-studies', tagline: cs.summary });

  const bodyContent = `
<section class="aboutus-section" style="padding-top:130px">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-5 col-md-12 col-sm-12 col-12 order-lg-1 order-2">
                <div class="cs-logo-panel" data-aos="fade-right">
                    ${cs.logo ? `<img src="${base}${cs.logo}" alt="${cs.client}">` : `<div class="cs-word-fallback">${cs.client}</div>`}
                </div>
            </div>
            <div class="col-lg-7 col-md-12 col-sm-12 col-12 order-lg-2 order-1">
                <div class="service_content position-relative" data-aos="fade-right" style="padding-left:0">
                    <h6>${cs.category}</h6>
                    <h2>${cs.client}</h2>
                    <p>${cs.overview}</p>
                    <p class="text-size-18" style="margin-bottom:6px"><strong>Our Role:</strong> ${cs.role}</p>
                    <div style="margin-top:14px">
                        ${cs.pills.map(p => `<span class="cs-stack-pill">${p}</span>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="service-section">
    <figure class="service-leftlayer mb-0"><img src="${base}assets/images/service-leftlayer.png" alt="" class="img-fluid"></figure>
    <div class="container">
        <div class="row">
            <div class="col-lg-12">
                <div class="service_content position-relative" style="padding-left:0">
                    <h6>What We Delivered</h6>
                    <h2>Project Highlights</h2>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-lg-9">
                <ul class="list-unstyled mb-0" style="margin-top:10px">
                    ${cs.features.map(f => `<li class="text"><i class="circle fa-duotone fa-check"></i>${f}</li>`).join('\n                    ')}
                </ul>
            </div>
        </div>
        ${cs.secondaryTitle ? `<div class="row" style="margin-top:56px">
            <div class="col-lg-12">
                <div class="service_content position-relative" style="padding-left:0">
                    <h6>Also Delivered</h6>
                    <h2>${cs.secondaryTitle}</h2>
                    <p style="max-width:760px">${cs.secondaryDesc}</p>
                </div>
            </div>
        </div>
        <div class="row">
            <div class="col-lg-9">
                <ul class="list-unstyled mb-0" style="margin-top:10px">
                    ${cs.secondaryList.map(f => `<li class="text"><i class="circle fa-duotone fa-check"></i>${f}</li>`).join('\n                    ')}
                </ul>
            </div>
        </div>` : ''}
    </div>
    <figure class="service-rightlayer mb-0"><img src="${base}assets/images/service-rightlayer.png" alt="" class="img-fluid"></figure>
</section>

${contactSection({ base, withMap: false, compact: false })}
`;

  write(`case-studies/${cs.slug}.html`, pageShell({
    base, active: 'case-studies',
    title: `${cs.client} — Case Study — Dynamics Technology Systems`,
    description: cs.summary,
    pagePath: `case-studies/${cs.slug}.html`, bannerBlock, bodyContent,
  }));
}

// ---------------------------------------------------------------------------
// CONTACT
// ---------------------------------------------------------------------------
function buildContact() {
  const base = '';
  const bannerBlock = subBanner({ base, num: null, title: 'Contact Us', crumb: 'Contact', active: 'contact', tagline: "Tell us about your project — we'll get back to you within 24 hours." });
  const bodyContent = contactSection({ base, withMap: true, compact: false });

  write('contact.html', pageShell({
    base, active: 'contact',
    title: 'Contact Us — Dynamics Technology Systems',
    description: 'Get in touch with Dynamics Technology Systems — Karachi-based, PSEB-registered IT partner. Call, email, or send a project brief and hear back within 24 hours.',
    pagePath: 'contact.html', bannerBlock, bodyContent,
  }));
}

// ---------------------------------------------------------------------------
// LEGAL
// ---------------------------------------------------------------------------
function buildLegal({ slug, title, updated, sections }) {
  const base = '';
  const bannerBlock = subBanner({ base, num: null, title, crumb: title, tagline: `${title} for dtspk.com` });
  const bodyContent = `
<section class="aboutus-section" style="padding-bottom:140px">
    <div class="container">
        <div class="row">
            <div class="col-lg-12">
                <div class="legal-updated">Last Updated — ${updated}</div>
                <div class="legal-content">
                    ${sections.map(s => `<h2>${s.heading}</h2>\n                    ${s.body}`).join('\n                    ')}
                </div>
            </div>
        </div>
    </div>
</section>`;

  write(`${slug}.html`, pageShell({
    base, active: null,
    title: `${title} — Dynamics Technology Systems`,
    description: `${title} for Dynamics Technology Systems (dtspk.com).`,
    pagePath: `${slug}.html`, bannerBlock, bodyContent,
  }));
}

function buildPrivacyPolicy() {
  buildLegal({
    slug: 'privacy-policy', title: 'Privacy Policy', updated: 'August 2026',
    sections: [
      { heading: 'Introduction', body: `<p>Dynamics Technology Systems ("DTS", "we", "us", or "our") respects your privacy and is committed to protecting the personal information you share with us through <a href="https://dtspk.com">dtspk.com</a> (the "Site"). This Privacy Policy explains what information we collect, how we use it, and the choices you have.</p>` },
      { heading: 'Information We Collect', body: `<p>We collect information in the following ways:</p><ul><li><strong>Information you provide directly</strong> — such as your name, email address, and project details when you submit our contact form.</li><li><strong>Automatically collected information</strong> — standard technical data such as browser type and pages visited, collected for basic analytics.</li></ul>` },
      { heading: 'How We Use Your Information', body: `<ul><li>To respond to your inquiries and provide the services you request</li><li>To communicate with you about your project or proposal</li><li>To improve our website, services, and user experience</li><li>To meet legal and regulatory obligations</li></ul><p>We do not sell, rent, or trade your personal information to third parties.</p>` },
      { heading: 'Third-Party Services', body: `<p>Our contact form is processed through Formspree, a third-party form-handling service. Submitted messages are transmitted securely to Formspree and forwarded to our team.</p>` },
      { heading: 'Data Security', body: `<p>We take reasonable technical and organizational measures to protect the information you share with us. No method of transmission over the internet is completely secure, and we cannot guarantee absolute security.</p>` },
      { heading: 'Your Rights', body: `<p>You may request access to, correction of, or deletion of the personal information you have provided to us at any time by contacting us at <a href="mailto:info@dtspk.com">info@dtspk.com</a>.</p>` },
      { heading: 'Changes to This Policy', body: `<p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised "Last Updated" date.</p>` },
      { heading: 'Contact Us', body: `<p>Questions about this Privacy Policy can be directed to <a href="mailto:info@dtspk.com">info@dtspk.com</a> or C-222, 1st Floor, Block 6, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan.</p>` },
    ],
  });
}

function buildTermsOfService() {
  buildLegal({
    slug: 'terms-of-service', title: 'Terms of Service', updated: 'August 2026',
    sections: [
      { heading: 'Acceptance of Terms', body: `<p>By accessing or using <a href="https://dtspk.com">dtspk.com</a> (the "Site") or engaging Dynamics Technology Systems ("DTS", "we", "us") for services, you agree to be bound by these Terms of Service.</p>` },
      { heading: 'Description of Services', body: `<p>DTS provides web design &amp; development, software development, mobile app development, IT infrastructure design, time &amp; attendance solutions, and AI chatbot development. Specific project scope, deliverables, and pricing are agreed separately in writing for each engagement.</p>` },
      { heading: 'Use of the Site', body: `<ul><li>You agree to use the Site only for lawful purposes and in a manner that does not infringe the rights of others.</li><li>You agree not to attempt to gain unauthorized access to any part of the Site or connected systems.</li></ul>` },
      { heading: 'Intellectual Property', body: `<p>All content on this Site — including text, graphics, logos, and the DTS name and branding — is the property of Dynamics Technology Systems unless otherwise noted. Client project deliverables and their ownership are governed by the individual project agreement.</p>` },
      { heading: 'Limitation of Liability', body: `<p>To the fullest extent permitted by law, DTS shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Site or our services.</p>` },
      { heading: 'Governing Law', body: `<p>These Terms are governed by the laws of the Islamic Republic of Pakistan. Any disputes shall be subject to the exclusive jurisdiction of the courts of Karachi, Pakistan.</p>` },
      { heading: 'Changes to These Terms', body: `<p>We may revise these Terms of Service from time to time. Continued use of the Site after changes are posted constitutes acceptance of the revised Terms.</p>` },
      { heading: 'Contact Us', body: `<p>Questions about these Terms can be directed to <a href="mailto:info@dtspk.com">info@dtspk.com</a> or C-222, 1st Floor, Block 6, Gulshan-e-Iqbal, Karachi, Sindh, Pakistan.</p>` },
    ],
  });
}

// ---------------------------------------------------------------------------
// RUN
// ---------------------------------------------------------------------------
buildHome();
buildAbout();
buildServicesIndex();
SERVICES.forEach(buildServiceDetail);
buildCaseStudiesIndex();
CASE_STUDIES.forEach(buildCaseStudyDetail);
buildContact();
buildPrivacyPolicy();
buildTermsOfService();
console.log('\nDone.');
