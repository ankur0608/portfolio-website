/**
 * ============================================================================
 * 04. BRUNO SIMON INTERACTIVE 3D PHYSICS SANDBOX & STACK MATRIX
 * ============================================================================
 * - 18 real-time 3D interactive tech stack blocks inside an architectural arena.
 * - Custom 3D rigid-body physics engine: gravity, floor/wall restitution,
 *   cube-cube collision impulse resolution, angular velocity & damping.
 * - Mouse/touch raycast DRAG & FLICK to throw cubes across the arena!
 * - Interactive SHOCKWAVE, ZERO-G toggle, and DROP STACK controls.
 * - Click any 3D block or matrix pill to inspect technology telemetry.
 */

(function () {
  'use strict';

  window.initPhysicsPlayground = function initPhysicsPlayground() {
    const skills = window.PORTFOLIO_CONFIG.skills;
    const perf = window.PortfolioPerf;

    const section = document.getElementById('playground');
    const canvas = document.getElementById('playground-canvas');
    const fallbackGrid = document.getElementById('skills-fallback-grid');
    const allPillsContainer = document.getElementById('skills-all-pills');
    const totalCountEl = document.getElementById('skills-total-count');

    const elGlyph = document.getElementById('skill-glyph');
    const elName = document.getElementById('skill-name');
    const elMeta = document.getElementById('skill-meta');
    const elLevelPct = document.getElementById('skill-level-pct');
    const elMeterFill = document.getElementById('skill-meter-fill');
    const elSummary = document.getElementById('skill-summary');
    const elConnections = document.getElementById('skill-connections');
    const prevBtn = document.getElementById('skill-prev-btn');
    const nextBtn = document.getElementById('skill-next-btn');
    const filterBtns = Array.from(document.querySelectorAll('[data-skill-filter]'));

    const shockwaveBtn = document.getElementById('pg-shockwave-btn');
    const zeroGBtn = document.getElementById('pg-zerog-btn');
    const resetBtn = document.getElementById('pg-reset-btn');

    if (!section || !skills.length) return;

    let selectedId = skills[0].id;
    let activeFilter = 'all';
    let pulseSkillBodyFn = null;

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
        <button type="button" class="frost-panel" data-select-skill="${s.id}" style="padding:0.85rem;text-align:left;">
          <div style="font-family:var(--font-display);font-weight:800;font-size:1.1rem;color:${s.color};">${s.short}</div>
          <div style="font-size:0.84rem;font-weight:600;margin-top:0.2rem;">${s.name}</div>
          <div style="font-family:var(--font-mono);font-size:0.64rem;color:var(--text-muted);">${s.level}% • ${s.years}</div>
        </button>
      `
        )
        .join('');

      fallbackGrid.querySelectorAll('[data-select-skill]').forEach((btn) => {
        btn.addEventListener('click', () => selectSkill(btn.dataset.selectSkill, false));
      });
    }

    function selectSkill(id, pulseBody = true) {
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
        elMeterFill.style.background = `linear-gradient(90deg, ${skill.color}, #7c83ff)`;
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

      if (pulseBody && pulseSkillBodyFn) pulseSkillBodyFn(skill.id);
    }

    selectSkill(selectedId, false);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = skills.findIndex((s) => s.id === selectedId);
        selectSkill(skills[(idx - 1 + skills.length) % skills.length].id, true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = skills.findIndex((s) => s.id === selectedId);
        selectSkill(skills[(idx + 1) % skills.length].id, true);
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
          const first = skills.find((s) => s.category === activeFilter);
          if (first) selectSkill(first.id, true);
        }
      });
    });

    if (!perf.hasWebGL || !canvas) return;

    perf.lazyMount(section, function mountPhysicsWebGL() {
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
      const getSize = () => ({ w: shell.clientWidth || 720, h: shell.clientHeight || 480 });
      const sz = getSize();

      renderer.setPixelRatio(perf.getMaxPixelRatio());
      renderer.setSize(sz.w, sz.h, false);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.22;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      scene.environment = perf.createStudioEnvironment(renderer);

      const camera = new THREE.PerspectiveCamera(42, sz.w / sz.h, 0.1, 80);
      camera.position.set(0, 4.6, 8.6);
      camera.lookAt(0, 0.65, 0);

      scene.add(new THREE.AmbientLight('#cbd5e1', 1.55));
      const key = new THREE.DirectionalLight('#ffffff', 2.4);
      key.position.set(5, 9, 6);
      scene.add(key);

      const rimCyan = new THREE.PointLight('#0ea5e9', 12, 20, 1.4);
      rimCyan.position.set(-4.5, 3, 3.5);
      scene.add(rimCyan);

      const rimViolet = new THREE.PointLight('#6366f1', 12, 20, 1.4);
      rimViolet.position.set(4.5, 3, -3);
      scene.add(rimViolet);

      // Architectural Floor & Polar Grid
      const floorY = -0.25;
      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(18, 14),
        new THREE.MeshStandardMaterial({
          color: '#dce9fa',
          roughness: 0.35,
          metalness: 0.15
        })
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.y = floorY;
      scene.add(floorMesh);

      const grid = new THREE.GridHelper(12, 16, '#0284c7', '#94b1d8');
      grid.position.y = floorY + 0.01;
      grid.material.opacity = 0.42;
      grid.material.transparent = true;
      scene.add(grid);

      // Selection Highlight Ring on Floor
      const selectRing = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.72, 36),
        new THREE.MeshBasicMaterial({ color: '#0284c7', side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
      );
      selectRing.rotation.x = -Math.PI / 2;
      selectRing.position.y = floorY + 0.02;
      scene.add(selectRing);

      // Create High-DPI Cube Texture per Skill
      function createCubeTexture(skill) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const ctx = c.getContext('2d');

        ctx.fillStyle = '#f8fbff';
        ctx.fillRect(0, 0, 256, 256);

        ctx.fillStyle = 'rgba(226, 238, 252, 0.7)';
        ctx.fillRect(14, 152, 228, 90);

        ctx.strokeStyle = skill.color;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, 236, 236);

        ctx.fillStyle = '#0a162e';
        ctx.font = '800 72px Syne, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(skill.short, 128, 106);

        ctx.fillStyle = '#1e3a5f';
        ctx.font = '700 22px "JetBrains Mono", monospace';
        const label = skill.name.length > 11 ? skill.name.split(' ')[0].toUpperCase() : skill.name.toUpperCase();
        ctx.fillText(label, 128, 192);

        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      const cubeSize = 0.86;
      const cubeHalf = cubeSize * 0.5;
      const cubeGeo = new RoundedBoxGeometry(cubeSize, cubeSize, cubeSize, 2, 0.09);

      const bodies = [];
      const pickMeshes = [];

      skills.forEach((skill, idx) => {
        const tex = createCubeTexture(skill);
        const mat = new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.24,
          metalness: 0.35,
          emissive: new THREE.Color(skill.color),
          emissiveIntensity: 0.14
        });
        const mesh = new THREE.Mesh(cubeGeo, mat);
        mesh.userData = { skill, index: idx };
        scene.add(mesh);
        pickMeshes.push(mesh);

        bodies.push({
          skill,
          mesh,
          pos: new THREE.Vector3(),
          vel: new THREE.Vector3(),
          angVel: new THREE.Vector3(),
          radius: 0.52
        });
      });

      function dropStackFormation() {
        const cols = 6;
        bodies.forEach((b, i) => {
          const row = Math.floor(i / cols);
          const col = i % cols;
          b.pos.set(
            (col - (cols - 1) * 0.5) * 1.18 + (Math.random() - 0.5) * 0.12,
            2.1 + row * 1.15 + Math.random() * 0.4,
            (row - 1) * 1.15 + (Math.random() - 0.5) * 0.15
          );
          b.vel.set((Math.random() - 0.5) * 1.2, -0.5, (Math.random() - 0.5) * 1.2);
          b.angVel.set((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2);
          b.mesh.rotation.set(Math.random() * 0.4, Math.random() * 0.6, Math.random() * 0.4);
          b.mesh.position.copy(b.pos);
        });
      }
      dropStackFormation();

      let zeroG = false;
      if (zeroGBtn) {
        zeroGBtn.addEventListener('click', () => {
          zeroG = !zeroG;
          zeroGBtn.textContent = zeroG ? 'ZERO-G: ON' : 'ZERO-G: OFF';
          zeroGBtn.setAttribute('aria-pressed', String(zeroG));
          zeroGBtn.classList.toggle('is-active', zeroG);
          if (zeroG) {
            bodies.forEach((b) => {
              b.vel.y += 1.6 + Math.random() * 1.8;
              b.angVel.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
            });
          }
        });
      }

      if (shockwaveBtn) {
        shockwaveBtn.addEventListener('click', () => {
          bodies.forEach((b) => {
            const dir = b.pos.clone().setY(0);
            if (dir.lengthSq() < 0.01) dir.set(Math.random() - 0.5, 0, Math.random() - 0.5);
            dir.normalize();
            b.vel.addScaledVector(dir, 5.5 + Math.random() * 3.5);
            b.vel.y += 5.0 + Math.random() * 3.5;
            b.angVel.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
          });
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', dropStackFormation);
      }

      pulseSkillBodyFn = (skillId) => {
        const b = bodies.find((x) => x.skill.id === skillId);
        if (!b) return;
        b.vel.y += 4.2;
        b.angVel.y += 4.5;
      };

      // Interactive Raycast Drag & Throw
      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();
      const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.9);
      const hitPoint = new THREE.Vector3();
      const prevDragPoint = new THREE.Vector3();
      let draggedBody = null;
      let dragMoved = 0;

      function updateNdc(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      }

      canvas.addEventListener('pointerdown', (e) => {
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(pickMeshes, false);
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          draggedBody = bodies[hitMesh.userData.index];
          dragMoved = 0;
          if (raycaster.ray.intersectPlane(dragPlane, prevDragPoint)) {
            draggedBody.vel.set(0, 0, 0);
          }
          canvas.style.cursor = 'grabbing';
        }
      });

      window.addEventListener('pointermove', (e) => {
        if (!draggedBody) return;
        updateNdc(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNdc, camera);
        if (raycaster.ray.intersectPlane(dragPlane, hitPoint)) {
          hitPoint.x = Math.max(-4.3, Math.min(4.3, hitPoint.x));
          hitPoint.z = Math.max(-3.0, Math.min(3.0, hitPoint.z));
          const dx = hitPoint.x - prevDragPoint.x;
          const dz = hitPoint.z - prevDragPoint.z;
          dragMoved += Math.hypot(dx, dz);

          draggedBody.pos.set(hitPoint.x, 1.05, hitPoint.z);
          draggedBody.vel.set(dx * 28, 1.5, dz * 28);
          prevDragPoint.copy(hitPoint);
        }
      }, { passive: true });

      window.addEventListener('pointerup', () => {
        if (!draggedBody) return;
        if (dragMoved < 0.12) {
          selectSkill(draggedBody.skill.id, true);
        }
        draggedBody = null;
        canvas.style.cursor = 'grab';
      });

      window.addEventListener('resize', () => {
        const { w, h } = getSize();
        renderer.setPixelRatio(perf.getMaxPixelRatio());
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      });

      const boundsX = 4.45;
      const boundsZ = 3.15;
      const maxY = 4.6;
      const deltaVec = new THREE.Vector3();

      perf.registerLoop('physics-playground', section, (dt, elapsed, reduced) => {
        const step = Math.min(dt, 0.032) * (reduced ? 0.25 : 1.0);
        const gravity = zeroG ? 0 : -14.5;

        // Integrate physics
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (b === draggedBody) {
            b.mesh.position.copy(b.pos);
            continue;
          }

          b.vel.y += gravity * step;
          if (zeroG) {
            b.vel.y += Math.sin(elapsed * 1.2 + i) * 0.55 * step;
            b.vel.multiplyScalar(0.992);
          }

          b.pos.addScaledVector(b.vel, step);

          // Floor collision
          const minY = floorY + cubeHalf;
          if (b.pos.y < minY) {
            b.pos.y = minY;
            b.vel.y = -b.vel.y * 0.45;
            b.vel.x *= 0.88;
            b.vel.z *= 0.88;
            b.angVel.multiplyScalar(0.86);
            if (Math.abs(b.vel.y) < 0.25) b.vel.y = 0;
          } else if (b.pos.y > maxY) {
            b.pos.y = maxY;
            b.vel.y = -Math.abs(b.vel.y) * 0.5;
          }

          // Arena wall bounce
          if (b.pos.x < -boundsX) {
            b.pos.x = -boundsX;
            b.vel.x = Math.abs(b.vel.x) * 0.65;
          } else if (b.pos.x > boundsX) {
            b.pos.x = boundsX;
            b.vel.x = -Math.abs(b.vel.x) * 0.65;
          }
          if (b.pos.z < -boundsZ) {
            b.pos.z = -boundsZ;
            b.vel.z = Math.abs(b.vel.z) * 0.65;
          } else if (b.pos.z > boundsZ) {
            b.pos.z = boundsZ;
            b.vel.z = -Math.abs(b.vel.z) * 0.65;
          }

          // Angular spin
          b.mesh.rotation.x += b.angVel.x * step;
          b.mesh.rotation.y += b.angVel.y * step;
          b.mesh.rotation.z += b.angVel.z * step;
          b.angVel.multiplyScalar(0.985);
          b.vel.multiplyScalar(0.996);

          // Settle flat subtly on floor
          if (!zeroG && b.pos.y <= minY + 0.02 && b.vel.lengthSq() < 0.04) {
            b.mesh.rotation.x = THREE.MathUtils.lerp(b.mesh.rotation.x, 0, 0.08);
            b.mesh.rotation.z = THREE.MathUtils.lerp(b.mesh.rotation.z, 0, 0.08);
          }

          b.mesh.position.copy(b.pos);

          // Filter & selection highlight
          const matchesFilter = activeFilter === 'all' || b.skill.category === activeFilter;
          const isSelected = b.skill.id === selectedId;
          b.mesh.material.emissiveIntensity = isSelected ? 0.55 : matchesFilter ? 0.14 : 0.02;
          const targetScale = isSelected ? 1.15 : matchesFilter ? 1.0 : 0.82;
          b.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);

          if (isSelected) {
            selectRing.position.x = b.pos.x;
            selectRing.position.z = b.pos.z;
            selectRing.material.color.set(b.skill.color);
          }
        }

        // Pairwise Elastic Collision Resolution
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            deltaVec.subVectors(b.pos, a.pos);
            const distSq = deltaVec.lengthSq();
            const minDist = a.radius + b.radius;
            if (distSq > 0.0001 && distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq);
              const normal = deltaVec.divideScalar(dist);
              const overlap = (minDist - dist) * 0.5;

              if (a !== draggedBody) a.pos.addScaledVector(normal, -overlap);
              if (b !== draggedBody) b.pos.addScaledVector(normal, overlap);

              const relVel = new THREE.Vector3().subVectors(b.vel, a.vel);
              const velAlongNormal = relVel.dot(normal);
              if (velAlongNormal < 0) {
                const jImpulse = -(1 + 0.55) * velAlongNormal * 0.5;
                if (a !== draggedBody) a.vel.addScaledVector(normal, -jImpulse);
                if (b !== draggedBody) b.vel.addScaledVector(normal, jImpulse);
                a.angVel.y += (Math.random() - 0.5) * 1.4;
                b.angVel.y -= (Math.random() - 0.5) * 1.4;
              }
            }
          }
        }

        renderer.render(scene, camera);
      });
    });
  };
})();
