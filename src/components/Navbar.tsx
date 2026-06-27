/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, User, ShoppingBag, Menu, X, Phone, Compass } from 'lucide-react';
import { CartItem, Product } from '../types';

interface NavbarProps {
  cart: CartItem[];
  wishlist: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAppointment: () => void;
  activeSection: string;
  onNavigate: (section: string) => void;
  onSearch: (query: string) => void;
}

export default function Navbar({
  cart,
  wishlist,
  onOpenCart,
  onOpenWishlist,
  onOpenAppointment,
  activeSection,
  onNavigate,
  onSearch,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Collections', id: 'collections' },
    { label: 'Rings', id: 'rings' },
    { label: 'Necklaces', id: 'necklaces' },
    { label: 'Earrings', id: 'earrings' },
    { label: 'Bracelets', id: 'bracelets' },
    { label: 'Wedding', id: 'wedding' },
    { label: 'New Arrivals', id: 'new-arrivals' },
    { label: 'About Us', id: 'about' },
    { label: 'Artisans', id: 'our-artisans-section' },
    { label: 'Contact', id: 'contact' },
  ];

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-luxury-black/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Mobile menu toggle */}
        <button
          id="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(true)}
          className="rounded-md p-2 text-gold hover:text-gold-400 md:hidden transition-colors"
          aria-label="Open Menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        {/* Brand Logo - Centered or Left depending on viewport */}
        <div className="flex items-center space-x-1 cursor-pointer" onClick={() => onNavigate('home')}>
          <Compass className="h-6 w-6 text-gold animate-spin-slow hidden sm:block" />
          <div className="text-center sm:text-left">
            <span className="font-serif text-lg sm:text-xl md:text-2xl font-light tracking-[0.15em] text-white uppercase block leading-none">
              PRADEEP
            </span>
            <span className="text-[8px] tracking-[0.3em] text-gold uppercase block font-sans mt-0.5">
              JEWELLERS
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-1 lg:space-x-4">
          {navLinks.map((link) => (
            <button
              id={`nav-link-${link.id}`}
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`relative px-2 lg:px-3 py-1 font-sans text-[11px] uppercase tracking-[1.5px] transition-all duration-300 ${
                activeSection === link.id
                  ? 'text-gold font-medium opacity-100'
                  : 'text-champagne/70 hover:text-champagne opacity-80 hover:opacity-100'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNavLine"
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Quick Utilities: Search, Wishlist, Appointment, Cart */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Appointment Call-to-Action */}
          <button
            id="book-appointment-navbar"
            onClick={onOpenAppointment}
            className="hidden lg:flex items-center space-x-1.5 border border-gold/30 bg-transparent hover:bg-gold hover:text-black px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-gold transition-all duration-300 cursor-pointer"
          >
            <Phone className="h-3 w-3" />
            <span>Private Consultation</span>
          </button>

          {/* Search Trigger */}
          <button
            id="nav-search-btn"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
            aria-label="Search Catalog"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist Trigger */}
          <button
            id="nav-wishlist-btn"
            onClick={onOpenWishlist}
            className="relative p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
            aria-label="Wishlist"
          >
            <Heart className={`h-5 w-5 ${wishlist.length > 0 ? 'fill-gold text-gold' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-semibold text-black animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            id="nav-cart-btn"
            onClick={onOpenCart}
            className="relative p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalCartItems > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-semibold text-black">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Slide Down Search Panel */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/5 bg-luxury-charcoal"
          >
            <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 lg:px-8">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <Search className="absolute left-4 h-5 w-5 text-gold" />
                <input
                  type="text"
                  placeholder="Search diamond rings, gold necklaces, luxury bracelets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-none border border-gold/25 bg-black/80 py-3 pl-12 pr-16 text-sm font-sans text-white placeholder-zinc-600 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 bg-gold px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-black hover:bg-gold-400 transition-colors cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 flex w-full max-w-xs flex-col bg-luxury-black border-r border-gold-900/20 px-6 py-6 shadow-2xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-gold-900/10 pb-4">
                <div>
                  <span className="font-serif text-xl font-light tracking-[0.15em] text-white uppercase">
                    PRADEEP
                  </span>
                  <span className="text-[7px] tracking-[0.25em] text-gold-500 uppercase block font-sans">
                    JEWELLERS
                  </span>
                </div>
                <button
                  id="close-mobile-menu-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-md p-1.5 text-gold-300 hover:text-gold-500 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Navigation Links in Drawer */}
              <div className="mt-8 flex-1 overflow-y-auto pr-2">
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <button
                      id={`mobile-nav-${link.id}`}
                      key={link.id}
                      onClick={() => {
                        onNavigate(link.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`text-left font-serif text-lg tracking-wider py-1.5 border-b border-zinc-900 transition-colors ${
                        activeSection === link.id
                          ? 'text-gold-400 font-medium border-gold-900/40'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="border-t border-gold-900/10 pt-6">
                <button
                  id="mobile-appointment-btn"
                  onClick={() => {
                    onOpenAppointment();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-center space-x-2 rounded-none border border-gold-500 bg-gold-950/20 py-3 text-xs font-semibold uppercase tracking-widest text-gold-300 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Book Private Consultation</span>
                </button>
                <p className="mt-4 text-center text-[10px] text-zinc-500 font-sans tracking-wide">
                  Pradeep Jewellers Luxury Experience — Worldwide Delivery
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
