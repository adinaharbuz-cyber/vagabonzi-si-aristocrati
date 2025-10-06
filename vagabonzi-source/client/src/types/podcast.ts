export interface Episode {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  duration: string;
  episodeNumber: number;
}

export interface Testimonial {
  id: number;
  text: string;
  name: string;
  since: string;
  initials: string;
  colorClass: string;
}

export interface Newsletter {
  email: string;
  name?: string;
  pets?: string;
  consent: boolean;
}

export interface Contact {
  name: string;
  email: string;
  subject: string;
  message: string;
}
