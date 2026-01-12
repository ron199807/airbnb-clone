import React from 'react'
import { FiHome, FiSun, FiMap, FiTrendingUp } from 'react-icons/fi'

const categories = [
  {
    id: 1,
    name: 'Beachfront',
    icon: FiSun,
    count: '2,345',
    color: 'bg-yellow-100 text-yellow-700',
  },
  {
    id: 2,
    name: 'Cabins',
    icon: FiHome,
    count: '1,892',
    color: 'bg-green-100 text-green-700',
  },
  {
    id: 3,
    name: 'Amazing views',
    icon: FiMap,
    count: '4,123',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 4,
    name: 'Trending',
    icon: FiTrendingUp,
    count: '3,456',
    color: 'bg-purple-100 text-purple-700',
  },
]

export const CategoryGrid: React.FC = () => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-semibold mb-6">Browse by category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <div
              key={category.id}
              className="border rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className={`${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                <Icon className="text-xl" />
              </div>
              <h3 className="font-semibold">{category.name}</h3>
              <p className="text-gray-600 text-sm">{category.count} properties</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}