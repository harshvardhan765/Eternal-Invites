import './styles/main.css';
import { initAudioLibrarySection } from './components/AudioLibrarySection.ts';
import { initTemplatesSection } from './components/TemplatesSection.ts';
import { VideoModalController } from './components/VideoModal.ts';
import { SITE_CONFIG } from './config/site.ts';
import { buildEmailUrl, buildPhoneCallUrl, buildWhatsAppUrl } from './utils/contact.ts';

function initContactLinks(): void {
  const defaultInquiry = `Hello ${SITE_CONFIG.brandName}! I'd love to create a personalized wedding invitation video.`;
  const whatsappUrl = buildWhatsAppUrl(defaultInquiry);
  const phoneUrl = buildPhoneCallUrl();
  const emailUrl = buildEmailUrl();

  document.querySelectorAll<HTMLAnchorElement>('[data-contact="whatsapp"]').forEach((anchor) => {
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-contact="phone"]').forEach((anchor) => {
    anchor.href = phoneUrl;
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-contact="email"]').forEach((anchor) => {
    anchor.href = emailUrl;
  });

  const phoneTextEl = document.getElementById('contactPhoneText');
  if (phoneTextEl) phoneTextEl.textContent = SITE_CONFIG.phoneDisplay;

  const whatsappTextEl = document.getElementById('contactWhatsappText');
  if (whatsappTextEl) whatsappTextEl.textContent = SITE_CONFIG.phoneDisplay;

  const emailTextEl = document.getElementById('contactEmailText');
  if (emailTextEl) emailTextEl.textContent = SITE_CONFIG.email;

  const footerYear = document.getElementById('footerText');
  if (footerYear) {
    footerYear.textContent = `${SITE_CONFIG.brandName} · Crafting unforgettable wedding moments since ${SITE_CONFIG.establishedYear}.`;
  }
}

function initScrollAnimations(): void {
  const elements = document.querySelectorAll<HTMLElement>('.fade-in');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
  );

  elements.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initContactLinks();

  const videoModal = new VideoModalController();

  initTemplatesSection({
    onOpenTemplate: (template, triggerEl) => {
      videoModal.open(template, triggerEl);
    }
  });

  initAudioLibrarySection();
  initScrollAnimations();
  videoModal.syncFromUrl();
});
