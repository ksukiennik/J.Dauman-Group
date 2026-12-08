{
  // Pixel-tile map: lon/lat polygons projected into a 600x430 box, filled with brand tiles
  const X = lon => (lon + 11) * 16.67, Y = lat => (59.4 - lat) * 37;
  const P = a => a.map(([lo, la]) => [X(lo), Y(la)]);
  const GB = P([[-5.7,50.1],[-3,50.6],[1.4,51.2],[1.7,52.7],[0.2,53.5],[-0.5,54.5],[-1.6,55.6],[-2,57.6],[-3.3,58.6],[-5,58.6],[-6,56.5],[-5,55],[-3.2,54.5],[-3,53.4],[-4.6,53.3],[-4.6,52.1],[-5.3,51.7],[-3.5,51.4],[-4.5,51.1]]);
  const IE = P([[-10,51.6],[-6.2,52.2],[-6,53.9],[-5.6,54.6],[-7.3,55.3],[-8.5,55],[-10,54.2],[-9.8,53],[-10.4,52]]);
  const PL = P([[14.2,53.9],[16,54.3],[18.6,54.8],[19.6,54.4],[23.3,54.3],[23.9,53.2],[23.6,52.1],[23.2,51.2],[24.1,50.8],[22.6,49.1],[19.5,49.4],[18.8,49.5],[16.9,50.4],[16.4,50.7],[15,51],[14.6,51.8],[14.1,52.8]]);
  const EU = P([[-4.8,47],[-4.8,48.3],[-1.5,48.7],[1.6,50.9],[3.5,51.4],[4.8,53.2],[8.6,53.6],[8.8,55],[8.3,57],[10.5,57.7],[10.9,56.3],[12.3,54.4],[14.2,53.9],[16,54.3],[18.6,54.8],[21,55.3],[21.1,56.8],[23.5,57.2],[25.5,58],[25.5,47]]);
  const inside = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const C = 14, out = [];
  for (let y = 0; y < 430; y += C) for (let x = 0; x < 600; x += C) {
    const cx = x + C / 2, cy = y + C / 2, r = rnd();
    let f = null, o = 1;
    if (inside(cx, cy, PL)) { f = 'var(--pl)'; o = .72 + r * .28; }
    else if (inside(cx, cy, GB)) { f = 'var(--gb)'; o = .75 + r * .25; }
    else if (inside(cx, cy, IE)) { if (r < .7) { f = 'var(--gb)'; o = .4; } }
    else if (inside(cx, cy, EU)) { if (r < .55) { f = 'var(--land)'; o = .5 + r * .5; } }
    else if (r < .05) { f = 'var(--sea)'; o = .8; }
    if (f) out.push(`<rect x="${x + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" fill="${f}" opacity="${o.toFixed(2)}"/>`);
  }
  const L = [X(-0.13), Y(51.5)], W = [X(21), Y(52.23)], K = [X(19.94), Y(50.06)];
  const dot = ([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="var(--tea-ink)" stroke-width="1.2"/><rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="var(--tea-ink)"/>`;
  const mx = (L[0] + W[0]) / 2, my = Math.min(L[1], W[1]) - 90;
  out.push(`<path class="route-line" d="M${L[0]} ${L[1]} Q ${mx} ${my} ${W[0]} ${W[1]}" fill="none" stroke="var(--tea-ink)" stroke-width="2" stroke-linecap="round"/>`);
  out.push(`<path class="route-line" d="M${W[0]} ${W[1]} L ${K[0]} ${K[1]}" fill="none" stroke="var(--tea-ink)" stroke-width="1.5" stroke-linecap="round"/>`);
  out.push(dot(L), dot(W), dot(K));
  out.push(`<text x="${L[0]}" y="${L[1] + 34}" text-anchor="middle">London</text>`);
  out.push(`<text x="${W[0] - 18}" y="${W[1] - 18}" text-anchor="end">Warsaw</text>`);
  out.push(`<text x="${K[0] - 18}" y="${K[1] + 30}" text-anchor="end">Kraków</text>`);
  document.getElementById('map').innerHTML = out.join('');


  // Situation tabs, with arrow-key support
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const show = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    }
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  // Form: buttons pre-select the matching option; preview-only submit
  const form = document.getElementById('f'), err = document.getElementById('er'), done = document.getElementById('dn');
  for (const a of document.querySelectorAll('[data-goal]')) a.addEventListener('click', () => {
    const g = a.dataset.goal;
    if (g === 'checklist' || g === 'webinar') { document.getElementById('ck').checked = true; return; }
    const r = form.querySelector('input[name=goal][value="' + g + '"]'); if (r) r.checked = true;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = ['nm', 'co', 'pr'].every(id => document.getElementById(id).value.trim()) && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(document.getElementById('em').value.trim());
    err.style.display = ok ? 'none' : 'block';
    if (!ok) return;
    // For the web developer: send to the CRM / enquiry inbox here (include preferred language and UTM parameters), then confirm.
    done.style.display = 'block'; done.scrollIntoView({ block: 'nearest' });
  });
}
