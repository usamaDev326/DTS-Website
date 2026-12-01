const cursor=document.getElementById('cursor');
const ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cursor.style.left=mx+'px';cursor.style.top=my+'px';
});
function animRing(){
  rx+=(mx-rx)*.11;ry+=(my-ry)*.11;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
}
animRing();
document.querySelectorAll('a,button,.s-card,.mv,.cl-chip').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    cursor.style.transform='translate(-50%,-50%) scale(2.8)';cursor.style.opacity='.35';
    ring.style.width='56px';ring.style.height='56px';ring.style.borderColor='rgba(56,189,248,.5)';
  });
  el.addEventListener('mouseleave',()=>{
    cursor.style.transform='translate(-50%,-50%) scale(1)';cursor.style.opacity='1';
    ring.style.width='36px';ring.style.height='36px';ring.style.borderColor='rgba(56,189,248,.3)';
  });
});

const aurora=document.getElementById('aurora');
function makeAuroraLine(){
  const el=document.createElement('div');
  el.className='aurora-line';
  const top=Math.random()*100;
  const dur=24+Math.random()*32;
  const delay=Math.random()*30;
  const width=220+Math.random()*440;
  el.style.cssText=`top:${top}%;width:${width}px;left:0;animation-duration:${dur}s;animation-delay:-${delay}s;opacity:${0.18+Math.random()*.7};`;
  aurora.appendChild(el);
}
for(let i=0;i<20;i++) makeAuroraLine();

const starsEl=document.getElementById('stars');
function makeStars(){
  for(let i=0;i<140;i++){
    const s=document.createElement('div');
    s.className='star';
    const sz=Math.random()<.68?1:Math.random()<.5?1.5:2;
    const dur=2+Math.random()*5;
    s.style.cssText=`width:${sz}px;height:${sz}px;top:${Math.random()*100}%;left:${Math.random()*100}%;animation-duration:${dur}s;animation-delay:-${Math.random()*dur}s;`;
    starsEl.appendChild(s);
  }
}
makeStars();

window.addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('solid',scrollY>40);
  ['home','about','services','clients','team','contact'].forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    const r=el.getBoundingClientRect();
    document.querySelectorAll('.n-links a').forEach(a=>{
      if(a.getAttribute('href')==='#'+id)
        a.classList.toggle('active',r.top<=80&&r.bottom>=80);
    });
  });
});

function toggleMob(){
  document.getElementById('burger').classList.toggle('open');
  document.getElementById('mobMenu').classList.toggle('open');
}
function closeMob(){
  document.getElementById('burger').classList.remove('open');
  document.getElementById('mobMenu').classList.remove('open');
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href').slice(1);
    const el=document.getElementById(id);
    if(el){e.preventDefault();el.scrollIntoView({behavior:'smooth'});closeMob();}
  });
});

const ro=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');});
},{threshold:.08});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

const teamObs=new IntersectionObserver(([e])=>{if(e.isIntersecting)animBars()},{threshold:.12});
teamObs.observe(document.getElementById('team'));
let barsOn=false;
function animBars(){
  if(barsOn)return;barsOn=true;
  document.querySelectorAll('.bar-fill').forEach(b=>b.style.width=b.dataset.w+'%');
}

const clients=[
  {src:'images/changan_150x150.webp',name:'Changan'},
  {src:'images/kcci.png',name:'KCCI'},
  {src:'images/lucky.png',name:'Lucky Cement'},
  {src:'images/Abu-Ghazaleh-Intellectual-Property.jpg',name:'Abu-Ghazaleh IP'},
  {src:'images/tip.png',name:'Textile Institute'},
  {src:'images/enar.png',name:'Enar Petrotech'},
  {src:'images/kh_international.jpg',name:'KH International'},
  {src:'images/kwt.jpg',name:'Karachi Water Tech'},
  {src:'images/maanew.png',name:'Maa International'},
  {src:'images/mazayaholding.png',name:'Mazaya Holding'},
  {src:'images/nexgenme.jpg',name:'NexGen Technologies'},
  {src:'images/Pakistan-Automobile.jpg',name:'Pakistan Automobile'},
  {src:'images/uniferoz-pharma.png',name:'Uniferoz Pharma'},
  {src:'images/indigo.png',name:'Indigo'},
  {src:'images/Permaculture-Research-Institute.png',name:'Permaculture Research'},
  {src:'images/zaytunacrop.png',name:'Zaytuna Farm'},
  {src:'images/mob-logo.png',name:'Smart Machine'},
  {src:'images/over-IP_150x150.jpg',name:'Over IP'},
  {src:'images/Isra.jpg',name:'Islamic Scholars Academy'},
  {src:'images/Henx1.jpg',name:'HENX Investment'},
];

function buildClients(){
  const track=document.getElementById('clTrack');
  const all=[...clients,...clients];
  all.forEach(c=>{
    const chip=document.createElement('div');
    chip.className='cl-chip';
    const img=document.createElement('img');
    img.src=c.src;
    img.alt=c.name;
    img.loading='lazy';
    img.onerror=function(){
      this.style.display='none';
      const span=document.createElement('span');
      span.className='cl-name';
      span.textContent=c.name;
      chip.appendChild(span);
    };
    chip.appendChild(img);
    track.appendChild(chip);
  });
}
buildClients();

document.querySelector('.cl-scroll').addEventListener('mouseenter',()=>{
  document.getElementById('clTrack').style.animationPlayState='paused';
});
document.querySelector('.cl-scroll').addEventListener('mouseleave',()=>{
  document.getElementById('clTrack').style.animationPlayState='running';
});

document.getElementById('navLogoImg').onerror=function(){
  this.parentElement.innerHTML=`<div class="n-logo-fallback"><svg class="n-logo-mark" viewBox="0 0 36 36" fill="none"><defs><linearGradient id="lG" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#2dd4bf"/></linearGradient></defs><rect width="36" height="36" rx="9" fill="url(#lG)"/><path d="M9 10h8c4.418 0 8 3.134 8 7s-3.582 7-8 7H9V10z" fill="#050811" opacity=".9"/><rect x="9" y="26" width="18" height="2.5" rx="1.25" fill="#050811" opacity=".7"/></svg><div class="n-logo-name">Dynamics Technology Systems<em>IT & SOFTWARE SOLUTIONS</em></div></div>`;
};
document.getElementById('orbLogo').onerror=function(){
  this.style.display='none';
  this.parentElement.innerHTML+='<span style="font-family:Syne,sans-serif;font-weight:800;font-size:1.1rem;background:linear-gradient(120deg,#38bdf8,#2dd4bf);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">DTS</span>';
};
document.getElementById('ftLogoImg').onerror=function(){
  this.parentElement.innerHTML=`<svg style="width:28px;height:28px" viewBox="0 0 28 28" fill="none"><defs><linearGradient id="fG" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#2dd4bf"/></linearGradient></defs><rect width="28" height="28" rx="7" fill="url(#fG)"/><path d="M6 8h6c3.3 0 6 2.24 6 5s-2.7 5-6 5H6V8z" fill="#050811" opacity=".9"/><rect x="6" y="20" width="14" height="2" rx="1" fill="#050811" opacity=".7"/></svg><div><div class="ft-logo-name">DYNAMICS TECHNOLOGY SYSTEMS</div><div style="font-size:.54rem;color:var(--muted);letter-spacing:.1em;margin-top:2px;font-family:'JetBrains Mono',monospace">IT & SOFTWARE SOLUTIONS</div></div>`;
};

const mData={
  web:{title:'Web Design & Development',body:`
    <p>Your website is the visible face of your business. <span class="dts-highlight">Dynamics Technology Systems</span> crafts visually striking, high-performance sites optimized for conversions and user experience.</p>
    <p><strong style="color:var(--sky);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;font-family:'JetBrains Mono',monospace">What's Included</strong></p>
    <ul>
      <li>Custom UI/UX design tailored to your brand</li>
      <li>Responsive design across all devices</li>
      <li>CMS integration (WordPress, custom)</li>
      <li>E-commerce with payment gateway integration</li>
      <li>SEO optimization and performance tuning</li>
      <li>Ongoing maintenance and support</li>
    </ul>`},
  sw:{title:'Software Development',body:`
    <p>We develop customized solutions specific to each organization's needs, beginning with in-depth requirement analysis to ensure every feature delivers business value.</p>
    <ul>
      <li>ERP, CRM, and business management systems</li>
      <li>POS systems for retail and hospitality</li>
      <li>API development and third-party integrations</li>
      <li>Legacy system modernization</li>
      <li>Cloud-based SaaS applications</li>
    </ul>`},
  mob:{title:'Mobile App Development',body:`
    <p>Professional mobile apps with special emphasis on usability, speed, and great user experience across iOS and Android.</p>
    <ul>
      <li>Native iOS (Swift) and Android (Kotlin) apps</li>
      <li>Cross-platform (Flutter, React Native)</li>
      <li>UI/UX design with intuitive navigation</li>
      <li>Push notifications, offline support</li>
      <li>App Store & Google Play deployment</li>
    </ul>`},
  it:{title:'IT Infrastructure Design',body:`
    <p>We design and implement robust IT infrastructure tailored to your business scale — from small offices to enterprise networks.</p>
    <ul>
      <li>Network design, setup & management</li>
      <li>Server setup (on-premise and cloud)</li>
      <li>Cybersecurity and firewall configuration</li>
      <li>Data backup and disaster recovery</li>
      <li>Cloud migration (AWS, Azure, GCP)</li>
    </ul>`},
  att:{title:'Time & Attendance Solutions',body:`
    <p>Efficient time tracking systems for organizations of all sizes — eliminate manual timekeeping and automate payroll data processing.</p>
    <ul>
      <li>Biometric fingerprint & face recognition</li>
      <li>Real-time attendance tracking & reporting</li>
      <li>Shift scheduling and roster management</li>
      <li>Leave management and approval workflows</li>
      <li>Payroll export and HR system integration</li>
      <li>Multi-branch and multi-location support</li>
    </ul>`},
  bot:{title:'AI Chatbot Development',body:`
    <p>Intelligent conversational bots that automate customer support, generate qualified leads, and engage your audience 24/7 without human intervention.</p>
    <ul>
      <li>Website chatbots for support and lead capture</li>
      <li>WhatsApp Business API bots</li>
      <li>AI-powered FAQ and knowledge base bots</li>
      <li>E-commerce order tracking bots</li>
      <li>Custom NLP solutions</li>
      <li>CRM, ERP, and helpdesk integration</li>
    </ul>`}
};

function openM(id){
  const d=mData[id];if(!d)return;
  document.getElementById('m-content').innerHTML=`
    <h2>${d.title}</h2>
    ${d.body}
    <a href="#contact" class="btn-p" style="margin-top:20px;display:inline-flex;font-size:.79rem" onclick="closeAll();setTimeout(()=>document.getElementById('contact').scrollIntoView({behavior:'smooth'}),200);return false">Request This Service →</a>
  `;
  document.getElementById('overlay').classList.add('on');
  document.body.style.overflow='hidden';
}
function closeM(e){if(e.target===document.getElementById('overlay'))closeAll()}
function closeAll(){document.getElementById('overlay').classList.remove('on');document.body.style.overflow=''}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});


async function sendForm() {
  const n = document.getElementById('fn').value.trim();
  const e = document.getElementById('fe').value.trim();
  const m = document.getElementById('fm').value.trim();

  if (!n || !e || !m) {
    showToast('Missing Fields', 'Please fill in name, email, and message.', 'var(--amber)');
    return;
  }
  if (!/\S+@\S+\.\S+/.test(e)) {
    showToast('Invalid Email', 'Please enter a valid email address.', 'var(--amber)');
    return;
  }

  const formData = {
    name: n,
    email: e,
    company: document.getElementById('fc').value.trim(),
    service: document.getElementById('fs').value,
    message: m
  };

  try {
    const response = await fetch('https://formspree.io/f/mkoyyezy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      showToast('Message Sent ✓', "We'll get back to you within 24 hours.", 'var(--teal)');
      ['fn', 'fe', 'fc', 'fs', 'fm'].forEach(id => document.getElementById(id).value = '');
    } else {
      showToast('Error', 'Something went wrong. Please try again.', 'var(--amber)');
    }
  } catch (err) {
    showToast('Error', 'Could not send. Check your connection.', 'var(--amber)');
  }

}
function showToast(t,b,c){
  const toast=document.getElementById('toast');
  document.getElementById('toast-t').textContent=t;
  document.getElementById('toast-t').style.color=c||'var(--teal)';
  document.getElementById('toast-b').textContent=b;
  toast.classList.add('on');
  setTimeout(()=>toast.classList.remove('on'),4500);
}