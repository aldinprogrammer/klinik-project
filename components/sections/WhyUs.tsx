'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const USPS = [
  {
    title: 'Dokter Spesialis Bersertifikat',
    desc: 'Ditangani langsung oleh dermatologist berpengalaman dengan jam terbang tinggi.',
  },
  {
    title: 'Teknologi Laser Terkini',
    desc: 'Investasi pada mesin estetika grade medis terbaru dari Eropa dan Korea.',
  },
  {
    title: 'Hasil Nyata & Terukur',
    desc: 'Kami menggunakan sistem analisis kulit digital untuk melacak progres Anda.',
  },
  {
    title: 'Konsultasi Personal',
    desc: 'Setiap individu unik, karenanya regimen treatment kami selalu disesuaikan.',
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full bg-accent-violet/5 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-[2rem] overflow-hidden hidden lg:block"
          >
            <div className="absolute inset-0 border border-white/20 z-10 rounded-[2rem] pointer-events-none" />
            <Image
              src="https://ik.imagekit.io/wubvxpnei/whyus.jpg"
              alt="Lumière Clinic Doctor"
              fill
              className="object-cover"
              sizes="50vw"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Mengapa Memilih <br/>
                <span className="text-gradient-rose">Lumière Clinic?</span>
              </h2>
              <p className="text-lg text-gray-400 mb-10 leading-relaxed">
                Kami percaya bahwa standar Emas dalam dunia kecantikan tidak boleh dikompromikan. 
                Keamanan dan kepuasan Anda adalah landasan utama filosofi Lumière.
              </p>
            </motion.div>

            <div className="space-y-8">
              {USPS.map((usp, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="flex gap-4"
                >
                  <div className="mt-1">
                    <CheckCircle2 className="text-accent-rose w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-medium text-white mb-2">{usp.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{usp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
