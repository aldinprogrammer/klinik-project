'use client';

import { motion } from 'motion/react';
import { TESTIMONIALS } from '@/lib/constants';
import { GlassCard } from '@/components/ui/GlassCard';
import { Star } from 'lucide-react';

export function Testimonials() {
  // Duplicate testimonials to create seamless loop
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-accent-rose/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-sm">
            <span className="text-yellow-400 flex"><Star size={14} fill="currentColor" /></span>
            <span className="font-medium text-white">Verified Google Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Apa Kata Mereka?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ribuan klien telah membuktikan transformasi kulit mereka bersama kami.
            Sekarang, giliran Anda.
          </p>
        </motion.div>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradient Overlays for smooth edge transition */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-r from-[#0a0a0f] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-l from-[#0a0a0f] to-transparent z-10" />
        
        <motion.div 
          className="flex gap-6 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 40, repeat: Infinity }}
        >
          {duplicatedTestimonials.map((testimonial, idx) => (
            <GlassCard 
              key={`${testimonial.id}-${idx}`}
              className="w-[350px] md:w-[450px] flex-shrink-0 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-rose to-accent-violet flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="text-white font-medium">{testimonial.name}</h4>
                  <div className="flex text-yellow-400 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-300 italic mb-6 leading-relaxed flex-grow">
                &quot;{testimonial.review}&quot;
              </p>
              
              <div className="mt-auto">
                <span className="inline-block px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-accent-rose font-medium">
                  {testimonial.treatment}
                </span>
              </div>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
