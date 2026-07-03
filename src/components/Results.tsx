import React, { useState, useEffect } from 'react';
import { Award, Trophy, TrendingUp, Sparkles } from 'lucide-react';
import { TOPPERS_DATA } from '../data';
import { useMouseTilt } from '../hooks/useMouseTilt';

interface ResultCardProps {
  top: typeof TOPPERS_DATA[0];
  key?: React.Key;
}

// Dedicated Sub-component for individual card tilt hooks
function ResultCard({ top }: ResultCardProps) {
  const tilt = useMouseTilt();
  const initials = top.studentName.split(' ').map(n => n[0]).join('').toUpperCase();
  const isImprovement = top.score.includes('Rise');

  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      className="rounded-[16px] premium-hover-card p-[14px] sm:p-5 flex flex-col justify-between w-full max-w-full"
    >
      <div className="relative z-10">
        {/* Score badge & board logo */}
        <div className="flex items-center justify-between mb-2.5">
          <span className={`text-[10px] sm:text-[11px] font-bold font-mono px-2 py-0.5 rounded-md ${
            isImprovement 
              ? 'bg-emerald-50 text-brand-green border border-emerald-100' 
              : 'bg-blue-50 text-brand-primary border border-blue-100'
          }`}>
            {top.score}
          </span>
          <span className="text-[9px] sm:text-[10px] font-bold text-slate-400">
            {top.board} Board
          </span>
        </div>

        {/* Student profile details */}
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-display font-bold text-xs flex items-center justify-center shrink-0 premium-transition">
            {initials}
          </div>
          <div className="text-left">
            <h4 className="font-display font-bold text-xs sm:text-sm text-brand-dark leading-tight line-clamp-1">
              {top.studentName}
            </h4>
            <p className="text-[9px] sm:text-[10px] text-slate-400 font-medium">
              {top.className}
            </p>
          </div>
        </div>

        {/* Achievement designation */}
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-100 text-[9px] font-bold uppercase tracking-wide mb-2 premium-transition">
          <Award className="w-3 h-3" />
          {top.achievementBadge}
        </div>

        {/* Student quote comment */}
        <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed italic mb-3 line-clamp-2">
          "{top.comment}"
        </p>
      </div>

      <div className="border-t border-slate-50 pt-2 relative z-10">
        <span className="text-[8px] sm:text-[9px] font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-brand-green" />
          Verified score
        </span>
      </div>
    </div>
  );
}

export default function Results() {
  // Simple numeric animation triggers
  const [trainedCount, setTrainedCount] = useState(0);
  const [toppersCount, setToppersCount] = useState(0);
  const [successRate, setSuccessRate] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const steps = 30;
    const intervalTime = duration / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setTrainedCount(Math.min(Math.round((1200 / steps) * step), 1200));
      setToppersCount(Math.min(Math.round((280 / steps) * step), 280));
      setSuccessRate(Math.min(parseFloat(((98.4 / steps) * step).toFixed(1)), 98.4));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="results" className="py-16 bg-brand-bg/50">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Our Hall of Fame
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Proven Results & Grade Improvements
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Celebrating school board topper stories and massive double-digit academic growth.
          </p>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Dynamic Metric Counter Grid */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-6 mb-12 max-w-4xl mx-auto">
          
          {/* Metric 1 */}
          <div className="bg-white p-2.5 sm:p-5 rounded-[16px] border border-slate-100 shadow-sm text-center premium-transition hover:translate-y-[-4px] hover:shadow-lg">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-brand-primary premium-transition" />
            </div>
            <p className="font-display font-bold text-base sm:text-2xl text-brand-dark leading-none">
              {trainedCount}+
            </p>
            <p className="text-[9px] sm:text-xs text-slate-500 font-medium mt-1 leading-tight">
              Active Tuitions
            </p>
          </div>

          {/* Metric 2 */}
          <div className="bg-white p-2.5 sm:p-5 rounded-[16px] border border-slate-100 shadow-sm text-center premium-transition hover:translate-y-[-4px] hover:shadow-lg">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mx-auto mb-2">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange fill-current premium-transition" />
            </div>
            <p className="font-display font-bold text-base sm:text-2xl text-brand-dark leading-none">
              {toppersCount}+
            </p>
            <p className="text-[9px] sm:text-xs text-slate-500 font-medium mt-1 leading-tight">
              90%+ Boards
            </p>
          </div>

          {/* Metric 3 */}
          <div className="bg-white p-2.5 sm:p-5 rounded-[16px] border border-slate-100 shadow-sm text-center premium-transition hover:translate-y-[-4px] hover:shadow-lg">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-emerald-50 text-brand-green flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-brand-green premium-transition" />
            </div>
            <p className="font-display font-bold text-base sm:text-2xl text-brand-dark leading-none">
              {successRate}%
            </p>
            <p className="text-[9px] sm:text-xs text-slate-500 font-medium mt-1 leading-tight">
              Grade Rise
            </p>
          </div>

        </div>

        {/* Toppers & Improvers Cards Grid */}
        <h3 className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4">
          Featured Student Success Profiles
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOPPERS_DATA.map((top) => (
            <ResultCard key={top.id} top={top} />
          ))}
        </div>

      </div>
    </section>
  );
}
