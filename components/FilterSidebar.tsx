import React, { useState, useEffect } from 'react';
import { SearchFilters } from '@/types';
import { 
  FiX, 
  FiDollarSign, 
  FiStar, 
  FiHome, 
  FiCheck, 
  FiChevronDown, 
  FiChevronUp,
  FiWind,
  FiWifi,
  FiCoffee,
  FiTv,
  FiUmbrella,
  FiTruck,
  FiThermometer,
  FiUsers
} from 'react-icons/fi';
import { 
  MdLocalLaundryService, 
  MdPets, 
  MdPool, 
  MdAcUnit, 
  MdKitchen,
  MdBalcony,
  MdFireplace,
  MdHotTub
} from 'react-icons/md';
import { TbBed, TbBarbell } from 'react-icons/tb';
import { GiBarbecue, GiFireplace } from 'react-icons/gi';
import { SlSizeFullscreen } from 'react-icons/sl';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
}) => {
  const [localFilters, setLocalFilters] = useState<SearchFilters>(filters);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    price: true,
    rating: true,
    bedrooms: true,
    beds: true,
    propertyType: true,
    amenities: true,
    moreFilters: false,
  });

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleApply = () => {
    onFilterChange(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      location: filters.location,
      checkIn: filters.checkIn,
      checkOut: filters.checkOut,
      adults: filters.adults,
      children: filters.children,
      infants: 0,
      pets: 0,
      minPrice: 0,
      maxPrice: 1000,
      propertyTypes: [],
      amenities: [],
      bedrooms: 0,
      beds: 0,
      rating: 0,
      superhost: false,
      instantBook: false,
    };
    setLocalFilters(resetFilters);
  };

  const propertyTypes = [
    { id: 'house', label: 'House', icon: FiHome },
    { id: 'apartment', label: 'Apartment', icon: FiHome },
    { id: 'condo', label: 'Condo', icon: SlSizeFullscreen },
    { id: 'villa', label: 'Villa', icon: FiHome },
    { id: 'cabin', label: 'Cabin', icon: GiFireplace },
    { id: 'bungalow', label: 'Bungalow', icon: FiHome },
    { id: 'loft', label: 'Loft', icon: SlSizeFullscreen },
    { id: 'townhouse', label: 'Townhouse', icon: FiHome },
    { id: 'guesthouse', label: 'Guesthouse', icon: FiHome },
    { id: 'cottage', label: 'Cottage', icon: FiHome },
  ];

  const amenitiesList = [
    { id: 'wifi', label: 'WiFi', icon: FiWifi },
    { id: 'kitchen', label: 'Kitchen', icon: MdKitchen },
    { id: 'washer', label: 'Washer', icon: MdLocalLaundryService },
    { id: 'dryer', label: 'Dryer', icon: MdLocalLaundryService },
    { id: 'ac', label: 'Air Conditioning', icon: MdAcUnit },
    { id: 'heating', label: 'Heating', icon: FiThermometer },
    { id: 'tv', label: 'TV', icon: FiTv },
    { id: 'pool', label: 'Pool', icon: MdPool },
    { id: 'hot_tub', label: 'Hot Tub', icon: MdHotTub },
    { id: 'bbq', label: 'BBQ Grill', icon: GiBarbecue },
    { id: 'gym', label: 'Gym', icon: TbBarbell },
    { id: 'parking', label: 'Free Parking', icon: FiTruck },
    { id: 'breakfast', label: 'Breakfast', icon: FiCoffee },
    { id: 'pets', label: 'Pets Allowed', icon: MdPets },
    { id: 'balcony', label: 'Balcony', icon: MdBalcony },
    { id: 'fireplace', label: 'Fireplace', icon: MdFireplace },
  ];

  const bedOptions = [1, 2, 3, 4, 5, 6, 7, 8];
  const bedroomOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  const ratingOptions = [
    { value: 4.5, label: '4.5+' },
    { value: 4.0, label: '4.0+' },
    { value: 3.5, label: '3.5+' },
    { value: 3.0, label: '3.0+' },
  ];

  const updatePriceRange = (min: number, max: number) => {
    setLocalFilters(prev => ({
      ...prev,
      minPrice: min,
      maxPrice: max,
    }));
  };

  const updatePropertyTypes = (type: string) => {
    const types = localFilters.propertyTypes.includes(type)
      ? localFilters.propertyTypes.filter(t => t !== type)
      : [...localFilters.propertyTypes, type];
    setLocalFilters(prev => ({ ...prev, propertyTypes: types }));
  };

  const updateAmenities = (amenity: string) => {
    const amenities = localFilters.amenities.includes(amenity)
      ? localFilters.amenities.filter(a => a !== amenity)
      : [...localFilters.amenities, amenity];
    setLocalFilters(prev => ({ ...prev, amenities }));
  };

  const updateBedrooms = (count: number) => {
    setLocalFilters(prev => ({ 
      ...prev, 
      bedrooms: prev.bedrooms === count ? 0 : count 
    }));
  };

  const updateBeds = (count: number) => {
    setLocalFilters(prev => ({ 
      ...prev, 
      beds: prev.beds === count ? 0 : count 
    }));
  };

  const updateRating = (rating: number) => {
    setLocalFilters(prev => ({ 
      ...prev, 
      rating: prev.rating === rating ? 0 : rating 
    }));
  };

  const formatPrice = (price: number) => {
    return `$${price}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/50 transition-opacity duration-300"
        onClick={onClose}
      />
      
      <div className="absolute inset-y-0 right-0 flex max-w-full">
        <div className="relative w-screen max-w-md md:max-w-lg">
          <div className="h-full flex flex-col bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 className="text-xl font-semibold">Filters</h2>
                <p className="text-sm text-gray-600 mt-1">Refine your search results</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <FiX className="text-lg" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {/* Price Range */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('price')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <FiDollarSign className="mr-3 text-gray-600" />
                    <h3 className="font-semibold">Price range</h3>
                  </div>
                  {expandedSections.price ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.price && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Nightly price</span>
                      <span className="text-sm font-semibold">
                        {formatPrice(localFilters.minPrice)} - {formatPrice(localFilters.maxPrice)}
                      </span>
                    </div>
                    
                    <div className="relative pt-1">
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        step="10"
                        value={localFilters.minPrice}
                        onChange={(e) => updatePriceRange(parseInt(e.target.value), localFilters.maxPrice)}
                        className="absolute w-full h-2 bg-transparent pointer-events-none appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-rose-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:pointer-events-auto"
                      />
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        step="10"
                        value={localFilters.maxPrice}
                        onChange={(e) => updatePriceRange(localFilters.minPrice, parseInt(e.target.value))}
                        className="absolute w-full h-2 bg-transparent pointer-events-none appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-rose-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:pointer-events-auto"
                      />
                      <div className="h-2 bg-gray-200 rounded-full"></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="border rounded-lg p-3">
                        <label className="block text-xs font-semibold text-gray-800 mb-1">
                          Minimum
                        </label>
                        <div className="flex items-center">
                          <span className="text-gray-500 mr-1">$</span>
                          <input
                            type="number"
                            min="0"
                            max="1000"
                            value={localFilters.minPrice}
                            onChange={(e) => updatePriceRange(parseInt(e.target.value) || 0, localFilters.maxPrice)}
                            className="w-full text-lg font-semibold focus:outline-none"
                          />
                        </div>
                      </div>
                      <div className="border rounded-lg p-3">
                        <label className="block text-xs font-semibold text-gray-800 mb-1">
                          Maximum
                        </label>
                        <div className="flex items-center">
                          <span className="text-gray-500 mr-1">$</span>
                          <input
                            type="number"
                            min="0"
                            max="1000"
                            value={localFilters.maxPrice}
                            onChange={(e) => updatePriceRange(localFilters.minPrice, parseInt(e.target.value) || 1000)}
                            className="w-full text-lg font-semibold focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('rating')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <FiStar className="mr-3 text-gray-600" />
                    <h3 className="font-semibold">Guest rating</h3>
                  </div>
                  {expandedSections.rating ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.rating && (
                  <div className="grid grid-cols-2 gap-2">
                    {ratingOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => updateRating(option.value)}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          localFilters.rating === option.value
                            ? 'border-black bg-black text-white'
                            : 'border-gray-300 hover:border-gray-500'
                        }`}
                      >
                        <span>{option.label}</span>
                        <FiStar className={localFilters.rating === option.value ? 'text-yellow-300' : 'text-gray-300'} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Bedrooms */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('bedrooms')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <TbBed className="mr-3 text-gray-600 text-xl" />
                    <h3 className="font-semibold">Bedrooms</h3>
                  </div>
                  {expandedSections.bedrooms ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.bedrooms && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {bedroomOptions.map((count) => (
                        <button
                          key={count}
                          onClick={() => updateBedrooms(count)}
                          className={`flex-1 min-w-[60px] py-3 rounded-lg border text-center ${
                            localFilters.bedrooms === count
                              ? 'border-black bg-black text-white'
                              : 'border-gray-300 hover:border-gray-500'
                          }`}
                        >
                          {count === 0 ? 'Any' : count === 8 ? '8+' : count}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Beds */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('beds')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <TbBed className="mr-3 text-gray-600 text-xl" />
                    <h3 className="font-semibold">Beds</h3>
                  </div>
                  {expandedSections.beds ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.beds && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {bedOptions.map((count) => (
                        <button
                          key={count}
                          onClick={() => updateBeds(count)}
                          className={`flex-1 min-w-[60px] py-3 rounded-lg border text-center ${
                            localFilters.beds === count
                              ? 'border-black bg-black text-white'
                              : 'border-gray-300 hover:border-gray-500'
                          }`}
                        >
                          {count === 8 ? '8+' : count}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Property Type */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('propertyType')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <FiHome className="mr-3 text-gray-600" />
                    <h3 className="font-semibold">Property type</h3>
                  </div>
                  {expandedSections.propertyType ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.propertyType && (
                  <div className="grid grid-cols-2 gap-2">
                    {propertyTypes.map((type) => {
                      const Icon = type.icon;
                      const isSelected = localFilters.propertyTypes.includes(type.id);
                      return (
                        <button
                          key={type.id}
                          onClick={() => updatePropertyTypes(type.id)}
                          className={`flex flex-col items-center p-3 rounded-lg border ${
                            isSelected
                              ? 'border-black bg-black text-white'
                              : 'border-gray-300 hover:border-gray-500'
                          }`}
                        >
                          <Icon className="text-lg mb-2" />
                          <span className="text-sm font-medium">{type.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Amenities */}
              <div className="mb-6 pb-6 border-b">
                <button
                  onClick={() => toggleSection('amenities')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <div className="flex items-center">
                    <FiCheck className="mr-3 text-gray-600" />
                    <h3 className="font-semibold">Amenities</h3>
                  </div>
                  {expandedSections.amenities ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.amenities && (
                  <div className="grid grid-cols-2 gap-2">
                    {amenitiesList.map((amenity) => {
                      const Icon = amenity.icon;
                      const isSelected = localFilters.amenities.includes(amenity.id);
                      return (
                        <button
                          key={amenity.id}
                          onClick={() => updateAmenities(amenity.id)}
                          className={`flex items-center p-3 rounded-lg border ${
                            isSelected
                              ? 'border-black'
                              : 'border-gray-300 hover:border-gray-500'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                            isSelected ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'
                          }`}>
                            <Icon className="text-lg" />
                          </div>
                          <span className="text-sm font-medium">{amenity.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* More Filters */}
              <div className="mb-6">
                <button
                  onClick={() => toggleSection('moreFilters')}
                  className="flex items-center justify-between w-full mb-4"
                >
                  <h3 className="font-semibold">More filters</h3>
                  {expandedSections.moreFilters ? <FiChevronUp /> : <FiChevronDown />}
                </button>
                
                {expandedSections.moreFilters && (
                  <div className="space-y-4">
                    {/* Superhost */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FiStar className="mr-3 text-gray-600" />
                        <div>
                          <div className="font-medium">Superhost</div>
                          <div className="text-sm text-gray-600">Stay with recognized hosts</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setLocalFilters(prev => ({ 
                          ...prev, 
                          superhost: !prev.superhost 
                        }))}
                        className={`w-12 h-6 rounded-full p-1 transition ${
                          localFilters.superhost ? 'bg-black' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`bg-white w-4 h-4 rounded-full transform transition ${
                          localFilters.superhost ? 'translate-x-6' : ''
                        }`} />
                      </button>
                    </div>

                    {/* Instant Book */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FiCheck className="mr-3 text-gray-600" />
                        <div>
                          <div className="font-medium">Instant Book</div>
                          <div className="text-sm text-gray-600">Book without waiting for approval</div>
                        </div>
                      </div>
                      <button
                        onClick={() => setLocalFilters(prev => ({ 
                          ...prev, 
                          instantBook: !prev.instantBook 
                        }))}
                        className={`w-12 h-6 rounded-full p-1 transition ${
                          localFilters.instantBook ? 'bg-black' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`bg-white w-4 h-4 rounded-full transform transition ${
                          localFilters.instantBook ? 'translate-x-6' : ''
                        }`} />
                      </button>
                    </div>

                    {/* Guests */}
                    <div>
                      <div className="flex items-center mb-3">
                        <FiUsers className="mr-3 text-gray-600" />
                        <div className="font-medium">Maximum guests</div>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        {[2, 4, 6, 8, 10].map((count) => (
                          <button
                            key={count}
                            onClick={() => setLocalFilters(prev => ({ 
                              ...prev, 
                              adults: count 
                            }))}
                            className={`px-4 py-2 rounded-lg border ${
                              localFilters.adults === count
                                ? 'border-black bg-black text-white'
                                : 'border-gray-300 hover:border-gray-500'
                            }`}
                          >
                            {count}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-3 text-gray-700 hover:text-gray-900 font-semibold"
                >
                  Clear all
                </button>
                <div className="text-right">
                  <div className="text-sm text-gray-600">Results will update</div>
                  <div className="font-semibold">{/* You can show result count here */}</div>
                </div>
              </div>
              <button
                onClick={handleApply}
                className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-4 rounded-lg hover:opacity-90 font-semibold text-lg transition"
              >
                Show places
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};