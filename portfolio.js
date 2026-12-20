const viewer = document.querySelector('dialog');
const heading = document.querySelector('#viewer-title');
const enlarged = document.querySelector('#enlarged');

document.querySelectorAll('[data-certificate]').forEach((button) => {
  button.addEventListener('click', () => {
    const thumbnail = document.getElementById(button.dataset.certificate);
    heading.textContent = button.closest('article').querySelector('h3').textContent;
    enlarged.src = thumbnail.src;
    enlarged.alt = thumbnail.alt;
    viewer.showModal();
  });
});
const progressBar = document.querySelector('.scroll-progress');
const navLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = navLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateNavigation() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    progressBar.style.transform = 'scaleX(' + (scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0) + ')';
  }
  const offset = document.querySelector('header')?.offsetHeight ?? 0;
  const active = sections.filter(section => section.getBoundingClientRect().top <= offset + 60).at(-1);
  for (const link of navLinks) {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

if (!reduceMotion && 'IntersectionObserver' in window) {
  const elements = document.querySelectorAll('main .section h2, main .section .card, main .section > .intro');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-pending');
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  for (const element of elements) {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('reveal-pending');
      const index = [...element.parentElement.children].indexOf(element);
      element.style.setProperty('--reveal-delay', Math.min(index, 3) * 75 + 'ms');
      observer.observe(element);
    }
  }
}
const welcomeScreen = document.querySelector('.welcome-screen');
if (welcomeScreen && !reduceMotion) {
  welcomeScreen.addEventListener('pointermove', event => {
    const rect = welcomeScreen.getBoundingClientRect();
    welcomeScreen.style.setProperty('--spot-x', ((event.clientX - rect.left) / rect.width * 100) + '%');
    welcomeScreen.style.setProperty('--spot-y', ((event.clientY - rect.top) / rect.height * 100) + '%');
  });
  welcomeScreen.addEventListener('pointerleave', () => {
    welcomeScreen.style.setProperty('--spot-x', '50%');
    welcomeScreen.style.setProperty('--spot-y', '45%');
  });
}
