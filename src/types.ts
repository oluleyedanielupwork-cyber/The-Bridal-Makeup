/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  category: 'makeup' | 'hairstyling' | 'combined';
  description: string;
  price?: string;
  duration?: string;
  locationStyle: 'Studio Exclusive' | 'On Location' | 'Flexible';
  details: string[];
}

export interface BridalPackage {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  recommendedFor: string;
  features: string[];
  minimumServices?: number;
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  date: string;
  comment: string;
  rating: number;
  location: string;
  avatar?: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface BookingEnquiry {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  igHandle: string;
  serviceType: string;
  makeupCount: number;
  hairCount: number;
  eventDate: string;
  readyTime: string;
  location: string;
  suburb: string;
  postcode: string;
  questions: string;
  agreeToTerms: boolean;
}
