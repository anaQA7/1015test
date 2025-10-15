'use client';

import { Property } from '@/types/property';
import { useState } from 'react';

interface InteractiveMapProps {
  properties: Property[];
  onPropertySelect?: (property: Property) => void;
  selectedProperty?: Property | null;
}

export default function InteractiveMap({ 
  properties, 
  onPropertySelect, 
  selectedProperty 
}: InteractiveMapProps) {
  const [hoveredProperty, setHoveredProperty] = useState<string | null>(null);

  // Mock map implementation - in a real app, you'd use Google Maps, Mapbox, etc.
  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* Mock map paths */}
            <path
              d="M50 50 Q100 30 150 50 T250 70 Q300 80 350 60"
              stroke="#3b82f6"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
            <path
              d="M30 100 Q80 120 130 100 T230 110 Q280 120 330 100"
              stroke="#10b981"
              strokeWidth="2"
              fill="none"
              opacity="0.3"
            />
          </svg>
        </div>
      </div>

      {/* Property Pins */}
      {properties.map((property, index) => {
        const x = 50 + (index * 50) % 300;
        const y = 80 + (index * 30) % 140;
        const isSelected = selectedProperty?.id === property.id;
        const isHovered = hoveredProperty === property.id;

        return (
          <div
            key={property.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
              isSelected || isHovered ? 'scale-110 z-20' : 'z-10'
            }`}
            style={{ left: `${x}px`, top: `${y}px` }}
            onClick={() => onPropertySelect?.(property)}
            onMouseEnter={() => setHoveredProperty(property.id)}
            onMouseLeave={() => setHoveredProperty(null)}
          >
            {/* Pin */}
            <div
              className={`relative bg-white rounded-full px-3 py-1 shadow-lg border-2 transition-colors ${
                isSelected
                  ? 'border-primary bg-primary text-white'
                  : isHovered
                  ? 'border-primary bg-white text-primary'
                  : 'border-gray-300 bg-white text-gray-900'
              }`}
            >
              <span className="text-sm font-semibold">${property.price}</span>
              
              {/* Pin pointer */}
              <div
                className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${
                  isSelected
                    ? 'border-t-primary'
                    : 'border-t-white'
                }`}
              />
            </div>

            {/* Hover Card */}
            {isHovered && !isSelected && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-white rounded-lg shadow-xl border p-3 z-30">
                <div className="flex gap-3">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 truncate">
                      {property.title}
                    </h4>
                    <p className="text-xs text-gray-600 truncate">
                      {property.location}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs font-medium">{property.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
        <button className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs">
        <div className="font-semibold mb-1">Map Legend</div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span>Selected Property</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-white border-2 border-gray-300 rounded-full"></div>
          <span>Available Properties</span>
        </div>
      </div>
    </div>
  );
}