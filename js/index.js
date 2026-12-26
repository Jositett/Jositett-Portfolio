/* ==========================================================================
   Josiah Laryea Tetteh (@Joedroid) — Portfolio v2.0.0
   Interactive Console, Flagship Project Registry, Case-Study Modal & PWA
   ========================================================================== */

(function () {
  'use strict';

  const APP_VERSION = '2.0.0';
  const THEME_STORAGE_KEY = 'jlt-theme';

  /**
   * Verified Flagship Production Projects & Systems
   */
  const PROJECTS = [
    {
      id: 'liblife',
      title: 'LibLife — 3D Open-World Multiplayer Web Game',
      category: '3d',
      categoryLabel: '3D Web World & Edge Multiplayer',
      status: 'Live Production',
      statusClass: 'status-live',
      tagline: 'More Than a Game — a mobile-budgeted 3D Monrovia world running directly in the browser.',
      description:
        'Full 3D open-world multiplayer web game built with Babylon.js 9 and Cloudflare Edge infrastructure, featuring a complete 30-chapter, 150-mission Story Mode alongside open Free Roam.',
      highlight:
        'Engineered for 4 GB mobile RAM using GPU instancing, zero mirror textures, and dual D1 + KV checkpoint persistence.',
      stack: [
        'Babylon.js 9',
        'Cloudflare Workers',
        'Hono',
        'D1 SQLite',
        'Durable Objects',
        'R2 Storage',
        'Workers KV'
      ],
      highlights: [
        '30 authored Story Mode chapters and 150 live missions across 6 Acts with mid-mission checkpoint resume',
        '15 real Monrovia 3D venues with real-time Durable Object multiplayer rooms (PlaceRoom)',
        'Strict 4 GB mobile RAM optimization: GPU instancing, minimal real-time lights, and lean incremental asset budgets',
        'Admin Billboard Manager (image + proximity auto-play/pause MP4 video billboards) and Custom Framed Home Photos via R2 + D1'
      ],
      links: [
        { label: 'Launch Live World', url: 'https://liblifegame.com', primary: true }
      ]
    },
    {
      id: 'osagyefo',
      title: 'Osagyefo Magazine — Editorial, Bookstore & Audiobook Platform',
      category: 'edge',
      categoryLabel: 'Publishing Platform & Edge Media',
      status: 'Live Production',
      statusClass: 'status-live',
      tagline: 'Newsroom, custom Google Docs-style publishing studio, digital bookstore, and gated audiobook streaming.',
      description:
        'Full-stack editorial and digital publishing platform with a custom TipTap 3 document studio, Rust/WASM multilingual grammar & spellcheck, and server-gated HTTP 206 audiobook streaming.',
      highlight:
        'Custom Google Docs-style editor powered by Automattic Harper (Rust/WASM) + multi-currency checkout (EUR/USD/GHS).',
      stack: [
        'Cloudflare Workers',
        'Hono',
        'TypeScript',
        'Vite',
        'D1 SQLite',
        'R2 Media',
        'TipTap 3',
        'harper.js (WASM)'
      ],
      highlights: [
        'Unified Google Docs Studio with pixel-aligned horizontal ruler, block-aware page breaks (Letter / A4 / 6×9" Book), and slash commands',
        'Automattic Harper (harper.js) Rust/WASM grammar & spellcheck with custom Ghanaian/publishing vocabulary and language detection',
        'Server-gated HTTP Range (206) audiobook streaming for verified buyers alongside EPUB, HTML, Print, and Markdown book exports',
        'Multi-currency checkout (EUR/USD/GHS) with Paystack, Stripe, and Seevcash plus 180-day sliding member sessions'
      ],
      links: [
        { label: 'Visit osagyefo.link', url: 'https://osagyefo.link', primary: true }
      ]
    },
    {
      id: 'nexusedu',
      title: 'NexusEDU — Intelligent School Management & LMS',
      category: 'edge',
      categoryLabel: 'Enterprise EdTech & Offline-First PWA',
      status: 'Live Production',
      statusClass: 'status-live',
      tagline: 'Offline-first multi-branch school operations, finance, library, and learning management system.',
      description:
        'Comprehensive institutional management platform engineered for IPMC Ghana, combining an IndexedDB offline sync engine with a Cloudflare Workers/D1 backend for uninterrupted campus operations.',
      highlight:
        'Resilient IndexedDB offline store + automated 30+ day fee arrears reminders, legacy batch reconciliation, and SheetJS exports.',
      stack: [
        'React',
        'Vite',
        'Tailwind CSS',
        'TanStack Query',
        'IndexedDB Sync',
        'Cloudflare Workers (Hono)',
        'D1 SQLite',
        'Durable Objects',
        'R2',
        'PWA'
      ],
      highlights: [
        'Multi-branch attendance tracking, course-first grading workflows, student portals, and Online Study/LMS delivery',
        'Finance & Fee Arrears module with automated 30+ day overdue payment reminders and authenticated SheetJS (.xlsx) exports',
        '1-click legacy student batch reconciliation and library inventory management with stock guards',
        'Verified with Vitest DOM tests and Bun/Hono SQLite end-to-end backend test suites before every release'
      ],
      links: []
    },
    {
      id: 'aerodrop',
      title: 'AeroDrop by KronTech — Encrypted File & Drop Sharing',
      category: 'edge',
      categoryLabel: 'Zero-Knowledge Security & Edge PWA',
      status: 'Live Production',
      statusClass: 'status-live',
      tagline: 'Fast, encrypted file and drop sharing with burn-after-read purging and fragment-preserving short links.',
      description:
        'Privacy-first encrypted file sharing web app and PWA built on Cloudflare Workers, Durable Objects, D1, and same-origin Worker-proxied R2 storage.',
      highlight:
        'Same-origin Worker-proxied R2 transfers with burn-after-read purging, configurable TTL, and /s/:slug key-preserving redirects.',
      stack: [
        'Cloudflare Workers',
        'Durable Objects',
        'D1 SQLite',
        'R2 Storage',
        'TypeScript',
        'Vite',
        'PWA'
      ],
      highlights: [
        'Same-origin Worker-proxied R2 upload/download pipeline eliminating cross-origin presigned URL exposure',
        'Built-in URL shortener (/s/:slug) preserving client-side #k= decryption fragments through 302 redirects',
        'Automatic burn-after-read purging and configurable expiresInMs TTL lifecycle management',
        'Styled with KronTech Brand Kit v2.0 tokens and offline-resilient Service Worker routing'
      ],
      links: [
        { label: 'Open AeroDrop', url: 'https://aerodrop.krontech.dev', primary: true }
      ]
    },
    {
      id: 'kodesnap',
      title: 'KodeSnap by KronTech — Code & Project Tree Studio',
      category: 'tools',
      categoryLabel: 'Developer Tool & Offline PWA',
      status: 'Live Production',
      statusClass: 'status-live',
      tagline: 'Client-side code and directory-tree screenshot studio built for crisp technical sharing.',
      description:
        'Installable Progressive Web App for crafting presentation-ready code and project-tree visuals with synchronized syntax highlighting and zero external telemetry.',
      highlight:
        'Synchronized syntax-highlighted editor overlay with word-wrap parity, 16 themes, and instant Service Worker update notifications.',
      stack: [
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Cloudflare Workers',
        'Service Worker PWA'
      ],
      highlights: [
        'Synchronized syntax-highlighted editor overlay with pixel-accurate word-wrap parity and Auto-Fit layout',
        '16 curated syntax themes, collapsible Project Files sidebar, and Ctrl+I Studio Inspector',
        'Fully compiled local Tailwind CSS bundle with zero Play CDN or third-party tracking requests',
        'Versioned /version.json + Service Worker update flow with glassmorphic toast prompts'
      ],
      links: [
        { label: 'Launch KodeSnap', url: 'https://krontech-codesnap.jositett.workers.dev', primary: true },
        { label: 'View on GitHub', url: 'https://github.com/Jositett/krontech-codesnap', primary: false }
      ]
    },
    {
      id: 'afro-ludo',
      title: 'Afro-World Ludo & Snakes 3D',
      category: '3d',
      categoryLabel: '3D Tabletop Game & Offline PWA',
      status: 'Active Release',
      statusClass: 'status-active',
      tagline: 'Inspired by Ghanaian Rules · Open to Country Rules Worldwide.',
      description:
        '3D tabletop web game implementing authentic Ghanaian single-die Ludo mechanics and Snakes & Ladders, with client-side execution, ELO matchmaking, and verifiable match replays.',
      highlight:
        'Authentic Back-Kick, Side-Kick, Home-Kick & Overthrow Foul physics, AI spectator mode, and HMAC-SHA256 match certificates.',
      stack: [
        'WebGL / 3D Canvas',
        'Cloudflare Pages',
        'Cloudflare Workers',
        'D1 SQLite',
        'Offline PWA',
        'HMAC-SHA256'
      ],
      highlights: [
        'Authentic Ghanaian single-die ruleset: Back-Kick, across-arm Side-Kick, Home-Kick, and escalating Die Fall-Off fouls',
        'Gesture-based dice throws (Flick, Shake, Swirl, Slam), uncapped progressive levels, and Light / Dark / Kente themes',
        '1v1, 2v2, and 1v3 ELO modes, Ludo Blitz, Royal Dame, and AI vs AI spectator mode',
        'Client-side Canvas match recording paired with HMAC-SHA256 verifiable match certificates and edge-cached leaderboards'
      ],
      links: []
    },
    {
      id: 'desktop-suites',
      title: 'BookRefineSuite & Antigravity Control Center',
      category: 'tools',
      categoryLabel: 'Python Desktop Automation & AI Tooling',
      status: 'Active Release',
      statusClass: 'status-active',
      tagline: 'Dark-mode Windows desktop suites automating EPUB TTS pipelines and AI IDE maintenance.',
      description:
        'Custom Python desktop utilities engineered to eliminate repetitive publishing and developer workflow bottlenecks on Windows.',
      highlight:
        '699-rule Calibre EPUB TTS cleaning pipeline, SQLite library watcher, uv venv manager, and IDE crash-loop quarantine.',
      stack: [
        'Python',
        'Tkinter / NiceGUI',
        'SQLite',
        'Calibre Pipeline',
        'uv',
        'Inno Setup'
      ],
      highlights: [
        'BookRefineSuite: automated folder watcher, Downloads auto-pull, 699-rule EPUB TTS normalization, SQLite catalog, and Windows installer',
        'Integrated WebToEpub extension controller and cactus-compute/needle AI adapter with isolated uv environments',
        'Antigravity Control Center: dark-mode GUI for managing IDE token-efficiency rules, session crash-loop quarantine, and cache cleaning'
      ],
      links: []
    },
    {
      id: 'swiftlocal',
      title: 'SwiftLocal — Hyperlocal Delivery PWA',
      category: 'edge',
      categoryLabel: 'Full-Stack Mentorship Project',
      status: 'Student Handover',
      statusClass: 'status-mentorship',
      tagline: 'Single-Worker hyperlocal commerce & AI chat-ordering PWA audited and gifted to a student.',
      description:
        'End-to-end hyperlocal delivery platform combining React 19, Hono, D1, R2, and Gemini API chat ordering — hardened for production security and handed over with full documentation as a mentorship launchpad.',
      highlight:
        'Authoritative D1 pricing, atomic stock decrements, Better Auth/WebAuthn origins, and Gemini REST chat-order integration.',
      stack: [
        'React 19',
        'Hono',
        'Cloudflare Workers',
        'D1 SQLite',
        'R2 Storage',
        'Gemini API',
        'Better Auth'
      ],
      highlights: [
        'Single Cloudflare Worker architecture uniting React 19 PWA frontend, Hono API, D1 SQLite, R2 uploads, and Cron jobs',
        'Hardened with authoritative server-side D1 pricing, atomic stock decrements, admin middleware, and MIME-validated uploads',
        'Packaged with complete README, deployment guide, and architectural roadmap for a mentored student developer'
      ],
      links: []
    }
  ];

  /**
   * Interactive Hero Console Tabs
   */
  const CONSOLE_SNIPPETS = {
    profile: [
      '<span class="tok-k">export const</span> <span class="tok-p">engineer</span> = {',
      '  <span class="tok-p">name</span>: <span class="tok-s">"Josiah Laryea Tetteh"</span>,',
      '  <span class="tok-p">handle</span>: <span class="tok-s">"@Joedroid"</span>,',
      '  <span class="tok-p">venture</span>: <span class="tok-s">"KronTech Innovations"</span>,',
      '  <span class="tok-p">roles</span>: [',
      '    <span class="tok-s">"Senior Software Engineer"</span>,',
      '    <span class="tok-s">"Edge Systems Architect"</span>,',
      '    <span class="tok-s">"Instructor @ IPMC Ghana"</span>',
      '  ],',
      '  <span class="tok-p">location</span>: <span class="tok-s">"Kasoa / Accra, Ghana"</span>,',
      '  <span class="tok-p">motto</span>: <span class="tok-s">"BUILD · SHIP · SCALE"</span>',
      '};'
    ].join('\n'),
    stack: [
      '{',
      '  <span class="tok-p">"edge"</span>: [<span class="tok-s">"Workers"</span>, <span class="tok-s">"Hono"</span>, <span class="tok-s">"D1"</span>, <span class="tok-s">"R2"</span>, <span class="tok-s">"Durable Objects"</span>],',
      '  <span class="tok-p">"frontend"</span>: [<span class="tok-s">"TypeScript"</span>, <span class="tok-s">"React 19"</span>, <span class="tok-s">"Vite"</span>, <span class="tok-s">"Tailwind"</span>],',
      '  <span class="tok-p">"3d_webgl"</span>: [<span class="tok-s">"Babylon.js 9"</span>, <span class="tok-s">"Three.js"</span>, <span class="tok-s">"GPU Instancing"</span>],',
      '  <span class="tok-p">"offline"</span>: [<span class="tok-s">"IndexedDB Sync"</span>, <span class="tok-s">"PWA"</span>, <span class="tok-s">"Service Workers"</span>],',
      '  <span class="tok-p">"desktop"</span>: [<span class="tok-s">"Python"</span>, <span class="tok-s">"Tkinter"</span>, <span class="tok-s">"NiceGUI"</span>, <span class="tok-s">"SQLite"</span>],',
      '  <span class="tok-p">"teaching"</span>: [<span class="tok-s">"Java"</span>, <span class="tok-s">"C#"</span>, <span class="tok-s">"C++"</span>, <span class="tok-s">"SQL Server"</span>, <span class="tok-s">"Android"</span>]',
      '}'
    ].join('\n'),
    shipped: [
      '<span class="tok-c"># Recent Production Deployments</span>',
      '<span class="tok-s">✔</span> liblifegame.com          <span class="tok-n">Babylon.js 9 · 30 Chapters</span>',
      '<span class="tok-s">✔</span> osagyefo.link            <span class="tok-n">TipTap 3 · Harper WASM</span>',
      '<span class="tok-s">✔</span> nexusedu (IPMC Ghana)    <span class="tok-n">Offline-First LMS · D1</span>',
      '<span class="tok-s">✔</span> aerodrop.krontech.dev    <span class="tok-n">Encrypted R2 Vault PWA</span>',
      '<span class="tok-s">✔</span> krontech-codesnap        <span class="tok-n">Code Studio PWA · 16 Themes</span>',
      '<span class="tok-s">✔</span> afro-world-ludo-3d       <span class="tok-n">3D Tabletop · HMAC Proofs</span>',
      '<span class="tok-c"># Status: All edge pipelines verified (0 errors)</span>'
    ].join('\n')
  };

  let activeFilter = 'all';
  let lastFocusedEl = null;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  function switchTerminalTab(tabName) {
    const codeEl = document.getElementById('console-code');
    const tabs = document.querySelectorAll('.console-tab');
    if (!codeEl || !CONSOLE_SNIPPETS[tabName]) return;

    codeEl.innerHTML = CONSOLE_SNIPPETS[tabName];
    tabs.forEach((btn) => {
      const isMatch = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }

  function renderProjects(filterKey) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    activeFilter = filterKey || 'all';
    const items =
      activeFilter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeFilter);

    grid.innerHTML = items
      .map((project) => {
        const stackTags = project.stack
          .slice(0, 6)
          .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
          .join('');

        const extLinks = project.links
          .map(
            (lnk) =>
              `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} &nearr;</a>`
          )
          .join('');

        return `
          <article class="project-card" data-category="${escapeHtml(project.category)}">
            <div class="project-top">
              <div>
                <span class="project-cat mono">${escapeHtml(project.categoryLabel)}</span>
                <h3>${escapeHtml(project.title)}</h3>
              </div>
              <span class="status-badge ${escapeHtml(project.statusClass)}">${escapeHtml(project.status)}</span>
            </div>
            <p class="project-desc">${escapeHtml(project.description)}</p>
            <div class="project-highlight">
              <strong>Engineering Highlight:</strong> ${escapeHtml(project.highlight)}
            </div>
            <div class="tag-list">${stackTags}</div>
            <div class="project-actions">
              <div class="project-ext-links">${extLinks || '<span class="mono" style="font-size:0.78rem;color:var(--text-muted)">Private / Client Deployment</span>'}</div>
              <button type="button" class="details-btn" data-project-id="${escapeHtml(project.id)}">
                Architecture &amp; Details &rarr;
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.details-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-project-id');
        if (id) openProjectModal(id);
      });
    });
  }

  function filterProjects(filterKey) {
    const buttons = document.querySelectorAll('#project-filters .filter-btn');
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === filterKey;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
    renderProjects(filterKey);
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    const modal = document.getElementById('project-modal');
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;

    const catEl = document.getElementById('modal-category');
    const titleEl = document.getElementById('modal-title');
    const taglineEl = document.getElementById('modal-tagline');
    const summaryEl = document.getElementById('modal-summary');
    const highlightsEl = document.getElementById('modal-highlights');
    const stackEl = document.getElementById('modal-stack');
    const linksEl = document.getElementById('modal-links');

    if (catEl) catEl.textContent = `${project.categoryLabel.toUpperCase()} · ${project.status.toUpperCase()}`;
    if (titleEl) titleEl.textContent = project.title;
    if (taglineEl) taglineEl.textContent = project.tagline;
    if (summaryEl) summaryEl.textContent = project.description;

    if (highlightsEl) {
      highlightsEl.innerHTML = project.highlights
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');
    }

    if (stackEl) {
      stackEl.innerHTML = project.stack
        .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
        .join('');
    }

    if (linksEl) {
      const actionBtns = project.links
        .map(
          (lnk) =>
            `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn ${lnk.primary ? 'btn-primary' : 'btn-secondary'} btn-sm">${escapeHtml(lnk.label)} &nearr;</a>`
        )
        .join('');
      linksEl.innerHTML =
        actionBtns +
        '<button type="button" class="btn btn-secondary btn-sm" id="modal-done-btn">Close</button>';

      const doneBtn = document.getElementById('modal-done-btn');
      if (doneBtn) {
        doneBtn.addEventListener('click', closeProjectModal);
      }
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  async function copyEmail() {
    const email = 'jositett@gmail.com';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast('Copied jositett@gmail.com to clipboard');
    } catch (_err) {
      showToast('Email: jositett@gmail.com');
    }
  }

  function initThemeSwitcher() {
    const themeToggle = document.getElementById('theme-switcher');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_err) {
        // Ignore storage errors in private browsing
      }
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (!menuBtn || !navLinks) return;

    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuBtn.classList.toggle('active', isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');
    if (!form || !statusEl || !submitBtn) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending message...';
      statusEl.textContent = '';
      statusEl.className = 'form-status';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          statusEl.textContent = 'Message sent! Thanks for reaching out — I will reply shortly.';
          statusEl.className = 'form-status success';
          form.reset();
        } else {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || 'Submission failed');
        }
      } catch (_err) {
        statusEl.textContent = 'Could not send right now. Please email jositett@gmail.com directly.';
        statusEl.className = 'form-status error';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  function initServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js?v=' + APP_VERSION).catch(() => {
        // Non-blocking in unsupported or local file contexts
      });
    }
  }

  // Expose audited global helpers
  window.openProjectModal = openProjectModal;
  window.closeProjectModal = closeProjectModal;
  window.switchTerminalTab = switchTerminalTab;
  window.filterProjects = filterProjects;
  window.copyEmail = copyEmail;

  document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitcher();
    initMobileMenu();
    initContactForm();
    initServiceWorker();

    // Hydrate console & projects
    switchTerminalTab('profile');
    renderProjects('all');

    // Console tab bindings
    document.querySelectorAll('.console-tab').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const tab = tabBtn.getAttribute('data-tab');
        if (tab) switchTerminalTab(tab);
      });
    });

    // Project filter bindings
    document.querySelectorAll('#project-filters .filter-btn').forEach((filterBtn) => {
      filterBtn.addEventListener('click', () => {
        const key = filterBtn.getAttribute('data-filter');
        if (key) filterProjects(key);
      });
    });

    // Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', copyEmail);
    }

    // Modal close bindings
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeProjectModal();
    });

    // Dynamic footer year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();