import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Edit3, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface FloatingActionsProps {
  onApplyClick: () => void;
}

export default function FloatingActions({ onApplyClick }: FloatingActionsProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:hidden pointer-events-none flex justify-center">
      
      {/* Container Box */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 150, delay: 0.8 }}
        className="w-full max-w-sm glass-header rounded-2xl shadow-[0_-8px_30px_rgba(15,61,145,0.12)] p-2 pointer-events-auto border border-white/40 flex items-center justify-around gap-1.5"
      >
        
        {/* CALL NOW BUTTON */}
        <a
          href={BUSINESS_INFO.phoneUrl}
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-brand-primary active:scale-95 transition-transform"
          aria-label="Call Now"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center shadow-inner">
            <Phone className="w-4.5 h-4.5 fill-current" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider mt-1 font-display">Call</span>
        </a>

        {/* WHATSAPP CHAT BUTTON */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-brand-green active:scale-95 transition-transform"
          aria-label="WhatsApp Inquiry"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-brand-green flex items-center justify-center shadow-inner">
            <MessageSquare className="w-4.5 h-4.5 fill-current" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider mt-1 font-display">WhatsApp</span>
        </a>

        {/* MAP DIRECTIONS BUTTON */}
        <a
          href="https://www.google.com/maps?q=Near+Baltaaz+Sweets,+Opp+Kehal+Clinic,+Mullanpur+Dakha,+Ludhiana"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-brand-cyan active:scale-95 transition-transform"
          aria-label="Get Directions"
        >
          <div className="w-9 h-9 rounded-xl bg-cyan-50/70 text-brand-cyan flex items-center justify-center shadow-inner">
            <MapPin className="w-4.5 h-4.5" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider mt-1 font-display">Directions</span>
        </a>

        {/* APPLY NOW MODAL BUTTON */}
        <button
          onClick={onApplyClick}
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-brand-primary active:scale-95 transition-transform cursor-pointer"
          aria-label="Apply Now"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-primary to-indigo-600 text-white flex items-center justify-center shadow-md">
            <Edit3 className="w-4.5 h-4.5" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider mt-1 font-display text-brand-primary">Apply Now</span>
        </button>

      </motion.div>
      
    </div>
  );
}
