/**
 * ============================================================================
 * PORTFOLIO DATA & CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Customize your personal identity, metrics, skills universe, project case
 * studies, career timeline, and media paths below. No HTML edits required.
 */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: 'ALEXANDER',
    lastName: 'VANCE',
    fullName: 'Alexander Vance',
    monogram: 'AV',
    role: 'Creative Technologist & Senior Full-Stack 3D Architect',
    tagline: 'Engineering cinema-grade WebGL worlds, tactile spatial interfaces, and resilient distributed systems.',
    availability: 'AVAILABLE FOR SELECT COMMISSIONS — Q1 / Q2',
    location: 'SAN FRANCISCO // UTC-8',
    email: 'hello@alexandervance.dev',
    copyrightYear: '2026',
    heroStats: [
      { label: 'EXPERIENCE', value: '07+ YRS' },
      { label: 'PRODUCTION SHIPS', value: '42 APPS' },
      { label: 'FRAME BUDGET', value: '60 FPS' }
    ],
    socials: [
      { label: 'GitHub', handle: '@alexvance-dev', url: 'https://github.com' },
      { label: 'LinkedIn', handle: '/in/alexvance', url: 'https://linkedin.com' },
      { label: 'X / Twitter', handle: '@alexvance_3d', url: 'https://x.com' },
      { label: 'Read.cv', handle: 'alexvance.cv', url: 'https://read.cv' }
    ]
  },

  scrollSequence: {
    mode: 'sequence',
    frameCount: 72,
    framePath: (index) => `assets/sequence/frame-${String(index).padStart(3, '0')}.webp`,
    videoSrc: '',
    beats: [
      {
        range: [0.0, 0.24],
        eyebrow: 'PHASE 01 // ARCHITECTURAL PRECISION',
        title: 'Sculpted from First Principles',
        copy: 'Every frame balances mathematical precision with tactile materiality — physical lighting, real-time shaders, and sub-millisecond state synchronization.'
      },
      {
        range: [0.25, 0.54],
        eyebrow: 'PHASE 02 // REAL-TIME SPATIAL WEBGL',
        title: 'GPU-Accelerated Storytelling',
        copy: 'Custom GLSL shaders, procedural PBR reflections, and scroll-synchronized camera choreography bring hardware-grade 3D directly to the browser.'
      },
      {
        range: [0.55, 0.79],
        eyebrow: 'PHASE 03 // DISTRIBUTED BACKBONE',
        title: 'Full-Stack Elasticity at Scale',
        copy: 'From edge-rendered React & Next.js interfaces to resilient TypeScript, Node.js, PostgreSQL, and MongoDB clusters built for real users.'
      },
      {
        range: [0.80, 1.0],
        eyebrow: 'PHASE 04 // PRODUCTION VELOCITY',
        title: 'Zero Compromise Delivery',
        copy: 'Engineered with strict frame budgets, progressive asset preloading, accessibility fallbacks, and obsessive micro-interaction polish.'
      }
    ]
  },

  craft: {
    eyebrow: '02 // DESIGN & ENGINEERING PHILOSOPHY',
    headline: 'Software should feel like an artifact you can almost touch.',
    subheadline:
      'I bridge low-level graphics programming and full-stack product engineering so interfaces move with physical weight, zero friction, and unmistakable personality.',
    telemetry: [
      { code: 'GPU // SHADERS', title: 'Custom GLSL Pipelines', detail: 'Procedural noise, chromatic dispersion, Fresnel glass, and instanced particle fields running effortlessly at 60 FPS.' },
      { code: 'SYS // BACKEND', title: 'High-Throughput APIs', detail: 'Event-driven TypeScript services, PostgreSQL query tuning, Redis telemetry streams, and deterministic deployments.' },
      { code: 'UX // MOTION', title: 'Choreographed Physics', detail: 'Spring-damped interactions, Lenis inertia scrolling, and GSAP timelines tuned to feel alive without ever getting in the way.' }
    ]
  },

  skills: [
    {
      id: 'html5',
      name: 'HTML5',
      short: 'H5',
      category: 'frontend',
      color: '#f97316',
      level: 98,
      years: '7+ yrs',
      orbitRadius: 2.65,
      orbitSpeed: 0.24,
      inclination: 0.18,
      phase: 0.1,
      connections: ['css3', 'javascript', 'react', 'nextjs'],
      summary: 'Semantic landmarks, Canvas 2D / WebGL surfaces, ARIA accessibility compliance, and SEO-structured progressive markup.'
    },
    {
      id: 'css3',
      name: 'CSS3',
      short: 'C3',
      category: 'frontend',
      color: '#06b6d4',
      level: 97,
      years: '7+ yrs',
      orbitRadius: 2.9,
      orbitSpeed: -0.23,
      inclination: -0.22,
      phase: 1.4,
      connections: ['html5', 'tailwind', 'gsap', 'react'],
      summary: 'CSS Houdini @property animations, glassmorphism depth layers, fluid clamp() typography, and modern Grid/Subgrid layouts.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      short: 'JS',
      category: 'frontend',
      color: '#facc15',
      level: 98,
      years: '7+ yrs',
      orbitRadius: 2.75,
      orbitSpeed: 0.21,
      inclination: 0.42,
      phase: 2.8,
      connections: ['typescript', 'html5', 'nodejs', 'threejs'],
      summary: 'Deep event-loop mastery, Web Workers, TypedArrays for GPU streaming, asynchronous iterators, and zero-dependency architecture.'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      short: 'TS',
      category: 'frontend',
      color: '#3b82f6',
      level: 98,
      years: '6+ yrs',
      orbitRadius: 3.05,
      orbitSpeed: -0.2,
      inclination: -0.45,
      phase: 4.1,
      connections: ['javascript', 'react', 'nextjs', 'nodejs', 'graphql', 'postgresql'],
      summary: 'Strict end-to-end type contracts, discriminated union state machines, schema inference, and shared monorepo SDKs.'
    },
    {
      id: 'react',
      name: 'React',
      short: 'Re',
      category: 'frontend',
      color: '#38bdf8',
      level: 97,
      years: '6+ yrs',
      orbitRadius: 3.2,
      orbitSpeed: 0.19,
      inclination: 0.28,
      phase: 0.6,
      connections: ['nextjs', 'typescript', 'threejs', 'gsap', 'tailwind'],
      summary: 'Concurrent UI architectures, custom hooks, fiber reconciler tuning, and zero-jank state orchestration for complex data apps.'
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      short: 'Nx',
      category: 'frontend',
      color: '#e2e8f0',
      level: 95,
      years: '5+ yrs',
      orbitRadius: 3.45,
      orbitSpeed: -0.18,
      inclination: -0.34,
      phase: 1.9,
      connections: ['react', 'typescript', 'nodejs', 'tailwind', 'aws'],
      summary: 'App Router, React Server Components, edge middleware, ISR caching pipelines, and sub-second Core Web Vitals.'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      short: 'TW',
      category: 'frontend',
      color: '#22d3ee',
      level: 96,
      years: '5+ yrs',
      orbitRadius: 3.3,
      orbitSpeed: 0.17,
      inclination: 0.56,
      phase: 3.3,
      connections: ['css3', 'react', 'nextjs'],
      summary: 'Utility-first design systems, custom theme token presets, fluid responsive utilities, and ultra-lean production CSS bundles.'
    },
    {
      id: 'threejs',
      name: 'Three.js',
      short: '3D',
      category: 'frontend',
      color: '#a855f7',
      level: 95,
      years: '5+ yrs',
      orbitRadius: 3.6,
      orbitSpeed: -0.16,
      inclination: -0.16,
      phase: 4.8,
      connections: ['webgl', 'gsap', 'lenis', 'react', 'javascript'],
      summary: 'Custom PBR pipelines, PMREM reflections, raycasting interactions, procedural hardware models, and instanced particles.'
    },
    {
      id: 'webgl',
      name: 'WebGL / GLSL',
      short: 'GL',
      category: 'frontend',
      color: '#c084fc',
      level: 91,
      years: '4+ yrs',
      orbitRadius: 4.05,
      orbitSpeed: 0.14,
      inclination: 0.62,
      phase: 5.7,
      connections: ['threejs', 'gsap'],
      summary: 'Vertex displacement fields, Simplex noise shaders, raymarched gradients, Fresnel glass, and fluid surface dynamics.'
    },
    {
      id: 'gsap',
      name: 'GSAP / Scroll',
      short: 'GS',
      category: 'frontend',
      color: '#22c55e',
      level: 96,
      years: '6+ yrs',
      orbitRadius: 3.35,
      orbitSpeed: -0.21,
      inclination: -0.52,
      phase: 2.3,
      connections: ['threejs', 'lenis', 'css3', 'webgl'],
      summary: 'ScrollTrigger pinned choreography, frame sequence scrubbing, horizontal exhibitions, and split-text kinetic typography.'
    },
    {
      id: 'lenis',
      name: 'Lenis Scroll',
      short: 'Ln',
      category: 'frontend',
      color: '#34d399',
      level: 94,
      years: '3+ yrs',
      orbitRadius: 3.75,
      orbitSpeed: 0.15,
      inclination: -0.62,
      phase: 0.9,
      connections: ['gsap', 'threejs'],
      summary: '60 FPS inertia smooth-scrolling synchronized tightly with GSAP ScrollTrigger tickers and accessible modal scroll locking.'
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      short: 'Nd',
      category: 'backend',
      color: '#4ade80',
      level: 95,
      years: '6+ yrs',
      orbitRadius: 3.55,
      orbitSpeed: -0.22,
      inclination: 0.12,
      phase: 3.7,
      connections: ['typescript', 'express', 'postgresql', 'mongodb', 'redis', 'docker'],
      summary: 'High-concurrency WebSocket servers, streaming APIs, worker threads, authentication flows, and resilient microservices.'
    },
    {
      id: 'express',
      name: 'Express / REST',
      short: 'Ex',
      category: 'backend',
      color: '#94a3b8',
      level: 94,
      years: '6+ yrs',
      orbitRadius: 3.85,
      orbitSpeed: 0.16,
      inclination: 0.34,
      phase: 5.1,
      connections: ['nodejs', 'postgresql', 'mongodb', 'graphql'],
      summary: 'Modular REST API gateways, rate-limiting middleware, JWT/OAuth2 security, OpenAPI specs, and structured error pipelines.'
    },
    {
      id: 'graphql',
      name: 'GraphQL',
      short: 'GQ',
      category: 'backend',
      color: '#f472b6',
      level: 89,
      years: '4+ yrs',
      orbitRadius: 4.15,
      orbitSpeed: -0.14,
      inclination: -0.28,
      phase: 1.2,
      connections: ['typescript', 'express', 'postgresql', 'react'],
      summary: 'Federated schemas, DataLoader batching, real-time WebSocket subscriptions, and automated type-safe client codegen.'
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      short: 'PG',
      category: 'backend',
      color: '#60a5fa',
      level: 93,
      years: '5+ yrs',
      orbitRadius: 4.0,
      orbitSpeed: 0.15,
      inclination: -0.44,
      phase: 2.9,
      connections: ['nodejs', 'express', 'typescript', 'redis', 'docker'],
      summary: 'Relational schema design, pgvector semantic search, composite indexing, query plan profiling, and ACID-safe transactions.'
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      short: 'Mg',
      category: 'backend',
      color: '#10b981',
      level: 91,
      years: '5+ yrs',
      orbitRadius: 4.25,
      orbitSpeed: -0.17,
      inclination: 0.36,
      phase: 4.4,
      connections: ['nodejs', 'express', 'aws'],
      summary: 'Aggregation pipelines, time-series telemetry collections, schema validation, change streams, and multi-region Atlas clusters.'
    },
    {
      id: 'redis',
      name: 'Redis',
      short: 'Rd',
      category: 'backend',
      color: '#ef4444',
      level: 90,
      years: '4+ yrs',
      orbitRadius: 4.35,
      orbitSpeed: 0.13,
      inclination: -0.19,
      phase: 5.9,
      connections: ['nodejs', 'postgresql', 'docker'],
      summary: 'Sub-millisecond Pub/Sub event buses, distributed rate-limiters, session stores, and live leaderboard/telemetry caching.'
    },
    {
      id: 'python',
      name: 'Python / AI',
      short: 'Py',
      category: 'backend',
      color: '#818cf8',
      level: 87,
      years: '4+ yrs',
      orbitRadius: 3.9,
      orbitSpeed: -0.15,
      inclination: 0.54,
      phase: 0.4,
      connections: ['postgresql', 'docker', 'aws'],
      summary: 'FastAPI inference services, vector embedding pipelines, automated WebGL asset tooling, and real-time audio/vision scripts.'
    },
    {
      id: 'docker',
      name: 'Docker / K8s',
      short: 'Dk',
      category: 'devops',
      color: '#0ea5e9',
      level: 89,
      years: '4+ yrs',
      orbitRadius: 4.5,
      orbitSpeed: 0.12,
      inclination: 0.48,
      phase: 1.7,
      connections: ['nodejs', 'postgresql', 'redis', 'aws'],
      summary: 'Multi-stage slim container images, zero-downtime blue/green rollouts, compose stacks, and automated CI/CD observability.'
    },
    {
      id: 'aws',
      name: 'AWS & Edge',
      short: 'AW',
      category: 'devops',
      color: '#f59e0b',
      level: 88,
      years: '4+ yrs',
      orbitRadius: 4.6,
      orbitSpeed: -0.11,
      inclination: -0.56,
      phase: 3.2,
      connections: ['docker', 'mongodb', 'nextjs', 'python'],
      summary: 'CloudFront CDN edge caching, S3 media optimization pipelines, ECS Fargate services, and serverless edge workers.'
    }
  ],

  projects: [
    {
      id: 'aether-spatial',
      index: '01',
      title: 'AETHER SPATIAL OS',
      subtitle: 'Real-Time 3D Telemetry & Cloud Infrastructure Studio',
      category: 'WebGL SaaS Platform',
      year: '2026',
      deviceType: 'desktop',
      accent: '#38bdf8',
      secondaryAccent: '#8b5cf6',
      screenImage: 'assets/projects/aether-spatial-main.png',
      gallery: [
        { src: 'assets/projects/aether-spatial-main.png', caption: 'Spatial Node Topology & Live GPU Cluster Heatmap' },
        { src: 'assets/projects/aether-spatial-detail.png', caption: 'Distributed Latency Trace & Shader Profiler View' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Three.js', 'React', 'TypeScript', 'WebGL', 'PostgreSQL', 'Node.js'],
      metrics: [
        { label: 'TELEMETRY THROUGHPUT', value: '120k/s' },
        { label: 'RENDER BUDGET', value: '60 FPS' },
        { label: 'CLUSTER LATENCY', value: '-42%' }
      ],
      summary:
        'A spatial observability cockpit rendering 15,000+ live microservice nodes in WebGL with instanced raycasting, sub-frame anomaly pulses, and instant root-cause drilldowns.',
      challenge:
        'Engineering teams struggled to trace cascading bottlenecks across multi-region Kubernetes meshes using flat, paginated tables.',
      solution:
        'Built an instanced Three.js force-topology engine synchronized with WebSocket delta streams and PostgreSQL time-series rollups, cutting incident triage time by 42%.'
    },
    {
      id: 'chronos-synth',
      index: '02',
      title: 'CHRONOS NEURAL STUDIO',
      subtitle: 'Browser-Native Spatial Audio & Generative Stem Workstation',
      category: 'Creative Audio WebApp',
      year: '2025',
      deviceType: 'laptop',
      accent: '#a855f7',
      secondaryAccent: '#00d2ff',
      screenImage: 'assets/projects/chronos-synth-main.png',
      gallery: [
        { src: 'assets/projects/chronos-synth-main.png', caption: '64-Band FFT GLSL Visualizer & Multi-Track Matrix' },
        { src: 'assets/projects/chronos-synth-detail.png', caption: 'Spatial Binaural Panning Sphere & DSP Rack' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Next.js', 'WebAudio', 'GLSL', 'TypeScript', 'MongoDB', 'GSAP'],
      metrics: [
        { label: 'AUDIO LATENCY', value: '4.2 ms' },
        { label: 'ACTIVE PRODUCERS', value: '28,000+' },
        { label: 'DSP PLUGINS', value: '16 NATIVE' }
      ],
      summary:
        'A hardware-inspired browser DAW combining WebAudio Worklets with real-time GLSL spectrogram terrains and collaborative stem versioning.',
      challenge:
        'Synchronizing lock-free audio DSP threads with 60 FPS WebGL visualizers without triggering main-thread garbage collection spikes.',
      solution:
        'Isolated DSP synthesis into AudioWorklet ring buffers and streamed FFT bins straight into GPU texture uniforms via TypedArrays.'
    },
    {
      id: 'solaris-pulse',
      index: '03',
      title: 'SOLARIS PULSE MOBILE',
      subtitle: 'Biometric Spatial Fitness & AR Recovery Companion',
      category: 'Mobile App Experience',
      year: '2025',
      deviceType: 'phone',
      accent: '#00f0ff',
      secondaryAccent: '#3b82f6',
      screenImage: 'assets/projects/solaris-pulse-main.png',
      gallery: [
        { src: 'assets/projects/solaris-pulse-main.png', caption: 'Live HRV Readiness Core & Circadian Strain Arc' },
        { src: 'assets/projects/solaris-pulse-detail.png', caption: '3D Muscle Recovery Map & Guided Breath Pacer' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['React Native', 'TypeScript', 'Three.js', 'Node.js', 'MongoDB', 'AWS'],
      metrics: [
        { label: 'APP STORE RATING', value: '4.9 ★' },
        { label: 'DAILY RETENTION', value: '74%' },
        { label: 'SYNC SPEED', value: '180 ms' }
      ],
      summary:
        'A cinematic mobile performance companion translating wearable HRV, sleep architecture, and neuromuscular load into tactile 3D metabolic visuals.',
      challenge:
        'Making dense clinical biometric recovery telemetry immediately intuitive during a 15-second morning check-in on mobile screens.',
      solution:
        'Designed a physics-driven liquid readiness orb with haptic feedback milestones and offline-first wearable background sync.'
    },
    {
      id: 'kinetix-atelier',
      index: '04',
      title: 'KINETIX 3D CONFIGURATOR',
      subtitle: 'Photorealistic Bespoke Footwear & Carbon Material Studio',
      category: '3D E-Commerce Flagship',
      year: '2025',
      deviceType: 'laptop',
      accent: '#60a5fa',
      secondaryAccent: '#c084fc',
      screenImage: 'assets/projects/kinetix-atelier-main.png',
      gallery: [
        { src: 'assets/projects/kinetix-atelier-main.png', caption: 'Real-Time PBR Material Lab & Anodized Sole Swatches' },
        { src: 'assets/projects/kinetix-atelier-detail.png', caption: '360° Studio Lighting Rig & Instant Checkout Flow' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Three.js', 'GLSL', 'Next.js', 'GSAP', 'PostgreSQL', 'Stripe'],
      metrics: [
        { label: 'CONVERSION LIFT', value: '+38%' },
        { label: 'ASSET SIZE', value: '1.8 MB' },
        { label: 'AVG SESSION', value: '4m 12s' }
      ],
      summary:
        'An Awwwards-caliber interactive product configurator featuring micro-woven fabric normal maps, iridescent carbon plates, and real-time studio relighting.',
      challenge:
        'Traditional 3D commerce experiences suffered 12-second initial load times and flat matte shaders on mobile devices.',
      solution:
        'Implemented Draco-compressed progressive LOD meshes, KTX2 basis textures, and custom dual-lobe clearcoat shaders achieving sub-1.2s time-to-interactive.'
    },
    {
      id: 'vanguard-desk',
      index: '05',
      title: 'VANGUARD QUANT TERMINAL',
      subtitle: 'Sub-Millisecond Orderbook & Multi-Asset Risk Matrix',
      category: 'Fintech Desktop Suite',
      year: '2024',
      deviceType: 'desktop',
      accent: '#818cf8',
      secondaryAccent: '#22d3ee',
      screenImage: 'assets/projects/vanguard-desk-main.png',
      gallery: [
        { src: 'assets/projects/vanguard-desk-main.png', caption: '3D Volatility Surface & Live Depth-of-Market Stream' },
        { src: 'assets/projects/vanguard-desk-detail.png', caption: 'Execution Heatmap & Portfolio Greeks Analyzer' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['React', 'TypeScript', 'WebGL', 'Node.js', 'PostgreSQL', 'Docker'],
      metrics: [
        { label: 'UI FRAME TIME', value: '< 6 ms' },
        { label: 'UPDATES / SEC', value: '50,000' },
        { label: 'UPTIME SLA', value: '99.99%' }
      ],
      summary:
        'An institutional execution interface pairing ultra-dense keyboard-driven order tickets with GPU-rendered implied volatility surfaces.',
      challenge:
        'Standard DOM-based financial charts froze whenever market feeds exceeded 10,000 ticks per second during macro announcements.',
      solution:
        'Offloaded candle aggregation and surface interpolation onto Web Workers and instanced WebGL buffers with deterministic virtualized grids.'
    }
  ],

  journey: [
    {
      period: '2024 — PRESENT',
      role: 'Principal Creative Technologist',
      org: 'LumenLab Interactive',
      location: 'San Francisco, CA',
      highlight: 'Led WebGL flagship launches & spatial SaaS interfaces averaging 60 FPS across 4M+ monthly visits.',
      tags: ['Three.js', 'GLSL', 'React', 'Architecture']
    },
    {
      period: '2022 — 2024',
      role: 'Senior Full-Stack Engineer',
      org: 'Nebula Cloud Systems',
      location: 'Remote / NYC',
      highlight: 'Architected distributed TypeScript + PostgreSQL observability pipelines and real-time 3D topology maps.',
      tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker']
    },
    {
      period: '2020 — 2022',
      role: 'Interactive Frontend Developer',
      org: 'Kinetik Digital Studio',
      location: 'Seattle, WA',
      highlight: 'Built award-winning scroll choreography, Apple-style product sequences, and bespoke brand microsites.',
      tags: ['GSAP', 'WebGL', 'CSS3', 'Motion']
    }
  ]
};
