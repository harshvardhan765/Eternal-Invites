export type TemplateStyle =
  | 'Traditional'
  | 'Romantic'
  | 'Modern'
  | 'Cultural'
  | 'Destination'
  | 'Vintage'
  | 'Bollywood'
  | 'Fantasy'
  | 'Minimalist'
  | 'Rustic'
  | 'Luxury'
  | 'Royal'
  | 'Garden';

export interface TemplateItem {
  id: string;
  number: string;
  name: string;
  description: string;
  style: TemplateStyle;
  duration: string;
  resolution: string;
  hasAudio: boolean;
  thumbnail: string;
  videoUrl: string;
}

export interface AudioTrack {
  id: string;
  number: string;
  title: string;
  mood: string;
  duration: string;
  description: string;
  recommendedFor: string;
  audioUrl: string;
}

export interface SiteConfig {
  brandName: string;
  brandTagline: string;
  establishedYear: number;
  whatsappDigits: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  deliveryTurnaround: string;
}
