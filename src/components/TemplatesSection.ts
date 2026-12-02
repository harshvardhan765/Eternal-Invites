import { TEMPLATES } from '../data/templates.ts';
import { appStore } from '../state/store.ts';
import type { TemplateItem } from '../types/index.ts';
import { buildTemplateOrderUrl } from '../utils/contact.ts';

interface TemplatesSectionOptions {
  onOpenTemplate: (template: TemplateItem, triggerElement?: HTMLElement | null) => void;
}

export function initTemplatesSection({ onOpenTemplate }: TemplatesSectionOptions): void {
  const grid = document.getElementById('templatesGrid');
  const filtersContainer = document.getElementById('templateFilters');
  const searchInput = document.getElementById('templateSearch') as HTMLInputElement | null;
  const countEl = document.getElementById('templatesResultCount');

  if (!grid || !filtersContainer) return;

  let activeStyle = 'all';
  let searchQuery = '';

  const styleCounts = new Map<string, number>();
  TEMPLATES.forEach((template) => {
    styleCounts.set(template.style, (styleCounts.get(template.style) ?? 0) + 1);
  });

  const orderedStyles = ['all', ...Array.from(styleCounts.keys()).sort()];

  const renderFilters = (): void => {
    filtersContainer.innerHTML = '';

    orderedStyles.forEach((style) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${style === activeStyle ? ' active' : ''}`;
      btn.dataset.filter = style;
      const count = style === 'all' ? TEMPLATES.length : (styleCounts.get(style) ?? 0);
      const label = style === 'all' ? 'All Templates' : style;
      btn.innerHTML = `${label} <span class="filter-count">${count}</span>`;
      btn.setAttribute('aria-pressed', String(style === activeStyle));

      btn.addEventListener('click', () => {
        activeStyle = style;
        renderFilters();
        renderGrid();
      });

      filtersContainer.appendChild(btn);
    });
  };

  const getFilteredTemplates = (): TemplateItem[] => {
    const query = searchQuery.trim().toLowerCase();
    return TEMPLATES.filter((template) => {
      const matchesStyle =
        activeStyle === 'all' || template.style.toLowerCase() === activeStyle.toLowerCase();
      if (!matchesStyle) return false;
      if (!query) return true;
      return (
        template.name.toLowerCase().includes(query) ||
        template.style.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query) ||
        template.number.includes(query)
      );
    });
  };

  const renderGrid = (): void => {
    const filtered = getFilteredTemplates();
    const selectedTrack = appStore.getSelectedTrack();
    grid.innerHTML = '';

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${TEMPLATES.length} invitation templates`;
    }

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'templates-empty';
      empty.innerHTML = `
        <p>No templates matched "<strong>${searchQuery}</strong>".</p>
        <button type="button" class="hero-btn" id="resetTemplateFiltersBtn">Show All Templates</button>
      `;
      grid.appendChild(empty);
      document.getElementById('resetTemplateFiltersBtn')?.addEventListener('click', () => {
        activeStyle = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderFilters();
        renderGrid();
      });
      return;
    }

    filtered.forEach((template, idx) => {
      const card = document.createElement('article');
      card.className = 'template-card';
      card.style.animationDelay = `${Math.min(idx * 0.05, 0.4)}s`;

      const audioBadge = template.hasAudio
        ? `<span class="meta-pill meta-audio">🔊 Built-in Audio</span>`
        : `<span class="meta-pill meta-silent">🎵 Add Custom Music</span>`;

      card.innerHTML = `
        <div class="template-number" aria-label="Template ${template.number}">${template.number}</div>
        <button type="button" class="template-media-trigger" aria-label="Watch preview for Template ${template.number} ${template.name}">
          <div class="template-image-container">
            <img
              src="${template.thumbnail}"
              alt="${template.name} wedding invitation preview"
              class="template-image"
              loading="lazy"
            />
            <div class="play-overlay">
              <div class="play-button" aria-hidden="true">▶</div>
              <div class="play-text">Watch Preview · ${template.duration}</div>
            </div>
          </div>
        </button>
        <div class="template-content">
          <div class="template-badges-row">
            <span class="template-style-badge">${template.style}</span>
            <span class="meta-pill">⏱ ${template.duration}</span>
            ${audioBadge}
          </div>
          <h3 class="template-name">${template.name}</h3>
          <p class="template-description">${template.description}</p>
          <div class="template-card-actions">
            <button type="button" class="btn-preview">▶ Preview Video</button>
            <a
              href="${buildTemplateOrderUrl(template, selectedTrack)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp-order"
              aria-label="Order Template ${template.number} ${template.name} on WhatsApp"
            >
              💬 Order
            </a>
          </div>
        </div>
      `;

      const img = card.querySelector<HTMLImageElement>('.template-image');
      img?.addEventListener('error', () => {
        img.alt = `${template.name} preview unavailable`;
        img.classList.add('is-broken');
      });

      const triggerBtn = card.querySelector<HTMLButtonElement>('.template-media-trigger');
      const previewBtn = card.querySelector<HTMLButtonElement>('.btn-preview');

      triggerBtn?.addEventListener('click', () => onOpenTemplate(template, triggerBtn));
      previewBtn?.addEventListener('click', () => onOpenTemplate(template, previewBtn));

      grid.appendChild(card);
    });
  };

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderGrid();
  });

  appStore.subscribe(renderGrid);
  renderFilters();
  renderGrid();
}
