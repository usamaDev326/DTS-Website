// Small helpers shared by templates.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const initials = name => name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');

// Link to a page by its site path ('' = home, 'contact/' etc.), relative to the current page.
const href = (ctx, path) => (ctx.root + path) || './';

// Link to a section on the Home page — plain '#id' when already on Home.
const homeAnchor = (ctx, id) => (ctx.isHome ? `#${id}` : `${ctx.root || './'}#${id}`);

module.exports = { esc, initials, href, homeAnchor };
