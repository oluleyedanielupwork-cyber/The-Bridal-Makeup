/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Camera, Eye, Sparkles } from 'lucide-react';
import { GALLERY_DATA } from '../data';

export default function Gallery() {
  const images = {
    makeup: "/src/assets/images/gallery_makeup_palette_1779854253641.png",
    hair: "/src/assets/images/gallery_updo_1779854229180.png",
    editorial: "/src/assets/images/bridal_hero_banner_1779854180666.png"
  };

  const galleryItems = [
    {
      ...GALLERY_DATA[0],
      img: images.makeup,
      span: 'lg:col-span-4'
    },
    {
      ...GALLERY_DATA[1],
      img: images.hair,
      span: 'lg:col-span-4'
    },
    {
      ...GALLERY_DATA[2],
      img: images.editorial,
      span: 'lg:col-span-4'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-[#FAF7F4] relative overflow-hidden border-t border-[#E6D2D2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#F1D4D4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
            Artistic Portfolio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-4">
            The Editorial <span className="italic font-normal">Gallery</span>
          </h2>
          <p className="text-sm md:text-base text-[#5C4F4A] font-light">
            A visual repository showcasing our real, un-retouched bridal skincare prep, customized lash maps, and structural hair holds.
          </p>
        </div>

        {/* Gallery Dynamic Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`${item.span} group relative rounded-[40px] overflow-hidden aspect-[3/4] bg-[#F1D4D4] border border-[#E6D2D2] shadow-sm hover:shadow-xl transition-all duration-350`}
            >
              {/* Image element with required referrerPolicy */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out select-none"
                referrerPolicy="no-referrer"
              />

              {/* Sophisticated Dark Fade Gradient layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E2B]/80 via-[#3A2E2B]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Floating Tag */}
              <span className="absolute top-6 left-6 font-mono text-[9px] uppercase tracking-widest bg-[#FAF7F4]/90 backdrop-blur-md text-[#3A2E2B] px-3.5 py-1.5 rounded-full border border-[#E6D2D2] shadow-sm font-semibold">
                {item.tag}
              </span>

              {/* Text Context Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F4]">
                <h3 className="font-display text-2xl font-light tracking-wide mb-2 group-hover:text-[#C79B9B] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF7F4]/80 font-light leading-relaxed">
                  {item.subtitle}
                </p>

                {/* Micro-interaction Line */}
                <div className="w-0 group-hover:w-full h-[1px] bg-[#C79B9B] mt-4 transition-all duration-500 origin-left" />
              </div>

              {/* Soft Camera Eye icon button */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2.5 rounded-full bg-[#FAF7F4] text-[#3A2E2B] shadow-lg border border-[#E6D2D2]">
                <Camera className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gallery bottom callout */}
        <div className="mt-16 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C4F4A]">
            Daily updates, bridal tutorials, and live masterclass reviews on our Instagram feed.
          </p>
          <a
            href="https://instagram.com/thebridalsalonsydney"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-[#C79B9B] hover:text-[#3A2E2B] hover:underline transition-colors mt-4 font-medium"
          >
            Follow @thebridalsalonsydney <Camera className="w-4 h-4 ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
