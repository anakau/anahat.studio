// Homepage extras for the black version (from the Streams test):
// mini stars in the background, and on each lily stem a black outline copy
// (so crossing stems stay separate) plus one thin black shade line nudged
// towards the bottom-right (light from top-left), following the stem.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const OUTLINE_SCALE = 1.25, LINE_W = 0.07, LINE_SHIFT = 0.27;

  // Stars: static dots drawn once per resize on a fixed canvas, plus a dozen that twinkle.
  (function stars() {
    const c = document.getElementById('stars');
    if (!c) return;
    function draw() {
      const dpr = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
      c.width = w * dpr; c.height = h * dpr;
      const g = c.getContext('2d');
      g.scale(dpr, dpr);
      const n = Math.round(w * h / 5500);
      for (let k = 0; k < n; k++) {
        const size = Math.random() < 0.85 ? 1 : 2;
        g.fillStyle = `rgba(255,255,255,${(0.2 + Math.random() * 0.6).toFixed(2)})`;
        g.fillRect(Math.round(Math.random() * w), Math.round(Math.random() * h), size, size);
      }
    }
    draw();
    let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
    for (let k = 0; k < 12; k++) {
      const st = document.createElement('i');
      st.className = 'star-twinkle';
      st.style.left = (Math.random() * 100).toFixed(2) + 'vw';
      st.style.top = (Math.random() * 100).toFixed(2) + 'vh';
      st.style.setProperty('--d', (2.5 + Math.random() * 3).toFixed(2) + 's');
      st.style.setProperty('--delay', (-Math.random() * 5).toFixed(2) + 's');
      document.body.insertBefore(st, c.nextSibling);
    }
  })();

  // Stem outline + shade line, kept in sync with lily-pool.js's animated stems.
  const pairs = [];
  document.querySelectorAll('#scene path[id^="stemPath"], #scene-mobile path[id^="stemPath"]').forEach(stem => {
    const w = parseFloat(stem.getAttribute('stroke-width'));
    const o = document.createElementNS(NS, 'path');
    o.setAttribute('class', 'stem-outline');
    o.setAttribute('fill', 'none');
    o.setAttribute('stroke', '#000');
    o.setAttribute('stroke-linecap', 'butt');
    o.setAttribute('stroke-width', w * OUTLINE_SCALE);
    stem.parentNode.insertBefore(o, stem);
    const shade = document.createElementNS(NS, 'path');
    shade.setAttribute('class', 'stem-shade');
    shade.setAttribute('fill', 'none');
    shade.setAttribute('stroke', '#000');
    shade.setAttribute('stroke-linecap', 'butt');
    shade.setAttribute('stroke-width', w * LINE_W);
    shade.setAttribute('transform', `translate(${w * LINE_SHIFT},${w * LINE_SHIFT})`);
    stem.after(shade);
    pairs.push([stem, o, shade]);
  });
  if (!pairs.length) return;
  (function sync() {
    pairs.forEach(([stem, ...copies]) => {
      const d = stem.getAttribute('d');
      if (d && copies[0].getAttribute('d') !== d) copies.forEach(c => c.setAttribute('d', d));
    });
    requestAnimationFrame(sync);
  })();
})();
