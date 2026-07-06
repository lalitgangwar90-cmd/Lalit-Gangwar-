// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const sidebar = document.getElementById('sidebar');
const scrim = document.getElementById('scrim');

function closeNav(){
  sidebar.classList.remove('open');
  scrim.classList.remove('show');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

function toggleNav(){
  const isOpen = sidebar.classList.toggle('open');
  scrim.classList.toggle('show', isOpen);
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
}

navToggle && navToggle.addEventListener('click', toggleNav);
scrim && scrim.addEventListener('click', closeNav);

document.querySelectorAll('.side-nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 840) closeNav();
  });
});

// Scroll-spy: highlight the current section link
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.side-nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

sections.forEach(section => observer.observe(section));
