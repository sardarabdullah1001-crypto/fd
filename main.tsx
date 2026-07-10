/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquareCode, Check, Send, Sparkles } from 'lucide-react';
import { MOCK_REVIEWS, PRODUCTS } from '../data';
import { Review } from '../types';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [name, setName] = useState<string>('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [itemBought, setItemBought] = useState<string>(PRODUCTS[0].name);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `r-${Date.now()}`,
      name,
      rating,
      comment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      verified: true,
      itemBought,
    };

    setReviews(prev => [newReview, ...prev]);
    setSubmitted(true);
    
    // Reset form after a small delay
    setTimeout(() => {
      setName('');
      setRating(5);
      setComment('');
      setItemBought(PRODUCTS[0].name);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <section className="py-12 bg-white max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column - Review List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl font-bold text-brand-brown">
              What Our Patrons Say
            </h2>
            <p className="text-sm text-brand-lightbrown">
              Every brownie slab and cookie batch is customized to perfection. Here is the real-time feedback from our lovely Pakistani food community.
            </p>
          </div>

          <div className="space-y-4">
            {reviews.map(review => (
              <div 
                key={review.id} 
                className="bg-brand-cream/30 p-5 rounded-2xl border border-brand-peach/15 shadow-2xs relative hover:border-brand-peach/30 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-brand-brown text-sm">{review.name}</h4>
                    <p className="text-[10px] text-brand-lightbrown">{review.date}</p>
                  </div>
                  <div className="flex gap-0.5 text-brand-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        fill={i < review.rating ? 'currentColor' : 'none'} 
                        className={i < review.rating ? 'text-brand-gold' : 'text-gray-200'} 
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-brand-brown/90 mt-3 leading-relaxed">
                  "{review.comment}"
                </p>

                <div className="mt-3.5 pt-2.5 border-t border-brand-cream/60 flex items-center justify-between text-[10px]">
                  <span className="text-brand-lightbrown">
                    Purchased: <strong className="text-brand-brown">{review.itemBought}</strong>
                  </span>
                  {review.verified && (
                    <span className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                      <Check size={10} /> Verified Order
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Submit Review Form */}
        <div className="lg:col-span-5">
          <div className="bg-brand-cream/40 border border-brand-peach/25 rounded-3xl p-6 shadow-xs sticky top-24">
            <div className="flex items-center gap-2 mb-4 text-brand-brown">
              <Sparkles size={18} className="text-brand-gold" />
              <h3 className="font-serif text-lg font-bold">Leave Your Feedback</h3>
            </div>

            <p className="text-xs text-brand-lightbrown leading-relaxed mb-5">
              Did you order a custom box? Tell us about your sweet experiences! We love perfecting our recipes based on your critique.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Abdullah Khan"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-white border border-brand-peach/35 p-3 rounded-xl text-xs text-brand-brown focus:outline-none focus:border-brand-gold transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-brown block">
                  Product Enjoyed
                </label>
                <select
                  value={itemBought}
                  onChange={e => setItemBought(e.target.value)}
                  className="w-full bg-white border border-brand-peach/35 p-3 rounded-xl text-xs text-brand-brown focus:outline-none focus:border-brand-gold transition-colors"
                >
                  {PRODUCTS.map(p => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-brown block">
                  Rating
                </label>
                <div className="flex gap-2.5 py-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-brand-gold transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star 
                        size={24} 
                        fill={star <= rating ? 'currentColor' : 'none'} 
                        className={star <= rating ? 'text-brand-gold' : 'text-gray-300'} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-brown">
                  Review Details
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about the texture, fudginess, sweetness, and delivery..."
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  className="w-full bg-white border border-brand-peach/35 p-3 rounded-xl text-xs text-brand-brown focus:outline-none focus:border-brand-gold transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer
                  ${submitted 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-brand-brown hover:bg-brand-brown/95 active:scale-95 shadow-md shadow-brand-brown/10'}`}
              >
                {submitted ? (
                  <>
                    <Check size={14} /> Submitted with Thanks!
                  </>
                ) : (
                  <>
                    <Send size={12} /> Send Review
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
