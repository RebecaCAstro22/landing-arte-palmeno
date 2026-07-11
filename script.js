const header = document.getElementById('header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const scrollTopBtn = document.querySelector('.scroll-top');
const revealElements = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.nav__link');
const chips = document.querySelectorAll('.chip');
const sections = document.querySelectorAll('section[id]');

function onScroll() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle('header--scrolled', scrolled);
  scrollTopBtn.hidden = window.scrollY < 400;

  let current = '';
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${current}`);
  });
}

function toggleMenu() {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileNav.hidden = isOpen;
  mobileNav.classList.toggle('is-open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('is-open');
  mobileNav.hidden = true;
  document.body.style.overflow = '';
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('chip--active'));
    chip.classList.add('chip--active');

    const target = chip.dataset.chip;
    const map = {
      pho: '#food',
      rolls: '#catering',
      family: '#story',
      all: '#home',
    };
    const el = document.querySelector(map[target]);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
);

revealElements.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 5) * 0.07}s`;
  revealObserver.observe(el);
});

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

menuToggle.addEventListener('click', toggleMenu);

mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
