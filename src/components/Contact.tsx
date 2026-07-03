import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageSquare, Copy, Check, Navigation, Send, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import { AdmissionInquiry } from '../types';
import aplusLogo from '../assets/images/aplus_logo_1782908012501.jpg';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<AdmissionInquiry>({
    name: '',
    phone: '',
    studentClass: '',
    message: ''
  });
  const [errors, setErrors] = useState<Partial<AdmissionInquiry>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const addressString = `${BUSINESS_INFO.address.line1} ${BUSINESS_INFO.address.line2} ${BUSINESS_INFO.address.line3}`;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(addressString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const newErrors: Partial<AdmissionInquiry> = {};
    if (!formData.name.trim()) newErrors.name = 'Student or parent name is required';
    
    // Simple Indian mobile number validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.studentClass) {
      newErrors.studentClass = 'Please select a class';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name as keyof AdmissionInquiry]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API pipeline / server routing
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        studentClass: '',
        message: ''
      });
      // Auto close toast
      setTimeout(() => setShowToast(false), 5000);
    }, 1500);
  };

  const classOptions = [
    { value: 'Class 6', label: 'Class 6 (Foundation)' },
    { value: 'Class 7', label: 'Class 7 (Foundation)' },
    { value: 'Class 8', label: 'Class 8 (Foundation)' },
    { value: 'Class 9', label: 'Class 9 (Board Prep)' },
    { value: 'Class 10', label: 'Class 10 (Board Prep)' },
    { value: 'Class 11 Science', label: 'Class 11 (Science Stream)' },
    { value: 'Class 11 Commerce', label: 'Class 11 (Commerce Stream)' },
    { value: 'Class 11 Arts', label: 'Class 11 (Arts Stream)' },
    { value: 'Class 12 Science', label: 'Class 12 (Science Stream)' },
    { value: 'Class 12 Commerce', label: 'Class 12 (Commerce Stream)' },
    { value: 'Class 12 Arts', label: 'Class 12 (Arts/Humanities)' },
  ];

  return (
    <section id="contact" className="py-16 bg-brand-bg/50 relative">
      <div className="max-w-[1200px] mx-auto px-4 z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Inquire Today
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Visit Our Center or Send an Inquiry
          </h2>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Two column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* COLUMN 1: ADDRESS, GOOGLE MAPS, DIRECTIONS BUTTONS */}
          <div className="lg:col-span-5 space-y-4 text-left">
            
            {/* Official Brand Identity Card */}
            <div className="p-5 rounded-[16px] bg-white border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-primary to-brand-cyan" />
              <img
                src={aplusLogo}
                alt="A Plus Institute official logo"
                referrerPolicy="no-referrer"
                className="h-20 w-auto object-contain mb-3"
              />
              <p className="font-display font-bold text-xs text-brand-dark uppercase tracking-widest leading-none">
                A+ Institute
              </p>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
                Ludhiana's Premier Academic Center
              </p>
            </div>

            {/* Address Card with Copy Trigger */}
            <div
              onClick={handleCopyAddress}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCopyAddress();
                }
              }}
              role="button"
              tabIndex={0}
              className="p-[14px] rounded-[16px] bg-white border border-slate-100 shadow-sm cursor-pointer select-all group hover:border-brand-primary/20 hover:shadow-md transition-all relative focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary"
              title="Click or press Enter to copy exact address"
              aria-label="Institute Location. Click or press Enter to copy exact address"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-brand-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-brand-dark mb-0.5">
                    Institute Location
                  </h3>
                  <div className="text-[11px] sm:text-xs text-slate-500 leading-relaxed font-sans">
                    <p className="font-bold text-slate-700">{BUSINESS_INFO.address.line1}</p>
                    <p>{BUSINESS_INFO.address.line2}</p>
                    <p>{BUSINESS_INFO.address.line3}</p>
                  </div>
                </div>
              </div>

              {/* Copy indicator floating right */}
              <div className="absolute top-3 right-3 p-1 rounded-lg bg-slate-50 group-hover:bg-blue-50 text-slate-400 group-hover:text-brand-primary transition-all">
                {copied ? <Check className="w-3.5 h-3.5 text-brand-green" /> : <Copy className="w-3.5 h-3.5" />}
              </div>

              {copied && (
                <span className="absolute bottom-2.5 right-3 text-[9px] text-brand-green font-bold uppercase tracking-wider animate-pulse">
                  Address Copied!
                </span>
              )}
            </div>

            {/* Google Maps Embed strictly matching requirements */}
            <div className="rounded-[16px] overflow-hidden border border-slate-100 shadow-sm bg-white p-1.5">
              <div dangerouslySetInnerHTML={{ __html: BUSINESS_INFO.googleMapsEmbed }} />
            </div>

            {/* Quick Contact Links Stack */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={BUSINESS_INFO.phoneUrl}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white gradient-button-primary shadow-sm hover:opacity-95 transition-all text-center"
              >
                <Phone className="w-3.5 h-3.5 fill-current" />
                Call Now
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white gradient-button-green shadow-sm hover:opacity-95 transition-all text-center"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                WhatsApp
              </a>

              <a
                href="https://www.google.com/maps?q=Near+Baltaaz+Sweets,+Opp+Kehal+Clinic,+Mullanpur+Dakha,+Ludhiana"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-brand-primary bg-white border border-slate-100 shadow-sm hover:bg-slate-50 transition-all text-center"
              >
                <Navigation className="w-3.5 h-3.5" />
                Directions
              </a>
            </div>

          </div>

          {/* COLUMN 2: INQUIRY SUBMISSION FORM */}
          <div className="lg:col-span-7 bg-white p-[14px] sm:p-8 rounded-[16px] border border-slate-100 shadow-md">
            
            <div className="text-left mb-4 sm:mb-6">
              <h3 className="font-display font-bold text-sm sm:text-base md:text-lg text-brand-dark">
                Quick Admission Inquiry Form
              </h3>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                Fill the form below. Our academic counselors will get in touch with you within 2 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              {/* Student Name */}
              <div>
                <label htmlFor="name-input" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Student / Parent Name *
                </label>
                <input
                  id="name-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 transition-all ${
                    errors.name ? 'border-red-400 focus:ring-red-400/30' : 'border-slate-200 focus:ring-brand-primary/30 focus:border-brand-primary'
                  }`}
                />
                {errors.name && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.name}</p>}
              </div>

              {/* Mobile Phone */}
              <div>
                <label htmlFor="phone-input" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  WhatsApp Mobile Number *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">
                    +91
                  </span>
                  <input
                    id="phone-input"
                    type="tel"
                    name="phone"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter 10-digit number"
                    className={`w-full pl-12 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm font-mono font-medium focus:outline-none focus:ring-1 transition-all ${
                      errors.phone ? 'border-red-400 focus:ring-red-400/30' : 'border-slate-200 focus:ring-brand-primary/30 focus:border-brand-primary'
                    }`}
                  />
                </div>
                {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.phone}</p>}
              </div>

              {/* Academic Class selection */}
              <div>
                <label htmlFor="class-select" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Academic Grade / Class *
                </label>
                <select
                  id="class-select"
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 transition-all ${
                    errors.studentClass ? 'border-red-400 focus:ring-red-400/30' : 'border-slate-200 focus:ring-brand-primary/30 focus:border-brand-primary'
                  }`}
                >
                  <option value="">-- Choose Class Support --</option>
                  {classOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.studentClass && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.studentClass}</p>}
              </div>

              {/* Brief Message */}
              <div>
                <label htmlFor="message-input" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Message (Optional)
                </label>
                <textarea
                  id="message-input"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Ask about batch timings, fee structures, demo class options..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary/30 focus:border-brand-primary transition-all"
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-display font-bold text-xs sm:text-sm text-center text-white gradient-button-primary disabled:opacity-80 active:scale-[0.98] cursor-pointer hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? (
                  <span>Sending Admission Inquiry...</span>
                ) : (
                  <>
                    <span>Submit Inquiry Application</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* SUCCESS TOAST MESSAGE */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md bg-brand-dark text-white p-4 rounded-2xl shadow-2xl z-55 flex items-start gap-3 border border-white/10"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <div className="text-left flex-1">
              <h4 className="font-display font-bold text-xs text-white">
                Inquiry Sent Successfully!
              </h4>
              <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                Thank you! Your academic request has been secured. Our lead counselor will call you shortly on your provided mobile number.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
