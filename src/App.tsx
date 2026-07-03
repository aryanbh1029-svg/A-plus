import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Faculty from './components/Faculty';
import Results from './components/Results';
import AdmissionFlow from './components/AdmissionFlow';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import FloatingActions from './components/FloatingActions';
import ApplyModal from './components/ApplyModal';
import { BUSINESS_INFO } from './data';
import { GraduationCap, Phone, MessageSquare, MapPin, Sparkles, Download } from 'lucide-react';
import aplusLogo from './assets/images/aplus_logo_1782908012501.jpg';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState<string | undefined>(undefined);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 seconds loading duration
    return () => clearTimeout(timer);
  }, []);

  const handleOpenApply = (courseName?: string) => {
    setModalCourse(courseName);
    setIsApplyOpen(true);
  };

  const handleCloseApply = () => {
    setIsApplyOpen(false);
    setModalCourse(undefined);
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-800 bg-transparent font-sans selection:bg-brand-primary/10 selection:text-brand-primary">
      
      {/* PREMIUM LOADING SCREEN */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 bg-gradient-to-b from-[#f7faff] to-[#eaf3ff] z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="relative flex flex-col items-center max-w-sm w-full text-center">
              {/* Logo container with glow and scale transition */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative mb-6 p-4 rounded-3xl bg-white shadow-[0_10px_30px_rgba(15,61,145,0.08)] border border-slate-100/80"
              >
                {/* Soft background blue glow */}
                <div className="absolute inset-0 bg-blue-400/10 rounded-3xl blur-xl filter opacity-70 animate-pulse pointer-events-none" />
                <img
                  src={aplusLogo}
                  alt="A Plus Institute official logo"
                  referrerPolicy="no-referrer"
                  className="h-32 w-32 sm:h-40 sm:w-40 object-contain relative z-10"
                />
              </motion.div>

              {/* Progress Bar Container */}
              <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden mb-3 relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.1, ease: "easeInOut" }}
                  className="absolute h-full left-0 top-0 bg-gradient-to-r from-brand-primary to-brand-cyan"
                />
              </div>

              {/* Tagline or Status */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="font-display font-semibold text-xs tracking-widest text-brand-dark uppercase"
              >
                Committed To Excellence
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOBAL BACKGROUND GLOWS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[15%] right-[-15%] w-[400px] h-[400px] rounded-full bg-blue-100/20 blur-[100px]" />
        <div className="absolute bottom-[25%] left-[-15%] w-[500px] h-[500px] rounded-full bg-cyan-100/20 blur-[120px]" />
      </div>

      {/* TOP NAVIGATION LAYER */}
      <Header onApplyClick={() => handleOpenApply()} />

      {/* MAIN ACADEMIC CORE */}
      <main className="flex-1 z-10 relative">
        <Hero onApplyClick={() => handleOpenApply()} />
        <Gallery />
        <Courses onApplyClick={handleOpenApply} />
        <Faculty />
        <Results />
        <AdmissionFlow />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      {/* PREMIUM SCANNABLE FOOTER */}
      <footer className="bg-brand-dark text-white pt-12 pb-24 sm:pb-12 border-t border-slate-800 relative z-10">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={aplusLogo}
                alt="A Plus Institute official logo"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain rounded-xl border border-slate-700 bg-white p-1"
              />
              <div className="flex flex-col">
                <span className="font-display font-bold text-base text-white tracking-tight leading-none">
                  A+ Institute
                </span>
                <span className="text-[10px] text-brand-cyan uppercase tracking-wider font-semibold mt-1.5">
                  Committed To Excellence
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm font-sans">
              Ludhiana's trusted tutoring hub for school students in Classes 6 to 12. Providing comprehensive offline academic mentoring for CBSE & Punjab State Boards.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-brand-cyan font-mono text-[10px] uppercase font-bold tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Classes 6 to 12 strictly
            </div>
          </div>

          {/* Col 2: Academic Ranges Support */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-200">
              Coaching Batches
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>Classes 6 - 8 (Foundation)</li>
              <li>Classes 9 - 10 (Board Prep)</li>
              <li>Class 11-12 Science (PCM/PCB)</li>
              <li>Class 11-12 Commerce</li>
              <li>Class 11-12 Arts / Humanities</li>
            </ul>
          </div>

          {/* Col 3: Address / Physical Coordinates */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-200">
              Center Location
            </h4>
            
            <div className="flex items-start gap-2.5 text-xs text-slate-400">
              <MapPin className="w-4.5 h-4.5 text-brand-cyan shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <p className="font-bold text-white">{BUSINESS_INFO.address.line1}</p>
                <p>{BUSINESS_INFO.address.line2}</p>
                <p>{BUSINESS_INFO.address.line3}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-400 pt-1.5 border-t border-slate-800">
              <Phone className="w-4 h-4 text-brand-cyan" />
              <a href={BUSINESS_INFO.phoneUrl} className="hover:text-white transition-colors font-mono">
                {BUSINESS_INFO.phone}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <MessageSquare className="w-4 h-4 text-brand-cyan" />
              <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors font-mono">
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="max-w-[1200px] mx-auto px-4 mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} A+ Institute. All Rights Reserved. Near Baltaaz Sweets, Mullanpur Dakha.</p>
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-end">
            <a href="#gallery" className="hover:text-slate-400">Gallery</a>
            <a href="#courses" className="hover:text-slate-400">Courses</a>
            <a href="#contact" className="hover:text-slate-400">Contact Us</a>
            <span className="text-slate-700 hidden sm:inline">|</span>
            <a 
              href="/aplus_institute_website.zip" 
              download="aplus_institute_website.zip"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-brand-cyan hover:bg-slate-700 hover:text-white transition-all font-sans font-medium text-[11px]"
            >
              <Download className="w-3.5 h-3.5" />
              Download ZIP
            </a>
          </div>
        </div>
      </footer>

      {/* FIXED FLOATING ACTION SYSTEM FOR MOBILE TOUCH */}
      <FloatingActions onApplyClick={() => handleOpenApply()} />

      {/* ADMISSION APPLY NOW MODAL POPUP */}
      <ApplyModal
        isOpen={isApplyOpen}
        onClose={handleCloseApply}
        preSelectedCourse={modalCourse}
      />

    </div>
  );
}
