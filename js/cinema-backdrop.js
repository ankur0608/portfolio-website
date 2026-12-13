/**
 * ============================================================================
 * PERSISTENT CINEMATIC VIDEO + WEBGL AURORA SHADER BACKDROP
 * ============================================================================
 * Combines a local seamless looping WebM background video with a reactive
 * GLSL fragment shader supporting live mode switching:
 *   - 'aurora'  (Arctic volumetric curtains & crystalline shimmer)
 *   - 'tunnel'  (Glacial geometric vortex tunnel)
 *   - 'terrain' (Cybernetic horizon wave grid)
 */

(function () {
  'use strict';

  window.initCinemaBackdrop = function initCinemaBackdrop() {
    const cfg = window.PORTFOLIO_CONFIG.backdrop || {};
    const perf = window.PortfolioPerf;
    const videoEl = document.getElementById('cinema-bg-video');
    const canvas = document.getElementById('ambient-shader-canvas');

    // Configure real looping background video
    if (videoEl && cfg.videoSrc) {
      videoEl.src = cfg.videoSrc;
      const syncVideoMotion = (reduced) => {
        if (reduced) {
          videoEl.pause();
        } else {
          videoEl.play().catch(() => {});
        }
      };
      syncVideoMotion(perf.getReducedMotion());
      window.addEventListener('portfolio:motionchange', (e) => syncVideoMotion(e.detail.reducedMotion));
    }

    if (!perf.hasWebGL || !canvas) return null;

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      document.body.classList.add('no-webgl');
      return null;
    }

    renderer.setPixelRatio(1);
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uMode: { value: 0 },
      uColorA: { value: new THREE.Color('#cce4fc') },
      uColorB: { value: new THREE.Color('#d8dcff') }
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform float uScroll;
        uniform float uMode;
        uniform vec3 uColorA;
        uniform vec3 uColorB;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = p * 2.03 + vec2(13.4, 29.1);
            a *= 0.5;
          }
          return v;
        }

        vec3 renderAurora(vec2 aspectUv, float t) {
          vec2 shift = (uMouse - 0.5) * 0.24;
          vec2 p = aspectUv * 1.35 + shift + vec2(0.0, uScroll * 1.1);
          float n1 = fbm(p + vec2(t * 0.12, -t * 0.08));
          float n2 = fbm(p * 1.9 - vec2(n1 * 1.4, t * 0.1));
          float ribbon = smoothstep(0.42, 0.78, abs(sin((n1 + n2 * 0.85) * 3.14159)));

          vec3 col = mix(vec3(0.91, 0.95, 0.99), uColorA, n1 * 0.65);
          col = mix(col, uColorB, n2 * 0.55);
          col = mix(col, vec3(0.56, 0.83, 0.99), pow(ribbon, 2.6) * 0.36);
          return col;
        }

        vec3 renderTunnel(vec2 aspectUv, float t) {
          vec2 p = aspectUv - (uMouse - 0.5) * 0.22;
          float r = length(p);
          float angle = atan(p.y, p.x);
          float z = 0.42 / (r + 0.09) + t * 0.85 + uScroll * 2.8;
          float grid = abs(sin(z * 4.5)) * abs(cos(angle * 6.0));
          float glow = smoothstep(0.0, 0.92, pow(grid, 3.6)) * smoothstep(1.3, 0.1, r);
          vec3 col = vec3(0.92, 0.96, 1.0);
          col = mix(col, uColorA, smoothstep(1.15, 0.0, r) * 0.48);
          col = mix(col, mix(vec3(0.35, 0.72, 0.98), vec3(0.49, 0.52, 0.98), sin(z * 0.45) * 0.5 + 0.5), glow * 0.46);
          return col;
        }

        vec3 renderTerrain(vec2 aspectUv, float t) {
          vec2 p = vec2(aspectUv.x, aspectUv.y + 0.34);
          float horizon = smoothstep(0.45, -0.4, p.y);
          float wave = sin(p.x * 4.6 + t * 0.65) * 0.08 + fbm(vec2(p.x * 2.4, t * 0.22 + uScroll * 2.0)) * 0.2;
          float line = smoothstep(0.025, 0.0, abs(p.y - wave + 0.14));
          float gridZ = 1.0 / max(0.08, -p.y + 0.28);
          float gridLines = smoothstep(0.92, 1.0, sin(p.x * gridZ * 3.4)) + smoothstep(0.92, 1.0, sin(gridZ * 3.8 - t * 2.2));
          vec3 col = mix(vec3(0.92, 0.96, 1.0), uColorB, (1.0 - horizon) * 0.45);
          col = mix(col, vec3(0.18, 0.58, 0.94), line * 0.58);
          col = mix(col, vec3(0.45, 0.52, 0.94), clamp(gridLines, 0.0, 1.0) * step(p.y, 0.15) * 0.32);
          return col;
        }

        void main() {
          float aspect = uResolution.x / max(1.0, uResolution.y);
          vec2 aspectUv = (vUv - 0.5) * vec2(aspect, 1.0);
          vec3 col;
          if (uMode < 0.5) col = renderAurora(aspectUv, uTime);
          else if (uMode < 1.5) col = renderTunnel(aspectUv, uTime);
          else col = renderTerrain(aspectUv, uTime);

          float glint = step(0.9968, hash(floor(vUv * uResolution * 0.32))) * 0.16;
          col = mix(col, vec3(0.68, 0.88, 1.0), glint);
          gl_FragColor = vec4(col, 0.78);
        }
      `
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    const targetMouse = { x: 0.5, y: 0.5 };
    window.addEventListener('pointermove', (e) => {
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    }, { passive: true });

    window.addEventListener('resize', () => {
      renderer.setPixelRatio(1);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    });

    const paletteStops = [
      { a: new THREE.Color('#cce4fc'), b: new THREE.Color('#dadfff') },
      { a: new THREE.Color('#c2e7fa'), b: new THREE.Color('#d2e4ff') },
      { a: new THREE.Color('#cde6fd'), b: new THREE.Color('#e0daff') },
      { a: new THREE.Color('#d4ebfc'), b: new THREE.Color('#d6dfff') },
      { a: new THREE.Color('#c8e1fa'), b: new THREE.Color('#e2dcff') }
    ];

    perf.registerLoop('cinema-backdrop', canvas, (dt, elapsed, reduced) => {
      uniforms.uTime.value += dt * (reduced ? 0.14 : 1.0);
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      uniforms.uScroll.value += (scrollRatio - uniforms.uScroll.value) * 0.08;

      const scaled = scrollRatio * (paletteStops.length - 1);
      const idx = Math.min(paletteStops.length - 2, Math.floor(scaled));
      const frac = scaled - idx;
      uniforms.uColorA.value.copy(paletteStops[idx].a).lerp(paletteStops[idx + 1].a, frac);
      uniforms.uColorB.value.copy(paletteStops[idx].b).lerp(paletteStops[idx + 1].b, frac);

      renderer.render(scene, camera);
    }, { alwaysOn: true });

    const modeMap = { aurora: 0, tunnel: 1, terrain: 2 };
    return {
      setMode: (modeKey) => {
        if (Object.prototype.hasOwnProperty.call(modeMap, modeKey)) {
          uniforms.uMode.value = modeMap[modeKey];
        }
      }
    };
  };
})();
