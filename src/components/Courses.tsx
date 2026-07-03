import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Check, ShieldAlert, ArrowRight, MessageSquare } from 'lucide-react';
import { COURSES_DATA } from '../data';
import { Course } from '../types';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface CoursesProps {
  onApplyClick: (courseName?: string) => void;
}

interface CourseCardProps {
  course: Course;
  onApplyClick: (courseName?: string) => void;
  key?: React.Key;
}

// Dedicated sub-component to safely utilize hooks per item
function CourseCard({ course, onApplyClick }: CourseCardProps) {
  const tilt = useMouseTilt();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.98 }}
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="premium-hover-card rounded-[16px] flex flex-col justify-between overflow-hidden w-full max-w-full"
    >
      {/* Card Container */}
      <div className="p-[14px] sm:p-5 flex flex-col h-full justify-between relative z-10">
        <div>
          {/* Badge & Category Row */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] sm:text-[10px] font-bold text-brand-primary bg-blue-50/70 border border-blue-100/30 px-2 py-0.5 rounded-md uppercase tracking-wide">
              {course.categoryLabel}
            </span>
            {course.badge && (
              <span className="text-[9px] sm:text-[10px] font-bold text-amber-700 bg-amber-50/85 border border-amber-100/50 px-2 py-0.5 rounded-md uppercase tracking-wide">
                {course.badge}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display font-extrabold text-sm sm:text-base text-brand-dark mb-1 leading-snug tracking-tight hover:text-brand-primary transition-colors">
            {course.title}
          </h3>

          {/* Short Description */}
          <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mb-2.5 line-clamp-2">
            {course.description}
          </p>

          {/* Duration Info Tag */}
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-slate-400 font-medium mb-3">
            <Clock className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
            <span>{course.duration}</span>
          </div>

          {/* Key Features */}
          <div className="border-t border-slate-100/80 pt-2.5 mb-3.5">
            <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
              Key Deliverables:
            </p>
            <ul className="space-y-1">
              {course.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-[11px] sm:text-xs text-slate-600">
                  <Check className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-1.5 pt-3 border-t border-slate-100/60">
          <button
            onClick={() => onApplyClick(course.title)}
            className="premium-button-shine flex-1 py-1.5 sm:py-2 px-3 rounded-lg font-display font-bold text-[11px] sm:text-xs text-center text-white gradient-button-primary shadow-sm flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Enroll Now</span>
            <ArrowRight className="w-3 h-3" />
          </button>
          
          <a
            href={`https://wa.me/918401548586?text=Hello%20A%20Plus%20Institute,%20I%20want%20to%20know%20details%20about%20${encodeURIComponent(course.title)}.`}
            target="_blank"
            rel="noreferrer"
            className="p-1.5 sm:p-2 rounded-lg font-display font-bold text-[10px] sm:text-[11px] text-center text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 active:scale-[0.97] transition-all flex items-center justify-center gap-1 shrink-0"
            title="Inquire on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current shrink-0" />
            <span className="hidden sm:inline">Inquire</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Courses({ onApplyClick }: CoursesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | '6-8' | '9-10' | '11-12' | 'foundation'>('all');

  const filterTabs = [
    { id: 'all', label: 'All Classes' },
    { id: '6-8', label: 'Classes 6–8' },
    { id: '9-10', label: 'Classes 9–10' },
    { id: '11-12', label: 'Classes 11–12' },
    { id: 'foundation', label: 'Foundation' },
  ];

  const filteredCourses = activeCategory === 'all'
    ? COURSES_DATA
    : COURSES_DATA.filter(course => course.category === activeCategory);

  return (
    <section id="courses" className="py-16 bg-brand-bg/50">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Our Curriculum
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Academic Courses & Tuitions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Structured batches designed strictly around school curriculum and board exam victory.
          </p>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Chips - Horizontally scrollable on mobile */}
        <div className="w-full overflow-x-auto hide-scrollbar -mx-4 px-4 mb-8">
          <div className="flex justify-start sm:justify-center gap-2 whitespace-nowrap pb-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-display cursor-pointer transition-all border ${
                  activeCategory === tab.id
                    ? 'gradient-button-primary text-white border-transparent shadow-sm premium-button-shine'
                    : 'bg-white text-slate-600 border-slate-100 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onApplyClick={onApplyClick}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Exclusion Guard Notice (Strict school compliance warning) */}
        <div className="mt-10 p-4 rounded-2xl bg-slate-100 border border-slate-200/50 max-w-2xl mx-auto flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
          <div className="text-left">
            <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-1">
              Strict School Support Focus
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Our institute focuses <strong>exclusively</strong> on supporting school-level curricula (Classes 6 to 12). We do not provide, offer, or affiliate with any college-level, graduate-level degree assistance, professional adult certifications, or corporate job training. All programs are tutoring-only designed for secondary school exam readiness.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
