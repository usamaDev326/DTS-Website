// Small pictures drawn with HTML and CSS (no images), used on service pages.
module.exports = {
  crm: `<div class="vz vz-crm" aria-hidden="true">
  <div class="vz-card">
    <div class="vz-title"><i></i>Sales pipeline</div>
    <div class="vz-cols">
      <div><small>New</small><b></b><b class="s"></b><b></b></div>
      <div><small>Qualified</small><b class="s"></b><b></b></div>
      <div><small>Proposal</small><b></b><b class="s"></b></div>
      <div><small>Won</small><b class="w"></b></div>
    </div>
  </div>
  <div class="vz-chip c1">Power Automate<span>Flow ran · approval sent</span></div>
  <div class="vz-chip c2">Power Pages<span>Customer portal live</span></div>
</div>`,
  chat: `<div class="vz vz-chat" aria-hidden="true">
  <div class="vz-card">
    <div class="vz-title"><i></i>Support assistant<em>Online</em></div>
    <div class="vz-msgs">
      <p class="me">Hi, can I book a service for my car tomorrow?</p>
      <p class="bot">Of course. Tomorrow we have 10:00 and 14:30 free. Which one suits you?</p>
      <p class="me">14:30 please.</p>
      <p class="bot">Booked for 14:30. You'll get a confirmation on WhatsApp.</p>
      <p class="bot dots"><span></span><span></span><span></span></p>
    </div>
  </div>
  <div class="vz-chip c3">Website · WhatsApp · Apps</div>
</div>`,
  app: `<div class="vz vz-app" aria-hidden="true">
  <div class="vz-web">
    <div class="vz-bar"><i></i><i></i><i></i></div>
    <div class="vz-web-body"><b class="hero"></b><div class="row"><b></b><b></b><b></b></div><b class="line"></b><b class="line s"></b></div>
  </div>
  <div class="vz-phone">
    <div class="notch"></div>
    <b class="banner"></b>
    <div class="tiles"><b></b><b></b><b></b><b></b></div>
    <b class="line"></b><b class="line s"></b>
    <div class="tab"><i></i><i></i><i></i><i></i></div>
  </div>
</div>`,
  sharepoint: `<div class="vz vz-sp" aria-hidden="true">
  <div class="vz-card">
    <div class="vz-title"><i></i>Procurement · Documents</div>
    <ul class="vz-files">
      <li><span class="f doc"></span><b></b><em class="ok">Approved</em></li>
      <li><span class="f xls"></span><b class="s"></b><em class="rv">In review</em></li>
      <li><span class="f pdf"></span><b></b><em class="ok">Approved</em></li>
      <li><span class="f doc"></span><b class="s"></b><em>Draft</em></li>
    </ul>
  </div>
  <div class="vz-chip c1">Approval flow<span>Sent to finance</span></div>
</div>`,
  software: `<div class="vz vz-erp" aria-hidden="true">
  <div class="vz-card">
    <div class="vz-title"><i></i>Operations</div>
    <div class="vz-mods">
      <span><i class="m1"></i>Sales</span><span><i class="m2"></i>Inventory</span><span><i class="m3"></i>Finance</span>
      <span><i class="m4"></i>HR</span><span><i class="m5"></i>POS</span><span><i class="m6"></i>Reports</span>
    </div>
  </div>
  <div class="vz-chip c2">API connected<span>Synced with your systems</span></div>
</div>`,
};
