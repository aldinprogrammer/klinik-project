'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { WAButton } from '@/components/ui/WAButton';

export function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback((event: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!isDragging || !containerRef.current) return;

    let clientX = 0;
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = (event as React.MouseEvent).clientX;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const newPosition = (x / rect.width) * 100;
    
    setSliderPosition(Math.min(Math.max(newPosition, 0), 100));
  }, [isDragging]);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMove, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-24 bg-[#0a0a0f] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gradient-rose"
          >
            Bukti Nyata Transformasi
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto mb-4"
          >
            Lihat perbedaan sebelum dan sesudah treatment di Lumière Clinic. Geser untuk membandingkan.
          </motion.p>
          <p className="text-xs text-gray-500 uppercase tracking-widest">*Hasil bervariasi pada setiap individu</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Comparison Slider */}
          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none border border-white/10"
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              handleMove(e);
            }}
          >
            {/* After Image (Background) */}
            <Image
              src="https://ik.imagekit.io/wubvxpnei/after_section.jpeg?updatedAt=1778483436008"
              alt="After Treatment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-medium z-10 border border-white/20">
              Sesudah
            </div>

            {/* Before Image (Clipped overlay) */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="https://ik.imagekit.io/wubvxpnei/before_section.png?updatedAt=1778482507796"
                alt="Before Treatment"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1024px"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-medium z-10 border border-white/20">
                Sebelum
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-accent-rose cursor-ew-resize flex items-center justify-center shadow-[0_0_15px_rgba(201,169,110,0.8)]"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-accent-rose">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <WAButton message="Halo, saya mau lihat before-after treatment lainnya." variant="secondary">
              Ingin hasil seperti ini? Jadwalkan Konsultasi Anda
            </WAButton>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
