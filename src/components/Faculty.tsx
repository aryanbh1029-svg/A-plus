import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Award, GraduationCap } from 'lucide-react';
import { FACULTY_DATA } from '../data';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface FacultyCardProps {
  fac: typeof FACULTY_DATA[0];
  key?: React.Key;
}

// Dedicated Sub-component for individual card tilt hooks
function FacultyCard({ fac }: FacultyCardProps) {
  const tilt = useMouseTilt();

  const initials = fac.name
    .replace(/^(Er\.|Dr\.|Prof\.|Ms\.)\s+/i, '')
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="w-[250px] sm:w-[310px] shrink-0 snap-center rounded-[16px] premium-hover-card p-[14px] sm:p-5 flex flex-col justify-between"
    >
      <div>
        {/* Avatar Initial with gradient background */}
        <div className="flex items-center gap-2.5 mb-3.5 relative z-10">
          <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-[12px] bg-gradient-to-tr ${fac.avatarBg} text-white font-display font-bold text-base sm:text-xl flex items-center justify-center shadow-md shrink-0 premium-transition`}>
            {initials}
          </div>
          <div className="text-left">
            <h3 className="font-display font-bold text-xs sm:text-base text-brand-dark leading-snug line-clamp-1">
              {fac.name}
            </h3>
            <p className="text-[10px] sm:text-[11px] font-semibold text-brand-primary">
              {fac.subject}
            </p>
          </div>
        </div>

        {/* Faculty Details */}
        <div className="space-y-2 bg-white p-3 rounded-xl border border-slate-50 mb-3.5 relative z-10">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600">
            <Award className="w-3.5 h-3.5 text-brand-orange shrink-0 premium-transition" />
            <span className="font-semibold text-slate-700">Experience:</span>
            <span>{fac.experience}</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600">
            <GraduationCap className="w-3.5 h-3.5 text-brand-cyan shrink-0 premium-transition" />
            <span className="font-semibold text-slate-700">Credentials:</span>
            <span className="truncate" title={fac.qualification}>
              {fac.qualification}
            </span>
          </div>
        </div>
      </div>

      {/* Rating score card */}
      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100/60 relative z-10">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
          Student Rating
        </span>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-brand-orange fill-current premium-transition" />
          <span className="text-[11px] sm:text-xs font-bold text-brand-dark">
            {fac.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Faculty() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollContainerRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="faculty" className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="text-left max-w-md">
            <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Our Educators
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
              Learn From Expert School Educators
            </h2>
            <div className="w-12 h-1 bg-brand-cyan mt-4 rounded-full" />
          </div>

          {/* Slider Controllers */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:scale-95 transition-all cursor-pointer shadow-sm premium-button-shine"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 active:scale-95 transition-all cursor-pointer shadow-sm premium-button-shine"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Swipe Carousel Layout */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar -mx-4 px-4 pb-4"
        >
          {FACULTY_DATA.map((fac) => (
            <FacultyCard key={fac.id} fac={fac} />
          ))}
        </div>

        {/* Bottom Swipe hint */}
        <p className="text-[10px] font-bold text-slate-400 uppercase text-center mt-4 tracking-widest sm:hidden">
          ← Swipe left or right to view all teachers →
        </p>

      </div>
    </section>
  );
}
