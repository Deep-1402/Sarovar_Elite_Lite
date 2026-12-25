export interface DishItem {
  id: string;
  name: string;
  quantity?: string | null;
  price?: number | null;
  isVeg: boolean;
  isCustomisable?: boolean;
  isChefSpecial?: boolean;
  image?: string | null;
  description?: string | null;
}

export interface DishSubcategory {
  id: string;
  name: string;
  note?: string | null;
  items: DishItem[];
}

export interface CuisineCategory {
  id: string;
  name: string;
  description?: string | null;
  items?: DishItem[];
  subcategories?: DishSubcategory[];
}

export interface CulinarySpotlight {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  categoryId?: string | null;
  image: string;
  isPortrait?: boolean;
}

export interface MocktailHighlight {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  isPortrait?: boolean;
}

export interface MocktailShowcase {
  sectionLabel: { index: string; label: string };
  heading: string;
  description: string;
  badge: string;
  note?: string | null;
  ctaText: string;
  whatsappMessage?: string | null;
  highlights: MocktailHighlight[];
}

export interface DiningData {
  restaurantName: string;
  isPureVeg: boolean;
  pureVegLabel: string;
  timings?: string | null;
  customisableBadgeText: string;
  spotlights: CulinarySpotlight[];
  mocktailCounter: MocktailShowcase;
  categories: CuisineCategory[];
}
