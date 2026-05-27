/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, Sparkles, Shield, User, Mail, Phone, Instagram, Calendar, Hourglass, MapPin, AlertCircle } from 'lucide-react';
import { BookingEnquiry } from '../types';

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingEnquiry>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    igHandle: '',
    serviceType: '',
    makeupCount: 0,
    hairCount: 0,
    eventDate: '',
    readyTime: '',
    location: '',
    suburb: '',
    postcode: '',
    questions: '',
    agreeToTerms: false
  });

  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleVerifiyClick = () => {
    setIsHumanVerified(!isHumanVerified);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Validation
    const required = [
      formData.firstName,
      formData.lastName,
      formData.email,
      formData.phone,
      formData.igHandle,
      formData.serviceType,
      formData.eventDate,
      formData.readyTime
    ];

    if (required.some(field => !field.trim())) {
      setFormError('Please complete all required fields (*).');
      return;
    }

    if (!formData.agreeToTerms) {
      setFormError('You must agree to our Terms of Service (T&Cs) to submit an enquiry.');
      return;
    }

    if (!isHumanVerified) {
      setFormError('Please slide or click the human verification toggle to unlock our portal.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API response
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // scroll to success block
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 1800);
  };

  const serviceOptions = [
    { value: 'bridal-full', label: 'The Editorial Bride Portfolio (Makeup & Hair)' },
    { value: 'bridal-makeup', label: 'Bespoke Bridal Makeup Only' },
    { value: 'bridal-hair', label: 'High-End Bridal Hairstyling Only' },
    { value: 'editorial-event', label: 'Elite Editorial Event Styling (Studio Exclusive)' },
    { value: 'group-custom', label: 'Bespoke Large Group / Editorial Campaign Curation' }
  ];

  return (
    <section id="booking" className="py-24 bg-[#FAF7F4] relative overflow-hidden border-t border-[#E6D2D2]">
      {/* Background Graphic Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C79B9B]/30 to-transparent" />
      <div className="absolute inset-0 bg-[#C79B9B]/[0.01] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C79B9B] font-medium bg-[#F1D4D4] px-4 py-1.5 rounded-full border border-[#E6D2D2]">
            Bespoke Portals
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extralight tracking-tight text-[#3A2E2B] mt-6 mb-4">
            Digital <span className="italic font-normal">Enquiry</span> Curation
          </h2>
          <p className="text-sm md:text-base text-[#5C4F4A] font-light">
            Due to our curated booking schedule, we accept a limited number of weddings per season. Complete the details below, and Kristie will personally review your request.
          </p>
        </div>

        <div className="bg-[#F1D4D4] border border-[#E6D2D2] rounded-[48px] p-8 md:p-14 shadow-xl">
          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.form
                id="contact-enquiry-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* Form Warning / Error Banner */}
                {formError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-55/90 border border-red-200 text-red-750 rounded-2xl flex items-center gap-3 text-xs md:text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span>{formError}</span>
                  </motion.div>
                )}

                {/* Section A: Individual Profile */}
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] border-b border-[#E6D2D2] pb-2 mb-6 font-semibold">
                    01. Personal Identity Profile
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#C79B9B]" /> First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Elizabeth"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Last Name */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#C79B9B]" /> Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Vance"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#C79B9B]" /> Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="elizabeth@example.com"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#C79B9B]" /> Contact Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+61 405 200 596"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200"
                        required
                      />
                    </div>

                    {/* Instagram */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Instagram className="w-3.5 h-3.5 text-[#C79B9B]" /> Instagram Handle *
                      </label>
                      <input
                        type="text"
                        name="igHandle"
                        value={formData.igHandle}
                        onChange={handleChange}
                        placeholder="@elizabeth_vance_styling"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Section B: Service Configuration */}
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] border-b border-[#E6D2D2] pb-2 mb-6 font-semibold">
                    02. Curated Service Selection
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Service Type Selection */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#C79B9B]" /> Selected Care Disciplines *
                      </label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] outline-none transition-all duration-200 appearance-none cursor-pointer"
                        required
                      >
                        <option value="">Choose your bespoke styling tier...</option>
                        {serviceOptions.map(opt => (
                           <option key={opt.value} value={opt.value} className="bg-[#FAF7F4] text-[#3A2E2B]">{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Number of Makeup */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B]">
                        Required Makeup Services (Quantity)
                      </label>
                      <input
                        type="number"
                        name="makeupCount"
                        min="0"
                        max="20"
                        value={formData.makeupCount === 0 ? '' : formData.makeupCount}
                        placeholder="e.g. 5"
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                      />
                    </div>

                    {/* Number of Hair */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B]">
                        Required Hairstyling Services (Quantity)
                      </label>
                      <input
                        type="number"
                        name="hairCount"
                        min="0"
                        max="20"
                        value={formData.hairCount === 0 ? '' : formData.hairCount}
                        placeholder="e.g. 5"
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section C: Timing and Travel Coordinates */}
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] border-b border-[#E6D2D2] pb-2 mb-6 font-semibold">
                    03. Date, Coordinate Mapping, &amp; Timing
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Event Date */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C79B9B]" /> Event / Wedding Date *
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] outline-none"
                        required
                      />
                    </div>

                    {/* Ready Time */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <Hourglass className="w-3.5 h-3.5 text-[#C79B9B]" /> Time You Need to Be Ready By *
                      </label>
                      <input
                        type="text"
                        name="readyTime"
                        value={formData.readyTime}
                        onChange={handleChange}
                        placeholder="e.g. 12:30 PM"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                        required
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C79B9B]" /> Complete Travel Location (Group Bookings of 5+ only)
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Chateau Elan, Broke Road, Rothbury NSW"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                      />
                    </div>

                    {/* Suburb */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B]">
                        Suburb / District
                      </label>
                      <input
                        type="text"
                        name="suburb"
                        value={formData.suburb}
                        onChange={handleChange}
                        placeholder="e.g. Carlton"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                      />
                    </div>

                    {/* Postcode */}
                    <div className="space-y-2">
                      <label className="text-xs font-sans font-medium text-[#3A2E2B]">
                        Postcode
                      </label>
                      <input
                        type="text"
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleChange}
                        placeholder="e.g. 2218"
                        className="w-full px-5 py-3.5 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section D: Add Ons / Specific Notes */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#C79B9B] border-b border-[#E6D2D2] pb-2 mb-6 font-semibold">
                    04. Conceptual Style Ideas &amp; Questions
                  </h3>
                  <label className="text-xs font-sans font-medium text-[#3A2E2B]">
                    Do you have any specific aesthetic ideals or questions? Let us begin our dialogue:
                  </label>
                  <textarea
                    name="questions"
                    value={formData.questions}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your styling mood board, skin specifications, hair textures, or floral placement visions..."
                    className="w-full px-5 py-4 rounded-2xl bg-[#FAF7F4] border border-[#E6D2D2] focus:border-[#C79B9B] focus:ring-1 focus:ring-[#C79B9B] text-sm text-[#3A2E2B] placeholder-[#5C4F4A]/40 outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* T&C Agreement */}
                <div className="p-4 bg-[#FAF7F4]/60 rounded-2xl border border-[#E6D2D2]/60 flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="mt-1 w-4.5 h-4.5 text-[#3A2E2B] bg-[#F1D4D4] border-[#E6D2D2] rounded outline-none focus:ring-0 cursor-pointer"
                    required
                  />
                  <label htmlFor="agreeToTerms" className="text-xs text-[#5C4F4A] font-light leading-relaxed select-none cursor-pointer">
                    * By selecting this, I agree to the <span className="underline hover:text-[#C79B9B]">Terms &amp; Conditions of Service (T&amp;Cs)</span> as established by The Bridal Salon. I understand that individual event styling is studio-exclusive and group mobile slots require five or more services.
                  </label>
                </div>

                {/* Custom Elegant Human Verify Element (Substitutes bad reCAPTCHA boxes) */}
                <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#E6D2D2]">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={handleVerifiyClick}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                        isHumanVerified
                          ? 'bg-[#C79B9B]/10 border-[#C79B9B] text-[#3A2E2B]'
                          : 'bg-[#FAF7F4] border-[#E6D2D2] text-[#5C4F4A] hover:border-[#C79B9B]'
                      }`}
                    >
                      <Shield className={`w-4 h-4 ${isHumanVerified ? 'text-[#C79B9B] fill-[#C79B9B]' : ''}`} />
                      {isHumanVerified ? 'Human Verified ✓' : 'Click to Verify Human'}
                    </button>
                    <span className="text-[10px] font-mono text-[#5C4F4A] max-w-[150px] leading-tight hidden sm:block">
                      Secure client portal. Prevents spam elements safely.
                    </span>
                  </div>

                  {/* Submission Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`px-10 py-4.5 font-mono text-xs uppercase tracking-widest rounded-full font-medium transition-all duration-300 flex items-center gap-2.5 shadow-md ${
                      isSubmitting
                        ? 'bg-[#E6D2D2] text-[#5C4F4A] cursor-not-allowed'
                        : 'bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-[#5C4F4A]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Securing Portal...
                      </>
                    ) : (
                      <>
                        Submit Dialogue <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              // EXQUISITE SUCCESS CARD
              <motion.div
                id="booking-success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4 flex flex-col items-center"
              >
                <div className="p-4 bg-[#C79B9B]/10 border border-[#C79B9B] text-[#C79B9B] rounded-full mb-6">
                  <CheckCircle className="w-12 h-12" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-[#3A2E2B] font-light mb-4">
                  Enquiry Successfully <span className="italic">Secured</span>
                </h3>
                <p className="text-sm md:text-base text-[#5C4F4A] font-light max-w-xl mx-auto leading-relaxed mb-8">
                  Dearest {formData.firstName}, your styling dialogue proposal is safe inside our private vault. Kristie will personally review your event coordinates for **{formData.eventDate}** and contact you via **{formData.email}** within 48 business hours with an aesthetic outline.
                </p>

                {/* Summary Box */}
                <div className="bg-[#FAF7F4] rounded-3xl p-6 border border-[#E6D2D2] text-left max-w-lg w-full mb-8">
                  <h4 className="font-mono text-[9px] uppercase tracking-widest text-[#C79B9B] mb-4 pb-2 border-b border-[#F1D4D4] font-semibold">
                    Enquiry Metadata Summary
                  </h4>
                  <div className="space-y-2 text-xs text-[#3A2E2B] font-light">
                    <p><strong>Client Name:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Primary Contact:</strong> {formData.phone}</p>
                    <p><strong>Instagram Profile:</strong> {formData.igHandle}</p>
                    <p><strong>Selected Tier:</strong> {formData.serviceType === 'bridal-full' ? 'Editorial Bridal' : 'Custom Service Block'}</p>
                    <p><strong>Coordinated Quantities:</strong> {formData.makeupCount} Makeup, {formData.hairCount} Hair</p>
                    {formData.location && <p><strong>Travel Coordinate:</strong> {formData.location}</p>}
                  </div>
                </div>

                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-8 py-3 bg-[#3A2E2B] hover:bg-[#C79B9B] text-[#FAF7F4] hover:text-[#3A2E2B] font-mono text-xs uppercase tracking-widest rounded-full transition-colors duration-300"
                >
                  Return to Booking Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
