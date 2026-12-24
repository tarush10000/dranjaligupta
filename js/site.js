(function () {
  // Phone menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Family photos: choosing one shows what that family wrote
  var photos = document.querySelectorAll('.strip button'), said = document.querySelectorAll('.said');
  function show(i) {
    photos.forEach(function (p, n) { p.setAttribute('aria-pressed', n === i); });
    said.forEach(function (s, n) { s.hidden = n !== i; });
  }
  photos.forEach(function (p, i) { p.addEventListener('click', function () { show(i); }); });
  if (photos.length) show(0);

  // Clinic visit: the photos, the arrows and the list of stops stay in step
  var visit = document.querySelector('.visit');
  if (visit) {
    var track = visit.querySelector('.visit-track'), count = track.children.length;
    var stops = visit.querySelectorAll('.visit-stops li'), bar = visit.querySelector('.visit-arrows');
    var arrows = bar.querySelectorAll('button'), at = 0, wait;
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    bar.hidden = false;
    var mark = function () {
      stops.forEach(function (li, i) {
        li.classList.toggle('is-on', i === at);
        li.querySelector('button').setAttribute('aria-pressed', i === at);
      });
      arrows[0].disabled = at === 0;
      arrows[1].disabled = at === count - 1;
    };
    var go = function (n) {
      at = Math.max(0, Math.min(count - 1, n));
      track.scrollTo({ left: at * track.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' });
      mark();
    };
    arrows[0].addEventListener('click', function () { go(at - 1); });
    arrows[1].addEventListener('click', function () { go(at + 1); });
    stops.forEach(function (li, i) { li.querySelector('button').addEventListener('click', function () { go(i); }); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
    });
    track.addEventListener('scroll', function () {
      clearTimeout(wait);
      wait = setTimeout(function () { at = Math.round(track.scrollLeft / track.clientWidth); mark(); }, 120);
    });
    mark();
  }

  // Videos load only when someone presses play
  document.querySelectorAll('.videos a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube.com/embed/' + a.dataset.video + '?autoplay=1';
      f.title = a.dataset.title;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      var frame = a.querySelector('.frame');
      frame.replaceChildren(f);
      a.replaceWith(frame, a.dataset.title);
      f.focus();
    });
  });
})();
