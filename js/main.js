/**
 * ============================================================================
 * PORTFOLIO ORCHESTRATOR — LENIS + GSAP SCROLLTRIGGER + PRELOADER + BOOT
 * ============================================================================
 */

(function () {
  'use strict';

  function runPreloader(sceneReady, heroScene) {
    const preloader = document.getElementById('preloader');
    if (!preloader || preloader.hidden) return;

    const hero = document.getElementById('hero');
    const percentage = document.getElementById('preloader-pct');
    const status = document.getElementById('preloader-status');
    const progress = preloader.querySelector('.preloader-bar');
    preloader.classList.add('is-managed');

    const counterState = { value: 0 };
    function setProgress(value, label) {
      const clamped = Math.max(0, Math.min(100, Math.round(value)));
      percentage.textContent = `${String(clamped).padStart(3, '0')}%`;
      if (label) status.textContent = label;
      progress.setAttribute('aria-valuenow', String(clamped));
      preloader.style.setProperty('--load-progress', String(clamped / 100));
    }

    if (window.gsap) {
      window.gsap.to(counterState, {
        value: 88,
        duration: 1.1,
        ease: 'power2.out',
        onUpdate: () => {
          const v = counterState.value;
          const label = v < 35 ? 'Calibrating shaders' : v < 70 ? 'Sculpting monolith' : 'Syncing 3D stage';
          setProgress(v, label);
        }
      });
    } else {
      setProgress(65, 'Preparing the crystal');
    }

    let safetyTimer;
    const safety = new Promise((resolve) => { safetyTimer = setTimeout(resolve, 1850); });
    const minimum = new Promise((resolve) => setTimeout(resolve, 1150));

    Promise.all([Promise.race([sceneReady, safety]), minimum]).then(() => {
      clearTimeout(safetyTimer);
      if (preloader.hidden) return;
      if (window.PortfolioPerf.getReducedMotion()) {
        preloader.hidden = true;
        return;
      }

      const finishReveal = () => {
        if (preloader.hidden) return;
        setProgress(100, 'System online');
        preloader.classList.add('is-seam-flash');

        setTimeout(() => {
          if (preloader.hidden) return;
          preloader.classList.add('is-leaving');
          if (heroScene && typeof heroScene.playReveal === 'function') {
            heroScene.playReveal();
          }
          if (hero && hero.getBoundingClientRect().bottom > 0 && !window.PortfolioPerf.getReducedMotion()) {
            hero.classList.add('is-introducing');
            document.body.classList.add('is-introducing-hud');
            setTimeout(() => {
              hero.classList.remove('is-introducing');
              document.body.classList.remove('is-introducing-hud');
            }, 1350);
          }
          setTimeout(() => {
            preloader.hidden = true;
          }, 840);
        }, 220);
      };

      if (window.gsap) {
        window.gsap.killTweensOf(counterState);
        window.gsap.to(counterState, {
          value: 100,
          duration: 0.34,
          ease: 'power3.out',
          onUpdate: () => setProgress(counterState.value, 'Finalizing geometry'),
          onComplete: finishReveal
        });
      } else {
        finishReveal();
      }
    });
  }

  function setupLenisAndScrollTrigger() {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (window.ScrollToPlugin) window.gsap.registerPlugin(window.ScrollToPlugin);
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
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      }
    }

    // Smooth Anchor Navigation
    document.querySelectorAll('[data-scroll-target], .rail-dot-btn').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        const targetSelector = trigger.dataset.scrollTarget || `#${trigger.dataset.section}`;
        const targetEl = document.querySelector(targetSelector);
        if (!targetEl) return;
        e.preventDefault();
        if (lenis && !window.PortfolioPerf.getReducedMotion()) {
          lenis.scrollTo(targetEl, { duration: 1.2 });
        } else {
          targetEl.scrollIntoView({ behavior: window.PortfolioPerf.getReducedMotion() ? 'auto' : 'smooth' });
        }
      });
    });

    // Reveal Text Animations
    if (window.gsap && window.ScrollTrigger && !window.PortfolioPerf.getReducedMotion()) {
      document.querySelectorAll('.reveal-text').forEach((el) => {
        window.gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true
          }
        });
      });
    }

    // Section Progress Rail & Top HUD Highlighting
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
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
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

    const backdropCtrl = window.initCinemaBackdrop();
    const heroScene = window.initHeroMonolith();
    runPreloader(heroScene?.ready, heroScene);
    window.initScrollSequence();
    window.initWorkstation3D();
    window.initDeviceShowcase();
    window.initPhysicsPlayground();
    window.initUIInteractions();

    // Wire Live Atmosphere Shader Mode Switcher
    const shaderBtns = Array.from(document.querySelectorAll('[data-shader-mode]'));
    shaderBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.shaderMode;
        shaderBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (backdropCtrl) {
          backdropCtrl.setMode(mode);
          if (window.PortfolioToast) window.PortfolioToast(`ATMOSPHERE // ${mode.toUpperCase()} ACTIVE`);
        }
      });
    });

    if (window.ScrollTrigger) {
      setTimeout(() => window.ScrollTrigger.refresh(), 140);
      window.addEventListener('load', () => window.ScrollTrigger.refresh());
    }

    window.addEventListener('portfolio:motionchange', (e) => {
      if (e.detail.reducedMotion) {
        document.getElementById('hero').classList.remove('is-introducing');
      }
      if (window.portfolioLenis) {
        if (e.detail.reducedMotion) window.portfolioLenis.stop();
        else window.portfolioLenis.start();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(boot));
  } else {
    requestAnimationFrame(boot);
  }
})();
