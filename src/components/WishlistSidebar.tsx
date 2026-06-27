/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistSidebarProps {
  wishlist: Product[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onAddToCart: (product: Product, purity: string, size: string) => void;
}

export default function WishlistSidebar({
  wishlist,
  isOpen,
  onClose,
  onRemoveItem,
  onAddToCart,
}: WishlistSidebarProps) {
  const handleMoveToCart = (product: Product) => {
    const purity = product.purities[0] || '18K Yellow Gold';
    const size = product.sizes ? product.sizes[0] : 'One Size';
    onAddToCart(product, purity, size);
    onRemoveItem(product.id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-black/95 border-l border-white/5 text-white shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex h-20 items-center justify-between border-b border-white/5 px-6 sm:px-8">
              <div className="flex items-center space-x-2.5">
                <Heart className="h-5 w-5 text-gold fill-gold/10" />
                <h3 className="font-serif text-lg uppercase tracking-[0.15em] text-white">
                  Curated Wishlist
                </h3>
                {wishlist.length > 0 && (
                  <span className="bg-gold/10 px-2.5 py-0.5 text-xs text-gold border border-gold/30">
                    {wishlist.length}
                  </span>
                )}
              </div>
              <button
                id="close-wishlist-btn"
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* List area */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 sm:p-8">
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="rounded-full bg-luxury-charcoal p-6 border border-gold-900/10 mb-5">
                    <Heart className="h-10 w-10 text-zinc-600" />
                  </div>
                  <h4 className="font-serif text-lg font-light text-zinc-300 tracking-wide mb-2">
                    Wishlist is Empty
                  </h4>
                  <p className="max-w-[240px] text-xs text-zinc-500 leading-relaxed mb-6 font-sans">
                    Save pieces you desire by tapping the heart icon on any card.
                  </p>
                  <button
                    id="wishlist-shop-btn"
                    onClick={onClose}
                    className="border border-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold hover:text-black transition-all cursor-pointer"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {wishlist.map((item) => (
                    <div
                      id={`wishlist-item-${item.id}`}
                      key={item.id}
                      className="flex items-start gap-4 border-b border-gold-900/10 pb-5"
                    >
                      {/* Product Thumbnail */}
                      <div className="h-16 w-16 shrink-0 overflow-hidden bg-black border border-white/10">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-light text-white tracking-wide truncate">
                          {item.name}
                        </h4>
                        <span className="text-xs text-gold block mt-1 font-serif">
                          ${item.price.toLocaleString()}
                        </span>

                        <div className="mt-3 flex items-center space-x-3.5">
                          {/* Move to Cart */}
                          <button
                            id={`wishlist-move-to-cart-${item.id}`}
                            onClick={() => handleMoveToCart(item)}
                            className="flex items-center space-x-1.5 text-[10px] font-sans font-medium uppercase tracking-wider text-gold hover:text-white transition-colors cursor-pointer"
                          >
                            <ShoppingCart className="h-3 w-3" />
                            <span>Acquire Piece</span>
                          </button>

                          {/* Delete */}
                          <button
                            id={`wishlist-remove-${item.id}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-500 hover:text-red-400 p-1 transition-colors cursor-pointer"
                            aria-label="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-white/5 p-6 text-center text-xs text-zinc-500 font-sans tracking-wide">
              Selected pieces are saved on your device local storage.
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
