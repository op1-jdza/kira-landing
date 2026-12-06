/**
 * Kira landing page interactions
 * - Theme toggle (persisted, respects system preference)
 * - Mobile navigation
 * - Workflow tabs (accessible, keyboard roving tabindex)
 * - FAQ accordion
 * - Header scroll state
 */
(() => {
  'use strict';

  const doc = document.documentElement;
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const themeToggle = document.getElementById('theme-toggle');

  /* -------------------- Theme -------------------- */
  const THEME_KEY = 'kira-theme';

  function getStoredTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (_) {
      return null;
    }
  }

  function getSystemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme, persist) {
    const safe = theme === 'dark' ? 'dark' : 'light';
    doc.setAttribute('data-theme', safe);
    if (themeToggle) {
      const isDark = safe === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', safe === 'dark' ? '#181b22' : '#7c5cff');
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, safe);
      } catch (_) {
        /* ignore */
      }
    }
  }

  applyTheme(getStoredTheme() || doc.getAttribute('data-theme') || getSystemTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow system preference changes only when user hasn't explicitly chosen.
  const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  if (mql) {
    const onChange = (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(onChange);
    }
  }

  /* -------------------- Header scroll -------------------- */
  function syncHeader() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  /* -------------------- Mobile nav -------------------- */
  function isMobileNav() {
    return window.matchMedia('(max-width: 979px)').matches;
  }

  function openNav() {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
    mainNav.classList.add('is-open');
    document.body.classList.add('nav-open');
  }

  function closeNav() {
    if (!menuToggle || !mainNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    mainNav.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) closeNav();
      else openNav();
    });

    mainNav.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (link && isMobileNav()) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!isMobileNav()) return;
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (header && !header.contains(event.target)) {
        closeNav();
      }
    });

    window.addEventListener('resize', () => {
      if (!isMobileNav()) {
        closeNav();
      }
    });
  }

  /* -------------------- Workflow tabs -------------------- */
  const tabList = document.querySelector('[role="tablist"][aria-label="Etapas del flujo de Kira"]');
  if (tabList) {
    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const panels = tabs
      .map((tab) => {
        const id = tab.getAttribute('aria-controls');
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    function activateTab(nextTab, options) {
      const opts = options || {};
      tabs.forEach((tab, index) => {
        const selected = tab === nextTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        const panel = panels[index];
        if (panel) {
          panel.hidden = !selected;
        }
      });
      if (opts.focus) {
        nextTab.focus();
      }
    }

    function focusTabByIndex(index) {
      const total = tabs.length;
      if (total === 0) return;
      const nextIndex = (index + total) % total;
      activateTab(tabs[nextIndex], { focus: true });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        activateTab(tab, { focus: false });
      });

      tab.addEventListener('keydown', (event) => {
        let handled = true;
        switch (event.key) {
          case 'ArrowRight':
          case 'ArrowDown':
            focusTabByIndex(index + 1);
            break;
          case 'ArrowLeft':
          case 'ArrowUp':
            focusTabByIndex(index - 1);
            break;
          case 'Home':
            focusTabByIndex(0);
            break;
          case 'End':
            focusTabByIndex(tabs.length - 1);
            break;
          case 'Enter':
          case ' ':
            activateTab(tab, { focus: false });
            break;
          default:
            handled = false;
        }
        if (handled) {
          event.preventDefault();
        }
      });
    });

    // Ensure initial state is consistent.
    const initiallySelected = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    if (initiallySelected) {
      activateTab(initiallySelected, { focus: false });
    }
  }

  /* -------------------- FAQ accordion -------------------- */
  const accordion = document.getElementById('faq-accordion');
  if (accordion) {
    const triggers = Array.from(accordion.querySelectorAll('.accordion-trigger'));

    function setPanelState(trigger, expanded) {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      trigger.setAttribute('aria-expanded', String(expanded));
      if (panel) {
        panel.hidden = !expanded;
      }
    }

    triggers.forEach((trigger) => {
      setPanelState(trigger, trigger.getAttribute('aria-expanded') === 'true');

      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        triggers.forEach((other) => setPanelState(other, false));
        setPanelState(trigger, !isExpanded);
      });

      trigger.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          const current = triggers.indexOf(trigger);
          const delta = event.key === 'ArrowDown' ? 1 : -1;
          const next = triggers[(current + delta + triggers.length) % triggers.length];
          next.focus();
        } else if (event.key === 'Home') {
          event.preventDefault();
          triggers[0].focus();
        } else if (event.key === 'End') {
          event.preventDefault();
          triggers[triggers.length - 1].focus();
        }
      });
    });
  }

  /* -------------------- Smooth in-page anchors (respect reduced motion) -------------------- */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });

    // Update hash without a jump and move focus for accessibility.
    try {
      history.pushState(null, '', href);
    } catch (_) {
      // history.pushState can fail in some file:// contexts; hash still updates via scroll.
      window.location.hash = href;
    }
    if (typeof target.focus === 'function') {
      const hadTabindex = target.hasAttribute('tabindex');
      if (!hadTabindex) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      if (!hadTabindex) {
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
    }
  });
})();
