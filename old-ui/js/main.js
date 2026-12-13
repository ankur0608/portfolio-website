/**
 * ============================================================================
 * PORTFOLIO ORCHESTRATOR — LENIS + GSAP SCROLLTRIGGER + PRELOADER + SECTIONS
 * ============================================================================
 */

(function () {
  'use strict';

  function runPreloader(readyPromise) {
    const preloader = document.getElementById('preloader');
    const pctEl = document.getElementById('preloader-pct');
    const fillEl = document.getElementById('preloader-bar-fill');
    const statusEl = document.getElementById('preloader-status');
    const bar = document.querySelector('.preloader-bar');

    if (!preloader) return Promise.resolve();

    const state = { pct: 0 };
    let completed = false;

    const finishPreloader = () => {
      if (completed) return;
      completed = true;
      if (statusEl) statusEl.textContent = 'EXHIBITION READY';

      if (window.gsap) {
        window.gsap.to(state, {
          pct: 100,
          duration: 0.3,
          ease: 'power2.out',
          onUpdate: () => {
            const v = Math.round(state.pct);
            if (pctEl) pctEl.textContent = `${String(v).padStart(3, '0')}%`;
            if (fillEl) fillEl.style.width = `${v}%`;
            if (bar) bar.setAttribute('aria-valuenow', String(v));
          },
          onComplete: () => {
            window.gsap.to(preloader, {
              yPercent: -100,
              duration: 0.55,
              ease: 'power4.inOut',
              onComplete: () => {
                preloader.style.display = 'none';
                revealHeroTypography();
              }
            });
          }
        });
      } else {
        preloader.style.display = 'none';
      }
    };

    if (window.gsap) {
      window.gsap.to(state, {
        pct: 86,
        duration: 0.65,
        ease: 'power2.out',
        onUpdate: () => {
          const v = Math.round(state.pct);
          if (pctEl) pctEl.textContent = `${String(v).padStart(3, '0')}%`;
          if (fillEl) fillEl.style.width = `${v}%`;
        }
      });
    }

    const safetyTimeout = new Promise((r) => setTimeout(r, 1100));
    return Promise.race([Promise.all([readyPromise, new Promise((r) => setTimeout(r, 420))]), safetyTimeout]).then(finishPreloader);
  }

  function revealHeroTypography() {
    if (!window.gsap || window.PortfolioPerf.getReducedMotion()) return;
    window.gsap.from('.hero-title .line-inner', {
      yPercent: 110,
      opacity: 0,
      duration: 1.05,
      stagger: 0.14,
      ease: 'power4.out'
    });
    window.gsap.from('.hero-floating-hud, .hero-role-row, .hero-cta-group', {
      y: 28,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      delay: 0.18,
      ease: 'power3.out'
    });
  }

  function setupLenisAndScrollTrigger() {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (window.ScrollToPlugin) {
        window.gsap.registerPlugin(window.ScrollToPlugin);
      }
    }

    let lenis = null;
    if (window.Lenis && !window.PortfolioPerf.getReducedMotion()) {
      lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4
      });

      window.portfolioLenis = lenis;
      lenis.on('scroll', () => {
        if (window.ScrollTrigger) window.ScrollTrigger.update();
      });

      if (window.gsap) {
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      }
    }

    document.querySelectorAll('[data-scroll-target], .rail-dot-btn').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        const targetSelector = trigger.dataset.scrollTarget || `#${trigger.dataset.section}`;
        const targetEl = document.querySelector(targetSelector);
        if (!targetEl) return;
        e.preventDefault();

        if (lenis) {
          lenis.scrollTo(targetEl, { duration: 1.25 });
        } else {
          targetEl.scrollIntoView({ behavior: window.PortfolioPerf.getReducedMotion() ? 'auto' : 'smooth' });
        }
      });
    });

    if (window.gsap && window.ScrollTrigger && !window.PortfolioPerf.getReducedMotion()) {
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const shift = Number(el.dataset.parallax || 20);
        window.gsap.fromTo(
          el,
          { y: shift },
          {
            y: -shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });

      document.querySelectorAll('.reveal-text').forEach((el) => {
        window.gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        });
      });
    }

    const sections = Array.from(document.querySelectorAll('section[data-section-id]'));
    const railBtns = Array.from(document.querySelectorAll('.rail-dot-btn'));
    const hudLinks = Array.from(document.querySelectorAll('.hud-nav-link'));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.sectionId;
          railBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.section === id));
          hudLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  function boot() {
    window.PortfolioPerf.initUI();
    window.hydratePortfolioContent();

    setupLenisAndScrollTrigger();

    const ambientCtrl = window.initAmbientBackground();
    window.initHeroScene();
    const seqPromise = window.initScrollSequence();
    window.initSkillsUniverse();
    window.initProjectsShowcase();
    window.initUIInteractions();

    const shaderBtns = Array.from(document.querySelectorAll('[data-shader-mode]'));
    shaderBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.shaderMode;
        shaderBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (ambientCtrl) {
          ambientCtrl.setMode(mode);
          if (window.PortfolioToast) {
            window.PortfolioToast(`AMBIENT SHADER // ${mode.toUpperCase()} ACTIVE`);
          }
        }
      });
    });

    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 120);
      window.addEventListener('load', () => window.ScrollTrigger.refresh());
    }

    window.addEventListener('portfolio:motionchange', (e) => {
      if (window.portfolioLenis) {
        if (e.detail.reducedMotion) window.portfolioLenis.stop();
        else window.portfolioLenis.start();
      }
    });

    runPreloader(seqPromise || Promise.resolve());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(boot));
  } else {
    requestAnimationFrame(boot);
  }
})();
