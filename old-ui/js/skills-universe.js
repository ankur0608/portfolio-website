/**
 * ============================================================================
 * 04. INTERACTIVE 3D SKILLS UNIVERSE (THREE.JS + RAYCASTING + ARCBALL ORBIT)
 * ============================================================================
 */

(function () {
  'use strict';

  window.initSkillsUniverse = function initSkillsUniverse() {
    const skills = window.PORTFOLIO_DATA.skills;
    const perf = window.PortfolioPerf;
    const section = document.getElementById('skills');
    const canvas = document.getElementById('skills-canvas');
    const fallbackGrid = document.getElementById('skills-fallback-grid');

    if (!section || !skills.length) return;

    const elGlyph = document.getElementById('skill-glyph');
    const elName = document.getElementById('skill-name');
    const elMeta = document.getElementById('skill-meta');
    const elLevelPct = document.getElementById('skill-level-pct');
    const elMeterFill = document.getElementById('skill-meter-fill');
    const elSummary = document.getElementById('skill-summary');
    const elConnections = document.getElementById('skill-connections');
    const prevBtn = document.getElementById('skill-prev-btn');
    const nextBtn = document.getElementById('skill-next-btn');
    const resetBtn = document.getElementById('skill-reset-orbit');
    const filterBtns = Array.from(document.querySelectorAll('[data-skill-filter]'));
    const allPillsContainer = document.getElementById('skills-all-pills');
    const totalCountEl = document.getElementById('skills-total-count');

    let selectedId = skills[0].id;
    let activeFilter = 'all';
    let focusSkillCameraFn = null;

    if (totalCountEl) totalCountEl.textContent = String(skills.length);

    if (allPillsContainer) {
      allPillsContainer.innerHTML = skills
        .map(
          (s) => `
        <button type="button" class="skill-dir-pill" data-dir-skill="${s.id}" data-dir-cat="${s.category}">
          <span class="skill-dir-dot" style="background:${s.color};box-shadow:0 0 8px ${s.color};"></span>
          <span>${s.name}</span>
          <span class="skill-dir-pct">${s.level}%</span>
        </button>
      `
        )
        .join('');

      allPillsContainer.querySelectorAll('[data-dir-skill]').forEach((btn) => {
        btn.addEventListener('click', () => selectSkill(btn.dataset.dirSkill, true));
      });
    }

    if (fallbackGrid) {
      fallbackGrid.innerHTML = skills
        .map(
          (s) => `
        <button type="button" class="glass-panel" data-select-skill="${s.id}" style="padding:0.9rem;text-align:left;">
          <div style="font-family:var(--font-display);font-weight:800;font-size:1.1rem;color:${s.color};">${s.short}</div>
          <div style="font-size:0.86rem;font-weight:600;margin-top:0.25rem;">${s.name}</div>
          <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--text-muted);">${s.level}% • ${s.years}</div>
        </button>
      `
        )
        .join('');

      fallbackGrid.querySelectorAll('[data-select-skill]').forEach((btn) => {
        btn.addEventListener('click', () => selectSkill(btn.dataset.selectSkill));
      });
    }

    function selectSkill(id, moveCamera = true) {
      const skill = skills.find((s) => s.id === id) || skills[0];
      selectedId = skill.id;

      if (elGlyph) {
        elGlyph.textContent = skill.short;
        elGlyph.style.color = skill.color;
        elGlyph.style.borderColor = skill.color;
        elGlyph.style.boxShadow = `0 0 24px -6px ${skill.color}`;
      }
      if (elName) elName.textContent = skill.name;
      if (elMeta) elMeta.textContent = `${skill.category.toUpperCase()} • ${skill.years.toUpperCase()}`;
      if (elLevelPct) elLevelPct.textContent = `${skill.level}%`;
      if (elMeterFill) {
        elMeterFill.style.width = `${skill.level}%`;
        elMeterFill.style.background = `linear-gradient(90deg, ${skill.color}, #8b5cf6)`;
      }
      if (elSummary) elSummary.textContent = skill.summary;

      if (allPillsContainer) {
        allPillsContainer.querySelectorAll('[data-dir-skill]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.dataset.dirSkill === skill.id);
        });
      }

      if (elConnections) {
        elConnections.innerHTML = skill.connections
          .map((cid) => {
            const target = skills.find((x) => x.id === cid);
            if (!target) return '';
            return `<button type="button" class="chip-btn" data-jump-skill="${target.id}">${target.name} ↗</button>`;
          })
          .join('');

        elConnections.querySelectorAll('[data-jump-skill]').forEach((btn) => {
          btn.addEventListener('click', () => selectSkill(btn.dataset.jumpSkill, true));
        });
      }

      if (moveCamera && focusSkillCameraFn) {
        focusSkillCameraFn(skill.id);
      }
    }

    selectSkill(selectedId, false);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = skills.findIndex((s) => s.id === selectedId);
        const nextIdx = (idx - 1 + skills.length) % skills.length;
        selectSkill(skills[nextIdx].id, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = skills.findIndex((s) => s.id === selectedId);
        const nextIdx = (idx + 1) % skills.length;
        selectSkill(skills[nextIdx].id, true);
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.skillFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (allPillsContainer) {
          allPillsContainer.querySelectorAll('[data-dir-skill]').forEach((pill) => {
            const match = activeFilter === 'all' || pill.dataset.dirCat === activeFilter;
            pill.classList.toggle('is-dimmed', !match);
          });
        }
        if (activeFilter !== 'all') {
          const firstMatch = skills.find((s) => s.category === activeFilter);
          if (firstMatch) selectSkill(firstMatch.id, true);
        }
      });
    });

    if (!perf.hasWebGL || !canvas) return;

    perf.lazyMount(section, function mountSkillsWebGL() {
      const THREE = window.THREE;
      const shell = canvas.parentElement;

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

      const getSize = () => ({
        w: shell.clientWidth || 720,
        h: shell.clientHeight || 560
      });

      const sz = getSize();
      renderer.setPixelRatio(perf.getMaxPixelRatio());
      renderer.setSize(sz.w, sz.h, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(46, sz.w / sz.h, 0.1, 100);

      const universeGroup = new THREE.Group();
      scene.add(universeGroup);

      scene.add(new THREE.AmbientLight('#475569', 1.2));
      const coreLight = new THREE.PointLight('#38bdf8', 22, 18, 1.3);
      scene.add(coreLight);
      const violetLight = new THREE.PointLight('#a855f7', 12, 22, 1.4);
      violetLight.position.set(-4, 3, 4);
      scene.add(violetLight);

      const plasmaUniforms = { uTime: { value: 0 } };
      const centralSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 48, 48),
        new THREE.ShaderMaterial({
          uniforms: plasmaUniforms,
          vertexShader: `
            varying vec3 vNormal;
            varying vec3 vPos;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              vPos = position;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec3 vNormal;
            varying vec3 vPos;
            uniform float uTime;
            void main() {
              float fresnel = pow(1.0 - abs(vNormal.z), 2.2);
              float pulse = 0.5 + 0.5 * sin(vPos.y * 5.0 - uTime * 2.5 + vPos.x * 3.0);
              vec3 coreCol = mix(vec3(0.04, 0.16, 0.45), vec3(0.55, 0.25, 0.96), pulse);
              vec3 rimCol = vec3(0.0, 0.94, 1.0);
              vec3 finalCol = mix(coreCol, rimCol, fresnel * 0.92);
              gl_FragColor = vec4(finalCol * (1.05 + fresnel * 0.7), 1.0);
            }
          `
        })
      );
      universeGroup.add(centralSphere);

      const coreLattice = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.18, 1),
        new THREE.MeshBasicMaterial({ color: '#38bdf8', wireframe: true, transparent: true, opacity: 0.3 })
      );
      universeGroup.add(coreLattice);

      const haloRadii = [2.9, 3.6, 4.3];
      haloRadii.forEach((r, idx) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.008, 8, 128),
          new THREE.MeshBasicMaterial({
            color: idx % 2 === 0 ? '#38bdf8' : '#8b5cf6',
            transparent: true,
            opacity: 0.18
          })
        );
        ring.rotation.set(Math.PI * 0.45 + idx * 0.22, idx * 0.35, 0);
        universeGroup.add(ring);
      });

      function createTechNodeTexture(skill, isSelected) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        const glow = ctx.createRadialGradient(128, 128, 36, 128, 128, 122);
        glow.addColorStop(0, skill.color + (isSelected ? 'bb' : '55'));
        glow.addColorStop(0.6, skill.color + '22');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, 256, 256);

        ctx.beginPath();
        ctx.arc(128, 128, 72, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(12, 22, 46, 0.96)' : 'rgba(8, 12, 26, 0.88)';
        ctx.fill();

        ctx.lineWidth = isSelected ? 7 : 4;
        ctx.strokeStyle = skill.color;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '800 54px Syne, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(skill.short, 128, 114);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 18px "JetBrains Mono", monospace';
        const label = skill.name.length > 12 ? skill.name.split(' ')[0].toUpperCase() : skill.name.toUpperCase();
        ctx.fillText(label, 128, 162);

        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      const nodeEntries = [];
      const clickableMeshes = [];

      skills.forEach((skill) => {
        const normalTex = createTechNodeTexture(skill, false);
        const activeTex = createTechNodeTexture(skill, true);

        const spriteMat = new THREE.SpriteMaterial({
          map: skill.id === selectedId ? activeTex : normalTex,
          transparent: true,
          depthWrite: false
        });

        const sprite = new THREE.Sprite(spriteMat);
        const baseScale = 0.98;
        sprite.scale.set(baseScale, baseScale, 1);
        sprite.userData = { skill, normalTex, activeTex, baseScale };

        universeGroup.add(sprite);
        clickableMeshes.push(sprite);
        nodeEntries.push({ skill, sprite, pos: new THREE.Vector3() });
      });

      const edgePairs = [];
      const seenPairs = new Set();
      skills.forEach((s) => {
        s.connections.forEach((targetId) => {
          const key = [s.id, targetId].sort().join('::');
          if (!seenPairs.has(key)) {
            const idxA = skills.findIndex((x) => x.id === s.id);
            const idxB = skills.findIndex((x) => x.id === targetId);
            if (idxA !== -1 && idxB !== -1) {
              seenPairs.add(key);
              edgePairs.push({ idxA, idxB, idA: s.id, idB: targetId });
            }
          }
        });
      });

      const linePositions = new Float32Array(edgePairs.length * 6);
      const lineColors = new Float32Array(edgePairs.length * 6);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

      const lineMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending
      });
      const connectionLines = new THREE.LineSegments(lineGeo, lineMat);
      universeGroup.add(connectionLines);

      const dustCount = perf.tier === 'high' ? 450 : 220;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 18;
        dustPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        dustPos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dustPoints = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ color: '#7dd3fc', size: 0.04, transparent: true, opacity: 0.5 })
      );
      universeGroup.add(dustPoints);

      const orbit = {
        theta: 0.45,
        phi: 1.28,
        radius: window.innerWidth < 720 ? 10.6 : 9.2,
        targetTheta: 0.45,
        targetPhi: 1.28,
        targetRadius: window.innerWidth < 720 ? 10.6 : 9.2,
        velTheta: 0,
        velPhi: 0,
        dragging: false,
        movedDist: 0,
        lastX: 0,
        lastY: 0
      };

      const pointerNdc = new THREE.Vector2(-99, -99);
      const raycaster = new THREE.Raycaster();
      let hoveredSkillId = null;

      canvas.addEventListener('pointerdown', (e) => {
        orbit.dragging = true;
        orbit.movedDist = 0;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
      });

      window.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        if (!orbit.dragging) return;
        const dx = e.clientX - orbit.lastX;
        const dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.movedDist += Math.hypot(dx, dy);

        orbit.targetTheta -= dx * 0.0075;
        orbit.targetPhi = Math.max(0.45, Math.min(Math.PI - 0.45, orbit.targetPhi - dy * 0.0065));
        orbit.velTheta = -dx * 0.0025;
      }, { passive: true });

      window.addEventListener('pointerup', (e) => {
        if (!orbit.dragging) return;
        orbit.dragging = false;

        if (orbit.movedDist < 8) {
          const rect = canvas.getBoundingClientRect();
          if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
            pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointerNdc, camera);
            const hits = raycaster.intersectObjects(clickableMeshes, false);
            if (hits.length > 0) {
              const hitSkill = hits[0].object.userData.skill;
              if (hitSkill) {
                selectSkill(hitSkill.id, true);
              }
            }
          }
        }
      });

      focusSkillCameraFn = (skillId) => {
        const entry = nodeEntries.find((n) => n.skill.id === skillId);
        if (!entry) return;

        const p = entry.pos.clone();
        if (p.lengthSq() < 0.01) return;
        const r = p.length();
        const targetTheta = Math.atan2(p.x, p.z);
        const targetPhi = Math.acos(Math.max(-0.85, Math.min(0.85, p.y / r)));
        const targetRad = window.innerWidth < 720 ? 9.8 : 8.2;

        if (window.gsap) {
          window.gsap.to(orbit, {
            targetTheta,
            targetPhi: Math.max(0.65, Math.min(Math.PI - 0.65, targetPhi)),
            targetRadius: targetRad,
            duration: 1.05,
            ease: 'power3.out'
          });
        } else {
          orbit.targetTheta = targetTheta;
          orbit.targetPhi = targetPhi;
          orbit.targetRadius = targetRad;
        }
      };

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          const baseR = window.innerWidth < 720 ? 10.6 : 9.2;
          if (window.gsap) {
            window.gsap.to(orbit, { targetPhi: 1.28, targetRadius: baseR, duration: 0.9, ease: 'power3.out' });
          }
        });
      }

      window.addEventListener('resize', () => {
        const { w, h } = getSize();
        renderer.setPixelRatio(perf.getMaxPixelRatio());
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });

      const colorActive = new THREE.Color('#00f0ff');
      const colorHighlight = new THREE.Color('#a855f7');
      const colorDim = new THREE.Color('#1e293b');
      let orbitClock = 0;

      perf.registerLoop('skills-universe', section, (dt, elapsed, reduced) => {
        const motionMult = reduced ? 0.08 : 1.0;
        orbitClock += dt * motionMult;
        plasmaUniforms.uTime.value += dt * motionMult;

        centralSphere.rotation.y += dt * 0.25 * motionMult;
        coreLattice.rotation.y -= dt * 0.18 * motionMult;
        coreLattice.rotation.x += dt * 0.1 * motionMult;

        if (!orbit.dragging && !reduced) {
          orbit.targetTheta += dt * 0.09 + orbit.velTheta;
          orbit.velTheta *= 0.94;
        }

        orbit.theta += (orbit.targetTheta - orbit.theta) * 0.085;
        orbit.phi += (orbit.targetPhi - orbit.phi) * 0.085;
        orbit.radius += (orbit.targetRadius - orbit.radius) * 0.085;

        camera.position.set(
          orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta),
          orbit.radius * Math.cos(orbit.phi),
          orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta)
        );
        camera.lookAt(0, 0, 0);

        raycaster.setFromCamera(pointerNdc, camera);
        const hoverHits = raycaster.intersectObjects(clickableMeshes, false);
        hoveredSkillId = hoverHits.length ? hoverHits[0].object.userData.skill.id : null;
        canvas.style.cursor = orbit.dragging ? 'grabbing' : hoveredSkillId ? 'pointer' : 'grab';

        nodeEntries.forEach((entry) => {
          const s = entry.skill;
          const a = s.phase + orbitClock * s.orbitSpeed;
          const x = Math.cos(a) * s.orbitRadius;
          const zFlat = Math.sin(a) * s.orbitRadius;
          const y = Math.sin(a) * s.orbitRadius * Math.sin(s.inclination);
          const z = zFlat * Math.cos(s.inclination);

          entry.pos.set(x, y, z);
          entry.sprite.position.copy(entry.pos);

          const isSel = s.id === selectedId;
          const isHov = s.id === hoveredSkillId;
          const matchesFilter = activeFilter === 'all' || s.category === activeFilter;

          const targetTex = isSel || isHov ? entry.sprite.userData.activeTex : entry.sprite.userData.normalTex;
          if (entry.sprite.material.map !== targetTex) {
            entry.sprite.material.map = targetTex;
            entry.sprite.material.needsUpdate = true;
          }

          const targetOpacity = matchesFilter ? 1.0 : 0.22;
          entry.sprite.material.opacity += (targetOpacity - entry.sprite.material.opacity) * 0.12;

          const targetScale = isSel ? 1.38 : isHov ? 1.24 : matchesFilter ? 0.98 : 0.78;
          const curScale = entry.sprite.scale.x;
          const nextScale = curScale + (targetScale - curScale) * 0.14;
          entry.sprite.scale.set(nextScale, nextScale, 1);
        });

        const posArr = lineGeo.attributes.position.array;
        const colArr = lineGeo.attributes.color.array;
        edgePairs.forEach((edge, i) => {
          const pA = nodeEntries[edge.idxA].pos;
          const pB = nodeEntries[edge.idxB].pos;
          const o = i * 6;

          posArr[o] = pA.x; posArr[o + 1] = pA.y; posArr[o + 2] = pA.z;
          posArr[o + 3] = pB.x; posArr[o + 4] = pB.y; posArr[o + 5] = pB.z;

          const connectedToActive = edge.idA === selectedId || edge.idB === selectedId || edge.idA === hoveredSkillId || edge.idB === hoveredSkillId;
          const c1 = connectedToActive ? colorActive : colorDim;
          const c2 = connectedToActive ? colorHighlight : colorDim;

          colArr[o] = c1.r; colArr[o + 1] = c1.g; colArr[o + 2] = c1.b;
          colArr[o + 3] = c2.r; colArr[o + 4] = c2.g; colArr[o + 5] = c2.b;
        });
        lineGeo.attributes.position.needsUpdate = true;
        lineGeo.attributes.color.needsUpdate = true;

        renderer.render(scene, camera);
      });
    });
  };
})();
