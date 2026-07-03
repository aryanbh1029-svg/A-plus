import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';
import { useMouseTilt } from '../hooks/useMouseTilt';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const tilt = useMouseTilt(3);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 6000);

    return () => {
      resetTimeout();
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="testimonials" className="py-16 bg-brand-bg/50 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Local Endorsements
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Loved By Parents & Students
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Real feedback from local families in Mullanpur Dakha, Ludhiana regarding grade transformations.
          </p>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel UI container */}
        <div className="max-w-2xl mx-auto relative px-1">
          
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            style={tilt.style}
            className="relative overflow-hidden rounded-[16px] premium-hover-card p-[14px] sm:p-8 shadow-md cursor-pointer"
          >
            
            {/* Background absolute quote icon decoration */}
            <Quote className="absolute right-4 top-4 w-10 h-10 sm:w-16 sm:h-16 text-slate-50 opacity-10 fill-current pointer-events-none" />

            <div className="flex items-center gap-1 mb-2.5 text-brand-orange relative z-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current premium-transition" />
              ))}
            </div>

            {/* Testimonial Quote Message */}
            <blockquote className="text-slate-600 font-sans text-[11px] sm:text-sm leading-relaxed mb-4 italic text-left relative z-10">
              "{TESTIMONIALS_DATA[activeIndex].text}"
            </blockquote>

            {/* Profile Bio info */}
            <div className="flex items-center justify-between border-t border-slate-50 pt-3 relative z-10">
              
              <div className="text-left">
                <p className="font-display font-bold text-xs sm:text-sm text-brand-dark">
                  {TESTIMONIALS_DATA[activeIndex].name}
                </p>
                <p className="text-[9px] sm:text-[10px] text-brand-primary font-semibold">
                  {TESTIMONIALS_DATA[activeIndex].role} • <span className="text-slate-500 font-normal">{TESTIMONIALS_DATA[activeIndex].classNameOrRelation}</span>
                </p>
              </div>

              {/* Slider Control buttons */}
              <div className="flex gap-1">
                <button
                  onClick={handlePrev}
                  className="p-1 sm:p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:scale-95 transition-all cursor-pointer shadow-sm premium-button-shine"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1 sm:p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:scale-95 transition-all cursor-pointer shadow-sm premium-button-shine"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Indicator Dot markers */}
          <div className="flex justify-center gap-2 mt-5">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-6 bg-brand-primary' : 'w-1.5 bg-slate-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
