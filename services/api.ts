import axios from 'axios';

const RAPID_API_KEY = process.env.NEXT_PUBLIC_RAPID_API_KEY;
const RAPID_API_HOST = 'airbnb19.p.rapidapi.com';

const api = axios.create({
  baseURL: 'https://airbnb19.p.rapidapi.com/api/v1',
  headers: {
    'X-RapidAPI-Key': RAPID_API_KEY,
    'X-RapidAPI-Host': RAPID_API_HOST,
  },
});

// Transform API response to match our format
const transformProperty = (property: any) => ({
  id: property.id || property.listing_id?.toString(),
  title: property.name || property.title || '',
  description: property.description || '',
  price: property.price?.rate || property.price?.total || property.price || 0,
  rating: property.rating || property.review_scores?.review_scores_rating || 0,
  reviewCount: property.reviews_count || property.number_of_reviews || 0,
  location: property.city || property.address || '',
  coordinates: {
    lat: property.lat || property.latitude || 0,
    lng: property.lng || property.longitude || 0,
  },
  images: property.images || property.picture_url ? [property.picture_url] : [],
  amenities: property.amenities || [],
  host: {
    name: property.host_name || '',
    avatar: property.host_picture_url || '',
    isSuperhost: property.is_superhost || false,
  },
  type: property.property_type || property.room_type || '',
  guests: property.accommodates || property.guests || 0,
  bedrooms: property.bedrooms || 0,
  beds: property.beds || 0,
  baths: property.bathrooms || 0,
  instantBook: property.instant_bookable || false,
  previewAmenities: property.preview_amenities || [],
});

export const airbnbApi = {
  // Search properties by location
  searchLocation: async (params: {
    location: string;
    checkin?: string;
    checkout?: string;
    adults?: number;
    children?: number;
    infants?: number;
    pets?: number;
    page?: number;
    currency?: string;
  }) => {
    try {
      const response = await api.get('/searchLocation', { 
        params: {
          location: params.location,
          checkin: params.checkin || new Date().toISOString().split('T')[0],
          checkout: params.checkout || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
          adults: params.adults || 1,
          children: params.children || 0,
          infants: params.infants || 0,
          pets: params.pets || 0,
          page: params.page || 1,
          currency: params.currency || 'USD',
        }
      });

      if (response.data?.data?.data?.length > 0) {
        const properties = response.data.data.data.map(transformProperty);
        return {
          data: properties,
          success: true,
          message: 'Success',
          pagination: {
            currentPage: params.page || 1,
            totalPages: Math.ceil(response.data.data.count / 20),
            totalResults: response.data.data.count,
          },
        };
      }

      return {
        data: [],
        success: false,
        message: 'No properties found',
        pagination: null,
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: [],
        success: false,
        message: error.response?.data?.message || 'Failed to fetch properties',
        pagination: null,
      };
    }
  },

  // Search properties by geolocation
  searchGeo: async (params: {
    ne_lat: number;
    ne_lng: number;
    sw_lat: number;
    sw_lng: number;
    checkin?: string;
    checkout?: string;
    adults?: number;
    children?: number;
    infants?: number;
    pets?: number;
    currency?: string;
  }) => {
    try {
      const response = await api.get('/searchGeo', { params });
      
      if (response.data?.data) {
        const properties = response.data.data.map(transformProperty);
        return {
          data: properties,
          success: true,
          message: 'Success',
        };
      }

      return {
        data: [],
        success: false,
        message: 'No properties found',
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: [],
        success: false,
        message: error.response?.data?.message || 'Failed to fetch properties',
      };
    }
  },

  // Get property details
  getPropertyDetails: async (propertyId: string) => {
    try {
      const response = await api.get('/propertyDetail', {
        params: { propertyId }
      });

      if (response.data?.data) {
        const property = transformProperty(response.data.data);
        return {
          data: property,
          success: true,
          message: 'Success',
        };
      }

      return {
        data: null,
        success: false,
        message: 'Property not found',
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: null,
        success: false,
        message: error.response?.data?.message || 'Failed to fetch property details',
      };
    }
  },

  // Get property reviews
  getReviews: async (propertyId: string, limit: number = 10) => {
    try {
      const response = await api.get('/reviews', {
        params: { propertyId, limit }
      });

      if (response.data?.data) {
        return {
          data: response.data.data,
          success: true,
          message: 'Success',
        };
      }

      return {
        data: [],
        success: false,
        message: 'No reviews found',
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: [],
        success: false,
        message: error.response?.data?.message || 'Failed to fetch reviews',
      };
    }
  },

  // Get calendar availability
  getCalendar: async (propertyId: string, year: number, month: number) => {
    try {
      const response = await api.get('/calendar', {
        params: { propertyId, year, month }
      });

      if (response.data?.data) {
        return {
          data: response.data.data,
          success: true,
          message: 'Success',
        };
      }

      return {
        data: [],
        success: false,
        message: 'No calendar data found',
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: [],
        success: false,
        message: error.response?.data?.message || 'Failed to fetch calendar',
      };
    }
  },

  // Search for similar properties
  getSimilarProperties: async (propertyId: string) => {
    try {
      const response = await api.get('/similarProperty', {
        params: { propertyId }
      });

      if (response.data?.data) {
        const properties = response.data.data.map(transformProperty);
        return {
          data: properties.slice(0, 6), // Limit to 6 similar properties
          success: true,
          message: 'Success',
        };
      }

      return {
        data: [],
        success: false,
        message: 'No similar properties found',
      };
    } catch (error: any) {
      console.error('API Error:', error.response?.data || error.message);
      return {
        data: [],
        success: false,
        message: error.response?.data?.message || 'Failed to fetch similar properties',
      };
    }
  },
};