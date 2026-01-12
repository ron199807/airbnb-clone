import React from 'react'
import { FiGlobe } from 'react-icons/fi'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">Safety information</a></li>
              <li><a href="#" className="hover:underline">Cancellation options</a></li>
              <li><a href="#" className="hover:underline">Our COVID-19 Response</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline">Airbnb.org: disaster relief housing</a></li>
              <li><a href="#" className="hover:underline">Support Afghan refugees</a></li>
              <li><a href="#" className="hover:underline">Combating discrimination</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Hosting</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline">Try hosting</a></li>
              <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
              <li><a href="#" className="hover:underline">Explore hosting resources</a></li>
              <li><a href="#" className="hover:underline">Visit our community forum</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">Learn about new features</a></li>
              <li><a href="#" className="hover:underline">Letter from our founders</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
            </ul>
          </div>
        </div>
        
        <hr className="my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-600 mb-4 md:mb-0">
            © 2024 Airbnb Clone, Inc. · Privacy · Terms · Sitemap
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="flex items-center text-gray-600 hover:text-gray-900">
              <FiGlobe className="mr-2" />
              <span>English (US)</span>
            </button>
            <button className="text-gray-600 hover:text-gray-900">
              $ USD
            </button>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">Facebook</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Twitter</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Instagram</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}