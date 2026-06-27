/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Gem,
  Gift,
  Phone,
  ArrowRight,
  Heart,
  ShoppingBag,
  Star,
  CheckCircle,
  Clock,
  Instagram,
  Compass,
} from 'lucide-react';

import { Product, CartItem } from './types';
import { PRODUCTS, TESTIMONIALS, INSTAGRAM_IMAGES, ASSETS } from './data/products';
import { ARTISANS } from './data/artisans';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductQuickView from './components/ProductQuickView';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import AppointmentModal from './components/AppointmentModal';
import CheckoutModal from './components/CheckoutModal';
import { CompareModal, CompareFloatingBar } from './components/CompareModal';

export default function App() {
  // Local storage state initialization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('atelier_cart_v4');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('atelier_wishlist_v4');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI Open/Close States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Filtering states
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCollection, setActiveCollection] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Active section for Navigation tracking
  const [activeSection, setActiveSection] = useState('home');

  // Newsletter subscription
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('atelier_cart_v4', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('atelier_wishlist_v4', JSON.stringify(wishlist));
  }, [wishlist]);

  // Comparison state
  const [comparedProducts, setComparedProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('atelier_compare_v4');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareToast, setCompareToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('atelier_compare_v4', JSON.stringify(comparedProducts));
  }, [comparedProducts]);

  // Cart operations
  const handleAddToCart = (product: Product, purity: string, size: string, stone?: string) => {
    const itemKey = `${product.id}-${purity}-${size}-${stone || 'default'}`;
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.id === itemKey);
      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx].quantity += 1;
        return nextCart;
      } else {
        return [
          ...prevCart,
          {
            id: itemKey,
            product,
            quantity: 1,
            selectedPurity: purity,
            selectedSize: size,
            selectedStone: stone,
          },
        ];
      }
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item.id === product.id);
      if (exists) {
        return prevWishlist.filter((item) => item.id !== product.id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  const handleRemoveWishlistItem = (id: string) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== id));
  };

  // Comparison operations
  const handleToggleCompare = (product: Product) => {
    setComparedProducts((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        if (prev.length >= 4) {
          setCompareToast('You can compare a maximum of 4 jewellery creations concurrently.');
          setTimeout(() => setCompareToast(null), 4500);
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleRemoveCompareProduct = (product: Product) => {
    setComparedProducts((prev) => prev.filter((item) => item.id !== product.id));
  };

  const handleClearAllCompare = () => {
    setComparedProducts([]);
  };

  // Quick View triggers
  const handleOpenQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  // Navigation router simulation (smooth scrolling or view swaps)
  const handleNavigation = (sectionId: string) => {
    setActiveSection(sectionId);
    
    // Check if element exists on page, scroll to it, otherwise adjust state
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80; // height of sticky navbar
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      // Fallback
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (sectionId === 'rings') {
      setActiveCategory('Rings');
      setActiveCollection('All');
    } else if (sectionId === 'necklaces') {
      setActiveCategory('Necklaces');
      setActiveCollection('All');
    } else if (sectionId === 'earrings') {
      setActiveCategory('Earrings');
      setActiveCollection('All');
    } else if (sectionId === 'bracelets') {
      setActiveCategory('Bracelets');
      setActiveCollection('All');
    } else if (sectionId === 'wedding') {
      setActiveCategory('Wedding Collection');
      setActiveCollection('All');
    } else if (sectionId === 'new-arrivals') {
      setActiveCategory('All');
      setActiveCollection('All');
      setSortBy('newest');
    }
  };

  // Handle live catalog searches
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Auto scroll to products catalog
    const element = document.getElementById('collections');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Newsletter Subscribe
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  // Curate filtered catalog list based on selections
  const filteredProducts = PRODUCTS.filter((prod) => {
    const matchesCategory = activeCategory === 'All' || prod.category === activeCategory;
    const matchesCollection = activeCollection === 'All' || prod.collection === activeCollection;
    const matchesSearch =
      !searchQuery ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesCollection && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default featured index
  });

  // Unique featured collections
  const collectionsList = [
    { name: 'All Collections', id: 'All' },
    { name: 'Diamond Rings', id: 'Diamond Rings' },
    { name: 'Gold Necklaces', id: 'Gold Necklaces' },
    { name: 'Luxury Earrings', id: 'Luxury Earrings' },
    { name: 'Tennis Bracelets', id: 'Tennis Bracelets' },
    { name: 'Bridal Collection', id: 'Bridal Collection' },
    { name: 'Limited Edition', id: 'Limited Edition' },
  ];

  // Best seller product (first best seller or default to product 1)
  const highlightBestSeller = PRODUCTS.find((p) => p.isBestSeller) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-luxury-black font-sans text-zinc-200 overflow-x-hidden selection:bg-gold-500/25 selection:text-gold-200">
      
      {/* Top Banner Notice */}
      <div className="bg-gold-950/45 border-b border-gold-900/10 py-2.5 px-4 text-center text-[10px] tracking-[0.25em] text-gold-300 font-sans uppercase">
        Complimentary Armored Worldwide Delivery & Insured Courier Transit
      </div>

      {/* Navigation */}
      <Navbar
        cart={cart}
        wishlist={wishlist}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigation}
        onSearch={handleSearch}
      />

      {/* HERO SECTION */}
      <section id="home" className="relative h-[90vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Luxury Loop Video with Custom Ambient Effects */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-luxury-black">
          
          {/* Moving Golden Light Leak / Glow in the Background */}
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-gold-600/10 blur-3xl pointer-events-none animate-light-leak" />
          <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-gold-900/15 blur-3xl pointer-events-none animate-slow-shimmer" />

          {/* Looping HTML5 Video with Custom Zoom effect */}
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={ASSETS.heroBlackMarble}
            className="h-full w-full object-cover opacity-50 select-none pointer-events-none transform-gpu animate-zoom-slow"
          >
            {/* High-quality looping gold particle dust flow stream */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-gold-dust-particles-flowing-on-black-background-41617-large.mp4" type="video/mp4" />
            
            {/* Secondary fallback loop of a rotating diamond ring or dark gold background */}
            <source src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0542d899d10d99f8e81c01640149040&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
            
            {/* Image fallback if browser disables video element */}
            <img
              src={ASSETS.heroBlackMarble}
              alt="Luxury Diamond Jewelry on Black Marble Background"
              className="h-full w-full object-cover opacity-60"
            />
          </video>

          {/* Shimmer overlay for atmospheric depth */}
          <div className="absolute inset-0 bg-luxury-black/35 mix-blend-overlay pointer-events-none" />

          {/* Sparking Gold Dust / Particle Effect floating upwards */}
          <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
            {Array.from({ length: 22 }).map((_, i) => {
              const size = Math.random() * 4 + 1.5; // 1.5px to 5.5px
              const duration = Math.random() * 10 + 10; // 10s to 20s
              const delay = Math.random() * 8; // 0s to 8s
              const left = Math.random() * 100; // 0% to 100%
              const opacity = Math.random() * 0.35 + 0.15; // 0.15 to 0.50
              
              return (
                <motion.div
                  key={i}
                  initial={{ y: "115vh", x: Math.random() * 30 - 15, opacity: 0 }}
                  animate={{
                    y: "-15vh",
                    x: [Math.random() * 50 - 25, Math.random() * 50 - 25, Math.random() * 50 - 25],
                    opacity: [0, opacity, opacity, 0],
                  }}
                  transition={{
                    duration: duration,
                    repeat: Infinity,
                    delay: delay,
                    ease: "easeInOut",
                  }}
                  className="absolute"
                  style={{
                    left: `${left}%`,
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(222,192,137,1) 0%, rgba(197,160,89,0.2) 80%)",
                    boxShadow: "0 0 10px rgba(197, 160, 89, 0.6)",
                  }}
                />
              );
            })}
          </div>

          {/* Dark luxury vignetting and bottom-fade blend gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/45 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-luxury-black/15 to-luxury-black/85 pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6 sm:space-y-8 mt-12">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center space-x-2"
          >
            <span className="h-[1px] w-8 bg-gold-500/60" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold-400 font-sans font-semibold">
              The Pradeep Jewellers Masterpieces
            </span>
            <span className="h-[1px] w-8 bg-gold-500/60" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-extralight text-white tracking-[0.08em] leading-[1.15]"
          >
            Crafted for <br />
            <span className="italic font-normal text-gold-200">Timeless Elegance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="max-w-2xl mx-auto text-xs sm:text-sm md:text-base font-sans font-light text-zinc-300 leading-relaxed tracking-wide"
          >
            Discover handcrafted diamond jewelry, engagement rings, necklaces, bracelets, earrings, and luxury collections designed to celebrate life's finest moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4"
          >
            {/* Shop button */}
            <button
              id="hero-shop-collection-btn"
              onClick={() => handleNavigation('collections')}
              className="w-full sm:w-auto rounded-none bg-gold-500 hover:bg-gold-400 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-luxury-black transition-all cursor-pointer shadow-lg hover:shadow-gold-500/20 duration-300"
            >
              Shop Collection
            </button>
            {/* Book appointment button */}
            <button
              id="hero-book-appointment-btn"
              onClick={() => setIsAppointmentOpen(true)}
              className="w-full sm:w-auto rounded-none border border-gold-500 bg-luxury-black/60 hover:bg-gold-950/20 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-gold-300 transition-all cursor-pointer hover:border-gold duration-300"
            >
              Book a Private Appointment
            </button>
          </motion.div>
        </div>

        {/* Bottom subtle indicator scroll button */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={() => handleNavigation('collections')}>
          <span className="text-[9px] tracking-[0.3em] uppercase text-gold-500/80 mb-2 font-sans">Explore Pradeep Jewellers</span>
          <div className="h-10 w-[1px] bg-gradient-to-b from-gold-500 to-transparent animate-bounce" />
        </div>
      </section>

      {/* FEATURED COLLECTIONS & SELECTORS */}
      <section id="collections" className="py-24 border-t border-gold-900/10 bg-luxury-charcoal/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block mb-2.5">
              Exquisite Selection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase mb-4">
              Featured Collections
            </h2>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed tracking-wide">
              Discover unique high-end creations customized by master stonecarvers. Filter by collection or category to search for your perfect heirloom piece.
            </p>
          </div>

          {/* Collection Filter Buttons - Responsive Scroll Bar */}
          <div className="flex justify-start md:justify-center overflow-x-auto no-scrollbar pb-6 gap-3 mb-10 border-b border-gold-900/10">
            {collectionsList.map((col) => (
              <button
                id={`collection-filter-${col.id.replace(/\s+/g, '-').toLowerCase()}`}
                key={col.id}
                onClick={() => {
                  setActiveCollection(col.id);
                  setActiveCategory('All');
                }}
                className={`shrink-0 rounded-none px-5 py-2.5 text-xs font-sans border transition-all duration-300 uppercase tracking-widest cursor-pointer ${
                  activeCollection === col.id
                    ? 'border-gold-500 bg-gold-950/30 text-gold-200 font-medium'
                    : 'border-gold-900/30 text-zinc-400 hover:border-gold-500 hover:text-white'
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>

          {/* Catalogue Sorter and Search Result Info */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 text-xs font-sans text-zinc-400">
            <div>
              {searchQuery ? (
                <p>
                  Showing {filteredProducts.length} results for "<strong className="text-gold-400">{searchQuery}</strong>"
                  <button onClick={() => setSearchQuery('')} className="ml-2 text-[10px] text-zinc-500 hover:text-white underline">Clear</button>
                </p>
              ) : (
                <p>Curating <span className="text-white font-medium">{filteredProducts.length}</span> luxury designs</p>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2.5">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500">Sort Valuation:</span>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-none border border-gold-900/30 bg-luxury-charcoal py-1.5 px-3.5 text-zinc-200 text-xs focus:border-gold-500 focus:outline-none tracking-wider font-sans cursor-pointer"
              >
                <option value="featured">Signature Curation</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Patrons Choice</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-24 border border-dashed border-gold-900/10 rounded"
              >
                <Gem className="h-8 w-8 text-zinc-700 mx-auto mb-4" />
                <p className="font-serif text-lg text-zinc-400 mb-2">No Matching Acquisitions Found</p>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed mb-6 font-sans">
                  We invite you to expand your search terms or contact our private salon concierge to assist with finding custom stones.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveCollection('All');
                    setSearchQuery('');
                  }}
                  className="rounded border border-gold-500 px-5 py-2 text-[10px] font-semibold uppercase tracking-widest text-gold-300 hover:bg-gold-500 hover:text-black transition-colors"
                >
                  Reset Curation
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              >
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    isWishlisted={wishlist.some((item) => item.id === prod.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickView={handleOpenQuickView}
                    onAddToCart={handleAddToCart}
                    isCompared={comparedProducts.some((item) => item.id === prod.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* BEST SELLERS SPOTLIGHT FEATURE */}
      <section id="bestsellers" className="py-24 border-t border-gold-900/10 bg-luxury-black relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Highlight Carousel Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square overflow-hidden bg-black border border-gold-500/20 rounded-none glass-panel">
                <img
                  src={highlightBestSeller.images[0]}
                  alt="Spotlight Best Seller Jewel"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-1000 scale-100 hover:scale-105"
                />
                <div className="absolute top-4 left-4 rounded-none bg-gold-500 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-black">
                  Core Masterpiece
                </div>
              </div>
            </div>

            {/* Information Column */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block font-semibold">
                Curator Spotlight
              </span>
              
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase leading-tight">
                Our Best Seller: <br />
                <span className="text-gold-200 font-light">{highlightBestSeller.name}</span>
              </h3>

              {/* Star review snippet */}
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <span className="text-xs text-zinc-400 font-sans">({highlightBestSeller.reviewCount} customer reviews)</span>
              </div>

              <p className="text-zinc-300 text-sm font-sans font-light leading-relaxed">
                {highlightBestSeller.description} Constructed by hand in our private atelier studio, this piece presents an incredible level of clarity, GIA colorless grading, and timeless design layout.
              </p>

              {/* Quick specs snippet */}
              <div className="grid grid-cols-2 gap-4 border-t border-b border-gold-900/15 py-4 text-xs font-sans">
                <div>
                  <span className="text-zinc-500 block uppercase text-[10px] tracking-wider mb-1">Gold Purity Options</span>
                  <span className="text-zinc-200 font-medium">{highlightBestSeller.purities.join(', ')}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block uppercase text-[10px] tracking-wider mb-1">Standard Cut</span>
                  <span className="text-zinc-200 font-medium">Excellent Ideal Symmetry</span>
                </div>
              </div>

              {/* Dynamic cart additions */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  id="bestseller-direct-acquire-btn"
                  onClick={() => handleOpenQuickView(highlightBestSeller)}
                  className="w-full sm:flex-1 rounded-none bg-gold-500 py-3.5 text-xs font-bold uppercase tracking-widest text-luxury-black hover:bg-gold-400 transition-all flex items-center justify-center space-x-2 cursor-pointer duration-300"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Customize & Acquire Piece</span>
                </button>
                <button
                  id="bestseller-wishlist-btn"
                  onClick={() => handleToggleWishlist(highlightBestSeller)}
                  className="w-full sm:w-auto rounded-none border border-gold-900/30 p-3.5 text-zinc-400 hover:text-gold-500 hover:border-gold-500 transition-all cursor-pointer flex justify-center items-center duration-300"
                  aria-label="Wishlist masterpiece"
                >
                  <Heart className={`h-4.5 w-4.5 ${wishlist.some((it) => it.id === highlightBestSeller.id) ? 'fill-gold text-gold' : ''}`} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US - ELEGANT CARD DECK */}
      <section className="py-24 border-t border-gold-900/10 bg-luxury-charcoal/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block mb-2.5">
              The Pradeep Jewellers Creed
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase mb-4">
              Why Choose Us
            </h2>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Every creation is backed by an unwavering commitment to quality, security, and exceptional craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1 */}
            <div className="rounded-none glass-panel p-6 space-y-4 text-center transition-all duration-300 hover:border-gold-500/40">
              <Gem className="h-7 w-7 text-gold-500 mx-auto" />
              <h4 className="font-serif text-base uppercase tracking-wider text-white">Certified Diamonds</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
                Every gem over 0.5 carats is individually graded and certified by the Gemological Institute of America (GIA).
              </p>
            </div>
            {/* 2 */}
            <div className="rounded-none glass-panel p-6 space-y-4 text-center transition-all duration-300 hover:border-gold-500/40">
              <Award className="h-7 w-7 text-gold-500 mx-auto" />
              <h4 className="font-serif text-base uppercase tracking-wider text-white">Hallmarked Gold</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
                Guaranteed 18-karat purity and solid platinum craftsmanship, stamped with state assay registry seals.
              </p>
            </div>
            {/* 3 */}
            <div className="rounded-none glass-panel p-6 space-y-4 text-center transition-all duration-300 hover:border-gold-500/40">
              <RotateCcw className="h-7 w-7 text-gold-500 mx-auto" />
              <h4 className="font-serif text-base uppercase tracking-wider text-white">Lifetime Service</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
                We provide complimentary professional deep cleaning, prong re-tightening, and resizing for your lifetimes.
              </p>
            </div>
            {/* 4 */}
            <div className="rounded-none glass-panel p-6 space-y-4 text-center transition-all duration-300 hover:border-gold-500/40">
              <Truck className="h-7 w-7 text-gold-500 mx-auto" />
              <h4 className="font-serif text-base uppercase tracking-wider text-white">Worldwide Delivery</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-sans font-light">
                Fully insured complimentary shipping with Brinks armored couriers, requiring secure signature on arrival.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* BRAND STORY EDITORIAL */}
      <section id="about" className="py-24 border-t border-gold-900/10 bg-luxury-black relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Story Text */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block font-semibold">
                  Heritage & Passion
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white tracking-widest uppercase leading-tight">
                  Every Piece <br />
                  <span className="italic font-normal text-gold-200">Tells a Story</span>
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm font-sans font-light text-zinc-300 leading-relaxed tracking-wide">
                <p>
                  Established in our historic workshop, Pradeep Jewellers is a testament to the pursuit of absolute elegance. We trace our roots to traditional master stonecarvers, crafting heirloom jewelry that transcends fleeting eras.
                </p>
                <p>
                  We believe that diamonds are ancient vessels of fire, representing bonds that never tarnish. That is why every single colorless stone we acquire is hand-selected, verified conflict-free, and matched by eye for optimal sparkle under candlelight.
                </p>
                <p>
                  Our workshop merges 3D CAD modeling with centuries-old metal forging, ensuring each prong setting is customized to cradle the unique curvature of the diamond. No detail is overlooked in crafting eternity.
                </p>
              </div>

              <div className="pt-2 flex space-x-8">
                <div>
                  <span className="font-serif text-2xl text-gold-400 font-light block leading-none mb-1">100%</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-sans">GIA Certified</span>
                </div>
                <div className="border-l border-gold-900/15" />
                <div>
                  <span className="font-serif text-2xl text-gold-400 font-light block leading-none mb-1">Bespoke</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-sans">For Patrons</span>
                </div>
                <div className="border-l border-gold-900/15" />
                <div>
                  <span className="font-serif text-2xl text-gold-400 font-light block leading-none mb-1">Est. 1994</span>
                  <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-sans">Mayfair Studio</span>
                </div>
              </div>
            </div>

            {/* Editorial Imagery side */}
            <div className="lg:col-span-6 relative aspect-[4/5] overflow-hidden bg-black border border-gold-500/20 rounded-none glass-panel">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800"
                alt="Editorial Jewel Model"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-80 transition-transform duration-1000 scale-100 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-[0.25em] text-gold-500 font-sans uppercase block mb-1">Legacy Masterpiece</span>
                <p className="font-serif text-base text-white font-light tracking-wide">
                  "Sourcing light, shaping fire." — Pradeep Jewellers Gemological Vault
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* OUR ARTISANS SECTION */}
      <section id="our-artisans-section" className="py-24 border-t border-gold-900/10 bg-luxury-charcoal/10 relative overflow-hidden">
        {/* Subtle decorative background light */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header of Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block font-semibold">
              The Pradeep Jewellers Hands
            </span>
            <h2 id="artisans-title" className="font-serif text-3xl sm:text-4xl md:text-5xl font-extralight text-white tracking-widest uppercase leading-tight">
              Our <span className="italic font-normal text-gold-300">Artisans</span>
            </h2>
            <div className="h-[1px] w-20 bg-gold-500/30 mx-auto my-4" />
            <p className="text-xs sm:text-sm font-sans font-light text-zinc-400 leading-relaxed tracking-wide">
              Behind every high-jewelry creation at Pradeep Jewellers lies an extraordinary story of lifelong mastery, patience, and absolute technical perfection. Meet the master jewelers, lapidaries, and setters who mold raw cosmic elements into wearable heritage.
            </p>
          </div>

          {/* Artisans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {ARTISANS.map((artisan, index) => (
              <motion.div
                key={artisan.id}
                id={`artisan-card-${artisan.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group flex flex-col justify-between border border-gold-500/10 bg-luxury-black/60 backdrop-blur-sm p-6 lg:p-8 transition-all duration-500 hover:border-gold-500/30 rounded-none glass-panel"
              >
                <div className="space-y-6">
                  {/* Artisan Portrait */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-950 border border-gold-500/10">
                    <img
                      src={artisan.image}
                      alt={artisan.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale contrast-115 brightness-95 transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
                    />
                    {/* Specialty Tag */}
                    <div className="absolute bottom-4 left-4 right-4 bg-luxury-black/90 backdrop-blur-md border border-gold-500/15 p-3 text-center">
                      <span className="text-[9px] tracking-[0.15em] uppercase text-gold-400 font-sans block font-semibold">
                        {artisan.specialty}
                      </span>
                    </div>
                  </div>

                  {/* Profile info */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-serif text-lg sm:text-xl text-white tracking-wide font-light">
                        {artisan.name}
                      </h3>
                      <span className="text-[10px] font-mono text-gold-400 tracking-wider">
                        {artisan.experience}
                      </span>
                    </div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 font-sans font-medium">
                      {artisan.role}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-xs font-sans font-light text-zinc-400 leading-relaxed">
                    {artisan.bio}
                  </p>
                </div>

                {/* Philosopher's Quote */}
                <div className="pt-6 mt-6 border-t border-gold-900/10 relative">
                  <span className="font-serif text-4xl text-gold-500/15 absolute -top-1.5 -left-1 select-none">“</span>
                  <p className="font-serif text-xs text-gold-200/80 italic font-light leading-relaxed pl-4 relative z-10">
                    {artisan.quote}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* APPOINTMENT BANNER CALL-TO-ACTION */}
      <section className="py-24 border-t border-gold-900/10 bg-gradient-to-r from-luxury-black via-luxury-charcoal/40 to-luxury-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gold-500/5 blur-3xl opacity-50" />
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6 sm:space-y-8 relative z-10">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold-400 font-sans block font-semibold">
            Confidential Consultations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-widest uppercase">
            Book Your Luxury Experience
          </h2>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm font-sans font-light text-zinc-300 leading-relaxed tracking-wide">
            Whether choosing a rare engagement solitaire or designing a custom masterpiece, let us curate an exclusive salon viewing tailored around your preferences.
          </p>
          <button
            id="cta-appointment-btn"
            onClick={() => setIsAppointmentOpen(true)}
            className="rounded-none bg-gold-500 hover:bg-gold-400 px-10 py-4 text-xs font-bold uppercase tracking-widest text-luxury-black transition-all cursor-pointer shadow-lg hover:shadow-gold-500/20 duration-300"
          >
            Schedule Private Appointment
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 border-t border-gold-900/10 bg-luxury-charcoal/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block mb-2.5">
              Patrons Registry
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase mb-4">
              Testimonials
            </h2>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Read reviews from distinguished collectors who have visited our salons.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((test) => (
              <div key={test.id} className="rounded-none glass-panel p-6 sm:p-8 space-y-5 flex flex-col justify-between transition-all duration-300 hover:border-gold-500/40">
                <div className="space-y-4">
                  <div className="flex">
                    {Array.from({ length: test.rating }, (_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 font-sans font-light leading-relaxed tracking-wide italic">
                    "{test.text}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-gold-900/10">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full object-cover border border-gold-500/30 shrink-0"
                  />
                  <div className="min-w-0 font-sans">
                    <span className="block text-white text-xs font-semibold tracking-wide truncate">{test.name}</span>
                    <span className="block text-gold-500 text-[9px] uppercase tracking-wider">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INSTAGRAM GALLERY MASONRY */}
      <section className="py-24 border-t border-gold-900/10 bg-luxury-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block mb-2.5">
              Lifestyle Journal
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase mb-4">
              Instagram Gallery
            </h2>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Witness our creations styled gracefully across the globe. Mention <strong className="text-gold-300">@PradeepJewellers</strong> to be featured.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {INSTAGRAM_IMAGES.map((img, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden bg-black border border-gold-500/20 group rounded-none glass-panel cursor-pointer">
                <img
                  src={img}
                  alt={`Pradeep Jewellers Jewelry Styling No. ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-[1500ms] scale-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="h-5 w-5 text-gold-400" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="contact" className="py-24 border-t border-gold-900/10 bg-luxury-charcoal/40 relative">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-6 sm:space-y-8">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold-400 font-sans block font-semibold">
            Confidential Registry
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white tracking-widest uppercase">
            Be the First to Discover New Collections
          </h2>
          <p className="max-w-xl mx-auto text-xs font-sans font-light text-zinc-300 leading-relaxed tracking-wide">
            Subscribe to receive private advance announcements of our GIA rare stone arrivals, trunk collections, and luxury invitations.
          </p>

          <AnimatePresence mode="wait">
            {!newsletterSubscribed ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 rounded-none border border-gold-500/30 bg-luxury-black/90 py-3.5 px-4 text-xs font-sans text-white placeholder-zinc-700 focus:border-gold-500 focus:outline-none transition-all"
                />
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  className="rounded-none bg-gold-500 hover:bg-gold-400 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-luxury-black transition-all cursor-pointer shrink-0 duration-300"
                >
                  Subscribe
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-none border border-gold-500/35 bg-gold-950/20 p-5 max-w-md mx-auto space-y-2.5 text-center glass-panel"
              >
                <CheckCircle className="h-6 w-6 text-gold-400 mx-auto" />
                <h4 className="font-serif text-sm uppercase tracking-widest text-white">Subscription Confirmed</h4>
                <p className="text-[10.5px] text-zinc-400 font-sans leading-relaxed">
                  Welcome to the Pradeep Jewellers registry. We value confidential silence; you will only receive notifications of the highest importance.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-luxury-black border-t border-gold-900/20 py-16 text-zinc-400 text-xs font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gold-900/10">
            {/* 1 */}
            <div className="space-y-4 col-span-2 sm:col-span-1">
              <div>
                <span className="font-serif text-lg font-light tracking-[0.15em] text-white uppercase block leading-none">
                  PRADEEP
                </span>
                <span className="text-[8px] tracking-[0.3em] text-gold-500 uppercase block font-sans">
                  JEWELLERS
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed max-w-[200px]">
                Purveyors of rare flawless GIA diamonds, certified solid assay gold, and timeless luxury craftsmanship.
              </p>
            </div>
            {/* 2 */}
            <div className="space-y-3.5">
              <span className="text-[10px] text-white font-medium uppercase tracking-widest block mb-1">Collections</span>
              <ul className="space-y-2 text-[11px] text-zinc-500">
                <li><button onClick={() => { setActiveCollection('Diamond Rings'); handleNavigation('collections'); }} className="hover:text-gold-300 cursor-pointer">Diamond Rings</button></li>
                <li><button onClick={() => { setActiveCollection('Gold Necklaces'); handleNavigation('collections'); }} className="hover:text-gold-300 cursor-pointer">Gold Necklaces</button></li>
                <li><button onClick={() => { setActiveCollection('Luxury Earrings'); handleNavigation('collections'); }} className="hover:text-gold-300 cursor-pointer">Luxury Earrings</button></li>
                <li><button onClick={() => { setActiveCollection('Tennis Bracelets'); handleNavigation('collections'); }} className="hover:text-gold-300 cursor-pointer">Tennis Bracelets</button></li>
              </ul>
            </div>
            {/* 3 */}
            <div className="space-y-3.5">
              <span className="text-[10px] text-white font-medium uppercase tracking-widest block mb-1">Company</span>
              <ul className="space-y-2 text-[11px] text-zinc-500">
                <li><button onClick={() => handleNavigation('about')} className="hover:text-gold-300 cursor-pointer">Brand Story</button></li>
                <li><button onClick={() => setIsAppointmentOpen(true)} className="hover:text-gold-300 cursor-pointer">Private Salon Booking</button></li>
                <li><button onClick={() => handleNavigation('contact')} className="hover:text-gold-300 cursor-pointer">Contact Us</button></li>
              </ul>
            </div>
            {/* 4 */}
            <div className="space-y-3.5">
              <span className="text-[10px] text-white font-medium uppercase tracking-widest block mb-1">Legal Ledger</span>
              <ul className="space-y-2 text-[11px] text-zinc-500">
                <li><a href="#" className="hover:text-gold-300">Privacy Protocols</a></li>
                <li><a href="#" className="hover:text-gold-300">Terms of Care</a></li>
                <li><a href="#" className="hover:text-gold-300">Ethical Sourcing Surcharges</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} Pradeep Jewellers. Handcrafted globally. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <span className="font-semibold uppercase tracking-wider text-[8px] text-gold-600/80">Secured with AES-256</span>
              <span className="h-3.5 w-[1px] bg-zinc-800" />
              <span className="font-semibold uppercase tracking-wider text-[8px] text-gold-600/80">GIA Registered Patron Care</span>
            </div>
          </div>

        </div>
      </footer>

      {/* QUICK VIEW MODAL RENDERING */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <ProductQuickView
            product={selectedProduct}
            isOpen={isQuickViewOpen}
            onClose={() => setIsQuickViewOpen(false)}
            isWishlisted={selectedProduct ? wishlist.some((item) => item.id === selectedProduct.id) : false}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      {/* ACQUISITIONS CART DRAWERS */}
      <CartSidebar
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* CURATED WISHLIST DRAWERS */}
      <WishlistSidebar
        wishlist={wishlist}
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveItem={handleRemoveWishlistItem}
        onAddToCart={handleAddToCart}
      />

      {/* PRIVATE APPOINTMENT CONCIERGE MODALS */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
      />

      {/* SECURE CHECKOUT PAYMENTS MODALS */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
      />

      {/* COMPARISON FLOATING WIDGET & DETAILS MODAL */}
      <CompareFloatingBar
        comparedProducts={comparedProducts}
        onRemoveProduct={handleRemoveCompareProduct}
        onClearAll={handleClearAllCompare}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProducts={comparedProducts}
        onRemoveProduct={handleRemoveCompareProduct}
        onClearAll={handleClearAllCompare}
        onAddToCart={handleAddToCart}
      />

      {/* TOAST ALERT FOR MAXIMUM SELECTION */}
      <AnimatePresence>
        {compareToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-50 bg-black border border-gold px-5 py-3 shadow-2xl font-sans text-xs tracking-wide flex items-center space-x-2.5 max-w-sm rounded-none"
          >
            <div className="h-4 w-4 bg-gold text-black flex items-center justify-center rounded-sm font-bold text-[10px]">!</div>
            <span className="text-zinc-200">{compareToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
