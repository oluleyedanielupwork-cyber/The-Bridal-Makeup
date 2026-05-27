/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BridalPackages from './components/BridalPackages';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-[#C79B9B]/30 selection:text-[#3A2E2B] bg-[#F1D4D4] text-[#3A2E2B]">
      {/* Dynamic top thin branding bar */}
      <div className="w-full py-2 bg-[#3A2E2B] text-[#C79B9B] text-[9px] font-mono uppercase tracking-[0.25em] text-center select-none relative z-50">
        Sydneywide Travel Availability • Acceptance Calendar Open Up To December 2026
      </div>

      {/* Floating elegant navigation bar */}
      <Navbar />

      {/* Structured Sections representing world-class bridal salon brand */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services & Core Policy Regulations Section */}
        <Services />

        {/* Bridal Curated Packages & Pricing Info */}
        <BridalPackages />

        {/* Real Bride Case Studies and Reviews */}
        <Testimonials />

        {/* Artistic Portfolio Gallery Section */}
        <Gallery />

        {/* Detailed Support accordion portal */}
        <FAQ />

        {/* Premium dialog contact block */}
        <BookingForm />
      </main>

      {/* Coordinate & Branding Footer layout */}
      <Footer />
    </div>
  );
}
