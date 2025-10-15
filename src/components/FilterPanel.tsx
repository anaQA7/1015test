'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { X, SlidersHorizontal } from 'lucide-react';
import { propertyTypes, amenityOptions } from '@/data/properties';
import { SearchFilters } from '@/types/property';

interface FilterPanelProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FilterPanel({ 
  filters, 
  onFiltersChange, 
  isOpen, 
  onToggle 
}: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handlePriceChange = (value: number[]) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: [value[0], value[1]]
    }));
  };

  const handlePropertyTypeChange = (type: string, checked: boolean) => {
    setLocalFilters(prev => ({
      ...prev,
      propertyType: checked 
        ? [...prev.propertyType, type]
        : prev.propertyType.filter(t => t !== type)
    }));
  };

  const handleAmenityChange = (amenity: string, checked: boolean) => {
    setLocalFilters(prev => ({
      ...prev,
      amenities: checked 
        ? [...prev.amenities, amenity]
        : prev.amenities.filter(a => a !== amenity)
    }));
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
    onToggle();
  };

  const clearFilters = () => {
    const clearedFilters: SearchFilters = {
      location: '',
      checkIn: null,
      checkOut: null,
      guests: 1,
      priceRange: [0, 1000],
      propertyType: [],
      amenities: []
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        variant="outline"
        className="fixed top-4 right-4 z-50 bg-white shadow-lg"
      >
        <SlidersHorizontal className="h-4 w-4 mr-2" />
        Filters
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={onToggle}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="font-semibold mb-4">Price Range</h3>
            <div className="px-2">
              <Slider
                value={localFilters.priceRange}
                onValueChange={handlePriceChange}
                max={1000}
                min={0}
                step={10}
                className="mb-4"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>${localFilters.priceRange[0]}</span>
                <span>${localFilters.priceRange[1]}+</span>
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div>
            <h3 className="font-semibold mb-4">Property Type</h3>
            <div className="grid grid-cols-2 gap-3">
              {propertyTypes.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox
                    id={type}
                    checked={localFilters.propertyType.includes(type)}
                    onCheckedChange={(checked) => 
                      handlePropertyTypeChange(type, checked as boolean)
                    }
                  />
                  <label htmlFor={type} className="text-sm font-medium">
                    {type}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-semibold mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {amenityOptions.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={localFilters.amenities.includes(amenity)}
                    onCheckedChange={(checked) => 
                      handleAmenityChange(amenity, checked as boolean)
                    }
                  />
                  <label htmlFor={amenity} className="text-sm font-medium">
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Active Filters */}
          {(localFilters.propertyType.length > 0 || localFilters.amenities.length > 0) && (
            <div>
              <h3 className="font-semibold mb-4">Active Filters</h3>
              <div className="flex flex-wrap gap-2">
                {localFilters.propertyType.map((type) => (
                  <Badge key={type} variant="secondary" className="cursor-pointer">
                    {type}
                    <X 
                      className="h-3 w-3 ml-1" 
                      onClick={() => handlePropertyTypeChange(type, false)}
                    />
                  </Badge>
                ))}
                {localFilters.amenities.map((amenity) => (
                  <Badge key={amenity} variant="secondary" className="cursor-pointer">
                    {amenity}
                    <X 
                      className="h-3 w-3 ml-1" 
                      onClick={() => handleAmenityChange(amenity, false)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <Button variant="outline" onClick={clearFilters} className="flex-1">
              Clear All
            </Button>
            <Button onClick={applyFilters} className="flex-1">
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}