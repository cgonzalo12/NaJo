// Najo — menú mobile, sombra del header, aparición al hacer scroll, año del footer.
// El scroll suave lo resuelve CSS (scroll-behavior), respetando prefers-reduced-motion.

// Se carga en <head> sin defer para marcar .js antes del primer pintado
// (así el menú mobile no aparece abierto un instante).
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const desktop = window.matchMedia('(min-width: 960px)');

  // ---------- Menú mobile ----------
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Cerrar al elegir un link
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  // Cerrar con Escape y devolver el foco al botón
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Cerrar al pasar a desktop
  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  // ---------- Sombra del header al hacer scroll ----------
  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // ---------- Aparición al hacer scroll ----------
  // El CSS solo oculta estos elementos bajo .js y sin prefers-reduced-motion,
  // así que sin JS el contenido se ve igual.
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.style.setProperty('--reveal-index', index);
    });
  });

  const revealItems = document.querySelectorAll('[data-reveal], [data-reveal-group] > *');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  }

  // ---------- Año del footer ----------
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
});
