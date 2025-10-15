export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  type: string;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    superhost: boolean;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  priceRange: [number, number];
  propertyType: string[];
  amenities: string[];
}