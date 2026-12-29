(function () {
  var nav = document.getElementById('navbar');
  var menu = document.getElementById('menu');
  var open = document.querySelector('.hamburger');
  var close = menu.querySelector('.close-btn');

  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 100); }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(show, refocus) {
    menu.classList.toggle('active', show);
    open.setAttribute('aria-expanded', String(show));
    document.body.style.overflow = show ? 'hidden' : '';
    if (show) close.focus(); else if (refocus) open.focus();
  }
  open.addEventListener('click', function () { setMenu(true); });
  close.addEventListener('click', function () { setMenu(false, true); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  addEventListener('resize', function () { if (innerWidth > 768 && menu.classList.contains('active')) setMenu(false); });
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return setMenu(false, true);
    if (e.key !== 'Tab') return;
    var items = menu.querySelectorAll('a, button'), first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  var cards = document.querySelectorAll('.fade-in-up');
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visible'); seen.unobserve(e.target); } });
    }, { threshold: 0.1 });
    cards.forEach(function (c) { seen.observe(c); });
  } else cards.forEach(function (c) { c.classList.add('visible'); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
