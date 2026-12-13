/**
 * ============================================================================
 * 03. HENRY HEFFERNAN INTERACTIVE 3D WORKSTATION & CASE STUDY ENGINE
 * ============================================================================
 * - Procedural 3D architectural studio desk:
 *     * Ultrawide curved-bezel studio monitor with live KaelenOS CanvasTexture
 *     * Vertical secondary shader-code monitor
 *     * Mechanical keyboard with sculpted keycaps & cyan underglow
 *     * Wireless mouse, glass-side server tower, desk lamp & ceramic mug
 * - Click 3D monitor or button to smoothly GSAP-zoom camera onto the 3D screen.
 * - Real-time interactive terminal commands render directly onto the 3D screen.
 * - Fullscreen Case Study modal with gallery thumbnails & live sim canvas.
 */

(function () {
  'use strict';

  window.initWorkstation3D = function initWorkstation3D() {
    const cfg = window.PORTFOLIO_CONFIG;
    const projects = cfg.projects;
    const perf = window.PortfolioPerf;

    const section = document.getElementById('workstation');
    const canvas = document.getElementById('workstation-canvas');
    const counterEl = document.getElementById('project-counter');
    const fallbackImg = document.getElementById('workstation-fallback-img');

    const elCat = document.getElementById('ws-project-cat');
    const elYear = document.getElementById('ws-project-year');
    const elTitle = document.getElementById('ws-project-title');
    const elSub = document.getElementById('ws-project-subtitle');
    const elSummary = document.getElementById('ws-project-summary');
    const elMetrics = document.getElementById('ws-project-metrics');
    const elTech = document.getElementById('ws-project-tech');
    const elLiveLink = document.getElementById('ws-live-link');
    const openCaseBtn = document.getElementById('ws-open-case-btn');
    const selectorStrip = document.getElementById('project-selector-strip');

    const focusBtn = document.getElementById('desk-focus-btn');
    const orbitBtn = document.getElementById('desk-orbit-btn');
    const termForm = document.getElementById('ws-terminal-form');
    const termInput = document.getElementById('ws-terminal-input');

    if (!section || !projects.length) return;

    let activeIndex = 0;
    let isScreenFocused = false;
    let setCameraFocusFn = null;
    let onProjectSelected3D = null;
    let appendTerminalLinesFn = null;

    // Populate bottom project tabs
    if (selectorStrip) {
      selectorStrip.innerHTML = projects
        .map(
          (p, idx) => `
        <button type="button" class="chip-btn ${idx === 0 ? 'is-active' : ''}" data-ws-project="${idx}" role="tab" aria-selected="${idx === 0}">
          ${p.index} // ${p.title}
        </button>
      `
        )
        .join('');

      selectorStrip.querySelectorAll('[data-ws-project]').forEach((btn) => {
        btn.addEventListener('click', () => selectProject(Number(btn.dataset.wsProject)));
      });
    }

    function selectProject(idx) {
      const clamped = Math.max(0, Math.min(projects.length - 1, idx));
      activeIndex = clamped;
      const p = projects[clamped];

      if (counterEl) counterEl.textContent = `${p.index} / ${String(projects.length).padStart(2, '0')}`;
      if (elCat) elCat.textContent = `${p.index} // ${p.category.toUpperCase()}`;
      if (elYear) elYear.textContent = p.year;
      if (elTitle) elTitle.textContent = p.title;
      if (elSub) elSub.textContent = p.subtitle;
      if (elSummary) elSummary.textContent = p.summary;
      if (elLiveLink) elLiveLink.href = p.liveUrl;
      if (fallbackImg) {
        fallbackImg.src = p.screenImage;
        fallbackImg.alt = `${p.title} Interface`;
      }

      if (elMetrics) {
        elMetrics.innerHTML = p.metrics
          .map(
            (m) => `
          <div class="project-metric-box">
            <span>${m.label}</span>
            <strong>${m.value}</strong>
          </div>
        `
          )
          .join('');
      }

      if (elTech) {
        elTech.innerHTML = p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('');
      }

      if (selectorStrip) {
        selectorStrip.querySelectorAll('[data-ws-project]').forEach((btn, i) => {
          const isAct = i === clamped;
          btn.classList.toggle('is-active', isAct);
          btn.setAttribute('aria-selected', String(isAct));
        });
      }

      if (onProjectSelected3D) onProjectSelected3D(clamped);
    }

    selectProject(0);

    // ------------------------------------------------------------------------
    // FULLSCREEN CASE STUDY MODAL + LIVE SIMULATION CANVAS
    // ------------------------------------------------------------------------
    const modal = document.getElementById('case-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalClose = document.getElementById('modal-close-btn');
    const modalTitle = document.getElementById('modal-project-title');
    const modalCat = document.getElementById('modal-project-cat');
    const modalSub = document.getElementById('modal-project-subtitle');
    const modalImg = document.getElementById('modal-active-img');
    const modalVideo = document.getElementById('modal-active-video');
    const modalSimCanvas = document.getElementById('modal-live-sim-canvas');
    const modalSimBtn = document.getElementById('modal-toggle-sim-btn');
    const modalCaption = document.getElementById('modal-media-caption');
    const modalThumbs = document.getElementById('modal-thumbs');
    const modalSummary = document.getElementById('modal-summary');
    const modalChallenge = document.getElementById('modal-challenge');
    const modalSolution = document.getElementById('modal-solution');
    const modalTags = document.getElementById('modal-tech-tags');
    const modalLive = document.getElementById('modal-live-link');
    const modalRepo = document.getElementById('modal-repo-link');

    let modalSimRaf = null;
    let simActive = false;
    let activeModalProject = null;

    function stopModalSim() {
      simActive = false;
      if (modalSimRaf) {
        cancelAnimationFrame(modalSimRaf);
        modalSimRaf = null;
      }
      if (modalSimCanvas) modalSimCanvas.style.display = 'none';
      if (modalVideo) {
        modalVideo.pause();
        modalVideo.style.display = 'none';
      }
      if (modalImg) modalImg.style.display = 'block';
      if (modalSimBtn) modalSimBtn.textContent = '▶ LAUNCH LIVE INTERACTIVE PREVIEW';
    }

    function startModalSim(proj) {
      stopModalSim();
      simActive = true;
      if (modalSimBtn) modalSimBtn.textContent = '■ SHOW STATIC SCREENSHOT';

      if (proj.videoPreviewUrl && modalVideo) {
        modalImg.style.display = 'none';
        modalVideo.src = proj.videoPreviewUrl;
        modalVideo.style.display = 'block';
        modalVideo.play().catch(() => {});
        return;
      }

      if (!modalSimCanvas) return;
      modalImg.style.display = 'none';
      modalSimCanvas.style.display = 'block';
      const ctx = modalSimCanvas.getContext('2d');
      let t = 0;

      function renderSim() {
        if (!simActive) return;
        modalSimRaf = requestAnimationFrame(renderSim);
        t += 0.028;

        const w = modalSimCanvas.width;
        const h = modalSimCanvas.height;
        ctx.fillStyle = '#040712';
        ctx.fillRect(0, 0, w, h);

        const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.45);
        g.addColorStop(0, proj.accent + '44');
        g.addColorStop(0.55, proj.secondaryAccent + '1c');
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = proj.accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y = h * 0.54 + Math.sin(x * 0.015 + t * 2.2) * 62 + Math.cos(x * 0.032 - t * 1.4) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        for (let i = 0; i < 9; i++) {
          const ang = t + (i / 9) * Math.PI * 2;
          const rx = w * 0.5 + Math.cos(ang) * 210;
          const ry = h * 0.48 + Math.sin(ang * 1.3) * 105;
          ctx.beginPath();
          ctx.arc(rx, ry, 7, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? proj.accent : proj.secondaryAccent;
          ctx.fill();
        }

        ctx.fillStyle = '#f0f7ff';
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(`LIVE TELEMETRY SIMULATION // ${proj.title}`, 34, 46);
        ctx.fillStyle = proj.accent;
        ctx.font = '500 14px "JetBrains Mono", monospace';
        ctx.fillText(`PIPELINE HEALTH: ${(98.4 + Math.sin(t) * 1.2).toFixed(2)}%  |  60.0 FPS LOCK`, 34, 74);
      }

      renderSim();
    }

    function openCaseModal(projectObj) {
      const p = projectObj || projects[activeIndex];
      if (!p || !modal) return;
      activeModalProject = p;
      stopModalSim();

      modalCat.textContent = `${p.index} // ${p.category.toUpperCase()} • ${p.year}`;
      modalTitle.textContent = p.title;
      modalSub.textContent = p.subtitle;
      modalSummary.textContent = p.summary;
      modalChallenge.textContent = p.challenge;
      modalSolution.textContent = p.solution;
      modalLive.href = p.liveUrl;
      modalRepo.href = p.repoUrl;
      modalTags.innerHTML = p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('');

      const firstItem = p.gallery[0] || { src: p.screenImage, caption: p.subtitle };
      modalImg.src = firstItem.src;
      modalCaption.textContent = firstItem.caption;

      modalThumbs.innerHTML = p.gallery
        .map(
          (item, i) => `
        <button type="button" class="modal-thumb-btn ${i === 0 ? 'is-active' : ''}" data-gallery-idx="${i}">
          <img src="${item.src}" alt="${item.caption}" />
        </button>
      `
        )
        .join('');

      modalThumbs.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopModalSim();
          const idx = Number(btn.dataset.galleryIdx);
          const item = p.gallery[idx];
          if (item) {
            modalImg.src = item.src;
            modalCaption.textContent = item.caption;
            modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((b, i) => b.classList.toggle('is-active', i === idx));
          }
        });
      });

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.getElementById('custom-cursor')?.classList.remove('is-labeled', 'is-magnetic');
      if (window.portfolioLenis) window.portfolioLenis.stop();
    }

    function closeCaseModal() {
      if (!modal) return;
      stopModalSim();
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (window.portfolioLenis) window.portfolioLenis.start();
    }

    if (openCaseBtn) openCaseBtn.addEventListener('click', () => openCaseModal(projects[activeIndex]));
    window.openPortfolioCaseModal = (projectId) => {
      const target = projects.find((x) => x.id === projectId);
      openCaseModal(target || projects[activeIndex]);
    };
    if (modalSimBtn) {
      modalSimBtn.addEventListener('click', () => {
        if (!activeModalProject) return;
        if (simActive) stopModalSim();
        else startModalSim(activeModalProject);
      });
    }
    if (modalClose) modalClose.addEventListener('click', closeCaseModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeCaseModal);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeCaseModal();
    });

    // Interactive Terminal Logic (works both in 3D monitor texture & fallback)
    const terminalLines = [
      'KaelenOS v4.2 Spatial Kernel initialized.',
      'Type "help" for commands, or click any project tab.'
    ];

    function runTerminalCommand(rawCmd) {
      const cmd = rawCmd.trim();
      if (!cmd) return;
      const lower = cmd.toLowerCase();
      const out = [`> ${cmd}`];

      if (lower === 'help') {
        out.push('Commands: ls | open <slug> | focus | overview | stack | whoami | clear');
      } else if (lower === 'ls') {
        out.push(projects.map((p) => `[${p.index}] ${p.slug} — ${p.title}`).join('  |  '));
      } else if (lower.startsWith('open ')) {
        const slug = lower.replace('open ', '').trim();
        const foundIdx = projects.findIndex((p) => p.slug === slug || p.id.includes(slug) || p.index === slug);
        if (foundIdx !== -1) {
          selectProject(foundIdx);
          out.push(`Mounted ${projects[foundIdx].title} onto primary display.`);
        } else {
          out.push(`Project "${slug}" not found. Try: aether, chronos, solaris, kinetix, vanguard`);
        }
      } else if (lower === 'focus') {
        if (setCameraFocusFn) setCameraFocusFn(true);
        out.push('Camera locked to primary studio monitor.');
      } else if (lower === 'overview') {
        if (setCameraFocusFn) setCameraFocusFn(false);
        out.push('Camera returned to studio desk overview.');
      } else if (lower === 'stack') {
        out.push('Three.js • WebGL/GLSL • React • Next.js • TypeScript • Node • PostgreSQL');
      } else if (lower === 'whoami') {
        out.push(`${cfg.profile.fullName} — ${cfg.profile.role}`);
      } else if (lower === 'clear') {
        terminalLines.length = 0;
        out.length = 0;
        out.push('Terminal buffer cleared.');
      } else {
        out.push(`Unknown command "${cmd}". Try "help".`);
      }

      if (appendTerminalLinesFn) appendTerminalLinesFn(out);
    }

    if (termForm && termInput) {
      termForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runTerminalCommand(termInput.value);
        termInput.value = '';
      });
    }

    if (focusBtn) focusBtn.addEventListener('click', () => setCameraFocusFn && setCameraFocusFn(true));
    if (orbitBtn) orbitBtn.addEventListener('click', () => setCameraFocusFn && setCameraFocusFn(false));

    if (!perf.hasWebGL || !canvas) return;

    // ------------------------------------------------------------------------
    // MOUNT THREE.JS INTERACTIVE 3D WORKSTATION
    // ------------------------------------------------------------------------
    perf.lazyMount(section, function mountWorkstationWebGL() {
      const THREE = window.THREE;
      const { RoundedBoxGeometry } = window.THREE_EXT;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: perf.tier !== 'low',
          powerPreference: 'high-performance'
        });
      } catch (_) {
        document.body.classList.add('no-webgl');
        return;
      }

      const shell = canvas.parentElement;
      const getSize = () => ({ w: shell.clientWidth || 720, h: shell.clientHeight || 500 });
      const sz = getSize();

      renderer.setPixelRatio(perf.getMaxPixelRatio());
      renderer.setSize(sz.w, sz.h, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      scene.environment = perf.createStudioEnvironment(renderer);

      const camera = new THREE.PerspectiveCamera(40, sz.w / sz.h, 0.1, 80);
      const camState = {
        posX: 0.45,
        posY: 1.85,
        posZ: 5.5,
        lookX: 0,
        lookY: 0.35,
        lookZ: -0.1,
        orbitYaw: 0.12,
        orbitPitch: 0.22
      };

      // Lighting
      scene.add(new THREE.AmbientLight('#334155', 1.0));
      const key = new THREE.DirectionalLight('#f8fbff', 2.4);
      key.position.set(4, 6, 4.5);
      scene.add(key);

      const monitorGlowLight = new THREE.PointLight('#38e8ff', 10, 12, 1.5);
      monitorGlowLight.position.set(0, 0.85, 0.6);
      scene.add(monitorGlowLight);

      const towerAccentLight = new THREE.PointLight('#7c83ff', 9, 10, 1.5);
      towerAccentLight.position.set(2.3, 0.6, 0.4);
      scene.add(towerAccentLight);

      const deskGroup = new THREE.Group();
      scene.add(deskGroup);

      // Materials
      const slateDeskMat = new THREE.MeshStandardMaterial({
        color: '#111827',
        roughness: 0.42,
        metalness: 0.35
      });
      const aluminumMat = new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.9,
        roughness: 0.22,
        envMapIntensity: 1.8
      });
      const darkAnodizedMat = new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.85,
        roughness: 0.28
      });
      const cyanEmissiveMat = new THREE.MeshStandardMaterial({
        color: '#38e8ff',
        emissive: '#38e8ff',
        emissiveIntensity: 1.4
      });

      // 1. Architectural Floating Desk Slab & Trim
      const deskTop = new THREE.Mesh(new RoundedBoxGeometry(5.6, 0.16, 2.7, 3, 0.04), slateDeskMat);
      deskTop.position.set(0, -0.78, 0);
      deskGroup.add(deskTop);

      const deskMatPad = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.02, 1.15, 2, 0.01), darkAnodizedMat);
      deskMatPad.position.set(-0.15, -0.69, 0.42);
      deskGroup.add(deskMatPad);

      const underGlow = new THREE.Mesh(new RoundedBoxGeometry(5.35, 0.03, 2.45, 2, 0.01), cyanEmissiveMat);
      underGlow.position.set(0, -0.87, 0);
      deskGroup.add(underGlow);

      // Architectural desk legs
      const legGeo = new RoundedBoxGeometry(0.14, 1.4, 2.1, 2, 0.03);
      const leftLeg = new THREE.Mesh(legGeo, darkAnodizedMat);
      leftLeg.position.set(-2.35, -1.55, 0);
      const rightLeg = new THREE.Mesh(legGeo, darkAnodizedMat);
      rightLeg.position.set(2.35, -1.55, 0);
      deskGroup.add(leftLeg, rightLeg);

      // 2. Primary Ultrawide Studio Monitor (Live CanvasTexture OS)
      const osCanvas = document.createElement('canvas');
      osCanvas.width = 1024;
      osCanvas.height = 600;
      const osCtx = osCanvas.getContext('2d');
      const osTexture = new THREE.CanvasTexture(osCanvas);
      osTexture.colorSpace = THREE.SRGBColorSpace;
      osTexture.minFilter = THREE.LinearFilter;

      const projectImages = new Map();
      projects.forEach((p) => {
        const img = new Image();
        img.onload = () => {
          projectImages.set(p.id, img);
          if (projects[activeIndex].id === p.id) drawMonitorOS();
        };
        img.src = p.screenImage;
      });

      function drawMonitorOS() {
        const p = projects[activeIndex];
        const w = osCanvas.width;
        const h = osCanvas.height;

        osCtx.fillStyle = '#060a16';
        osCtx.fillRect(0, 0, w, h);

        // OS Top Menu Bar
        osCtx.fillStyle = '#0d152a';
        osCtx.fillRect(0, 0, w, 42);
        osCtx.fillStyle = p.accent;
        osCtx.fillRect(0, 41, w, 2);

        osCtx.fillStyle = '#f8fbff';
        osCtx.font = '700 18px "JetBrains Mono", monospace';
        osCtx.fillText(`KAELEN_OS v4.2 // ${p.title}`, 24, 27);
        osCtx.fillStyle = p.accent;
        osCtx.textAlign = 'right';
        osCtx.fillText(`${p.index} / 05  •  60 FPS`, w - 24, 27);
        osCtx.textAlign = 'left';

        // Left Card: Live Project Screenshot Preview
        osCtx.fillStyle = '#0b1224';
        osCtx.fillRect(24, 62, 590, 360);
        osCtx.strokeStyle = 'rgba(186, 220, 255, 0.2)';
        osCtx.lineWidth = 2;
        osCtx.strokeRect(24, 62, 590, 360);

        const img = projectImages.get(p.id);
        if (img && img.complete && img.naturalWidth > 0) {
          osCtx.drawImage(img, 28, 66, 582, 352);
        } else {
          osCtx.fillStyle = p.accent;
          osCtx.font = '700 26px Syne, sans-serif';
          osCtx.fillText(p.title, 48, 220);
        }

        // Right Column: Live Project Metrics & Stack
        osCtx.fillStyle = '#0c152b';
        osCtx.fillRect(634, 62, 366, 360);
        osCtx.strokeRect(634, 62, 366, 360);

        osCtx.fillStyle = p.accent;
        osCtx.font = '600 15px "JetBrains Mono", monospace';
        osCtx.fillText(p.category.toUpperCase(), 654, 96);

        osCtx.fillStyle = '#ffffff';
        osCtx.font = '700 22px Syne, sans-serif';
        osCtx.fillText(p.title, 654, 130);

        p.metrics.forEach((m, mi) => {
          const my = 165 + mi * 68;
          osCtx.fillStyle = 'rgba(255,255,255,0.05)';
          osCtx.fillRect(654, my, 326, 54);
          osCtx.fillStyle = '#8ea8cc';
          osCtx.font = '600 13px "JetBrains Mono", monospace';
          osCtx.fillText(m.label, 670, my + 21);
          osCtx.fillStyle = '#ffffff';
          osCtx.font = '700 20px Syne, sans-serif';
          osCtx.fillText(m.value, 670, my + 44);
        });

        osCtx.fillStyle = p.accent;
        osCtx.font = '600 14px "JetBrains Mono", monospace';
        osCtx.fillText(p.tech.slice(0, 4).join('  •  '), 654, 398);

        // Bottom Interactive Terminal Output Panel on 3D Monitor
        osCtx.fillStyle = '#040710';
        osCtx.fillRect(24, 438, 976, 142);
        osCtx.strokeStyle = p.accent;
        osCtx.strokeRect(24, 438, 976, 142);

        osCtx.fillStyle = p.accent;
        osCtx.font = '600 14px "JetBrains Mono", monospace';
        osCtx.fillText('TERMINAL // LIVE WORKSTATION SHELL', 42, 464);

        const visibleLogs = terminalLines.slice(-4);
        osCtx.fillStyle = '#dbeafe';
        osCtx.font = '400 15px "JetBrains Mono", monospace';
        visibleLogs.forEach((line, li) => {
          osCtx.fillText(line.slice(0, 92), 42, 492 + li * 23);
        });

        osTexture.needsUpdate = true;
      }

      appendTerminalLinesFn = (lines) => {
        lines.forEach((l) => terminalLines.push(l));
        while (terminalLines.length > 24) terminalLines.shift();
        drawMonitorOS();
      };

      const monitorGroup = new THREE.Group();
      monitorGroup.position.set(0.05, 0.56, -0.58);
      deskGroup.add(monitorGroup);

      const monitorShell = new THREE.Mesh(new RoundedBoxGeometry(3.2, 1.92, 0.1, 3, 0.04), darkAnodizedMat);
      monitorGroup.add(monitorShell);

      const monitorStandNeck = new THREE.Mesh(new RoundedBoxGeometry(0.28, 1.05, 0.1, 2, 0.02), aluminumMat);
      monitorStandNeck.position.set(0, -0.78, -0.14);
      monitorStandNeck.rotation.x = 0.15;
      monitorGroup.add(monitorStandNeck);

      const monitorStandBase = new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.05, 0.65, 2, 0.02), aluminumMat);
      monitorStandBase.position.set(0, -1.24, -0.05);
      monitorGroup.add(monitorStandBase);

      const screenPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.02, 1.77),
        new THREE.MeshBasicMaterial({ map: osTexture })
      );
      screenPlane.position.set(0, 0, 0.055);
      monitorGroup.add(screenPlane);

      // 3. Secondary Vertical Code Monitor (Left Wing)
      const codeCanvas = document.createElement('canvas');
      codeCanvas.width = 360;
      codeCanvas.height = 540;
      const codeCtx = codeCanvas.getContext('2d');
      const codeTex = new THREE.CanvasTexture(codeCanvas);
      codeTex.colorSpace = THREE.SRGBColorSpace;

      const sideMonitorGroup = new THREE.Group();
      sideMonitorGroup.position.set(-2.05, 0.45, -0.25);
      sideMonitorGroup.rotation.y = 0.42;
      deskGroup.add(sideMonitorGroup);

      const sideBody = new THREE.Mesh(new RoundedBoxGeometry(1.05, 1.65, 0.08, 3, 0.03), darkAnodizedMat);
      sideMonitorGroup.add(sideBody);
      const sideScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.54), new THREE.MeshBasicMaterial({ map: codeTex }));
      sideScreen.position.z = 0.045;
      sideMonitorGroup.add(sideScreen);

      const sideStand = new THREE.Mesh(new RoundedBoxGeometry(0.16, 0.9, 0.08, 2, 0.02), aluminumMat);
      sideStand.position.set(0, -0.78, -0.1);
      sideMonitorGroup.add(sideStand);

      let codeScroll = 0;
      function drawCodeMonitor() {
        codeCtx.fillStyle = '#050814';
        codeCtx.fillRect(0, 0, 360, 540);
        codeCtx.fillStyle = '#0f172a';
        codeCtx.fillRect(0, 0, 360, 32);
        codeCtx.fillStyle = '#38e8ff';
        codeCtx.font = '700 13px "JetBrains Mono", monospace';
        codeCtx.fillText('shader_pipeline.glsl', 14, 21);

        const lines = [
          'uniform float uTime;',
          'uniform vec2 uMouse;',
          'varying vec3 vNormal;',
          'vec3 fresnel(vec3 n, vec3 v){',
          '  float f = 1.0 - dot(n, v);',
          '  return mix(vec3(0.05),',
          '    vec3(0.22,0.91,1.0),',
          '    pow(f, 2.4));',
          '}',
          'void main() {',
          '  float w = sin(uTime*1.4);',
          '  vec3 col = fresnel(n, v);',
          '  gl_FragColor = vec4(col,1);',
          '}',
          '// 60.0 FPS LOCKED'
        ];
        codeCtx.font = '500 13px "JetBrains Mono", monospace';
        for (let i = 0; i < 18; i++) {
          const line = lines[(i + Math.floor(codeScroll)) % lines.length];
          codeCtx.fillStyle = line.includes('uniform') || line.includes('void') ? '#a78bfa' : line.includes('//') ? '#34d399' : '#cbd5e1';
          codeCtx.fillText(line, 16, 62 + i * 26);
        }
        codeTex.needsUpdate = true;
      }
      drawCodeMonitor();

      // 4. Mechanical Keyboard + Keycaps + Wireless Mouse
      const kbBody = new THREE.Mesh(new RoundedBoxGeometry(1.42, 0.065, 0.52, 2, 0.02), aluminumMat);
      kbBody.position.set(-0.22, -0.64, 0.45);
      kbBody.rotation.x = 0.05;
      deskGroup.add(kbBody);

      const kbGlow = new THREE.Mesh(new RoundedBoxGeometry(1.36, 0.018, 0.46, 2, 0.01), cyanEmissiveMat);
      kbGlow.position.set(-0.22, -0.61, 0.45);
      deskGroup.add(kbGlow);

      const keyGeo = new THREE.BoxGeometry(0.085, 0.024, 0.08);
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 12; c++) {
          const keyMesh = new THREE.Mesh(keyGeo, darkAnodizedMat);
          keyMesh.position.set(-0.8 + c * 0.105, -0.59, 0.28 + r * 0.105);
          deskGroup.add(keyMesh);
        }
      }

      const mouseMesh = new THREE.Mesh(new RoundedBoxGeometry(0.24, 0.08, 0.4, 3, 0.04), darkAnodizedMat);
      mouseMesh.position.set(0.84, -0.64, 0.48);
      deskGroup.add(mouseMesh);

      // 5. Glass-Side Workstation Server Tower (Right Wing)
      const towerBody = new THREE.Mesh(new RoundedBoxGeometry(0.75, 1.38, 1.25, 3, 0.04), darkAnodizedMat);
      towerBody.position.set(2.15, -0.02, -0.2);
      deskGroup.add(towerBody);

      const towerCoreRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.024, 12, 48), cyanEmissiveMat);
      towerCoreRing.position.set(1.76, 0.1, -0.15);
      towerCoreRing.rotation.y = Math.PI / 2;
      deskGroup.add(towerCoreRing);

      // 6. Ceramic Studio Mug (Left Front)
      const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.125, 0.26, 24), aluminumMat);
      mugBody.position.set(-1.32, -0.57, 0.62);
      deskGroup.add(mugBody);

      // Hook up project switch -> 3D monitor texture & desk lights
      onProjectSelected3D = (idx) => {
        const p = projects[idx];
        monitorGlowLight.color.set(p.accent);
        cyanEmissiveMat.color.set(p.accent);
        cyanEmissiveMat.emissive.set(p.accent);
        drawMonitorOS();
      };
      drawMonitorOS();

      // Smooth Camera Focus / Desk Overview Transitions
      setCameraFocusFn = (focus) => {
        isScreenFocused = focus;
        if (focusBtn) focusBtn.classList.toggle('is-active', focus);
        if (orbitBtn) orbitBtn.classList.toggle('is-active', !focus);

        if (window.gsap) {
          if (focus) {
            window.gsap.to(camState, {
              posX: 0.05,
              posY: 0.56,
              posZ: 2.98,
              lookX: 0.05,
              lookY: 0.54,
              lookZ: -0.58,
              orbitYaw: 0,
              orbitPitch: 0,
              duration: 1.0,
              ease: 'power3.out'
            });
          } else {
            window.gsap.to(camState, {
              posX: 0.45,
              posY: 1.85,
              posZ: 5.5,
              lookX: 0,
              lookY: 0.35,
              lookZ: -0.1,
              orbitYaw: 0.12,
              orbitPitch: 0.22,
              duration: 1.0,
              ease: 'power3.out'
            });
          }
        }
      };

      // Drag Orbit + Raycast Click on 3D Monitor to Focus
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();
      const drag = { active: false, lx: 0, ly: 0, moved: 0 };

      canvas.addEventListener('pointerdown', (e) => {
        drag.active = true;
        drag.moved = 0;
        drag.lx = e.clientX;
        drag.ly = e.clientY;
      });

      window.addEventListener('pointermove', (e) => {
        if (!drag.active || isScreenFocused) return;
        const dx = e.clientX - drag.lx;
        const dy = e.clientY - drag.ly;
        drag.lx = e.clientX;
        drag.ly = e.clientY;
        drag.moved += Math.hypot(dx, dy);

        camState.orbitYaw = Math.max(-0.75, Math.min(0.75, camState.orbitYaw + dx * 0.006));
        camState.orbitPitch = Math.max(-0.15, Math.min(0.55, camState.orbitPitch + dy * 0.004));
      }, { passive: true });

      window.addEventListener('pointerup', (e) => {
        if (!drag.active) return;
        drag.active = false;
        if (drag.moved < 8) {
          const rect = canvas.getBoundingClientRect();
          if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
            pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObject(screenPlane, false);
            if (hits.length > 0) {
              setCameraFocusFn(!isScreenFocused);
            }
          }
        }
      });

      window.addEventListener('resize', () => {
        const { w, h } = getSize();
        renderer.setPixelRatio(perf.getMaxPixelRatio());
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });

      let codeTick = 0;
      perf.registerLoop('workstation-3d', section, (dt, elapsed, reduced) => {
        const speed = reduced ? 0.1 : 1.0;

        towerCoreRing.rotation.z += dt * 1.6 * speed;

        codeTick += dt * speed;
        if (codeTick > 0.35) {
          codeTick = 0;
          codeScroll += 1;
          drawCodeMonitor();
        }

        if (!isScreenFocused) {
          const radius = 5.6;
          camera.position.x = Math.sin(camState.orbitYaw) * radius + Math.sin(elapsed * 0.35) * 0.06 * speed;
          camera.position.z = Math.cos(camState.orbitYaw) * radius;
          camera.position.y = 1.45 + camState.orbitPitch * 2.1;
          camera.lookAt(camState.lookX, camState.lookY, camState.lookZ);
        } else {
          camera.position.set(camState.posX, camState.posY, camState.posZ);
          camera.lookAt(camState.lookX, camState.lookY, camState.lookZ);
        }

        renderer.render(scene, camera);
      });
    });
  };
})();
