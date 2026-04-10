 const items = document.querySelectorAll('.faq-item');
 
  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
 
  function handleRequest() {
    const email = document.getElementById('emailInput').value.trim();
    const msg = document.getElementById('successMsg');
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      document.getElementById('emailInput').style.borderColor = '#e24b4a';
      document.getElementById('emailInput').focus();
      return;
    }
    document.getElementById('emailInput').style.borderColor = '';
    document.getElementById('emailInput').value = '';
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 5000);
  }
 
  document.getElementById('emailInput').addEventListener('input', function() {
    this.style.borderColor = '';
  });

  

//   trusted
 const track = document.getElementById('sliderTrack');
  const dotsContainer = document.getElementById('sliderDots');
  const cards = track.querySelectorAll('.testimonial-card');
 
  let visibleCount = 3;
  let currentIndex = 0;
  let autoTimer;
 
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 680) return 1;
    if (w <= 860) return 2;
    return 3;
  }
 
  function totalSlides() {
    return Math.ceil(cards.length / visibleCount);
  }
 
  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides(); i++) {
      const d = document.createElement('button');
      d.className = 'dot' + (i === currentIndex ? ' active' : '');
      d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(d);
    }
  }
 
  function updateDots() {
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentIndex);
    });
  }
 
  function getCardWidth() {
    return cards[0].offsetWidth + 20;
  }
 
  function goTo(index) {
    const slides = totalSlides();
    currentIndex = (index + slides) % slides;
    track.style.transform = `translateX(-${currentIndex * visibleCount * getCardWidth()}px)`;
    updateDots();
  }
 
  function next() {
    goTo(currentIndex + 1);
  }
 
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 3500);
  }
 
  function init() {
    visibleCount = getVisibleCount();
    currentIndex = 0;
    track.style.transform = 'translateX(0)';
    buildDots();
    startAuto();
  }
 
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', startAuto);
 
  window.addEventListener('resize', () => { init(); });
 
  init();


  /**
 * Mangalam HDPE Pipes – Product Page Script
 * Handles:
 *  1. Sticky header (show on scroll-down past fold, hide on scroll-up)
 *  2. Image carousel with prev/next and thumbnail navigation
 *  3. Zoom-on-hover for carousel images
 *  4. Mobile nav burger menu toggle
 *  5. Scroll-triggered fade-in-up animations
 */

/* ============================================================
   CAROUSEL DATA
   Each item has a gradient used as a CSS background + a label.
   In production, replace `gradient` with real `src` image URLs.
   ============================================================ */
const CAROUSEL_ITEMS = [
  {
    src:   'public/engineer1.png',
    label: 'HDPE Pipe – Field Installation',
    alt:   'HDPE pipe product image 1',
  },
  {
    src:   'public/engineer2.png',
    label: 'Coil Close-up',
    alt:   'HDPE pipe product image 2',
  },
  {
    src:   'public/engineer1.png',
    label: 'Pipe Yard',
    alt:   'HDPE pipe product image 3',
  },
  {
    src:   'public/engineer1.png',
    label: 'Fusion Joint Detail',
    alt:   'HDPE pipe product image 4',
  },
  {
    src:   'public/engineer1.png',
    label: 'Underground Run',
    alt:   'HDPE pipe product image 5',
  },
  {
    src:   'public/engineer1.png',
    label: 'Warehouse Stock',
    alt:   'HDPE pipe product image 6',
  },
];
 
/* ============================================================
   STATE
   ============================================================ */
let currentIndexs = 0;
let isZooming    = false;
 
/* ============================================================
   DOM REFERENCES  (populated after DOMContentLoaded)
   ============================================================ */
let mainWrap, thumbsContainer, prevBtn, nextBtn;
let zoomLens, zoomPreview, zoomPreviewInner;
let stickyHeader, mainNav, navBurger, navMobile;
 
/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  cacheDOM();
  buildCarousel();
  bindCarouselEvents();
  bindZoomEvents();
  bindStickyHeader();
  bindBurgerMenu();
  bindScrollAnimations();
});
 
/* ============================================================
   1. CACHE DOM
   ============================================================ */
function cacheDOM() {
  mainWrap         = document.getElementById('carouselMainWrap');
  thumbsContainer  = document.getElementById('carouselThumbs');
  prevBtn          = document.getElementById('prevBtn');
  nextBtn          = document.getElementById('nextBtn');
  zoomLens         = document.getElementById('zoomLens');
  zoomPreview      = document.getElementById('zoomPreview');
  zoomPreviewInner = document.getElementById('zoomPreviewInner');
  stickyHeader     = document.getElementById('stickyHeader');
  mainNav          = document.getElementById('mainNav');
  navBurger        = document.getElementById('navBurger');
  navMobile        = document.getElementById('navMobile');
}
 
/* ============================================================
   2. BUILD CAROUSEL
   ============================================================ */
function buildCarousel() {
  CAROUSEL_ITEMS.forEach((item, idx) => {
    // Main image — real <img> element
    const img = document.createElement('img');
    img.className = 'carousel__img' + (idx === 0 ? ' is-active' : '');
    img.src     = item.src;
    img.alt     = item.alt;
    img.loading = idx === 0 ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.dataset.index = idx;
    mainWrap.appendChild(img);
 
    // Thumbnail button
    const thumb = document.createElement('button');
    thumb.className = 'carousel__thumb' + (idx === 0 ? ' is-active' : '');
    thumb.setAttribute('role', 'tab');
    thumb.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    thumb.setAttribute('aria-label', `View image ${idx + 1}: ${item.label}`);
    thumb.dataset.index = idx;
 
    const thumbImg = document.createElement('img');
    thumbImg.src     = item.src;
    thumbImg.alt     = '';
    thumbImg.loading = 'lazy';
    thumbImg.decoding = 'async';
    thumbImg.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';
    thumb.appendChild(thumbImg);
    thumbsContainer.appendChild(thumb);
  });
 
  // Set initial zoom preview background
  updateZoomBackground(0);
}
 
/* ============================================================
   3. CAROUSEL NAVIGATION
   ============================================================ */
function goToSlide(newIndex) {
  const total  = CAROUSEL_ITEMS.length;
  const clamp  = ((newIndex % total) + total) % total;
 
  const prevActive = mainWrap.querySelector('.carousel__img.is-active');
  const nextActive = mainWrap.querySelectorAll('.carousel__img')[clamp];
  const prevLabel  = mainWrap.querySelectorAll('.carousel__img-placeholder')[currentIndexs];
  const nextLabel  = mainWrap.querySelectorAll('.carousel__img-placeholder')[clamp];
 
  if (prevActive) {
    prevActive.classList.remove('is-active');
    if (prevLabel) prevLabel.classList.remove('is-active');
  }
  nextActive.classList.add('is-active');
  if (nextLabel) nextLabel.classList.add('is-active');
 
  // Thumbnails
  const prevThumb = thumbsContainer.querySelector('.carousel__thumb.is-active');
  const nextThumb = thumbsContainer.querySelectorAll('.carousel__thumb')[clamp];
  if (prevThumb) {
    prevThumb.classList.remove('is-active');
    prevThumb.setAttribute('aria-selected', 'false');
  }
  nextThumb.classList.add('is-active');
  nextThumb.setAttribute('aria-selected', 'true');
 
  // Scroll thumb into view
  nextThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
 
  currentIndexs = clamp;
  updateZoomBackground(currentIndexs);
}
 
function bindCarouselEvents() {
  prevBtn.addEventListener('click', () => goToSlide(currentIndexs - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndexs + 1));
 
  // Keyboard: arrow keys when carousel is focused
  document.getElementById('carousel').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goToSlide(currentIndexs - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentIndexs + 1); }
  });
 
  // Thumbnail clicks
  thumbsContainer.addEventListener('click', (e) => {
    const thumb = e.target.closest('.carousel__thumb');
    if (!thumb) return;
    goToSlide(parseInt(thumb.dataset.index, 10));
  });
 
  // Touch / swipe support
  let touchStartX = 0;
  const stage = document.querySelector('.carousel__stage');
  stage.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      delta > 0 ? goToSlide(currentIndexs + 1) : goToSlide(currentIndexs - 1);
    }
  }, { passive: true });
}
 
/* ============================================================
   4. ZOOM FUNCTIONALITY
   ============================================================ */
function updateZoomBackground(index) {
  const src = CAROUSEL_ITEMS[index].src;
  zoomPreviewInner.style.backgroundImage    = `url('${src}')`;
  zoomPreviewInner.style.backgroundSize     = '300% 300%';
  zoomPreviewInner.style.backgroundRepeat   = 'no-repeat';
  zoomPreviewInner.style.backgroundPosition = '50% 50%';
}
 
function bindZoomEvents() {
  const stage = document.querySelector('.carousel__stage');
  if (!stage) return;
 
  // Only activate zoom on non-touch devices
  const isTouchOnly = window.matchMedia('(hover: none)').matches;
  if (isTouchOnly) return;
 
  stage.addEventListener('mouseenter', () => {
    isZooming = true;
    zoomLens.classList.add('is-visible');
    zoomPreview.classList.add('is-visible');
  });
 
  stage.addEventListener('mouseleave', () => {
    isZooming = false;
    zoomLens.classList.remove('is-visible');
    zoomPreview.classList.remove('is-visible');
  });
 
  stage.addEventListener('mousemove', (e) => {
    if (!isZooming) return;
 
    const rect    = stage.getBoundingClientRect();
    const lensW   = zoomLens.offsetWidth;
    const lensH   = zoomLens.offsetHeight;
 
    // Cursor position relative to stage (0–1)
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top)  / rect.height;
 
    // Lens position (clamped so it stays inside stage)
    const lensLeft = Math.min(Math.max(e.clientX - rect.left, lensW / 2), rect.width  - lensW / 2);
    const lensTop  = Math.min(Math.max(e.clientY - rect.top,  lensH / 2), rect.height - lensH / 2);
 
    zoomLens.style.left = `${lensLeft}px`;
    zoomLens.style.top  = `${lensTop}px`;
 
    // Zoom preview follows cursor position (background-position mirrors the lens)
    const bgX = relX * 100;
    const bgY = relY * 100;
    zoomPreviewInner.style.backgroundPosition = `${bgX}% ${bgY}%`;
  });
}

/* ============================================================
   UTILITY: DEBOUNCE
   ============================================================ */
function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

let lastScrollTop = 0;
const stickyHeaders = document.getElementById('stickyHeader');
const heroSection = document.querySelector('.hero-section');
let heroSectionHeight = 0;

if (heroSection) {
  heroSectionHeight = heroSection.offsetTop + heroSection.offsetHeight;
}

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > heroSectionHeight) {
    if (currentScroll < lastScrollTop) {
      stickyHeaders.classList.add('visible');
    } else {
      stickyHeaders.classList.remove('visible');
    }
  } else {
    stickyHeaders.classList.remove('visible');
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
});

AOS.init({
  duration: 900,
  easing: "ease-out-cubic",
  once: true,
  offset: 120
});