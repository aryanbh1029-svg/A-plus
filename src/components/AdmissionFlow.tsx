import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Users, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { TIMELINE_STEPS } from '../data';

export default function AdmissionFlow() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'CheckCircle': return <CheckCircle className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <section id="admissions" className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            How to Join
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Our 5-Step Admission Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            A simple, friendly registration process designed to set the student up for immediate success.
          </p>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Path - Vertical Layout */}
        <div className="relative max-w-xl mx-auto mt-8">
          
          {/* Vertical joining line */}
          <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-slate-100" />

          <div className="space-y-8">
            {TIMELINE_STEPS.map((step, idx) => {
              return (
                <div key={idx} className="relative flex items-start gap-4">
                  
                  {/* Step bubble */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-blue-50 border border-slate-100 text-brand-primary flex items-center justify-center font-display font-bold text-sm shrink-0 shadow-sm">
                    {getIcon(step.icon)}
                  </div>

                  {/* Step Content */}
                  <div className="p-[14px] sm:p-4 rounded-[16px] bg-brand-bg/40 border border-slate-100 text-left flex-1 hover:border-brand-primary/10 hover:bg-brand-bg/60 transition-all">
                    <span className="text-[9px] sm:text-[10px] font-mono font-bold text-brand-cyan uppercase tracking-wider">
                      Step {step.step}
                    </span>
                    <h3 className="font-display font-bold text-xs sm:text-sm md:text-base text-brand-dark mt-0.5">
                      {step.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mt-1">
                      {step.desc}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
