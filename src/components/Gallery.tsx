import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import aplusGroupPhoto from '../assets/images/aplus_group_photo.jpg';
import aplusClassroom from '../assets/images/aplus_classroom.jpg';
import aplusLab from '../assets/images/aplus_lab.jpg';
import aplusInfraClassroom2 from '../assets/images/aplus_infra_classroom2.jpg';
import aplusInfraReception from '../assets/images/aplus_infra_reception.jpg';
import aplusInfraCorridor from '../assets/images/aplus_infra_corridor.jpg';
import aplusInfraRooms from '../assets/images/aplus_infra_rooms.jpg';

// All real campus photos — 7 total, no stock images
const ALL_GALLERY_DATA = [
  {
    id: 'gallery-1',
    title: 'A Plus Institute – Students & Faculty',
    category: 'event' as const,
    imageUrl: aplusGroupPhoto,
  },
  {
    id: 'gallery-2',
    title: 'Classroom Teaching Session',
    category: 'classroom' as const,
    imageUrl: aplusClassroom,
  },
  {
    id: 'gallery-3',
    title: 'Digital Learning & Lab Session',
    category: 'activity' as const,
    imageUrl: aplusLab,
  },
  {
    id: 'gallery-4',
    title: 'Interactive Classroom – Batch Session',
    category: 'classroom' as const,
    imageUrl: aplusInfraClassroom2,
  },
  {
    id: 'gallery-5',
    title: 'Reception & Welcome Area',
    category: 'activity' as const,
    imageUrl: aplusInfraReception,
  },
  {
    id: 'gallery-6',
    title: 'Institute Corridor & Infrastructure',
    category: 'activity' as const,
    imageUrl: aplusInfraCorridor,
  },
  {
    id: 'gallery-7',
    title: 'Classrooms & Study Rooms',
    category: 'classroom' as const,
    imageUrl: aplusInfraRooms,
  },
];


export default function Gallery() {
  // Use merged gallery (local real photos + stock photos)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + ALL_GALLERY_DATA.length) % ALL_GALLERY_DATA.length);
    }
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % ALL_GALLERY_DATA.length);
    }
  };

  return (
    <section id="gallery" className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            Our Environment
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-brand-dark mt-3 tracking-tight">
            Institute Gallery & Infrastructure
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            A glimpse inside our modern classrooms, group doubt-solving, and merit celebrations.
          </p>
          <div className="w-12 h-1 bg-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5 max-w-4xl mx-auto">
          {ALL_GALLERY_DATA.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(idx);
                }
              }}
              role="button"
              tabIndex={0}
              className="group relative h-[110px] sm:h-auto sm:aspect-[4/3] rounded-[16px] overflow-hidden bg-slate-100 border border-slate-200/50 cursor-pointer shadow-sm premium-image-zoom w-full max-w-full focus:outline-none focus:ring-2 focus:ring-brand-primary/40 focus:border-brand-primary"
              aria-label={`Open photo of ${item.title}`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              
              {/* Glass overlay with smooth blur and fade-in */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent opacity-0 group-hover:opacity-100 backdrop-blur-[4px] transition-all duration-500" />

              {/* Title info - elegant presentation */}
              <div className="absolute bottom-3 left-3 right-3 text-left z-10 transition-all duration-500 transform translate-y-1 group-hover:translate-y-0 opacity-80 group-hover:opacity-100">
                <span className="text-[8px] font-bold text-brand-cyan uppercase tracking-wider bg-brand-primary/80 border border-brand-primary/20 px-2 py-0.5 rounded backdrop-blur-md">
                  {item.category}
                </span>
                <p className="text-[10px] sm:text-xs font-bold text-white leading-tight mt-1.5 drop-shadow-sm">
                  {item.title}
                </p>
              </div>

              {/* Hover maximize indicator with a glowing feel */}
              <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-500 shadow-sm">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox Modal overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-black/95 z-55 flex flex-col items-center justify-center p-4 cursor-zoom-out"
            >
              
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-all z-10"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image box container */}
              <div className="relative max-w-4xl w-full aspect-[4/3] max-h-[80vh] flex items-center justify-center p-2">
                
                {/* Back button */}
                <button
                  onClick={showPrev}
                  className="absolute left-2 sm:left-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer active:scale-90 transition-all z-10"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Display Image */}
                <motion.img
                  key={lightboxIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  src={ALL_GALLERY_DATA[lightboxIndex].imageUrl}
                  alt={ALL_GALLERY_DATA[lightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-full rounded-2xl object-contain select-none"
                />

                {/* Next button */}
                <button
                  onClick={showNext}
                  className="absolute right-2 sm:right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer active:scale-90 transition-all z-10"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

              </div>

              {/* Lightbox Caption info */}
              <div className="text-center text-white max-w-md mt-4">
                <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest bg-brand-primary/40 px-3 py-1 rounded-full border border-brand-primary/20">
                  {ALL_GALLERY_DATA[lightboxIndex].category}
                </span>
                <h3 className="font-display font-bold text-base text-white mt-2">
                  {ALL_GALLERY_DATA[lightboxIndex].title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Image {lightboxIndex + 1} of {ALL_GALLERY_DATA.length}
                </p>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
