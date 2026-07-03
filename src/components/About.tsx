import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, ShieldAlert, Award, Star, Users, CheckCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function About() {
  const stats = [
    { title: "1,200+", desc: "Local Students Trained", color: "text-brand-primary" },
    { title: "98.4%", desc: "Board Exams Passed", color: "text-brand-cyan" },
    { title: "15+", desc: "Expert Subject Tutors", color: "text-brand-green" },
    { title: "100%", desc: "Parent Satisfaction", color: "text-brand-orange" }
  ];

  return (
    <section id="about" className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            About A+ Institute
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Nurturing Young Minds For Academic Greatness
          </h2>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Stacked stats grid 2x2 */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              {stats.map((st, i) => (
                <div key={i} className="p-[14px] sm:p-5 rounded-[16px] premium-hover-card text-center cursor-default">
                  <p className={`font-display font-bold text-xl sm:text-2xl ${st.color} mb-0.5 premium-transition`}>{st.title}</p>
                  <p className="text-[10px] sm:text-xs text-slate-600 font-medium leading-tight">{st.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-[14px] sm:p-4 rounded-[16px] border border-dashed border-slate-200 bg-slate-50 flex items-start gap-2 premium-transition hover:border-brand-primary/20">
              <CheckCircle className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                Registered offline tuition center operating in <strong>Mullanpur Dakha, Ludhiana</strong> since years. Renowned for strict attendance, board syllabus tracking, and positive child guidance.
              </p>
            </div>
          </div>

          {/* Intro Paragraph & Values */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <h3 className="font-display font-semibold text-base sm:text-lg md:text-xl text-brand-dark mb-2">
              Why Parents Trust A+ Institute
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
              A+ Institute is Ludhiana’s premium specialized coaching and tuition center. Built on the core principle of **&quot;Concepts First&quot;**, we focus strictly on school students in <strong>Classes 6 to 12</strong>. We do not dilute our resources with college or generic adult training; our entire focus remains on boosting school grades, mastering NCERT, and making board preparations smooth and stress-free.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Our classrooms are optimized, interactive, and friendly. We make tough mathematical theorems easy, clarify chemical reactions with illustrations, and guide students in English grammar to eliminate scoring leakages.
            </p>

            {/* Structured CTAs */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={BUSINESS_INFO.phoneUrl}
                className="py-2.5 px-5 rounded-xl font-display font-bold text-[11px] text-center text-white gradient-button-primary shadow premium-button-shine"
              >
                Call Counselor Support
              </a>
              <a
                href="#courses"
                className="py-2.5 px-5 rounded-xl font-display font-bold text-[11px] text-center text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all active:scale-95 duration-300"
              >
                Browse Batches
              </a>
            </div>
          </div>

        </div>

        {/* SINGLE COLUMN STACKED TRUST CARDS: Mission, Vision, Values */}
        <div className="space-y-4 max-w-3xl mx-auto">
          
          {/* Mission Card */}
          <div className="p-[14px] sm:p-5 md:p-6 rounded-[16px] premium-hover-card flex flex-col sm:flex-row items-start gap-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-blue-50 text-brand-primary flex items-center justify-center shrink-0 premium-transition">
              <Target className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs sm:text-sm md:text-base text-brand-dark mb-1">Our Mission</h4>
              <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 leading-relaxed">
                To simplify core academics (Mathematics, Science, Commerce) for Classes 6–12, ensuring every school child unlocks logical thinking, eliminates board exam anxiety, and achieves their personal best score in school tests.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div className="p-[14px] sm:p-5 md:p-6 rounded-[16px] premium-hover-card flex flex-col sm:flex-row items-start gap-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-cyan-50 text-brand-cyan flex items-center justify-center shrink-0 premium-transition">
              <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs sm:text-sm md:text-base text-brand-dark mb-1">Our Vision</h4>
              <p className="text-[11px] sm:text-xs md:text-sm text-slate-500 leading-relaxed">
                To be Punjab's most trusted school-level educational mentoring brand, recognized for strict academic ethics, premium-level local faculty transparency, and real grade improvements.
              </p>
            </div>
          </div>

          {/* Core Values Card */}
          <div className="p-[14px] sm:p-5 md:p-6 rounded-[16px] premium-hover-card flex flex-col sm:flex-row items-start gap-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-50 text-brand-orange flex items-center justify-center shrink-0 premium-transition">
              <Star className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
            </div>
            <div>
              <h4 className="font-display font-bold text-xs sm:text-sm md:text-base text-brand-dark mb-1">Our Core Values</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] sm:text-xs md:text-sm text-slate-500">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  Absolute Conceptual Clarity First
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  Strict Student Discipline & Attendance
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  Proactive Parent Transparency
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  Compassionate Mentorship for Slow Learners
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
