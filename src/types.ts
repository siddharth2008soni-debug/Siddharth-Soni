/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: string; // Rings, Necklaces, Earrings, Bracelets, Wedding, New Arrivals
  collection: string; // Diamond Rings, Gold Necklaces, Luxury Earrings, Tennis Bracelets, Bridal Collection, Limited Edition
  images: string[]; // Supports multiple images
  badge?: string; // Bestseller, Limited Edition, New, Certified Rare, GIA Certified
  description: string;
  purities: string[]; // e.g. ["18K Yellow Gold", "18K White Gold", "18K Rose Gold", "Platinum"]
  sizes?: string[]; // e.g. ["5", "6", "7", "8", "9"] or ["16 cm", "17 cm", "18 cm"]
  stones?: string[]; // e.g. ["Round Brilliant Cut", "Emerald Cut", "Oval Cut"]
  carat?: string; // e.g. "1.8 Carats", "2.5 Carats"
  specs: { label: string; value: string }[];
  isBestSeller?: boolean;
}

export interface CartItem {
  id: string; // unique cart item key: product.id + purity + size
  product: Product;
  quantity: number;
  selectedPurity: string;
  selectedSize: string;
  selectedStone?: string;
}

export interface Appointment {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  consultationType: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
  date: string;
}

export interface Artisan {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  quote: string;
  image: string;
  specialty: string;
}
