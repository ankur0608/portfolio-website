/**
 * ============================================================================
 * 02. APPLE-STYLE SCROLL-CONTROLLED 3D FRAME SEQUENCE ENGINE
 * ============================================================================
 * - Preloads 72 high-resolution .webp frames (anchor keyframes first).
 * - Bidirectional ScrollTrigger scrubbing synced to narrative glass beats.
 * - Optional scrubbed <video> and procedural Canvas 2D fallback modes.
 */

(function () {
  'use strict';

  window.initScrollSequence = function initScrollSequence() {
    const data = window.PORTFOLIO_CONFIG.scrollSequence;
    const perf = window.PortfolioPerf;

    const section = document.getElementById('sequence');
    const pinStage = document.getElementById('sequence-pin-stage');
    const canvas = document.getElementById('sequence-canvas');
    const videoEl = document.getElementById('sequence-video');
    const beatsStack = document.getElementById('sequence-beats-stack');
    const frameCounter = document.getElementById('sequence-frame-counter');
    const progressFill = document.getElementById('sequence-progress-fill');
    const sourceBadge = document.getElementById('sequence-source-badge');

    if (!section || !canvas || !beatsStack) return;

    const ctx = canvas.getContext('2d');
    const totalFrames = data.frameCount || 72;
    const frames = new Array(totalFrames).fill(null);
    const frameReady = new Array(totalFrames).fill(false);

    let currentProgress = 0;
    let currentFrameIndex = 0;
    let activeBeatIndex = -1;
    const usingVideo = Boolean(data.videoSrc);
    let fallbackActive = false;

    beatsStack.innerHTML = data.beats
      .map(
        (beat, i) => `
      <article class="sequence-beat frost-panel prism-border ${i === 0 ? 'is-active' : ''}" data-beat-index="${i}">
        <span class="mono-eyebrow">${beat.eyebrow}</span>
        <h2 class="glacial-text">${beat.title}</h2>
        <p>${beat.copy}</p>
      </article>
    `
      )
      .join('');

    const beatNodes = Array.from(beatsStack.querySelectorAll('.sequence-beat'));

    function updateBeats(progress) {
      let matched = 0;
      data.beats.forEach((b, idx) => {
        if (progress >= b.range[0] && progress <= b.range[1]) matched = idx;
      });
      if (matched !== activeBeatIndex) {
        activeBeatIndex = matched;
        beatNodes.forEach((node, idx) => node.classList.toggle('is-active', idx === matched));
      }
    }

    function drawImageCover(img) {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || img.width || cw;
      const ih = img.naturalHeight || img.height || ch;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function drawProceduralFallback(t) {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);

      ctx.fillStyle = '#04060d';
      ctx.fillRect(0, 0, w, h);

      const grad = ctx.createRadialGradient(cx, cy, minDim * 0.04, cx, cy, minDim * 0.55);
      grad.addColorStop(0, 'rgba(56, 232, 255, 0.34)');
      grad.addColorStop(0.5, 'rgba(124, 131, 255, 0.16)');
      grad.addColorStop(1, 'rgba(4, 6, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 5; i++) {
        const radius = minDim * (0.14 + i * 0.065) * (1 + Math.sin(t * Math.PI) * 0.24);
        const angle = t * Math.PI * 2 * (i % 2 === 0 ? 1 : -1) + i;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(56, 232, 255, 0.55)' : 'rgba(167, 139, 250, 0.5)';
        ctx.lineWidth = Math.max(2, minDim * 0.004);
        ctx.beginPath();
        ctx.ellipse(0, 0, radius, radius * (0.45 + 0.3 * Math.sin(t * Math.PI + i)), 0, 0, Math.PI * 1.65);
        ctx.stroke();
        ctx.restore();
      }
    }

    function findNearestLoadedFrame(targetIdx) {
      if (frameReady[targetIdx]) return frames[targetIdx];
      for (let offset = 1; offset < totalFrames; offset++) {
        if (targetIdx - offset >= 0 && frameReady[targetIdx - offset]) return frames[targetIdx - offset];
        if (targetIdx + offset < totalFrames && frameReady[targetIdx + offset]) return frames[targetIdx + offset];
      }
      return null;
    }

    function renderAtProgress(progress, force = false) {
      const clamped = Math.min(1, Math.max(0, progress));
      currentProgress = clamped;
      const idx = Math.min(totalFrames - 1, Math.round(clamped * (totalFrames - 1)));

      if (!perf.getReducedMotion()) {
        const zoomScale = 1.0 + Math.sin(clamped * Math.PI) * 0.11;
        canvas.style.transform = `scale(${zoomScale.toFixed(4)})`;
      } else {
        canvas.style.transform = 'scale(1)';
      }

      if (frameCounter) {
        frameCounter.textContent = `FRM ${String(idx + 1).padStart(3, '0')} / ${String(totalFrames).padStart(3, '0')}`;
      }
      if (progressFill) {
        progressFill.style.width = `${(clamped * 100).toFixed(1)}%`;
      }
      updateBeats(clamped);

      if (usingVideo && videoEl && videoEl.readyState >= 2 && videoEl.duration) {
        videoEl.currentTime = clamped * videoEl.duration;
        return;
      }

      if (!force && idx === currentFrameIndex) return;
      currentFrameIndex = idx;

      const img = findNearestLoadedFrame(idx);
      if (img) drawImageCover(img);
      else if (fallbackActive) drawProceduralFallback(clamped);
    }

    function resizeCanvas() {
      const dpr = Math.min(perf.getMaxPixelRatio(), 1.5);
      const w = Math.floor((pinStage.clientWidth || window.innerWidth) * dpr);
      const h = Math.floor((pinStage.clientHeight || window.innerHeight) * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        renderAtProgress(currentProgress, true);
      }
    }

    function preloadSequenceFrames() {
      if (usingVideo) {
        videoEl.src = data.videoSrc;
        videoEl.style.display = 'block';
        canvas.style.display = 'none';
        if (sourceBadge) sourceBadge.textContent = 'MODE: SCRUBBED VIDEO STREAM';
        return Promise.resolve();
      }

      const stride = perf.isMobile ? 2 : 1;
      const keyIndices = [];
      const restIndices = [];
      for (let i = 0; i < totalFrames; i += stride) {
        if (i % 6 === 0) keyIndices.push(i);
        else restIndices.push(i);
      }

      let failedCount = 0;
      const loadFrame = (i) =>
        new Promise((resolve) => {
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            frames[i] = img;
            frameReady[i] = true;
            if (i === 0 || i === currentFrameIndex) renderAtProgress(currentProgress, true);
            resolve(true);
          };
          img.onerror = () => {
            failedCount += 1;
            if (failedCount > 4) {
              fallbackActive = true;
              if (sourceBadge) sourceBadge.textContent = 'MODE: PROCEDURAL CANVAS FALLBACK';
              renderAtProgress(currentProgress, true);
            }
            resolve(false);
          };
          img.src = data.framePath(i);
        });

      const keyPromise = Promise.all(keyIndices.map(loadFrame));
      keyPromise.then(() => {
        renderAtProgress(currentProgress, true);
        let cursor = 0;
        function loadBatch() {
          const batch = restIndices.slice(cursor, cursor + 8);
          if (!batch.length) return;
          cursor += 8;
          Promise.all(batch.map(loadFrame)).then(() => {
            if ('requestIdleCallback' in window) requestIdleCallback(loadBatch, { timeout: 300 });
            else setTimeout(loadBatch, 24);
          });
        }
        loadBatch();
      });

      return keyPromise;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (window.gsap && window.ScrollTrigger) {
      window.ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (perf.isMobile ? 2.1 : 2.9))}`,
        pin: pinStage,
        pinSpacing: true,
        scrub: perf.getReducedMotion() ? false : 0.45,
        anticipatePin: 1,
        onUpdate: (self) => renderAtProgress(self.progress)
      });
    }

    return preloadSequenceFrames();
  };
})();
