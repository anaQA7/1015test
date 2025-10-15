'use client';

import { Property } from '@/types/property';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  onPropertySelect?: (property: Property) => void;
  onFavorite?: (propertyId: string) => void;
}

export default function PropertyGrid({ 
  properties, 
  onPropertySelect, 
  onFavorite 
}: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-12 bg-white">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or browse all available properties.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
        {properties.map((property) => (
          <div key={property.id} className="group">
            <PropertyCard
              property={property}
              onSelect={onPropertySelect}
              onFavorite={onFavorite}
            />
          </div>
        ))}
      </div>
    </div>
  );
}