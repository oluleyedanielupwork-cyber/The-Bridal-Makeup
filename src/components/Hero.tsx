/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, Calendar, Heart } from 'lucide-react';

export default function Hero() {
  const heroImage = "https://i.ibb.co/TMJTqn96/Chat-GPT-Image-May-20-2026-07-52-56-PM.png";
  const updoImage = "/src/assets/images/gallery_updo_1779854229180.png";

  return (
    <section id="hero" className="relative min-h-screen pt-16 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-[#F1D4D4]">
      {/* Decorative Warm Ambient Glow Overlay */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C79B9B]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-[#C79B9B]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center lg:items-start">
        {/* Left Editorial Text Column */}
        <div className="lg:col-span-6 flex flex-col justify-start text-left lg:pt-2">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="h-[1px] w-8 bg-[#C79B9B]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#B58484] font-medium">
              Bespoke Hair & Makeup Artistry Sydney
            </span>
          </motion.div>

          {/* Main Title Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[66px] font-extralight text-[#3A2E2B] tracking-tight leading-[1.05] mb-6"
          >
            Crafting <span className="italic font-normal">luminous</span> beauty for defining wedding moments.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-base md:text-lg text-[#5C4F4A] font-light leading-relaxed max-w-xl mb-10"
          >
            Every bridal look is curated with deep artistry and calm refinement. We design timeless, high-fashion styling assets—from dewy radiant skin to masterfully sculpted hair—crafted exclusively to honor your authenticity.
          </motion.p>

          {/* Buttons & Trust Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-5 mb-12"
          >
            <a
              href="#booking"
              className="px-8 py-4 bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B] font-mono text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-md flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Secure Your Date
            </a>
            <a
              href="#services"
              className="px-8 py-4 border border-[#E6D2D2] hover:border-[#C79B9B] text-[#3A2E2B] hover:bg-[#FAF7F4] font-mono text-xs uppercase tracking-widest rounded-full transition-all duration-300"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Trust Highlights - Custom Visual Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="grid grid-cols-3 gap-4 pt-8 border-t border-[#E6D2D2] max-w-lg"
          >
            <div className="flex flex-col">
              <span className="font-mono text-xs text-[#C79B9B] uppercase tracking-wider mb-1">
                Availability
              </span>
              <span className="font-sans text-sm font-medium text-[#3A2E2B]">
                Up to Dec 2026
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs text-[#C79B9B] uppercase tracking-wider mb-1">
                Studio Base
              </span>
              <span className="font-sans text-sm font-medium text-[#3A2E2B]">
                Carlton, NSW 2218
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs text-[#C79B9B] uppercase tracking-wider mb-1">
                Reviews
              </span>
              <span className="font-sans text-sm font-medium text-[#3A2E2B] flex items-center gap-1">
                5.0 ★ <span className="text-[11px] text-[#5C4F4A] font-light">(687+)</span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Columns - Visual Layout inspired by Image 2 Sereva */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative mt-8 lg:mt-0">
          {/* Premium Organic Framed Image Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[48px] overflow-hidden shadow-2xl border-4 border-[#FAF7F4]"
          >
            <img
              src={heroImage}
              alt="Luxury bridal makeup editorial"
              className="w-full h-full object-cover select-none object-[center_20%]"
              referrerPolicy="no-referrer"
            />
            {/* Dark sophisticated gradient overlay on bottom of the picture */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E2B]/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Secondary Floating Overlap Card (Styling details) */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 40 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, type: 'spring' }}
            className="absolute bottom-[-20px] left-[-10px] md:bottom-[-20px] md:left-[20px] bg-[#FAF7F4] border border-[#E6D2D2] rounded-3xl p-5 shadow-xl max-w-[240px] hidden sm:flex items-center gap-4 hover:translate-y-[-4px] transition-transform duration-300"
          >
            <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 border border-[#E6D2D2]">
              <img
                src={updoImage}
                alt="Intricate Hair Updo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono uppercase text-[#C79B9B] tracking-widest mb-0.5">
                Artistry Focus
              </span>
              <span className="text-sm font-serif font-light text-[#3A2E2B] leading-tight mb-1">
                Hairstyling setting & texturizing
              </span>
              <span className="text-[10px] text-[#5C4F4A]">Carlton Private Sanctuary</span>
            </div>
          </motion.div>

          {/* Floating Rose Gold Sparkle Decal */}
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-10 right-4 bg-[#FAF7F4]/90 backdrop-blur-md rounded-full p-4 shadow-lg text-[#C79B9B] border border-[#E6D2D2] hover:scale-105 transition-transform duration-300"
          >
            <Sparkles className="w-6 h-6 animate-pulse" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
