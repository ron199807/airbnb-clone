import React, { useEffect, useState } from 'react';
import { Property } from '@/types';
import { FiMapPin, FiX } from 'react-icons/fi';

interface MapViewProps {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
}

export const MapView: React.FC<MapViewProps> = ({ properties, onPropertySelect }) => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // This is a simplified static map for demonstration

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    onPropertySelect(property);
  };

  return (
    <div className={`relative ${isFullScreen ? 'fixed inset-0 z-50' : 'h-96 md:h-[500px]'} bg-gray-100 rounded-xl overflow-hidden`}>
      {/* Map Container */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        {/* Mock Map - In production, integrate with Google Maps */}
        <div className="relative w-full h-full">
          {/* Simulated property markers */}
          {properties.map((property, index) => {
            // Generate random positions for demo
            const left = 20 + (index * 15) % 70;
            const top = 20 + (index * 25) % 70;
            
            return (
              <button
                key={property.id}
                onClick={() => handlePropertyClick(property)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <div className="relative">
                  <div className="w-8 h-8 bg-white rounded-full border-2 border-rose-500 flex items-center justify-center shadow-lg group-hover:scale-125 transition">
                    <FiMapPin className="text-rose-500" />
                  </div>
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    ${property.price} night
                  </div>
                </div>
              </button>
            );
          })}

          {/* Map controls */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="bg-white p-2 rounded-lg shadow hover:shadow-md transition"
            >
              {isFullScreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
            {isFullScreen && (
              <button
                onClick={() => setIsFullScreen(false)}
                className="bg-white p-2 rounded-lg shadow hover:shadow-md transition"
              >
                <FiX />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Selected Property Card */}
      {selectedProperty && (
        <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-xl p-4 max-w-xs">
          <div className="flex items-start space-x-3">
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={selectedProperty.images[0]}
                alt={selectedProperty.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm line-clamp-1">
                {selectedProperty.title}
              </h3>
              <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                {selectedProperty.location}
              </p>
              <div className="flex items-center mt-2">
                <div className="flex items-center text-xs">
                  <span className="font-semibold">${selectedProperty.price}</span>
                  <span className="text-gray-500 ml-1">night</span>
                </div>
                <div className="ml-3 flex items-center text-xs">
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1">{selectedProperty.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};