import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

const RAPID_API_KEY = process.env.RAPID_API_KEY
const RAPID_API_HOST = 'airbnb13.p.rapidapi.com'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { location, checkIn, checkOut, guests, page } = req.query

  try {
    const options = {
      method: 'GET',
      url: 'https://airbnb13.p.rapidapi.com/search-location',
      params: {
        location: location || 'New York',
        checkin: checkIn || new Date().toISOString().split('T')[0],
        checkout: checkOut || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
        adults: guests || '1',
        children: '0',
        infants: '0',
        pets: '0',
        page: page || '1',
        currency: 'USD',
      },
      headers: {
        'X-RapidAPI-Key': RAPID_API_KEY,
        'X-RapidAPI-Host': RAPID_API_HOST,
      },
    }

    const response = await axios.request(options)
    
    // Transform API response to match our format
    const properties = response.data.results?.map((property: any) => ({
      id: property.id,
      title: property.name,
      description: property.description,
      price: property.price.rate,
      rating: property.rating,
      reviewCount: property.reviewsCount,
      location: property.city,
      coordinates: {
        lat: property.lat,
        lng: property.lng,
      },
      images: property.images || [],
      amenities: property.amenities || [],
      host: {
        name: property.hostName,
        avatar: property.hostThumbnail,
        isSuperhost: property.isSuperhost,
      },
      type: property.type,
      guests: property.persons,
      bedrooms: property.beds,
      beds: property.beds,
      baths: property.bathrooms,
      instantBook: property.instantBook,
    }))

    res.status(200).json({
      data: properties,
      success: true,
      message: 'Success',
    })
  } catch (error) {
    console.error('API Error:', error)
    res.status(500).json({
      data: [],
      success: false,
      message: 'Failed to fetch properties',
    })
  }
}