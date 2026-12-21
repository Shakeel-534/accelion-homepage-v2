// ACCELION navigation — lightweight and WordPress-friendly.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-pill');
const services = document.querySelector('.nav-services');
const trigger = document.querySelector('.services-trigger');

function closeNav() {
  nav?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  services?.classList.remove('is-open');
  trigger?.setAttribute('aria-expanded', 'false');
}

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
trigger?.addEventListener('click', () => {
  const open = services.classList.toggle('is-open');
  trigger.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeNav();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeNav();
});

// Marino-inspired editorial motion, adapted to ACCELION branding.
// All content stays visible if GSAP is unavailable or reduced motion is preferred.
if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .from('.site-header .brand, .site-header .nav-pill', { y: -18, autoAlpha: 0, duration: 0.7, stagger: 0.1 })
    .from('.intro-pill', { y: 22, autoAlpha: 0, duration: 0.7 }, '-=0.3')
    .from('.hero-headline .headline-line', { yPercent: 65, autoAlpha: 0, duration: 1.05, stagger: 0.17, clearProps: 'transform,opacity,visibility' }, '-=0.2')
    .from('.hero-headline .inline-visual', { scale: 0.7, rotation: -9, autoAlpha: 0, duration: 0.75, stagger: 0.15, ease: 'back.out(1.6)' }, '-=0.7')
    .from('.hero-description-row .growth-card', { y: 35, autoAlpha: 0, duration: 0.85, stagger: 0.12 }, '-=0.55')
    .from('.hero-actions, .hero-footnote', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, '-=0.5');

  gsap.utils.toArray('.section').forEach(section => {
    const targets = section.querySelectorAll('h2, .eyebrow, .section-lead, .card, .step, .service, .actions');
    if (!targets.length) return;
    gsap.from(targets, {
      y: 42,
      autoAlpha: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: section, start: 'top 82%', once: true }
    });
  });

  gsap.utils.toArray('.inline-visual').forEach((visual, index) => {
    gsap.to(visual, {
      y: index % 2 ? -12 : 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
    });
  });
}


// Section 5: staggered industry-card entrance. Hover motion stays CSS-only.
if (window.gsap && window.ScrollTrigger && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('#industries .industry-col', {
    y: 52,
    autoAlpha: 0,
    duration: 0.85,
    stagger: 0.11,
    ease: 'power3.out',
    clearProps: 'transform,opacity,visibility',
    scrollTrigger: { trigger: '#industries .industries-grid', start: 'top 86%', once: true }
  });
}
