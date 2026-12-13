/**
 * ============================================================================
 * 01. LUSION × IGLOO CRYSTALLINE MONOLITH HERO SCENE
 * ============================================================================
 * - Faceted obsidian-ice crystal monolith with GLSL surface ripple + PMREM reflections
 * - Inner glowing plasma core + rotating calibration prism rings
 * - Procedural arctic crystalline terrain ring bathed in volumetric fog
 * - 2,200 bokeh snow/aurora particles + scroll-driven camera dolly transition
 */

(function () {
  'use strict';

  window.initHeroMonolith = function initHeroMonolith() {
    const perf = window.PortfolioPerf;
    const canvas = document.getElementById('hero-canvas');
    const stage = canvas?.closest('.hero-showcase');
    if (!perf.hasWebGL || !stage) return null;

    const THREE = window.THREE;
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
      return null;
    }

    const heroEl = document.getElementById('hero');
    const getSize = () => ({
      w: Math.max(1, canvas.clientWidth),
      h: Math.max(1, canvas.clientHeight)
    });

    const sz = getSize();
    renderer.setPixelRatio(perf.getMaxPixelRatio());
    renderer.setSize(sz.w, sz.h, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#ddeaf9', 0.042);
    scene.environment = perf.createStudioEnvironment(renderer);

    const camera = new THREE.PerspectiveCamera(42, sz.w / sz.h, 0.1, 100);
    camera.position.set(0, 0.35, 8.2);

    // Calibrated Arctic Daylight Studio Lighting
    scene.add(new THREE.AmbientLight('#c7dcf5', 1.25));
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.6);
    keyLight.position.set(4.5, 7, 5);
    scene.add(keyLight);

    const auroraCyan = new THREE.PointLight('#38e8ff', 22, 22, 1.35);
    auroraCyan.position.set(-4.0, 2.2, 1.8);
    scene.add(auroraCyan);

    const polarViolet = new THREE.PointLight('#7c83ff', 20, 22, 1.35);
    polarViolet.position.set(4.2, -1.8, 1.4);
    scene.add(polarViolet);

    // Keep the crystal centered inside its own viewport.
    const monolithGroup = new THREE.Group();
    monolithGroup.rotation.set(0.12, 0.35, -0.12);
    scene.add(monolithGroup);

    // Sculpted Crystalline Monolith Shell (octahedral prism stretched vertically)
    const detail = perf.tier === 'high' ? 2 : 1;
    const monolithGeo = new THREE.OctahedronGeometry(1.55, detail);
    monolithGeo.scale(0.79, 1.48, 0.79);

    const shaderUniforms = {
      uTime: { value: 0 },
      uMouseForce: { value: new THREE.Vector2(0, 0) }
    };

    const monolithMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#38bdf8'),
      metalness: 0.28,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.95,
      iridescenceIOR: 1.42,
      transmission: 0.52,
      thickness: 1.6,
      ior: 1.52,
      flatShading: true,
      envMapIntensity: 1.75
    });

    monolithMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shaderUniforms.uTime;
      shader.uniforms.uMouseForce = shaderUniforms.uMouseForce;
      shader.vertexShader = `
        uniform float uTime;
        uniform vec2 uMouseForce;
        ${shader.vertexShader}
      `.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float wave = sin(position.y * 2.2 + uTime * 1.1) * cos(position.x * 2.4 - uTime * 0.8 + uMouseForce.x * 1.6);
        transformed += normal * wave * 0.09;
        `
      );
    };

    const monolithMesh = new THREE.Mesh(monolithGeo, monolithMat);
    monolithGroup.add(monolithMesh);

    // Glowing Inner Glacial Heart
    const innerHeart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.74, 1),
      new THREE.MeshStandardMaterial({
        color: '#38e8ff',
        emissive: '#38e8ff',
        emissiveIntensity: 1.65,
        roughness: 0.2,
        metalness: 0.1
      })
    );
    innerHeart.scale.set(0.75, 1.35, 0.75);
    monolithGroup.add(innerHeart);

    // Wireframe Refraction Cage
    const wireCage = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.78, 1),
      new THREE.MeshBasicMaterial({
        color: '#7dd3fc',
        wireframe: true,
        transparent: true,
        opacity: 0.22
      })
    );
    wireCage.scale.set(0.88, 1.5, 0.88);
    monolithGroup.add(wireCage);

    // Orbital Ice-Chrome Rings
    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e6f4ff',
      metalness: 0.96,
      roughness: 0.08,
      envMapIntensity: 2.2
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.02, 16, 128), chromeMat);
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.74, 0.014, 16, 128),
      new THREE.MeshStandardMaterial({
        color: '#7c83ff',
        emissive: '#4f46e5',
        emissiveIntensity: 0.75,
        metalness: 0.85,
        roughness: 0.2
      })
    );
    ringA.rotation.set(1.05, 0.35, 0.12);
    ringB.rotation.set(-0.85, -0.42, 0.32);
    monolithGroup.add(ringA, ringB);

    // Orbiting Ice Shards
    const shards = [];
    const shardGeo = new THREE.OctahedronGeometry(0.12, 0);
    shardGeo.scale(0.6, 1.8, 0.6);
    for (let i = 0; i < 10; i++) {
      const shard = new THREE.Mesh(shardGeo, i % 2 === 0 ? chromeMat : monolithMat);
      shard.userData = {
        angle: (i / 10) * Math.PI * 2,
        radius: 2.4 + (i % 3) * 0.48,
        speed: 0.26 + (i % 4) * 0.09,
        yAmp: 0.65 + (i % 2) * 0.4
      };
      monolithGroup.add(shard);
      shards.push(shard);
    }

    // Procedural Igloo-Style Crystalline Arctic Horizon Terrain
    const terrainGeo = new THREE.PlaneGeometry(34, 24, 36, 26);
    terrainGeo.rotateX(-Math.PI / 2);
    const tPos = terrainGeo.attributes.position;
    for (let i = 0; i < tPos.count; i++) {
      const x = tPos.getX(i);
      const z = tPos.getZ(i);
      const dist = Math.hypot(x - 1.0, z);
      const ridge =
        Math.sin(x * 0.45) * Math.cos(z * 0.42) * 0.85 +
        Math.sin(x * 1.1 + z * 0.7) * 0.28 +
        Math.max(0, dist - 3.8) * 0.16;
      tPos.setY(i, ridge - 2.65);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: '#c9dcf5',
      roughness: 0.38,
      metalness: 0.18,
      envMapIntensity: 0.85,
      flatShading: true
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    const terrainWire = new THREE.Mesh(
      terrainGeo,
      new THREE.MeshBasicMaterial({
        color: '#0284c7',
        wireframe: true,
        transparent: true,
        opacity: 0.16
      })
    );
    terrainWire.position.y = 0.015;
    scene.add(terrainWire);

    // Volumetric Polar Snow & Aurora Motes
    const pCount = perf.tier === 'high' ? 2000 : perf.tier === 'medium' ? 1050 : 480;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const pSize = new Float32Array(pCount);

    const cIce = new THREE.Color('#e0f4ff');
    const cCyan = new THREE.Color('#38e8ff');
    const cPeriwinkle = new THREE.Color('#7c83ff');

    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 1] = (Math.random() - 0.35) * 11;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 1.0;

      const c = i % 4 === 0 ? cIce : i % 2 === 0 ? cCyan : cPeriwinkle;
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
      pSize[i] = 10 + Math.random() * 22;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aColor', new THREE.BufferAttribute(pCol, 3));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));

    const pMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: perf.getMaxPixelRatio() },
        uTime: { value: 0 }
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        varying vec3 vColor;
        uniform float uPixelRatio;
        uniform float uTime;
        void main() {
          vColor = aColor;
          vec3 pos = position;
          pos.y += sin(uTime * 0.55 + position.x * 0.65) * 0.16;
          pos.x += cos(uTime * 0.35 + position.z * 0.5) * 0.09;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float strength = pow(1.0 - d * 2.0, 2.1);
          gl_FragColor = vec4(vColor, strength * 0.8);
        }
      `
    });

    const snowCloud = new THREE.Points(pGeo, pMat);
    scene.add(snowCloud);

    // Interactive Pointer & Scroll Camera Choreography
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || perf.getReducedMotion()) return;
      const bounds = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - bounds.left) / bounds.width * 2 - 1;
      mouse.ty = 1 - (e.clientY - bounds.top) / bounds.height * 2;
    }, { passive: true });

    stage.addEventListener('pointerleave', () => {
      mouse.tx = 0;
      mouse.ty = 0;
    });

    if (window.ScrollTrigger) {
      window.ScrollTrigger.create({
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgress = self.progress;
        }
      });
    }

    let dirty = true;
    let hasFrame = false;
    let sceneTime = 0;
    let revealDolly = 0;
    let revealSpin = 0;
    let markReady;
    const ready = new Promise((resolve) => { markReady = resolve; });

    function playReveal() {
      if (!window.gsap || perf.getReducedMotion()) return;
      const state = { dolly: 4.4, spin: 1.65, glow: 3.4 };
      revealDolly = state.dolly;
      revealSpin = state.spin;
      window.gsap.to(state, {
        dolly: 0,
        spin: 0,
        glow: 1.65,
        duration: 1.5,
        ease: 'power4.out',
        onUpdate: () => {
          revealDolly = state.dolly;
          revealSpin = state.spin;
          innerHeart.material.emissiveIntensity = state.glow;
          auroraCyan.intensity = 22 + (state.glow - 1.65) * 14;
          dirty = true;
        }
      });
    }

    function resizeScene() {
      const { w, h } = getSize();
      const dpr = perf.getMaxPixelRatio();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      pMat.uniforms.uPixelRatio.value = dpr;
      dirty = true;
    }

    const resizeObserver = new ResizeObserver(resizeScene);
    resizeObserver.observe(stage);
    window.addEventListener('resize', resizeScene);
    window.addEventListener('portfolio:motionchange', () => { dirty = true; });

    canvas.addEventListener('webglcontextlost', () => {
      hasFrame = false;
      stage.classList.remove('has-scene');
      document.getElementById('hero-fps-readout').textContent = 'Static preview';
    });
    canvas.addEventListener('webglcontextrestored', () => { dirty = true; });

    perf.registerLoop('hero-monolith', heroEl, (dt, _elapsed, reduced) => {
      if (renderer.getContext().isContextLost() || (reduced && !dirty)) return;
      const motionDelta = reduced ? 0 : dt;
      const scroll = reduced ? 0 : scrollProgress;
      sceneTime += motionDelta;

      mouse.x = reduced ? 0 : THREE.MathUtils.lerp(mouse.x, mouse.tx, 0.065);
      mouse.y = reduced ? 0 : THREE.MathUtils.lerp(mouse.y, mouse.ty, 0.065);

      shaderUniforms.uTime.value = sceneTime;
      shaderUniforms.uMouseForce.value.set(mouse.x, mouse.y);
      pMat.uniforms.uTime.value = sceneTime;

      const hoverY = Math.sin(sceneTime * 1.15) * 0.13;
      monolithGroup.position.y = 0.18 + hoverY - scroll * 0.22;
      monolithGroup.rotation.y = 0.35 + sceneTime * 0.26 + mouse.x * 0.45 + revealSpin;
      monolithGroup.rotation.x = 0.12 + mouse.y * 0.22 + scroll * 0.22;
      monolithGroup.rotation.z = -0.12 + mouse.x * 0.15;

      innerHeart.rotation.y -= motionDelta * 0.35;
      wireCage.rotation.y += motionDelta * 0.12;
      ringA.rotation.z += motionDelta * 0.32;
      ringB.rotation.x -= motionDelta * 0.24;

      shards.forEach((s) => {
        const a = s.userData.angle + sceneTime * s.userData.speed;
        s.position.set(
          Math.cos(a) * s.userData.radius,
          Math.sin(a * 1.5) * s.userData.yAmp,
          Math.sin(a) * s.userData.radius
        );
        s.rotation.y += motionDelta * 1.1;
        s.rotation.x += motionDelta * 0.8;
      });

      snowCloud.rotation.y = mouse.x * 0.1 + sceneTime * 0.02;
      auroraCyan.position.x = -4.0 + mouse.x * 1.8;
      polarViolet.position.y = -1.8 + mouse.y * 1.6;

      camera.position.x = mouse.x * 0.35;
      camera.position.y = 0.35 + mouse.y * 0.24 - scroll * 0.2;
      camera.position.z = Math.max(8.4, 7.8 / camera.aspect) + revealDolly - scroll * 0.55;
      camera.lookAt(0, 0.08, 0);

      renderer.render(scene, camera);
      dirty = false;
      if (!hasFrame) {
        hasFrame = true;
        stage.classList.add('has-scene');
        markReady();
      }
    });

    return { renderer, scene, camera, ready, playReveal };
  };
})();
