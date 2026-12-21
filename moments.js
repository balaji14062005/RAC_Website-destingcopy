/* ===== Moments slideshow =====
   TO ADD A PHOTO: put it in the Images folder, then add one line below.
   TO REMOVE ONE: delete its line. Names are case sensitive (.jpg is not .JPG). */
var PHOTOS = [
  ['gallery_1.JPG', 'Title of the event', 'Short summary and details'],   // [file name, title, summary]
  ['gallery_2.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_3.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_4.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_5.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_6.JPG', 'Title of the event', 'Short summary and details'],
  ['gallery_7.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_8.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_9.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_10.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_11.jpg', 'Title of the event', 'Short summary and details'],
  ['gallery_12.jpeg', 'Title of the event', 'Short summary and details'],
  ['gallery_13.jpeg', 'Title of the event', 'Short summary and details'],
  ['gallery_14.JPG', 'Title of the event', 'Short summary and details'],
  ['gallery_15.jpg', 'Title of the event', 'Short summary and details'],
];
var SECONDS = 4;       // time each photo stays
var RANDOM = true;     // false = show in the order above

/* Mac-style arrow cursor on the whole page (delete this block to undo) */
(function () {
  var arrow = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="28" viewBox="0 0 20 28"><path d="M2 2v20l5-4.6 3.4 8 3.8-1.6-3.4-7.8H18z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  var c = document.createElement('style');
  c.textContent = '*,*::before,*::after{cursor:url("data:image/svg+xml,' + encodeURIComponent(arrow) + '") 2 2,default!important}';
  document.head.appendChild(c);
})();

(function () {
  var old = document.getElementById('gal');
  if (!old || !PHOTOS.length) return;
  var box = document.createElement('div');
  box.id = 'gal';
  old.replaceWith(box);

  var css = document.createElement('style');
  css.textContent =
    '#gal{margin:var(--s1) auto 0;max-width:960px;border-radius:24px;overflow:hidden;background:#0c1b3d}' +
    '.sv{position:relative;height:clamp(300px,42vw,460px);overflow:hidden;touch-action:pan-y}' +
    '.sl{position:absolute;inset:0;visibility:hidden;background:#0c1b3d}' +
    '.sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}' +
    '.sl div{position:absolute;left:0;right:0;bottom:0;padding:80px clamp(18px,4vw,44px) 22px;color:#fff;background:linear-gradient(transparent,rgba(12,27,61,.92))}' +
    '.sl h3{color:#fff;font-weight:600;font-size:clamp(1.5rem,3.4vw,2.6rem)}' +
    '.sl p{font-size:var(--sm);margin-top:8px;max-width:40em;line-height:1.45}' +
    '.sbar{display:flex;justify-content:flex-end;gap:8px;padding:12px 18px;background:#08122b;border-top:1px solid #8fa3c9}' +
    '.sbar button{width:42px;height:42px;border-radius:50%;background:#fff;color:#0c1b3d;font-weight:800;font-size:20px;display:grid;place-items:center}';
  document.head.appendChild(css);

  var pics = PHOTOS.slice();
  if (RANDOM) for (var k = pics.length - 1; k > 0; k--) {
    var j = Math.floor(Math.random() * (k + 1)), t = pics[k];
    pics[k] = pics[j]; pics[j] = t;
  }

  box.innerHTML = '<div class="sv"></div><div class="sbar"><button aria-label="Previous photo">‹</button><button></button><button aria-label="Next photo">›</button></div>';
  var view = box.firstChild, btn = box.querySelectorAll('button');

  var slides = pics.map(function (p) {
    var s = document.createElement('div');
    s.className = 'sl';
    s.innerHTML = '<img><div><h3></h3><p></p></div>';
    s.querySelector('h3').textContent = p[1] || '';
    s.querySelector('p').textContent = p[2] || '';
    s.firstChild.alt = p[1] || 'Club moment';
    view.appendChild(s);
    return s;
  });

  var n = slides.length, at = 0, timer, hover = false, seen = false;
  var paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Load only the current photo and its neighbours, to save mobile data
  function load(i) {
    i = (i + n) % n;
    var img = slides[i].querySelectorAll('img');
    if (!img[0].getAttribute('src')) img[0].src = encodeURI('Images/' + pics[i][0]);
  }
  function place(s, x, move) {
    s.style.transition = move ? 'transform .8s ease' : 'none';
    s.style.transform = 'translateX(' + x + '%)';
  }
  function show(i) {
    at = i;
    if (seen) { load(i); load(i + 1); load(i - 1); }
  }
  // dir 1: new photo comes in from the right
  function go(dir) {
    if (n < 2) return;
    var out = slides[at];
    show((at + dir + n) % n);
    var inn = slides[at];
    slides.forEach(function (s) { s.style.visibility = s === out || s === inn ? 'visible' : 'hidden'; });
    place(inn, dir * 100, false);
    inn.offsetWidth;
    place(inn, 0, true);
    place(out, -dir * 100, true);
  }
  function restart() {
    clearInterval(timer);
    btn[1].textContent = paused ? '▶' : '❚❚';
    btn[1].setAttribute('aria-label', paused ? 'Play' : 'Pause');
    timer = setInterval(function () {
      if (!paused && !hover && seen && !document.hidden && !document.querySelector('dialog[open]')) go(1);
    }, SECONDS * 1000);
  }

  btn[0].onclick = function () { go(-1); restart(); };
  btn[2].onclick = function () { go(1); restart(); };
  btn[1].onclick = function () { paused = !paused; restart(); };
  view.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  view.addEventListener('pointerleave', function () { hover = false; });
  var sx = 0;
  view.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; }, { passive: true });
  view.addEventListener('touchend', function (e) {
    var d = e.changedTouches[0].clientX - sx;
    if (Math.abs(d) > 40) { go(d < 0 ? 1 : -1); restart(); }
  }, { passive: true });

  slides[0].style.visibility = 'visible';
  show(0);
  new IntersectionObserver(function (es) {
    seen = es[0].isIntersecting;
    if (seen) show(at);
  }, { rootMargin: '300px' }).observe(box);
  restart();
})();
