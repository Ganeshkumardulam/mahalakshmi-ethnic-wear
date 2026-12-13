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

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(
  '.intro-copy, .brand-emblem, .section-heading, .collection-card, .collections-foot, .craft-image, .craft-copy, .bulk-emblem, .bulk > div:nth-child(2), .bulk-right, .enquire-info, .enquiry-form, .visit-heading, .visit-info, .visit-map',
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
