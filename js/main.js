import { MENU_CATEGORIES, DUBAI_LOCATIONS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initMenuShowcase();
  initLocations();
  initEnquiryForm();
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

function initMenuShowcase() {
  const tabsContainer = document.getElementById('menu-tabs');
  const gridContainer = document.getElementById('menu-grid');
  const barTitle = document.getElementById('menu-bar-title');
  const barMeta = document.getElementById('menu-bar-meta');
  if (!tabsContainer || !gridContainer) return;

  let activeId = MENU_CATEGORIES[0].id;

  const renderTabs = () => {
    tabsContainer.innerHTML = MENU_CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="menu-tab ${cat.id === activeId ? 'is-active' : ''}"
          data-category="${cat.id}"
          role="tab"
          aria-selected="${cat.id === activeId}"
        >
          <img src="${cat.icon}" alt="" class="menu-tab__icon" aria-hidden="true">
          <span>${cat.name} (${cat.items.length})</span>
        </button>
      `
    ).join('');

    tabsContainer.querySelectorAll('.menu-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.category;
        renderTabs();
        renderCategory();
      });
    });
  };

  const renderCategory = () => {
    const cat = MENU_CATEGORIES.find((c) => c.id === activeId) || MENU_CATEGORIES[0];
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

    gridContainer.innerHTML = cat.items
      .map(
        (item) => `
        <article class="drink-card">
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
  };

  renderTabs();
  renderCategory();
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
      'Thank you for connecting with JAB JAB. Your enquiry has been captured in this prototype and is ready to be wired to your official email or CRM.';
    status.classList.add('is-visible');
    form.reset();
  });
}
