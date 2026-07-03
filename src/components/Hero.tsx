import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MessageSquare, Phone, ArrowUpRight, GraduationCap, Award, Users, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import aplusBuilding from '../assets/images/aplus_building_1782911312391.jpg';

interface HeroProps {
  onApplyClick: () => void;
}

export default function Hero({ onApplyClick }: HeroProps) {
  const stats = [
    {
      value: "1,200+",
      label: "School Students Coached",
      icon: Users,
      bgColor: "bg-blue-50/50 border-blue-100/80",
      hoverClass: "hover:bg-blue-100/40 hover:border-blue-300 hover:shadow-[0_12px_24px_rgba(59,130,246,0.1)]",
      iconBg: "bg-blue-100 text-brand-primary",
      textColor: "text-blue-900",
      accentGlow: "rgba(59,130,246,0.15)",
      slidingGradient: "from-blue-600 via-indigo-600 to-brand-primary"
    },
    {
      value: "98.4%",
      label: "Board Success Rate",
      icon: Award,
      bgColor: "bg-amber-50/50 border-amber-100/80",
      hoverClass: "hover:bg-amber-100/40 hover:border-amber-300 hover:shadow-[0_12px_24px_rgba(245,158,11,0.1)]",
      iconBg: "bg-amber-100 text-brand-orange",
      textColor: "text-amber-900",
      accentGlow: "rgba(245,158,11,0.15)",
      slidingGradient: "from-amber-500 via-orange-500 to-rose-600"
    },
    {
      value: "12+ Yrs",
      label: "Average Faculty Exp",
      icon: GraduationCap,
      bgColor: "bg-purple-50/50 border-purple-100/80",
      hoverClass: "hover:bg-purple-100/40 hover:border-purple-300 hover:shadow-[0_12px_24px_rgba(139,92,246,0.1)]",
      iconBg: "bg-purple-100 text-purple-600",
      textColor: "text-purple-900",
      accentGlow: "rgba(139,92,246,0.15)",
      slidingGradient: "from-purple-600 via-indigo-600 to-pink-600"
    },
    {
      value: "100%",
      label: "Class Grade Improvement",
      icon: ShieldCheck,
      bgColor: "bg-emerald-50/50 border-emerald-100/80",
      hoverClass: "hover:bg-emerald-100/40 hover:border-emerald-300 hover:shadow-[0_12px_24px_rgba(16,185,129,0.1)]",
      iconBg: "bg-emerald-100 text-brand-green",
      textColor: "text-emerald-900",
      accentGlow: "rgba(16,185,129,0.15)",
      slidingGradient: "from-brand-green via-emerald-600 to-teal-600"
    }
  ];

  const trustChips = [
    { text: "📍 Mullanpur Dakha, Ludhiana", bg: "bg-red-50/80 border-rose-100 text-rose-700 shadow-[0_2px_8px_rgba(244,63,94,0.04)]", hover: "hover:border-rose-300 hover:bg-rose-100/50 hover:text-rose-800 hover:shadow-[0_8px_20px_rgba(244,63,94,0.12)]" },
    { text: "⭐ High Success Rate", bg: "bg-amber-50/80 border-amber-100 text-amber-700 shadow-[0_2px_8px_rgba(245,158,11,0.04)]", hover: "hover:border-amber-300 hover:bg-amber-100/50 hover:text-amber-800 hover:shadow-[0_8px_20px_rgba(245,158,11,0.12)]" },
    { text: "📚 CBSE / State Board Syllabi", bg: "bg-blue-50/80 border-blue-100 text-blue-700 shadow-[0_2px_8px_rgba(59,130,246,0.04)]", hover: "hover:border-blue-300 hover:bg-blue-100/50 hover:text-blue-800 hover:shadow-[0_8px_20px_rgba(59,130,246,0.12)]" },
    { text: "💬 Active Parent Reports", bg: "bg-emerald-50/80 border-emerald-100 text-emerald-700 shadow-[0_2px_8px_rgba(16,185,129,0.04)]", hover: "hover:border-emerald-300 hover:bg-emerald-100/50 hover:text-emerald-800 hover:shadow-[0_8px_20px_rgba(16,185,129,0.12)]" },
    { text: "📞 Immediate Doubt Clearance", bg: "bg-purple-50/80 border-purple-100 text-purple-700 shadow-[0_2px_8px_rgba(139,92,246,0.04)]", hover: "hover:border-purple-300 hover:bg-purple-100/50 hover:text-purple-800 hover:shadow-[0_8px_20px_rgba(139,92,246,0.12)]" }
  ];

  const handleExploreCourses = () => {
    const coursesSection = document.querySelector('#courses');
    if (coursesSection) {
      coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-brand-bg/20 min-h-screen flex flex-col justify-center"
    >
      {/* Animated gradient meshes */}
      <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[60%] rounded-full bg-blue-400/10 blur-[120px] mesh-glow-1 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[50%] rounded-full bg-cyan-300/10 blur-[100px] mesh-glow-2 pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
        
        {/* TEXT CONTENT COLUMN */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/15 text-brand-primary font-display font-bold text-xs tracking-wide uppercase mb-5"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current text-brand-cyan" />
            Top-Rated Coaching in Ludhiana
          </motion.div>

          {/* Main H1 - Premium, colorful, sliding words with hover effects */}
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] text-brand-dark tracking-tight leading-[1.15] mb-5 text-center lg:text-left cursor-default select-none"
          >
            {/* Line 1: Empowering Students */}
            <motion.span
              variants={{
                hidden: { opacity: 0, x: -60 },
                visible: { opacity: 1, x: 0 }
              }}
              transition={{ type: "spring", stiffness: 85, damping: 14 }}
              whileHover={{ 
                x: 12, 
                filter: "drop-shadow(0 0 14px rgba(15,61,145,0.25))"
              }}
              className="inline-block bg-gradient-to-r from-brand-primary via-indigo-600 to-brand-cyan bg-clip-text text-transparent font-black leading-tight transition-all duration-300 pr-2 pb-1"
            >
              Empowering Students.
            </motion.span>
            <br className="hidden sm:inline" />{" "}

            {/* Line 2: Inspiring Success */}
            <motion.span
              variants={{
                hidden: { opacity: 0, x: -60 },
                visible: { opacity: 1, x: 0 }
              }}
              transition={{ type: "spring", stiffness: 85, damping: 14 }}
              whileHover={{ 
                x: 12, 
                filter: "drop-shadow(0 0 14px rgba(245,158,11,0.25))"
              }}
              className="inline-block bg-gradient-to-r from-brand-orange via-orange-500 to-rose-500 bg-clip-text text-transparent font-black leading-tight transition-all duration-300 pr-2 pb-1"
            >
              Inspiring Success.
            </motion.span>
            <br className="hidden sm:inline" />{" "}

            {/* Line 3: Building Bright Futures */}
            <motion.span
              variants={{
                hidden: { opacity: 0, x: -60 },
                visible: { opacity: 1, x: 0 }
              }}
              transition={{ type: "spring", stiffness: 85, damping: 14 }}
              whileHover={{ 
                x: 12, 
                filter: "drop-shadow(0 0 14px rgba(0,200,83,0.25))"
              }}
              className="inline-block bg-gradient-to-r from-brand-green via-teal-500 to-emerald-400 bg-clip-text text-transparent font-black leading-tight transition-all duration-300 pb-1"
            >
              Building Bright Futures.
            </motion.span>
          </motion.h1>

          {/* Subheading / Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-slate-600 max-w-[540px] leading-relaxed mb-6"
          >
            We deliver exceptional offline academic tutoring in Mullanpur Dakha for 
            <strong> Classes 6–8 (Foundation)</strong>, <strong>Class 9–10 (Board prep)</strong>, and 
            <strong> Class 11–12 (Science, Commerce, Arts)</strong>. Build solid conceptual clarity, excel in school boards, and achieve academic brilliance.
          </motion.p>

          {/* CTA STACK - VERTICAL ON MOBILE */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full sm:max-w-md flex flex-col gap-3.5 mb-8"
          >
            {/* Primary Action */}
            <button
              id="hero-apply-cta"
              onClick={onApplyClick}
              className="w-full py-3.5 px-6 rounded-2xl font-display font-bold text-sm text-white gradient-button-primary hover:brightness-105 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Apply Online For Admissions</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Secondary Action - Explore */}
            <button
              id="hero-explore-cta"
              onClick={handleExploreCourses}
              className="w-full py-3 px-6 rounded-2xl font-display font-bold text-sm text-brand-primary bg-white hover:bg-slate-50 border border-slate-200 active:scale-[0.98] transition-all shadow-sm cursor-pointer"
            >
              Explore School Tuition Batches
            </button>

            {/* Tertiary Action - WhatsApp */}
            <a
              id="hero-whatsapp-cta"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 px-6 rounded-2xl font-display font-bold text-sm text-white gradient-button-green hover:brightness-105 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              Quick Inquiry on WhatsApp
            </a>
          </motion.div>

          {/* Horizontal sliding trust chips marquee */}
          <div className="w-full overflow-hidden mb-4 lg:mb-0 relative py-2 select-none">
            {/* Subtle fade-out gradients on left and right for a premium blended look */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-blue-50/40 via-blue-50/10 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-blue-50/40 via-blue-50/10 to-transparent z-10 pointer-events-none" />
            
            <div className="premium-marquee-track gap-3.5">
              {/* Copy 1 */}
              <div className="flex gap-3.5 shrink-0">
                {trustChips.map((chip, idx) => (
                  <div
                    key={`c1-${idx}`}
                    className={`px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 ease-out cursor-default transform hover:-translate-y-1 ${chip.bg} ${chip.hover}`}
                  >
                    {chip.text}
                  </div>
                ))}
              </div>
              {/* Copy 2 for seamless loop */}
              <div className="flex gap-3.5 shrink-0" aria-hidden="true">
                {trustChips.map((chip, idx) => (
                  <div
                    key={`c2-${idx}`}
                    className={`px-4 py-2 rounded-full border text-xs font-bold transition-all duration-300 ease-out cursor-default transform hover:-translate-y-1 ${chip.bg} ${chip.hover}`}
                  >
                    {chip.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* HERO VISUAL COLUMN — Contained, overflow-safe composition */}
        <div className="lg:col-span-5 flex items-center justify-center mt-6 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            /* Outer wrapper: position:relative + overflow:hidden keeps EVERYTHING inside */
            className="relative w-full max-w-[320px] sm:max-w-[380px] aspect-[3/4] rounded-[32px] overflow-hidden flex items-center justify-center"
          >
            {/* ── LAYER 1 (z-0): Gradient background fill ── */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 via-white to-cyan-50/60 rounded-[32px]" />

            {/* ── LAYER 2 (z-[1]): Soft radial glow blobs ── */}
            {/* Top-right glow */}
            <div
              className="absolute top-[5%] right-[5%] w-28 h-28 rounded-full opacity-20 blur-2xl pointer-events-none z-[1]"
              style={{ background: "radial-gradient(circle, rgba(15,61,145,0.5), transparent 70%)" }}
            />
            {/* Bottom-left glow */}
            <div
              className="absolute bottom-[8%] left-[5%] w-24 h-24 rounded-full opacity-15 blur-2xl pointer-events-none z-[1]"
              style={{ background: "radial-gradient(circle, rgba(0,188,212,0.5), transparent 70%)" }}
            />
            {/* Center pulse ring */}
            <div className="absolute inset-0 flex items-center justify-center z-[1] pointer-events-none">
              <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-brand-primary/10 to-brand-cyan/10 blur-xl animate-pulse" />
            </div>

            {/* ── LAYER 3 (z-[5]): Floating icon badges — INSIDE container ── */}

            {/* Top-left: Graduation cap badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="absolute top-[6%] left-[6%] w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm shadow-md border border-slate-100/80 flex items-center justify-center text-brand-primary z-[5]"
            >
              <GraduationCap className="w-5 h-5" />
            </motion.div>

            {/* Top-right: Classes badge */}
            <motion.div
              animate={{ scale: [1, 1.04, 1], rotate: [0, 1.5, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute top-[7%] right-[6%] bg-brand-cyan/90 backdrop-blur-sm text-white text-[10px] font-bold font-display px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 z-[5]"
            >
              <Sparkles className="w-2.5 h-2.5 fill-current" />
              <span>Classes 6–12</span>
            </motion.div>

            {/* Bottom-right: Laptop/study icon */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[7%] right-[7%] w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-sm shadow-md border border-slate-100/80 flex flex-col items-center justify-center gap-1 p-1.5 z-[5]"
            >
              <div className="w-6 h-4 rounded bg-slate-100 border border-slate-200 flex items-center justify-center">
                <div className="w-3 h-0.5 bg-brand-primary rounded-full" />
              </div>
              <div className="w-8 h-0.5 bg-slate-300 rounded-full" />
            </motion.div>

            {/* Bottom-left: Trust stamp */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[7%] left-[5%] bg-white/90 backdrop-blur-sm border border-slate-100/80 px-2 py-1.5 rounded-xl shadow-md flex items-center gap-1.5 z-[5]"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-50 text-brand-green flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[8px] text-slate-400 font-medium leading-none">Ludhiana's Best</p>
                <p className="text-[9px] text-brand-dark font-bold leading-tight">Board Experts</p>
              </div>
            </motion.div>

            {/* ── LAYER 4 (z-20): Campus image — MAIN FOCUS, highest layer ── */}
            <div className="absolute inset-0 flex items-center justify-center p-[18px] z-20">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="w-full h-full bg-white rounded-[22px] shadow-[0_16px_48px_rgba(15,61,145,0.10)] border border-slate-100/80 overflow-hidden"
              >
                <img
                  src={aplusBuilding}
                  alt="A Plus Institute Coaching Center Building — Mullanpur Dakha, Ludhiana"
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

          </motion.div>
        </div>


      </div>

      {/* MINI STATS ROW (HORIZONTAL SCROLL ON MOBILE) */}
      <div className="max-w-[1200px] mx-auto px-4 w-full mt-12 z-10">
        <div className="overflow-x-auto hide-scrollbar -mx-4 px-4 py-1">
          <div className="flex gap-3.5 min-w-[580px] lg:grid lg:grid-cols-4 lg:min-w-0">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -60, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-10px" }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 75, 
                    damping: 14, 
                    delay: idx * 0.12 
                  }}
                  whileHover={{ 
                    x: 6, 
                    y: -6,
                    scale: 1.025
                  }}
                  className={`flex-1 min-w-[130px] p-3.5 sm:p-5 rounded-[20px] bg-white border border-slate-100/80 shadow-sm flex items-center gap-3 cursor-default group relative overflow-hidden transition-all duration-500 hover:border-transparent hover:shadow-[0_20px_40px_rgba(15,61,145,0.12)]`}
                >
                  {/* Sliding colorful background overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.slidingGradient} -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0 pointer-events-none`} />

                  {/* Subtle radial backdrop color glow on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[1]" 
                    style={{
                      background: `radial-gradient(circle at 50% 120%, ${stat.accentGlow}, transparent 75%)`
                    }}
                  />
                  
                  <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 relative z-10 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-white ${stat.iconBg}`}>
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="text-left relative z-10">
                    <p className={`font-display font-black text-sm sm:text-lg leading-none tracking-tight transition-colors duration-300 group-hover:text-white ${stat.textColor}`}>
                      {stat.value}
                    </p>
                    <p className="text-[9px] sm:text-[11px] text-slate-500 font-bold leading-tight mt-1 transition-colors duration-300 group-hover:text-white/90">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
