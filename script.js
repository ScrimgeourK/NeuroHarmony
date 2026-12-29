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

  // Contact form: send without leaving the page, then thank the visitor and clear it
  const form = document.querySelector('.contact-form');
  if (form) {
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    const label = button.textContent;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';

      let code = 0;
      try {
        const reply = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        code = reply.ok ? 200 : reply.status;
      } catch {
        // No connection: the message below covers it
      }

      button.disabled = false;
      button.textContent = label;
      if (code === 200) {
        form.reset();
        status.classList.add('success');
        status.textContent = 'Thank you, your message has been sent. We will be in touch soon.';
      } else if (code === 403) {
        // Formspree wants its own "not a robot" page, so send the ordinary way
        form.submit();
      } else {
        status.classList.add('error');
        status.textContent = 'Sorry, your message could not be sent. Please try again, or call 072 214 9650.';
      }
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
