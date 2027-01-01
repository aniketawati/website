{
  const $ = id => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();

  const name = $('name');
  if (name) {
    // Shrink the name until it fits, whatever text size the phone is set to
    const fit = () => {
      name.style.setProperty('--fit', 1);
      const text = document.createRange();
      text.selectNodeContents(name);
      const room = name.parentElement.clientWidth - 6;
      name.style.setProperty('--fit', Math.min(1, room / text.getBoundingClientRect().width));
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener('resize', fit);

    // Glitch: one burst on load, another whenever someone pokes it
    const zap = () => { name.classList.remove('zap'); void name.offsetWidth; name.classList.add('zap'); };
    name.addEventListener('pointerenter', zap);
    zap();
  }

  // Highlight the section being read
  const links = [...document.querySelectorAll('.bar li a[href^="#"]')];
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
