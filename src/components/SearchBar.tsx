'use client';

import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

interface SearchBarProps {
  onSearch?: (searchData: {
    location: string;
    checkIn: string;
    checkOut: string;
    guests: number;
  }) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    onSearch?.({
      location,
      checkIn,
      checkOut,
      guests
    });
  };

  return (
    <div className="bg-white w-full max-w-4xl mx-auto rounded-full search-shadow p-2">
      <div className="flex flex-col md:flex-row items-center gap-2">
        {/* Location */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-full hover:bg-gray-50 transition-colors">
          <MapPin className="h-5 w-5 text-gray-400" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-gray-900 block">Where</label>
            <Input
              placeholder="Search destinations"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border-0 p-0 text-sm placeholder:text-gray-500 focus-visible:ring-0"
            />
          </div>
        </div>

        <div className="hidden md:block w-px h-8 bg-gray-300" />

        {/* Check In */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-full hover:bg-gray-50 transition-colors">
          <Calendar className="h-5 w-5 text-gray-400" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-gray-900 block">Check in</label>
            <Input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="border-0 p-0 text-sm focus-visible:ring-0"
            />
          </div>
        </div>

        <div className="hidden md:block w-px h-8 bg-gray-300" />

        {/* Check Out */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-full hover:bg-gray-50 transition-colors">
          <Calendar className="h-5 w-5 text-gray-400" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-gray-900 block">Check out</label>
            <Input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="border-0 p-0 text-sm focus-visible:ring-0"
            />
          </div>
        </div>

        <div className="hidden md:block w-px h-8 bg-gray-300" />

        {/* Guests */}
        <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-full hover:bg-gray-50 transition-colors">
          <Users className="h-5 w-5 text-gray-400" />
          <div className="flex-1">
            <label className="text-xs font-semibold text-gray-900 block">Who</label>
            <Input
              type="number"
              min="1"
              max="16"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
              placeholder="Add guests"
              className="border-0 p-0 text-sm placeholder:text-gray-500 focus-visible:ring-0"
            />
          </div>
        </div>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-3 h-auto"
        >
          <Search className="h-5 w-5" />
          <span className="hidden sm:inline ml-2">Search</span>
        </Button>
      </div>
    </div>
  );
}