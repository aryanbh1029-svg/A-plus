import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../data';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface FAQCardProps {
  faq: typeof FAQ_DATA[0];
  isOpen: boolean;
  onToggle: () => void;
  key?: React.Key;
}

function FAQCard({ faq, isOpen, onToggle }: FAQCardProps) {
  const tilt = useMouseTilt(2.5); // subtle tilt for accordion cards

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25 }}
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="rounded-[16px] premium-hover-card overflow-hidden"
    >
      {/* Header trigger */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${faq.id}`}
        id={`faq-btn-${faq.id}`}
        className="w-full px-[14px] py-3 sm:px-5 sm:py-4 flex items-center justify-between text-left gap-4 cursor-pointer hover:bg-brand-bg/30 active:bg-brand-bg/50 transition-colors relative z-10 focus:outline-none focus:ring-1 focus:ring-brand-primary/30"
      >
        <span className="font-display font-bold text-xs sm:text-sm text-brand-dark leading-snug">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="p-1 rounded-full bg-white text-slate-400 border border-slate-50 shrink-0 premium-transition"
        >
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </motion.div>
      </button>

      {/* Expandable Box body */}
      {isOpen && (
        <motion.div
          id={`faq-answer-${faq.id}`}
          role="region"
          aria-labelledby={`faq-btn-${faq.id}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="px-[14px] pb-3 sm:px-5 sm:pb-4 border-t border-slate-100/40 bg-white relative z-10"
        >
          <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 leading-relaxed pt-2.5 text-left">
            {faq.answer}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'courses' | 'admissions'>('all');
  const [expandedFAQId, setExpandedFAQId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'general', label: 'General' },
    { id: 'courses', label: 'Classes & Boards' },
    { id: 'admissions', label: 'Fees & Admissions' }
  ];

  const handleToggle = (id: string) => {
    setExpandedFAQId(expandedFAQId === id ? null : id);
  };

  const filteredFAQs = FAQ_DATA.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="faqs" className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Search Bar + Categories */}
        <div className="max-w-2xl mx-auto mb-8 space-y-4">
          
          {/* Search bar inputs */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search parent concerns (e.g. syllabus, board, address)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-brand-primary/45 focus:border-brand-primary transition-all shadow-inner"
            />
          </div>

          {/* Category filter tabs */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar justify-start sm:justify-center pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer border shrink-0 ${
                  activeCategory === cat.id
                    ? 'gradient-button-primary text-white border-transparent premium-button-shine'
                    : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* FAQs Accordion System */}
        <div className="max-w-2xl mx-auto space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq) => (
                <FAQCard
                  key={faq.id}
                  faq={faq}
                  isOpen={expandedFAQId === faq.id}
                  onToggle={() => handleToggle(faq.id)}
                />
              ))
            ) : (
              <div className="p-6 text-center bg-slate-50 rounded-[16px] border border-slate-100">
                <p className="text-xs sm:text-sm text-slate-400 font-medium">
                  No matching questions found. Try search query terms like 'fees', 'PSEB', or 'Ludhiana'.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
