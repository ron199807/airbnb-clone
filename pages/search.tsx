import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Image from 'next/image'
import { Layout } from '@/components/Layout'
import { PropertyCard, PropertyCardSkeleton } from '@/components/propertyCard'
import { EnhancedSearchBar } from '@/components/EnhancedSearchBar'
import { FilterSidebar } from '@/components/FilterSidebar'
import { MapView } from '@/components/MapView'
import { airbnbApi } from '@/services/api'
import { Property, SearchFilters } from '@/types'
import { 
  FiFilter, 
  FiMap, 
  FiGrid, 
  FiList, 
  FiChevronDown, 
  FiStar,
  FiDollarSign,
  FiHome,
  FiCheck
} from 'react-icons/fi'
import { TbBed, TbBath } from 'react-icons/tb'

const SearchPage: React.FC = () => {
  const router = useRouter()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('recommended')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResults: 0,
  })
  const [filters, setFilters] = useState<SearchFilters>({
    location: router.query.location as string || '',
    checkIn: null,
    checkOut: null,
    adults: parseInt(router.query.adults as string) || 1,
    children: parseInt(router.query.children as string) || 0,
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
  })

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true)
      try {
        const response = await airbnbApi.searchLocation({
          location: filters.location || 'New York',
          checkin: filters.checkIn?.toISOString().split('T')[0],
          checkout: filters.checkOut?.toISOString().split('T')[0],
          adults: filters.adults,
          children: filters.children,
          page: pagination.currentPage,
        })

        if (response.success) {
          setProperties(response.data)
          if (response.pagination) {
            setPagination(response.pagination)
          }
        }
      } catch (error) {
        console.error('Error searching properties:', error)
      } finally {
        setLoading(false)
      }
    }

    loadProperties()
  }, [filters, pagination.currentPage, router.query])

  const handleFilterChange = (newFilters: SearchFilters) => {
    setFilters(newFilters)
    setPagination(prev => ({ ...prev, currentPage: 1 }))
  }

  const handleSearch = (searchFilters: Partial<SearchFilters>) => {
    const updatedFilters = { ...filters, ...searchFilters }
    setFilters(updatedFilters)
    setPagination(prev => ({ ...prev, currentPage: 1 }))
    
    // Update URL
    const queryParams = new URLSearchParams()
    if (updatedFilters.location) queryParams.set('location', updatedFilters.location)
    if (updatedFilters.checkIn) queryParams.set('checkin', updatedFilters.checkIn.toISOString().split('T')[0])
    if (updatedFilters.checkOut) queryParams.set('checkout', updatedFilters.checkOut.toISOString().split('T')[0])
    if (updatedFilters.adults) queryParams.set('adults', updatedFilters.adults.toString())
    if (updatedFilters.children) queryParams.set('children', updatedFilters.children.toString())
    
    router.push(`/search?${queryParams.toString()}`, undefined, { shallow: true })
  }

  const handleSortChange = (sortOption: string) => {
    setSortBy(sortOption)
    setShowSortMenu(false)
    
    // Sort properties based on selected option
    const sortedProperties = [...properties]
    switch(sortOption) {
      case 'price_low':
        sortedProperties.sort((a, b) => a.price - b.price)
        break
      case 'price_high':
        sortedProperties.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sortedProperties.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews':
        sortedProperties.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      default:
        // Recommended - keep original order
        break
    }
    setProperties(sortedProperties)
  }

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, currentPage: page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.minPrice > 0 || filters.maxPrice < 1000) count++
    if (filters.rating > 0) count++
    if (filters.propertyTypes.length > 0) count++
    if (filters.amenities.length > 0) count++
    if (filters.bedrooms > 0) count++
    if (filters.superhost) count++
    if (filters.instantBook) count++
    return count
  }

  const getLocationInfo = () => {
    const popularCities = [
      { name: 'New York', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' },
      { name: 'Los Angeles', image: 'https://images.unsplash.com/photo-1515896769750-31548aa180f9' },
      { name: 'Miami', image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f' },
      { name: 'Chicago', image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df' },
      { name: 'Las Vegas', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963' },
      { name: 'San Francisco', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29' },
    ]
    
    return popularCities.find(city => 
      filters.location.toLowerCase().includes(city.name.toLowerCase())
    )
  }

  const locationInfo = getLocationInfo()

  return (
    <Layout>
      <Head>
        <title>{filters.location ? `Vacation Rentals in ${filters.location}` : 'Search Properties'} - Airbnb</title>
        <meta name="description" content={`Find the perfect vacation rental in ${filters.location || 'your destination'}`} />
      </Head>

      {/* Search Bar */}
      <div className="sticky top-0 z-40 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <EnhancedSearchBar />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          {locationInfo && (
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Stays in {filters.location}
              </h1>
              <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden">
                <Image
                  src={locationInfo.image}
                  alt={filters.location}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="text-2xl font-bold mb-2">Explore {filters.location}</h2>
                  <p className="text-lg">Book unique homes and experiences</p>
                </div>
              </div>
            </div>
          )}

          {/* Filters Summary */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-semibold">
                {pagination.totalResults.toLocaleString()} stays
                {filters.checkIn && filters.checkOut && (
                  <span className="text-gray-600 font-normal ml-2">
                    · {filters.checkIn.toLocaleDateString()} – {filters.checkOut.toLocaleDateString()}
                  </span>
                )}
              </h2>
              {filters.location && (
                <p className="text-gray-600 mt-1">
                  {filters.adults} guest{filters.adults !== 1 ? 's' : ''}
                  {filters.children > 0 && `, ${filters.children} child${filters.children !== 1 ? 'ren' : ''}`}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* View Toggle */}
              <div className="flex border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                >
                  <FiGrid className="text-lg" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                >
                  <FiList className="text-lg" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortMenu(!showSortMenu)}
                  className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  <span className="mr-2">Sort by: {sortBy === 'recommended' ? 'Recommended' : 
                    sortBy === 'price_low' ? 'Price: Low to High' :
                    sortBy === 'price_high' ? 'Price: High to Low' :
                    sortBy === 'rating' ? 'Rating' : 'Reviews'}</span>
                  <FiChevronDown />
                </button>
                
                {showSortMenu && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border py-2 z-50">
                    <button
                      onClick={() => handleSortChange('recommended')}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between ${
                        sortBy === 'recommended' ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span>Recommended</span>
                      {sortBy === 'recommended' && <FiCheck className="text-rose-500" />}
                    </button>
                    <button
                      onClick={() => handleSortChange('price_low')}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between ${
                        sortBy === 'price_low' ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span>Price: Low to High</span>
                      {sortBy === 'price_low' && <FiCheck className="text-rose-500" />}
                    </button>
                    <button
                      onClick={() => handleSortChange('price_high')}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between ${
                        sortBy === 'price_high' ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span>Price: High to Low</span>
                      {sortBy === 'price_high' && <FiCheck className="text-rose-500" />}
                    </button>
                    <button
                      onClick={() => handleSortChange('rating')}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between ${
                        sortBy === 'rating' ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span>Rating</span>
                      {sortBy === 'rating' && <FiCheck className="text-rose-500" />}
                    </button>
                    <button
                      onClick={() => handleSortChange('reviews')}
                      className={`w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center justify-between ${
                        sortBy === 'reviews' ? 'bg-gray-50' : ''
                      }`}
                    >
                      <span>Reviews</span>
                      {sortBy === 'reviews' && <FiCheck className="text-rose-500" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50 relative"
              >
                <FiFilter className="mr-2" />
                Filters
                {getActiveFiltersCount() > 0 && (
                  <span className="ml-2 bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getActiveFiltersCount()}
                  </span>
                )}
              </button>

              {/* Map Toggle */}
              <button
                onClick={() => setShowMap(!showMap)}
                className={`flex items-center px-4 py-2 rounded-lg ${
                  showMap ? 'bg-black text-white' : 'border hover:bg-gray-50'
                }`}
              >
                <FiMap className="mr-2" />
                {showMap ? 'Show List' : 'Show Map'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex items-center space-x-4 mb-8 overflow-x-auto pb-2">
          <button className="flex items-center px-4 py-2 border rounded-full hover:border-gray-500 whitespace-nowrap">
            <FiDollarSign className="mr-2" />
            Price
          </button>
          <button className="flex items-center px-4 py-2 border rounded-full hover:border-gray-500 whitespace-nowrap">
            <TbBed className="mr-2" />
            Beds
          </button>
          <button className="flex items-center px-4 py-2 border rounded-full hover:border-gray-500 whitespace-nowrap">
            <TbBath className="mr-2" />
            Bathrooms
          </button>
          <button className="flex items-center px-4 py-2 border rounded-full hover:border-gray-500 whitespace-nowrap">
            <FiHome className="mr-2" />
            Property type
          </button>
          <button className="flex items-center px-4 py-2 border rounded-full hover:border-gray-500 whitespace-nowrap">
            <FiStar className="mr-2" />
            Rating
          </button>
          {filters.superhost && (
            <button className="flex items-center px-4 py-2 bg-rose-100 text-rose-800 rounded-full border border-rose-200">
              Superhost
              <span className="ml-2">×</span>
            </button>
          )}
          {filters.instantBook && (
            <button className="flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full border border-green-200">
              Instant Book
              <span className="ml-2">×</span>
            </button>
          )}
        </div>

        {/* Content Area */}
        {showMap ? (
          <div className="h-[calc(100vh-300px)]">
            <MapView 
              properties={properties}
              onPropertySelect={(property) => router.push(`/property/${property.id}`)}
            />
          </div>
        ) : (
          <>
            {/* Properties Grid/List */}
            {loading ? (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
                : 'space-y-6'
              }>
                {[...Array(12)].map((_, i) => (
                  <PropertyCardSkeleton 
                    key={i} 
                    variant={viewMode === 'grid' ? 'default' : 'compact'} 
                  />
                ))}
              </div>
            ) : properties.length > 0 ? (
              <>
                <div className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
                  : 'space-y-6'
                }>
                  {properties.map((property) => (
                    <PropertyCard 
                      key={property.id} 
                      property={property}
                      variant={viewMode === 'grid' ? 'default' : 'compact'}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex justify-center items-center mt-12 space-x-2">
                    <button
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 1}
                      className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    
                    {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                      const pageNum = i + 1
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-10 h-10 rounded-lg ${
                            pagination.currentPage === pageNum
                              ? 'bg-black text-white'
                              : 'border hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      )
                    })}
                    
                    {pagination.totalPages > 5 && (
                      <>
                        <span>...</span>
                        <button
                          onClick={() => handlePageChange(pagination.totalPages)}
                          className={`w-10 h-10 rounded-lg ${
                            pagination.currentPage === pagination.totalPages
                              ? 'bg-black text-white'
                              : 'border hover:bg-gray-50'
                          }`}
                        >
                          {pagination.totalPages}
                        </button>
                      </>
                    )}
                    
                    <button
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={pagination.currentPage === pagination.totalPages}
                      className="px-4 py-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                  <FiHome className="text-3xl text-gray-400" />
                </div>
                <h2 className="text-2xl font-semibold mb-2">No properties found</h2>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Try adjusting your search filters or explore popular destinations
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
                  {['New York', 'Los Angeles', 'Miami', 'Chicago', 'Las Vegas'].map((city) => (
                    <button
                      key={city}
                      onClick={() => handleSearch({ location: city })}
                      className="border rounded-xl p-4 hover:border-gray-400 transition"
                    >
                      <div className="font-semibold">{city}</div>
                      <div className="text-sm text-gray-500">Explore stays</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Map Preview */}
            {!loading && properties.length > 0 && (
              <div className="mt-12 border-t pt-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold">Explore the area on the map</h3>
                    <p className="text-gray-600">See all properties in {filters.location || 'this area'}</p>
                  </div>
                  <button
                    onClick={() => setShowMap(true)}
                    className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50 font-semibold"
                  >
                    <FiMap className="mr-2" />
                    Open Map
                  </button>
                </div>
                <div className="h-64 rounded-2xl overflow-hidden bg-gray-100 relative">
                  {/* Simplified Map Preview */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
                    {/* Mock property markers */}
                    {properties.slice(0, 8).map((property, index) => {
                      const left = 10 + (index * 12) % 80
                      const top = 10 + (index * 18) % 80
                      return (
                        <div
                          key={property.id}
                          className="absolute w-3 h-3 bg-rose-500 rounded-full border-2 border-white"
                          style={{ left: `${left}%`, top: `${top}%` }}
                        />
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <FilterSidebar
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
      />
    </Layout>
  )
}

export default SearchPage