/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingCart, Star, Scale, ArrowRightLeft, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveProduct: (product: Product) => void;
  onClearAll: () => void;
  onAddToCart: (product: Product, purity: string, size: string, stone?: string) => void;
}

export function CompareModal({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveProduct,
  onClearAll,
  onAddToCart,
}: CompareModalProps) {
  if (!isOpen) return null;

  // Extract all unique spec labels from the products being compared
  const uniqueSpecLabels = Array.from(
    new Set(
      comparedProducts.flatMap((p) => p.specs?.map((s) => s.label) || [])
    )
  );

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => {
      const isFilled = i < Math.floor(rating);
      return (
        <Star
          key={i}
          className={`h-3 w-3 ${isFilled ? 'fill-gold-500 text-gold-500' : 'text-zinc-800'}`}
        />
      );
    });
  };

  const handleAddToCart = (product: Product) => {
    const defaultPurity = product.purities[0] || '18K Yellow Gold';
    const defaultSize = product.sizes ? product.sizes[0] : 'One Size';
    onAddToCart(product, defaultPurity, defaultSize);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-6xl h-[85vh] md:h-[80vh] flex flex-col bg-luxury-black border border-gold-900/30 overflow-hidden shadow-2xl rounded-none z-10"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gold-900/15 bg-black/40">
            <div className="flex items-center space-x-3">
              <Scale className="h-5 w-5 text-gold animate-pulse-slow" />
              <div>
                <span className="font-serif text-sm uppercase tracking-[0.25em] text-white font-light block">
                  PRADEEP JEWELLERS
                </span>
                <span className="text-[10px] tracking-[0.15em] text-gold uppercase block font-sans">
                  Specification Comparison
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {comparedProducts.length > 0 && (
                <button
                  id="compare-clear-all"
                  onClick={onClearAll}
                  className="flex items-center space-x-1.5 px-3 py-1.5 border border-red-950/40 text-red-400 hover:text-red-300 hover:bg-red-950/20 text-[10px] uppercase tracking-widest transition-all cursor-pointer font-sans"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Clear Selection</span>
                </button>
              )}
              <button
                id="compare-modal-close"
                onClick={onClose}
                className="rounded-full border border-gold-900/20 bg-black/40 p-2 text-zinc-400 hover:text-gold transition-colors duration-300 cursor-pointer"
                aria-label="Close comparison view"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-custom bg-gradient-to-b from-luxury-black to-black/80">
            {comparedProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                <div className="h-16 w-16 rounded-full border border-gold/15 flex items-center justify-center bg-gold/5">
                  <ArrowRightLeft className="h-7 w-7 text-gold/60" />
                </div>
                <h3 className="font-serif text-lg text-zinc-300 font-light tracking-wide">
                  No Acquisitions Selected For Comparison
                </h3>
                <p className="max-w-md text-xs text-zinc-500 font-sans leading-relaxed">
                  To view comparison side-by-side, please close this screen and click "Compare" on two or more jewellery creations in our collections.
                </p>
                <button
                  id="compare-close-empty"
                  onClick={onClose}
                  className="border border-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold bg-transparent hover:bg-gold hover:text-black transition-all cursor-pointer font-sans"
                >
                  Return to Collection
                </button>
              </div>
            ) : (
              <div className="min-w-full overflow-x-auto">
                <div className="grid gap-4" style={{ gridTemplateColumns: `180px repeat(${comparedProducts.length}, minmax(220px, 1fr))` }}>
                  
                  {/* Left Spacer Row for headings */}
                  <div className="sticky left-0 bg-luxury-black/90 z-20 flex items-end pb-6 border-b border-gold-900/10">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-sans font-semibold">
                      Specifications
                    </span>
                  </div>

                  {/* Product Cards Row */}
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="relative flex flex-col bg-black/40 border border-gold-900/10 p-4 pb-6 group transition-all duration-300 hover:border-gold/30">
                      {/* Delete button */}
                      <button
                        id={`compare-remove-${product.id}`}
                        onClick={() => onRemoveProduct(product)}
                        className="absolute top-2 right-2 z-10 bg-black/80 text-zinc-400 hover:text-red-400 p-1.5 rounded-none border border-zinc-800 hover:border-red-950 transition-all cursor-pointer"
                        title="Remove from comparison"
                      >
                        <X className="h-3 w-3" />
                      </button>

                      {/* Product Image */}
                      <div className="aspect-square w-full overflow-hidden bg-zinc-950 mb-4 border border-zinc-900">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>

                      {/* Category */}
                      <span className="text-[8px] uppercase tracking-widest text-gold font-sans mb-1 block">
                        {product.category}
                      </span>

                      {/* Name */}
                      <h4 className="font-serif text-sm font-light text-white tracking-wide mb-1.5 h-10 line-clamp-2">
                        {product.name}
                      </h4>

                      {/* Rating */}
                      <div className="flex items-center space-x-1.5 mb-3">
                        <div className="flex">{renderStars(product.rating)}</div>
                        <span className="text-[9px] text-zinc-500 font-sans">({product.reviewCount})</span>
                      </div>

                      {/* Price */}
                      <div className="mb-4">
                        <span className="text-[9px] text-zinc-500 block uppercase tracking-wider font-sans leading-none mb-1">Curation Price</span>
                        <span className="font-serif text-base text-gold-100 font-light">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>

                      {/* Add To Cart */}
                      <button
                        id={`compare-add-${product.id}`}
                        onClick={() => handleAddToCart(product)}
                        className="w-full flex items-center justify-center space-x-1.5 border border-gold/30 hover:border-gold bg-transparent hover:bg-gold text-gold hover:text-black py-2 px-3 text-[10px] font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer font-sans"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  ))}

                  {/* Core Properties rows */}
                  
                  {/* Row: Collection */}
                  <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                    Collection
                  </div>
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-xs text-zinc-200">
                      {product.collection || '—'}
                    </div>
                  ))}

                  {/* Row: Carat Weight */}
                  <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                    Carat Weight
                  </div>
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-xs text-zinc-200 font-semibold text-gold-200">
                      {product.carat || '—'}
                    </div>
                  ))}

                  {/* Row: Purities */}
                  <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                    Available Metals
                  </div>
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-[11px] text-zinc-300 leading-relaxed">
                      {product.purities ? product.purities.join(', ') : '—'}
                    </div>
                  ))}

                  {/* Row: Sizes */}
                  <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                    Available Sizes
                  </div>
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-[11px] text-zinc-300">
                      {product.sizes ? product.sizes.join(', ') : '—'}
                    </div>
                  ))}

                  {/* Row: Stones/Cut */}
                  <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                    Diamond Settings
                  </div>
                  {comparedProducts.map((product) => (
                    <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-[11px] text-zinc-300 leading-relaxed">
                      {product.stones ? product.stones.join(', ') : '—'}
                    </div>
                  ))}

                  {/* Dynamic Custom Specs from each product's `specs` array */}
                  {uniqueSpecLabels.map((label) => (
                    <React.Fragment key={label}>
                      {/* Label block (first column) */}
                      <div className="sticky left-0 bg-luxury-black/95 z-20 py-3.5 border-b border-gold-900/10 flex items-center pr-4 font-sans text-xs text-zinc-400 font-medium">
                        {label}
                      </div>
                      
                      {/* Value block for each product */}
                      {comparedProducts.map((product) => {
                        const matchedSpec = product.specs?.find((s) => s.label === label);
                        return (
                          <div key={product.id} className="py-3.5 border-b border-gold-900/10 font-sans text-xs text-zinc-300">
                            {matchedSpec ? matchedSpec.value : '—'}
                          </div>
                        );
                      })}
                    </React.Fragment>
                  ))}

                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gold-900/15 bg-black/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] text-zinc-500 font-sans">
            <div className="flex items-center space-x-1.5">
              <AlertCircle className="h-3.5 w-3.5 text-gold-500/80" />
              <span>Prices listed are subject to market gold and stone fluctuations. All items are hand-selected conflict-free.</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>Secured Encryption Standard</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

interface CompareFloatingBarProps {
  comparedProducts: Product[];
  onRemoveProduct: (product: Product) => void;
  onClearAll: () => void;
  onOpenCompare: () => void;
}

export function CompareFloatingBar({
  comparedProducts,
  onRemoveProduct,
  onClearAll,
  onOpenCompare,
}: CompareFloatingBarProps) {
  if (comparedProducts.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4"
    >
      <div className="bg-black/90 backdrop-blur-xl border border-gold-500/30 p-3 sm:p-4 shadow-2xl flex items-center justify-between gap-4 relative overflow-hidden">
        {/* Decorative gold hairline running on top */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent" />
        
        <div className="flex items-center space-x-3 sm:space-x-4 overflow-x-auto scrollbar-none pr-2">
          <div className="flex flex-col flex-shrink-0">
            <span className="font-serif text-[11px] tracking-widest text-white uppercase block">
              Acquisitions
            </span>
            <span className="font-sans text-[8.5px] text-gold uppercase tracking-wider block">
              {comparedProducts.length} selected ({Math.min(4, comparedProducts.length)}/4 max)
            </span>
          </div>

          {/* Vertical Separator */}
          <div className="h-8 w-[1px] bg-zinc-800 flex-shrink-0" />

          {/* Thumbnails list */}
          <div className="flex items-center space-x-2">
            {comparedProducts.map((product) => (
              <div key={product.id} className="relative h-10 w-10 border border-zinc-800 bg-zinc-950 flex-shrink-0 group">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  id={`bar-remove-${product.id}`}
                  onClick={() => onRemoveProduct(product)}
                  className="absolute -top-1.5 -right-1.5 h-4 w-4 bg-red-950 border border-red-500/40 text-red-200 hover:text-red-100 flex items-center justify-center text-[8px] rounded-full cursor-pointer shadow"
                  title="Remove from compare"
                >
                  <X className="h-2 w-2" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-2.5 flex-shrink-0">
          <button
            id="bar-clear-all"
            onClick={onClearAll}
            className="text-[9px] uppercase tracking-widest text-zinc-500 hover:text-red-400 transition-colors cursor-pointer font-sans"
          >
            Clear
          </button>
          
          <button
            id="bar-compare-now"
            onClick={onOpenCompare}
            disabled={comparedProducts.length < 1}
            className="flex items-center space-x-1.5 bg-gold border border-gold hover:bg-gold-400 text-black px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-sans shadow-lg shadow-gold/10"
          >
            <ArrowRightLeft className="h-3 w-3" />
            <span>Compare {comparedProducts.length > 1 ? 'Now' : ''}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
