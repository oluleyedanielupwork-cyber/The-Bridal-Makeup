/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, Quote, Heart } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#F1D4D4] relative overflow-hidden border-t border-[#E6D2D2]">
      {/* Decorative Warm Accent Glow */}
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-[#C79B9B]/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#FAF7F4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
            Client Stories
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-4">
            Testimonials from Our <span className="italic font-normal">Luminous Brides</span>
          </h2>
          <p className="text-sm md:text-base text-[#5C4F4A] font-light">
            Read how we have helped modern brides define their dream beauty chapters with soft, calm precision.
          </p>
        </div>

        {/* Testimonials Grid inspired by Image 2 Sereva review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -4 }}
              className="bg-[#FAF7F4] rounded-[32px] p-8 border border-[#E6D2D2] shadow-sm hover:border-[#C79B9B] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Elegant Ratings Stars */}
                <div className="flex items-center gap-1.5 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C79B9B] text-[#C79B9B]" />
                  ))}
                  <span className="font-mono text-xs text-[#5C4F4A] ml-2">5.0 / 5.0</span>
                </div>

                {/* Testimonial Quote */}
                <div className="relative mb-6">
                  <Quote className="absolute top-[-10px] left-[-10px] w-8 h-8 text-[#C79B9B]/10 pointer-events-none" />
                  <p className="text-sm md:text-base text-[#3A2E2B] font-light leading-relaxed italic relative z-10 pl-2">
                    "{t.comment}"
                  </p>
                </div>
              </div>

              {/* Author & Profile details inspired by Image 2 list items */}
              <div className="pt-6 border-t border-[#F1D4D4] flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-sm font-semibold text-[#3A2E2B]">
                    {t.author}
                  </h4>
                  <p className="text-[11px] font-mono text-[#5C4F4A] uppercase tracking-wider mt-0.5">
                    {t.role} • {t.date}
                  </p>
                </div>
                <span className="text-[10px] font-mono bg-[#F1D4D4] border border-[#E6D2D2] text-[#C79B9B] px-2.5 py-1 rounded-full uppercase">
                  {t.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Heart Graphic and Stats Banner */}
        <div className="mt-16 bg-[#3A2E2B] text-[#FAF7F4] rounded-[40px] p-8 md:p-12 border border-[#C79B9B]/20 flex flex-col md:flex-row justify-around items-center gap-8 shadow-xl animate-fade-in">
          <div className="text-center">
            <h3 className="font-display text-4xl font-light text-[#C79B9B] mb-1">
              420+
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#FAF7F4]/60">
              Luminous Brides Styled
            </p>
          </div>
          <div className="w-[1px] h-12 bg-white/10 hidden md:block" />
          <div className="text-center">
            <h3 className="font-display text-4xl font-light text-[#C79B9B] mb-1">
              100%
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#FAF7F4]/60">
              Flawless Skin Philosophy
            </p>
          </div>
          <div className="w-[1px] h-12 bg-white/10 hidden md:block" />
          <div className="text-center">
            <h3 className="font-display text-4xl font-light text-[#C79B9B] mb-1">
              687+
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#FAF7F4]/60">
              Five-Star Curation Reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
