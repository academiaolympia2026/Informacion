/* ==========================================================================
   Academia Olympia — script.js
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('[data-section]');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const header = document.querySelector('.header');
  const infoViews = document.querySelectorAll('.info-view');
  const subviewTriggers = document.querySelectorAll('[data-subview]');

  const DEFAULT_SECTION = 'inicio';
  const DEFAULT_INFO_VIEW = 'infoMain';

  const sectionLabels = {
    inicio: 'Inicio',
    'sobre-nosotros': 'Sobre Nosotros',
    informacion: 'Información',
    contacto: 'Contacto',
  };

  let activePackageLevel = 'primaria';
  let activePackageModality = 'presencial';

  /* ---------- Enlaces dinámicos ---------- */
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    el.href = getWhatsAppUrl();
  });

  /* ---------- Paquetes: vista previa ---------- */
  function renderPackagePreview() {
    const container = document.getElementById('packagesPreview');
    if (!container || typeof PACKAGE_CATALOG === 'undefined') return;

    container.innerHTML = Object.entries(PACKAGE_CATALOG).map(([levelKey, level]) => {
      const presencial = level.presencial.plans[0].rows[0];
      const virtual = level.virtual.plans[0].rows[0];

      return `
        <article class="package-preview-card">
          <span class="package-preview-card__level">${level.label}</span>
          <h4>Paquete individual por hora</h4>
          <p class="package-preview-card__desc">1 estudiante · 60 min por clase</p>
          <div class="package-preview-card__prices">
            <div class="package-preview-card__price">
              <span>Presencial</span>
              <strong>${presencial.price} Bs</strong>
            </div>
            <div class="package-preview-card__price">
              <span>Virtual</span>
              <strong>${virtual.price} Bs</strong>
            </div>
          </div>
          <button type="button" class="package-preview-card__link" data-subview="paquetes-detalle" data-package-level="${levelKey}">
            Ver más
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-package-level]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        activePackageLevel = btn.dataset.packageLevel;
        showSection('informacion', { subview: 'paquetes-detalle' });
      });
    });
  }

  /* ---------- Paquetes: vista completa ---------- */
  function renderPackageTables() {
    const container = document.getElementById('packagesFullContent');
    const pdfLink = document.getElementById('packagePdfLink');
    if (!container || typeof PACKAGE_CATALOG === 'undefined') return;

    const level = PACKAGE_CATALOG[activePackageLevel];
    const data = level[activePackageModality];
    if (!data) return;

    document.querySelectorAll('[data-package-tab="level"]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.value === activePackageLevel);
      tab.setAttribute('aria-selected', tab.dataset.value === activePackageLevel ? 'true' : 'false');
    });

    document.querySelectorAll('[data-package-tab="modality"]').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.value === activePackageModality);
      tab.setAttribute('aria-selected', tab.dataset.value === activePackageModality ? 'true' : 'false');
    });

    container.innerHTML = data.plans.map((plan) => `
      <div class="package-table-block">
        <div class="package-table-block__head">
          <h3>${plan.name}</h3>
          <p>${plan.description} · ${plan.hours} hr${plan.hours > 1 ? 's' : ''}</p>
        </div>
        <div class="catalog-table-wrapper">
          <table class="catalog-table">
            <thead>
              <tr>
                <th>N° de estudiantes</th>
                <th>Horas</th>
                <th>Precio Bs / alumno</th>
              </tr>
            </thead>
            <tbody>
              ${plan.rows.map((row) => `
                <tr class="${row.students === '1' ? 'catalog-table__row--highlight' : ''}">
                  <td><strong>${row.students}</strong></td>
                  <td>${plan.hours}</td>
                  <td><strong>${row.price} Bs</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');

    if (pdfLink) {
      pdfLink.href = data.pdf;
      pdfLink.download = '';
      pdfLink.textContent = `Descargar PDF — ${level.label} ${data.modality}`;
    }
  }

  function initPackageTabs() {
    document.querySelectorAll('[data-package-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const type = tab.dataset.packageTab;
        const value = tab.dataset.value;
        if (type === 'level') activePackageLevel = value;
        if (type === 'modality') activePackageModality = value;
        renderPackageTables();
      });
    });
  }

  /* ---------- Sub-vistas ---------- */
  function showInfoSubview(viewId = DEFAULT_INFO_VIEW, { updateHash = true } = {}) {
    if (!document.getElementById(viewId)) viewId = DEFAULT_INFO_VIEW;

    infoViews.forEach((view) => {
      view.classList.toggle('info-view--active', view.id === viewId);
    });

    if (viewId === 'paquetes-detalle') renderPackageTables();

    if (updateHash && history.pushState) {
      const hash = viewId === DEFAULT_INFO_VIEW ? 'informacion' : `informacion/${viewId}`;
      history.pushState({ section: 'informacion', subview: viewId }, '', `#${hash}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Navegación principal ---------- */
  function showSection(id, { updateHash = true, scrollTop = true, subview = DEFAULT_INFO_VIEW } = {}) {
    const target = document.getElementById(id);
    if (!target?.classList.contains('section')) return;

    sections.forEach((section) => {
      const active = section === target;
      section.classList.toggle('section--active', active);
      section.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    navLinks.forEach((link) => {
      const isActive = link.dataset.section === id;
      link.classList.toggle('active', isActive);
      if (link.classList.contains('nav__link')) {
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
      }
    });

    if (updateHash && history.pushState) {
      const hash = id === 'informacion' && subview !== DEFAULT_INFO_VIEW
        ? `informacion/${subview}` : id;
      history.pushState({ section: id, subview }, '', `#${hash}`);
    }

    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });

    if (id === 'informacion') {
      showInfoSubview(subview, { updateHash: false });
    } else {
      showInfoSubview(DEFAULT_INFO_VIEW, { updateHash: false });
    }

    document.title = id === DEFAULT_SECTION
      ? `${SITE.name} | ${SITE.tagline}`
      : `${sectionLabels[id]} | ${SITE.name}`;
  }

  function parseHash() {
    const raw = window.location.hash.replace('#', '') || DEFAULT_SECTION;
    const [section, subview] = raw.split('/');
    const sectionId = sectionLabels[section] ? section : DEFAULT_SECTION;
    const subviewId = subview && document.getElementById(subview) ? subview : DEFAULT_INFO_VIEW;
    return { sectionId, subviewId };
  }

  subviewTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const viewId = trigger.dataset.subview;
      if (!viewId) return;
      event.preventDefault();

      if (trigger.dataset.packageLevel) {
        activePackageLevel = trigger.dataset.packageLevel;
      }

      if (viewId === DEFAULT_INFO_VIEW) {
        showSection('informacion', { subview: DEFAULT_INFO_VIEW });
      } else {
        showSection('informacion', { subview: viewId });
      }
      closeMenu();
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.dataset.section;
      if (!id) return;
      event.preventDefault();
      showSection(id);
      closeMenu();
    });
  });

  window.addEventListener('popstate', () => {
    const { sectionId, subviewId } = parseHash();
    showSection(sectionId, { updateHash: false, subview: subviewId });
  });

  const { sectionId, subviewId } = parseHash();
  showSection(sectionId, { updateHash: false, scrollTop: false, subview: subviewId });

  /* ---------- Menú móvil ---------- */
  function closeMenu() {
    navMenu?.classList.remove('is-open');
    navToggle?.classList.remove('is-active');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('menu-open', open);
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  /* ---------- Header scroll ---------- */
  function updateHeaderShadow() {
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeaderShadow();
  window.addEventListener('scroll', updateHeaderShadow, { passive: true });

  /* ---------- Contador estadísticas ---------- */
  let statsDone = false;
  function animateStats() {
    if (statsDone) return;
    statsDone = true;
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      const duration = 1200;

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  const statsBlock = document.querySelector('.about-stats');
  if (statsBlock) {
    new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) animateStats();
    }, { threshold: 0.3 }).observe(statsBlock);
  }

  /* ---------- Init ---------- */
  renderPackagePreview();
  initPackageTabs();

  document.querySelectorAll('[data-subject-card]').forEach((card) => {
    card.addEventListener('click', () => showSection('informacion', { subview: 'materias-detalle' }));
  });
});
