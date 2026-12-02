import { AUDIO_TRACKS } from '../data/audioTracks.ts';
import type { AudioTrack } from '../types/index.ts';

type Listener = () => void;

class AppStore {
  private selectedTrackId: string | null = null;
  private listeners = new Set<Listener>();
  private activeAudioElement: HTMLAudioElement | null = null;

  public getSelectedTrack(): AudioTrack | null {
    if (!this.selectedTrackId) return null;
    return AUDIO_TRACKS.find((track) => track.id === this.selectedTrackId) ?? null;
  }

  public setSelectedTrack(trackId: string | null): void {
    this.selectedTrackId = this.selectedTrackId === trackId ? null : trackId;
    this.notify();
  }

  public registerPlayingAudio(audio: HTMLAudioElement | null): void {
    if (this.activeAudioElement && this.activeAudioElement !== audio) {
      this.activeAudioElement.pause();
    }
    this.activeAudioElement = audio;
  }

  public pauseAllAudio(): void {
    if (this.activeAudioElement) {
      this.activeAudioElement.pause();
    }
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const appStore = new AppStore();
