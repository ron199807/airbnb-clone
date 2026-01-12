import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Image from 'next/image'
import { EnhancedSearchBar } from './EnhancedSearchBar'
import { FiAward, FiShield, FiStar } from 'react-icons/fi'

export const Hero: React.FC = () => {
  const router = useRouter()
  const [currentBackground, setCurrentBackground] = useState(0)
  
  const backgrounds = [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80',
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80',
    'https://images.unsplash.com/photo-1558036117-15e82a2c9a9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2100&q=80',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBackground((prev) => (prev + 1) % backgrounds.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const categories = [
    { name: 'Amazing pools', icon: '🏊', count: '2,345' },
    { name: 'Beachfront', icon: '🏖️', count: '1,892' },
    { name: 'Cabins', icon: '🏡', count: '4,567' },
    { name: 'OMG!', icon: '😲', count: '3,210' },
    { name: 'Islands', icon: '🏝️', count: '1,234' },
    { name: 'Lakefront', icon: '🌊', count: '2,987' },
    { name: 'Skiing', icon: '⛷️', count: '1,543' },
    { name: 'Desert', icon: '🏜️', count: '876' },
  ]

  const features = [
    { icon: FiShield, title: 'Secure bookings', description: 'Verified properties & hosts' },
    { icon: FiStar, title: 'Top-rated stays', description: '4.8+ average rating' },
    { icon: FiAward, title: 'Best prices', description: 'Price match guarantee' },
  ]

  const popularDestinations = [
    { city: 'New York', country: 'United States', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' },
    { city: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34' },
    { city: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf' },
    { city: 'Dubai', country: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c' },
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Background Images with Fade Effect */}
      <div className="absolute inset-0">
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentBackground === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={bg}
              alt="Beautiful property"
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className="text-center mb-10 md:mb-16">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Find your next
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
                perfect stay
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Book unique homes, experiences, and places to stay around the world
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="flex items-center text-white/80">
                    <Icon className="text-rose-300 mr-2" />
                    <div className="text-left">
                      <div className="font-semibold">{feature.title}</div>
                      <div className="text-sm">{feature.description}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-2 md:p-3">
              <EnhancedSearchBar />
            </div>
          </div>

          {/* Quick Categories */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Explore unique stays
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className="group bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  onClick={() => router.push(`/search?category=${category.name.toLowerCase()}`)}
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <div className="text-white text-sm font-semibold truncate">
                    {category.name}
                  </div>
                  <div className="text-white/70 text-xs">
                    {category.count} stays
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Destinations */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Popular destinations
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {popularDestinations.map((destination, index) => (
                <button
                  key={index}
                  className="group relative aspect-square rounded-2xl overflow-hidden"
                  onClick={() => router.push(`/search?location=${destination.city}`)}
                >
                  <Image
                    src={destination.image}
                    alt={destination.city}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white text-left">
                    <div className="text-lg font-bold">{destination.city}</div>
                    <div className="text-sm text-white/80">{destination.country}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}