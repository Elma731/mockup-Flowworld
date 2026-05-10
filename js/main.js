/* ============================================
   SOLARPRIME NIGERIA — MAIN JS
   All interactive behaviors
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ——————————————————————————————
     1. PILL NAVBAR: shadow on scroll
  —————————————————————————————— */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    handleScrollTopVisibility();
  }, { passive: true });


  /* ——————————————————————————————
     2. HAMBURGER: mobile nav toggle
  —————————————————————————————— */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
      });
    });
  }


  /* ——————————————————————————————
     3. SMOOTH SCROLL: all anchors
  —————————————————————————————— */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id     = anchor.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ——————————————————————————————
     4. SCROLL REVEAL: opacity 0→1, translateY 20→0
        Stagger 80ms on grid cards
  —————————————————————————————— */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el     = entry.target;
      const parent = el.closest(
        '.services-grid, .testimonials-grid, .steps-row, .features-list'
      );

      if (parent) {
        const siblings = Array.from(parent.querySelectorAll('.reveal'));
        siblings.forEach((sib, idx) => {
          if (!sib.classList.contains('revealed')) {
            setTimeout(() => sib.classList.add('revealed'), idx * 80);
          }
        });
      } else {
        el.classList.add('revealed');
      }

      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ——————————————————————————————
     5. STATS COUNTER: easeOutExpo, 1.5s
  —————————————————————————————— */
  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function runCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1500;
    const start    = performance.now();

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.floor(easeOutExpo(progress) * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));


  /* ——————————————————————————————
     6. PROGRESS BAR: fills to data-width% on scroll
  —————————————————————————————— */
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.dataset.width || 75;
        fill.style.width = width + '%';
        progressObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.progress-fill').forEach(el => progressObserver.observe(el));


  /* ——————————————————————————————
     7. SCROLL TO TOP: appears after 400px
  —————————————————————————————— */
  const scrollTopBtn = document.getElementById('scroll-top');

  function handleScrollTopVisibility() {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ——————————————————————————————
     8. BENEFIT PILLS: hover handled by CSS
        (border teal + slight lift via CSS)
  —————————————————————————————— */
  /* Handled entirely in CSS via .pill:hover */


  /* ——————————————————————————————
     9. SERVICE CARD HOVER: handled by CSS
  —————————————————————————————— */
  /* Handled entirely in CSS via .service-card:hover */


  /* ——————————————————————————————
     10. HERO FLOATING CARDS: subtle float
         (CSS @keyframes floatUp)
  —————————————————————————————— */
  /* Handled entirely in CSS via .float-anim / .float-anim-delay */


  /* ——————————————————————————————
     11. FORM VALIDATION + UX
  —————————————————————————————— */
  const form = document.getElementById('contact-form');

  if (form) {
    /* Teal border on focus, reset on blur */
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('focus', () => {
        el.style.borderBottomColor = '#2A9D8F';
      });
      el.addEventListener('blur', () => {
        el.style.borderBottomColor = '';
      });
    });

    /* Mark select as having a value for color styling */
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
      serviceSelect.addEventListener('change', () => {
        serviceSelect.classList.toggle('has-value', serviceSelect.value !== '');
      });
    }

    form.addEventListener('submit', e => {
      e.preventDefault();

      const nameEl    = document.getElementById('name');
      const emailEl   = document.getElementById('email');
      const messageEl = document.getElementById('message');
      const emailRe   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let   valid     = true;

      /* Reset error states */
      [nameEl, emailEl, messageEl].forEach(el => {
        el.style.borderBottomColor = '';
      });

      if (!nameEl.value.trim()) {
        nameEl.style.borderBottomColor = '#E76F51';
        valid = false;
      }
      if (!emailEl.value.trim() || !emailRe.test(emailEl.value.trim())) {
        emailEl.style.borderBottomColor = '#E76F51';
        valid = false;
      }
      if (!messageEl.value.trim()) {
        messageEl.style.borderBottomColor = '#E76F51';
        valid = false;
      }

      if (valid) {
        const btn = form.querySelector('.btn-submit');
        btn.textContent        = 'MESSAGE SENT ✓';
        btn.style.background   = '#1B7A6E';
        btn.style.pointerEvents = 'none';

        setTimeout(() => {
          btn.textContent         = 'SEND MESSAGE';
          btn.style.background    = '';
          btn.style.pointerEvents = '';
          form.reset();
          if (serviceSelect) serviceSelect.classList.remove('has-value');
        }, 3000);
      }
    });
  }

});
