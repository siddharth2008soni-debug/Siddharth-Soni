/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Star, Shield, Award, Gem, Truck, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, purity: string, size: string, stone?: string) => void;
}

export default function ProductQuickView({
  product,
  isOpen,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}: ProductQuickViewProps) {
  if (!isOpen || !product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedPurity, setSelectedPurity] = useState(product.purities[0] || '18K Yellow Gold');
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : 'One Size');
  const [selectedStone, setSelectedStone] = useState(product.stones ? product.stones[0] : undefined);
  const [addedMessage, setAddedMessage] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedPurity, selectedSize, selectedStone);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      onClose();
    }, 1500);
  };

  const stars = Array.from({ length: 5 }, (_, i) => {
    const isFilled = i < Math.floor(product.rating);
    return (
      <Star
        key={i}
        className={`h-4 w-4 ${isFilled ? 'fill-gold-500 text-gold-500' : 'text-zinc-700'}`}
      />
    );
  });

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-5xl bg-[#090909]/95 border border-gold/30 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col backdrop-blur-2xl"
      >
        {/* Close Button */}
        <button
          id="close-quickview-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black/60 p-2 text-zinc-400 hover:text-gold border border-gold/20 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto flex-1 no-scrollbar p-6 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
            
              {/* Image Gallery Column */}
              <div className="md:col-span-6 flex flex-col gap-4">
                {/* Main Image View */}
                <div className="relative aspect-square overflow-hidden bg-black border border-white/5">
                  <img
                    src={product.images[activeImageIndex] || 'https://picsum.photos/seed/jewel/600/600'}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Thumbnails Row */}
                {product.images.length > 1 && (
                  <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
                    {product.images.map((img, idx) => (
                      <button
                        id={`quickview-thumb-${idx}`}
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative aspect-square w-16 sm:w-20 overflow-hidden border transition-all ${
                          activeImageIndex === idx ? 'border-gold scale-95' : 'border-white/10'
                        }`}
                      >
                        <img src={img} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

            {/* Product Details Column */}
            <div className="md:col-span-6 flex flex-col">
              <span className="text-xs uppercase tracking-[0.25em] text-gold font-sans mb-1.5 block">
                {product.category}
              </span>
              
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-white tracking-wide mb-3 leading-tight">
                {product.name}
              </h2>

              {/* Ratings and review count */}
              <div className="flex items-center space-x-2.5 mb-6">
                <div className="flex">{stars}</div>
                <span className="text-xs text-zinc-400 font-sans">{product.rating} Rating ({product.reviewCount} Reviews)</span>
              </div>

              {/* Price display */}
              <div className="mb-6 pb-6 border-b border-white/5">
                <span className="text-xs text-zinc-500 block uppercase tracking-wider font-sans mb-1">Estimated Value</span>
                <span className="font-serif text-2xl sm:text-3xl font-light text-gold">
                  ${product.price.toLocaleString()} USD
                </span>
              </div>

              {/* Description */}
              <p className="text-zinc-300 text-sm font-sans font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Interactive Selections */}
              <div className="space-y-5 mb-8">
                {/* Purity selector */}
                <div>
                  <span className="text-xs uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2.5">
                    Select Metal Purity
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.purities.map((purity) => (
                      <button
                        id={`purity-selector-${purity.replace(/\s+/g, '-').toLowerCase()}`}
                        key={purity}
                        onClick={() => setSelectedPurity(purity)}
                        className={`px-3.5 py-1.5 text-xs font-sans border transition-all cursor-pointer ${
                          selectedPurity === purity
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-white/10 text-zinc-400 hover:border-gold/40'
                        }`}
                      >
                        {purity}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                {product.sizes && (
                  <div>
                    <span className="text-xs uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2.5">
                      Select Size / Length
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          id={`size-selector-${size.replace(/\s+/g, '-').toLowerCase()}`}
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 text-xs font-sans border min-w-[36px] transition-all cursor-pointer ${
                            selectedSize === size
                              ? 'border-gold bg-gold/10 text-gold'
                              : 'border-white/10 text-zinc-400 hover:border-gold/40'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom Stone Selectors */}
                {product.stones && (
                  <div>
                    <span className="text-xs uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2.5">
                      Center Stone Cut
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.stones.map((stone) => (
                        <button
                          id={`stone-selector-${stone.replace(/\s+/g, '-').toLowerCase()}`}
                          key={stone}
                          onClick={() => setSelectedStone(stone)}
                          className={`px-3.5 py-1.5 text-xs font-sans border transition-all cursor-pointer ${
                            selectedStone === stone
                              ? 'border-gold bg-gold/10 text-gold'
                              : 'border-white/10 text-zinc-400 hover:border-gold/40'
                          }`}
                        >
                          {stone}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Luxury Guarantee Badges */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-5 mb-8">
                <div className="flex items-center space-x-2.5">
                  <Award className="h-5 w-5 text-gold shrink-0" />
                  <div className="text-[10px] font-sans">
                    <span className="block text-white font-medium uppercase tracking-wider leading-none mb-0.5">GIA Certificate</span>
                    <span className="text-zinc-500">100% Insured Grading</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Gem className="h-5 w-5 text-gold shrink-0" />
                  <div className="text-[10px] font-sans">
                    <span className="block text-white font-medium uppercase tracking-wider leading-none mb-0.5">Conflict-Free</span>
                    <span className="text-zinc-500">Ethically Sourced Diamonds</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  id="quickview-add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={addedMessage}
                  className={`flex-1 py-3 text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 border transition-all duration-300 cursor-pointer ${
                    addedMessage
                      ? 'bg-gold border-gold text-black'
                      : 'border-gold bg-gold text-black hover:bg-gold-400'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{addedMessage ? 'Successfully Added to Cart' : 'Acquire Piece'}</span>
                </button>

                <button
                  id="quickview-wishlist-btn"
                  onClick={() => onToggleWishlist(product)}
                  className="border border-white/10 p-3 text-zinc-400 hover:text-gold hover:border-gold transition-all cursor-pointer"
                  aria-label="Add to wishlist"
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-gold text-gold' : ''}`} />
                </button>
              </div>
            </div>

          </div>

          {/* Technical Specifications Specs Grid */}
          <div className="mt-12 pt-8 border-t border-gold-900/15">
            <h4 className="font-serif text-lg font-light tracking-wide text-white mb-5 uppercase">
              Technical Specifications & Craftsmanship
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex justify-between border-b border-gold-900/10 py-2.5 text-xs font-sans">
                  <span className="text-zinc-400">{spec.label}</span>
                  <span className="text-gold-100 font-medium">{spec.value}</span>
                </div>
              ))}
              <div className="flex justify-between border-b border-gold-900/10 py-2.5 text-xs font-sans">
                <span className="text-zinc-400">Packaging</span>
                <span className="text-gold-100 font-medium">Bespoke Velvet Chest</span>
              </div>
              <div className="flex justify-between border-b border-gold-900/10 py-2.5 text-xs font-sans">
                <span className="text-zinc-400">Security Shipping</span>
                <span className="text-gold-100 font-medium">Fully Insured Express Courier</span>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
