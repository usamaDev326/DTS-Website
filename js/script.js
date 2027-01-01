const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Nav: solid on scroll + active section (Home page) ---------- */
const nav = $('#nav');
const sectionLinks = $$('.n-links a[data-section]').filter(a => a.getAttribute('href').startsWith('#'));
// Measure first, then change classes, once per frame (no forced layout while scrolling)
let scrollQueued = false;
function onScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    let current = null;
    sectionLinks.forEach(a => {
      const el = document.getElementById(a.dataset.section);
      if (el) { const r = el.getBoundingClientRect(); if (r.top <= 90 && r.bottom >= 90) current = a; }
    });
    nav.classList.toggle('solid', scrollY > 40);
    sectionLinks.forEach(a => a.classList.toggle('active', a === current));
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const burger = $('#burger');
const mobMenu = $('#mobMenu');
function setMob(open) {
  burger.classList.toggle('open', open);
  mobMenu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMob(!mobMenu.classList.contains('open')));
$$('a', mobMenu).forEach(a => a.addEventListener('click', () => setMob(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMob(false); });

// Services / Products lists in the mobile menu: slide open and closed, only one open at a time
function slideGroup(g, open) {
  if (g._anim) g._anim.cancel();
  const sum = g.querySelector('summary');
  const from = g.offsetHeight;
  if (open) g.open = true;
  const to = open ? g.scrollHeight : sum.offsetHeight;
  g.classList.toggle('is-open', open);
  g.style.overflow = 'hidden';
  g._anim = g.animate({ height: [from + 'px', to + 'px'] }, { duration: 280, easing: 'cubic-bezier(.4,0,.2,1)' });
  g._anim.onfinish = () => { if (!open) g.open = false; g.style.overflow = ''; g._anim = null; };
}
$$('.mob-group', mobMenu).forEach(g => {
  g.querySelector('summary').addEventListener('click', e => {
    e.preventDefault();
    const open = !g.classList.contains('is-open');
    if (open) $$('.mob-group.is-open', mobMenu).forEach(o => o !== g && slideGroup(o, false));
    slideGroup(g, open);
  });
});

/* ---------- Smooth scroll for same-page anchors ---------- */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = id && document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', '#' + id); }
  });
});

/* ---------- Reveal on scroll ---------- */
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); ro.unobserve(e.target); } });
}, { threshold: .08 });
$$('.rv').forEach(el => ro.observe(el));

/* ---------- Clients carousel ---------- */
const clients = [
  { src: 'images/clients/changan-pakistan.webp', name: 'Changan Pakistan' },
  { src: 'images/clients/kcci.webp', name: 'Karachi Chamber of Commerce & Industry' },
  { src: 'images/clients/lucky.webp', name: 'Lucky Cement' },
  { src: 'images/clients/agip.webp', name: 'Abu-Ghazaleh IP' },
  { src: 'images/clients/tip.webp', name: 'Textile Institute' },
  { src: 'images/clients/enar.webp', name: 'Enar Petrotech' },
  { src: 'images/clients/kh-international.webp', name: 'KH International' },
  { src: 'images/clients/kwt.webp', name: 'Karachi Water Tech' },
  { src: 'images/clients/maa.webp', name: 'Maa International' },
  { src: 'images/clients/mazaya.webp', name: 'Mazaya Holding' },
  { src: 'images/clients/nexgen.webp', name: 'NexGen Technologies' },
  { src: 'images/clients/pakistan-automobile.webp', name: 'Pakistan Automobile' },
  { src: 'images/clients/uniferoz.webp', name: 'Uniferoz Pharma' },
  { src: 'images/clients/indigo.webp', name: 'Indigo' },
  { src: 'images/clients/permaculture.webp', name: 'Permaculture Research' },
  { src: 'images/clients/zaytuna.webp', name: 'Zaytuna Farm' },
  { src: 'images/clients/smart-machine.webp', name: 'Smart Machine' },
  { src: 'images/clients/over-ip.webp', name: 'Over IP' },
  { src: 'images/clients/isra.webp', name: 'Islamic Scholars Academy' },
  { src: 'images/clients/henx.webp', name: 'HENX Investment' },
  { src: 'images/clients/jamjoom-medical.png', name: 'Jamjoom Medical Solutions' },
  { src: 'images/clients/waterverse.png', name: 'Waterverse Purified' }, // white text recoloured dark for the white panel
  { src: 'images/clients/ensol.png', name: 'ENSOL Engineering Solutions' },
  { src: 'images/clients/machinoweb.webp', name: 'MachinoWeb' },
];
// Two rows moving in opposite directions; each row is repeated once so the loop is seamless.
const rows = [$('#clTrack'), $('#clTrack2')];
if (rows[0] && rows[1]) {
  const half = Math.ceil(clients.length / 2);
  [clients.slice(0, half), clients.slice(half)].forEach((list, r) => {
    const track = rows[r];
    [...list, ...list].forEach((c, i) => {
      const chip = document.createElement('div');
      chip.className = 'cl-chip';
      if (i >= list.length) chip.setAttribute('aria-hidden', 'true');
      const img = document.createElement('img');
      img.dataset.src = c.src; img.alt = c.name; img.title = c.name; img.decoding = 'async';
      if (c.dark) img.classList.add('cl-dark');
      // Same visual weight for every logo: wide logos get more width, tall/square ones less.
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight;
        const k = (c.scale || 1) * (matchMedia('(max-width: 768px)').matches ? 0.74 : 1); // smaller cards on phones
        const AREA = 11000 * k * k, MAX_W = 208 * k, MAX_H = 102 * k;
        let w = Math.sqrt(AREA * ratio), h = w / ratio;
        if (w > MAX_W) { w = MAX_W; h = w / ratio; }
        if (h > MAX_H) { h = MAX_H; w = h * ratio; }
        img.style.width = Math.round(w) + 'px'; img.style.height = Math.round(h) + 'px';
      };
      img.onerror = () => {
        img.remove();
        const span = document.createElement('span');
        span.className = 'cl-name'; span.textContent = c.name;
        chip.appendChild(span);
      };
      chip.appendChild(img);
      track.appendChild(chip);
    });
  });
  const panel = $('.cl-panel');
  // All logos load together when the panel comes near the screen, and the rows only start
  // moving once every logo has its final size. (Logos loading one by one while a row moves
  // change the row's length, which made the lower, reversed row jump.)
  const imgs = $$('img', panel);
  let left = imgs.length;
  const settle = () => { if (--left === 0) panel.classList.add('cl-go'); };
  imgs.forEach(img => { img.addEventListener('load', settle); img.addEventListener('error', settle); });
  const clObs = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    clObs.disconnect();
    imgs.forEach(img => { img.src = img.dataset.src; });
  }, { rootMargin: '600px' });
  clObs.observe(panel);
  panel.addEventListener('mouseenter', () => rows.forEach(t => t.style.animationPlayState = 'paused'));
  panel.addEventListener('mouseleave', () => rows.forEach(t => t.style.animationPlayState = 'running'));
}

/* ---------- Case study filters ---------- */
const csGrid = $('#csGrid');
if (csGrid) {
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    $$('.filter').forEach(b => { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn); });
    $$('.cs-card', csGrid).forEach(card => {
      card.hidden = f !== 'all' && !card.dataset.services.split(' ').includes(f);
    });
  }));
}

/* ---------- Contact forms (sent by send-mail.php) ---------- */
function showToast(title, body, color) {
  const toast = $('#toast');
  $('#toast-t').textContent = title;
  $('#toast-t').style.color = color || 'var(--teal)';
  $('#toast-b').textContent = body;
  toast.classList.add('on');
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove('on'), 4500);
}

// Custom dropdown for the form <select>s: the native list can't be styled, so a button + list is
// drawn on top. The real <select> stays in the form (hidden) and is what gets submitted.
$$('.fg select').forEach(sel => {
  const dd = document.createElement('div');
  dd.className = 'dd';
  sel.parentNode.insertBefore(dd, sel);
  dd.appendChild(sel);
  sel.classList.add('dd-native');
  sel.tabIndex = -1;
  sel.setAttribute('aria-hidden', 'true');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'dd-btn';
  btn.id = sel.id;            // the <label for> now points at the button
  sel.id = sel.id + '-native';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  const list = document.createElement('div');
  list.className = 'dd-list';
  list.setAttribute('role', 'listbox');
  dd.append(btn, list);

  const items = [];
  const addOpt = (o, parent) => {
    const it = document.createElement('div');
    it.className = 'dd-opt';
    it.setAttribute('role', 'option');
    it.textContent = o.textContent;
    it.dataset.value = o.value;
    it.addEventListener('click', () => { choose(it); close(); btn.focus(); });
    parent.appendChild(it);
    items.push(it);
  };
  [...sel.children].forEach(ch => {
    if (ch.tagName === 'OPTGROUP') {
      const g = document.createElement('div');
      g.className = 'dd-group';
      g.innerHTML = `<div class="dd-group-label"></div>`;
      g.firstChild.textContent = ch.label;
      [...ch.children].forEach(o => addOpt(o, g));
      list.appendChild(g);
    } else if (ch.value !== '') addOpt(ch, list);  // the empty "Select a service" is only the button text
  });

  const sync = () => {
    const o = sel.options[sel.selectedIndex];
    btn.textContent = o ? o.textContent : '';
    btn.classList.toggle('empty', !sel.value);
    items.forEach(it => it.setAttribute('aria-selected', String(it.dataset.value === sel.value && !!sel.value)));
  };
  const choose = it => { sel.value = it.dataset.value; sel.dispatchEvent(new Event('change', { bubbles: true })); };
  let active = -1;
  const setActive = i => {
    items.forEach(x => x.classList.remove('active'));
    active = (i + items.length) % items.length;
    items[active].classList.add('active');
    items[active].scrollIntoView({ block: 'nearest' });
  };
  const open = () => {
    $$('.dd.open').forEach(o => o !== dd && o.classList.remove('open'));
    dd.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    setActive(Math.max(0, items.findIndex(x => x.dataset.value === sel.value)));
  };
  const close = () => { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };

  btn.addEventListener('click', () => (dd.classList.contains('open') ? close() : open()));
  btn.addEventListener('keydown', e => {
    const isOpen = dd.classList.contains('open');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) return open();
      setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if ((e.key === 'Enter' || e.key === ' ') && isOpen) {
      e.preventDefault(); choose(items[active]); close();
    } else if (e.key === 'Escape' || e.key === 'Tab') close();
  });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) close(); });
  sel.addEventListener('change', sync);
  sync();
});

// reCAPTCHA: Google's script is loaded only when a form comes near the screen.
let captchaReady;
function loadCaptcha() {
  return captchaReady = captchaReady || new Promise((resolve, reject) => {
    window.onCaptchaLoad = () => resolve(window.grecaptcha);
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?onload=onCaptchaLoad&render=explicit';
    s.async = true;
    s.onerror = () => reject(new Error('reCAPTCHA blocked'));
    document.head.appendChild(s);
  });
}
const captchaObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const box = e.target;
  captchaObs.unobserve(box);
  loadCaptcha().then(g => {
    // Invisible reCAPTCHA: no box in the form. Google checks the visitor when the form is sent
    // and shows a picture test only if something looks suspicious.
    box.dataset.widget = g.render(box, {
      sitekey: box.dataset.sitekey,
      size: 'invisible',
      badge: 'inline',
      callback: token => { if (box._done) box._done(token); },
      'error-callback': () => { if (box._done) box._done(null); },
      'expired-callback': () => { if (box._done) box._done(null); },
    });
  }).catch(() => {
    box.textContent = 'The security check could not load. Please turn off your ad blocker or email info@dtspk.com.';
  });
}), { rootMargin: '400px' });
$$('.f-captcha').forEach(b => captchaObs.observe(b));

// Runs the invisible check and gives back a token, or null if the visitor closed the picture test.
// Google has no "closed" event, so we watch its test window: it is hidden again when closed.
function captchaToken(box, widget) {
  return new Promise(resolve => {
    let finished = false, shown = false, obs, timer, poll;
    const done = token => {
      if (finished) return;
      finished = true;
      box._done = null;
      if (obs) obs.disconnect();
      clearTimeout(timer);
      clearInterval(poll);
      resolve(token || null);
    };
    box._done = done;
    const watch = () => {
      $$('iframe[src*="recaptcha/api2/bframe"],iframe[src*="recaptcha/enterprise/bframe"]').forEach(f => {
        const holder = f.parentNode && f.parentNode.parentNode;
        if (!holder || holder._watched) return;
        holder._watched = true;
        obs = obs || new MutationObserver(check);
        obs.observe(holder, { attributes: true, attributeFilter: ['style'] });
      });
      check();
    };
    function check() {
      const open = $$('iframe[src*="bframe"]').some(f => {
        const h = f.parentNode && f.parentNode.parentNode;
        return h && getComputedStyle(h).visibility === 'visible';
      });
      if (open) shown = true;
      else if (shown) setTimeout(() => done(null), 400); // closed without solving (a solved test sends the token first)
    }
    grecaptcha.reset(widget);
    grecaptcha.execute(widget);
    poll = setInterval(watch, 400); // Google adds its test window after the first check
    // No answer and no test on screen after 20 seconds: give the button back
    timer = setTimeout(() => { if (!shown) done(null); }, 20000);
  });
}

// Demo forms: the heading follows the product chosen in the list ("DeepDMS demo" → "Request a DeepDMS Demo").
$$('.js-form[data-demo]').forEach(form => {
  const sel = form.elements.service, h = $('h4', form);
  sel.addEventListener('change', () => { if (sel.value) { const n = sel.value.replace(/ demo$/i, ''); const span = document.createElement('span'); span.className = 'f-prod'; span.textContent = n; h.replaceChildren('Request ' + (/^[aeiou]/i.test(n) ? 'an ' : 'a '), span, ' Demo'); } });
});

// Phone fields: country list with flags (intl-tel-input, kept in vendor/). Loaded only when a form comes near the screen.
// The number rules for every country (utils.js, ~60 KB compressed) load only once someone uses a phone field.
const itiRoot = (document.querySelector('script[src*="js/script.js"]').getAttribute('src') || '').replace(/js\/script\.js.*$/, '');
let itiLoading = null, utilsLoading = null;
function loadIti() {
  if (!itiLoading) itiLoading = new Promise((ok, fail) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = itiRoot + 'vendor/intl-tel-input/css/intlTelInput.min.css';
    document.head.append(l);
    const s = document.createElement('script');
    s.src = itiRoot + 'vendor/intl-tel-input/js/intlTelInput.min.js';
    s.onload = ok;
    s.onerror = fail;
    document.head.append(s);
  });
  return itiLoading;
}
function loadUtils() {
  if (!utilsLoading) utilsLoading = loadIti()
    .then(() => window.intlTelInput.attachUtils(() => import(new URL(itiRoot + 'vendor/intl-tel-input/js/utils.js', location.href).href)))
    .catch(() => {}); // rules missing: a simple length check is used instead
  return utilsLoading;
}
function initTel(input) {
  return loadIti().then(() => {
    if (input._iti) return;
    input._iti = window.intlTelInput(input, {
      initialCountry: 'pk',
      separateDialCode: true,
      countrySearch: true,
      strictMode: true, // digits only, and no more digits than the chosen country allows
      countryOrder: ['pk', 'ae', 'sa', 'kw', 'qa', 'om', 'bh', 'gb', 'us', 'ca', 'au'],
      placeholderNumberPolicy: 'OFF',
    });
  }).catch(() => {}); // library missing: the plain phone field still works
}
const telInputs = $$('.js-form input[type="tel"]');
if (telInputs.length) {
  const telIo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { telIo.unobserve(e.target); initTel(e.target); } }), { rootMargin: '600px' });
  telInputs.forEach(i => {
    telIo.observe(i);
    i.addEventListener('focus', () => { initTel(i); loadUtils(); }, { once: true });
  });
}

// Form checks. Each problem is shown under its own field; the toast is kept for sent / server errors.
function setFieldError(field, msg) {
  if (field.classList.contains('dd-native')) field = $('.dd-btn', field.closest('.dd')); // custom dropdown: mark its button
  const fg = field.closest('.fg');
  let el = $('.f-err', fg);
  if (!msg) {
    fg.classList.remove('invalid');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('p');
    el.className = 'f-err';
    el.id = field.id + '-err';
    fg.append(el);
  }
  el.textContent = msg;
  fg.classList.add('invalid');
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', el.id);
}
function phoneError(tel) {
  const v = tel.value.trim();
  if (!v) return 'Please enter your phone number.';
  const iti = tel._iti;
  const ok = iti && window.intlTelInput.utils ? iti.isValidNumber() : null;
  if (ok === true) return '';
  if (ok === false) {
    const c = iti.getSelectedCountry();
    return c ? `This number doesn't look right for ${c.name}.` : 'Please choose a country and check the number.';
  }
  const digits = v.replace(/\D/g, '').length;
  return digits < 7 || digits > 15 ? 'Please enter a valid phone number.' : '';
}
const FIELD_CHECKS = {
  name: f => f.value.trim() ? '' : 'Please enter your name.',
  email: f => !f.value.trim() ? 'Please enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()) ? '' : 'Please enter a valid email address.',
  phone: phoneError,
  service: f => f.value ? '' : f.form.hasAttribute('data-demo') ? 'Please choose a product.' : 'Please choose what you are interested in.',
};
function checkField(field) {
  const msg = FIELD_CHECKS[field.name](field);
  setFieldError(field, msg);
  return !msg;
}
function checkForm(form) {
  let first = null;
  Object.keys(FIELD_CHECKS).forEach(n => { const f = form.elements[n]; if (f && !checkField(f) && !first) first = f; });
  return first;
}

// Form data to send. The phone number is sent in full international form (+923331234567).
function formData(form) {
  const fd = new FormData(form);
  const tel = $('input[type="tel"]', form);
  const num = (fd.get('phone') || '').trim();
  if (tel && tel._iti && num && !num.startsWith('+')) {
    const full = window.intlTelInput.utils ? tel._iti.getNumber() : '';
    const c = tel._iti.getSelectedCountry();
    if (full) fd.set('phone', full);
    else if (c && c.dialCode) fd.set('phone', '+' + c.dialCode + ' ' + num.replace(/^0+/, ''));
  }
  return fd;
}

$$('.js-form').forEach(form => {
  // After the first try, each field is checked again as it is corrected.
  Object.keys(FIELD_CHECKS).forEach(n => {
    const f = form.elements[n];
    if (!f) return;
    const recheck = () => { if (form.dataset.tried) checkField(f); };
    f.addEventListener('input', recheck);
    f.addEventListener('blur', recheck);
    if (n === 'phone') f.addEventListener('countrychange', recheck);
    if (n === 'service') f.addEventListener('change', recheck);
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('.f-submit', form);
    form.dataset.tried = '1';
    const tel = form.elements.phone;
    if (tel && tel.value.trim()) { await initTel(tel); await loadUtils(); }
    const bad = checkForm(form);
    if (bad) {
      bad.focus();
      return;
    }

    if (btn.disabled) return; // already verifying or sending
    const captcha = $('.f-captcha', form);
    const widget = captcha && captcha.dataset.widget !== undefined ? Number(captcha.dataset.widget) : null;
    const label = btn.innerHTML;
    if (captcha) {
      if (widget === null) {
        showToast('Security Check', 'The security check is still loading. Please try again in a moment.', 'var(--amber)');
        return;
      }
      btn.disabled = true;
      btn.textContent = 'Verifying…';
      const token = await captchaToken(captcha, widget);
      if (!token) { // test closed or failed: let the visitor try again
        showToast('Security Check', 'The security check was not completed. Please press the button again.', 'var(--amber)');
        btn.disabled = false;
        btn.innerHTML = label;
        return;
      }
    }

    btn.disabled = true;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData(form),
      });
      if (res.ok) {
        showToast('Message Sent ✓', "We'll get back to you within 24 hours.", 'var(--teal)');
        const keepService = form.elements.service.value;
        form.reset();
        delete form.dataset.tried;
        $$('.fg.invalid', form).forEach(fg => setFieldError($('[aria-invalid]', fg), ''));
        if (form.classList.contains('compact')) form.elements.service.value = keepService;
        form.elements.service.dispatchEvent(new Event('change')); // update the custom dropdown's label
      } else {
        const data = await res.json().catch(() => ({}));
        showToast('Error', data.message || 'Something went wrong. Please try again.', 'var(--amber)');
      }
    } catch (err) {
      showToast('Error', 'Could not send. Check your connection.', 'var(--amber)');
    } finally {
      btn.disabled = false;
      if (widget !== null) grecaptcha.reset(widget); // each tick is valid for one attempt
      btn.innerHTML = label;
    }
  });
});

/* ---------- Home hero slider ---------- */
const hs = $('#heroSlider');
if (hs) {
  const slides = $$('.hs-slide', hs), tabs = $$('.hs-tabs button', hs);
  let cur = 0;
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { const on = k === cur; s.classList.toggle('is-on', on); s.inert = !on; s.setAttribute('aria-hidden', String(!on)); });
    tabs.forEach((t, k) => { const on = k === cur; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); });
  };
  go(0);
  tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
  $('.hs-prev', hs).addEventListener('click', () => go(cur - 1));
  $('.hs-next', hs).addEventListener('click', () => go(cur + 1));
  // The active tab's progress line runs for the slide's time; when it ends, the next slide shows.
  tabs.forEach(t => $('i', t).addEventListener('animationend', () => go(cur + 1)));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) hs.classList.add('no-auto');
  // Keeps running under the mouse; only pauses while a keyboard user is inside it
  const pause = on => hs.classList.toggle('paused', on);
  hs.addEventListener('focusin', () => pause(true));
  hs.addEventListener('focusout', e => { if (!hs.contains(e.relatedTarget)) pause(false); });
  // Swipe on phones
  let x0 = null;
  hs.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  hs.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
}

/* ---------- Home video: loads when it comes near, plays only while on screen ---------- */
const vd = $('.vd-video');
if (vd) {
  const btn = $('.vd-toggle');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userPaused = still;
  const show = playing => {
    btn.innerHTML = playing ? '<span class="i-pause"></span>' : '<span class="i-play"></span>';
    btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
  };
  show(!still);
  btn.addEventListener('click', () => {
    if (!vd.src) vd.src = vd.dataset.src;
    if (vd.paused) { userPaused = false; vd.play().catch(() => {}); show(true); }
    else { userPaused = true; vd.pause(); show(false); }
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      if (!vd.src) vd.src = vd.dataset.src;
      if (!userPaused) vd.play().catch(() => show(false));
    } else if (!vd.paused) vd.pause();
  }, { rootMargin: '200px 0px', threshold: 0 }).observe(vd);
}

/* ---------- Home: scroll effects ---------- */
if (document.body.classList.contains('v2')) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal: section heads, cards and blocks rise in as they come into view
  const groups = ['.sx-head', '.ab-grid > *', '.ab-mv > *', '.vd > *', '.bn-box', '.sv', '.pg-card', '.wk-card', '.ind-card', '.tk', '.owner-section', '.px-inner > *', '#clients .cl-head', '#contact .contact-head'];
  $$(groups.map(g => '.v2 ' + g).join(',')).forEach(el => {
    if (el.classList.contains('rv')) return;
    const sibs = [...el.parentElement.children].filter(c => c.matches(el.tagName.toLowerCase() + (el.className ? '.' + el.className.trim().split(/\s+/)[0] : '')));
    const i = Math.min(sibs.indexOf(el), 3);
    el.classList.add('rv'); if (i > 0) el.classList.add('d' + i);
    ro.observe(el);
  });

  // Progress line, parallax band
  const bar = document.createElement('div');
  bar.className = 'scroll-bar'; document.body.appendChild(bar);
  const px = $$('.px-band');
  let ticking = false;
  const frame = () => {
    ticking = false;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    if (!calm) px.forEach(b => {
      const r = b.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1 … 1 around the middle of the screen
      $('.px-img', b).style.transform = `translate3d(0,${(p * -12).toFixed(2)}%,0)`;
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame);
  frame();

  // Hero numbers count up once
  $$('.hx-stats dt').forEach(dt => {
    const m = dt.textContent.match(/^(\d+)(.*)$/);
    if (!m || calm) return;
    const end = +m[1], rest = m[2], t0 = performance.now(), dur = 1400;
    dt.style.minWidth = dt.offsetWidth + 'px';
    const step = t => {
      const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      dt.textContent = Math.round(end * e) + rest;
      if (k < 1) requestAnimationFrame(step);
    };
    dt.textContent = '0' + rest;
    requestAnimationFrame(step);
  });

  // Service cards: light follows the mouse
  $$('.v2 .s-card, .v2 .feat, .v2 .sx-card, .v2 .pp-card, .ind-card, .v2 .cs-card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));
}

/* ---------- Home services tabs ---------- */
const sv = $('#svTabs');
if (sv) {
  const tabs = $$('.sv-tab', sv), panels = $$('.sv-panel', sv);
  let cur = 0, timer = null, stopped = false;
  const show = i => {
    cur = i;
    tabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', String(k === i)); });
    const stacked = matchMedia('(max-width: 768px)').matches; // phones show every service, one under another
    panels.forEach((p, k) => { p.classList.toggle('is-on', k === i); p.inert = !stacked && k !== i; });
  };
  show(0);
  const isDesk = matchMedia('(hover: hover)').matches;
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => { stopped = true; show(k); });
    if (isDesk) t.addEventListener('mouseenter', () => { stopped = true; show(k); });
  });
  // Moves on by itself every few seconds while on screen, until the visitor picks one
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && !stopped) timer = setInterval(() => { if (stopped) return clearInterval(timer); show((cur + 1) % tabs.length); }, 5000);
    }, { threshold: .4 }).observe(sv);
  }
}

/* ---------- Product screens gallery ---------- */
$$('[data-gal]').forEach(g => {
  const tabs = $$('.pp-gal-tabs button', g), shots = $$('.pp-gal-shots img', g);
  let cur = 0, auto = true;
  const show = i => { cur = i; tabs.forEach((t, k) => { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', String(k === i)); }); shots.forEach((s, k) => s.classList.toggle('is-on', k === i)); };
  tabs.forEach((t, k) => t.addEventListener('click', () => { auto = false; show(k); }));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let timer;
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting && auto) timer = setInterval(() => auto ? show((cur + 1) % tabs.length) : clearInterval(timer), 4000);
    }, { threshold: .4 }).observe(g);
  }
});

/* ---------- About: the vision compass points at the mouse ---------- */
const compass = $('.bn-vision');
if (compass && matchMedia('(hover: hover)').matches) {
  const needle = $('.needle', compass), art = $('.mv-art', compass);
  compass.addEventListener('pointermove', e => {
    const r = art.getBoundingClientRect();
    const deg = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI + 90;
    needle.style.transform = `rotate(${deg.toFixed(0)}deg)`;
  });
  compass.addEventListener('pointerleave', () => { needle.style.transform = ''; });
}
