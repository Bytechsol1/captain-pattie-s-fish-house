import React, { useState } from 'react';
import { Star, Quote, Send, X } from 'lucide-react';
import { REVIEWS } from '../constants';
import { Review } from '../types';

const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [isWriting, setIsWriting] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    title: '',
    content: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now().toString(),
      author: formData.name || 'Anonymous',
      location: formData.location,
      date: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
      source: 'Website',
      rating: formData.rating,
      title: formData.title,
      content: formData.content
    };

    setReviews([newReview, ...reviews]);
    setIsWriting(false);
    setFormData({ name: '', location: '', rating: 5, title: '', content: '' });
  };

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-extrabold text-ocean-900 sm:text-5xl">
            Guest Reviews
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            See what our diners are saying about their experience.
          </p>
          
          <button 
            onClick={() => setIsWriting(!isWriting)}
            className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all duration-300"
          >
            {isWriting ? 'Cancel Review' : 'Write a Review'}
          </button>
        </div>

        {/* Review Form */}
        {isWriting && (
          <div className="max-w-2xl mx-auto mb-16 bg-sand-50 rounded-2xl p-8 shadow-lg border border-orange-100 animate-fade-in-down">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-ocean-900 font-serif">Share your experience</h3>
              <button onClick={() => setIsWriting(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-orange-500 focus:ring-orange-500"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location (Optional)</label>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-orange-500 focus:ring-orange-500"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    placeholder="City, State"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({...formData, rating: star})}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Review Title</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-orange-500 focus:ring-orange-500"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="Summarize your visit"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Review</label>
                <textarea
                  required
                  rows={4}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-3 border focus:border-orange-500 focus:ring-orange-500"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  placeholder="Tell us about the food, service, and atmosphere..."
                />
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-ocean-800 hover:bg-ocean-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ocean-500 transition-colors"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Review
              </button>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-sand-50 rounded-xl p-8 shadow-sm border border-sand-200 hover:shadow-md transition-shadow flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded ${
                  review.source === 'Website' ? 'bg-ocean-100 text-ocean-800' : 'bg-gray-100 text-gray-500'
                }`}>
                  {review.source}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif">{review.title}</h3>
              <div className="relative flex-grow">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-orange-100 transform -scale-x-100" />
                <p className="text-gray-600 relative z-10 pl-6 italic mb-4 leading-relaxed">
                  "{review.content}"
                </p>
              </div>

              <div className="border-t border-sand-200 pt-4 flex justify-between items-end mt-4">
                <div>
                    <p className="font-bold text-ocean-900">{review.author}</p>
                    {review.location && <p className="text-xs text-gray-500">{review.location}</p>}
                </div>
                <p className="text-sm text-gray-400">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <a 
                href="#" 
                className="text-orange-600 font-bold hover:text-orange-700 hover:underline inline-flex items-center gap-1"
            >
                Read more on TripAdvisor <span aria-hidden="true">&raquo;</span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;