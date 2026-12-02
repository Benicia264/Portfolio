(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header   = $('.header');
  const progress = $('.progress');
  const toTop    = $('#toTop');
  const heroBg   = $('.hero-bg');
  const body     = document.body;

  /* ---- Scroll : header, progression, parallaxe, bouton retour ---- */
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 40);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle('show', y > 600);
    if (!reduce && heroBg && y < innerHeight * 1.2) {
      heroBg.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.05)`;
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Apparition des éléments au scroll ---- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach((el) => revealObserver.observe(el));
  $$('.title-bar').forEach((el) => revealObserver.observe(el));

  /* ---- Lien actif dans le menu (scroll spy) ---- */
  const links = $$('.nav a[href^="#"]');
  const sections = links
    .map((a) => $(a.getAttribute('href')))
    .filter(Boolean);

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) =>
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
        );
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  /* ---- Menu mobile ---- */
  const burger = $('#burger');
  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  $('.nav-cv').addEventListener('click', () => setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---- Effet de lumière qui suit la souris sur les projets ---- */
  if (!reduce) {
    $$('.project').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    /* ---- Légère inclinaison 3D de la photo "À propos" ---- */
    const portrait = $('.portrait');
    if (portrait) {
      portrait.addEventListener('mousemove', (e) => {
        const r = portrait.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        portrait.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      portrait.addEventListener('mouseleave', () => { portrait.style.transform = ''; });
      portrait.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1), opacity .9s, box-shadow .4s';
    }
  }
})();