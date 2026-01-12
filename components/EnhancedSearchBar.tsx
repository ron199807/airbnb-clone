import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { FiSearch, FiCalendar, FiUsers } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
// @ts-ignore: allow importing CSS without type declarations
import "react-datepicker/dist/react-datepicker.css";

export const EnhancedSearchBar: React.FC = () => {
  const router = useRouter();
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (location.trim()) params.append('location', location);
    if (checkIn) params.append('checkin', checkIn.toISOString().split('T')[0]);
    if (checkOut) params.append('checkout', checkOut.toISOString().split('T')[0]);
    params.append('adults', guests.adults.toString());
    params.append('children', guests.children.toString());
    
    router.push(`/search?${params.toString()}`);
  };

  const updateGuests = (type: 'adults' | 'children' | 'infants', value: number) => {
    setGuests(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + value)
    }));
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-lg p-2 md:p-1"
    >
      {/* Location */}
      <div className="flex-1 w-full md:w-auto">
        <div className="px-6 py-3 md:py-0">
          <label className="block text-xs font-semibold text-gray-800 mb-1">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Where are you going?"
            className="w-full text-sm focus:outline-none placeholder-gray-400"
          />
        </div>
      </div>

      {/* Check-in */}
      <div className="border-l px-6 py-3 md:py-0">
        <label className="block text-xs font-semibold text-gray-800 mb-1">
          Check in
        </label>
        <div className="flex items-center">
          <FiCalendar className="text-gray-400 mr-2" />
          <DatePicker
            selected={checkIn}
            onChange={(date: Date | null) => setCheckIn(date)}
            placeholderText="Add dates"
            className="text-sm focus:outline-none cursor-pointer"
            minDate={new Date()}
          />
        </div>
      </div>

      {/* Check-out */}
      <div className="border-l px-6 py-3 md:py-0">
        <label className="block text-xs font-semibold text-gray-800 mb-1">
          Check out
        </label>
        <div className="flex items-center">
          <FiCalendar className="text-gray-400 mr-2" />
          <DatePicker
            selected={checkOut}
            onChange={(date: Date | null) => setCheckOut(date)}
            placeholderText="Add dates"
            className="text-sm focus:outline-none cursor-pointer"
            minDate={checkIn || new Date()}
          />
        </div>
      </div>

      {/* Guests */}
      <div className="border-l px-6 py-3 md:py-0 relative">
        <label className="block text-xs font-semibold text-gray-800 mb-1">
          Guests
        </label>
        <div className="flex items-center cursor-pointer" onClick={() => setShowGuestPicker(!showGuestPicker)}>
          <FiUsers className="text-gray-400 mr-2" />
          <span className="text-sm">
            {guests.adults + guests.children} guest{guests.adults + guests.children !== 1 ? 's' : ''}
            {guests.infants > 0 && `, ${guests.infants} infant${guests.infants !== 1 ? 's' : ''}`}
          </span>
        </div>

        {showGuestPicker && (
          <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-xl border p-6 w-64 z-50">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Adults</div>
                  <div className="text-sm text-gray-500">Age 13+</div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('adults', -1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                    disabled={guests.adults <= 1}
                  >
                    −
                  </button>
                  <span>{guests.adults}</span>
                  <button
                    type="button"
                    onClick={() => updateGuests('adults', 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Children</div>
                  <div className="text-sm text-gray-500">Ages 2-12</div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('children', -1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                    disabled={guests.children <= 0}
                  >
                    −
                  </button>
                  <span>{guests.children}</span>
                  <button
                    type="button"
                    onClick={() => updateGuests('children', 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold">Infants</div>
                  <div className="text-sm text-gray-500">Under 2</div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('infants', -1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                    disabled={guests.infants <= 0}
                  >
                    −
                  </button>
                  <span>{guests.infants}</span>
                  <button
                    type="button"
                    onClick={() => updateGuests('infants', 1)}
                    className="w-8 h-8 rounded-full border flex items-center justify-center hover:border-gray-500"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="bg-rose-500 text-white p-3 rounded-xl m-1 hover:bg-rose-600 transition flex items-center"
      >
        <FiSearch className="text-lg" />
        <span className="ml-2 font-semibold hidden md:inline">Search</span>
      </button>
    </form>
  );
};