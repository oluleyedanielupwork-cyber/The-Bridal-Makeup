/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const kristieImage = "https://static.wixstatic.com/media/9cb4b6_683ab2abf1084500b9c431e537d3e2bd~mv2.jpeg/v1/fill/w_368,h_526,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/7642A139-6E53-4899-B367-AC6166DEE6BE_JPEG.jpeg";

  return (
    <section id="about" className="py-24 bg-[#FAF7F4] relative border-t border-[#E6D2D2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Founder Image with organic layout framing */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[400px] aspect-[3/4] rounded-[36px] overflow-hidden shadow-xl border-4 border-[#FAF7F4] bg-[#FAF7F4]"
            >
              <img
                src={kristieImage}
                alt="Kristie Defino - Bridal Makeup Founder"
                className="w-full h-full object-cover object-center select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E2B]/20 via-transparent to-transparent pointer-events-none" />
            </motion.div>
            
            {/* Visual Decorative Accent Frame */}
            <div className="absolute -inset-4 border border-[#C79B9B]/20 rounded-[44px] pointer-events-none -z-10 transform translate-x-3 translate-y-3" />
          </div>

          {/* Right Column - Brand Story & Verbatim + Improved Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Label */}
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium">
                The Creative Vision
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extralight tracking-tight leading-tight text-[#3A2E2B] mb-6">
              Meet <span className="italic font-normal">Kristie Defino</span> — Founder & Lead Bridal Artist
            </h2>

            {/* Improved Copy Section */}
            <p className="text-[#5C4F4A] text-base md:text-lg font-light leading-relaxed mb-8">
              Welcome to our digital sanctuary. I’m Kristie Defino, and I am absolutely delighted you’re here. 
              Together, we will curate a timeless, high-fashion beauty aesthetic that celebrates your innate allure. 
              Whether you have precise bridal inspirations, organic vibes to explore, or are seeking tailored structural styling direction, consider this portal the beginning of our fine art collaboration.
            </p>

            {/* Original Copy Verbatim Frame - styled elegantly like a handwritten note */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#F1D4D4] rounded-2xl p-6 border-l-4 border-[#C79B9B] mb-8 shadow-sm flex flex-col"
            >
              <p className="font-display text-lg italic leading-relaxed text-[#3A2E2B] hover:text-[#C79B9B] transition-colors mb-3">
                "Welcome to our enquiry page. Hello, I'm Kristie Defino, and I'm delighted that you're here. Whether you have questions, ideas, or need assistance, this is the perfect place to start our conversation. Your beauty needs and enquiry is very important to me and I look forward to connecting with you."
              </p>
              <span className="font-mono text-[10px] tracking-widest text-[#5C4F4A] uppercase">
                Owner & Stylist • The Bridal Salon Sydney
              </span>
            </motion.div>

            {/* Signature Credential Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E6D2D2]">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-[#F1D4D4] text-[#C79B9B] border border-[#E6D2D2]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#3A2E2B] mb-1">
                    Bespoke Editorial Focus
                  </h4>
                  <p className="text-xs text-[#5C4F4A] leading-normal font-light">
                    Every pigment selection, lash depth, and hair set is master-tuned for photographic radiance.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-[#F1D4D4] text-[#C79B9B] border border-[#E6D2D2]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#3A2E2B] mb-1">
                    Strict Quality Control
                  </h4>
                  <p className="text-xs text-[#5C4F4A] leading-normal font-light">
                    Exclusively working with leading, high-end cosmetic formulations and professional tools.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
