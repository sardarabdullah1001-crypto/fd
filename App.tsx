/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Loader2, CheckCircle2, Clock, Flame, ShieldAlert, Gift, MapPin } from 'lucide-react';
import { Order } from '../types';

interface TrackingProps {
  lastPlacedOrder: Order | null;
}

export const Tracking: React.FC<TrackingProps> = ({ lastPlacedOrder }) => {
  const [searchId, setSearchId] = useState<string>(lastPlacedOrder ? lastPlacedOrder.id : 'GL-582914');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  // Simulated database lookup for some sample orders
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setLoading(true);
    setHasSearched(true);

    setTimeout(() => {
      // Check if it's the last placed order
      if (lastPlacedOrder && searchId.trim().toUpperCase() === lastPlacedOrder.id.toUpperCase()) {
        setSearchedOrder(lastPlacedOrder);
      } else if (searchId.trim().toUpperCase() === 'GL-582914') {
        // Sample order pre-loaded to let the user immediately experience tracking
        setSearchedOrder({
          id: 'GL-582914',
          customerName: 'Sardar Abdullah',
          phone: '03001234567',
          email: 'sardar@example.com',
          deliveryType: 'delivery',
          address: 'Phase 6, DHA, Lahore',
          preOrderDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          timeSlot: '02:00 PM - 04:00 PM',
          items: [
            {
              product: {
                id: 'b1',
                name: 'Dark Chocolate Fudge Brownie',
                price: 275,
                category: 'brownies',
                description: 'Our signature fudgy masterpiece with an ultra-shiny crinkle top, dense chocolatey core, and finished with flakes of organic sea salt.',
                tags: ['Best Seller', 'Fudgy'],
              },
              quantity: 2
            },
            {
              product: {
                id: 'c7',
                name: 'Chocolatechip Nuetella Cookie',
                price: 375,
                category: 'cookies',
                description: 'Our buttery chocolate chip dough stuffed with a giant, decadent, liquid Nutella core that flows when broken open.',
                tags: ['Nutella Stuffed', 'Best Seller', 'Gooey'],
              },
              quantity: 3
            }
          ],
          subtotal: 1675,
          deliveryFee: 150,
          total: 1825,
          paymentMethod: 'bank_transfer',
          status: 'preparing', // Received, Preparing, Baking, Ready
          createdAt: new Date().toISOString(),
        });
      } else {
        setSearchedOrder(null);
      }
      setLoading(false);
    }, 1200);
  };

  const getStatusStep = (status: Order['status']) => {
    switch (status) {
      case 'received': return 1;
      case 'preparing': return 2;
      case 'baking': return 3;
      case 'ready': return 4;
      default: return 1;
    }
  };

  const activeStep = searchedOrder ? getStatusStep(searchedOrder.status) : 1;

  const steps = [
    {
      step: 1,
      title: 'Order Confirmed',
      desc: 'Order received & ingredients allocated.',
      icon: CheckCircle2,
    },
    {
      step: 2,
      title: 'Preparing Batch',
      desc: 'Preparing premium cocoa, roasted nuts & chilled butter. (48 hrs prior)',
      icon: Clock,
    },
    {
      step: 3,
      title: 'In the Oven',
      desc: 'Baking fresh in small batches on your dispatch date.',
      icon: Flame,
    },
    {
      step: 4,
      title: 'Dispatched / Ready',
      desc: 'Carefully wrapped in gold ribbon & dispatched or ready for pick-up!',
      icon: Gift,
    },
  ];

  return (
    <section className="py-12 bg-white max-w-4xl mx-auto px-4">
      {/* Tracker Intro and Form */}
      <div className="text-center space-y-4 mb-8">
        <h2 className="font-serif text-3xl font-bold text-brand-brown">
          Track Your Fresh Batch
        </h2>
        <p className="text-sm text-brand-lightbrown max-w-xl mx-auto">
          Every order at Goldilocks is prepared individually. Enter your order ID (e.g. <strong>{lastPlacedOrder ? lastPlacedOrder.id : 'GL-582914'}</strong>) below to follow your baker's progress.
        </p>

        <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto pt-2">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-brand-lightbrown" />
            <input
              type="text"
              required
              placeholder="Enter Order ID (e.g. GL-582914)"
              value={searchId}
              onChange={e => setSearchId(e.target.value)}
              className="w-full bg-brand-cream/40 border border-brand-peach/30 pl-10 pr-4 py-3 rounded-xl text-xs text-brand-brown focus:outline-none focus:border-brand-gold transition-colors font-mono font-bold"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 rounded-xl bg-brand-brown hover:bg-brand-brown/95 text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : 'Search'}
          </button>
        </form>
      </div>

      {/* Tracker details display */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16 space-y-3">
          <Loader2 size={32} className="animate-spin text-brand-gold" />
          <p className="text-xs text-brand-lightbrown">Fetching your fresh oven status...</p>
        </div>
      )}

      {!loading && hasSearched && !searchedOrder && (
        <div className="bg-amber-50/50 border border-amber-200/50 rounded-2xl p-6 text-center max-w-md mx-auto space-y-3">
          <ShieldAlert className="mx-auto h-8 w-8 text-amber-600" />
          <h4 className="font-serif text-base font-bold text-brand-brown">Order ID Not Found</h4>
          <p className="text-xs text-brand-lightbrown">
            We couldn't locate order <strong>"{searchId}"</strong>. Please check your spelling or verify with the ID on your check-out summary. Remember, order IDs look like "GL-123456".
          </p>
        </div>
      )}

      {!loading && searchedOrder && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Order Details header */}
          <div className="bg-brand-cream/40 border border-brand-peach/20 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-brand-lightbrown block font-semibold uppercase tracking-wider text-[10px]">Order ID</span>
              <span className="font-mono text-sm font-bold text-brand-brown bg-brand-peach/25 px-2 py-0.5 rounded-md">
                {searchedOrder.id}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-brand-lightbrown block font-semibold uppercase tracking-wider text-[10px]">Pre-Order Date</span>
              <span className="font-bold text-brand-brown text-sm">
                {new Date(searchedOrder.preOrderDate).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-brand-lightbrown block font-semibold uppercase tracking-wider text-[10px]">Time Slot</span>
              <span className="font-bold text-brand-brown text-sm flex items-center gap-1">
                <Clock size={14} className="text-brand-gold" />
                {searchedOrder.timeSlot}
              </span>
            </div>
          </div>

          {/* Stepper Grid Visualizer */}
          <div className="relative py-8">
            {/* Background progress bar line */}
            <div className="absolute top-1/2 left-4 right-4 md:left-8 md:right-8 h-1 bg-gray-100 -translate-y-1/2 -z-10" />
            <div 
              className="absolute top-1/2 left-4 md:left-8 h-1 bg-brand-gold -translate-y-1/2 -z-10 transition-all duration-1000" 
              style={{ width: `${((activeStep - 1) / 3) * 100}%` }}
            />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
              {steps.map(s => {
                const isCompleted = s.step < activeStep;
                const isActive = s.step === activeStep;
                const StepIcon = s.icon;

                return (
                  <div key={s.step} className="flex md:flex-col items-center gap-3 md:gap-2 text-center relative bg-white md:bg-transparent p-3 md:p-0 rounded-xl border border-brand-cream md:border-transparent">
                    {/* Step bubble icon wrapper */}
                    <div className={`
                      h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center transition-all duration-500 shrink-0 border-2
                      ${isCompleted ? 'bg-brand-brown border-brand-brown text-white' : ''}
                      ${isActive ? 'bg-brand-gold border-brand-gold text-brand-brown scale-110 shadow-lg shadow-brand-gold/20 animate-pulse' : ''}
                      ${!isCompleted && !isActive ? 'bg-white border-gray-200 text-gray-300' : ''}
                    `}>
                      <StepIcon size={isActive ? 22 : 18} />
                    </div>

                    {/* Step descriptions */}
                    <div className="text-left md:text-center">
                      <h4 className={`text-xs font-bold ${isActive ? 'text-brand-brown' : 'text-brand-lightbrown'}`}>
                        {s.title}
                      </h4>
                      <p className="text-[10px] text-brand-lightbrown leading-tight mt-0.5 max-w-[150px] mx-auto">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary & Products list details inside Tracker */}
          <div className="border border-brand-cream rounded-2xl overflow-hidden shadow-xs bg-brand-cream/10 p-5">
            <h4 className="font-serif text-sm font-bold text-brand-brown border-b border-brand-peach/15 pb-2 mb-3">
              Batch Summary
            </h4>
            
            <div className="space-y-2.5">
              {searchedOrder.items.map(item => (
                <div key={item.product.id} className="flex justify-between items-center text-xs">
                  <span className="text-brand-brown">
                    <strong>{item.quantity}x</strong> {item.product.name}
                  </span>
                  <span className="font-semibold text-brand-lightbrown">
                    Rs. {item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-brand-peach/15 pt-2.5 mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-brand-lightbrown text-[11px]">
                <span>Fulfillment ({searchedOrder.deliveryType === 'delivery' ? 'Delivery' : 'Self-Pickup'}):</span>
                <span>{searchedOrder.deliveryFee > 0 ? `Rs. ${searchedOrder.deliveryFee}` : 'FREE'}</span>
              </div>
              <div className="flex justify-between font-bold text-brand-brown text-sm">
                <span>Total Value:</span>
                <span>Rs. {searchedOrder.total}</span>
              </div>
            </div>

            {searchedOrder.deliveryType === 'delivery' && searchedOrder.address && (
              <div className="mt-4 pt-3 border-t border-brand-peach/15 flex gap-2 text-[11px] text-brand-lightbrown leading-relaxed">
                <MapPin size={14} className="text-brand-gold shrink-0 mt-0.5" />
                <p>
                  <strong>Delivery Destination:</strong> {searchedOrder.address}
                </p>
              </div>
            )}
          </div>

        </div>
      )}

    </section>
  );
};
