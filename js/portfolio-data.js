/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to customize your identity, projects, skills physics nodes,
 * scroll-sequence captions, career trajectory, and background video/shader.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    firstName: 'KAELEN',
    lastName: 'VEY',
    fullName: 'Kaelen Vey',
    monogram: 'KV',
    brandTag: 'VEY // LABS',
    role: 'Full-Stack Systems Architect & Spatial WebGL Engineer',
    tagline:
      'Sculpting arctic-grade WebGL environments, tactile 3D hardware interfaces, and sub-millisecond cloud architectures.',
    availability: 'ACCEPTING SELECT COMMISSIONS — 2026',
    coordinates: 'ZURICH // 47.37°N 8.54°E',
    email: 'hello@kaelenvey.dev',
    copyrightYear: '2026',
    heroStats: [
      { label: 'SYSTEMS SHIPPED', value: '46 PROD' },
      { label: 'EXPERIENCE', value: '08+ YRS' },
      { label: 'FRAME TARGET', value: '60 FPS' },
      { label: 'P99 API LATENCY', value: '11.4 MS' }
    ],
    socials: [
      { label: 'GitHub', handle: '@kaelenvey', url: 'https://github.com' },
      { label: 'LinkedIn', handle: '/in/kaelenvey', url: 'https://linkedin.com' },
      { label: 'X / Twitter', handle: '@kaelenvey_3d', url: 'https://x.com' },
      { label: 'Read.cv', handle: 'kaelenvey.cv', url: 'https://read.cv' }
    ]
  },

  backdrop: {
    videoSrc: 'assets/video/arctic-monolith-loop.webm',
    defaultShader: 'aurora' // 'aurora' | 'tunnel' | 'terrain'
  },

  scrollSequence: {
    mode: 'sequence', // 'sequence' | 'video' | 'procedural'
    frameCount: 72,
    framePath: (index) => `assets/sequence/frame-${String(index).padStart(3, '0')}.webp`,
    videoSrc: '',
    beats: [
      {
        range: [0.0, 0.24],
        eyebrow: '01 // MONOLITH GEOMETRY',
        title: 'Engineered from Obsidian & Light',
        copy: 'Every product begins as an architectural core — faceted precision, physically calibrated reflections, and zero-latency state geometry.'
      },
      {
        range: [0.25, 0.52],
        eyebrow: '02 // VOLUMETRIC SHADERS',
        title: 'Real-Time GPU Choreography',
        copy: 'Custom GLSL vertex displacement, PMREM studio environment maps, and Apple-grade scroll scrubbing reveal each structural layer.'
      },
      {
        range: [0.53, 0.78],
        eyebrow: '03 // FULL-STACK BACKBONE',
        title: 'Resilient Distributed Core',
        copy: 'Behind the glass lies a production mesh of TypeScript, Next.js, Node.js, PostgreSQL, Redis, and containerized edge microservices.'
      },
      {
        range: [0.79, 1.0],
        eyebrow: '04 // TACTILE EXECUTION',
        title: 'Built to Be Explored',
        copy: 'Adaptive hardware tiering, strict 16ms frame budgets, and progressive accessibility ensure fluid motion across every viewport.'
      }
    ]
  },

  projects: [
    {
      id: 'aether-spatial',
      slug: 'aether',
      index: '01',
      title: 'AETHER SPATIAL OS',
      subtitle: 'Real-Time 3D Kubernetes Mesh & Observability Cockpit',
      category: 'WebGL Cloud Platform',
      year: '2026',
      deviceType: 'desktop',
      accent: '#38e8ff',
      secondaryAccent: '#7c83ff',
      screenImage: 'assets/projects/aether-spatial-main.png',
      gallery: [
        { src: 'assets/projects/aether-spatial-main.png', caption: 'Spatial Node Topology & Live Cluster Heatmap' },
        { src: 'assets/projects/aether-spatial-detail.png', caption: 'Distributed Latency Trace & Shader Profiler' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Three.js', 'React', 'TypeScript', 'GLSL', 'Node.js', 'PostgreSQL'],
      metrics: [
        { label: 'THROUGHPUT', value: '124.8k/s' },
        { label: 'ACTIVE NODES', value: '15,420' },
        { label: 'TRIAGE GAIN', value: '-42%' }
      ],
      summary:
        'A 3D observability cockpit rendering 15,000+ live cluster nodes with instanced raycasting, anomaly pulses, and instant root-cause drilldowns.',
      challenge:
        'Platform engineers struggled to pinpoint cascading latency bottlenecks across multi-region Kubernetes meshes using flat tables.',
      solution:
        'Engineered an instanced Three.js force-topology canvas synced with WebSocket delta streams and PostgreSQL time-series rollups.'
    },
    {
      id: 'chronos-synth',
      slug: 'chronos',
      index: '02',
      title: 'CHRONOS NEURAL DAW',
      subtitle: 'Browser-Native Spatial Audio & Generative Stem Studio',
      category: 'WebAudio + GLSL App',
      year: '2025',
      deviceType: 'laptop',
      accent: '#a78bfa',
      secondaryAccent: '#38e8ff',
      screenImage: 'assets/projects/chronos-synth-main.png',
      gallery: [
        { src: 'assets/projects/chronos-synth-main.png', caption: '64-Band FFT GLSL Spectrogram & Multi-Track Matrix' },
        { src: 'assets/projects/chronos-synth-detail.png', caption: 'Spatial Binaural Sphere & Native DSP Rack' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Next.js', 'WebAudio', 'GLSL', 'TypeScript', 'MongoDB', 'GSAP'],
      metrics: [
        { label: 'DSP LATENCY', value: '4.2 ms' },
        { label: 'PRODUCERS', value: '28,000+' },
        { label: 'WORKLETS', value: '16 DSP' }
      ],
      summary:
        'A hardware-inspired browser DAW fusing zero-GC AudioWorklets with real-time GLSL spectrogram terrains and collaborative stem trees.',
      challenge:
        'Keeping lock-free audio DSP threads synchronized with 60 FPS WebGL visualizers without triggering main-thread frame drops.',
      solution:
        'Isolated audio synthesis inside SharedArrayBuffer AudioWorklets and streamed FFT bins straight into GPU texture uniforms.'
    },
    {
      id: 'solaris-pulse',
      slug: 'solaris',
      index: '03',
      title: 'SOLARIS PULSE',
      subtitle: 'Biometric Spatial Recovery & Metabolic Readiness Suite',
      category: 'Mobile & Edge Telemetry',
      year: '2025',
      deviceType: 'phone',
      accent: '#00d9ff',
      secondaryAccent: '#60a5fa',
      screenImage: 'assets/projects/solaris-pulse-main.png',
      gallery: [
        { src: 'assets/projects/solaris-pulse-main.png', caption: 'Live HRV Readiness Core & Circadian Strain Arc' },
        { src: 'assets/projects/solaris-pulse-detail.png', caption: '3D Neuromuscular Recovery & Breath Pacer' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['React Native', 'TypeScript', 'Three.js', 'Node.js', 'MongoDB', 'AWS'],
      metrics: [
        { label: 'STORE RATING', value: '4.9 ★' },
        { label: 'RETENTION', value: '74%' },
        { label: 'DELTA SYNC', value: '180 ms' }
      ],
      summary:
        'A tactile biometric companion translating wearable HRV, sleep architecture, and neuromuscular strain into expressive 3D metabolic orbs.',
      challenge:
        'Surfacing dense clinical recovery telemetry intuitively during a 15-second morning check-in on mobile viewports.',
      solution:
        'Designed a physics-driven liquid readiness core backed by offline-first encrypted background delta synchronization.'
    },
    {
      id: 'kinetix-atelier',
      slug: 'kinetix',
      index: '04',
      title: 'KINETIX ATELIER 3D',
      subtitle: 'Photorealistic Bespoke Carbon Footwear Configurator',
      category: '3D Commerce Flagship',
      year: '2025',
      deviceType: 'laptop',
      accent: '#60a5fa',
      secondaryAccent: '#c084fc',
      screenImage: 'assets/projects/kinetix-atelier-main.png',
      gallery: [
        { src: 'assets/projects/kinetix-atelier-main.png', caption: 'PBR Clearcoat Material Studio & Carbon Weave' },
        { src: 'assets/projects/kinetix-atelier-detail.png', caption: '360° Studio Lighting Rig & Instant Checkout' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['Three.js', 'GLSL', 'Next.js', 'GSAP', 'PostgreSQL', 'Stripe'],
      metrics: [
        { label: 'CONVERSION', value: '+38%' },
        { label: 'MESH PAYLOAD', value: '1.8 MB' },
        { label: 'AVG SESSION', value: '4m 12s' }
      ],
      summary:
        'An interactive 3D luxury product studio with micro-woven normal maps, iridescent carbon shanks, and real-time studio relighting.',
      challenge:
        'Legacy 3D retail experiences suffered 12-second initial loads and flat matte shaders on mobile GPUs.',
      solution:
        'Implemented progressive LOD Draco meshes, compressed textures, and custom dual-lobe clearcoat shaders under a 1.2s TTI budget.'
    },
    {
      id: 'vanguard-desk',
      slug: 'vanguard',
      index: '05',
      title: 'VANGUARD QUANT',
      subtitle: 'Sub-Millisecond Orderbook & 3D Implied Volatility Desk',
      category: 'Fintech Desktop Engine',
      year: '2024',
      deviceType: 'desktop',
      accent: '#818cf8',
      secondaryAccent: '#38e8ff',
      screenImage: 'assets/projects/vanguard-desk-main.png',
      gallery: [
        { src: 'assets/projects/vanguard-desk-main.png', caption: '3D Implied Volatility Surface & Depth Stream' },
        { src: 'assets/projects/vanguard-desk-detail.png', caption: 'Execution Heatmap & Portfolio Greeks' }
      ],
      videoPreviewUrl: '',
      liveUrl: 'https://github.com',
      repoUrl: 'https://github.com',
      tech: ['React', 'TypeScript', 'WebGL', 'Node.js', 'Redis', 'Docker'],
      metrics: [
        { label: 'FRAME TIME', value: '< 6 ms' },
        { label: 'TICKS / SEC', value: '50,000' },
        { label: 'SLA UPTIME', value: '99.99%' }
      ],
      summary:
        'An institutional trading interface combining keyboard-first execution tickets with GPU-interpolated volatility surfaces.',
      challenge:
        'Standard DOM charts froze whenever live market streams spiked above 10,000 ticks per second during macro releases.',
      solution:
        'Moved tick aggregation into Web Workers and rendered multi-expiry volatility surfaces directly via instanced WebGL buffers.'
    }
  ],

  skills: [
    {
      id: 'threejs',
      name: 'Three.js',
      short: '3D',
      category: 'frontend',
      color: '#38e8ff',
      level: 97,
      years: '6+ yrs',
      connections: ['webgl', 'gsap', 'typescript', 'react', 'lenis'],
      summary: 'Custom PBR pipelines, PMREM studio reflections, procedural 3D hardware & environments, raycasting, and instanced meshes.'
    },
    {
      id: 'webgl',
      name: 'WebGL / GLSL',
      short: 'GL',
      category: 'frontend',
      color: '#a78bfa',
      level: 93,
      years: '5+ yrs',
      connections: ['threejs', 'gsap', 'javascript'],
      summary: 'Custom vertex displacement fields, FBM aurora shaders, Fresnel glass refraction, and particle GPU compute passes.'
    },
    {
      id: 'react',
      name: 'React',
      short: 'Re',
      category: 'frontend',
      color: '#38bdf8',
      level: 98,
      years: '7+ yrs',
      connections: ['nextjs', 'typescript', 'threejs', 'tailwind'],
      summary: 'Concurrent UI engineering, custom hooks, fiber scheduling optimization, and high-frequency telemetry dashboards.'
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      short: 'Nx',
      category: 'frontend',
      color: '#e2f1ff',
      level: 96,
      years: '5+ yrs',
      connections: ['react', 'typescript', 'nodejs', 'aws'],
      summary: 'App Router, React Server Components, edge middleware, incremental static pipelines, and Core Web Vitals tuning.'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      short: 'TS',
      category: 'frontend',
      color: '#3b82f6',
      level: 98,
      years: '6+ yrs',
      connections: ['javascript', 'react', 'nodejs', 'postgresql', 'graphql'],
      summary: 'End-to-end strict type contracts, state-machine unions, monorepo SDKs, and runtime schema inference.'
    },
    {
      id: 'gsap',
      name: 'GSAP / Scroll',
      short: 'GS',
      category: 'frontend',
      color: '#34d399',
      level: 96,
      years: '6+ yrs',
      connections: ['lenis', 'threejs', 'webgl', 'css3'],
      summary: 'Pinned ScrollTrigger choreography, frame-by-frame canvas scrubbing, camera flythroughs, and kinetic typography.'
    },
    {
      id: 'lenis',
      name: 'Lenis Scroll',
      short: 'Ln',
      category: 'frontend',
      color: '#2dd4bf',
      level: 95,
      years: '4+ yrs',
      connections: ['gsap', 'threejs'],
      summary: '60 FPS inertia smooth-scrolling coupled directly to GSAP tickers, modal scroll traps, and reduced-motion guards.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      short: 'JS',
      category: 'frontend',
      color: '#facc15',
      level: 98,
      years: '8+ yrs',
      connections: ['typescript', 'webgl', 'nodejs', 'html5'],
      summary: 'Zero-overhead vanilla architectures, Web Workers, TypedArrays, Canvas 2D offscreen pipelines, and event-loop mastery.'
    },
    {
      id: 'css3',
      name: 'CSS3 / Houdini',
      short: 'C3',
      category: 'frontend',
      color: '#22d3ee',
      level: 97,
      years: '8+ yrs',
      connections: ['tailwind', 'gsap', 'html5'],
      summary: 'CSS @property animated borders, multi-layer frosted glass surfaces, fluid clamp() type scales, and responsive Grid.'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      short: 'TW',
      category: 'frontend',
      color: '#06b6d4',
      level: 95,
      years: '5+ yrs',
      connections: ['css3', 'react', 'nextjs'],
      summary: 'Token-driven design systems, custom utility plugins, accessible focus styling, and zero-bloat CSS builds.'
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      short: 'Nd',
      category: 'backend',
      color: '#4ade80',
      level: 96,
      years: '7+ yrs',
      connections: ['typescript', 'postgresql', 'mongodb', 'redis', 'docker'],
      summary: 'Low-latency WebSocket brokers, streaming REST/gRPC gateways, worker pools, and fault-tolerant microservices.'
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      short: 'PG',
      category: 'backend',
      color: '#60a5fa',
      level: 94,
      years: '6+ yrs',
      connections: ['nodejs', 'typescript', 'redis', 'docker'],
      summary: 'Time-series partitioning, pgvector embeddings, composite index tuning, and strict transactional integrity.'
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      short: 'Mg',
      category: 'backend',
      color: '#10b981',
      level: 91,
      years: '5+ yrs',
      connections: ['nodejs', 'aws'],
      summary: 'Aggregation pipelines, change streams, multi-region Atlas clusters, and high-write telemetry ingestion.'
    },
    {
      id: 'graphql',
      name: 'GraphQL',
      short: 'GQ',
      category: 'backend',
      color: '#f472b6',
      level: 90,
      years: '4+ yrs',
      connections: ['typescript', 'react', 'postgresql'],
      summary: 'Federated schemas, DataLoader query batching, real-time subscriptions, and automated type-safe client generation.'
    },
    {
      id: 'redis',
      name: 'Redis',
      short: 'Rd',
      category: 'backend',
      color: '#fb7185',
      level: 92,
      years: '5+ yrs',
      connections: ['nodejs', 'postgresql', 'docker'],
      summary: 'Sub-millisecond Pub/Sub fan-outs, sliding-window rate limiters, distributed locks, and edge response caching.'
    },
    {
      id: 'docker',
      name: 'Docker / K8s',
      short: 'Dk',
      category: 'devops',
      color: '#38bdf8',
      level: 90,
      years: '5+ yrs',
      connections: ['nodejs', 'postgresql', 'redis', 'aws'],
      summary: 'Multi-stage slim builds, Kubernetes Helm deployments, health probes, and zero-downtime canary rollouts.'
    },
    {
      id: 'aws',
      name: 'AWS & Edge',
      short: 'AW',
      category: 'devops',
      color: '#fbbf24',
      level: 89,
      years: '5+ yrs',
      connections: ['docker', 'nextjs', 'mongodb'],
      summary: 'CloudFront global edge caching, S3 media pipelines, ECS Fargate clusters, and Cloudflare/AWS edge workers.'
    },
    {
      id: 'python',
      name: 'Python / AI',
      short: 'Py',
      category: 'backend',
      color: '#818cf8',
      level: 88,
      years: '4+ yrs',
      connections: ['postgresql', 'docker', 'aws'],
      summary: 'FastAPI inference gateways, embedding pipelines, shader asset tooling, and automated telemetry analysis.'
    }
  ],

  craft: {
    eyebrow: '06 // ARCHITECTURAL PHILOSOPHY',
    headline: 'Digital craft should carry physical weight and effortless speed.',
    subheadline:
      'Merging graphics engineering with production distributed systems so spatial interfaces behave like precision-machined instruments.',
    telemetry: [
      {
        code: '01 // SPATIAL GRAPHICS',
        title: 'Custom PBR & GLSL Pipelines',
        detail:
          'Calibrated PMREM studio reflections, vertex displacement shaders, and instanced geometry tuned to hold a locked 60 FPS frame budget.'
      },
      {
        code: '02 // SYSTEMS BACKBONE',
        title: 'Deterministic Full-Stack Scale',
        detail:
          'Strict TypeScript APIs, WebSocket delta synchronization, tuned PostgreSQL indexes, and resilient Redis event streams.'
      },
      {
        code: '03 // CHOREOGRAPHED MOTION',
        title: 'Tactile Physics & Inertia',
        detail:
          'Lenis smooth scrolling paired with GSAP ScrollTrigger timelines and real-time 3D rigid-body interactions that invite curiosity.'
      }
    ]
  },

  journey: [
    {
      period: '2024 — PRESENT',
      role: 'Principal Creative Technologist',
      org: 'Nordic Prism Studio',
      location: 'Zurich / Hybrid',
      highlight:
        'Leading flagship WebGL launches, real-time 3D product configurators, and spatial observability interfaces serving 5M+ monthly sessions.',
      tags: ['Three.js', 'GLSL', 'TypeScript', 'Architecture']
    },
    {
      period: '2022 — 2024',
      role: 'Senior Full-Stack Systems Engineer',
      org: 'Helios Distributed Cloud',
      location: 'Remote / Berlin',
      highlight:
        'Architected real-time Kubernetes 3D topology cockpits, PostgreSQL time-series engines, and sub-12ms WebSocket ingestion meshes.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Docker']
    },
    {
      period: '2020 — 2022',
      role: 'Interactive WebGL Developer',
      org: 'Kinetik Atelier',
      location: 'London, UK',
      highlight:
        'Crafted award-winning scroll-scrubbed 3D product stories, custom audio visualizers, and micro-interaction design systems.',
      tags: ['GSAP', 'Lenis', 'WebGL', 'Motion']
    }
  ]
};
