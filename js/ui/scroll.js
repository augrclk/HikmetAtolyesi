/* ============================================================
   HİKMET ATÖLYESİ - Scroll Animasyonları (IntersectionObserver)
   ============================================================ */

window.HikmetScroll = (() => {
  let lenis = null;
  let observer = null;

  /* === LENİS BAŞLAT (Landing page) === */
  function lenisBaslat() {
    if (typeof Lenis === 'undefined') return;

    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // GSAP ScrollTrigger entegrasyonu
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* === INTERSECTION OBSERVER (Her sayfa için) === */
  function scrollRevealBaslat() {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      observer.observe(el);
    });
  }

  /* === GSAP SCROLL ANİMASYONLARI (Landing) === */
  function gsapLandingAnimlari() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Hero paralaks
    gsap.to('.hero-bg', {
      y: 100,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Özellik kartları
    gsap.from('.feature-card', {
      y: 40,
      opacity: 0,
      stagger: 0.15,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%',
      }
    });

    // Sınıf kartları
    gsap.from('.class-select-card', {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.class-cards-grid',
        start: 'top 80%',
      }
    });

    // Oyun showcase
    gsap.from('.game-showcase-item', {
      scale: 0.9,
      opacity: 0,
      stagger: 0.08,
      duration: 0.5,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.game-showcase-grid',
        start: 'top 80%',
      }
    });
  }

  /* === BASİT SCROLL REVEAL (GSAP olmadan) === */
  function _basitAnimasyon() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    const options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, options);

    els.forEach(el => obs.observe(el));
  }

  /* === HEADER PARALAKS === */
  function headerEtkisi() {
    window.addEventListener('scroll', () => {
      const header = document.querySelector('.site-header');
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  /* === YUMUŞAK SCROLL TO === */
  function scrollTo(hedef, offset = 0) {
    const el = typeof hedef === 'string' ? document.querySelector(hedef) : hedef;
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, { offset, duration: 1.2 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  /* === BAŞLAT === */
  function baslat(landing = false) {
    scrollRevealBaslat();
    headerEtkisi();

    if (landing) {
      if (typeof Lenis !== 'undefined') {
        lenisBaslat();
      }
      if (typeof gsap !== 'undefined') {
        gsapLandingAnimlari();
      } else {
        _basitAnimasyon();
      }
    }
  }

  return { baslat, scrollTo, lenisBaslat };
})();
