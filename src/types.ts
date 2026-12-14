export type SpaceTypeId =
  | 'photostudio'
  | 'beauty'
  | 'consultation'
  | 'medical'
  | 'coworking';

export interface Listing {
  id: string;
  title: string;
  shortTitle: string;
  type: SpaceTypeId;
  typeLabel: string;
  city: string;
  district: string;
  address: string;
  metroOrLandmark: string;
  walkMinutes: number;
  nearMetro: boolean;
  area: number;
  specs: string;
  pricePerHour: number;
  availableRange: string;
  availableHours: string[];
  daylight: boolean;
  proLight: boolean;
  wifi: boolean;
  verified: boolean;
  featured: boolean;
  image: string;
  gallery: string[];
  hostName: string;
  hostRole: string;
  rating: number;
  reviewsCount: number;
  description: string;
  amenities: string[];
}

export interface SearchFilters {
  types: SpaceTypeId[];
  priceMin: number;
  priceMax: number;
  city: string;
  district: string;
  locationQuery: string;
  nearMetroOnly: boolean;
  daylight: boolean;
  proLight: boolean;
  wifi: boolean;
  onlyFavorites: boolean;
  selectedDate: string;
  selectedTime: string;
}

export type SortOption = 'recommended' | 'price_asc' | 'price_desc';

export type AppPage = 'home' | 'catalog';
