'use client';

import { motion } from 'motion/react';
import { STATS } from '@/lib/constants';
import { NumberCounter } from '@/components/ui/NumberCounter';

export function SocialProof() {
  return (
    <section className="py-16 border-y border-white/5 bg-[#1a0533]/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center p-4"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-accent-rose mb-2">
                <NumberCounter value={stat.value} duration={2} />
                {stat.suffix}
              </div>
              <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos Marquee Placeholder */}
        <div className="mt-16 overflow-hidden relative">
          <div className="absolute left-0 w-24 h-full bg-gradient-to-r from-[#0a0a0f] to-transparent z-10" />
          <div className="absolute right-0 w-24 h-full bg-gradient-to-l from-[#0a0a0f] to-transparent z-10" />
          
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 20, repeat: Infinity }}
            className="flex gap-16 md:gap-32 w-max opacity-50 grayscale"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 md:gap-32 items-center">
                <div className="text-xl font-bold tracking-widest uppercase">FDA Approved</div>
                <div className="text-xl font-bold tracking-widest uppercase">BPOM Certified</div>
                <div className="text-xl font-bold tracking-widest uppercase">Kemenkes RI</div>
                <div className="text-xl font-bold tracking-widest uppercase">ISO 9001</div>
                <div className="text-xl font-bold tracking-widest uppercase">Top Brand</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
