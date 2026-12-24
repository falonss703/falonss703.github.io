/* Marks the section being read in the masthead (styled as .is-here in _sass/_terrain.scss). */
(function () {
  'use strict';
  var queued = 0, chosen = 0;
  var items = [].map.call(document.querySelectorAll('#site-nav a[href^="#"]'), function (a) {
    return { item: a.parentNode, section: document.getElementById(a.hash.slice(1)) };
  });
  function mark() {
    var here = 0, atEnd = window.scrollY > 0 && innerHeight + window.scrollY > document.documentElement.scrollHeight - 4;
    queued = 0;
    items.forEach(function (m, n) {
      if (n && m.section && m.section.getBoundingClientRect().top < 130) here = n;
    });
    // the last sections cannot reach the top of a tall window: trust the click, else the last one
    if (atEnd) here = chosen || items.length - 1;
    items.forEach(function (m, n) { m.item.classList.toggle('is-here', n === here); });
  }
  function queue() { queued = queued || requestAnimationFrame(mark); }
  items.forEach(function (m, n) { m.item.addEventListener('click', function () { chosen = n; queue(); }); });
  ['wheel', 'touchmove', 'keydown'].forEach(function (type) {
    addEventListener(type, function (e) { if (e.key !== 'Enter') chosen = 0; }, { passive: true });
  });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mark();
})();
