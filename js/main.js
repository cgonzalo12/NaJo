// Najo — menú mobile, sombra del header, aparición al hacer scroll, flechas del carrusel, año del footer.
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

  // ---------- Carrusel: flechas anterior/siguiente y contador ----------
  // El desplazamiento y el snap son CSS nativo; acá solo mueven las flechas,
  // se marcan con aria-disabled en los extremos y se actualiza el contador
  // "1 / N" (visible solo en mobile, donde se ve una tarjeta a la vez).
  // Sirve para todos los [data-carousel]; los textos (aria-label, contador) van en el HTML.
  // aria-disabled en lugar de disabled: así el botón no pierde el foco.
  // Si la lista no tiene scroll (galería en grilla desde 768px), sale del orden de tabulación.
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel__track');
    const prev = carousel.querySelector('[data-carousel-prev]');
    const next = carousel.querySelector('[data-carousel-next]');
    if (!track || !prev || !next) return;

    const current = carousel.querySelector('[data-carousel-current]');
    const total = carousel.querySelector('[data-carousel-total]');
    const count = track.children.length;
    if (total) total.textContent = String(count);

    // Un paso = ancho de una tarjeta + el espacio entre tarjetas
    const getStep = () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    };

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      track.tabIndex = max > 1 ? 0 : -1;
      const atStart = track.scrollLeft <= 1;
      const atEnd = track.scrollLeft >= max - 1;
      prev.setAttribute('aria-disabled', String(atStart));
      next.setAttribute('aria-disabled', String(atEnd));

      // Solo se escribe si cambió, para que aria-live no repita el anuncio
      if (current) {
        // Sin scroll (grilla) queda en 1; en el extremo, siempre el último
        let index = 1;
        if (max > 1) index = atEnd ? count : Math.min(count, Math.round(track.scrollLeft / getStep()) + 1);
        if (current.textContent !== String(index)) current.textContent = String(index);
      }
    };

    const move = (direction) => {
      track.scrollBy({ left: direction * getStep(), behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    prev.addEventListener('click', () => {
      if (prev.getAttribute('aria-disabled') !== 'true') move(-1);
    });
    next.addEventListener('click', () => {
      if (next.getAttribute('aria-disabled') !== 'true') move(1);
    });

    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // ---------- Año del footer ----------
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
});
