/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Testimonial } from '../types';
import heroBlackMarble from '../assets/images/hero_black_marble_1782569174832.jpg';
import diamondRingImg from '../assets/images/diamond_ring_1782569190749.jpg';
import goldNecklaceImg from '../assets/images/gold_necklace_1782569203776.jpg';
import tennisBraceletImg from '../assets/images/tennis_bracelet_1782569216606.jpg';
import luxuryEarringsImg from '../assets/images/luxury_earrings_1782569233641.jpg';

export const ASSETS = {
  heroBlackMarble,
  diamondRingImg,
  goldNecklaceImg,
  tennisBraceletImg,
  luxuryEarringsImg,
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Aurelia Solitaire Diamond Ring",
    price: 12500,
    rating: 4.9,
    reviewCount: 38,
    category: "Rings",
    collection: "Diamond Rings",
    images: [
      diamondRingImg,
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800"
    ],
    badge: "Bestseller",
    description: "The Aurelia features a signature round brilliant cut diamond on a delicate pavé-lined band, GIA certified to represent the absolute pinnacle of love and eternal fire. Hand-finished by our master jewelers in our workshop.",
    purities: ["18K White Gold", "Platinum", "18K Yellow Gold", "18K Rose Gold"],
    sizes: ["5", "6", "7", "8", "9"],
    stones: ["Round Brilliant Cut", "Oval Cut", "Emerald Cut"],
    carat: "1.8 Carats",
    specs: [
      { label: "Diamond Grade", value: "Colorless (D), Flawless (FL)" },
      { label: "Certification", value: "GIA Certified #20491823" },
      { label: "Setting Type", value: "Signature 4-Prong Pave" },
      { label: "Warranty", value: "Complimentary Lifetime Care" }
    ],
    isBestSeller: true
  },
  {
    id: "prod-002",
    name: "Solitaire Éclat Pendant Necklace",
    price: 8900,
    rating: 4.8,
    reviewCount: 24,
    category: "Necklaces",
    collection: "Gold Necklaces",
    images: [
      goldNecklaceImg,
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    ],
    badge: "New Arrival",
    description: "Suspended in pure light, the Éclat pendant floats seamlessly on a dainty 18K yellow gold chain. Captures the warmth of radiant morning light with hand-selected brilliance.",
    purities: ["18K Yellow Gold", "18K Rose Gold", "18K White Gold"],
    sizes: ["16 inches", "18 inches", "20 inches"],
    stones: ["Round Brilliant Cut", "Pear Cut"],
    carat: "1.2 Carats",
    specs: [
      { label: "Diamond Grade", value: "Near Colorless (E), VVS1" },
      { label: "Clasp", value: "Pradeep Jewellers Safety Lobster Clasp" },
      { label: "Chain Thickness", value: "0.8mm Diamond Cut Cable" },
      { label: "Certification", value: "GIA Certified #4930193" }
    ],
    isBestSeller: true
  },
  {
    id: "prod-003",
    name: "Cascade Diamond Drop Earrings",
    price: 15200,
    rating: 5.0,
    reviewCount: 19,
    category: "Earrings",
    collection: "Luxury Earrings",
    images: [
      luxuryEarringsImg,
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800"
    ],
    badge: "Limited Edition",
    description: "An exceptional pairing of descending marquise and pear-shaped diamonds that capture every candlelit flash of movement. Perfect for high-gala soirées and timeless weddings.",
    purities: ["Platinum", "18K White Gold"],
    sizes: ["One Size"],
    stones: ["Marquise & Pear Mix"],
    carat: "3.4 Carats Total",
    specs: [
      { label: "Diamond Grade", value: "Colorless (D), VVS1" },
      { label: "Style", value: "Drop / Chandelier" },
      { label: "Backing", value: "La Pousette Secure Backing" },
      { label: "Weight", value: "4.8g per earring" }
    ],
    isBestSeller: false
  },
  {
    id: "prod-004",
    name: "Infinity Diamond Tennis Bracelet",
    price: 24000,
    rating: 4.9,
    reviewCount: 42,
    category: "Bracelets",
    collection: "Tennis Bracelets",
    images: [
      tennisBraceletImg,
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800"
    ],
    badge: "Bestseller",
    description: "A continuous loop of precision-matched brilliant-cut diamonds, setting a standard for luxury that transcends generations. Fluid drape, incredibly secure clasp.",
    purities: ["Platinum", "18K White Gold", "18K Yellow Gold"],
    sizes: ["16 cm", "17 cm", "18 cm", "19 cm"],
    stones: ["Round Brilliant Cut"],
    carat: "6.5 Carats Total",
    specs: [
      { label: "Diamond Grade", value: "Colorless (E), VS1" },
      { label: "Setting", value: "Individual 4-Prong Basket" },
      { label: "Clasp", value: "Hidden Clasp with Safety Clip" },
      { label: "Drape Style", value: "Ultra-fluid tailored links" }
    ],
    isBestSeller: true
  },
  {
    id: "prod-005",
    name: "The Royal Duchess Tiara Set",
    price: 48000,
    rating: 5.0,
    reviewCount: 8,
    category: "Wedding Collection",
    collection: "Bridal Collection",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      diamondRingImg
    ],
    badge: "Rare Masterpiece",
    description: "A breathtaking bridal suite consisting of our heirloom diamond tiara-ring pairing and matching pendant. Sculpted in liquid platinum, showcasing colorless royal diamonds.",
    purities: ["Platinum", "18K White Gold"],
    sizes: ["Custom Sized"],
    stones: ["Royal Cushion Cut"],
    carat: "8.2 Carats Total",
    specs: [
      { label: "Rarity", value: "Extremely Rare Heirloom Piece" },
      { label: "Diamond Grade", value: "Colorless (D), Flawless" },
      { label: "Setting", value: "Micro-pave & Custom Prong" },
      { label: "Package", value: "Handcrafted Italian Leather Chest" }
    ],
    isBestSeller: false
  },
  {
    id: "prod-006",
    name: "Seraphina Emerald Cut Ring",
    price: 35500,
    rating: 4.9,
    reviewCount: 15,
    category: "Rings",
    collection: "Limited Edition",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      diamondRingImg
    ],
    badge: "Limited Edition",
    description: "This iconic, dramatic statement features a rare, saturated Colombian emerald center stone flanked by tapering baguette diamonds in a majestic tribute to Deco architecture.",
    purities: ["18K Yellow Gold with Platinum", "Platinum"],
    sizes: ["5", "6", "7", "8"],
    stones: ["Colombian Emerald", "Baguette Diamond"],
    carat: "4.2 Carats Center",
    specs: [
      { label: "Gemstone", value: "AAA Colombian Emerald" },
      { label: "Secondary Gem", value: "VVS Baguette Diamonds" },
      { label: "Origin", value: "Ethically Sourced Muzo Region" },
      { label: "Warranty", value: "Complimentary Lifetime Service" }
    ],
    isBestSeller: false
  },
  {
    id: "prod-007",
    name: "Amour Eternal Diamond Wedding Band",
    price: 6400,
    rating: 4.9,
    reviewCount: 52,
    category: "Wedding Collection",
    collection: "Bridal Collection",
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800"
    ],
    badge: "Bestseller",
    description: "An elegant, continuous circle of micro-pavé diamonds. Intended as a brilliant tribute to an everlasting bond, offering supreme comfort for daily wear.",
    purities: ["18K Yellow Gold", "18K Rose Gold", "18K White Gold", "Platinum"],
    sizes: ["4", "5", "6", "7", "8", "9", "10"],
    stones: ["Round Brilliant Cut"],
    carat: "1.0 Carat Total",
    specs: [
      { label: "Style", value: "Full Eternity Band" },
      { label: "Width", value: "2.2mm Profile" },
      { label: "Diamond Grade", value: "Colorless (F), VS1" },
      { label: "Origin", value: "Conflict-Free Certified" }
    ],
    isBestSeller: true
  },
  {
    id: "prod-008",
    name: "Luminosity Gold Choker Collar",
    price: 11200,
    rating: 4.7,
    reviewCount: 11,
    category: "Necklaces",
    collection: "Gold Necklaces",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
      goldNecklaceImg
    ],
    badge: "New Arrival",
    description: "A liquid-like, highly polished collar necklace crafted in pure 18K yellow gold that sits elegantly on the collarbone, mirroring your movements with brilliant, golden warmth.",
    purities: ["18K Yellow Gold", "18K Rose Gold"],
    sizes: ["One Size (Flexible Fit)"],
    stones: ["None - High Polish Metal"],
    carat: "N/A",
    specs: [
      { label: "Composition", value: "Solid 18K Yellow Gold" },
      { label: "Finish", value: "High Gloss Diamond Buffed" },
      { label: "Weight", value: "24.5 Grams" },
      { label: "Closure", value: "Concealed Spring Mechanism" }
    ],
    isBestSeller: false
  },
  {
    id: "prod-009",
    name: "Stella Diamond Halo Studs",
    price: 4800,
    rating: 4.8,
    reviewCount: 31,
    category: "Earrings",
    collection: "Luxury Earrings",
    images: [
      "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800",
      luxuryEarringsImg
    ],
    badge: "Essential",
    description: "A central diamond surrounded by an intricate, microscopic halo of brilliant diamonds, creating the dazzling illusion of a much larger, floating celestial constellation.",
    purities: ["18K White Gold", "18K Yellow Gold", "Platinum"],
    sizes: ["One Size"],
    stones: ["Round Brilliant Cut"],
    carat: "1.1 Carats Total",
    specs: [
      { label: "Settings", value: "Double Prong with Micro Halo" },
      { label: "Clarity", value: "VVS2" },
      { label: "Post Style", value: "Threaded Screw Posts for Safety" },
      { label: "Warranty", value: "Lifetime Maintenance Included" }
    ],
    isBestSeller: false
  },
  {
    id: "prod-010",
    name: "Celestial Eternity Cuff Bracelet",
    price: 19500,
    rating: 4.9,
    reviewCount: 18,
    category: "Bracelets",
    collection: "Tennis Bracelets",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
      tennisBraceletImg
    ],
    badge: "Limited Edition",
    description: "A bold, sculptural cuff featuring stellar starburst carvings inset with flawless diamonds. Melds modern chic with ancient, mythological luxury style.",
    purities: ["18K Yellow Gold", "Platinum"],
    sizes: ["16 cm", "17.5 cm"],
    stones: ["Princess Cut Diamond", "Round Brilliant Cut"],
    carat: "2.8 Carats Total",
    specs: [
      { label: "Carvings", value: "Celestial Starburst Relief" },
      { label: "Hinged Lock", value: "Dual Side Push Button Release" },
      { label: "Width", value: "6.5mm Profile" },
      { label: "Certification", value: "Pradeep Jewellers Hallmarked & GIA Certified" }
    ],
    isBestSeller: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-001",
    name: "Lady Victoria Sterling",
    role: "Collector & Benefactor",
    text: "The Aurelia solitaire is an absolute marvel of craftsmanship. The diamond sits elevated, capturing candlelit rooms in a way that feels utterly hypnotic. Pradeep Jewellers has outdone themselves.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    date: "June 14, 2026"
  },
  {
    id: "test-002",
    name: "Marcus Vance",
    role: "Bespoke Patron",
    text: "The private design appointment was seamless and private. We reviewed GIA diamonds on state-of-the-art displays and constructed an engagement ring that my fiancé says is a historical masterpiece.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    date: "May 29, 2026"
  },
  {
    id: "test-003",
    name: "Elena Rostova",
    role: "Gala Chair",
    text: "For the charity gala, the Cascade Drop Earrings stole the evening. They hold a mesmerizing fluid drape that sparkles dynamically with every single turn. Remarkable support and delivery.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    date: "April 11, 2026"
  }
];

export const INSTAGRAM_IMAGES = [
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=600",
];
