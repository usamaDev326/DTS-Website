// Contact components: the full Contact section (Home, Contact page, case studies)
// and the compact quote form (service page hero). Both post to send-mail.php.
const site = require('../data/site');
const services = require('../data/services');
const products = require('../data/products');
const icons = require('./icons');
const { lineArt } = require('./line-art');
const { esc } = require('../lib');

let formCount = 0;

// Contact form. `source` is sent with the message so you know which page the lead came from.
// A `service` that isn't one of the six (e.g. a product demo) is added as an extra, pre-selected option.
// demo: true → product demo form: only products in the list, and the heading follows the chosen product.
function contactForm({ source, service = '', compact = false, title = 'Send a Message', submit = 'Send Message', demo = false, kicker = '', sub = '', single = false }) {
  // Options grouped as Services / Product demos (demo forms: products only).
  const opt = t => `<option value="${esc(t)}"${t === service ? ' selected' : ''}>${esc(t.replace(/ demo$/i, ''))}</option>`;
  const serviceTitles = services.map(s => s.title);
  const demoTitles = products.map(p => `${p.name} demo`);
  if (service && !serviceTitles.includes(service) && !demoTitles.includes(service)) demoTitles.push(service);
  const options = demo
    ? demoTitles.map(opt).join('')
    : `<optgroup label="Services">${serviceTitles.map(opt).join('')}</optgroup>
          <optgroup label="Product demos">${demoTitles.map(opt).join('')}</optgroup>`;
  const uid = ++formCount;
  const id = name => `f${uid}-${name}`;

  return `<form class="c-form js-form${compact ? ' compact' : ''}${single ? ' single' : ''}"${demo ? ' data-demo' : ''} action="${site.formEndpoint}" method="POST" novalidate>
      ${kicker ? `<div class="f-kicker">${kicker}</div>` : ''}<h4>${title}</h4>${sub ? `<p class="f-sub">${sub}</p>` : ''}
      <input type="hidden" name="page" value="${esc(source)}">
      <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="frow">
        <div class="fg"><label for="${id('n')}">Name <span class="req">*</span></label><input id="${id('n')}" name="name" type="text" autocomplete="name" required></div>
        <div class="fg"><label for="${id('e')}">Email <span class="req">*</span></label><input id="${id('e')}" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="frow">
        <div class="fg"><label for="${id('c')}">Company</label><input id="${id('c')}" name="company" type="text" autocomplete="organization"></div>
        <div class="fg"><label for="${id('p')}">Phone <span class="req">*</span></label><input id="${id('p')}" name="phone" type="tel" autocomplete="tel" required></div>
      </div>
      <div class="fg">
        <label for="${id('s')}">${demo ? 'Product' : 'Interested in'} <span class="req">*</span></label>
        <select id="${id('s')}" name="service" required>
          <option value="">${demo ? 'Select a product' : 'Select an option'}</option>
          ${options}
        </select>
      </div>
      <div class="fg"><label for="${id('m')}">Message</label><textarea id="${id('m')}" name="message"></textarea></div>
      ${site.recaptchaSiteKey ? `<div class="f-captcha" data-sitekey="${site.recaptchaSiteKey}"></div>` : ''}
      <button class="f-submit" type="submit">${submit}${icons.arrow()}</button>
      ${site.recaptchaSiteKey ? '<p class="f-legal">Protected by reCAPTCHA. Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy</a> &amp; <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms</a> apply.</p>' : ''}
    </form>`;
}

// Contact details list.
function contactInfo() {
  return `<div class="ci-list">
          <div class="ci">
            <div class="ci-ico">${icons.pin()}</div>
            <div class="ci-body"><div class="cil">Office</div><div class="civ">${site.address.line1},<br>${site.address.line2}, ${site.address.region}</div></div>
          </div>
          <div class="ci">
            <div class="ci-ico">${icons.phone()}</div>
            <div class="ci-body"><div class="cil">Office phone</div><div class="civ"><a href="${site.phoneHref}">${site.phone}</a></div></div>
          </div>
          <div class="ci">
            <div class="ci-ico">${icons.mail()}</div>
            <div class="ci-body"><div class="cil">Email</div><div class="civ"><a href="mailto:${site.email}">${site.email}</a></div></div>
          </div>
        </div>`;
}

function socialLinks() {
  return `<div class="soc">
          <a href="${site.social.facebook}" target="_blank" rel="noopener">${icons.facebook()}Facebook</a>
          <a href="${site.social.linkedin}" target="_blank" rel="noopener">${icons.linkedin()}LinkedIn</a>
        </div>`;
}

// The full Contact section — same content and design everywhere it appears.
function contactSection(ctx, { source, service = '' }) {
  return `<section id="contact" class="contact-sec">
  <div class="wrap pad">
    <div class="contact-head rv">
      <div class="tag tag-c">Contact</div>
      <h2>Let's <em>Work Together</em></h2>
      <p class="body-text" style="margin:14px auto 0">Have a project in mind? Reach out and the <span class="dts-highlight">${site.name}</span> team will respond within 24 hours.</p>
    </div>
    <div class="contact-grid rv">
      <div class="ct-info">
        ${lineArt(['#1a66c9', '#38bdf8', '#2dd4bf'], 'laC')}
        <h3 class="ci-title">Get In Touch</h3>
        <p class="ci-intro">Tell us what you want to build or improve. We'll get back to you with clear next steps.</p>
        ${contactInfo()}
        ${socialLinks()}
      </div>
      <div class="ct-form">
        ${contactForm({ source, service })}
      </div>
    </div>
  </div>
</section>`;
}

module.exports = { contactForm, contactInfo, socialLinks, contactSection };
