
export enum MediaType {
  VIDEO = 'video',
  AUDIO = 'audio',
  LIVE = 'live'
}

export interface MediaItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  type: MediaType;
  category: string;
  duration?: string;
  tag?: string;
}

export interface Section {
  title: string;
  items: MediaItem[];
}
