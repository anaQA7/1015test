import { Property } from '@/types/property';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Stunning Ocean View Villa',
    location: 'Malibu, California',
    price: 450,
    rating: 4.9,
    reviewCount: 127,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80'
    ],
    type: 'Villa',
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Parking', 'Ocean View'],
    host: {
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
      superhost: true
    },
    coordinates: { lat: 34.0259, lng: -118.7798 },
    description: 'Experience luxury living in this stunning oceanfront villa with panoramic views of the Pacific Ocean.',
    bedrooms: 4,
    bathrooms: 3,
    guests: 8
  },
  {
    id: '2',
    title: 'Cozy Mountain Cabin',
    location: 'Aspen, Colorado',
    price: 280,
    rating: 4.8,
    reviewCount: 89,
    images: [
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80'
    ],
    type: 'Cabin',
    amenities: ['WiFi', 'Fireplace', 'Kitchen', 'Parking', 'Mountain View'],
    host: {
      name: 'Mike Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
      superhost: false
    },
    coordinates: { lat: 39.1911, lng: -106.8175 },
    description: 'Escape to this charming mountain cabin surrounded by pristine wilderness and breathtaking views.',
    bedrooms: 2,
    bathrooms: 1,
    guests: 4
  },
  {
    id: '3',
    title: 'Modern Downtown Loft',
    location: 'New York, NY',
    price: 320,
    rating: 4.7,
    reviewCount: 203,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80'
    ],
    type: 'Loft',
    amenities: ['WiFi', 'Kitchen', 'Gym', 'Rooftop Access', 'City View'],
    host: {
      name: 'Emma Rodriguez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma',
      superhost: true
    },
    coordinates: { lat: 40.7589, lng: -73.9851 },
    description: 'Stylish loft in the heart of Manhattan with modern amenities and stunning city views.',
    bedrooms: 1,
    bathrooms: 1,
    guests: 2
  },
  {
    id: '4',
    title: 'Beachfront Paradise',
    location: 'Miami Beach, Florida',
    price: 380,
    rating: 4.9,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80'
    ],
    type: 'Apartment',
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Beach Access', 'Balcony'],
    host: {
      name: 'Carlos Martinez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=carlos',
      superhost: true
    },
    coordinates: { lat: 25.7907, lng: -80.1300 },
    description: 'Wake up to ocean waves in this luxurious beachfront apartment with direct beach access.',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6
  },
  {
    id: '5',
    title: 'Historic Brownstone',
    location: 'Boston, Massachusetts',
    price: 250,
    rating: 4.6,
    reviewCount: 74,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'
    ],
    type: 'House',
    amenities: ['WiFi', 'Kitchen', 'Parking', 'Garden', 'Historic Charm'],
    host: {
      name: 'Jennifer Walsh',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jennifer',
      superhost: false
    },
    coordinates: { lat: 42.3601, lng: -71.0589 },
    description: 'Experience Boston\'s rich history in this beautifully restored Victorian brownstone.',
    bedrooms: 3,
    bathrooms: 2,
    guests: 6
  },
  {
    id: '6',
    title: 'Desert Oasis Retreat',
    location: 'Scottsdale, Arizona',
    price: 340,
    rating: 4.8,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80'
    ],
    type: 'Villa',
    amenities: ['WiFi', 'Pool', 'Kitchen', 'Spa', 'Desert View'],
    host: {
      name: 'David Kim',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
      superhost: true
    },
    coordinates: { lat: 33.4942, lng: -111.9261 },
    description: 'Relax in this modern desert retreat with stunning mountain views and luxury amenities.',
    bedrooms: 2,
    bathrooms: 2,
    guests: 4
  }
];

export const propertyTypes = [
  'House',
  'Apartment',
  'Villa',
  'Cabin',
  'Loft',
  'Condo'
];

export const amenityOptions = [
  'WiFi',
  'Kitchen',
  'Pool',
  'Parking',
  'Gym',
  'Fireplace',
  'Balcony',
  'Garden',
  'Beach Access',
  'Mountain View',
  'Ocean View',
  'City View',
  'Rooftop Access',
  'Spa',
  'Historic Charm'
];