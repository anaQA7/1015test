'use client';

import { useState, useMemo } from 'react';
import { Property, SearchFilters } from '@/types/property';
import { mockProperties } from '@/data/properties';
import SearchBar from '@/components/SearchBar';
import PropertyGrid from '@/components/PropertyGrid';
import FilterPanel from '@/components/FilterPanel';
import InteractiveMap from '@/components/InteractiveMap';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Map, Grid3X3, Heart, User } from 'lucide-react';

export default function HomePage() {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    checkIn: null,
    checkOut: null,
    guests: 1,
    priceRange: [0, 1000],
    propertyType: [],
    amenities: []
  });
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeView, setActiveView] = useState<'grid' | 'map'>('grid');

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter(property => {
      // Location filter
      if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Price filter
      if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
        return false;
      }

      // Property type filter
      if (filters.propertyType.length > 0 && !filters.propertyType.includes(property.type)) {
        return false;
      }

      // Amenities filter
      if (filters.amenities.length > 0) {
        const hasAllAmenities = filters.amenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      // Guest capacity filter
      if (property.guests < filters.guests) {
        return false;
      }

      return true;
    });
  }, [filters]);

  const handleSearch = (searchData: {
    location: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => {
    setFilters(prev => ({
      ...prev,
      location: searchData.location,
      checkIn: searchData.checkIn ? new Date(searchData.checkIn) : null,
      checkOut: searchData.checkOut ? new Date(searchData.checkOut) : null,
      guests: searchData.guests
    }));
  };

  const handleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    // In a real app, this would navigate to a property detail page
    console.log('Selected property:', property);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-primary">Staybnb</h1>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Stays
              </Button>
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Experiences
              </Button>
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Online Experiences
              </Button>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-700">
                Become a Host
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="bg-gradient-to-br from-pink-50 to-red-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find your next adventure
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover unique places to stay around the world, from cozy cabins to luxury villas
            </p>
          </div>
          
          <SearchBar onSearch={handleSearch} />
        </div>
      </section>

      {/* View Toggle & Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {filteredProperties.length} stays found
            </h3>
            {filters.location && (
              <span className="text-gray-600">in {filters.location}</span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <Tabs value={activeView} onValueChange={(value) => setActiveView(value as 'grid' | 'map')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="grid" className="flex items-center gap-2">
                  <Grid3X3 className="h-4 w-4" />
                  Grid
                </TabsTrigger>
                <TabsTrigger value="map" className="flex items-center gap-2">
                  <Map className="h-4 w-4" />
                  Map
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Content */}
        <Tabs value={activeView} className="w-full">
          <TabsContent value="grid" className="mt-0">
            <PropertyGrid
              properties={filteredProperties}
              onPropertySelect={handlePropertySelect}
              onFavorite={handleFavorite}
            />
          </TabsContent>
          
          <TabsContent value="map" className="mt-0">
            <div className="space-y-6">
              <InteractiveMap
                properties={filteredProperties}
                onPropertySelect={handlePropertySelect}
                selectedProperty={selectedProperty}
              />
              
              {/* Selected Property Details */}
              {selectedProperty && (
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="flex gap-6">
                    <img
                      src={selectedProperty.images[0]}
                      alt={selectedProperty.title}
                      className="w-32 h-32 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {selectedProperty.title}
                      </h3>
                      <p className="text-gray-600 mb-2">{selectedProperty.location}</p>
                      <p className="text-gray-700 mb-4">{selectedProperty.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-semibold">
                          ${selectedProperty.price} / night
                        </div>
                        <Button>View Details</Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Filter Panel */}
      <FilterPanel
        filters={filters}
        onFiltersChange={setFilters}
        isOpen={isFilterOpen}
        onToggle={() => setIsFilterOpen(!isFilterOpen)}
      />
    </div>
  );
}