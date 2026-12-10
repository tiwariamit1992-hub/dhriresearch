/**
 * DHRI Research — Reusable UI Components & Structured Data
 * Renders consistent Header, Mobile Drawer, Footer, Service Modal, and Back-to-Top
 * across all pages so navigation, branding, and contact info stay in sync.
 */
(function () {
  const SERVICES = [
    {
      id: 'academic-tutoring',
      formValue: 'Academic Tutoring',
      title: 'Academic Tutoring',
      shortTitle: 'Academic Tutoring',
      description:
        'Personalised subject-specific tutoring to help students understand difficult academic concepts and strengthen their subject knowledge.',
      outcomes: [
        'One-to-one conceptual explanations tailored to your syllabus and pace',
        'Structured walkthroughs of challenging theories, models, and problem sets',
        'Focused exam preparation strategies and revision frameworks',
        'Support across undergraduate and postgraduate coursework'
      ]
    },
    {
      id: 'dissertation-guidance',
      formValue: 'Dissertation Guidance',
      title: 'Dissertation & Research Guidance',
      shortTitle: 'Dissertation Guidance',
      description:
        'Guidance on research topics, methodology, literature reviews, research structures and academic research development.',
      outcomes: [
        'Refining research questions, aims, and feasible dissertation scopes',
        'Structuring critical literature reviews and conceptual frameworks',
        'Chapter-by-chapter planning, coherence checks, and milestone feedback',
        'Academic integrity: you author and own every stage of your dissertation'
      ]
    },
    {
      id: 'academic-editing',
      formValue: 'Academic Editing',
      title: 'Academic Proofreading & Editing',
      shortTitle: 'Academic Editing',
      description:
        'Professional feedback on grammar, language, clarity, readability and academic presentation while preserving the student\'s own ideas and authorship.',
      outcomes: [
        'Grammar, punctuation, syntax, and academic tone refinement',
        'Clarity and paragraph flow feedback with tracked, transparent suggestions',
        'Formatting consistency across headings, tables, and figures',
        'Strict preservation of your original arguments, voice, and authorship'
      ]
    },
    {
      id: 'research-methodology',
      formValue: 'Research Methodology',
      title: 'Research Methodology Support',
      shortTitle: 'Research Methodology',
      description:
        'Learn about qualitative and quantitative research methods, research design, data collection and analytical approaches.',
      outcomes: [
        'Understanding philosophical paradigms and appropriate research designs',
        'Qualitative, quantitative, and mixed-methods sampling & instrument guidance',
        'Ethical considerations, validity, reliability, and limitation framing',
        'Structured explanation of thematic, content, and empirical methods'
      ]
    },
    {
      id: 'statistical-tutoring',
      formValue: 'Statistical Analysis Tutoring',
      title: 'Statistical & Data Analysis Tutoring',
      shortTitle: 'Statistical Training',
      description:
        'Learn to use tools such as SPSS, Excel, R and other statistical software through structured training and guidance.',
      outcomes: [
        'Hands-on guided sessions in SPSS, Excel, R, and related tools',
        'Selecting appropriate descriptive and inferential statistical tests',
        'Interpreting outputs, p-values, confidence intervals, and assumptions',
        'Presenting statistical tables and findings clearly in academic writing'
      ]
    },
    {
      id: 'academic-writing',
      formValue: 'Academic Writing Guidance',
      title: 'Academic Writing & Referencing',
      shortTitle: 'Academic Writing Guidance',
      description:
        'Improve academic writing, essay structure, citation techniques, referencing styles and research communication.',
      outcomes: [
        'Structuring clear introductions, critical arguments, and conclusions',
        'Using evidence effectively while avoiding accidental plagiarism',
        'Citation and reference formatting in APA, Harvard, MLA, Chicago, and IEEE',
        'Developing concise, formal scholarly communication skills'
      ]
    }
  ];

  const COUNTRIES = [
    { id: 'uk', name: 'United Kingdom', code: 'UK' },
    { id: 'australia', name: 'Australia', code: 'AU' },
    { id: 'canada', name: 'Canada', code: 'CA' },
    { id: 'usa', name: 'United States', code: 'US' },
    { id: 'ireland', name: 'Ireland', code: 'IE' },
    { id: 'new-zealand', name: 'New Zealand', code: 'NZ' }
  ];

  const ICONS = {
    chevronDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    checkCircle:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    shieldCheck:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
  };

  function getConfig() {
    return window.DHRI_CONFIG || {};
  }

  function currentPageName() {
    const path = window.location.pathname.toLowerCase();
    if (path.endsWith('about.html') || path.endsWith('/about')) return 'about';
    if (path.endsWith('contact.html') || path.endsWith('/contact')) return 'contact';
    if (path.endsWith('privacy-policy.html')) return 'privacy';
    if (path.endsWith('terms.html')) return 'terms';
    if (path.endsWith('disclaimer.html')) return 'disclaimer';
    return 'home';
  }

  function renderBrandLogoMarkup() {
    const cfg = getConfig();
    const brandName = (cfg.brand && cfg.brand.name) || 'DHRI Research';
    const tagline = (cfg.brand && cfg.brand.tagline) || 'Research Today. Brighter Tomorrow.';
    const logoUrl = cfg.brand && cfg.brand.logoUrl ? cfg.brand.logoUrl.trim() : '';
    const logoAlt = (cfg.brand && cfg.brand.logoAlt) || `${brandName} — ${tagline}`;

    return `
      <div class="brand-logo-wrap">
        <img
          ${logoUrl ? `src="${logoUrl}"` : ''}
          alt="${logoAlt}"
          class="brand-logo-img"
          data-brand-logo
          ${logoUrl ? '' : 'hidden'}
        />
        <span class="brand-placeholder" data-brand-placeholder ${logoUrl ? 'hidden' : ''}>
          <span class="brand-mark" aria-hidden="true">DR</span>
          <span class="brand-wordmark">DHRI <span>Research</span></span>
        </span>
      </div>
      <span class="brand-tagline">${tagline}</span>
    `;
  }

  function renderHeader() {
    const root = document.getElementById('site-header-root');
    if (!root) return;

    const page = currentPageName();
    const serviceLinks = SERVICES.map(
      (s) =>
        `<a class="dropdown-link" href="index.html#service-${s.id}" data-service-nav="${s.id}"><span>${s.title}</span><small>Explore</small></a>`
    ).join('');

    const countryLinks = COUNTRIES.map(
      (c) =>
        `<a class="dropdown-link" href="index.html#country-${c.id}"><span>${c.name}</span><small>${c.code}</small></a>`
    ).join('');

    const mobileServiceLinks = SERVICES.map(
      (s) => `<a href="index.html#service-${s.id}" data-mobile-link>${s.title}</a>`
    ).join('');

    const mobileCountryLinks = COUNTRIES.map(
      (c) => `<a href="index.html#country-${c.id}" data-mobile-link>${c.name}</a>`
    ).join('');

    root.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="DHRI Research Home">
            ${renderBrandLogoMarkup()}
          </a>

          <nav class="desktop-nav" aria-label="Primary navigation">
            <div class="nav-item">
              <a href="index.html" class="nav-link ${page === 'home' ? 'is-active' : ''}" ${page === 'home' ? 'aria-current="page"' : ''}>Home</a>
            </div>
            <div class="nav-item">
              <a href="about.html" class="nav-link ${page === 'about' ? 'is-active' : ''}" ${page === 'about' ? 'aria-current="page"' : ''}>About Us</a>
            </div>
            <div class="nav-item" data-dropdown>
              <button type="button" class="nav-dropdown-btn" aria-expanded="false" aria-haspopup="true">
                Our Services ${ICONS.chevronDown}
              </button>
              <div class="dropdown-menu" role="menu">
                ${serviceLinks}
              </div>
            </div>
            <div class="nav-item" data-dropdown>
              <button type="button" class="nav-dropdown-btn" aria-expanded="false" aria-haspopup="true">
                Countries ${ICONS.chevronDown}
              </button>
              <div class="dropdown-menu" role="menu">
                ${countryLinks}
              </div>
            </div>
            <div class="nav-item">
              <a href="contact.html" class="nav-link ${page === 'contact' ? 'is-active' : ''}" ${page === 'contact' ? 'aria-current="page"' : ''}>Contact Us</a>
            </div>
          </nav>

          <div class="header-actions">
            <a href="contact.html" class="btn btn--primary btn--sm header-cta">
              Get Academic Support ${ICONS.arrowRight}
            </a>
            <button
              type="button"
              class="mobile-menu-toggle"
              id="mobile-menu-open"
              aria-label="Open navigation menu"
              aria-expanded="false"
              aria-controls="mobile-drawer"
            >
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer-backdrop" data-mobile-close></div>
        <div class="mobile-drawer-panel" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div class="mobile-drawer-header">
            <a href="index.html" class="brand-link" data-mobile-link>
              ${renderBrandLogoMarkup()}
            </a>
            <button type="button" class="mobile-close-btn" id="mobile-menu-close" aria-label="Close navigation menu">
              ${ICONS.close}
            </button>
          </div>

          <nav aria-label="Mobile navigation">
            <div class="mobile-nav-list">
              <a href="index.html" class="mobile-nav-link ${page === 'home' ? 'is-active' : ''}" data-mobile-link>Home</a>
              <a href="about.html" class="mobile-nav-link ${page === 'about' ? 'is-active' : ''}" data-mobile-link>About Us</a>

              <button type="button" class="mobile-nav-link" data-mobile-accordion aria-expanded="false">
                <span>Our Services</span> ${ICONS.chevronDown}
              </button>
              <div class="mobile-submenu">
                ${mobileServiceLinks}
              </div>

              <button type="button" class="mobile-nav-link" data-mobile-accordion aria-expanded="false">
                <span>Countries</span> ${ICONS.chevronDown}
              </button>
              <div class="mobile-submenu">
                ${mobileCountryLinks}
              </div>

              <a href="contact.html" class="mobile-nav-link ${page === 'contact' ? 'is-active' : ''}" data-mobile-link>Contact Us</a>
            </div>
          </nav>

          <div class="mobile-drawer-footer">
            <a href="contact.html" class="btn btn--primary" style="width: 100%;" data-mobile-link>
              Get Academic Support ${ICONS.arrowRight}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function formatEmailLink(email) {
    if (!email || email.includes('[INSERT')) {
      return `<span>${email || '[INSERT OFFICIAL EMAIL]'}</span>`;
    }
    return `<a href="mailto:${email}">${email}</a>`;
  }

  function formatPhoneLink(phoneDisplay, phoneDigits, whatsappDigits) {
    const digits = whatsappDigits || phoneDigits;
    if (!digits || !phoneDisplay || phoneDisplay.includes('[INSERT')) {
      return `<span>${phoneDisplay || '[INSERT OFFICIAL NUMBER]'}</span>`;
    }
    return `<a href="tel:+${phoneDigits || digits}">${phoneDisplay}</a> · <a href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`;
  }

  function socialHref(url) {
    return url && url.startsWith('http') ? url : 'contact.html#social-channels';
  }

  function renderFooter() {
    const root = document.getElementById('site-footer-root');
    if (!root) return;

    const cfg = getConfig();
    const contact = cfg.contact || {};
    const social = cfg.social || {};
    const brandName = (cfg.brand && cfg.brand.name) || 'DHRI Research';
    const callDigits = contact.phoneDigits || contact.whatsappDigits || '';
    const waDigits = contact.whatsappDigits || contact.phoneDigits || '';
    const callHref = callDigits ? `tel:+${callDigits}` : 'contact.html#enquiry-form-section';
    const waMessage = encodeURIComponent('Hello DHRI Research, I would like to enquire about academic support.');
    const waHref = waDigits ? `https://wa.me/${waDigits}?text=${waMessage}` : 'contact.html#enquiry-form-section';
    const waAttrs = waDigits ? ' target="_blank" rel="noopener noreferrer"' : '';

    const serviceFooterLinks = SERVICES.map(
      (s) => `<li><a href="index.html#service-${s.id}">${s.shortTitle}</a></li>`
    ).join('');

    const socialItems = [
      { key: 'linkedin', label: 'LinkedIn', icon: ICONS.linkedin, url: social.linkedin },
      { key: 'facebook', label: 'Facebook', icon: ICONS.facebook, url: social.facebook },
      { key: 'instagram', label: 'Instagram', icon: ICONS.instagram, url: social.instagram },
      { key: 'youtube', label: 'YouTube', icon: ICONS.youtube, url: social.youtube }
    ]
      .map((item) => {
        const href = socialHref(item.url);
        const external = item.url && item.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="social-btn" href="${href}" aria-label="DHRI Research on ${item.label}"${external}>${item.icon}</a>`;
      })
      .join('');

    root.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-link" aria-label="DHRI Research Home">
                ${renderBrandLogoMarkup()}
              </a>
              <p class="footer-desc">
                Your trusted partner for academic guidance, research support and personalised learning assistance.
              </p>
              <div class="social-row" aria-label="Social media channels">
                ${socialItems}
              </div>
            </div>

            <div>
              <h2 class="footer-heading">Quick Links</h2>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="index.html#services">Our Services</a></li>
                <li><a href="index.html#countries">Countries</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Our Services</h2>
              <ul class="footer-links">
                ${serviceFooterLinks}
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Contact Information</h2>
              <div class="footer-contact-list">
                <div class="footer-contact-item">
                  ${ICONS.mail}
                  <div><strong>Email:</strong> ${formatEmailLink(contact.email)}</div>
                </div>
                <div class="footer-contact-item">
                  ${ICONS.phone}
                  <div><strong>Phone / WhatsApp:</strong> ${formatPhoneLink(contact.phoneDisplay, contact.phoneDigits, contact.whatsappDigits)}</div>
                </div>
                <div class="footer-contact-item">
                  ${ICONS.mapPin}
                  <div><strong>Location:</strong> ${contact.location || 'India'}</div>
                </div>
                <div class="footer-contact-item">
                  ${ICONS.clock}
                  <div><strong>Working Hours:</strong> ${contact.workingHours || '[INSERT WORKING HOURS]'}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© 2026 DHRI Research. All Rights Reserved.</p>
            <nav class="footer-legal" aria-label="Legal links">
              <a href="privacy-policy.html">Privacy Policy</a>
              <span aria-hidden="true">|</span>
              <a href="terms.html">Terms &amp; Conditions</a>
              <span aria-hidden="true">|</span>
              <a href="disclaimer.html">Disclaimer</a>
            </nav>
          </div>
        </div>
      </footer>

      <aside class="mentor-bar" id="mentor-bar" aria-label="Talk to a mentor quick actions">
        <div class="mentor-bar-info">
          <span class="mentor-bar-kicker">Talk to a Mentor</span>
          <strong class="mentor-bar-title">${brandName}</strong>
        </div>
        <div class="mentor-bar-actions">
          <a href="${callHref}" class="mentor-btn mentor-btn--call" aria-label="Call DHRI Research now">
            ${ICONS.phone}
            <span>Call Now</span>
          </a>
          <a href="${waHref}" class="mentor-btn mentor-btn--whatsapp" aria-label="Chat with DHRI Research on WhatsApp"${waAttrs}>
            ${ICONS.whatsapp}
            <span>WhatsApp</span>
          </a>
        </div>
      </aside>

      <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
        ${ICONS.arrowUp}
      </button>

      <div class="modal-overlay" id="service-modal" aria-hidden="true">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
          <button type="button" class="modal-close" id="service-modal-close" aria-label="Close service details">
            ${ICONS.close}
          </button>
          <span class="eyebrow">Academic Support Service</span>
          <h2 id="service-modal-title" style="font-size: 1.5rem; margin-bottom: 10px;"></h2>
          <p id="service-modal-desc" style="margin-bottom: 18px;"></p>
          <h3 style="font-size: 1rem; margin-bottom: 10px;">How We Support You</h3>
          <ul id="service-modal-outcomes" class="check-list" style="margin-top: 0; margin-bottom: 20px;"></ul>
          <div class="integrity-banner" style="margin-top: 0; margin-bottom: 22px;">
            ${ICONS.shieldCheck}
            <p><strong>Academic Integrity Commitment:</strong> Support is provided strictly as tutoring, skill development, and constructive feedback. Students retain full authorship and submit their own original work.</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 12px;">
            <a id="service-modal-cta" href="contact.html" class="btn btn--primary">
              Enquire About This Service ${ICONS.arrowRight}
            </a>
            <button type="button" class="btn btn--secondary" data-modal-dismiss>Close</button>
          </div>
        </div>
      </div>
    `;
  }

  window.DHRI_COMPONENTS = {
    SERVICES,
    COUNTRIES,
    ICONS,
    renderHeader,
    renderFooter
  };
})();
