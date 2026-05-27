/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, BridalPackage, Testimonial, FaqItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 's1',
    title: 'Bespoke Bridal Makeup Artistry',
    category: 'makeup',
    description: 'A customized, luminous makeup application showcasing flawless skin, elegant contours, and curated tones tailored to amplify your classic features under any lighting.',
    price: 'By Consultation',
    duration: '90 - 120 mins',
    locationStyle: 'On Location',
    details: [
      'Comprehensive tone and skin texture analysis',
      'Premium preparation using high-end luxury skincare systems',
      'Flawless water-resistant application (custom-blended foundation)',
      'Individual luxury lashes custom-placed for ultimate balance',
      'Bespoke mini touch-up kit provided (lip colour, oil control, sponge)'
    ]
  },
  {
    id: 's2',
    title: 'High-End Bridal Hairstyling',
    category: 'hairstyling',
    description: 'Expert hair design crafted with premium texturizers and set techniques. From sculptural editorial updos to soft romantic deconstructed Hollywood waves.',
    price: 'By Consultation',
    duration: '75 - 90 mins',
    locationStyle: 'On Location',
    details: [
      'Interactive volume, density, and structure mapping',
      'Premium heat protection & dry hold texture infusions',
      'Expert placement of veils, hairpieces, or fresh florals',
      'Form-locking styling to endure humidity, gentle breeze, and dancing'
    ]
  },
  {
    id: 's3',
    title: 'Elite Editorial Event Styling',
    category: 'combined',
    description: 'Perfect for galas, red carpets, editorial campaigns, or key individual celebrations. Tailored directly to those looking to express high fashion confidence.',
    price: '$280 - $350',
    duration: '120 mins',
    locationStyle: 'Studio Exclusive',
    details: [
      'Full modern visual alignment to your fashion look',
      'Premium makeup with long-wear airbrush feel',
      'Expert hairstyling (sleek down-dos, high ponytails, or relaxed waves)',
      'Conducted exclusively in our high-fashion Carlton Studio'
    ]
  }
];

export const PACKAGES_DATA: BridalPackage[] = [
  {
    id: 'p1',
    name: 'The Editorial Bride Portfolio',
    subtitle: 'Our Ultimate Bespoke Styling Signature',
    description: 'A comprehensive visual development experience for the bride who regards her wedding aesthetic as an artistic expression. Entrusted completely to Kristie Defino to craft a flawless, timeless memory.',
    recommendedFor: 'Brides seeking maximum luxury, preview trials, and day-of exclusive styling care.',
    features: [
      '1x Comprehensive Preview Trial in our Carlton Studio (makeup & hair)',
      'Day-of Elite Styling on location (makeup curation & structural hairstyling)',
      'Extended day-of touch-up window (pre-reception styling adjustment)',
      'Elite Luxury Touch-Up Kit (full volume lip glaze, powder pods, silk blotting)',
      'Complimentary placement of veil or custom client jewelry'
    ],
    highlight: true
  },
  {
    id: 'p2',
    name: 'The Bridal Party Collection',
    subtitle: 'Seamless, Cohesive Beauty Curation',
    description: 'A beautifully coordinated group experience for the bridal party. Ensures that while every individual’s natural features are elevated, there is a consistent, curated aesthetic thread winding through the overall party.',
    recommendedFor: 'Bridal groups of 5+ services. Eligible for premium travel booking across Sydney.',
    features: [
      'Master coordination by Kristie Defino & elite associate artists',
      'Bespoke hair and makeup matching the color theme of the day',
      'Specialized individual lash application for all party members',
      'Detailed skin preparation based on individual skin profiles',
      'Group booking window open up to December 2026'
    ],
    minimumServices: 5,
    highlight: false
  },
  {
    id: 'p3',
    name: 'The Carlton Studio Elite',
    subtitle: 'Classic Individual Brilliance',
    description: 'A streamlined version of our styling signature, designed specifically for intimate weddings, elopements, or brides who can comfortably travel to our private Carlton sanctuary on the morning of their event.',
    recommendedFor: 'Elopements, micro-weddings, and budget-conscious luxury seekers.',
    features: [
      'One on one bridal makeup styling in our private luxury Carlton studio',
      'Perfected structural hair setting (updo or modern waves)',
      'Premium individual eyelash design and lock-in spray',
      'Exquisite luxury bridal gift bag containing styling essentials',
      'Bookable up to 4 weeks in advance based on studio calendar availability'
    ],
    highlight: false
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    author: 'Seraphina Vance',
    role: 'Editorial Bride',
    date: 'April 2026',
    comment: 'Kristie is not just a makeup artist; she is a visual poet. She transformed my exact mood board into a dewy, glowing reality that looked spectacular in print and felt like absolute weightless air on my skin. I never felt more beautiful or more authentically myself.',
    rating: 5,
    location: 'Hunter Valley, NSW'
  },
  {
    id: 't2',
    author: 'Elena Rostova',
    role: 'Modern Luxe Bride',
    date: 'March 2026',
    comment: 'We booked the Bridal Party Collection for my group of 6. Kristie and her associate moved with such calm poise. Every bridesmaid looked gorgeous, and our makeup stayed flawlessly locked in from the midday garden photos all the way to 2 AM on the dancefloor.',
    rating: 5,
    location: 'Mosman, Sydney'
  },
  {
    id: 't3',
    author: 'Chloe Sinclair',
    role: 'Intimate Ceremony Bride',
    date: 'May 2026',
    comment: 'My studio appointment at Carlton was a blissful dream. The space is so calm and visually inspiring, and Kristie’s skin preparation was pure magic. My Hollywood waves were structural yet had this incredibly soft brushable bounce that lasted all weekend!',
    rating: 5,
    location: 'Carlton Studio, NSW'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'f1',
    category: 'Bookings & Dates',
    question: 'How far in advance can I secure my booking?',
    answer: 'For large Bridal parties and group bookings consisting of 5 or more individual services, our schedule is currently open and accepting premium reservations up to December 2026. For individual event hair, makeup, or smaller studio appointments, booking opens precisely 4 weeks in advance.'
  },
  {
    id: 'f2',
    category: 'Travel & Studio Locations',
    question: 'Do you travel on-location, or do I need to attend the studio?',
    answer: 'For group reservations of 5+ services (bridal parties, families), we travel directly to your location, hotel, or estate within Sydney and surrounding regions. For individual makeup and hairstyling services, these are hosted exclusively in our private, minimalist Carlton, NSW 2218 studio.'
  },
  {
    id: 'f3',
    category: 'Bridal Trial',
    question: 'What happens during a bridal trial, and is it mandatory?',
    answer: 'While trials are not strictly mandatory, they are highly recommended as part of "The Editorial Bride Portfolio". We spend 2 hours mapping out your skin profile, testing custom color palettes, and refining the structural hold of your hair. This guarantees peace of mind and an effortless flow on the morning of your wedding.'
  },
  {
    id: 'f4',
    category: 'Terms & Policies',
    question: 'What are your Booking Terms and Cancelation conditions?',
    answer: 'All formal bookings require a secure Booking Deposit and signed reservation client agreement to lock in the calendar. By completing the digital contact form and submitting your request, you acknowledge that you have read, understood, and agreed to our standard Terms & Conditions of Service (T&Cs).'
  }
];

export const GALLERY_DATA = [
  {
    id: 'g1',
    title: 'The Dewy Editorial Glow',
    subtitle: 'Classic high-contrast skin prep with subtle nude lips.',
    tag: 'Makeup Curation'
  },
  {
    id: 'g2',
    title: 'Deconstructed Hollywood Waves',
    subtitle: 'Soft, structural, highly polished waves with dimensional shine.',
    tag: 'Hairstyling'
  },
  {
    id: 'g3',
    title: 'The Minimalist Classic Bride',
    subtitle: 'An air of effortless grace and organic romantic tones.',
    tag: 'Bespoke Bridal'
  }
];
