/**
 * ============================================================================
 * PERFORMANCE, VIEWPORT-PAUSE & ACCESSIBILITY MANAGER
 * ============================================================================
 */

(function () {
  'use strict';

  function detectWebGL() {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return Boolean(gl && typeof gl.getParameter === 'function');
    } catch (_) {
      return false;
    }
  }

  const hasWebGL = detectWebGL() && Boolean(window.THREE);
  if (!hasWebGL) {
    document.body.classList.add('no-webgl');
  }

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = mediaQuery.matches;

  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const isMobile = window.matchMedia('(max-width: 820px)').matches;

  let tier = 'high';
  if (isMobile || cores <= 4 || mem <= 4) {
    tier = 'medium';
  }
  if (cores <= 2 || mem <= 2) {
    tier = 'low';
  }

  const loops = new Map();
  let rafId = null;
  let lastTime = performance.now();
  let fpsAccumulator = 0;
  let fpsFrames = 0;
  let currentFps = 60;
  let pageHidden = document.hidden;

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.dataset.perfLoopId;
        const loop = loops.get(id);
        if (loop) {
          loop.inView = entry.isIntersecting;
        }
      });
    },
    { rootMargin: '220px 0px 220px 0px', threshold: 0.01 }
  );

  document.addEventListener('visibilitychange', () => {
    pageHidden = document.hidden;
    if (!pageHidden) {
      lastTime = performance.now();
    }
  });

  function applyReducedMotionClass() {
    document.body.classList.toggle('reduce-motion', reducedMotion);
    const btn = document.getElementById('motion-toggle-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', String(reducedMotion));
      btn.textContent = reducedMotion ? 'MOTION: REDUCED' : 'MOTION: FULL';
    }
    window.dispatchEvent(new CustomEvent('portfolio:motionchange', { detail: { reducedMotion } }));
  }

  mediaQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
    applyReducedMotionClass();
  });

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (pageHidden) return;

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    fpsAccumulator += dt;
    fpsFrames += 1;
    if (fpsAccumulator >= 0.6) {
      currentFps = Math.round(fpsFrames / fpsAccumulator);
      fpsAccumulator = 0;
      fpsFrames = 0;
      const readout = document.getElementById('hero-fps-readout');
      if (readout) {
        readout.textContent = hasWebGL
          ? `${Math.min(currentFps, 120)} FPS // ${tier.toUpperCase()}`
          : '2D FALLBACK MODE';
      }
    }

    loops.forEach((loop) => {
      if (loop.alwaysOn || loop.inView) {
        loop.fn(dt, now * 0.001, reducedMotion);
      }
    });
  }

  function createStudioEnvironment(renderer) {
    const THREE = window.THREE;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#0b1228');
    bg.addColorStop(0.5, '#04060e');
    bg.addColorStop(1, '#0c0820');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    const topBox = ctx.createLinearGradient(0, 12, 0, 88);
    topBox.addColorStop(0, 'rgba(255,255,255,0.98)');
    topBox.addColorStop(1, 'rgba(224,242,254,0)');
    ctx.fillStyle = topBox;
    ctx.fillRect(40, 14, 432, 64);

    const leftRim = ctx.createRadialGradient(96, 128, 6, 96, 128, 95);
    leftRim.addColorStop(0, 'rgba(0, 240, 255, 0.95)');
    leftRim.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = leftRim;
    ctx.fillRect(0, 20, 210, 210);

    const rightRim = ctx.createRadialGradient(412, 134, 6, 412, 134, 98);
    rightRim.addColorStop(0, 'rgba(168, 85, 247, 0.92)');
    rightRim.addColorStop(1, 'rgba(168, 85, 247, 0)');
    ctx.fillStyle = rightRim;
    ctx.fillRect(300, 25, 212, 210);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fillRect(0, 126, 512, 3);

    const equirectTex = new THREE.CanvasTexture(c);
    equirectTex.mapping = THREE.EquirectangularReflectionMapping;
    equirectTex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromEquirectangular(equirectTex).texture;
    equirectTex.dispose();
    pmrem.dispose();
    return envTex;
  }

  function lazyMount(element, mountFn) {
    if (!element) {
      mountFn();
      return;
    }
    let mounted = false;
    const triggerMount = () => {
      if (mounted) return;
      mounted = true;
      obs.disconnect();
      mountFn();
    };
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          triggerMount();
        }
      },
      { rootMargin: '950px 0px 950px 0px', threshold: 0.01 }
    );
    obs.observe(element);
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight + 950 && rect.bottom > -950) {
      triggerMount();
    }
    return triggerMount;
  }

  window.PortfolioPerf = {
    hasWebGL,
    tier,
    isMobile,
    createStudioEnvironment,
    lazyMount,
    getReducedMotion: () => reducedMotion,
    setReducedMotion: (val) => {
      reducedMotion = Boolean(val);
      applyReducedMotionClass();
    },
    getMaxPixelRatio: () => {
      const dpr = window.devicePixelRatio || 1;
      if (tier === 'low') return Math.min(dpr, 1.25);
      if (tier === 'medium') return Math.min(dpr, 1.5);
      return Math.min(dpr, 2);
    },
    registerLoop: (id, element, fn, options = {}) => {
      const loopObj = {
        id,
        element,
        fn,
        inView: true,
        alwaysOn: Boolean(options.alwaysOn)
      };
      loops.set(id, loopObj);
      if (element && !options.alwaysOn) {
        element.dataset.perfLoopId = id;
        intersectionObserver.observe(element);
      }
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    },
    initUI: () => {
      applyReducedMotionClass();
      const btn = document.getElementById('motion-toggle-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          window.PortfolioPerf.setReducedMotion(!reducedMotion);
        });
      }
    }
  };
})();
