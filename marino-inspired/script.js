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



// Industries: guided SVG-line story, automatic when idle, scroll-controlled when scrolling.
(() => {
  const section = document.querySelector('#industries');
  if (!section) return;
  const steps = [...section.querySelectorAll('[data-industry-step]')];
  if (!steps.length) return;
  const number = section.querySelector('.industry-progress-current');
  const fill = section.querySelector('.industry-progress-fill');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = -1;
  let visible = false;
  let paused = false;
  let lastInteraction = 0;
  let scrollStory = null;
  let lastScrollProgress = -1;
  const activate = index => {
    const next = Math.max(0, Math.min(steps.length - 1, index));
    if (next === current) return;
    current = next;
    steps.forEach((step, i) => {
      const active = i === next;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-current', active ? 'step' : 'false');
    });
    if (number) number.textContent = String(next + 1).padStart(2, '0');
    if (fill) fill.style.transform = 'scaleX(' + ((next + 1) / steps.length) + ')';
    section.style.setProperty('--story-position', ((next + .5) / steps.length * 100) + '%');
  };
  activate(0);
  const visibilityObserver = new IntersectionObserver(entries => {
    visible = entries[0]?.isIntersecting ?? false;
  }, { threshold: .25 });
  visibilityObserver.observe(section);
  const markInteraction = () => { lastInteraction = Date.now(); };
  section.addEventListener('mouseenter', () => { paused = true; });
  section.addEventListener('mouseleave', () => { paused = false; });
  section.addEventListener('focusin', () => { paused = true; });
  section.addEventListener('focusout', event => {
    if (!section.contains(event.relatedTarget)) paused = false;
  });
  steps.forEach((step, i) => {
    step.addEventListener('click', () => { markInteraction(); activate(i); });
    step.addEventListener('focus', () => { markInteraction(); activate(i); });
  });
  window.addEventListener('wheel', markInteraction, { passive: true });
  window.addEventListener('touchmove', markInteraction, { passive: true });
  window.addEventListener('keydown', event => {
    if (['ArrowDown','ArrowUp','PageDown','PageUp',' ','Home','End'].includes(event.key)) markInteraction();
  });
  // Auto-advance every 3.8 seconds when section is visible and the visitor is idle.
  // User scroll always wins; never move the page automatically.
  if (!reduceMotion) {
    window.setInterval(() => {
      if (!visible || paused || document.hidden || Date.now() - lastInteraction < 4500) return;
      activate((current + 1) % steps.length);
    }, 3800);
  }
  if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 992px)', () => {
    section.classList.add('is-story-pinned');
    scrollStory = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => '+=' + Math.max(window.innerHeight * 3.5, 1900),
      pin: true,
      pinSpacing: true,
      scrub: .5,
      onUpdate: self => {
        if (Math.abs(self.progress - lastScrollProgress) > .003) {
          lastScrollProgress = self.progress;
          markInteraction();
          activate(Math.round(self.progress * (steps.length - 1)));
        }
      },
      invalidateOnRefresh: true
    });
    return () => {
      scrollStory.kill();
      scrollStory = null;
      lastScrollProgress = -1;
      section.classList.remove('is-story-pinned');
      activate(0);
    };
  });
  mm.add('(max-width: 991px)', () => {
    const triggers = steps.map((step, index) => ScrollTrigger.create({
      trigger: step,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: () => { markInteraction(); activate(index); },
      onEnterBack: () => { markInteraction(); activate(index); }
    }));
    return () => triggers.forEach(trigger => trigger.kill());
  });
})();
