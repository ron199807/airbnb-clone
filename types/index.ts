export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  images: string[];
  amenities: string[];
  previewAmenities: string[];
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
    verified?: boolean;
  };
  type: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  instantBook: boolean;
  superhost?: boolean;
  url?: string;
  bathrooms?: number;
  persons?: number;
}

export interface Review {
  id: string;
  reviewer: {
    name: string;
    avatar: string;
  };
  date: string;
  comment: string;
  rating: number;
}

export interface CalendarDay {
  date: string;
  available: boolean;
  price: number;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  infants: number;
  pets: number;
  minPrice: number;
  maxPrice: number;
  propertyTypes: string[];
  amenities: string[];
  bedrooms: number;
  beds: number;
  rating: number;
  superhost: boolean;
  instantBook: boolean;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message: string;
  pagination?: {
    currentPage: number;
    totalPages: number;
    totalResults: number;
  };
}