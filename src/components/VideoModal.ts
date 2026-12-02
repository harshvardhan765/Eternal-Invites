import { TEMPLATES } from '../data/templates.ts';
import { appStore } from '../state/store.ts';
import type { TemplateItem } from '../types/index.ts';
import { buildPhoneCallUrl, buildTemplateOrderUrl } from '../utils/contact.ts';

export class VideoModalController {
  private modal: HTMLElement | null;
  private titleEl: HTMLElement | null;
  private playerContainer: HTMLElement | null;
  private metaEl: HTMLElement | null;
  private whatsappBtn: HTMLAnchorElement | null;
  private callBtn: HTMLAnchorElement | null;
  private copyLinkBtn: HTMLButtonElement | null;
  private closeBtn: HTMLButtonElement | null;

  private activeTemplate: TemplateItem | null = null;
  private lastTriggerElement: HTMLElement | null = null;

  constructor() {
    this.modal = document.getElementById('videoModal');
    this.titleEl = document.getElementById('videoTitle');
    this.playerContainer = document.getElementById('videoPlayerContainer');
    this.metaEl = document.getElementById('videoModalMeta');
    this.whatsappBtn = document.getElementById('modalWhatsAppBtn') as HTMLAnchorElement | null;
    this.callBtn = document.getElementById('modalCallBtn') as HTMLAnchorElement | null;
    this.copyLinkBtn = document.getElementById('modalCopyLinkBtn') as HTMLButtonElement | null;
    this.closeBtn = document.getElementById('modalCloseBtn') as HTMLButtonElement | null;

    this.bindEvents();
  }

  public open(template: TemplateItem, triggerElement?: HTMLElement | null, updateHistory = true): void {
    if (!this.modal || !this.titleEl || !this.playerContainer) return;

    appStore.pauseAllAudio();
    this.activeTemplate = template;
    if (triggerElement) {
      this.lastTriggerElement = triggerElement;
    }

    this.titleEl.innerHTML = `${template.name} <span class="video-number-badge">Template ${template.number}</span>`;

    this.renderVideoElement(template);
    this.updateActionLinks();

    this.modal.classList.add('active');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (updateHistory) {
      const nextUrl = `${window.location.pathname}?video=${encodeURIComponent(template.id)}`;
      window.history.pushState({ videoId: template.id }, '', nextUrl);
    }

    this.closeBtn?.focus();
  }

  public close(updateHistory = true): void {
    if (!this.modal || !this.playerContainer) return;
    if (!this.modal.classList.contains('active')) return;

    const video = this.playerContainer.querySelector('video');
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }

    this.modal.classList.remove('active');
    this.modal.setAttribute('aria-hidden', 'true');
    this.playerContainer.innerHTML = '';
    document.body.style.overflow = '';
    this.activeTemplate = null;

    if (updateHistory && window.location.search.includes('video=')) {
      window.history.pushState({}, '', window.location.pathname);
    }

    this.lastTriggerElement?.focus();
    this.lastTriggerElement = null;
  }

  public syncFromUrl(): void {
    const params = new URLSearchParams(window.location.search);
    const videoId = params.get('video');
    if (!videoId) return;

    const template = TEMPLATES.find((item) => item.id === videoId);
    if (template) {
      this.open(template, null, false);
    }
  }

  private renderVideoElement(template: TemplateItem): void {
    if (!this.playerContainer) return;

    this.playerContainer.innerHTML = `
      <div class="video-player-wrapper">
        <video
          class="video-player"
          src="${template.videoUrl}"
          poster="${template.thumbnail}"
          controls
          autoplay
          playsinline
          preload="metadata"
        >
          Your browser does not support HTML5 video playback.
        </video>
        <div class="video-error-fallback" hidden>
          <p>Unable to load video preview for <strong>${template.name}</strong>.</p>
          <a href="${buildTemplateOrderUrl(template, appStore.getSelectedTrack())}" target="_blank" rel="noopener noreferrer" class="hero-btn">
            Request Preview on WhatsApp
          </a>
        </div>
      </div>
    `;

    const video = this.playerContainer.querySelector('video');
    const fallback = this.playerContainer.querySelector<HTMLElement>('.video-error-fallback');

    video?.addEventListener('error', () => {
      if (fallback) fallback.hidden = false;
    });
  }

  private updateActionLinks(): void {
    if (!this.activeTemplate) return;
    const selectedTrack = appStore.getSelectedTrack();

    if (this.metaEl) {
      const trackNote = selectedTrack
        ? ` · Music: <strong>${selectedTrack.title}</strong>`
        : templateAudioSummary(this.activeTemplate);
      this.metaEl.innerHTML = `
        <span>Style: <strong>${this.activeTemplate.style}</strong></span>
        <span>· Duration: <strong>${this.activeTemplate.duration}</strong></span>
        <span>· Format: <strong>${this.activeTemplate.resolution}</strong></span>
        <span>${trackNote}</span>
      `;
    }

    if (this.whatsappBtn) {
      this.whatsappBtn.href = buildTemplateOrderUrl(this.activeTemplate, selectedTrack);
    }

    if (this.callBtn) {
      this.callBtn.href = buildPhoneCallUrl();
    }
  }

  private bindEvents(): void {
    this.closeBtn?.addEventListener('click', () => this.close());

    this.modal?.addEventListener('click', (event) => {
      if (event.target === this.modal) {
        this.close();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        this.close();
      }
    });

    window.addEventListener('popstate', (event) => {
      const state = event.state as { videoId?: string } | null;
      if (state?.videoId) {
        const template = TEMPLATES.find((item) => item.id === state.videoId);
        if (template) {
          this.open(template, null, false);
          return;
        }
      }
      this.close(false);
    });

    this.copyLinkBtn?.addEventListener('click', () => {
      if (!this.activeTemplate || !this.copyLinkBtn) return;
      const shareUrl = `${window.location.origin}${window.location.pathname}?video=${encodeURIComponent(this.activeTemplate.id)}`;
      void navigator.clipboard?.writeText(shareUrl).then(() => {
        if (!this.copyLinkBtn) return;
        const original = this.copyLinkBtn.textContent;
        this.copyLinkBtn.textContent = '✓ Link Copied';
        window.setTimeout(() => {
          if (this.copyLinkBtn) this.copyLinkBtn.textContent = original;
        }, 2000);
      });
    });

    appStore.subscribe(() => this.updateActionLinks());
  }
}

function templateAudioSummary(template: TemplateItem): string {
  return template.hasAudio
    ? ' · Audio: <strong>Included (Custom Music Supported)</strong>'
    : ' · Audio: <strong>Visual Preview (Pair with Custom Soundtrack)</strong>';
}
