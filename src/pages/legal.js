// Privacy Policy — /privacy-policy/  and Terms of Service — /terms-of-service/
// NOTE: General template text — have it reviewed by your legal advisor before publishing.
const site = require('../data/site');
const { layout, breadcrumbs } = require('../partials/layout');
const { href } = require('../lib');

const UPDATED = 'October 7, 2026';

function legalPage(ctx, { title, path, description, intro, sections }) {
  const bc = breadcrumbs(ctx, [[title, path]]);
  const toc = sections.map(([h], i) => `<li><a href="#s${i + 1}">${h}</a></li>`).join('');
  const body = `<section class="page-hero">
  <div class="wrap">
    <div class="tag">Legal</div>
    <h1>${title}</h1>
    <p class="lead">${intro}</p>
    <p class="legal-date">Last updated: ${UPDATED}</p>
  </div>
</section>

<section>
  <div class="wrap pad-top">
    <div class="legal-grid">
      <aside class="legal-toc"><div class="cil">On this page</div><ol>${toc}</ol></aside>
      <article class="prose">
        ${sections.map(([h, html], i) => `<h2 id="s${i + 1}">${i + 1}. ${h}</h2>\n        ${html}`).join('\n        ')}
      </article>
    </div>
  </div>
</section>`;

  return layout(ctx, { title, description, body, jsonLd: [bc.ld] });
}

const contactBlock = ctx => `<p>${site.name}<br>${site.address.full}<br>Email: <a href="mailto:${site.email}">${site.email}</a><br>Phone: <a href="${site.phoneHref}">${site.phone}</a></p>
        <p>Or use our <a href="${href(ctx, 'contact/')}">contact page</a>.</p>`;

function privacy(ctx) {
  return legalPage(ctx, {
    title: 'Privacy Policy',
    path: 'privacy-policy/',
    description: `How ${site.name} collects, uses and protects personal information submitted through dtspk.com.`,
    intro: `This Privacy Policy explains how ${site.name} (“DTS”, “we”, “us”) collects, uses and protects information when you visit dtspk.com or contact us.`,
    sections: [
      ['Information We Collect', `<p>We only collect information you choose to give us, and limited technical data needed to run the website:</p>
        <ul>
          <li><strong>Contact form data</strong> — your name, email address, company, phone number, the service you are interested in and your message.</li>
          <li><strong>Communications</strong> — information you share when you email, call or message us.</li>
          <li><strong>Technical data</strong> — standard server logs such as IP address, browser type and pages visited, used for security and performance.</li>
        </ul>`],
      ['How We Use Your Information', `<ul>
          <li>To respond to your enquiry and prepare quotes or proposals.</li>
          <li>To provide, manage and support services you have engaged us for.</li>
          <li>To keep our website secure and improve how it works.</li>
          <li>To meet legal, accounting or regulatory obligations.</li>
        </ul>
        <p>We do not sell or rent your personal information, and we do not send marketing emails without your consent.</p>`],
      ['Third-Party Services', `<p>Contact form submissions are sent directly from our own web server to our company email; no third-party form service is involved.</p>
        <p>We use these third parties to display parts of the website:</p>
        <ul>
          <li><strong>Google Fonts</strong> and <strong>Google Maps</strong> — deliver fonts and the map on our contact page; Google may receive your IP address when these load.</li>
          ${site.recaptchaSiteKey ? '<li><strong>Google reCAPTCHA</strong> — protects our forms from spam; Google may receive your IP address and browser information and set cookies when a form loads.</li>' : ''}
        </ul>
        <p>These providers process data under their own privacy policies.</p>`],
      ['Cookies', `<p>Our website does not use advertising or tracking cookies. Third-party services such as Google Maps may set their own cookies when their content loads. You can block or delete cookies in your browser settings.</p>`],
      ['Data Retention', `<p>We keep enquiry information for as long as needed to respond to you and manage any resulting business relationship, and afterwards only as long as required for legal or accounting purposes.</p>`],
      ['Data Security', `<p>We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet is completely secure, but we work to protect your data and limit access to people who need it.</p>`],
      ['Your Rights', `<p>You may ask us to access, correct or delete the personal information we hold about you, or to stop contacting you. Email <a href="mailto:${site.email}">${site.email}</a> and we will respond within a reasonable time.</p>`],
      ['Children’s Privacy', `<p>Our website and services are intended for businesses and are not directed at children under 13. We do not knowingly collect information from children.</p>`],
      ['Changes to This Policy', `<p>We may update this Privacy Policy from time to time. The “Last updated” date at the top shows when it was last changed.</p>`],
      ['Contact Us', contactBlock(ctx)],
    ],
  });
}

function terms(ctx) {
  return legalPage(ctx, {
    title: 'Terms of Service',
    path: 'terms-of-service/',
    description: `Terms governing the use of the ${site.name} website, dtspk.com.`,
    intro: `These Terms of Service govern your use of dtspk.com, operated by ${site.name} (“DTS”, “we”, “us”). By using the website you agree to these terms.`,
    sections: [
      ['Use of the Website', `<p>You may use this website for lawful purposes only. You agree not to misuse it — including attempting to gain unauthorised access, interfering with its operation, or submitting false or harmful content through our forms.</p>`],
      ['Information on the Website', `<p>Content on this website is provided for general information about DTS and our services. We work to keep it accurate and up to date, but it does not constitute a binding offer. Service scope, pricing and timelines are agreed only in a written proposal or contract.</p>`],
      ['Services & Project Agreements', `<p>Any software, web, mobile, infrastructure or other services we provide are governed by a separate written agreement, proposal or statement of work. If those terms conflict with these Terms of Service, the project agreement prevails.</p>`],
      ['Intellectual Property', `<p>The website design, text, graphics and the DTS name and logo are owned by ${site.name} unless otherwise stated. Client names, logos and trademarks shown in our client list and case studies belong to their respective owners and are used to describe work we have delivered. You may not copy or reuse website content without our written permission.</p>`],
      ['Case Studies & Client References', `<p>Case studies describe projects delivered by DTS based on our records. Features and technologies mentioned refer to the scope at the time of delivery and may have changed since.</p>`],
      ['Third-Party Links', `<p>The website may link to third-party websites such as social media profiles. We are not responsible for the content or practices of those websites.</p>`],
      ['Limitation of Liability', `<p>The website is provided “as is”. To the extent permitted by law, DTS is not liable for any indirect or consequential loss arising from use of, or inability to use, this website or reliance on its content.</p>`],
      ['Governing Law', `<p>These terms are governed by the laws of Pakistan. Any disputes are subject to the exclusive jurisdiction of the courts of Karachi, Sindh.</p>`],
      ['Changes to These Terms', `<p>We may update these terms from time to time. Continued use of the website after changes are published means you accept the updated terms.</p>`],
      ['Contact Us', contactBlock(ctx)],
    ],
  });
}

module.exports = { privacy, terms };
