/**
 * ============================================================================
 * 01. CINEMATIC 3D HERO SCENE (THREE.JS + PMREM + CUSTOM GLSL DISPLACEMENT)
 * ============================================================================
 */

(function () {
  'use strict';

  window.initHeroScene = function initHeroScene() {
    const perf = window.PortfolioPerf;
    const canvas = document.getElementById('hero-canvas');
    if (!perf.hasWebGL || !canvas) return null;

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
      w: heroEl.clientWidth || window.innerWidth,
      h: heroEl.clientHeight || window.innerHeight
    });

    const initialSize = getSize();
    renderer.setPixelRatio(perf.getMaxPixelRatio());
    renderer.setSize(initialSize.w, initialSize.h, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, initialSize.w / initialSize.h, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    scene.environment = perf.createStudioEnvironment(renderer);

    const ambient = new THREE.AmbientLight('#1e293b', 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#e0f2fe', 2.8);
    keyLight.position.set(4.5, 6, 5);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight('#00f0ff', 18, 20, 1.4);
    cyanRim.position.set(-4.2, 2.2, 1.5);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight('#8b5cf6', 20, 20, 1.4);
    violetRim.position.set(4.2, -2.5, 1.2);
    scene.add(violetRim);

    const sculptureGroup = new THREE.Group();
    const layoutShiftX = () => (window.innerWidth > 1080 ? 1.05 : 0);
    sculptureGroup.position.set(layoutShiftX(), 0.05, 0);
    scene.add(sculptureGroup);

    const detail = perf.tier === 'high' ? 16 : perf.tier === 'medium' ? 12 : 8;
    const coreGeo = new THREE.IcosahedronGeometry(1.48, detail);

    const shaderUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0.24 },
      uMouseForce: { value: new THREE.Vector2(0, 0) }
    };

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c7d7f5'),
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.85,
      iridescenceIOR: 1.45,
      envMapIntensity: 2.1
    });

    coreMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shaderUniforms.uTime;
      shader.uniforms.uPulse = shaderUniforms.uPulse;
      shader.uniforms.uMouseForce = shaderUniforms.uMouseForce;

      shader.vertexShader = `
        uniform float uTime;
        uniform float uPulse;
        uniform vec2 uMouseForce;
        ${shader.vertexShader}
      `.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float waveA = sin(position.x * 2.4 + uTime * 1.15) * cos(position.y * 2.1 - uTime * 0.9);
        float waveB = sin(position.z * 2.8 + uTime * 1.35 + uMouseForce.x * 1.5) * cos(position.x * 1.7 + uMouseForce.y * 1.5);
        float disp = (waveA * 0.65 + waveB * 0.35) * uPulse;
        transformed += normal * disp;
        `
      );
    };

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const wireShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.88, 2),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        wireframe: true,
        transparent: true,
        opacity: 0.14
      })
    );
    sculptureGroup.add(wireShell);

    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.98,
      roughness: 0.07,
      envMapIntensity: 2.3
    });

    const holoRingMat = new THREE.MeshStandardMaterial({
      color: '#a855f7',
      emissive: '#6d28d9',
      emissiveIntensity: 0.75,
      metalness: 0.88,
      roughness: 0.18
    });

    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.024, 20, 140), chromeMat);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.018, 20, 140), holoRingMat);
    const ringC = new THREE.Mesh(new THREE.TorusGeometry(2.88, 0.012, 16, 140), chromeMat);

    ringA.rotation.set(0.95, 0.4, 0.1);
    ringB.rotation.set(-0.75, -0.5, 0.45);
    ringC.rotation.set(1.4, 0.15, -0.35);
    sculptureGroup.add(ringA, ringB, ringC);

    const satellites = [];
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 8; i++) {
      const shard = new THREE.Mesh(shardGeo, i % 2 === 0 ? chromeMat : holoRingMat);
      const angle = (i / 8) * Math.PI * 2;
      const radius = 2.4 + (i % 3) * 0.45;
      shard.userData = { angle, radius, speed: 0.35 + (i % 4) * 0.12, yAmp: 0.55 + (i % 2) * 0.35 };
      sculptureGroup.add(shard);
      satellites.push(shard);
    }

    const pCount = perf.tier === 'high' ? 2000 : perf.tier === 'medium' ? 1100 : 500;
    const pPos = new Float32Array(pCount * 3);
    const pColor = new Float32Array(pCount * 3);
    const pSize = new Float32Array(pCount);

    const cCyan = new THREE.Color('#00f0ff');
    const cViolet = new THREE.Color('#a855f7');
    const cWhite = new THREE.Color('#e0f2fe');

    for (let i = 0; i < pCount; i++) {
      const r = 3.0 + Math.random() * 10.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.68;
      pPos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const mixCol = i % 5 === 0 ? cWhite : i % 2 === 0 ? cCyan : cViolet;
      pColor[i * 3] = mixCol.r;
      pColor[i * 3 + 1] = mixCol.g;
      pColor[i * 3 + 2] = mixCol.b;
      pSize[i] = 10 + Math.random() * 24;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    particleGeo.setAttribute('aColor', new THREE.BufferAttribute(pColor, 3));
    particleGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));

    const particleMat = new THREE.ShaderMaterial({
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
          pos.y += sin(uTime * 0.6 + position.x * 0.7) * 0.14;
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
          float strength = pow(1.0 - d * 2.0, 2.2);
          gl_FragColor = vec4(vColor, strength * 0.78);
        }
      `
    });

    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    window.addEventListener('pointermove', (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });

    let introDolly = 2.6;
    if (window.gsap && !perf.getReducedMotion()) {
      const introState = { dolly: 2.6 };
      window.gsap.to(introState, {
        dolly: 0,
        duration: 2.2,
        ease: 'power3.out',
        onUpdate: () => {
          introDolly = introState.dolly;
        }
      });

      if (window.ScrollTrigger) {
        window.ScrollTrigger.create({
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgress = self.progress;
          }
        });
      }
    } else {
      introDolly = 0;
    }

    window.addEventListener('resize', () => {
      const { w, h } = getSize();
      renderer.setPixelRatio(perf.getMaxPixelRatio());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      sculptureGroup.position.x = layoutShiftX();
      particleMat.uniforms.uPixelRatio.value = perf.getMaxPixelRatio();
    });

    perf.registerLoop('hero-scene', heroEl, (dt, elapsed, reduced) => {
      const speedScale = reduced ? 0.12 : 1.0;

      mouse.x += (mouse.tx - mouse.x) * 0.055;
      mouse.y += (mouse.ty - mouse.y) * 0.055;

      shaderUniforms.uTime.value += dt * speedScale;
      shaderUniforms.uMouseForce.value.set(mouse.x, mouse.y);
      particleMat.uniforms.uTime.value += dt * speedScale;

      const floatY = reduced ? 0 : Math.sin(elapsed * 1.1) * 0.14;
      sculptureGroup.position.y = 0.05 + floatY - scrollProgress * 0.5;
      sculptureGroup.rotation.y += dt * 0.22 * speedScale;
      sculptureGroup.rotation.x = THREE.MathUtils.lerp(sculptureGroup.rotation.x, mouse.y * 0.26 + scrollProgress * 0.45, 0.06);
      sculptureGroup.rotation.z = THREE.MathUtils.lerp(sculptureGroup.rotation.z, -mouse.x * 0.22, 0.06);

      coreMesh.rotation.y -= dt * 0.14 * speedScale;
      wireShell.rotation.y += dt * 0.18 * speedScale;
      wireShell.rotation.z -= dt * 0.12 * speedScale;

      ringA.rotation.z += dt * 0.35 * speedScale;
      ringB.rotation.x -= dt * 0.28 * speedScale;
      ringC.rotation.y += dt * 0.22 * speedScale;

      satellites.forEach((s) => {
        const a = s.userData.angle + elapsed * s.userData.speed * speedScale;
        s.position.set(
          Math.cos(a) * s.userData.radius,
          Math.sin(a * 1.6) * s.userData.yAmp,
          Math.sin(a) * s.userData.radius
        );
        s.rotation.x += dt * 1.2 * speedScale;
        s.rotation.y += dt * 1.5 * speedScale;
      });

      particleCloud.rotation.y = mouse.x * 0.12 + elapsed * 0.025 * speedScale;
      particleCloud.rotation.x = -mouse.y * 0.08;

      cyanRim.position.x = -4.2 + mouse.x * 1.8;
      violetRim.position.y = -2.5 + mouse.y * 1.8;

      camera.position.x = mouse.x * 0.65;
      camera.position.y = 0.15 + mouse.y * 0.42;
      camera.position.z = 7.6 + introDolly - scrollProgress * 2.4;
      camera.lookAt(sculptureGroup.position.x * 0.35, 0, 0);

      renderer.render(scene, camera);
    });

    return { renderer, scene, camera };
  };
})();
