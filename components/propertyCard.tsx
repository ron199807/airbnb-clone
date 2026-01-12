import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { FiStar, FiHeart, FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { BsCarFrontFill, BsWifi } from 'react-icons/bs';
import { MdAcUnit, MdPool, MdLocalLaundryService } from 'react-icons/md';
import { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
  variant?: 'default' | 'compact' | 'featured';
  showMap?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  variant = 'default',
  showMap = false,
  onMouseEnter,
  onMouseLeave
}) => {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    router.push(`/property/${property.id}`);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // TODO: Implement favorite API call
  };

  const getTopAmenities = () => {
    const commonAmenities = ['Wifi', 'Kitchen', 'Parking', 'Pool', 'Air conditioning', 'Washer'];
    return property.amenities
      ?.filter(amenity => commonAmenities.includes(amenity))
      .slice(0, 3) || [];
  };

  const getAmenityIcon = (amenity: string) => {
    switch(amenity.toLowerCase()) {
      case 'wifi':
        return <BsWifi className="text-gray-600" />;
      case 'air conditioning':
        return <MdAcUnit className="text-gray-600" />;
      case 'parking':
        return <BsCarFrontFill className="text-gray-600" />;
      case 'pool':
        return <MdPool className="text-gray-600" />;
      case 'washer':
        return <MdLocalLaundryService className="text-gray-600" />;
      default:
        return null;
    }
  };

  const formatPrice = (price: number) => {
    if (price < 100) return `$${price}`;
    if (price < 1000) return `$${Math.round(price)}`;
    return `$${(price / 1000).toFixed(1)}k`;
  };

  const getPropertyTypeBadge = () => {
    if (!property.type) return null;
    
    const types: Record<string, string> = {
      'apartment': 'bg-blue-100 text-blue-800',
      'house': 'bg-green-100 text-green-800',
      'condo': 'bg-purple-100 text-purple-800',
      'villa': 'bg-yellow-100 text-yellow-800',
      'cabin': 'bg-orange-100 text-orange-800',
    };
    
    const badgeClass = types[property.type.toLowerCase()] || 'bg-gray-100 text-gray-800';
    
    return (
      <span className={`px-2 py-1 rounded-md text-xs font-semibold ${badgeClass}`}>
        {property.type}
      </span>
    );
  };

  // Compact variant for lists
  if (variant === 'compact') {
    return (
      <div 
        className="flex items-center p-4 border rounded-xl hover:shadow-lg transition-shadow cursor-pointer"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 mr-4">
          <Image
            src={property.images[0] || '/placeholder.jpg'}
            alt={property.title}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-gray-800 truncate">{property.title}</h3>
            <div className="flex items-center">
              <FiStar className="text-yellow-400 text-sm mr-1" />
              <span className="font-semibold text-sm">{property.rating?.toFixed(1) || '4.8'}</span>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm truncate mb-1">{property.location}</p>
          
          <div className="flex items-center text-gray-500 text-sm mb-2">
            <span>{property.guests} guests</span>
            <span className="mx-2">•</span>
            <span>{property.bedrooms} bedrooms</span>
            <span className="mx-2">•</span>
            <span>{property.beds} beds</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold text-lg">${property.price}</span>
              <span className="text-gray-600 text-sm"> night</span>
            </div>
            {property.instantBook && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
                Instant Book
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Featured variant for highlights
  if (variant === 'featured') {
    return (
      <div 
        className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
        onClick={handleClick}
        onMouseEnter={() => {
          setIsHovered(true);
          onMouseEnter?.();
        }}
        onMouseLeave={() => {
          setIsHovered(false);
          onMouseLeave?.();
        }}
      >
        <div className="relative aspect-[4/3]">
          <Image
            src={property.images[currentImageIndex] || '/placeholder.jpg'}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Image Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiChevronLeft />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FiChevronRight />
              </button>
              
              {/* Image Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
                {property.images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
          
          {/* Favorite Button */}
          <button
            onClick={toggleFavorite}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition"
          >
            <FiHeart className={isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-600'} />
          </button>
          
          {/* Superhost Badge */}
          {property.host?.isSuperhost && (
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold">
              ⭐ Superhost
            </div>
          )}
          
          {/* Price Tag */}
          <div className="absolute bottom-3 left-3 bg-black/80 text-white px-3 py-1.5 rounded-lg">
            <div className="flex items-baseline">
              <span className="text-lg font-bold">${property.price}</span>
              <span className="text-sm text-gray-300 ml-1">night</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 truncate">{property.title}</h3>
              <div className="flex items-center text-gray-600 text-sm mt-1">
                <FiMapPin className="mr-1" />
                <span className="truncate">{property.location}</span>
              </div>
            </div>
            
            <div className="flex items-center ml-2">
              <FiStar className="text-yellow-400 mr-1" />
              <span className="font-semibold">{property.rating?.toFixed(1) || '4.8'}</span>
            </div>
          </div>
          
          <div className="flex items-center text-gray-600 text-sm mb-3">
            <span>{property.guests} guests</span>
            <span className="mx-1.5">•</span>
            <span>{property.bedrooms} bedrooms</span>
            <span className="mx-1.5">•</span>
            <span>{property.beds} beds</span>
            <span className="mx-1.5">•</span>
            <span>{property.baths} baths</span>
          </div>
          
          {/* Top Amenities */}
          {getTopAmenities().length > 0 && (
            <div className="flex items-center space-x-3 mb-3">
              {getTopAmenities().map((amenity, index) => (
                <div key={index} className="flex items-center text-gray-600 text-xs">
                  {getAmenityIcon(amenity)}
                  <span className="ml-1 hidden sm:inline">{amenity}</span>
                </div>
              ))}
            </div>
          )}
          
          {/* Property Type */}
          {getPropertyTypeBadge()}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div 
      className="group cursor-pointer"
      onClick={handleClick}
      onMouseEnter={() => {
        setIsHovered(true);
        onMouseEnter?.();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onMouseLeave?.();
      }}
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
        <Image
          src={property.images[currentImageIndex] || '/placeholder.jpg'}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        
        {/* Image Navigation */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <FiChevronLeft />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <FiChevronRight />
            </button>
            
            {/* Image Counter */}
            <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-xs">
              {currentImageIndex + 1}/{property.images.length}
            </div>
          </>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition"
        >
          <FiHeart className={isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-600'} />
        </button>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {property.host?.isSuperhost && (
            <div className="bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold inline-flex items-center">
              ⭐ Superhost
            </div>
          )}
          {property.instantBook && (
            <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              Instant Book
            </div>
          )}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-800 truncate">
              {property.location}
            </h3>
            <p className="text-gray-500 text-sm truncate">
              {property.title}
            </p>
          </div>
          <div className="flex items-center ml-2">
            <FiStar className="text-sm text-yellow-400" />
            <span className="ml-1 text-sm font-semibold">{property.rating?.toFixed(1) || '4.8'}</span>
          </div>
        </div>
        
        <div className="text-gray-500 text-sm">
          <span>{property.guests} guests</span>
          <span className="mx-1.5">·</span>
          <span>{property.bedrooms} bedrooms</span>
          <span className="mx-1.5">·</span>
          <span>{property.beds} beds</span>
          <span className="mx-1.5">·</span>
          <span>{property.baths} baths</span>
        </div>
        
        {/* Preview Amenities */}
        {property.previewAmenities && property.previewAmenities.length > 0 && (
          <div className="flex items-center flex-wrap gap-2">
            {property.previewAmenities.slice(0, 3).map((amenity, index) => (
              <span 
                key={index} 
                className="px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-600"
              >
                {amenity}
              </span>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline">
            <span className="font-bold text-lg">${property.price}</span>
            <span className="text-gray-500 ml-1">night</span>
          </div>
          
          {/* Price Breakdown on Hover */}
          {isHovered && (
            <div className="text-xs text-gray-500">
              ${Math.round(property.price * 1.12)} total
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Skeleton Loader for Property Card
export const PropertyCardSkeleton: React.FC<{ variant?: 'default' | 'compact' | 'featured' }> = ({ 
  variant = 'default' 
}) => {
  if (variant === 'compact') {
    return (
      <div className="flex items-center p-4 border rounded-xl animate-pulse">
        <div className="w-24 h-24 bg-gray-200 rounded-lg mr-4"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded mb-1 w-1/2"></div>
          <div className="h-3 bg-gray-200 rounded mb-2 w-2/3"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    );
  }

  if (variant === 'featured') {
    return (
      <div className="rounded-2xl overflow-hidden shadow-lg animate-pulse">
        <div className="aspect-[4/3] bg-gray-200"></div>
        <div className="bg-white p-4">
          <div className="h-5 bg-gray-200 rounded mb-2"></div>
          <div className="h-4 bg-gray-200 rounded mb-3 w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-pulse">
      <div className="aspect-square bg-gray-200 rounded-2xl mb-3"></div>
      <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
      <div className="h-3 bg-gray-200 rounded mb-1 w-1/2"></div>
      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
      <div className="h-4 bg-gray-200 rounded mt-2 w-1/4"></div>
    </div>
  );
};