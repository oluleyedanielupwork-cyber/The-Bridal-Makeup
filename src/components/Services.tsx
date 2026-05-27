/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Search, Scissors, Sparkles, AlertCircle, Home, MapPin } from 'lucide-react';
import { SERVICES_DATA } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#F1D4D4] relative overflow-hidden border-t border-[#E6D2D2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#FAF7F4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
            Bespoke Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-4">
            Our Styling <span className="italic font-normal">Disciplines</span> & Guidelines
          </h2>
          <p className="text-sm md:text-base text-[#5C4F4A] font-light">
            We offer premier hair and cosmetic artistry, available on-location for group celebrations, or within our private Carlton wellness sanctuary.
          </p>
        </div>

        {/* Elegant Service Guidelines Block - REDESIGNED booking conditions from Image 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Bridal Group Policy */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FAF7F4] p-8 rounded-3xl border border-[#C79B9B]/30 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C79B9B]/5 rounded-bl-[100px]" />
            <div className="p-3 bg-[#F1D4D4] text-[#C79B9B] rounded-2xl w-fit border border-[#E6D2D2] mb-6">
              <Home className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-[#3A2E2B] mb-2">
              Bridal Parties (5+ Services)
            </h3>
            <span className="font-mono text-[10px] uppercase text-[#C79B9B] tracking-wider bg-[#C79B9B]/10 px-2.5 py-0.5 rounded-full font-medium">
              On-Location Travel
            </span>
            <p className="text-xs text-[#5C4F4A] font-light leading-relaxed mt-4 mb-4 font-normal">
              Comprehensive hair and makeup curation on-location. Eligible for bookings all the way through **December 2026**. Travels Sydneywide.
            </p>
          </motion.div>

          {/* Event Makeup Studio Only Policy */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FAF7F4] p-8 rounded-3xl border border-[#E6D2D2] shadow-sm relative overflow-hidden"
          >
            <div className="p-3 bg-[#F1D4D4] text-[#C79B9B] rounded-2xl w-fit border border-[#E6D2D2] mb-6">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-[#3A2E2B] mb-2">
              Event Makeup (Studio Only)
            </h3>
            <span className="font-mono text-[10px] uppercase text-[#5C4F4A] tracking-wider bg-[#F1D4D4] border border-[#E6D2D2] px-2.5 py-0.5 rounded-full font-medium">
              4-Week Window
            </span>
            <p className="text-xs text-[#5C4F4A] font-light leading-relaxed mt-4 mb-4">
              Individual event makeup is hosted exclusively at our private Carlton studio. Appointments open precisely **4 weeks in advance**.
            </p>
          </motion.div>

          {/* Hairstyling Studio Only Policy */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FAF7F4] p-8 rounded-3xl border border-[#E6D2D2] shadow-sm relative overflow-hidden"
          >
            <div className="p-3 bg-[#F1D4D4] text-[#5C4F4A] rounded-2xl w-fit border border-[#E6D2D2] mb-6">
              <Scissors className="w-5 h-5" />
            </div>
            <h3 className="font-sans text-lg font-semibold text-[#3A2E2B] mb-2">
              Hairstyling (Studio Only)
            </h3>
            <span className="font-mono text-[10px] uppercase text-[#5C4F4A] tracking-wider bg-[#F1D4D4] border border-[#E6D2D2] px-2.5 py-0.5 rounded-full font-medium">
              4-Week Window
            </span>
            <p className="text-xs text-[#5C4F4A] font-light leading-relaxed mt-4 mb-4">
              Individual hair design, blow-styling, or updos are hosted exclusively in-studio. Appointments book up to **4 weeks in advance**.
            </p>
          </motion.div>
        </div>

        {/* Detailed Services Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[#FAF7F4] rounded-[32px] p-8 border border-[#E6D2D2] hover:border-[#C79B9B] transition-colors duration-300 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-[10px] uppercase bg-[#F1D4D4] border border-[#E6D2D2] px-3 py-1 rounded-full text-[#5C4F4A]">
                    {service.category === 'combined' ? 'Combined Signature' : service.category}
                  </span>
                  <span className="font-sans text-sm font-semibold text-[#C79B9B]">
                    {service.price}
                  </span>
                </div>
                
                <h3 className="font-display text-2xl font-light text-[#3A2E2B] mb-4">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-[#5C4F4A] font-light mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5 text-xs text-[#3A2E2B] font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C79B9B] mt-1.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#F1D4D4] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#5C4F4A]">
                  Duration: {service.duration}
                </span>
                <span className="text-[10px] font-mono text-[#C79B9B] flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> {service.locationStyle}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core T&C Acknowledgement Bar from Image 1 */}
        <div className="mt-12 text-center p-4 bg-[#FAF7F4] hover:bg-[#F1D4D4] transition-colors border border-[#E6D2D2] rounded-2xl max-w-4xl mx-auto flex items-center justify-center gap-3 shadow-xs">
          <AlertCircle className="w-4 h-4 text-[#C79B9B]" />
          <p className="text-[11px] md:text-xs font-mono text-[#5C4F4A] uppercase tracking-wider">
            By submitting an official enquiry page form, you agree to our standard terms of service &amp; styling agreements.
          </p>
        </div>
      </div>
    </section>
  );
}
