/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Bridal Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <nav
        id="luxury-navbar"
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'top-0 bg-[#FAF7F4]/90 backdrop-blur-md shadow-sm border-b border-[#FAF7F4]/20 py-4'
            : 'top-3 bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Branding */}
          <a href="#" className="flex flex-col select-none group">
            <span className="font-display text-2xl md:text-3xl font-light tracking-[0.18em] text-[#3A2E2B] hover:text-[#C79B9B] transition-colors duration-350">
              the bridal salon
            </span>
            <span className="text-[9px] md:text-[10px] font-mono tracking-[0.3em] text-[#5C4F4A] uppercase mt-0.5">
              makeup & hairstyling sydney
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-sans tracking-wide text-[#5C4F4A] hover:text-[#3A2E2B] transition-colors duration-250 relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C79B9B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* Socials & Call-to-Action */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-4 text-[#5C4F4A]">
              <a
                href="https://instagram.com/thebridalsalonsydney"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C79B9B] transition-colors duration-200"
                aria-label="Instagram Link"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </a>
              <a
                href="https://facebook.com/thebridalsalon"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C79B9B] transition-colors duration-200"
                aria-label="Facebook Link"
              >
                <Facebook className="w-[18px] h-[18px]" />
              </a>
            </div>
            <a
              href="#booking"
              className="px-6 py-2.5 bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B] font-mono text-[11px] uppercase tracking-widest rounded-full transition-all duration-350 shadow-sm font-medium"
            >
              Enquire Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <a
              href="#booking"
              className="px-4 py-2 bg-[#3A2E2B] text-[#FAF7F4] font-mono text-[10px] uppercase tracking-widest rounded-full font-medium"
            >
              Enquire
            </a>
            <button
              id="menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#3A2E2B] hover:text-[#C79B9B] transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 bg-[#FAF7F4] shadow-xl rounded-2xl border border-[#E6D2D2] p-6 lg:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-sans font-medium text-[#5C4F4A] hover:text-[#3A2E2B] border-b border-[#F1D4D4] pb-2 transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E6D2D2]">
              <div className="flex items-center gap-4 text-[#5C4F4A]">
                <a
                  href="https://instagram.com/thebridalsalonsydney"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C79B9B]"
                  aria-label="Instagram Mobile"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C79B9B]"
                  aria-label="Facebook Mobile"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
              <a
                href="#booking"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-2.5 bg-[#3A2E2B] text-[#FAF7F4] text-xs font-mono uppercase tracking-widest rounded-full text-center"
              >
                Inquire Form
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
