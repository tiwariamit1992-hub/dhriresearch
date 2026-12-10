/**
 * DHRI Research — Global Interactive Behaviour
 * Hydrates config values, manages dropdowns, mobile drawer, FAQ accordion,
 * service detail modal, back-to-top, and accessible scroll reveal.
 */
(function () {
  function hydrateDynamicFields() {
    const cfg = window.DHRI_CONFIG || {};
    const contact = cfg.contact || {};

    document.querySelectorAll('[data-config-email]').forEach((el) => {
      const email = contact.email || '[INSERT OFFICIAL EMAIL]';
      if (!email.includes('[INSERT')) {
        el.innerHTML = `<a href="mailto:${email}" style="color: var(--teal-accessible); font-weight: 600; text-decoration: underline;">${email}</a>`;
      } else {
        el.textContent = email;
      }
    });

    document.querySelectorAll('[data-config-phone]').forEach((el) => {
      const phone = contact.phoneDisplay || '[INSERT OFFICIAL NUMBER]';
      const digits = contact.whatsappDigits || contact.phoneDigits;
      if (digits && !phone.includes('[INSERT')) {
        el.innerHTML = `<a href="tel:+${contact.phoneDigits || digits}" style="color: var(--teal-accessible); font-weight: 600;">${phone}</a> · <a href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer" style="color: var(--teal-accessible); font-weight: 600; text-decoration: underline;">WhatsApp</a>`;
      } else {
        el.textContent = phone;
      }
    });

    document.querySelectorAll('[data-config-location]').forEach((el) => {
      el.textContent = contact.location || 'India';
    });

    document.querySelectorAll('[data-config-hours]').forEach((el) => {
      el.textContent = contact.workingHours || '[INSERT WORKING HOURS]';
    });

    document.querySelectorAll('[data-config-response]').forEach((el) => {
      el.textContent =
        contact.responseTimeCopy ||
        '[INSERT RESPONSE TIME POLICY — Enquiries are reviewed by our support team during working hours.]';
    });

    // Hydrate confirmed location map container on Contact Us if address is confirmed
    const locationBox = document.getElementById('confirmed-location-container');
    if (locationBox && cfg.address) {
      if (cfg.address.confirmed && cfg.address.mapEmbedUrl) {
        locationBox.innerHTML = `
          <div style="margin-bottom: 16px;">
            <strong style="color: var(--navy-primary);">Registered / Business Address:</strong>
            <p>${cfg.address.registeredAddress}</p>
          </div>
          <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border); aspect-ratio: 16/7;">
            <iframe
              src="${cfg.address.mapEmbedUrl}"
              title="DHRI Research Business Location Map"
              width="100%"
              height="100%"
              style="border:0;"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        `;
      }
    }
  }

  function initHeaderAndDropdowns() {
    const header = document.getElementById('site-header');
    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const dropdownItems = Array.from(document.querySelectorAll('[data-dropdown]'));
    let closeTimeout = null;

    function closeAllDropdowns(exceptItem) {
      dropdownItems.forEach((item) => {
        if (item !== exceptItem) {
          item.classList.remove('is-open');
          const btn = item.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    dropdownItems.forEach((item) => {
      const btn = item.querySelector('.nav-dropdown-btn');
      if (!btn) return;

      item.addEventListener('mouseenter', () => {
        clearTimeout(closeTimeout);
        closeAllDropdowns(item);
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      });

      item.addEventListener('mouseleave', () => {
        closeTimeout = setTimeout(() => {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }, 140);
      });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains('is-open');
        closeAllDropdowns(willOpen ? item : null);
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-dropdown]')) {
        closeAllDropdowns(null);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
      }
    });
  }

  function initMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    if (!drawer || !openBtn) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) {
        setTimeout(() => closeBtn.focus(), 50);
      } else if (!open) {
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('[data-mobile-close], [data-mobile-link]').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    drawer.querySelectorAll('[data-mobile-accordion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = btn.nextElementSibling;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.classList.toggle('is-open', !expanded);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  function initFaqAccordions() {
    document.querySelectorAll('[data-faq-list]').forEach((list) => {
      const items = list.querySelectorAll('.faq-item');
      items.forEach((item) => {
        const trigger = item.querySelector('.faq-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('is-open');
          items.forEach((other) => {
            other.classList.remove('is-open');
            const otherBtn = other.querySelector('.faq-trigger');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  }

  function initServiceModal() {
    const modal = document.getElementById('service-modal');
    if (!modal || !window.DHRI_COMPONENTS) return;

    const services = window.DHRI_COMPONENTS.SERVICES;
    const checkIcon = window.DHRI_COMPONENTS.ICONS.checkCircle;
    const titleEl = document.getElementById('service-modal-title');
    const descEl = document.getElementById('service-modal-desc');
    const outcomesEl = document.getElementById('service-modal-outcomes');
    const ctaEl = document.getElementById('service-modal-cta');
    const closeBtn = document.getElementById('service-modal-close');
    let lastFocused = null;

    function openServiceModal(serviceId) {
      const svc = services.find((s) => s.id === serviceId);
      if (!svc) return;

      lastFocused = document.activeElement;
      titleEl.textContent = svc.title;
      descEl.textContent = svc.description;
      outcomesEl.innerHTML = svc.outcomes.map((o) => `<li>${checkIcon}<span>${o}</span></li>`).join('');
      ctaEl.href = `contact.html?service=${encodeURIComponent(svc.formValue)}`;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeServiceModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.querySelectorAll('[data-service-card]').forEach((card) => {
      const serviceId = card.getAttribute('data-service-card');
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openServiceModal(serviceId);
      });
      const triggerBtn = card.querySelector('[data-service-trigger]');
      if (triggerBtn) {
        triggerBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openServiceModal(serviceId);
        });
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeServiceModal);
    modal.querySelectorAll('[data-modal-dismiss]').forEach((el) => {
      el.addEventListener('click', closeServiceModal);
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeServiceModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeServiceModal();
      }
    });

    // Highlight service card if navigated via #service-<id>
    function highlightFromHash() {
      const hash = window.location.hash;
      if (!hash || !hash.startsWith('#service-')) return;
      const target = document.querySelector(hash);
      if (target) {
        document.querySelectorAll('.card--highlight').forEach((el) => el.classList.remove('card--highlight'));
        target.classList.add('card--highlight');
        setTimeout(() => target.classList.remove('card--highlight'), 2600);
      }
    }
    highlightFromHash();
    window.addEventListener('hashchange', highlightFromHash);
  }

  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    const toggle = () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.DHRI_COMPONENTS) {
      window.DHRI_COMPONENTS.renderHeader();
      window.DHRI_COMPONENTS.renderFooter();
    }
    hydrateDynamicFields();
    initHeaderAndDropdowns();
    initMobileDrawer();
    initFaqAccordions();
    initServiceModal();
    initBackToTop();
    initRevealObserver();
  });
})();
