'use client';

import { motion } from 'motion/react';
import { Sparkles, Zap, Syringe, Droplets, Activity, TestTube } from 'lucide-react';
import { SERVICES, WA_MESSAGES, CLINIC_INFO } from '@/lib/constants';
import { GlassCard } from '@/components/ui/GlassCard';
import { generateWaLink } from '@/lib/waHelper';

const ICONS = {
  Sparkles: Sparkles,
  Zap: Zap,
  Syringe: Syringe,
  Droplets: Droplets,
  Activity: Activity,
  TestTube: TestTube,
};

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gradient-violet"
          >
            Layanan Signature Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            Didesain khusus untuk memenuhi kebutuhan unik kulit Anda. Kami menghadirkan solusi estetika kelas dunia dengan hasil yang terukur.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const IconComponent = ICONS[service.icon as keyof typeof ICONS];
            const href = generateWaLink(CLINIC_INFO.phone, WA_MESSAGES.service(service.title));

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <GlassCard glowColor="violet" className="h-full flex flex-col group relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-accent-violet/10 rounded-full blur-2xl group-hover:bg-accent-rose/20 transition-colors duration-500" />
                  
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-accent-rose group-hover:text-accent-violet transition-colors">
                    <IconComponent size={28} />
                  </div>
                  
                  <h3 className="text-xl font-serif font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <a 
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-accent-rose hover:text-accent-white transition-colors mt-auto w-fit"
                  >
                    Selengkapnya <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
