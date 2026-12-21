{
  // Brand pixels: 45px baseline squares in tints and shades; 4 can join into one big square, 2 into a rectangle
  const tones = ['#c8b19a', '#e2d0be', '#f0e7de', '#b3946f', '#bdcde3', '#d7e1ee', '#97a9c2'];
  for (const box of document.querySelectorAll('.px')) {
    let s = +box.dataset.seed || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    const cols = +box.dataset.cols, rows = +box.dataset.rows, used = new Set(), out = [];
    box.style.width = `calc(var(--px)*${cols})`; box.style.height = `calc(var(--px)*${rows})`;
    const right = box.style.right === '0px';
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const edge = right ? (x + 1) / cols : 1 - x / cols;           // denser towards the outer edge
      if (used.has(x + ',' + y) || r() > .18 + edge * .32) continue;
      const k = r(), w = k < .12 && x + 1 < cols ? 2 : 1, h = k < .12 && y + 1 < rows ? 2 : (k > .9 && y + 1 < rows ? 2 : 1);
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) used.add((x + i) + ',' + (y + j));
      const c = k > .97 ? '#212347' : tones[Math.floor(r() * tones.length)];
      out.push(`<i style="left:calc(var(--px)*${x});top:calc(var(--px)*${y});width:calc(var(--px)*${w});height:calc(var(--px)*${h});background:${c};opacity:${(.6 + r() * .3).toFixed(2)}"></i>`);
    }
    box.innerHTML = out.join('');
  }


  // Sections "jump in" as they scroll into view (skipped when the visitor prefers reduced motion)
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const groups = '.nums2,.svcs-grid,.cards,.points,.offs,.people,.args,.track,.reasons,.orgs,.expect,.pathnav';
    const targets = [];
    document.querySelectorAll('main > section:not(:first-of-type) > .wrap, main > section:not(:first-of-type) > .wrap + .wrap').forEach(w => {
      w.classList.add('rv'); targets.push(w);
      w.querySelectorAll(groups).forEach(g => [...g.children].forEach((c, i) => { c.classList.add('rv-i'); c.style.setProperty('--d', (i * 90) + 'ms'); }));
    });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -12% 0px', threshold: .08});
    targets.forEach(t => io.observe(t));
  }
}
