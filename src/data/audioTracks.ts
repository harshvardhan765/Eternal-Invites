import type { AudioTrack } from '../types/index.ts';

export const AUDIO_TRACKS: readonly AudioTrack[] = [
  {
    id: 'track-01',
    number: '01',
    title: 'Royal Shehnai Prelude',
    mood: 'Traditional & Regal',
    duration: '0:22',
    description: 'Warm classical shehnai and temple bells tailored for grand palace invitations.',
    recommendedFor: 'Royal, Traditional & Cultural invites',
    audioUrl: 'assets/audio/royal-shehnai.mp3'
  },
  {
    id: 'track-02',
    number: '02',
    title: 'Floral Acoustic Serenade',
    mood: 'Soft & Romantic',
    duration: '0:32',
    description: 'Gentle acoustic strings and soft piano harmonies for dreamy love stories.',
    recommendedFor: 'Romantic, Garden & Floral themes',
    audioUrl: 'assets/audio/floral-melody.mp3'
  },
  {
    id: 'track-03',
    number: '03',
    title: 'Bollywood Sangeet Spark',
    mood: 'Vibrant & Joyful',
    duration: '0:35',
    description: 'Upbeat festive rhythm and celebratory melodies made for sangeet & mehendi.',
    recommendedFor: 'Bollywood & Festive celebrations',
    audioUrl: 'assets/audio/bollywood-beats.mp3'
  },
  {
    id: 'track-04',
    number: '04',
    title: 'Golden Gala Symphony',
    mood: 'Luxury & Cinematic',
    duration: '0:35',
    description: 'Rich orchestral swells with sparkling chimes for black-tie and reception invites.',
    recommendedFor: 'Luxury, Modern & Reception invites',
    audioUrl: 'assets/audio/glamour-symphony.mp3'
  },
  {
    id: 'track-05',
    number: '05',
    title: 'Heritage Folk Harmony',
    mood: 'Cultural & Warm',
    duration: '0:35',
    description: 'Authentic folk instrumentation celebrating timeless family traditions.',
    recommendedFor: 'Cultural, Rustic & Heritage invites',
    audioUrl: 'assets/audio/cultural-harmony.mp3'
  },
  {
    id: 'track-06',
    number: '06',
    title: 'Grand Imperial Finale',
    mood: 'Majestic & Epic',
    duration: '0:35',
    description: 'Dramatic cinematic crescendo designed for multi-event royal wedding trailers.',
    recommendedFor: 'Royal, Destination & Grand invites',
    audioUrl: 'assets/audio/grand-celebration.mp3'
  }
];
