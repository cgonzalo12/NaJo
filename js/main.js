// Najo — menú mobile, sombra del header, aparición al hacer scroll, flechas del carrusel,
// "Leer más" de las reseñas, año del footer.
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

  // ---------- Opiniones: "Leer más" ----------
  // El CSS recorta el texto a 6 líneas (solo con .js). El botón aparece solo si
  // el texto no entra. Al cambiar de reseña, la expandida se vuelve a recortar:
  // si no, el carrusel quedaría con la altura de la reseña larga.
  // Al recortar se compensa el scroll de la página para que no "salte":
  // el elemento de referencia (la fila de flechas o el botón) queda en el mismo
  // lugar de la pantalla y, si el panel quedó arriba de la pantalla, se lo trae.
  const reviewsTrack = document.getElementById('carrusel-opiniones');
  if (reviewsTrack) {
    const reviews = Array.from(reviewsTrack.querySelectorAll('.review'));
    const reviewsCarousel = reviewsTrack.closest('[data-carousel]');
    const controls = reviewsCarousel.querySelector('.carousel__controls');

    const parts = (review) => ({
      text: review.querySelector('.review__text'),
      button: review.querySelector('.review__more'),
    });

    const setExpanded = (review, open) => {
      const { text, button } = parts(review);
      text.classList.toggle('is-expanded', open);
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Leer menos' : 'Leer más';
    };

    // Mostrar "Leer más" solo donde el texto recortado no entra
    const checkOverflow = () => {
      reviews.forEach((review) => {
        const { text, button } = parts(review);
        if (text.classList.contains('is-expanded')) return;
        button.hidden = text.scrollHeight <= text.clientHeight + 1;
      });
    };

    const isOnScreen = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };

    // Recorta y compensa el scroll de la página
    const collapse = (targets, anchor, activeReview) => {
      if (!targets.length) return;
      const keepAnchor = anchor && isOnScreen(anchor);
      const before = keepAnchor ? anchor.getBoundingClientRect().top : 0;

      targets.forEach((review) => setExpanded(review, false));

      if (keepAnchor) {
        const shift = anchor.getBoundingClientRect().top - before;
        if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
      }

      // Si el panel quedó arriba de la pantalla (debajo del header), se lo trae
      const minTop = header.offsetHeight + 16;
      const panelTop = activeReview.getBoundingClientRect().top;
      if (panelTop < minTop) {
        window.scrollBy({ top: panelTop - minTop, behavior: reduceMotion ? 'instant' : 'smooth' });
      }
    };

    const expandedReviews = () => reviews.filter((review) => parts(review).text.classList.contains('is-expanded'));

    const activeIndex = () => {
      const step = reviewsTrack.firstElementChild.getBoundingClientRect().width
        + (parseFloat(getComputedStyle(reviewsTrack).columnGap) || 0);
      return Math.min(reviews.length - 1, Math.max(0, Math.round(reviewsTrack.scrollLeft / step)));
    };

    reviews.forEach((review) => {
      const { button } = parts(review);
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-expanded') === 'true') {
          collapse([review], button, review);
        } else {
          setExpanded(review, true);
        }
      });
    });

    // Flechas: se recorta ANTES de desplazar (este listener se registra antes
    // que el del carrusel genérico), con la fila de flechas como referencia
    reviewsCarousel.querySelectorAll('[data-carousel-prev], [data-carousel-next]').forEach((arrow) => {
      arrow.addEventListener('click', () => {
        if (arrow.getAttribute('aria-disabled') === 'true') return;
        const direction = arrow.hasAttribute('data-carousel-next') ? 1 : -1;
        const target = reviews[Math.min(reviews.length - 1, Math.max(0, activeIndex() + direction))];
        collapse(expandedReviews(), controls, target);
      });
    });

    // Deslizamiento con el dedo o teclado: se recorta cuando el scroll se detiene
    let settleTimer;
    const onSettle = () => {
      const active = reviews[activeIndex()];
      collapse(expandedReviews().filter((review) => review !== active), controls, active);
    };
    reviewsTrack.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(onSettle, 150);
    }, { passive: true });

    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    // La fuente web cambia el largo de las líneas: volver a medir al cargarla
    if (document.fonts) document.fonts.ready.then(checkOverflow);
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
