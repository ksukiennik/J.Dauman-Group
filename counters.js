/* Count-up figures for .nums2 blocks */
(function () {
  var reduce = false; // always animate, even with system 'reduce motion' on
  var items = [].slice.call(document.querySelectorAll('.nums2 > div'));
  if (!items.length) return;

  items.forEach(function (d) {
    var b = d.querySelector('b'); if (!b) return;
    var m = b.textContent.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (m) {
      d._c = { b: b, pre: m[1], val: parseFloat(m[2].replace(/,/g, '')), dec: (m[2].split('.')[1] || '').length, comma: m[2].indexOf(',') > -1, suf: m[3], text: b.textContent };
      b.setAttribute('aria-label', b.textContent);
      b.style.fontVariantNumeric = 'tabular-nums';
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
    var t0 = null, dur = 2200;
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
  }, { threshold: 0.25 });
  items.forEach(function (d) { io.observe(d); });
})();
