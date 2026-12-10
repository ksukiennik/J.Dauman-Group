/* Count-up figures and rising trend marks for .nums2 blocks */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [].slice.call(document.querySelectorAll('.nums2 > div'));
  if (!items.length) return;

  items.forEach(function (d) {
    var b = d.querySelector('b'); if (!b) return;
    var m = b.textContent.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (m) {
      d._c = { b: b, pre: m[1], val: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, comma: m[2].indexOf(',') > -1, suf: m[3], text: b.textContent };
      b.setAttribute('aria-label', b.textContent);
    }
    if (d.hasAttribute('data-grow')) {
      var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 132 64'); svg.setAttribute('class', 'trend'); svg.setAttribute('aria-hidden', 'true');
      var hs = [14, 22, 30, 42, 56], html = '';
      hs.forEach(function (h, i) { html += '<rect class="bar" style="--i:' + i + '" x="' + (i * 26 + 2) + '" y="' + (64 - h) + '" width="16" height="' + h + '"/>'; });
      html += '<path class="ln" d="M10 44 L36 36 L62 28 L88 16 L114 2"/><path class="ar" d="M104 1 L115 1 L115 12"/>';
      svg.innerHTML = html;
      b.insertAdjacentElement('afterend', svg);
    }
    if (!reduce && d._c) d._c.b.textContent = fmt(d._c, 0);
  });

  function fmt(c, v) {
    var s = v.toFixed(c.dec);
    if (c.comma) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return c.pre + s + c.suf;
  }
  function run(d) {
    d.classList.add('on');
    var c = d._c; if (!c || reduce) return;
    var t0 = null, dur = 1600;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      c.b.textContent = p < 1 ? fmt(c, c.val * e) : c.text;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!('IntersectionObserver' in window)) { items.forEach(run); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  items.forEach(function (d) { io.observe(d); });
})();
