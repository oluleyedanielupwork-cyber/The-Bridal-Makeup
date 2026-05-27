/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQ_DATA } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#F1D4D4] relative overflow-hidden border-t border-[#E6D2D2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Title and Help Center card */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#FAF7F4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
              Support Portal
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-6">
              Frequently <span className="italic font-normal">Asked</span> Questions
            </h2>
            <p className="text-sm md:text-base text-[#5C4F4A] font-light leading-relaxed mb-10">
              Clear, transparent information regarding scheduling windows, location travel parameters, trial sessions, and client bookings.
            </p>

            {/* Custom Interactive Floating Contact Help Card - Inspired by Sereva (Image 2) */}
            <div className="bg-[#FAF7F4] p-8 rounded-3xl border border-[#E6D2D2] shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#C79B9B]/10 rounded-bl-3xl" />
              <div className="p-3 bg-[#F1D4D4] text-[#C79B9B] rounded-2xl w-fit border border-[#E6D2D2] mb-6">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="font-sans text-lg font-semibold text-[#3A2E2B] mb-2">
                Have a customized question?
              </h3>
              <p className="text-xs text-[#5C4F4A] font-light leading-relaxed mb-6">
                Our lead coordinator matches individual requirements personally. Reach out directly via digital enquiry or phone.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B] text-xs font-mono uppercase tracking-widest rounded-full transition-all duration-350 shadow-sm font-semibold"
              >
                Inquire Directly
              </a>
            </div>
          </div>

          {/* Right Column: Accordion Drawer Checklist */}
          <div className="lg:col-span-7 space-y-4">
            {FAQ_DATA.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#FAF7F4] rounded-3xl border border-[#E6D2D2] overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-[#F1D4D4]/30 transition-colors focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C79B9B] mb-1">
                        {faq.category}
                      </span>
                      <span className="font-sans text-sm md:text-base font-medium text-[#3A2E2B] leading-tight">
                        {faq.question}
                      </span>
                    </div>
                    {/* Toggle Icon */}
                    <div className={`p-2 rounded-full border border-[#E6D2D2] text-[#5C4F4A] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#3A2E2B] text-[#FAF7F4]' : 'bg-[#F1D4D4]'}`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="border-t border-[#F1D4D4]"
                      >
                        <p className="p-6 text-xs md:text-sm text-[#5C4F4A] font-light leading-relaxed bg-[#F1D4D4]/10">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
