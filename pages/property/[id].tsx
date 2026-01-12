import React, { useState, useEffect } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Layout } from '@/components/Layout';
import { PropertyCard } from '@/components/propertyCard';
import { ReviewsSection } from '@/components/ReviewsSection';
import { MapView } from '@/components/MapView';
import { airbnbApi } from '@/services/api';
import { Property, Review, CalendarDay } from '@/types';
import { 
  FiStar, 
  FiShare2, 
  FiHeart, 
  FiChevronLeft, 
  FiChevronRight,
  FiCheck,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiHome,
  FiWifi,
  FiTv,
  FiWind,
  FiCoffee,
  FiShield,
  FiMessageCircle,
  FiBookOpen,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';
import { MdLocalLaundryService, MdPets, MdPool, MdAcUnit } from 'react-icons/md';
import { TbBed, TbAirConditioning } from 'react-icons/tb';
import { GiBarbecue } from 'react-icons/gi';

interface PropertyPageProps {
  property: Property;
  similarProperties: Property[];
  reviews: Review[];
  calendar: CalendarDay[];
}

const PropertyPage: React.FC<PropertyPageProps> = ({ 
  property, 
  similarProperties,
  reviews,
  calendar
}) => {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedDates, setSelectedDates] = useState({
    checkIn: new Date(),
    checkOut: new Date(Date.now() + 86400000 * 3),
  });
  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
    infants: 0,
  });
  const [isFavorite, setIsFavorite] = useState(false);
  const [showMap, setShowMap] = useState(false);

  if (router.isFallback) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20">
          <div className="flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
          </div>
        </div>
      </Layout>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const calculateNights = () => {
    const diffTime = Math.abs(selectedDates.checkOut.getTime() - selectedDates.checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const cleaningFee = 75;
    const serviceFee = Math.round(property.price * nights * 0.12);
    const total = (property.price * nights) + cleaningFee + serviceFee;
    return { nights, cleaningFee, serviceFee, total };
  };

  const amenities = [
    { icon: FiWifi, name: 'WiFi', available: property.amenities.includes('Wifi') },
    { icon: FiTv, name: 'TV', available: property.amenities.includes('TV') },
    { icon: TbAirConditioning, name: 'Air conditioning', available: property.amenities.includes('Air conditioning') },
    { icon: MdLocalLaundryService, name: 'Washer', available: property.amenities.includes('Washer') },
    { icon: FiWind, name: 'Heating', available: property.amenities.includes('Heating') },
    { icon: FiCoffee, name: 'Kitchen', available: property.amenities.includes('Kitchen') },
    { icon: MdPool, name: 'Pool', available: property.amenities.includes('Pool') },
    { icon: GiBarbecue, name: 'BBQ grill', available: property.amenities.includes('BBQ grill') },
    { icon: MdPets, name: 'Pets allowed', available: property.amenities.includes('Pets allowed') },
    { icon: FiHome, name: 'Free parking', available: property.amenities.includes('Free parking') },
  ];

  const visibleAmenities = showAllAmenities ? amenities : amenities.slice(0, 6);

  return (
    <Layout>
      <Head>
        <title>{property.title} - Airbnb Clone</title>
        <meta name="description" content={property.description.substring(0, 160)} />
        <meta property="og:title" content={property.title} />
        <meta property="og:description" content={property.description.substring(0, 160)} />
        <meta property="og:image" content={property.images[0]} />
        <meta property="og:type" content="website" />
      </Head>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-6">
          <span className="hover:underline cursor-pointer">Airbnb</span>
          <span className="mx-2">›</span>
          <span className="hover:underline cursor-pointer">United States</span>
          <span className="mx-2">›</span>
          <span className="hover:underline cursor-pointer">{property.location.split(',')[0]}</span>
          <span className="mx-2">›</span>
          <span className="text-gray-900 font-medium">{property.title.substring(0, 30)}...</span>
        </nav>

        {/* Property Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mb-2">
            {property.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center flex-wrap gap-4">
              <div className="flex items-center">
                <FiStar className="text-rose-500" />
                <span className="ml-1 font-semibold">{property.rating.toFixed(1)}</span>
                <span className="ml-1 text-gray-600">({property.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center">
                <FiMapPin className="text-gray-500 mr-1" />
                <span className="text-gray-600">{property.location}</span>
              </div>
              {property.superhost && (
                <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Superhost
                </span>
              )}
              {property.instantBook && (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  Instant Book
                </span>
              )}
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center hover:underline"
              >
                <FiHeart className={`mr-2 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>Save</span>
              </button>
              <button className="flex items-center hover:underline">
                <FiShare2 className="mr-2" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden">
            <div className="relative aspect-square md:aspect-auto md:col-span-2 md:row-span-2">
              <Image
                src={property.images[0] || '/placeholder.jpg'}
                alt={property.title}
                layout="fill"
                objectFit="cover"
                className="cursor-pointer"
                onClick={() => setShowAllPhotos(true)}
                priority
              />
            </div>
            {property.images.slice(1, 5).map((img, index) => (
              <div key={index} className="relative aspect-square">
                <Image
                  src={img || '/placeholder.jpg'}
                  alt={`${property.title} ${index + 2}`}
                  layout="fill"
                  objectFit="cover"
                  className="cursor-pointer"
                  onClick={() => setShowAllPhotos(true)}
                />
              </div>
            ))}
          </div>
          
          <button
            onClick={() => setShowAllPhotos(true)}
            className="absolute bottom-4 right-4 px-4 py-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 font-semibold"
          >
            Show all photos
          </button>

          {/* Photo Gallery Navigation */}
          <div className="flex justify-between items-center mt-4 px-4">
            <button
              onClick={prevImage}
              className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <div className="flex space-x-2">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full ${
                    index === currentImageIndex ? 'bg-rose-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextImage}
              className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-50"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Host Info */}
            <div className="border-b pb-8 mb-8">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={property.host.avatar || '/avatar-placeholder.jpg'}
                      alt={property.host.name}
                      layout="fill"
                      objectFit="cover"
                    />
                    {property.host.verified && (
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                        <FiCheck className="text-white text-xs" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Hosted by {property.host.name}</h3>
                    <p className="text-gray-600 mt-1">
                      {property.host.isSuperhost ? 'Superhost · ' : ''}
                      Joined in 2020
                    </p>
                    <div className="flex items-center mt-4 space-x-4">
                      <div className="text-center">
                        <div className="font-semibold">{property.reviewCount}</div>
                        <div className="text-sm text-gray-600">Reviews</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">4.95</div>
                        <div className="text-sm text-gray-600">Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold">98%</div>
                        <div className="text-sm text-gray-600">Response rate</div>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="px-6 py-3 border rounded-lg hover:bg-gray-50 font-semibold">
                  Contact host
                </button>
              </div>
            </div>

            {/* Property Highlights */}
            <div className="border-b pb-8 mb-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
                    <FiHome className="text-rose-600 text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">{property.type}</div>
                    <div className="text-sm text-gray-600">Entire home</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
                    <FiUsers className="text-rose-600 text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">{property.guests} guests</div>
                    <div className="text-sm text-gray-600">Capacity</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
                    <TbBed className="text-rose-600 text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">{property.bedrooms} bedrooms</div>
                    <div className="text-sm text-gray-600">{property.beds} beds</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
                    <MdAcUnit className="text-rose-600 text-xl" />
                  </div>
                  <div>
                    <div className="font-semibold">{property.baths} baths</div>
                    <div className="text-sm text-gray-600">Private</div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">About this place</h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {property.description}
                </div>
              </div>

              {/* Space Details */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">The space</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Bedroom: {property.bedrooms} bedroom{property.bedrooms !== 1 ? 's' : ''}</span>
                  </li>
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Bathroom: {property.baths} private bathroom{property.baths !== 1 ? 's' : ''}</span>
                  </li>
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Beds: {property.beds} bed{property.beds !== 1 ? 's' : ''}</span>
                  </li>
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Check-in: 3:00 PM - 10:00 PM</span>
                  </li>
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Checkout: 11:00 AM</span>
                  </li>
                  <li className="flex items-center">
                    <FiCheck className="text-green-500 mr-2" />
                    <span>Self check-in with lockbox</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Amenities */}
            <div className="border-b pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-6">What this place offers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleAmenities.map((amenity, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${
                      amenity.available ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      <amenity.icon className="text-lg" />
                    </div>
                    <span className={amenity.available ? '' : 'text-gray-400'}>
                      {amenity.name}
                    </span>
                  </div>
                ))}
              </div>
              
              {amenities.length > 6 && (
                <button
                  onClick={() => setShowAllAmenities(!showAllAmenities)}
                  className="mt-6 px-4 py-2 border rounded-lg hover:bg-gray-50 font-semibold flex items-center"
                >
                  {showAllAmenities ? 'Show less' : 'Show all amenities'}
                  {showAllAmenities ? <FiChevronUp className="ml-2" /> : <FiChevronDown className="ml-2" />}
                </button>
              )}
            </div>

            {/* Calendar Section */}
            <div className="border-b pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-6">Availability</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-semibold">Select check-in date</div>
                    <div className="text-gray-600">Add your travel dates for exact pricing</div>
                  </div>
                  <FiCalendar className="text-2xl text-gray-400" />
                </div>
                <div className="grid grid-cols-7 gap-2 text-center">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="font-semibold text-gray-600 py-2">
                      {day}
                    </div>
                  ))}
                  {calendar.slice(0, 35).map((day, index) => (
                    <div
                      key={index}
                      className={`p-2 rounded-lg ${
                        day.available
                          ? 'bg-white hover:bg-gray-100 cursor-pointer'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="font-semibold">{new Date(day.date).getDate()}</div>
                      <div className="text-sm">${day.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <ReviewsSection propertyId={property.id} />

            {/* Location Section */}
            <div className="border-t pt-8">
              <h2 className="text-xl font-semibold mb-6">Where you'll be</h2>
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <FiMapPin className="text-gray-500 mr-2" />
                  <span className="font-semibold">{property.location}</span>
                </div>
                <p className="text-gray-600 mb-6">
                  This property is located in a great neighborhood with easy access to public 
                  transportation, restaurants, and local attractions. Perfect for both tourists 
                  and business travelers.
                </p>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Exact location provided after booking</h3>
                  <button
                    onClick={() => setShowMap(!showMap)}
                    className="text-rose-500 hover:underline font-semibold"
                  >
                    {showMap ? 'Hide map' : 'Show map'}
                  </button>
                </div>
                
                {showMap && (
                  <MapView 
                    properties={[property, ...similarProperties.slice(0, 3)]}
                    onPropertySelect={(prop) => {
                      if (prop.id !== property.id) {
                        router.push(`/property/${prop.id}`);
                      }
                    }}
                  />
                )}
              </div>

              {/* Getting Around */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Getting around</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-xl p-4">
                    <div className="font-semibold mb-2">Public transport</div>
                    <div className="text-gray-600 text-sm">Bus stop: 5 min walk</div>
                    <div className="text-gray-600 text-sm">Subway: 10 min walk</div>
                  </div>
                  <div className="border rounded-xl p-4">
                    <div className="font-semibold mb-2">Airport</div>
                    <div className="text-gray-600 text-sm">20 min drive</div>
                    <div className="text-gray-600 text-sm">30 min by train</div>
                  </div>
                  <div className="border rounded-xl p-4">
                    <div className="font-semibold mb-2">Parking</div>
                    <div className="text-gray-600 text-sm">Free street parking</div>
                    <div className="text-gray-600 text-sm">Garage available nearby</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border rounded-2xl shadow-lg overflow-hidden">
              {/* Price Header */}
              <div className="p-6 border-b">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-2xl font-semibold">${property.price}</span>
                    <span className="text-gray-600"> night</span>
                  </div>
                  <div className="flex items-center">
                    <FiStar className="text-rose-500" />
                    <span className="ml-1 font-semibold">{property.rating.toFixed(1)}</span>
                    <span className="ml-1 text-gray-600">({property.reviewCount})</span>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <div className="p-6">
                <div className="space-y-4">
                  {/* Date Inputs */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="border rounded-lg p-3">
                      <div className="text-xs font-semibold text-gray-800 mb-1">CHECK-IN</div>
                      <div className="text-gray-600">Add date</div>
                    </div>
                    <div className="border rounded-lg p-3">
                      <div className="text-xs font-semibold text-gray-800 mb-1">CHECKOUT</div>
                      <div className="text-gray-600">Add date</div>
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="border rounded-lg p-3">
                    <div className="text-xs font-semibold text-gray-800 mb-1">GUESTS</div>
                    <div className="text-gray-600">1 guest</div>
                  </div>

                  {/* Book Button */}
                  <button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 text-white py-4 rounded-lg hover:opacity-90 font-semibold text-lg transition">
                    Reserve
                  </button>

                  <div className="text-center text-gray-600 text-sm">
                    You won't be charged yet
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="underline">${property.price} x {calculateNights()} nights</span>
                    <span>${property.price * calculateNights()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="underline">Cleaning fee</span>
                    <span>${calculateTotal().cleaningFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="underline">Service fee</span>
                    <span>${calculateTotal().serviceFee}</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${calculateTotal().total}</span>
                  </div>
                </div>
              </div>

              {/* Safety Features */}
              <div className="p-6 bg-gray-50 border-t">
                <div className="flex items-center mb-4">
                  <FiShield className="text-rose-500 text-xl mr-3" />
                  <span className="font-semibold">Your safety is our priority</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  This host follows Airbnb's enhanced cleaning and safety guidelines.
                </p>
                <button className="text-sm text-gray-600 hover:underline flex items-center">
                  <FiBookOpen className="mr-2" />
                  Learn more
                </button>
              </div>

              {/* Report Listing */}
              <div className="p-6 border-t">
                <button className="text-sm text-gray-600 hover:underline flex items-center">
                  <FiMessageCircle className="mr-2" />
                  Report this listing
                </button>
              </div>
            </div>

            {/* Host Guarantee */}
            <div className="mt-6 border rounded-xl p-6">
              <div className="flex items-start mb-4">
                <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center mr-4">
                  <FiShield className="text-rose-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold">Airbnb's Host Guarantee</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Every booking includes protection against host cancellations, listing inaccuracies, and other issues.
                  </p>
                </div>
              </div>
              <button className="text-sm text-rose-600 hover:underline font-semibold">
                Learn more
              </button>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similarProperties.length > 0 && (
          <div className="mt-16 border-t pt-8">
            <h2 className="text-2xl font-semibold mb-6">Similar properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {similarProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        )}

        {/* Photo Gallery Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <button
                onClick={() => setShowAllPhotos(false)}
                className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full hover:bg-black/70"
              >
                <FiChevronLeft className="text-2xl" />
              </button>
              
              <div className="relative w-4/5 h-4/5">
                <Image
                  src={property.images[currentImageIndex] || '/placeholder.jpg'}
                  alt={property.title}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              
              <button
                onClick={prevImage}
                className="absolute left-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70"
              >
                <FiChevronLeft className="text-2xl" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70"
              >
                <FiChevronRight className="text-2xl" />
              </button>
              
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {property.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;

  try {
    // Fetch property details
    const propertyResponse = await airbnbApi.getPropertyDetails(id as string);
    
    if (!propertyResponse.success || !propertyResponse.data) {
      return {
        notFound: true,
      };
    }

    // Fetch similar properties
    const similarResponse = await airbnbApi.getSimilarProperties(id as string);
    
    // Fetch reviews (mock data for now - implement real API call when available)
    const mockReviews: Review[] = Array.from({ length: 12 }, (_, i) => ({
      id: i.toString(),
      reviewer: {
        name: `Guest ${i + 1}`,
        avatar: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i + 1}.jpg`,
      },
      date: new Date(Date.now() - Math.random() * 31536000000).toISOString().split('T')[0],
      comment: [
        'Great stay, wonderful host! The location was perfect and the apartment was exactly as described.',
        'Beautiful location and cozy space. Would definitely stay here again.',
        'Perfect for our family vacation. The kids loved it!',
        'Highly recommended! Clean, comfortable, and well-equipped.',
        'The host was very responsive and helpful. Great experience overall.',
      ][i % 5],
      rating: 4.5 + Math.random() * 0.5,
    }));

    // Generate calendar data
    const calendar: CalendarDay[] = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      calendar.push({
        date: date.toISOString().split('T')[0],
        available: Math.random() > 0.2, // 80% availability
        price: propertyResponse.data.price + Math.floor(Math.random() * 50),
      });
    }

    return {
      props: {
        property: propertyResponse.data,
        similarProperties: similarResponse.data || [],
        reviews: mockReviews,
        calendar,
      },
    };
  } catch (error) {
    console.error('Error fetching property:', error);
    return {
      notFound: true,
    };
  }
};

export default PropertyPage;