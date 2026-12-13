import { MENU_CATEGORIES, DUBAI_LOCATIONS } from './data.js';

const KIOSK_VIEWS = {
  storefront: {
    src: 'assets/images/kiosk-storefront.jpg',
    alt: 'JAB JAB official botanical beverage kiosk storefront',
    caption: 'Forest green fluted timber, travertine stone counter & champagne gold trim.',
  },
  outdoor: {
    src: 'assets/images/kiosk-outdoor.jpg',
    alt: 'JAB JAB official outdoor beachfront kiosk in Dubai',
    caption: 'Modular 100–120 sq ft outdoor beachfront kiosk with self-ordering totem & digital menu boards.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollUI();
  initMenuShowcase();
  initKioskSwitcher();
  initLocations();
  initEnquiryForm();
  initDrinkModal();
});

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollUI() {
  const progress = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav__links a[data-nav]');
  const sections = ['top', 'about', 'menu', 'concept', 'philosophy', 'locations']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progress) progress.style.width = `${pct}%`;
    if (header) header.classList.toggle('is-scrolled', scrollTop > 24);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollTop > 520);

    let currentId = 'top';
    for (const sec of sections) {
      const top = sec.getBoundingClientRect().top;
      if (top <= 140) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('is-active', a.dataset.nav === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
}

function initMenuShowcase() {
  const tabsContainer = document.getElementById('menu-tabs');
  const gridContainer = document.getElementById('menu-grid');
  const barTitle = document.getElementById('menu-bar-title');
  const barMeta = document.getElementById('menu-bar-meta');
  const searchInput = document.getElementById('menu-search-input');
  if (!tabsContainer || !gridContainer) return;

  let activeId = MENU_CATEGORIES[0].id;
  let query = '';
  let currentRenderedItems = [];

  const renderTabs = () => {
    tabsContainer.innerHTML = MENU_CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="menu-tab ${cat.id === activeId && !query ? 'is-active' : ''}"
          data-category="${cat.id}"
          role="tab"
          aria-selected="${cat.id === activeId && !query}"
        >
          <img src="${cat.icon}" alt="" class="menu-tab__icon" aria-hidden="true">
          <span>${cat.name} (${cat.items.length})</span>
        </button>
      `
    ).join('');

    tabsContainer.querySelectorAll('.menu-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.category;
        query = '';
        if (searchInput) searchInput.value = '';
        renderTabs();
        renderCategory();
      });
    });
  };

  const renderCategory = () => {
    const trimmed = query.trim().toLowerCase();

    if (trimmed) {
      const matches = MENU_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter(
            (item) =>
              item.name.toLowerCase().includes(trimmed) ||
              item.description.toLowerCase().includes(trimmed) ||
              item.tags.some((t) => t.toLowerCase().includes(trimmed))
          )
          .map((item) => ({ ...item, categoryName: cat.name }))
      );

      currentRenderedItems = matches;

      if (barTitle) {
        barTitle.innerHTML = `<span>Search Results</span>`;
      }
      if (barMeta) {
        barMeta.innerHTML = `<span>${matches.length} beverage${matches.length === 1 ? '' : 's'} matching "${query.trim()}"</span>`;
      }

      renderCards(matches);
      return;
    }

    const cat = MENU_CATEGORIES.find((c) => c.id === activeId) || MENU_CATEGORIES[0];
    currentRenderedItems = cat.items.map((item) => ({ ...item, categoryName: cat.name }));

    if (barTitle) {
      barTitle.innerHTML = `
        <img src="${cat.icon}" alt="" class="menu-bar__icon" aria-hidden="true">
        <span>${cat.name}</span>
      `;
    }
    if (barMeta) {
      barMeta.innerHTML = `
        <span>${cat.subtitle}</span>
        <span>·</span>
        <span>Standard Serving: ${cat.serving}</span>
        <span>·</span>
        <span>${cat.priceRange}</span>
      `;
    }

    renderCards(currentRenderedItems);
  };

  const renderCards = (items) => {
    if (!items.length) {
      gridContainer.innerHTML = `
        <div class="menu-empty">
          No beverages matched your search. Try <strong>Matcha</strong>, <strong>Pistachio</strong>, or <strong>Orange</strong>.
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = items
      .map(
        (item, index) => `
        <article class="drink-card" data-drink-index="${index}" tabindex="0" role="button" aria-label="View details for ${item.name}">
          <div class="drink-card__visual">
            <img
              src="${item.image}"
              alt="${item.name} — JAB JAB"
              class="drink-card__img"
              style="filter: ${item.imageFilter};"
              loading="lazy"
            >
            <span class="drink-card__serving">${item.serving}</span>
          </div>
          <div class="drink-card__body">
            <div class="drink-card__top">
              <h4>${item.name}</h4>
              <span class="drink-card__price">${item.price}</span>
            </div>
            <p class="drink-card__desc">${item.description}</p>
            <div class="drink-card__tags">
              ${item.tags.map((t) => `<span>${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `
      )
      .join('');

    gridContainer.querySelectorAll('.drink-card').forEach((card, idx) => {
      card.style.animationDelay = `${Math.min(idx * 45, 280)}ms`;
      const open = () => openDrinkModal(currentRenderedItems[idx]);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value;
      renderTabs();
      renderCategory();
    });
  }

  renderTabs();
  renderCategory();
}

function initKioskSwitcher() {
  const buttons = document.querySelectorAll('.concept-switch');
  const img = document.getElementById('concept-img');
  const caption = document.getElementById('concept-caption');
  if (!buttons.length || !img || !caption) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = KIOSK_VIEWS[btn.dataset.kiosk];
      if (!view) return;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      img.src = view.src;
      img.alt = view.alt;
      caption.textContent = view.caption;
    });
  });
}

function initDrinkModal() {
  const modal = document.getElementById('drink-modal');
  if (!modal) return;

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
}

function openDrinkModal(item) {
  const modal = document.getElementById('drink-modal');
  if (!modal || !item) return;

  const img = document.getElementById('modal-img');
  const category = document.getElementById('modal-category');
  const title = document.getElementById('modal-title');
  const price = document.getElementById('modal-price');
  const serving = document.getElementById('modal-serving');
  const desc = document.getElementById('modal-desc');
  const tags = document.getElementById('modal-tags');

  if (img) {
    img.src = item.image;
    img.alt = `${item.name} — JAB JAB`;
    img.style.filter = item.imageFilter || 'none';
  }
  if (category) category.textContent = item.categoryName || 'Signature Beverage';
  if (title) title.textContent = item.name;
  if (price) price.textContent = item.price;
  if (serving) serving.textContent = item.serving;
  if (desc) desc.textContent = item.description;
  if (tags) tags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function initLocations() {
  const container = document.getElementById('locations-list');
  if (!container) return;

  container.innerHTML = DUBAI_LOCATIONS.map(
    (loc) => `
      <div class="location-item">
        <div class="location-item__head">
          <strong>${loc.name}</strong>
          <span class="status-pill">${loc.status}</span>
        </div>
        <p>${loc.emirate} · ${loc.type} — ${loc.note}</p>
      </div>
    `
  ).join('');
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent =
      'Thank you for connecting with JAB JAB. Your enquiry has been captured and our Dubai team will respond shortly.';
    status.classList.add('is-visible');
    form.reset();
  });
}
