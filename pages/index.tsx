import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { EnhancedSearchBar } from '@/components/EnhancedSearchBar';
import { PropertyCard } from '@/components/propertyCard';
import { CategoryGrid } from '@/components/CategoryGrid';
import { airbnbApi } from '@/services/api';
import { Property } from '@/types';

interface HomePageProps {
  initialProperties: Property[];
}

const HomePage: React.FC<HomePageProps> = ({ initialProperties }) => {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [loading, setLoading] = useState(false);
  const [popularLocations] = useState([
    { name: 'New York', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' },
    { name: 'Los Angeles', image: 'https://images.unsplash.com/photo-1515896769750-31548aa180f9' },
    { name: 'Miami', image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f' },
    { name: 'Chicago', image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df' },
    { name: 'Las Vegas', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963' },
  ]);

  return (
    <Layout>
      <Head>
        <title>Airbnb Clone - Vacation Rentals & Places to Stay</title>
        <meta name="description" content="Find the perfect vacation rental for your next trip" />
      </Head>

      {/* Enhanced Hero Section */}
      <div className="relative">
        <div className="bg-gradient-to-r from-rose-50 to-blue-50 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Find your next perfect stay
              </h1>
              <p className="text-xl text-gray-600">
                Search deals on hotels, homes, and much more...
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <EnhancedSearchBar />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Popular Destinations */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Popular destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {popularLocations.map((location) => (
              <div
                key={location.name}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => window.location.href = `/search?location=${location.name}`}
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-semibold">
                  {location.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <CategoryGrid />
        
        {/* Property Listings */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Recommended for you</h2>
            <button className="text-rose-500 font-semibold hover:underline">
              Show all
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-square bg-gray-200 rounded-2xl mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>

        {/* Discover Airbnb */}
        <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">Discover Airbnb Experiences</h2>
            <p className="text-gray-700 mb-6">
              Unique activities with local experts—in person or online.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
                Online Experiences
              </button>
              <button className="bg-white text-black border px-6 py-3 rounded-lg hover:bg-gray-50 transition">
                Things to do
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export async function getStaticProps() {
  try {
    // Fetch popular properties from New York
    const response = await airbnbApi.searchLocation({
      location: 'New York',
      page: 1,
    });
    
    return {
      props: {
        initialProperties: response.data.slice(0, 12) || [],
      },
      revalidate: 3600, // Revalidate every hour
    };
  } catch (error) {
    console.error('Error fetching initial properties:', error);
    return {
      props: {
        initialProperties: [],
      },
      revalidate: 300, // Revalidate every 5 minutes on error
    };
  }
}

export default HomePage;