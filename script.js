(function () {
  // Phone and tablet menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Testimonials: change only when the visitor asks
  const cards = [...document.querySelectorAll('.testimonial-card')];
  const dots = [...document.querySelectorAll('.dot')];
  let current = 0;

  function show(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => card.classList.toggle('active', i === current));
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  document.querySelectorAll('.arrow').forEach((arrow) => {
    arrow.addEventListener('click', () => show(current + Number(arrow.dataset.step)));
  });
  show(0);

  document.getElementById('year').textContent = new Date().getFullYear();
})();
