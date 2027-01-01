{
  const $ = id => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();

  // Highlight the section being read
  const links = [...document.querySelectorAll('nav li a[href^="#"]')];
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section').forEach(s => spy.observe(s));

  // Konami code
  const code = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight KeyB KeyA';
  let keys = [];
  addEventListener('keydown', e => {
    keys = [...keys, e.code].slice(-10);
    if (keys.join(' ') !== code) return;
    $('top').classList.add('trip');
    $('egg').hidden = false;
    setTimeout(() => $('top').classList.remove('trip'), 3000);
    setTimeout(() => $('egg').hidden = true, 6000);
  });
}
