export interface HallSeatingSpec {
  style: string;
  capacity: number;
}

export interface HallOption {
  id: string;
  name: string;
  capacity: number;
  capacityLabel: string;
  areaSqFt?: number | null;
  priceStarting?: number | null;
  priceUnit?: string | null;
  priceFallbackText?: string | null;
  badge?: string | null;
  tagline: string;
  description: string;
  idealFor: string[];
  seatingLayouts?: HallSeatingSpec[] | null;
  amenities: string[];
  images: string[];
  whatsappEnquiryEnabled?: boolean | null;
  ctaMessage?: string | null;
}

export interface HallsData {
  summaryLabel: string;
  cateringNote: string;
  halls: HallOption[];
}
