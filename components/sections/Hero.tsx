'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { WAButton } from '@/components/ui/WAButton';
import { WA_MESSAGES } from '@/lib/constants';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Animated Background */}
      <div className="absolute inset-0 pointer-events-none z-[-1]">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] w-[500px] h-[500px] rounded-full bg-accent-violet/20 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-accent-rose/20 blur-[150px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Content */}
        <div className="order-2 lg:order-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full glass-card border-accent-rose/30 mb-6 bg-accent-rose/10 text-accent-rose text-sm font-medium">
              ✨ Klinik Estetika Premium 
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
              Pancarkan<br />
              <span className="text-gradient-rose">Kecantikan Natural</span><br />
              Anda Hari Ini
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
              Transformasi kulit sempurna dengan teknologi laser terkini dan treatment anti-aging personal dari dokter spesialis bersertifikat kami.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <WAButton message={WA_MESSAGES.hero} variant="glow" className="py-4 text-lg w-full sm:w-auto">
                Chat WhatsApp Sekarang
              </WAButton>
              <a 
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-all duration-300 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-lg w-full sm:w-auto"
              >
                Lihat Layanan
              </a>
            </div>

            {/* Floating Badge Stats */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex items-center gap-4 glass-card p-4 rounded-xl w-fit"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0f] overflow-hidden relative">
                     <Image src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" fill className="object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 text-sm">★★★★★ <span className="text-white ml-2">4.9 Rating</span></div>
                <div className="text-sm text-gray-400">Dipercaya 2000+ Klien Puas</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end relative h-[500px] lg:h-[700px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative w-full max-w-md lg:max-w-none h-full"
          >
            <div className="absolute inset-0 rounded-[2rem] border border-white/20 glass-glow-violet mix-blend-screen" />
            <div className="absolute -inset-4 rounded-[2.5rem] border border-accent-rose/30 glass-glow-rose opacity-50" />
            
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
              <Image
                src="https://ik.imagekit.io/wubvxpnei/hero_section.png"
                alt="Lumière Clinic Beauty Treatment"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
