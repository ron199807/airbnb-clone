import React from 'react';
import { SearchFilters } from '@/types';
import { FiX } from 'react-icons/fi';

interface ActiveFiltersProps {
  filters: SearchFilters;
  onRemoveFilter: (filterType: string, value?: any) => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({ filters, onRemoveFilter }) => {
  type ActiveFilter = {
    type: string;
    label: string;
    value?: any;
  };

  const getActiveFilters = (): ActiveFilter[] => {
    const activeFilters: ActiveFilter[] = [];

    // Price range
    if (filters.minPrice > 0 || filters.maxPrice < 1000) {
      activeFilters.push({
        type: 'price',
        label: `$${filters.minPrice} - $${filters.maxPrice}`,
      });
    }

    // Rating
    if (filters.rating > 0) {
      activeFilters.push({
        type: 'rating',
        label: `${filters.rating}+ stars`,
      });
    }

    // Bedrooms
    if (filters.bedrooms > 0) {
      activeFilters.push({
        type: 'bedrooms',
        label: `${filters.bedrooms} ${filters.bedrooms === 1 ? 'bedroom' : 'bedrooms'}`,
      });
    }

    // Beds
    if (filters.beds > 0) {
      activeFilters.push({
        type: 'beds',
        label: `${filters.beds} ${filters.beds === 1 ? 'bed' : 'beds'}`,
      });
    }

    // Property types
    filters.propertyTypes.forEach(type => {
      activeFilters.push({
        type: 'propertyType',
        value: type,
        label: type.charAt(0).toUpperCase() + type.slice(1),
      });
    });

    // Amenities (show only first 3)
    filters.amenities.slice(0, 3).forEach(amenity => {
      activeFilters.push({
        type: 'amenities',
        value: amenity,
        label: amenity.split('_').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' '),
      });
    });

    // Superhost
    if (filters.superhost) {
      activeFilters.push({
        type: 'superhost',
        label: 'Superhost',
      });
    }

    // Instant Book
    if (filters.instantBook) {
      activeFilters.push({
        type: 'instantBook',
        label: 'Instant Book',
      });
    }

    return activeFilters;
  };

  const activeFilters = getActiveFilters();

  if (activeFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {activeFilters.map((filter, index) => (
        <div
          key={index}
          className="flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-sm"
        >
          <span>{filter.label}</span>
          <button
            onClick={() => onRemoveFilter(filter.type, filter.value)}
            className="ml-2 hover:text-gray-600"
          >
            <FiX className="text-xs" />
          </button>
        </div>
      ))}
      {filters.amenities.length > 3 && (
        <div className="flex items-center bg-gray-100 text-gray-800 px-3 py-1.5 rounded-full text-sm">
          <span>+{filters.amenities.length - 3} more</span>
        </div>
      )}
    </div>
  );
};