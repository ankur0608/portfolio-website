/**
 * ============================================================================
 * PERSISTENT SEAMLESS WEBGL BACKGROUND SHADER
 * ============================================================================
 */

(function () {
  'use strict';

  window.initAmbientBackground = function initAmbientBackground() {
    const perf = window.PortfolioPerf;
    const canvas = document.getElementById('bg-ambient-canvas');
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
      uColorA: { value: new THREE.Color('#06122e') },
      uColorB: { value: new THREE.Color('#2c1259') }
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    const fragmentShader = `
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
          p = p * 2.02 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      vec3 renderLiquid(vec2 uv, vec2 aspectUv, float t) {
        vec2 mouseShift = (uMouse - 0.5) * 0.28;
        vec2 p = aspectUv * 1.45 + mouseShift + vec2(0.0, uScroll * 1.2);
        float n1 = fbm(p + vec2(t * 0.14, -t * 0.09));
        float n2 = fbm(p * 1.8 - vec2(n1 * 1.3, t * 0.12));
        float ridge = smoothstep(0.38, 0.72, abs(sin((n1 + n2) * 3.14159)));

        vec3 base = vec3(0.018, 0.022, 0.042);
        vec3 col = mix(base, uColorA, n1 * 0.85);
        col = mix(col, uColorB, n2 * 0.65);
        col += vec3(0.0, 0.48, 0.78) * pow(ridge, 3.0) * 0.22;
        return col;
      }

      vec3 renderTunnel(vec2 aspectUv, float t) {
        vec2 p = aspectUv - (uMouse - 0.5) * 0.25;
        float r = length(p);
        float angle = atan(p.y, p.x);
        float z = 0.45 / (r + 0.09) + t * 0.9 + uScroll * 3.0;
        float grid = abs(sin(z * 4.5)) * abs(sin(angle * 8.0));
        float glow = smoothstep(0.0, 0.9, pow(grid, 4.0)) * smoothstep(1.3, 0.12, r);
        vec3 col = vec3(0.015, 0.02, 0.045);
        col += mix(vec3(0.0, 0.78, 1.0), vec3(0.58, 0.28, 0.96), sin(z * 0.4) * 0.5 + 0.5) * glow * 0.55;
        col += uColorA * smoothstep(1.2, 0.0, r) * 0.35;
        return col;
      }

      vec3 renderLandscape(vec2 uv, vec2 aspectUv, float t) {
        vec2 p = vec2(aspectUv.x, aspectUv.y + 0.32);
        float horizon = smoothstep(0.45, -0.4, p.y);
        float wave = sin(p.x * 5.0 + t * 0.7) * 0.08 + fbm(vec2(p.x * 2.5, t * 0.25 + uScroll * 2.0)) * 0.22;
        float line = smoothstep(0.028, 0.0, abs(p.y - wave + 0.14));
        float gridZ = 1.0 / max(0.08, -p.y + 0.28);
        float gridLines = smoothstep(0.92, 1.0, sin(p.x * gridZ * 3.5)) + smoothstep(0.92, 1.0, sin(gridZ * 4.0 - t * 2.4));
        vec3 col = vec3(0.016, 0.02, 0.045) + uColorB * (1.0 - horizon) * 0.32;
        col += vec3(0.18, 0.72, 1.0) * line * 0.65;
        col += vec3(0.45, 0.32, 0.95) * clamp(gridLines, 0.0, 1.0) * step(p.y, 0.15) * 0.24;
        return col;
      }

      void main() {
        float aspect = uResolution.x / max(1.0, uResolution.y);
        vec2 aspectUv = (vUv - 0.5) * vec2(aspect, 1.0);
        float t = uTime;

        vec3 col;
        if (uMode < 0.5) {
          col = renderLiquid(vUv, aspectUv, t);
        } else if (uMode < 1.5) {
          col = renderTunnel(aspectUv, t);
        } else {
          col = renderLandscape(vUv, aspectUv, t);
        }

        float sparkle = step(0.9965, hash(floor(vUv * uResolution * 0.35))) * 0.25;
        col += vec3(0.65, 0.85, 1.0) * sparkle;

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      depthWrite: false,
      depthTest: false
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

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
      { a: new THREE.Color('#071636'), b: new THREE.Color('#271052') },
      { a: new THREE.Color('#041c2c'), b: new THREE.Color('#131942') },
      { a: new THREE.Color('#0b1638'), b: new THREE.Color('#3b1464') },
      { a: new THREE.Color('#061a2e'), b: new THREE.Color('#1f1247') },
      { a: new THREE.Color('#0d1230'), b: new THREE.Color('#2d0e4e') }
    ];

    perf.registerLoop('bg-ambient', canvas, (dt, elapsed, reduced) => {
      uniforms.uTime.value += dt * (reduced ? 0.15 : 1.0);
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

    const modeMap = { liquid: 0, tunnel: 1, landscape: 2 };
    return {
      setMode: (modeKey) => {
        if (Object.prototype.hasOwnProperty.call(modeMap, modeKey)) {
          uniforms.uMode.value = modeMap[modeKey];
        }
      }
    };
  };
})();
