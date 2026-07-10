/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { IMAGES } from '../data';

interface HeroProps {
  onExploreMenu: () => void;
  onPreOrderSelect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onPreOrderSelect }) => {
  return (
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-24 bg-brand-cream bg-[radial-gradient(#fcdcb2_1px,transparent_1px)] [background-size:24px_24px] [background-opacity:0.2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text details */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-peach/25 border border-brand-peach/40 text-brand-brown text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} className="text-brand-gold animate-spin" style={{ animationDuration: '4s' }} />
              Pakistan's Premier Microbakery
            </div>

            <h1 
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-brand-brown tracking-tight leading-[1.1]"
              style={{ fontFamily: '"Playfair Display", "Georgia", serif' }}
            >
              Fudgy Brownies & <br />
              <span className="text-brand-gold italic">Gooey Cookies</span> <br />
              Baked Fresh to Order
            </h1>

            <p className="text-base sm:text-lg text-brand-lightbrown max-w-2xl leading-relaxed">
              At Goldilocks Microbakery, we believe indulgence is an art form. We handcraft Pakistan's premium fudgy brownies and thick, NYC-style cookies from scratch, using imported single-origin chocolate, pure real butter, and zero preservatives.
            </p>

            {/* Micro details highlights */}
            <div className="grid grid-cols-3 gap-4 w-full py-4 border-y border-brand-peach/30 my-2">
              <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/60">
                <ShieldCheck size={20} className="text-brand-gold mb-1" />
                <span className="text-xs font-bold text-brand-brown">Premium Only</span>
                <span className="text-[10px] text-brand-lightbrown mt-0.5">Real Belgian Choc</span>
              </div>
              <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/60">
                <Clock size={20} className="text-brand-gold mb-1" />
                <span className="text-xs font-bold text-brand-brown">48-Hr Prep</span>
                <span className="text-[10px] text-brand-lightbrown mt-0.5">Baked Fresh for You</span>
              </div>
              <div className="flex flex-col items-center text-center p-2 rounded-xl bg-white/60">
                <Award size={20} className="text-brand-gold mb-1" />
                <span className="text-xs font-bold text-brand-brown">100% Pure Butter</span>
                <span className="text-[10px] text-brand-lightbrown mt-0.5">Dense & Decadent</span>
              </div>
            </div>

            {/* Dual CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={onPreOrderSelect}
                className="px-8 py-4 rounded-xl bg-brand-brown hover:bg-brand-brown/95 text-white font-semibold transition-all shadow-lg shadow-brand-brown/15 hover:shadow-xl hover:shadow-brand-brown/20 flex items-center justify-center gap-2 cursor-pointer group"
              >
                Schedule Pre-Order
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={onExploreMenu}
                className="px-8 py-4 rounded-xl bg-white hover:bg-brand-peach/10 border border-brand-peach/40 text-brand-brown font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                View Premium Menu
              </button>
            </div>
          </div>

          {/* Hero premium image stack with frames */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Background design accents */}
            <div className="absolute w-72 h-72 bg-brand-peach/30 rounded-full blur-3xl -z-10" />
            <div className="absolute w-40 h-40 bg-brand-gold/20 rounded-full blur-2xl -z-10 bottom-0 right-0" />

            <div className="relative p-3 bg-white rounded-3xl border border-brand-peach/25 shadow-2xl shadow-brand-brown/10 max-w-sm sm:max-w-md transition-transform duration-500 hover:rotate-1">
              <img
                src={IMAGES.hero}
                alt="Goldilocks gourmet brownie and cookie stack"
                className="rounded-2xl object-cover aspect-[4/3] w-full"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating review/info bubble */}
              <div className="absolute -bottom-5 -left-5 bg-brand-brown text-white p-3.5 rounded-2xl shadow-xl border border-brand-peach/20 max-w-[200px] hidden sm:block">
                <p className="text-[11px] font-medium leading-relaxed italic">
                  "The fudge brownies are incredible. Rich, moist, perfectly sweet!"
                </p>
                <div className="flex items-center justify-between mt-2 text-[10px] text-brand-peach">
                  <span className="font-bold">— Aisha K.</span>
                  <span className="text-brand-gold font-bold">★★★★★</span>
                </div>
              </div>

              {/* Floating count tag */}
              <div className="absolute -top-4 -right-4 bg-brand-gold text-brand-brown font-serif font-bold text-sm px-4 py-2.5 rounded-2xl shadow-lg border border-white transform rotate-6">
                100% Homemade
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
