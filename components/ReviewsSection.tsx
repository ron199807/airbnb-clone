import React, { useState, useEffect } from 'react';
import { Review } from '@/types';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface ReviewsSectionProps {
  propertyId: string;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ propertyId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);
  const reviewsPerPage = 5;

  useEffect(() => {
    loadReviews();
  }, [propertyId, currentPage]);

  const loadReviews = async () => {
    setLoading(true);
    try {
      // In production, use airbnbApi.getReviews
      // For now, use mock data
      const mockReviews: Review[] = Array.from({ length: 12 }, (_, i) => ({
        id: i.toString(),
        reviewer: {
          name: `Guest ${i + 1}`,
          avatar: `https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i + 1}.jpg`,
        },
        date: new Date(Date.now() - Math.random() * 31536000000).toISOString().split('T')[0],
        comment: [
          'Great stay, wonderful host!',
          'Beautiful location and cozy space.',
          'Perfect for our family vacation.',
          'Highly recommended!',
          'Clean, comfortable, and well-equipped.',
        ][i % 5],
        rating: 4.5 + Math.random() * 0.5,
      }));
      
      setReviews(mockReviews);
      setTotalReviews(mockReviews.length);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalReviews / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const endIndex = startIndex + reviewsPerPage;
  const currentReviews = reviews.slice(startIndex, endIndex);

  return (
    <div className="border-t pt-8 mt-8">
      <h2 className="text-2xl font-semibold mb-6">
        {totalReviews} reviews
      </h2>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-center mb-2">
                <div className="w-12 h-12 rounded-full bg-gray-200 mr-3"></div>
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
              <div className="h-4 bg-gray-200 rounded mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentReviews.map((review) => (
              <div key={review.id} className="border rounded-lg p-4">
                <div className="flex items-center mb-3">
                  <img
                    src={review.reviewer.avatar}
                    alt={review.reviewer.name}
                    className="w-12 h-12 rounded-full mr-3"
                  />
                  <div>
                    <h4 className="font-semibold">{review.reviewer.name}</h4>
                    <div className="flex items-center text-sm text-gray-600">
                      <span>{new Date(review.date).toLocaleDateString()}</span>
                      <span className="mx-2">•</span>
                      <div className="flex items-center">
                        <FiStar className="text-yellow-400 mr-1" />
                        <span>{review.rating.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-8 space-x-4">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-full border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <FiChevronLeft />
              </button>
              
              <div className="flex items-center space-x-2">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-full ${
                        currentPage === pageNum
                          ? 'bg-black text-white'
                          : 'border hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                {totalPages > 5 && (
                  <>
                    <span>...</span>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className={`w-10 h-10 rounded-full ${
                        currentPage === totalPages
                          ? 'bg-black text-white'
                          : 'border hover:bg-gray-50'
                      }`}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>
              
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-full border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};