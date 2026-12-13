const form = document.querySelector('#whatsapp-form');
const whatsappNumber = '917075535652';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const details = [
    'Hi Mahalakshmi Ethnic Wear! I would love to enquire.',
    data.get('name') && `Name: ${data.get('name')}`,
    data.get('interest') && `I'm interested in: ${data.get('interest')}`,
    data.get('details') && `A little more about my idea: ${data.get('details')}`,
    data.get('phone') && `My phone number: ${data.get('phone')}`,
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details)}`, '_blank', 'noopener,noreferrer');
});
document.querySelectorAll('[data-interest]').forEach((link) => {
  link.addEventListener('click', () => {
    const interest = form.querySelector('[name="interest"]');
    if (interest) interest.value = link.dataset.interest;
  });
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(
  '.intro-copy, .section-heading, .collection-card, .collections-foot, .kids-feature-photo, .kids-feature-copy, .craft-image, .craft-copy, .studio-heading, .studio-card, .why-heading, .why-card, .bulk-emblem, .bulk > div:nth-child(2), .bulk-right, .enquire-info, .enquiry-form, .visit-heading, .visit-info, .visit-map',
);

const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && motionAllowed) {
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });
  revealItems.forEach((item) => {
    item.classList.add('reveal');
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
const header = document.querySelector('.site-header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const heroVideo = document.querySelector('[data-hero-video]');
if (heroVideo && motionAllowed && 'IntersectionObserver' in window) {
  const heroVideoObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && document.visibilityState === 'visible') {
      heroVideo.play().catch(() => {});
    } else {
      heroVideo.pause();
    }
  }, { threshold: 0.2 });
  heroVideoObserver.observe(heroVideo);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      heroVideo.pause();
    } else if (heroVideo.getBoundingClientRect().bottom > 0 && heroVideo.getBoundingClientRect().top < window.innerHeight) {
      heroVideo.play().catch(() => {});
    }
  });
}

if (motionAllowed) {
  const heroPhoto = document.querySelector('.hero-photo');
  let parallaxFrame = 0;
  window.addEventListener('scroll', () => {
    if (parallaxFrame) return;
    parallaxFrame = window.requestAnimationFrame(() => {
      parallaxFrame = 0;
      const top = heroPhoto.getBoundingClientRect().top;
      const offset = Math.max(0, Math.min(42, -top * 0.08));
      heroPhoto.style.setProperty('--hero-parallax', `${offset}px`);
    });
  }, { passive: true });

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.collection-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty('--tilt-x', `${(x * 3.5).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${(-y * 3.5).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
}
