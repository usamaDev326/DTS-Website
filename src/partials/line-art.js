// Background for page banners: many thin curved lines sweeping in from the right,
// in the site's blue and teal. Two groups turn very slowly in opposite directions (CSS).
function lineArt(stops = ['#1a66c9', '#38bdf8', '#2dd4bf'], id = 'laG') {
  const ring = (i, n) => {
    const rx = 260 + i * 24, ry = 150 + i * 15, rot = -28 + i * 1.3;
    const op = (0.55 - (i / n) * 0.4).toFixed(2);
    return `<ellipse cx="1180" cy="620" rx="${rx}" ry="${ry}" transform="rotate(${rot.toFixed(1)} 1180 620)" stroke-opacity="${op}"/>`;
  };
  const N = 34;
  const a = [], b = [];
  for (let i = 0; i < N; i++) (i % 2 ? b : a).push(ring(i, N));
  return `<svg class="la" viewBox="0 0 1200 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${stops[0]}"/><stop offset=".55" stop-color="${stops[1]}"/><stop offset="1" stop-color="${stops[2]}"/></linearGradient>
  </defs>
  <g fill="none" stroke="url(#${id})" stroke-width="1.1">
    <g class="la-a">${a.join('')}</g>
    <g class="la-b">${b.join('')}</g>
  </g>
</svg>`;
}
module.exports = { lineArt };
