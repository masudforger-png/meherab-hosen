/* Core portfolio JS: loader, header, nav, typing, card glow, contact */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const hideLoader = () => $('#loader')?.classList.add('hide');
  addEventListener('load', () => setTimeout(hideLoader, 1900));
  setTimeout(hideLoader, 2200);

  const header = $('.header');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll); onScroll();

  // active nav + close mobile menu
  const links = $$('.nav a'), secs = links.map(a => $(a.getAttribute('href')));
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' }).observe && secs.forEach(s => s && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' }).observe(s));
  links.forEach(a => a.addEventListener('click', () => $('#navCheck').checked = false));

  // typing roles
  const roles = ['Software Engineer', 'Web Developer', 'Data Analyst', 'AI Engineer'];
  let r = 0, c = 0, del = false; const t = $('#typingText');
  (function type() {
    const w = roles[r];
    t.textContent = w.slice(0, del ? --c : ++c);
    let d = del ? 45 : 90;
    if (!del && c === w.length) { del = true; d = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; d = 350; }
    setTimeout(type, d);
  })();

  // profile image fallback
  const img = $('#profileImage');
  img.addEventListener('error', () => $('.image-inner').parentElement.classList.add('no-img'));

  // card glow follows pointer
  $$('.neon-card').forEach(card => card.addEventListener('pointermove', e => {
    const b = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - b.left + 'px');
    card.style.setProperty('--my', e.clientY - b.top + 'px');
  }));

  // cursor glow
  const glow = $('.cursor-glow');
  addEventListener('pointermove', e => glow.style.transform = `translate(${e.clientX - 210}px,${e.clientY - 210}px)`);

  // contact form
  const toast = $('#toast');
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    toast.textContent = 'MESSAGE SENT ✓'; toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
    e.target.reset();
  });
})();
