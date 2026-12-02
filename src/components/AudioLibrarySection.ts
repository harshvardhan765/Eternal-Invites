import { AUDIO_TRACKS } from '../data/audioTracks.ts';
import { appStore } from '../state/store.ts';
import { buildTrackOrderUrl } from '../utils/contact.ts';

function formatSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function initAudioLibrarySection(): void {
  const grid = document.getElementById('audioTracksGrid');
  const selectedBanner = document.getElementById('selectedTrackBanner');
  if (!grid) return;

  const audioElements = new Map<string, HTMLAudioElement>();

  const renderSelectedBanner = (): void => {
    if (!selectedBanner) return;
    const selected = appStore.getSelectedTrack();
    if (!selected) {
      selectedBanner.hidden = true;
      selectedBanner.innerHTML = '';
      return;
    }
    selectedBanner.hidden = false;
    selectedBanner.innerHTML = `
      <div class="selected-track-info">
        <span class="selected-track-pill">Selected Soundtrack</span>
        <strong>${selected.number} · ${selected.title}</strong>
        <span class="selected-track-note">Automatically included when you order any template on WhatsApp.</span>
      </div>
      <button type="button" class="btn-outline-sm" id="clearSelectedTrackBtn">Clear</button>
    `;

    document.getElementById('clearSelectedTrackBtn')?.addEventListener('click', () => {
      appStore.setSelectedTrack(null);
    });
  };

  const updateSelectionStates = (): void => {
    const selected = appStore.getSelectedTrack();
    grid.querySelectorAll<HTMLElement>('.audio-card').forEach((card) => {
      const id = card.dataset.trackId;
      const isSelected = selected?.id === id;
      card.classList.toggle('is-selected', isSelected);
      const selectBtn = card.querySelector<HTMLButtonElement>('.audio-select-btn');
      if (selectBtn) {
        selectBtn.textContent = isSelected ? '✓ Selected for Invite' : 'Use This Track';
        selectBtn.setAttribute('aria-pressed', String(isSelected));
      }
    });
    renderSelectedBanner();
  };

  grid.innerHTML = '';

  AUDIO_TRACKS.forEach((track) => {
    const card = document.createElement('article');
    card.className = 'audio-card';
    card.dataset.trackId = track.id;

    card.innerHTML = `
      <div class="audio-card-header">
        <span class="audio-number">${track.number}</span>
        <span class="audio-mood-badge">${track.mood}</span>
      </div>
      <h3 class="audio-title">${track.title}</h3>
      <p class="audio-description">${track.description}</p>
      <p class="audio-recommended">Best for: ${track.recommendedFor}</p>

      <div class="audio-player-controls">
        <button type="button" class="audio-play-btn" aria-label="Play ${track.title}">
          <span class="play-glyph" aria-hidden="true">▶</span>
        </button>
        <div class="audio-progress-wrap">
          <input
            type="range"
            class="audio-seek"
            min="0"
            max="100"
            value="0"
            aria-label="Seek ${track.title}"
          />
          <div class="audio-time-row">
            <span class="audio-current">0:00</span>
            <span class="audio-total">${track.duration}</span>
          </div>
        </div>
        <button type="button" class="audio-mute-btn" aria-label="Mute ${track.title}" title="Mute / Unmute">
          🔊
        </button>
      </div>

      <div class="audio-card-actions">
        <button type="button" class="audio-select-btn" aria-pressed="false">
          Use This Track
        </button>
        <a
          href="${buildTrackOrderUrl(track)}"
          target="_blank"
          rel="noopener noreferrer"
          class="audio-whatsapp-link"
        >
          💬 Order with Track
        </a>
      </div>
    `;

    const audio = new Audio(track.audioUrl);
    audio.preload = 'metadata';
    audioElements.set(track.id, audio);

    const playBtn = card.querySelector<HTMLButtonElement>('.audio-play-btn')!;
    const playGlyph = playBtn.querySelector<HTMLElement>('.play-glyph')!;
    const seekInput = card.querySelector<HTMLInputElement>('.audio-seek')!;
    const currentEl = card.querySelector<HTMLElement>('.audio-current')!;
    const totalEl = card.querySelector<HTMLElement>('.audio-total')!;
    const muteBtn = card.querySelector<HTMLButtonElement>('.audio-mute-btn')!;
    const selectBtn = card.querySelector<HTMLButtonElement>('.audio-select-btn')!;

    audio.addEventListener('loadedmetadata', () => {
      totalEl.textContent = formatSeconds(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      if (!audio.duration) return;
      seekInput.value = String((audio.currentTime / audio.duration) * 100);
      currentEl.textContent = formatSeconds(audio.currentTime);
    });

    audio.addEventListener('play', () => {
      appStore.registerPlayingAudio(audio);
      playGlyph.textContent = '⏸';
      playBtn.setAttribute('aria-label', `Pause ${track.title}`);
      card.classList.add('is-playing');
    });

    audio.addEventListener('pause', () => {
      playGlyph.textContent = '▶';
      playBtn.setAttribute('aria-label', `Play ${track.title}`);
      card.classList.remove('is-playing');
    });

    audio.addEventListener('ended', () => {
      seekInput.value = '0';
      currentEl.textContent = '0:00';
      playGlyph.textContent = '▶';
      card.classList.remove('is-playing');
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        void audio.play().catch(() => {
          playGlyph.textContent = '⚠';
        });
      } else {
        audio.pause();
      }
    });

    seekInput.addEventListener('input', () => {
      if (!audio.duration) return;
      audio.currentTime = (Number(seekInput.value) / 100) * audio.duration;
    });

    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      muteBtn.textContent = audio.muted ? '🔇' : '🔊';
      muteBtn.setAttribute('aria-label', audio.muted ? `Unmute ${track.title}` : `Mute ${track.title}`);
    });

    selectBtn.addEventListener('click', () => {
      appStore.setSelectedTrack(track.id);
    });

    grid.appendChild(card);
  });

  appStore.subscribe(updateSelectionStates);
  updateSelectionStates();
}
