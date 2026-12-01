// 404 page — served by the host for unknown URLs, so it uses absolute ("/") paths.
const { layout } = require('../partials/layout');
const icons = require('../partials/icons');

module.exports = function notFound(ctx) {
  const body = `<section class="page-hero nf">
  <div class="wrap">
    <div class="nf-code">404</div>
    <h1>Page <em>not found</em></h1>
    <p class="lead">The page you're looking for doesn't exist or has moved.</p>
    <div class="hero-acts">
      <a href="/" class="btn-p">Back to Home ${icons.arrow()}</a>
      <a href="/contact/" class="btn-s">Contact Us</a>
    </div>
  </div>
</section>`;
  return layout(ctx, { title: 'Page Not Found', description: 'The page you are looking for could not be found.', body });
};
