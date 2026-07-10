/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, Star, Clock, Compass, FileText } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartItemsCount: number;
  onCartOpen: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartItemsCount,
  onCartOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-brand-cream/95 backdrop-blur-md border-b border-brand-peach/35 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setActiveTab('home')}
        >
          <Logo showText={true} textSize="text-lg md:text-xl" iconSize={36} className="!flex-row gap-2" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5
              ${activeTab === 'home' ? 'bg-brand-brown text-white font-semibold' : 'text-brand-brown hover:bg-brand-peach/15'}`}
          >
            <Compass size={16} />
            Explore
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5
              ${activeTab === 'menu' ? 'bg-brand-brown text-white font-semibold' : 'text-brand-brown hover:bg-brand-peach/15'}`}
          >
            <FileText size={16} />
            Menu
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5
              ${activeTab === 'reviews' ? 'bg-brand-brown text-white font-semibold' : 'text-brand-brown hover:bg-brand-peach/15'}`}
          >
            <Star size={16} />
            Reviews
          </button>
          <button
            onClick={() => setActiveTab('track')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5
              ${activeTab === 'track' ? 'bg-brand-brown text-white font-semibold' : 'text-brand-brown hover:bg-brand-peach/15'}`}
          >
            <Clock size={16} />
            Track Order
          </button>
        </nav>

        {/* Shopping Cart Indicator */}
        <div className="flex items-center gap-3">
          <button
            onClick={onCartOpen}
            className="relative p-2.5 rounded-full bg-brand-brown hover:bg-brand-brown/90 text-white transition-all shadow-md shadow-brand-brown/10 flex items-center gap-1 md:gap-2 cursor-pointer scale-100 hover:scale-105 active:scale-95"
            id="shopping-cart-btn"
          >
            <ShoppingBag size={18} />
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">Cart</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-brand-brown font-bold text-[10px] ring-2 ring-brand-cream animate-pulse">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Very Premium UI) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-brand-cream border-t border-brand-peach/30 py-2 px-4 flex items-center justify-around z-50 shadow-lg">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition-all cursor-pointer
            ${activeTab === 'home' ? 'text-brand-gold font-bold scale-105' : 'text-brand-brown/75'}`}
        >
          <Compass size={18} />
          <span>Explore</span>
        </button>
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition-all cursor-pointer
            ${activeTab === 'menu' ? 'text-brand-gold font-bold scale-105' : 'text-brand-brown/75'}`}
        >
          <FileText size={18} />
          <span>Menu</span>
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition-all cursor-pointer
            ${activeTab === 'reviews' ? 'text-brand-gold font-bold scale-105' : 'text-brand-brown/75'}`}
        >
          <Star size={18} />
          <span>Reviews</span>
        </button>
        <button
          onClick={() => setActiveTab('track')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-medium transition-all cursor-pointer
            ${activeTab === 'track' ? 'text-brand-gold font-bold scale-105' : 'text-brand-brown/75'}`}
        >
          <Clock size={18} />
          <span>Track</span>
        </button>
      </div>
    </header>
  );
};
