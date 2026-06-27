/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldAlert, Tag } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSidebarProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0); // decimal e.g., 0.10 for 10%

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const formatted = promoCode.trim().toUpperCase();
    if (formatted === 'ATELIERGOLD' || formatted === 'ATELIER10') {
      setAppliedPromo(formatted);
      setPromoDiscount(0.10); // 10% discount
    } else if (formatted === 'EXCLUSIVITY') {
      setAppliedPromo(formatted);
      setPromoDiscount(0.15); // 15% discount
    } else {
      alert('Valid codes are: ATELIERGOLD (10% off) or EXCLUSIVITY (15% off)');
    }
    setPromoCode('');
  };

  const discountAmount = subtotal * promoDiscount;
  const total = subtotal - discountAmount;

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

          {/* Cart sliding drawer */}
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
                <ShoppingBag className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-lg uppercase tracking-[0.15em] text-white">
                  Acquisitions Cart
                </h3>
                {cart.length > 0 && (
                  <span className="bg-gold/10 px-2.5 py-0.5 text-xs text-gold border border-gold/30">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 sm:p-8">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="rounded-full bg-luxury-charcoal p-6 border border-gold-900/10 mb-5">
                    <ShoppingBag className="h-10 w-10 text-zinc-600" />
                  </div>
                  <h4 className="font-serif text-lg font-light text-zinc-300 tracking-wide mb-2">
                    Your Pradeep Jewellers Cart is Empty
                  </h4>
                  <p className="max-w-[240px] text-xs text-zinc-500 leading-relaxed mb-6 font-sans">
                    Discover handcrafted diamond rings and heirloom bracelets waiting for you.
                  </p>
                  <button
                    id="cart-shop-now-btn"
                    onClick={onClose}
                    className="border border-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold hover:text-black transition-all cursor-pointer"
                  >
                    Explore Creations
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <div
                      id={`cart-item-${item.id}`}
                      key={item.id}
                      className="flex items-start gap-4 border-b border-gold-900/10 pb-5"
                    >
                      {/* Product Thumbnail */}
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-black border border-white/10">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Product Information */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-light text-white tracking-wide truncate">
                          {item.product.name}
                        </h4>
                        
                        {/* Selected Meta Details */}
                        <div className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-zinc-400 font-sans">
                          <span>{item.selectedPurity}</span>
                          <span>•</span>
                          <span>Size: {item.selectedSize}</span>
                          {item.selectedStone && (
                            <>
                              <span>•</span>
                              <span>Cut: {item.selectedStone}</span>
                            </>
                          )}
                        </div>

                        {/* Quantity controls */}
                        <div className="mt-3 flex items-center space-x-3">
                          <div className="flex items-center border border-white/10 bg-black/40 px-1.5 py-0.5">
                            <button
                              id={`qty-minus-${item.id}`}
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 text-zinc-500 hover:text-gold cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-gold">
                              {item.quantity}
                            </span>
                            <button
                              id={`qty-plus-${item.id}`}
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 text-zinc-500 hover:text-gold cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            id={`qty-remove-${item.id}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-500 hover:text-red-400 p-1 cursor-pointer transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right">
                        <span className="font-serif text-sm font-light text-gold">
                          ${(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary - pinned to bottom */}
            {cart.length > 0 && (
              <div className="border-t border-white/5 bg-[#0a0a0a]/90 px-6 py-6 sm:px-8">
                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="mb-5 flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3.5 top-2.5 h-4 w-4 text-gold/50" />
                    <input
                      type="text"
                      placeholder="ENTER PROMO CODE"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full border border-white/10 bg-black/60 py-2 pl-10 pr-4 text-[11px] font-sans text-white tracking-widest focus:border-gold focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="border border-gold/40 px-4 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-gold hover:text-black transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {/* Subtotals & Calculations */}
                <div className="space-y-2.5 mb-6 text-xs font-sans">
                  <div className="flex justify-between text-zinc-400">
                    <span>Acquisitions Total</span>
                    <span className="text-white">${subtotal.toLocaleString()}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-gold">
                      <span className="flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        Discount ({appliedPromo} - {Math.round(promoDiscount * 100)}%)
                      </span>
                      <span>-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-zinc-400">
                    <span>Complimentary Courier Shipping</span>
                    <span className="text-gold uppercase tracking-widest font-semibold">Free / Insured</span>
                  </div>

                  <div className="border-t border-white/5 pt-3 flex justify-between text-sm">
                    <span className="font-serif uppercase text-white font-medium tracking-[0.15em]">Total Valuation</span>
                    <span className="font-serif text-lg text-gold font-semibold">${total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Secure Shipping Notice */}
                <div className="border border-gold/20 p-3 mb-5 flex items-start gap-2.5 bg-gold/5">
                  <ShieldAlert className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                  <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                    Fully insured signature-required delivery. Your heirloom is certified, documented, and shipped under secure luxury custody.
                  </p>
                </div>

                {/* Launch Secure Checkout Button */}
                <button
                  id="cart-checkout-btn"
                  onClick={onCheckout}
                  className="w-full bg-gold py-3.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-gold-400 transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Initiate Secure Checkout</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
