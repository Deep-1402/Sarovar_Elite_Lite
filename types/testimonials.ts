export interface Testimonial {
  id: string;
  authorName: string;
  authorLocation?: string | null;
  stayContext?: string | null;
  authorPhotoUrl?: string | null;
  rating: number | null;
  text: string;
  date?: string | null;
  source: 'google' | 'guest' | 'editorial';
  isSample?: boolean;
}

export interface GuestPromisePillar {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialsData {
  statusNotice?: string | null;
  pillars: GuestPromisePillar[];
  reviews: Testimonial[];
}
