const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Background: aurora lines + stars ---------- */
const aurora = $('#aurora');
if (aurora) {
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'aurora-line';
    el.style.cssText = `top:${Math.random() * 100}%;width:${220 + Math.random() * 440}px;left:0;animation-duration:${24 + Math.random() * 32}s;animation-delay:-${Math.random() * 30}s;opacity:${0.18 + Math.random() * .7};`;
    aurora.appendChild(el);
  }
}
const starsEl = $('#stars');
if (starsEl) {
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() < .68 ? 1 : Math.random() < .5 ? 1.5 : 2;
    const dur = 2 + Math.random() * 5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;animation-duration:${dur}s;animation-delay:-${Math.random() * dur}s;`;
    starsEl.appendChild(s);
  }
}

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

/* ---------- Team donut: draws in when seen; hovering or tapping a service highlights it ---------- */
const donut = $('.dn');
if (donut) {
  const items = $$('.dn-item'), segs = $$('.dn-seg', donut);
  const num = $('#dnNum'), label = $('#dnName');
  const show = i => {
    items.forEach(b => b.classList.toggle('on', b.dataset.i === i));
    segs.forEach(s => s.classList.toggle('on', s.dataset.i === i));
    donut.classList.toggle('has-on', i !== null);
    const b = items.find(x => x.dataset.i === i);
    if (b) donut.style.setProperty('--sel', b.style.getPropertyValue('--c'));
    num.textContent = b ? $('b', b).textContent : '100%';
    label.textContent = b ? $('span', b).textContent : 'Our work by service';
  };
  items.forEach(b => {
    b.addEventListener('mouseenter', () => show(b.dataset.i));
    b.addEventListener('focus', () => show(b.dataset.i));
    b.addEventListener('click', () => show(b.classList.contains('on') && matchMedia('(hover:none)').matches ? null : b.dataset.i));
  });
  segs.forEach(s => s.addEventListener('mouseenter', () => show(s.dataset.i)));
  $('.dn-list').addEventListener('mouseleave', () => show(null));
  donut.addEventListener('mouseleave', () => show(null));
  const dnObs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    donut.classList.add('go');
    dnObs.disconnect();
  }, { threshold: .3 });
  dnObs.observe(donut);
}

/* ---------- Clients carousel ---------- */
const clients = [
  { src: 'images/clients/changan-pakistan.png', name: 'Changan Pakistan' },
  { src: 'images/clients/kcci.png', name: 'Karachi Chamber of Commerce & Industry' },
  { src: 'images/clients/lucky.png', name: 'Lucky Cement' },
  { src: 'images/clients/Abu-Ghazaleh-Intellectual-Property.png', name: 'Abu-Ghazaleh IP' },
  { src: 'images/clients/tip.png', name: 'Textile Institute' },
  { src: 'images/clients/enar.png', name: 'Enar Petrotech' },
  { src: 'images/clients/kh_international.png', name: 'KH International' },
  { src: 'images/clients/kwt.png', name: 'Karachi Water Tech' },
  { src: 'images/clients/maanew.png', name: 'Maa International' },
  { src: 'images/clients/mazayaholding.png', name: 'Mazaya Holding' },
  { src: 'images/clients/nexgenme.png', name: 'NexGen Technologies' },
  { src: 'images/clients/Pakistan-Automobile.png', name: 'Pakistan Automobile' },
  { src: 'images/clients/uniferoz-pharma.png', name: 'Uniferoz Pharma' },
  { src: 'images/clients/indigo.png', name: 'Indigo' },
  { src: 'images/clients/Permaculture-Research-Institute.png', name: 'Permaculture Research' },
  { src: 'images/clients/zaytunacrop.png', name: 'Zaytuna Farm' },
  { src: 'images/clients/mob-logo.png', name: 'Smart Machine' },
  { src: 'images/clients/over-IP_150x150.png', name: 'Over IP' },
  { src: 'images/clients/Isra.png', name: 'Islamic Scholars Academy' },
  { src: 'images/clients/Henx1.png', name: 'HENX Investment' },
  { src: 'images/clients/jamjoom-medical.png', name: 'Jamjoom Medical Solutions' },
  { src: 'images/clients/waterverse.png', name: 'Waterverse Purified' }, // white text recoloured dark for the white panel
  { src: 'images/clients/ensol.png', name: 'ENSOL Engineering Solutions' },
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
        const k = c.scale || 1, AREA = 5200 * k * k, MAX_W = 165 * k, MAX_H = 62 * k;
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

$$('.js-form').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = $('.f-submit', form);
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      showToast('Missing Fields', 'Please fill in name, email, and message.', 'var(--amber)');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'var(--amber)');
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
        body: new FormData(form),
      });
      if (res.ok) {
        showToast('Message Sent ✓', "We'll get back to you within 24 hours.", 'var(--teal)');
        const keepService = form.elements.service.value;
        form.reset();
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
