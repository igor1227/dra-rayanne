// @ts-check

/**
 * GALERIA DE RESULTADOS (Antes / Depois e Resultados Reais)
 * Para adicionar novas fotos no futuro, basta incluir um novo objeto
 * { src: 'LINK_DA_IMAGEM', alt: 'Descrição breve' } nesta lista.
 */
const RESULTS_GALLERY = [
  {
    src: 'https://i.imgur.com/9rKeSUk.png',
    alt: 'Resultado estético com naturalidade — caso 01',
  },
  {
    src: 'https://i.imgur.com/E5OImoV.png',
    alt: 'Transformação de sorriso — caso 02',
  },
  {
    src: 'https://i.imgur.com/9kVKyCA.png',
    alt: 'Facetas em resina com harmonia facial — caso 03',
  },
  {
    src: 'https://i.imgur.com/Ix93Os8.png',
    alt: 'Alinhamento e brilho natural do sorriso — caso 04',
  },
  {
    src: 'https://i.imgur.com/6ChwOCZ.png',
    alt: 'Reabilitação estética anterior — caso 05',
  },
  {
    src: 'https://i.imgur.com/dvnIbuf.png',
    alt: 'Acabamento e textura natural — caso 06',
  },
  {
    src: 'https://i.imgur.com/WRnLkIS.png',
    alt: 'Resultado antes e depois — caso 07',
  },
  {
    src: 'https://i.imgur.com/9pCRvXO.png',
    alt: 'Proporção e cor personalizadas — caso 08',
  },
  {
    src: 'https://i.imgur.com/D4bvrhG.png',
    alt: 'Sorriso renovado com preservação dental — caso 09',
  },
  {
    src: 'https://i.imgur.com/mH6FQhW.png',
    alt: 'Estética dental em Maceió — caso 10',
  },
];

/**
 * GALERIA DO EXPERT E BASTIDORES
 * Fotos exclusivas dos bastidores da Dra. Rayanne Cordeiro (sem repetir as fotos anteriores).
 * Para adicionar mais fotos de bastidores no futuro, basta incluir novos itens abaixo.
 */
const EXPERT_GALLERY = [
  {
    src: 'https://i.imgur.com/DdWvsnG.png',
    alt: 'Dra. Rayanne Cordeiro nos bastidores do consultório em Maceió',
    caption: 'Planejamento detalhado de cada sorriso na @inoa.odontologia',
  },
];

// 1. Menu discreto no canto superior direito
function initQuickMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const nav = document.getElementById('quick-nav');
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    nav.hidden = true;
  };

  const openMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    nav.hidden = false;
  };

  toggleBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!nav.hidden && !nav.contains(target) && !toggleBtn.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !nav.hidden) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

// 2. Renderização da galeria de resultados + Lightbox
function initResultsGallery() {
  const grid = document.getElementById('results-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = /** @type {HTMLImageElement | null} */ (
    document.getElementById('lightbox-img')
  );
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!grid || !lightbox || !lightboxImg || !lightboxCaption || !closeBtn || !prevBtn || !nextBtn) {
    return;
  }

  let currentIndex = 0;
  /** @type {HTMLElement | null} */
  let lastFocusedElement = null;

  /** @param {number} index */
  const updateLightboxImage = (index) => {
    const total = RESULTS_GALLERY.length;
    currentIndex = ((index % total) + total) % total;
    const item = RESULTS_GALLERY[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = `Resultado ${currentIndex + 1} de ${total} — Resultados podem variar de pessoa para pessoa.`;
  };

  /** @param {number} index */
  const openLightbox = (index) => {
    lastFocusedElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    updateLightboxImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  RESULTS_GALLERY.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'result-card';
    button.setAttribute('aria-label', `Ampliar ${item.alt}`);

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.referrerPolicy = 'no-referrer';
    img.loading = 'lazy';
    img.decoding = 'async';

    const zoomBadge = document.createElement('span');
    zoomBadge.className = 'result-card__zoom';
    zoomBadge.setAttribute('aria-hidden', 'true');
    zoomBadge.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    button.append(img, zoomBadge);
    button.addEventListener('click', () => openLightbox(index));
    grid.appendChild(button);
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => updateLightboxImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => updateLightboxImage(currentIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') updateLightboxImage(currentIndex - 1);
    if (event.key === 'ArrowRight') updateLightboxImage(currentIndex + 1);
  });
}

// 3. Carrossel de bastidores e autoridade do expert
function initExpertCarousel() {
  const track = document.getElementById('carousel-track');
  const viewport = document.getElementById('carousel-viewport');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counter = document.getElementById('carousel-counter');

  const controls = document.querySelector('.carousel-controls');
  if (!track || !viewport || !prevBtn || !nextBtn || !counter) return;

  const isSingleSlide = EXPERT_GALLERY.length <= 1;

  EXPERT_GALLERY.forEach((item) => {
    const slide = document.createElement('div');
    slide.className = isSingleSlide ? 'carousel-slide carousel-slide--single' : 'carousel-slide';

    const figure = document.createElement('figure');
    figure.className = 'carousel-card';

    const media = document.createElement('div');
    media.className = 'carousel-card__media';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.referrerPolicy = 'no-referrer';
    img.loading = 'lazy';
    img.decoding = 'async';

    const caption = document.createElement('figcaption');
    caption.className = 'carousel-card__caption';
    caption.textContent = item.caption;

    media.appendChild(img);
    figure.append(media, caption);
    slide.appendChild(figure);
    track.appendChild(slide);
  });

  let activeSlide = 0;

  const getSlidesPerView = () => {
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const updateCarousel = () => {
    const slidesPerView = getSlidesPerView();
    const maxIndex = Math.max(0, EXPERT_GALLERY.length - slidesPerView);
    if (controls instanceof HTMLElement) {
      controls.hidden = maxIndex === 0;
    }
    if (activeSlide > maxIndex) activeSlide = 0;
    if (activeSlide < 0) activeSlide = maxIndex;

    const slideWidthPercent = 100 / slidesPerView;
    track.style.transform = `translateX(-${activeSlide * slideWidthPercent}%)`;
    counter.textContent = `${activeSlide + 1} / ${maxIndex + 1}`;
  };

  prevBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, EXPERT_GALLERY.length - getSlidesPerView());
    activeSlide = activeSlide <= 0 ? maxIndex : activeSlide - 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, EXPERT_GALLERY.length - getSlidesPerView());
    activeSlide = activeSlide >= maxIndex ? 0 : activeSlide + 1;
    updateCarousel();
  });

  // Suporte a toque (swipe) no mobile
  let touchStartX = 0;
  viewport.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.touches[0]?.clientX ?? 0;
    },
    { passive: true },
  );

  viewport.addEventListener(
    'touchend',
    (event) => {
      const touchEndX = event.changedTouches[0]?.clientX ?? 0;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) < 36) return;
      const maxIndex = Math.max(0, EXPERT_GALLERY.length - getSlidesPerView());
      if (diff > 0) {
        activeSlide = activeSlide >= maxIndex ? 0 : activeSlide + 1;
      } else {
        activeSlide = activeSlide <= 0 ? maxIndex : activeSlide - 1;
      }
      updateCarousel();
    },
    { passive: true },
  );

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

document.addEventListener('DOMContentLoaded', () => {
  initQuickMenu();
  initResultsGallery();
  initExpertCarousel();
});
