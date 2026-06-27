/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Heart, Eye, ShoppingCart, Bell, X, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, purity: string, size: string, stone?: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (product: Product) => void;
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  isCompared = false,
  onToggleCompare,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [showPriceDropOverlay, setShowPriceDropOverlay] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Fallback if images array is empty
  const mainImage = product.images[0] || 'https://picsum.photos/seed/jewelry/400/400';
  const secondaryImage = product.images[1] || mainImage;

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Use default parameters
    const defaultPurity = product.purities[0] || '18K Yellow Gold';
    const defaultSize = product.sizes ? product.sizes[0] : 'One Size';
    onAddToCart(product, defaultPurity, defaultSize);

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const stars = Array.from({ length: 5 }, (_, i) => {
    const isFilled = i < Math.floor(product.rating);
    return (
      <Star
        key={i}
        className={`h-3 w-3 ${isFilled ? 'fill-gold-500 text-gold-500' : 'text-zinc-700'}`}
      />
    );
  });

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col glass-panel overflow-hidden transition-all duration-500 hover:scale-[1.01] hover:shadow-xl hover:shadow-gold-500/5"
    >
      {/* Absolute Badges & Compare */}
      <div className="absolute top-4 left-4 z-10 flex flex-col items-start gap-2 select-none">
        {product.badge && (
          <span className="rounded bg-black/80 backdrop-blur-md px-2.5 py-1 text-[9px] font-medium uppercase tracking-widest text-gold-100 border border-gold/30">
            {product.badge}
          </span>
        )}
        <button
          id={`compare-select-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare?.(product);
          }}
          className={`flex items-center space-x-1.5 rounded-none bg-black/85 backdrop-blur-md px-2 py-1 text-[9px] font-medium uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
            isCompared
              ? 'border-gold text-gold shadow-sm shadow-gold/20'
              : 'border-zinc-800 text-zinc-400 hover:text-gold hover:border-gold/30'
          }`}
          title="Compare specifications side-by-side"
        >
          <div className={`h-3 w-3 rounded-sm border flex items-center justify-center transition-colors ${isCompared ? 'bg-gold border-gold text-black' : 'border-zinc-600'}`}>
            {isCompared && (
              <svg viewBox="0 0 24 24" className="h-2 w-2 stroke-[3.5] stroke-black fill-none">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </div>
          <span className="font-sans text-[8.5px] tracking-wide">Compare</span>
        </button>
      </div>

      {/* Wishlist Button */}
      <button
        id={`wishlist-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className="absolute top-4 right-4 z-10 rounded-full bg-black/60 backdrop-blur-md p-2 text-zinc-400 hover:text-gold border border-gold/20 transition-all duration-300 hover:scale-110 cursor-pointer"
        aria-label="Add to wishlist"
      >
        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-gold text-gold' : ''}`} />
      </button>

      {/* Price Drop Alert Button */}
      <button
        id={`price-drop-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          setShowPriceDropOverlay(true);
        }}
        className="absolute top-[58px] right-4 z-10 rounded-full bg-black/60 backdrop-blur-md p-2 text-zinc-400 hover:text-gold border border-gold/20 transition-all duration-300 hover:scale-110 cursor-pointer"
        aria-label="Notify me of price drops"
        title="Notify me of price drops"
      >
        <Bell className="h-4 w-4" />
      </button>

      {/* Price Drop Notification Overlay */}
      <AnimatePresence>
        {showPriceDropOverlay && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={(e) => e.stopPropagation()} // Prevent clicking through to quick view
            className="absolute inset-0 z-30 bg-black/95 backdrop-blur-md p-5 flex flex-col justify-between border border-gold/30 text-left"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold-900/20 pb-3">
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4 text-gold" />
                <span className="font-serif text-[11px] uppercase tracking-[0.2em] text-white">
                  Price Alert
                </span>
              </div>
              <button
                id={`close-price-overlay-${product.id}`}
                onClick={() => {
                  setShowPriceDropOverlay(false);
                  setIsSubmitted(false);
                  setEmail('');
                }}
                className="text-zinc-500 hover:text-gold transition-colors p-1 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            {!isSubmitted ? (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) {
                    setIsSubmitted(true);
                    // Automatically clear after a short delay
                    setTimeout(() => {
                      setShowPriceDropOverlay(false);
                      setIsSubmitted(false);
                      setEmail('');
                    }, 3500);
                  }
                }}
                className="flex-1 flex flex-col justify-center space-y-4 my-auto"
              >
                <div className="space-y-1.5">
                  <h4 className="font-serif text-sm font-light text-zinc-100 tracking-wide line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-[10px] text-zinc-400 font-sans leading-relaxed">
                    We will notify you instantly at your email when the current price of <span className="text-gold-200">${product.price.toLocaleString()}</span> drops.
                  </p>
                </div>

                <div className="space-y-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950 border border-gold-900/40 text-zinc-200 placeholder-zinc-600 text-xs py-2 px-3 focus:outline-none focus:border-gold transition-colors font-sans rounded-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-400 text-black py-2 text-[10px] font-semibold uppercase tracking-widest transition-colors duration-300 cursor-pointer font-sans"
                  >
                    Set Price Alert
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center space-y-3"
              >
                <div className="h-10 w-10 rounded-full border border-gold/30 bg-gold/5 flex items-center justify-center">
                  <Check className="h-5 w-5 text-gold" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-xs uppercase tracking-widest text-white">
                    Alert Successfully Configured
                  </h4>
                  <p className="text-[10px] text-zinc-400 max-w-[200px] mx-auto font-sans leading-relaxed">
                    A confirmation registry message was sent to <span className="text-gold-200 block truncate">{email}</span>
                  </p>
                </div>
              </motion.div>
            )}

            {/* Footer */}
            <div className="text-[8px] text-zinc-600 font-sans text-center border-t border-gold-900/10 pt-2.5">
              Pradeep Jewellers Private Client Protection
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Image Area with Dual Zoom/Slide */}
      <div className="relative aspect-square overflow-hidden bg-black cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={isHovered ? secondaryImage : mainImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out scale-100 group-hover:scale-105"
        />

        {/* Quick-action overlay bar */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <motion.button
            id={`quickview-overlay-btn-${product.id}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex items-center space-x-1.5 bg-gold px-3.5 py-2 text-[10px] font-semibold uppercase tracking-widest text-black shadow-lg transition-colors hover:bg-gold-400 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Quick View</span>
          </motion.button>
        </div>
      </div>

      {/* Content description */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="text-[10px] uppercase tracking-[0.15em] text-gold font-sans mb-1 block">
          {product.category}
        </span>
        
        <h3 className="font-serif text-base sm:text-lg font-light text-white tracking-wide hover:text-gold transition-colors cursor-pointer mb-2 line-clamp-1" onClick={() => onQuickView(product)}>
          {product.name}
        </h3>

        {/* Rating Row */}
        <div className="flex items-center space-x-1.5 mb-3">
          <div className="flex">{stars}</div>
          <span className="text-[10px] text-zinc-500 font-sans">({product.reviewCount})</span>
        </div>

        {/* Price and Add to Cart Button */}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gold/10">
          <div>
            <span className="text-[10px] text-zinc-500 block uppercase tracking-wider font-sans leading-none mb-1">Price</span>
            <span className="font-serif text-base sm:text-lg font-light text-gold-100">
              ${product.price.toLocaleString()}
            </span>
          </div>

          <motion.button
            id={`add-to-cart-btn-${product.id}`}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCartClick}
            className={`flex items-center space-x-1.5 border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] transition-all duration-300 ${
              addedAnimation
                ? 'bg-gold border-gold text-black'
                : 'border-gold/30 hover:border-gold bg-transparent text-gold hover:text-black hover:bg-gold'
            }`}
          >
            <ShoppingCart className="h-3 w-3" />
            <span>{addedAnimation ? 'Added' : 'Add'}</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
