export interface NearbyLocation {
  icon: 'train' | 'graduationCap' | 'wheat' | 'umbrella' | 'plane' | 'bus' | 'building' | 'navigation';
  value: string;
  label: string;
  highlight: boolean;
}

export interface PhoneContact {
  id: string;
  label?: string | null;
  display?: string | null;
  tel?: string | null;
  whatsappNumber?: string | null;
  isPrimary?: boolean;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'twitter' | 'youtube';
  url: string | null;
  label?: string | null;
}

export interface FeatureFlags {
  /** Global toggle for all WhatsApp enquiry CTAs & floating WhatsApp button */
  enableWhatsAppEnquiry: boolean;
  /** Controls Google rating badge & stars visibility when googleRating is non-null */
  showGoogleRating: boolean;
  /** Controls room tariff display (null tariffs automatically show fallback text) */
  showRoomPrices: boolean;
  /** Controls dining menu price column visibility */
  showDiningPrices: boolean;
  /** Controls banquet hall starting price display */
  showHallPrices: boolean;
  /** When true, PageLoader plays once per browser session via sessionStorage */
  showLoaderOncePerSession: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  estdYear: string;
  estdLabel: string;
  pureVegLabel: string;
  address: string;
  email?: string | null;
  checkInTime?: string | null;
  checkOutTime?: string | null;
  parkingNote?: string | null;
  phones: PhoneContact[];
  features: FeatureFlags;
  googleRating: number | null;
  googleReviewCount?: number | null;
  googleReviewUrl: string | null;
  googleProfileUrl: string | null;
  googleMapsUrl: string | null;
  mapCoordinates: {
    lat: number;
    lng: number;
  } | null;
  socials: SocialLink[];
  nearbyLocations: {
    sectionLabel: { index: string; label: string };
    heading: string;
    description: string;
    locations: NearbyLocation[];
  };
  loader: {
    eyebrow: string;
    words: [string, string];
    estdStamp: string;
    tagline: string;
  };
  header: {
    whatsappCtaText: string;
    whatsappModalTitle: string;
    whatsappMessage: string;
    mobileMenuTitle: string;
    homeAriaLabel: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    contactTitle: string;
    enquiryTitle: string;
    enquiryDescription: string;
    whatsappButtonText: string;
    whatsappModalTitle: string;
    whatsappMessage: string;
    callFallbackText: string;
    copyrightSuffix: string;
    locationLabel: string;
    legalLinks: { label: string; href: string }[];
  };
  floatingActions: {
    whatsappAriaLabel: string;
    whatsappMessage: string;
    whatsappModalTitle: string;
    reviewAriaLabel: string;
    reviewTitle: string;
    reviewDescription: string;
    reviewButtonText: string;
    reviewUnavailableText: string;
  };
}
