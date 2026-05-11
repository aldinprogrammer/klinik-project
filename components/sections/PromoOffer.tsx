'use client';

import { motion } from 'motion/react';
import { WAButton } from '@/components/ui/WAButton';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { WA_MESSAGES } from '@/lib/constants';

export function PromoOffer() {
  return (
    <section className="py-12 md:py-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden glass-card p-1 border-accent-rose/30 glass-glow-rose"
        >
          {/* Animated Gradient Background inside the card */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0533] via-[#0a0a0f] to-[#2a1b10] z-0" />
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-rose/20 via-transparent to-transparent z-0" />
          
          <div className="relative z-10 px-6 py-12 md:p-16 flex flex-col items-center text-center">
            <span className="px-4 py-1.5 rounded-full bg-red-500/20 text-red-400 text-sm font-bold tracking-wider uppercase mb-8 border border-red-500/20 animate-pulse">
              🔥 Penawaran Terbatas
            </span>
            
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Promo Perdana:<br/>
              <span className="text-gradient-rose">Konsultasi GRATIS + Diskon 30%</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl">
              Jangan lewatkan kesempatan untuk mendapatkan analisa kulit mendalam oleh dokter spesialis kami dan nikmati potongan harga untuk treatment pertama Anda.
            </p>

            <div className="mb-10 flex flex-col items-center">
              <p className="text-sm text-gray-400 uppercase tracking-widest font-medium mb-4">Promo Berakhir Dalam:</p>
              <CountdownTimer />
            </div>

            <WAButton 
              message={WA_MESSAGES.promo} 
              variant="glow" 
              className="w-full md:w-auto px-10 py-5 text-xl font-bold bg-gradient-to-r from-[#25D366] to-[#1DA851] shadow-[0_0_20px_rgba(37,211,102,0.4)]"
            >
              Klaim Sekarang via WhatsApp
            </WAButton>
            
            <p className="mt-6 text-sm text-gray-400">
              *Tersisa <strong className="text-accent-rose">7 slot</strong> hari ini.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
