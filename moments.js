/* Moments: one sliding row, random order on every visit.
   Photos: Images/gallery_1 ... gallery_15 (jpg, jpeg, png or webp). */
(function () {
  var TOTAL = 15;          // raise this when you add more photos
  var SPEED = 45;          // pixels per second
  var CAPTIONS = {};       // optional, e.g. {1: 'Blood drive', 4: 'Diwali visit'}

  var old = document.getElementById('gal');
  if (!old) return;
  var box = document.createElement('div');
  box.id = 'gal';
  old.replaceWith(box);

  var css = document.createElement('style');
  css.textContent =
    '#gal{margin-top:var(--s1)}' +
    '.mrow{display:flex;overflow-x:auto;scrollbar-width:none;padding-block:8px;cursor:grab}' +
    '.mrow::-webkit-scrollbar{display:none}' +
    '.mc{flex:none;width:clamp(230px,30vw,420px);margin-right:var(--gap);position:relative;border-radius:28px;overflow:hidden;transition:transform .4s}' +
    '.mc:hover,.mc:focus-visible{transform:scale(1.02)}' +
    '.mc .ph{aspect-ratio:4/5;border-radius:0;cursor:zoom-in}' +
    '.mc p{position:absolute;left:0;right:0;bottom:0;padding:48px 20px 18px;color:#fff;font-weight:800;pointer-events:none;background:linear-gradient(transparent,rgba(0,0,0,.7))}' +
    '.mc p:empty{display:none}' +
    '.mbar{display:flex;justify-content:flex-end;gap:10px;margin-top:var(--s0)}' +
    '.mbar button{min-width:44px;height:44px;padding:0 18px;border-radius:999px;background:var(--paper);font-weight:800;text-align:center}' +
    '@media(prefers-reduced-motion:reduce){.mc{transition:none}}';
  document.head.appendChild(css);

  // Find which photos exist
  function find(n) {
    var ext = ['jpg', 'jpeg', 'JPG', 'JPEG', 'png', 'PNG', 'webp'];
    return new Promise(function (done) {
      (function next(i) {
        if (i >= ext.length) return done(null);
        var im = new Image();
        im.onload = function () { done({ src: im.src, cap: CAPTIONS[n] || '' }); };
        im.onerror = function () { next(i + 1); };
        im.src = 'Images/gallery_' + n + '.' + ext[i];
      })(0);
    });
  }

  var jobs = [];
  for (var n = 1; n <= TOTAL; n++) jobs.push(find(n));

  Promise.all(jobs).then(function (all) {
    var pics = all.filter(Boolean);
    if (!pics.length) { box.textContent = 'Photos coming soon.'; return; }

    // Random order (Fisher-Yates shuffle)
    for (var i = pics.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pics[i]; pics[i] = pics[j]; pics[j] = t;
    }

    var row = document.createElement('div');
    row.className = 'mrow';
    box.appendChild(row);

    function card(p) {
      var c = document.createElement('div');
      c.className = 'mc';
      c.tabIndex = 0;
      c.innerHTML = '<figure class="ph ok" data-done="1"><img alt=""></figure><p></p>';
      c.querySelector('img').src = p.src;
      c.querySelector('p').textContent = p.cap;
      c.querySelector('img').alt = p.cap || 'Club moment';
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') c.querySelector('.ph').click();
      });
      row.appendChild(c);
    }

    // Repeat the set until it is wider than the screen, then double it for a seamless loop
    var set = pics.slice();
    while (set.length < 8) set = set.concat(pics);
    set.concat(set).forEach(card);

    var bar = document.createElement('div');
    bar.className = 'mbar';
    bar.innerHTML = '<button aria-label="Previous photos">‹</button><button>Pause</button><button aria-label="Next photos">›</button>';
    box.appendChild(bar);
    var btn = bar.children;

    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var paused = still, hover = false, holdUntil = 0, x = 0, last = 0;
    if (still) btn[1].textContent = 'Play';

    function hold() { holdUntil = performance.now() + 2500; }
    function step(dir) { hold(); row.scrollBy({ left: dir * row.children[0].offsetWidth, behavior: 'smooth' }); }
    btn[0].onclick = function () {
      var half = row.scrollWidth / 2;
      if (row.scrollLeft < row.children[0].offsetWidth) row.scrollLeft += half;
      step(-1);
    };
    btn[1].onclick = function () { paused = !paused; btn[1].textContent = paused ? 'Play' : 'Pause'; };
    btn[2].onclick = function () { step(1); };

    row.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
    row.addEventListener('pointerleave', function () { hover = false; });
    ['touchstart', 'touchmove', 'touchend', 'wheel'].forEach(function (ev) {
      row.addEventListener(ev, hold, { passive: true });
    });

    // Photos travel from right to left
    function tick(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      var half = row.scrollWidth / 2;
      var busy = paused || hover || now < holdUntil || row.querySelector(':focus-visible') || document.querySelector('dialog[open]');
      if (busy) x = row.scrollLeft;
      else { x += SPEED * dt; row.scrollLeft = x; }
      if (row.scrollLeft >= half) { row.scrollLeft -= half; x -= half; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
