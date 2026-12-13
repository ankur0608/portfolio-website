/**
 * ============================================================================
 * 04. CINEMATIC 3D DEVICE SHOWCASE (LAPTOP / DESKTOP / PHONE + HORIZONTAL SCROLL)
 * ============================================================================
 * - Procedural 3D Laptop, Studio Display, and Smartphone models in Three.js PBR.
 * - Real project UI screenshot textures mapped cleanly onto device screens.
 * - GSAP ScrollTrigger pinned horizontal scroll synced with 3D device motion.
 * - Drag-to-rotate + click 3D device or button to open shared Case Study modal.
 */

(function () {
  'use strict';

  window.initDeviceShowcase = function initDeviceShowcase() {
    const projects = window.PORTFOLIO_CONFIG.projects;
    const perf = window.PortfolioPerf;

    const section = document.getElementById('projects');
    const pinnedViewport = document.getElementById('showcase-pinned-viewport');
    const track = document.getElementById('showcase-horizontal-track');
    const galleryStrip = document.getElementById('showcase-gallery-strip');
    const counterEl = document.getElementById('showcase-counter');
    const prevBtn = document.getElementById('showcase-prev-btn');
    const nextBtn = document.getElementById('showcase-next-btn');
    const canvas = document.getElementById('showcase-canvas');
    const fallbackImg = document.getElementById('showcase-fallback-img');

    if (!section || !track || !projects.length) return;

    track.innerHTML = projects
      .map(
        (p, idx) => `
      <article class="showcase-slide-panel ${idx === 0 ? 'is-active' : ''}" data-showcase-index="${idx}">
        <div class="frost-panel prism-border tilt-card showcase-card-frame" data-tilt="4">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <span class="mono-eyebrow">${p.index} // ${p.category.toUpperCase()}</span>
            <span class="tech-tag">${(p.deviceType || 'desktop').toUpperCase()} MODEL • ${p.year}</span>
          </div>

          <div>
            <h3 style="font-family:var(--font-display);font-size:clamp(1.3rem,2.05vw,1.9rem);line-height:1.08;color:var(--text-primary);">
              ${p.title}
            </h3>
            <p style="color:var(--aurora-blue);font-size:0.9rem;margin-top:0.25rem;font-weight:500;">${p.subtitle}</p>
          </div>

          <p style="color:var(--text-secondary);font-size:0.9rem;line-height:1.54;">${p.summary}</p>

          <div class="project-metrics-row">
            ${p.metrics
              .map(
                (m) => `
              <div class="project-metric-box">
                <span>${m.label}</span>
                <strong>${m.value}</strong>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="tech-tag-list">
            ${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>

          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-top:0.2rem;">
            <button type="button" class="btn-magnetic btn-primary btn-sm magnetic" data-showcase-case="${p.id}">
              <span>Open Case Study &amp; Gallery</span>
              <span aria-hidden="true">↗</span>
            </button>
            <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-magnetic btn-glass btn-sm">
              Live Build
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    if (galleryStrip) {
      galleryStrip.innerHTML = projects
        .map(
          (p, i) => `
        <button type="button" class="chip-btn ${i === 0 ? 'is-active' : ''}" data-jump-showcase="${i}" role="tab" aria-selected="${i === 0}">
          ${p.index} ${p.title.split(' ')[0]}
        </button>
      `
        )
        .join('');
    }

    let activeIndex = 0;
    let scrollTriggerInstance = null;
    let onProjectChanged3D = null;

    function setActiveProjectUI(idx) {
      if (idx === activeIndex && counterEl && counterEl.textContent.startsWith(projects[idx].index)) return;
      activeIndex = idx;
      const p = projects[idx];
      if (counterEl) counterEl.textContent = `${p.index} / ${String(projects.length).padStart(2, '0')}`;
      if (fallbackImg) {
        fallbackImg.src = p.screenImage;
        fallbackImg.alt = `${p.title} Interface Screenshot`;
      }
      track.querySelectorAll('.showcase-slide-panel').forEach((slide, i) => {
        slide.classList.toggle('is-active', i === idx);
      });
      if (galleryStrip) {
        galleryStrip.querySelectorAll('[data-jump-showcase]').forEach((btn, i) => {
          const isAct = i === idx;
          btn.classList.toggle('is-active', isAct);
          btn.setAttribute('aria-selected', String(isAct));
        });
      }
      if (onProjectChanged3D) onProjectChanged3D(idx);
    }

    function jumpToProject(idx) {
      const clamped = Math.max(0, Math.min(projects.length - 1, idx));
      if (scrollTriggerInstance) {
        const totalDist = scrollTriggerInstance.end - scrollTriggerInstance.start;
        const targetScroll = scrollTriggerInstance.start + (clamped / Math.max(1, projects.length - 1)) * totalDist;
        if (window.portfolioLenis && !perf.getReducedMotion()) {
          window.portfolioLenis.scrollTo(targetScroll, { duration: 0.95 });
        } else if (window.gsap) {
          window.gsap.to(window, {
            scrollTo: { y: targetScroll, autoKill: false },
            duration: 0.85,
            ease: 'power3.inOut'
          });
        } else {
          window.scrollTo(0, targetScroll);
        }
      } else {
        track.style.transform = `translate3d(-${clamped * 100}%, 0, 0)`;
        setActiveProjectUI(clamped);
      }
    }

    if (galleryStrip) {
      galleryStrip.querySelectorAll('[data-jump-showcase]').forEach((btn) => {
        btn.addEventListener('click', () => jumpToProject(Number(btn.dataset.jumpShowcase)));
      });
    }
    if (prevBtn) prevBtn.addEventListener('click', () => jumpToProject(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => jumpToProject(activeIndex + 1));

    track.querySelectorAll('[data-showcase-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.openPortfolioCaseModal) window.openPortfolioCaseModal(btn.dataset.showcaseCase);
      });
    });

    let horizontalProgress = 0;
    if (window.gsap && window.ScrollTrigger) {
      scrollTriggerInstance = window.ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (projects.length - 1) * 0.92)}`,
        pin: pinnedViewport,
        pinSpacing: true,
        scrub: perf.getReducedMotion() ? false : 0.65,
        anticipatePin: 1,
        onUpdate: (self) => {
          horizontalProgress = self.progress;
          const xPct = -self.progress * (projects.length - 1) * 100;
          track.style.transform = `translate3d(${xPct}%, 0, 0)`;
          const idx = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)));
          setActiveProjectUI(idx);
        }
      });
    }

    if (!perf.hasWebGL || !canvas) return;

    perf.lazyMount(section, function mountShowcaseWebGL() {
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

      const stageEl = canvas.parentElement;
      const getSize = () => ({ w: stageEl.clientWidth || 640, h: stageEl.clientHeight || 480 });
      const sz = getSize();

      renderer.setPixelRatio(perf.getMaxPixelRatio());
      renderer.setSize(sz.w, sz.h, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.22;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, sz.w / sz.h, 0.1, 100);
      camera.position.set(0, 0.08, 5.75);
      camera.lookAt(0, -0.02, 0);

      scene.environment = perf.createStudioEnvironment(renderer);

      scene.add(new THREE.AmbientLight('#cbd5e1', 1.35));
      const key = new THREE.DirectionalLight('#ffffff', 2.55);
      key.position.set(4, 6, 5);
      scene.add(key);

      const accentLight = new THREE.PointLight('#0ea5e9', 11, 16, 1.4);
      accentLight.position.set(-3.5, 1.8, 3);
      scene.add(accentLight);

      const rimBackLight = new THREE.PointLight('#6366f1', 11, 16, 1.4);
      rimBackLight.position.set(3.2, 2.2, -2.5);
      scene.add(rimBackLight);

      const deviceRoot = new THREE.Group();
      scene.add(deviceRoot);

      const aluminumMat = new THREE.MeshStandardMaterial({
        color: '#3b4e6e',
        metalness: 0.84,
        roughness: 0.22,
        envMapIntensity: 1.85
      });
      const chromeAccentMat = new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.94,
        roughness: 0.16,
        envMapIntensity: 1.8
      });
      const darkGlassMat = new THREE.MeshPhysicalMaterial({
        color: '#060810',
        metalness: 0.2,
        roughness: 0.08,
        clearcoat: 1.0
      });

      const textureLoader = new THREE.TextureLoader();
      const projectTextures = new Map();
      projects.forEach((p) => {
        const tex = textureLoader.load(p.screenImage);
        tex.colorSpace = THREE.SRGBColorSpace;
        projectTextures.set(p.id, tex);
      });

      const screenMat = new THREE.MeshBasicMaterial({
        map: projectTextures.get(projects[0].id)
      });

      function createLaptopModel() {
        const group = new THREE.Group();
        const base = new THREE.Mesh(new RoundedBoxGeometry(3.4, 0.12, 2.35, 3, 0.04), aluminumMat);
        base.position.set(0, -0.75, 0.2);
        group.add(base);

        const keyWell = new THREE.Mesh(new RoundedBoxGeometry(2.85, 0.02, 1.05, 2, 0.01), darkGlassMat);
        keyWell.position.set(0, -0.68, -0.18);
        group.add(keyWell);

        const trackpad = new THREE.Mesh(new RoundedBoxGeometry(1.15, 0.015, 0.72, 2, 0.01), chromeAccentMat);
        trackpad.position.set(0, -0.68, 0.85);
        group.add(trackpad);

        const lidPivot = new THREE.Group();
        lidPivot.position.set(0, -0.7, -0.95);
        lidPivot.rotation.x = -0.22;

        const lidBody = new THREE.Mesh(new RoundedBoxGeometry(3.4, 2.2, 0.08, 3, 0.04), aluminumMat);
        lidBody.position.set(0, 1.1, 0);
        lidPivot.add(lidBody);

        const bezel = new THREE.Mesh(new RoundedBoxGeometry(3.26, 2.06, 0.02, 2, 0.02), darkGlassMat);
        bezel.position.set(0, 1.1, 0.042);
        lidPivot.add(bezel);

        const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 1.95), screenMat);
        screen.position.set(0, 1.1, 0.056);
        lidPivot.add(screen);

        group.add(lidPivot);
        group.position.y = -0.1;
        return group;
      }

      function createDesktopModel() {
        const group = new THREE.Group();
        const monitor = new THREE.Mesh(new RoundedBoxGeometry(3.85, 2.4, 0.11, 3, 0.04), aluminumMat);
        monitor.position.set(0, 0.38, 0);
        group.add(monitor);

        const bezel = new THREE.Mesh(new RoundedBoxGeometry(3.72, 2.26, 0.02, 2, 0.02), darkGlassMat);
        bezel.position.set(0, 0.38, 0.055);
        group.add(bezel);

        const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.58, 2.16), screenMat);
        screen.position.set(0, 0.38, 0.068);
        group.add(screen);

        const neck = new THREE.Mesh(new RoundedBoxGeometry(0.46, 1.15, 0.08, 2, 0.02), chromeAccentMat);
        neck.position.set(0, -0.82, -0.18);
        neck.rotation.x = 0.16;
        group.add(neck);

        const foot = new THREE.Mesh(new RoundedBoxGeometry(1.55, 0.06, 0.92, 3, 0.02), chromeAccentMat);
        foot.position.set(0, -1.36, -0.05);
        group.add(foot);

        return group;
      }

      function createPhoneModel() {
        const group = new THREE.Group();
        const body = new THREE.Mesh(new RoundedBoxGeometry(1.52, 3.05, 0.14, 4, 0.16), chromeAccentMat);
        group.add(body);

        const innerFrame = new THREE.Mesh(new RoundedBoxGeometry(1.44, 2.97, 0.15, 4, 0.14), darkGlassMat);
        group.add(innerFrame);

        const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 2.74), screenMat);
        screen.position.set(0, 0, 0.08);
        group.add(screen);

        const island = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.09, 0.02, 2, 0.04), darkGlassMat);
        island.position.set(0, 1.24, 0.084);
        group.add(island);

        return group;
      }

      const models = {
        laptop: createLaptopModel(),
        desktop: createDesktopModel(),
        phone: createPhoneModel()
      };
      models.laptop.scale.setScalar(1.06);
      models.desktop.scale.setScalar(1.02);
      models.phone.scale.setScalar(1.1);

      Object.values(models).forEach((m) => {
        m.visible = false;
        deviceRoot.add(m);
      });

      const stageRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.015, 12, 96),
        new THREE.MeshBasicMaterial({ color: '#38e8ff', transparent: true, opacity: 0.45 })
      );
      stageRing.rotation.x = Math.PI * 0.5;
      stageRing.position.y = -1.78;
      deviceRoot.add(stageRing);

      const stageMouse = { x: 0, y: 0, dragYaw: 0, dragPitch: 0, dragging: false, moved: 0, lx: 0, ly: 0 };

      let currentDeviceType = null;
      function applyProjectTo3D(idx) {
        const p = projects[idx];
        if (!p) return;

        stageMouse.dragYaw = 0;
        stageMouse.dragPitch = 0;

        const tex = projectTextures.get(p.id);
        if (tex) {
          screenMat.map = tex;
          screenMat.needsUpdate = true;
        }

        accentLight.color.set(p.accent);
        stageRing.material.color.set(p.accent);

        const targetDevice = p.deviceType || 'desktop';
        if (currentDeviceType !== targetDevice) {
          Object.entries(models).forEach(([k, m]) => {
            m.visible = k === targetDevice;
          });
          currentDeviceType = targetDevice;
        }

        if (window.gsap && !perf.getReducedMotion()) {
          window.gsap.fromTo(
            deviceRoot.scale,
            { x: 0.88, y: 0.88, z: 0.88 },
            { x: 1, y: 1, z: 1, duration: 0.55, ease: 'back.out(1.4)' }
          );
        }
      }

      onProjectChanged3D = applyProjectTo3D;
      applyProjectTo3D(activeIndex);

      canvas.style.cursor = 'grab';
      canvas.addEventListener('pointerdown', (e) => {
        stageMouse.dragging = true;
        stageMouse.moved = 0;
        stageMouse.lx = e.clientX;
        stageMouse.ly = e.clientY;
        canvas.style.cursor = 'grabbing';
      });
      window.addEventListener('pointermove', (e) => {
        if (stageMouse.dragging) {
          const dx = e.clientX - stageMouse.lx;
          const dy = e.clientY - stageMouse.ly;
          stageMouse.lx = e.clientX;
          stageMouse.ly = e.clientY;
          stageMouse.moved += Math.hypot(dx, dy);
          stageMouse.dragYaw += dx * 0.012;
          stageMouse.dragPitch = Math.max(-0.45, Math.min(0.45, stageMouse.dragPitch + dy * 0.008));
        }
        const rect = canvas.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          stageMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          stageMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        }
      }, { passive: true });
      window.addEventListener('pointerup', () => {
        if (stageMouse.dragging) {
          stageMouse.dragging = false;
          canvas.style.cursor = 'grab';
        }
      });
      canvas.addEventListener('pointerleave', () => {
        stageMouse.x = 0;
        stageMouse.y = 0;
      });

      canvas.addEventListener('click', () => {
        if (stageMouse.moved > 8) return;
        const p = projects[activeIndex];
        if (p && window.openPortfolioCaseModal) window.openPortfolioCaseModal(p.id);
      });

      window.addEventListener('resize', () => {
        const { w, h } = getSize();
        renderer.setPixelRatio(perf.getMaxPixelRatio());
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });

      perf.registerLoop('device-showcase', section, (dt, elapsed, reduced) => {
        const floatOffset = reduced ? 0 : Math.sin(elapsed * 1.4) * 0.06;
        deviceRoot.position.y = floatOffset;

        const scrollSpin = horizontalProgress * Math.PI * 1.35;
        const targetRotY = Math.sin(scrollSpin) * 0.4 + stageMouse.x * 0.3 + stageMouse.dragYaw;
        const targetRotX = 0.05 + stageMouse.y * 0.18 + stageMouse.dragPitch;

        deviceRoot.rotation.y += (targetRotY - deviceRoot.rotation.y) * 0.09;
        deviceRoot.rotation.x += (targetRotX - deviceRoot.rotation.x) * 0.09;

        stageRing.rotation.z += dt * 0.25 * (reduced ? 0.1 : 1.0);
        renderer.render(scene, camera);
      });
    });
  };
})();
