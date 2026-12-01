const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Custom cursor (desktop pointers only) ---------- */
const cursor = $('#cursor');
const ring = $('#cursorRing');
if (cursor && ring && matchMedia('(pointer:fine)').matches) {
  document.body.classList.add('has-cursor');
  let mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  });
  (function animRing() {
    rx += (mx - rx) * .11; ry += (my - ry) * .11;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();
  document.addEventListener('mouseover', e => {
    const hot = e.target.closest('a,button,select,.s-card,.cs-card,.mv,.cl-chip');
    cursor.style.transform = hot ? 'translate(-50%,-50%) scale(2.8)' : 'translate(-50%,-50%) scale(1)';
    cursor.style.opacity = hot ? '.35' : '1';
    ring.style.width = ring.style.height = hot ? '56px' : '36px';
    ring.style.borderColor = hot ? 'rgba(56,189,248,.5)' : 'rgba(56,189,248,.3)';
  });
}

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
  for (let i = 0; i < 140; i++) {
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
function onScroll() {
  nav.classList.toggle('solid', scrollY > 40);
  if (!sectionLinks.length) return;
  let current = null;
  sectionLinks.forEach(a => {
    const el = document.getElementById(a.dataset.section);
    if (el) { const r = el.getBoundingClientRect(); if (r.top <= 90 && r.bottom >= 90) current = a; }
  });
  sectionLinks.forEach(a => a.classList.toggle('active', a === current));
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

/* ---------- Team bars ---------- */
const team = $('#team');
if (team) {
  const teamObs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    $$('.bar-fill').forEach(b => b.style.width = b.dataset.w + '%');
    teamObs.disconnect();
  }, { threshold: .12 });
  teamObs.observe(team);
}

/* ---------- Clients carousel ---------- */
const clients = [
  { src: 'images/changan_150x150.webp', name: 'Changan' },
  { src: 'images/kcci.png', name: 'KCCI' },
  { src: 'images/lucky.png', name: 'Lucky Cement' },
  { src: 'images/Abu-Ghazaleh-Intellectual-Property.jpg', name: 'Abu-Ghazaleh IP' },
  { src: 'images/tip.png', name: 'Textile Institute' },
  { src: 'images/enar.png', name: 'Enar Petrotech' },
  { src: 'images/kh_international.jpg', name: 'KH International' },
  { src: 'images/kwt.jpg', name: 'Karachi Water Tech' },
  { src: 'images/maanew.png', name: 'Maa International' },
  { src: 'images/mazayaholding.png', name: 'Mazaya Holding' },
  { src: 'images/nexgenme.jpg', name: 'NexGen Technologies' },
  { src: 'images/Pakistan-Automobile.jpg', name: 'Pakistan Automobile' },
  { src: 'images/uniferoz-pharma.png', name: 'Uniferoz Pharma' },
  { src: 'images/indigo.png', name: 'Indigo' },
  { src: 'images/Permaculture-Research-Institute.png', name: 'Permaculture Research' },
  { src: 'images/zaytunacrop.png', name: 'Zaytuna Farm' },
  { src: 'images/mob-logo.png', name: 'Smart Machine' },
  { src: 'images/over-IP_150x150.jpg', name: 'Over IP' },
  { src: 'images/Isra.jpg', name: 'Islamic Scholars Academy' },
  { src: 'images/Henx1.jpg', name: 'HENX Investment' },
];
const track = $('#clTrack');
if (track) {
  [...clients, ...clients].forEach((c, i) => {
    const chip = document.createElement('div');
    chip.className = 'cl-chip';
    if (i >= clients.length) chip.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.src = c.src; img.alt = c.name; img.title = c.name; img.loading = 'lazy';
    img.onerror = () => {
      img.remove();
      const span = document.createElement('span');
      span.className = 'cl-name'; span.textContent = c.name;
      chip.appendChild(span);
    };
    chip.appendChild(img);
    track.appendChild(chip);
  });
  const scroller = $('.cl-scroll');
  scroller.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
  scroller.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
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

    const label = btn.textContent;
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
      } else {
        const data = await res.json().catch(() => ({}));
        showToast('Error', data.message || 'Something went wrong. Please try again.', 'var(--amber)');
      }
    } catch (err) {
      showToast('Error', 'Could not send. Check your connection.', 'var(--amber)');
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
});
