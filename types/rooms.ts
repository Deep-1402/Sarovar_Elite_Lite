export type RoomCategoryId = 'Deluxe' | 'Elite' | 'Executive' | 'Junior Suite';

export interface RoomCategoryMeta {
  id: RoomCategoryId;
  title: string;
  badgeText: string;
  subtitle: string;
}

export interface RoomOption {
  id: string;
  category: RoomCategoryId;
  name: string;
  roomCount?: number | null;
  pricePerNight?: number | null;
  priceUnit?: string | null;
  priceFallbackText?: string | null;
  maxGuests?: number | null;
  beds?: number | null;
  bedType?: string | null;
  sizeSqFt?: number | null;
  tagline?: string | null;
  description: string;
  amenities: string[];
  images: string[];
  whatsappEnquiryEnabled?: boolean | null;
  ctaMessage?: string | null;
}

export interface RoomsData {
  totalRooms: number;
  summaryLabel: string;
  guestsLabel: string;
  guestLabel: string;
  bedsLabel: string;
  bedLabel: string;
  roomsUnitLabel: string;
  categories: RoomCategoryMeta[];
  rooms: RoomOption[];
}
