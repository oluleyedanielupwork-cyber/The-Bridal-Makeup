/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, ArrowUp, Send } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-[#3A2E2B] text-[#FAF7F4] pt-20 pb-12 border-t border-[#C79B9B]/20 relative overflow-hidden">
      {/* Delicate Amber Vector Glow */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#C79B9B]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-[#FAF7F4]/10">
          
          {/* Logo Brand Descriptor Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <a href="#" className="flex flex-col mb-4">
                <span className="font-display text-2xl md:text-3xl font-light tracking-[0.18em] text-[#C79B9B]">
                  the bridal salon
                </span>
                <span className="text-[9px] md:text-[10px] font-mono tracking-[0.3em] text-[#FAF7F4]/60 uppercase mt-0.5">
                  makeup & hairstyling sydney
                </span>
              </a>
              <p className="text-xs md:text-sm text-[#FAF7F4]/70 font-light leading-relaxed max-w-sm mt-4">
                A highly synchronized, luxury beauty styling studio curated by Kristie Defino. Merging dewy skincare with structural hairstyling to form timeless records.
              </p>
            </div>

            {/* Quick Mobile trigger from Image 1 */}
            <div className="mt-8 flex flex-col gap-1.5">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#C79B9B]">
                Immediate Direct Contact
              </span>
              <a
                href="tel:+61405200596"
                className="text-xs text-[#FAF7F4]/90 hover:text-[#C79B9B] flex items-center gap-1.5 transition-colors duration-250 font-light"
              >
                <Phone className="w-3.5 h-3.5" /> Direct Call via Mobile &amp; SMS
              </a>
            </div>
          </div>

          {/* Quick Links Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] mb-2 font-semibold">
              Portal Directory
            </h4>
            <ul className="space-y-3 font-sans text-xs md:text-sm font-light text-[#FAF7F4]/80">
              <li>
                <a href="#about" className="hover:text-[#C79B9B] transition-colors focus:outline-none">About Lead Artist</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C79B9B] transition-colors focus:outline-none">Styling Guidelines</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#C79B9B] transition-colors focus:outline-none">Bridal Tiers</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C79B9B] transition-colors focus:outline-none">Artist Portfolio</a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#C79B9B] transition-colors focus:outline-none">Open Enquiry</a>
              </li>
            </ul>
          </div>

          {/* Extracted Contact Info Columns from Image 1 Footer Panels */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] mb-2 font-semibold">
              Studio Coordinates
            </h4>
            <div className="space-y-4 text-xs md:text-sm font-light text-[#FAF7F4]/80">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4.5 h-4.5 text-[#C79B9B] mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-sans font-medium text-white text-xs">Carlton Sanctuary</h5>
                  <p className="text-xs text-[#FAF7F4]/60 mt-0.5">Carlton, NSW 2218, Sydney, Australia</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="w-4.5 h-4.5 text-[#C79B9B] mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-sans font-medium text-white text-xs">Direct Telephone</h5>
                  <p className="text-xs text-[#FAF7F4]/60 mt-0.5">+61 405 200 596</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="w-4.5 h-4.5 text-[#C79B9B] mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-sans font-medium text-white text-xs">Inquiries &amp; Editorial</h5>
                  <a href="mailto:hello@thebridalsalonsydney.com.au" className="text-xs text-[#FAF7F4]/60 hover:text-[#C79B9B] transition-colors mt-0.5 block">
                    hello@thebridalsalonsydney.com.au
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Layout Bottom and copyright credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-[10px] sm:text-xs text-[#FAF7F4]/40 font-mono tracking-wide">
            &copy; {new Date().getFullYear()} The Bridal Salon Sydney. All Rights Reserved. Private Studio.
          </p>

          {/* Social Icons grid */}
          <div className="flex items-center gap-4 text-[#FAF7F4]/60">
            <a
              href="https://instagram.com/thebridalsalonsydney"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#C79B9B] transition-colors p-2 rounded-full border border-white/5 bg-white/[0.02]"
              aria-label="Instagram Footer Link"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com/thebridalsalon"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#C79B9B] transition-colors p-2 rounded-full border border-white/5 bg-white/[0.02]"
              aria-label="Facebook Footer Link"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* Back to Top button */}
            <button
              onClick={scrollToTop}
              className="p-2 ml-4 rounded-full border border-white/10 hover:border-[#C79B9B] text-[#C79B9B] hover:bg-[#C79B9B]/15 transition-all duration-300"
              aria-label="Scroll Back To Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
