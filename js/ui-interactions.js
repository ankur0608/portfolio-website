/**
 * ============================================================================
 * UI HYDRATION, FROSTED GLARE, 3D TILT, MAGNETIC CURSOR & CONTACT TERMINAL
 * ============================================================================
 */

(function () {
  'use strict';

  function showToast(msg) {
    const el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 3200);
  }

  window.hydratePortfolioContent = function hydratePortfolioContent() {
    const cfg = window.PORTFOLIO_CONFIG;
    const p = cfg.profile;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('hud-monogram', p.monogram);
    setText('hud-brand-name', p.brandTag);
    setText('hero-availability', p.availability);
    setText('hero-location', p.coordinates);
    setText('hero-role-eyebrow', p.role.toUpperCase());
    setText('hero-first-name', p.firstName);
    setText('hero-last-name', p.lastName);
    setText('hero-tagline', p.tagline);
    setText('contact-email-label', p.email);
    setText('footer-copyright', `© ${p.copyrightYear} ${p.fullName.toUpperCase()} — ALL RIGHTS RESERVED`);

    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.setAttribute('aria-label', p.fullName);

    // Hero Telemetry Stats
    const statsEl = document.getElementById('hero-stats-strip');
    if (statsEl) {
      statsEl.innerHTML = p.heroStats
        .map(
          (st) => `
        <div class="hero-stat-item">
          <span>${st.label}</span>
          <strong>${st.value}</strong>
        </div>
      `
        )
        .join('');
    }

    // Craft Philosophy Stepped Cards
    setText('craft-eyebrow', cfg.craft.eyebrow);
    setText('craft-headline', cfg.craft.headline);
    setText('craft-subheadline', cfg.craft.subheadline);

    const craftStack = document.getElementById('craft-cards-stack');
    if (craftStack) {
      craftStack.innerHTML = cfg.craft.telemetry
        .map((item, idx) => {
          const offsetCls = idx === 0 ? 'craft-panel-offset-a' : idx === 1 ? 'craft-panel-offset-b' : '';
          return `
            <article class="frost-panel prism-border tilt-card craft-step-card ${offsetCls}" data-tilt="5">
              <span class="mono-eyebrow">${item.code}</span>
              <h3 style="font-family:var(--font-display);font-size:1.32rem;color:var(--text-primary);margin-block:0.42rem;">${item.title}</h3>
              <p style="color:var(--text-secondary);font-size:0.92rem;line-height:1.55;">${item.detail}</p>
            </article>
          `;
        })
        .join('');
    }

    // Journey Constellation Cards
    const journeyEl = document.getElementById('journey-constellation');
    if (journeyEl) {
      journeyEl.innerHTML = cfg.journey
        .map(
          (j, idx) => `
        <article class="frost-panel prism-border tilt-card journey-node-${idx}" data-tilt="5">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;">
            <span class="mono-eyebrow">${j.period}</span>
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);">${j.location}</span>
          </div>
          <h3 class="glacial-text" style="font-family:var(--font-display);font-size:1.42rem;margin-top:0.65rem;">${j.role}</h3>
          <div style="color:var(--aurora-cyan);font-size:0.9rem;font-weight:600;margin-bottom:0.65rem;">${j.org}</div>
          <p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:1rem;">${j.highlight}</p>
          <div class="tech-tag-list">${j.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('')}</div>
        </article>
      `
        )
        .join('');
    }

    // Contact Social Links
    const socialsEl = document.getElementById('contact-socials-list');
    if (socialsEl) {
      socialsEl.innerHTML = p.socials
        .map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="chip-btn">${s.label} ↗</a>`)
        .join('');
    }
  };

  window.initUIInteractions = function initUIInteractions() {
    const perf = window.PortfolioPerf;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Dynamic Specular Glare + Subtle 3D Tilt on Frosted Glass Frames
    document.querySelectorAll('.frost-panel').forEach((panel) => {
      if (panel.dataset.glareBound) return;
      panel.dataset.glareBound = '1';

      panel.addEventListener('pointermove', (e) => {
        const rect = panel.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        panel.style.setProperty('--mx', `${x}px`);
        panel.style.setProperty('--my', `${y}px`);

        if (!perf.getReducedMotion() && panel.classList.contains('tilt-card') && isFinePointer) {
          const maxTilt = Number(panel.dataset.tilt || 8);
          const rx = ((y / rect.height) - 0.5) * -maxTilt;
          const ry = ((x / rect.width) - 0.5) * maxTilt;
          panel.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
        }
      });

      panel.addEventListener('pointerleave', () => {
        if (panel.classList.contains('tilt-card')) panel.style.transform = '';
      });
    });

    // 2. Magnetic CTA Controls
    if (isFinePointer) {
      document.querySelectorAll('.magnetic').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          if (perf.getReducedMotion()) return;
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.28;
          const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.28;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // 3. Custom Dual-Ring Reticle Cursor
    const cursorEl = document.getElementById('custom-cursor');
    const dotEl = document.getElementById('cursor-dot');
    const ringEl = document.getElementById('cursor-ring');
    const labelEl = document.getElementById('cursor-label');

    if (isFinePointer && cursorEl && dotEl && ringEl) {
      document.body.classList.add('has-custom-cursor');
      const pos = { mx: window.innerWidth * 0.5, my: window.innerHeight * 0.5, rx: window.innerWidth * 0.5, ry: window.innerHeight * 0.5 };

      const updateTarget = (x, y) => {
        const el = document.elementFromPoint(x, y);
        const modalOpen = document.getElementById('case-modal')?.classList.contains('is-open');
        const labeled = !modalOpen && el && el.closest ? el.closest('[data-cursor-label]') : null;
        const interactive = el && el.closest ? el.closest('a, button, .chip-btn, .skill-dir-pill, input, textarea') : null;

        if (labeled && !interactive) {
          cursorEl.classList.add('is-labeled');
          cursorEl.classList.remove('is-magnetic');
          if (labelEl) labelEl.textContent = labeled.dataset.cursorLabel;
        } else if (interactive) {
          cursorEl.classList.add('is-magnetic');
          cursorEl.classList.remove('is-labeled');
        } else {
          cursorEl.classList.remove('is-magnetic', 'is-labeled');
        }
      };

      window.addEventListener('pointermove', (e) => {
        pos.mx = e.clientX;
        pos.my = e.clientY;
        dotEl.style.left = `${pos.mx}px`;
        dotEl.style.top = `${pos.my}px`;
        updateTarget(pos.mx, pos.my);
      }, { passive: true });

      window.addEventListener('scroll', () => updateTarget(pos.mx, pos.my), { passive: true });

      perf.registerLoop('custom-cursor', null, () => {
        pos.rx += (pos.mx - pos.rx) * 0.16;
        pos.ry += (pos.my - pos.ry) * 0.16;
        ringEl.style.left = `${pos.rx}px`;
        ringEl.style.top = `${pos.ry}px`;
      }, { alwaysOn: true });
    }

    // 4. Copy Email & Contact Form Submission
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        const email = window.PORTFOLIO_CONFIG.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          showToast(`COPIED TO CLIPBOARD // ${email}`);
        } catch (_) {
          showToast(`CONTACT EMAIL // ${email}`);
        }
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        const email = contactForm.email.value.trim();
        const brief = contactForm.brief.value.trim();

        if (!name || !email || !email.includes('@') || brief.length < 6) {
          showToast('VALIDATION // PLEASE PROVIDE NAME, VALID EMAIL & PROJECT BRIEF');
          return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        setTimeout(() => {
          showToast(`TRANSMISSION RECEIVED // THANK YOU, ${name.toUpperCase()}`);
          contactForm.reset();
          if (submitBtn) submitBtn.disabled = false;
        }, 380);
      });
    }

    window.PortfolioToast = showToast;
  };
})();
