/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Check, Flame, Users, Sparkles, BookOpen } from 'lucide-react';
import { PACKAGES_DATA } from '../data';

export default function BridalPackages() {
  return (
    <section id="packages" className="py-24 bg-[#FAF7F4] relative overflow-hidden border-t border-[#E6D2D2]">
      {/* Decorative Warm Blush Backdrop Glow */}
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-[#C79B9B]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#F1D4D4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
            Bespoke Pricing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-4">
            Curated <span className="italic font-normal">Bridal Packages</span>
          </h2>
          <p className="text-sm md:text-base text-[#5C4F4A] font-light">
            Crafted to provide a bespoke stress-free beauty sequence. Select the investment tier that honors your bridal group scale.
          </p>
        </div>

        {/* Packages Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              className={`rounded-[36px] p-8 md:p-10 flex flex-col justify-between transition-all duration-350 relative shadow-sm ${
                pkg.highlight
                  ? 'bg-[#3A2E2B] text-[#FAF7F4] shadow-2xl border-2 border-[#C79B9B]'
                  : 'bg-[#F1D4D4] text-[#3A2E2B] border border-[#E6D2D2]'
              }`}
            >
              {/* Highlight Ribbon */}
              {pkg.highlight && (
                <div className="absolute top-6 right-6 bg-[#C79B9B] text-[#3A2E2B] text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Signature Selection
                </div>
              )}

              <div>
                {/* Package Name */}
                <div className="mb-6">
                  <span className={`font-mono text-[10px] uppercase tracking-wider ${pkg.highlight ? 'text-[#C79B9B]' : 'text-[#B58484]'}`}>
                    {pkg.subtitle}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-light tracking-wide mt-2">
                    {pkg.name}
                  </h3>
                </div>

                {/* Description */}
                <p className={`text-xs md:text-sm font-light leading-relaxed mb-8 ${pkg.highlight ? 'text-[#FAF7F4]/80' : 'text-[#5C4F4A]'}`}>
                  {pkg.description}
                </p>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <span className={`text-[11px] font-mono uppercase tracking-widest block mb-1 ${pkg.highlight ? 'text-[#C79B9B]' : 'text-[#5C4F4A]'}`}>
                    What is Included:
                  </span>
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div className={`p-0.5 rounded-full mt-1 ${pkg.highlight ? 'bg-[#C79B9B] text-[#3A2E2B]' : 'bg-[#3A2E2B] text-[#FAF7F4]'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs md:text-sm font-light leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="pt-8 border-t border-[#E6D2D2]/20 mt-6">
                <p className={`text-[11px] font-mono uppercase tracking-wider mb-6 ${pkg.highlight ? 'text-[#C79B9B]/80' : 'text-[#C79B9B]'}`}>
                  Recommended: {pkg.recommendedFor}
                </p>
                <a
                  href="#booking"
                  className={`w-full py-3.5 rounded-full font-mono text-xs uppercase tracking-widest text-center block transition-all duration-300 ${
                    pkg.highlight
                      ? 'bg-[#C79B9B] hover:bg-[#FAF7F4] text-[#3A2E2B] font-medium shadow-md'
                      : 'bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B] font-medium'
                  }`}
                >
                  Configure My Packages
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Minimum Requirement Quote */}
        <div className="mt-16 text-center max-w-xl mx-auto">
          <p className="text-xs text-[#5C4F4A] font-light leading-relaxed">
            * Note: Group bookings require a minimum of **5 styling services** to qualify for on-location mobile styling travel across Sydney and NSW districts. Single individual services are offered exclusively in-studio.
          </p>
        </div>
      </div>
    </section>
  );
}
