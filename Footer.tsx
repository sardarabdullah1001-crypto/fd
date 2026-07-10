/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Minus, Check, HelpCircle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);
  const [showNotes, setShowNotes] = useState<boolean>(false);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddClick = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuantity(1); // Reset quantity selector
    }, 1800);
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-peach/25 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-brand-brown/5 flex flex-col group h-full">
      {/* Product Image Panel */}
      <div className="relative overflow-hidden aspect-square bg-brand-cream/40">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Absolute tags positioning */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          {product.tags.map(tag => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-lg bg-white/90 text-brand-brown border border-brand-peach/20 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Small badge representing category */}
        <span className="absolute bottom-3 right-3 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider bg-brand-brown/85 text-brand-cream rounded-md backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      {/* Info Panel */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div className="space-y-2">
          {/* Header name and price */}
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-serif text-base sm:text-lg font-bold text-brand-brown group-hover:text-brand-gold transition-colors leading-tight">
              {product.name}
            </h3>
            <span className="text-sm font-extrabold text-brand-brown bg-brand-peach/15 px-2.5 py-1 rounded-xl shrink-0">
              Rs. {product.price}
            </span>
          </div>

          <p className="text-xs text-brand-lightbrown leading-relaxed min-h-[48px]">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-brand-cream/80 space-y-3">
          {/* Chef's tip button */}
          {product.chefNotes && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotes(!showNotes)}
                className="text-[10px] text-brand-gold hover:text-brand-gold/80 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <HelpCircle size={12} />
                {showNotes ? "Hide Baker's Secret" : "Baker's Secret Tip"}
              </button>
              {showNotes && (
                <div className="absolute bottom-6 left-0 right-0 z-10 bg-brand-brown text-white text-[10px] p-2.5 rounded-xl shadow-lg border border-brand-peach/20 animate-fadeIn">
                  <p className="font-bold mb-0.5 text-brand-gold">👨‍🍳 Baker's recommendation:</p>
                  <p>{product.chefNotes}</p>
                </div>
              )}
            </div>
          )}

          {/* Interactive Buy Control */}
          <div className="flex items-center gap-2">
            {/* Quantity Counter */}
            <div className="flex items-center border border-brand-peach/30 rounded-xl bg-brand-cream/20 shrink-0">
              <button
                onClick={handleDecrement}
                disabled={quantity <= 1}
                className="p-2 text-brand-brown hover:bg-brand-peach/10 disabled:opacity-30 rounded-l-xl transition-all cursor-pointer"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center text-xs font-bold text-brand-brown">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-2 text-brand-brown hover:bg-brand-peach/10 rounded-r-xl transition-all cursor-pointer"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Main Add Button */}
            <button
              onClick={handleAddClick}
              disabled={added}
              className={`flex-grow py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer
                ${added 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-brand-brown hover:bg-brand-brown/95 text-white active:scale-95 shadow-md shadow-brand-brown/5'
                }`}
            >
              {added ? (
                <>
                  <Check size={14} />
                  Added!
                </>
              ) : (
                <>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
