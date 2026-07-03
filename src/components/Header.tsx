import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageSquare, GraduationCap, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import aplusLogo from '../assets/images/aplus_logo_1782908012501.jpg';

interface HeaderProps {
  onApplyClick: () => void;
}

export default function Header({ onApplyClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Courses', href: '#courses' },
    { label: 'Faculty', href: '#faculty' },
    { label: 'Results', href: '#results' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsDrawerOpen(false);
    const element = document.querySelector(href);
    if (element) {
      // Offset for sticky header
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* FIXED GLASS HEADER */}
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'h-14 glass-header shadow-md' 
            : 'h-16 bg-transparent border-b border-transparent'
        } flex items-center justify-between px-4 md:px-8`}
      >
        <div className="flex items-center gap-2">
          {/* Hamburger trigger */}
          <button
            id="nav-drawer-toggle"
            onClick={() => setIsDrawerOpen(true)}
            className="p-2 -ml-1 text-brand-dark hover:text-brand-primary active:scale-95 transition-transform"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 focus:outline-none group"
          >
            <img
              src={aplusLogo}
              alt="A Plus Institute official logo"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              loading="eager"
              className="h-[44px] md:h-[50px] lg:h-[58px] w-auto object-contain rounded-xl bg-white p-0.5 border border-slate-100 shadow-sm transition-all duration-300 group-hover:scale-[1.02]"
            />
            <div className="flex flex-col text-left">
              <span className="font-display font-extrabold text-sm sm:text-base md:text-lg text-brand-dark tracking-tight leading-none group-hover:text-brand-primary transition-colors">
                A Plus Institute
              </span>
              <span className="text-[8px] sm:text-[9px] text-slate-500 font-bold tracking-wider uppercase mt-1">
                Committed To Excellence
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Menu - centered & scaled */}
        <nav className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-semibold premium-nav-link cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Quick action triggers */}
        <div className="flex items-center gap-1.5">
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full text-brand-green bg-emerald-50 hover:bg-emerald-100 active:scale-95 transition-all shadow-sm border border-emerald-100"
            aria-label="WhatsApp Chat"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
          </a>
          <a
            href={BUSINESS_INFO.phoneUrl}
            className="p-2 rounded-full text-brand-primary bg-blue-50 hover:bg-blue-100 active:scale-95 transition-all shadow-sm border border-blue-50"
            aria-label="Call Now"
          >
            <Phone className="w-5 h-5 fill-current" />
          </a>
          <button
            onClick={onApplyClick}
            className="hidden sm:flex items-center justify-center px-4 py-1.5 rounded-full font-display font-semibold text-xs text-white gradient-button-primary cursor-pointer premium-button-shine shadow-sm"
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* SIDE DRAWER MENU (MOBILE NAVIGATION) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Slide drawer from left (80% width) */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation Drawer"
              className="fixed top-0 bottom-0 left-0 w-[82%] max-w-[360px] bg-white z-55 shadow-2xl flex flex-col"
            >
               {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <img
                    src={aplusLogo}
                    alt="A Plus Institute official logo"
                    referrerPolicy="no-referrer"
                    className="h-[44px] w-auto object-contain rounded-lg bg-white p-0.5 border border-slate-100 shadow-sm"
                  />
                  <div className="flex flex-col text-left">
                    <span className="font-display font-bold text-xs text-brand-dark leading-none">
                      A+ Institute
                    </span>
                    <span className="text-[9px] text-slate-500 font-medium mt-1">
                      Ludhiana, Punjab
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 active:scale-95 transition-transform"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-2 py-4">
                <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                  Coaching (Class 6 - 12)
                </p>
                <div className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-primary active:bg-slate-100 transition-all cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-40 text-slate-400" />
                    </button>
                  ))}
                </div>

                <div className="mt-6 px-3">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-100/50 rounded-xl p-3.5">
                    <div className="flex items-center gap-1.5 text-brand-primary mb-1">
                      <GraduationCap className="w-5 h-5" />
                      <span className="font-display font-bold text-xs uppercase tracking-wider">
                        Admissions Open
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Prepare with the best educators in Mullanpur Dakha for high scores in school boards & solid foundation logic.
                    </p>
                  </div>
                </div>
              </div>

              {/* Pinned Bottom CTAs */}
              <div className="p-4 border-t border-slate-100 space-y-2 bg-slate-50/50">
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    onApplyClick();
                  }}
                  className="w-full py-3 rounded-xl font-display font-bold text-sm text-center text-white gradient-button-primary cursor-pointer shadow-md hover:brightness-105 active:scale-[0.98] transition-all"
                >
                  Apply Online Now
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 py-2.5 rounded-xl text-[12px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-all text-center"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-current" />
                    WhatsApp
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneUrl}
                    className="flex items-center justify-center gap-1 py-2.5 rounded-xl text-[12px] font-bold text-brand-primary bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-all text-center"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Us
                  </a>
                </div>
                <div className="text-center pt-2">
                  <span className="text-[10px] text-slate-400 font-mono">
                    A+ Institute © {new Date().getFullYear()}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
