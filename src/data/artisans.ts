/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Artisan } from '../types';
import artisanAlistair from '../assets/images/artisan_alistair_1782570477339.jpg';
import artisanElena from '../assets/images/artisan_elena_1782570491583.jpg';
import artisanArthur from '../assets/images/artisan_arthur_1782570507424.jpg';

export const ARTISANS: Artisan[] = [
  {
    id: 'art-001',
    name: 'Master Alistair Vance',
    role: 'Chief Lapidary & Gemologist',
    experience: '38 Years of Mastery',
    specialty: 'Rough Diamond Selection & Color Optimization',
    bio: 'Having spent nearly four decades inside legendary workshops across Antwerp and London, Alistair is a true whisperer of light. He hand-selects and reads the raw grain of every rough gem, identifying where to strike to release its captive inner fire.',
    quote: 'A diamond doesn\'t reveal its fire to the impatient; you must read the grain of stone like a map of pure light.',
    image: artisanAlistair
  },
  {
    id: 'art-002',
    name: 'Elena Rostova',
    role: 'Senior Stone Setter & Micro-Pavé Specialist',
    experience: '22 Years of Precision',
    specialty: 'High-Gala Micro-Pavé & Platinum Forging',
    bio: 'Elena\'s touch is so delicate she works exclusively under high-magnification stereomicroscopes. She specializes in crafting seamless micro-pavé configurations, seating each micro-diamond with a precision that renders the solid platinum virtually invisible.',
    quote: 'To craft eternity, one must think in microns. If the metal is visible under candlelight, the setting is not yet perfect.',
    image: artisanElena
  },
  {
    id: 'art-003',
    name: 'Arthur Pendelton',
    role: 'Bespoke Sculptor & Creative Director',
    experience: '15 Years of Innovation',
    specialty: 'Hand-Sculpting & Renaissance Geometry',
    bio: 'Arthur bridges classical romance and contemporary sculpture. Drawing inspiration from Renaissance geometry, he sculpts fluid master models from pure beeswax, ensuring every custom-made curve complements the natural grace of its wearer.',
    quote: 'We do not merely forge precious gold; we sculpt wearable architecture that captures the soul\'s fleeting emotions.',
    image: artisanArthur
  }
];
