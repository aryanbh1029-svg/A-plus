import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import { AdmissionInquiry } from '../types';
import aplusLogo from '../assets/images/aplus_logo_1782908012501.jpg';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedCourse?: string;
}

export default function ApplyModal({ isOpen, onClose, preSelectedCourse }: ApplyModalProps) {
  const [formData, setFormData] = useState<AdmissionInquiry>({
    name: '',
    phone: '',
    studentClass: '',
    message: ''
  });
  const [errors, setErrors] = useState<Partial<AdmissionInquiry>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setFormData({
        name: '',
        phone: '',
        studentClass: preSelectedCourse || '',
        message: preSelectedCourse ? `I want details for ${preSelectedCourse}` : ''
      });
      setErrors({});
    }
  }, [isOpen, preSelectedCourse]);

  const validate = () => {
    const newErrors: Partial<AdmissionInquiry> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit mobile number';
    }

    if (!formData.studentClass) {
      newErrors.studentClass = 'Class/Course selection is required';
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
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const classOptions = [
    { value: 'Class 6 Support', label: 'Class 6 Tutors' },
    { value: 'Class 7 Support', label: 'Class 7 Tutors' },
    { value: 'Class 8 Support', label: 'Class 8 Tutors' },
    { value: 'Class 9 Prep', label: 'Class 9 Board Prep' },
    { value: 'Class 10 Prep', label: 'Class 10 Board Prep' },
    { value: 'Class 11 Science', label: 'Class 11 (Science)' },
    { value: 'Class 11 Commerce', label: 'Class 11 (Commerce)' },
    { value: 'Class 11 Arts', label: 'Class 11 (Arts)' },
    { value: 'Class 12 Science', label: 'Class 12 (Science)' },
    { value: 'Class 12 Commerce', label: 'Class 12 (Commerce)' },
    { value: 'Class 12 Arts', label: 'Class 12 (Arts)' },
    { value: 'Olympiad Foundation', label: 'Olympiad/NTSE Foundation' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admission-modal-title"
            className="fixed inset-x-4 bottom-4 top-auto sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-auto sm:w-full sm:max-w-md bg-white rounded-[16px] shadow-2xl z-55 overflow-hidden flex flex-col border border-slate-100 max-h-[85vh]"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-50 bg-slate-50/50">
              <div className="text-left">
                <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                  Quick Admissions
                </span>
                <h3 id="admission-modal-title" className="font-display font-bold text-sm sm:text-base text-brand-dark leading-tight">
                  Enrollment Inquiry Form
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 active:scale-95 transition-transform"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-5 overflow-y-auto flex-1">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  
                  {/* Student Name */}
                  <div>
                    <label htmlFor="modal-name" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Student / Parent Name *
                    </label>
                    <input
                      id="modal-name"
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

                  {/* Phone */}
                  <div>
                    <label htmlFor="modal-phone" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      WhatsApp Mobile Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 font-mono">
                        +91
                      </span>
                      <input
                        id="modal-phone"
                        type="tel"
                        name="phone"
                        maxLength={10}
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter 10 digits"
                        className={`w-full pl-12 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs sm:text-sm font-mono font-medium focus:outline-none focus:ring-1 transition-all ${
                          errors.phone ? 'border-red-400 focus:ring-red-400/30' : 'border-slate-200 focus:ring-brand-primary/30 focus:border-brand-primary'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-1">{errors.phone}</p>}
                  </div>

                  {/* Class selection dropdown */}
                  <div>
                    <label htmlFor="modal-class" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Target Grade / Class *
                    </label>
                    <select
                      id="modal-class"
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

                  {/* Message */}
                  <div>
                    <label htmlFor="modal-msg" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Message / Question
                    </label>
                    <textarea
                      id="modal-msg"
                      name="message"
                      rows={2.5}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ask about batch timings, discount options..."
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary/30 focus:border-brand-primary transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl font-display font-bold text-xs sm:text-sm text-center text-white gradient-button-primary disabled:opacity-80 active:scale-[0.98] cursor-pointer hover:opacity-95 transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    {isSubmitting ? 'Securing Spot...' : 'Submit Inquiry Request'}
                    <Send className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 justify-center">
                    <ShieldCheck className="w-4 h-4 text-brand-green" />
                    <span>Your details are completely secure & confidential.</span>
                  </div>

                </form>
              ) : (
                <div className="text-center py-6 flex flex-col items-center">
                  {/* Official Logo Display with generous space */}
                  <img
                    src={aplusLogo}
                    alt="A Plus Institute official logo"
                    referrerPolicy="no-referrer"
                    className="h-24 w-auto object-contain mb-5 rounded-xl bg-white p-1.5 border border-slate-100 shadow-sm"
                  />
                  
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-brand-green flex items-center justify-center mb-3 border border-emerald-100 shadow-sm shrink-0">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-brand-dark mb-2">
                    Admissions Request Secured!
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto mb-6 font-sans">
                    Our lead academic counselor has received your details and will call you within the hour to coordinate free diagnostic trial classes and seat booking.
                  </p>
                  <button
                    onClick={onClose}
                    className="py-2.5 px-6 rounded-xl font-display font-bold text-xs text-white gradient-button-primary cursor-pointer active:scale-95 transition-all shadow-sm"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
