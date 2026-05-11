'use client';

import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { SERVICES, CLINIC_INFO } from '@/lib/constants';
import { generateWaLink } from '@/lib/waHelper';
import { GlassCard } from '@/components/ui/GlassCard';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { sendGAEvent } from '@next/third-parties/google';

const formSchema = z.object({
  name: z.string().min(2, 'Nama wajib diisi minimal 2 karakter'),
  phone: z.string().min(9, 'Nomor WhatsApp tidak valid').regex(/^[0-9+]+$/, 'Hanya masukkan angka atau +'),
  treatment: z.string().min(1, 'Pilih salah satu layanan'),
  date: z.string().min(1, 'Pilih tanggal preferensi'),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  });

  const onSubmit = (data: FormValues) => {
    sendGAEvent({ event: 'form_submit', value: 'booking' });
    
    const message = `Halo Lumière Clinic, saya ingin menjadwalkan konsultasi/treatment:
    
Nama: ${data.name}
No. HP: ${data.phone}
Layanan: ${data.treatment}
Tanggal Preferensi: ${data.date}
Pesan Tambahan: ${data.message || '-'}
    
Mohon info ketersediaan jadwalnya. Terima kasih.`;

    const url = generateWaLink(CLINIC_INFO.phone, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">Kunjungi <span className="text-gradient-rose">Lumière</span></h2>
            <p className="text-gray-400 mb-10 text-lg">Hubungi kami atau kunjungi klinik kami untuk mulai perjalanan cantik Anda.</p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <MapPin className="text-accent-rose mt-1" />
                <div>
                  <h4 className="font-medium text-white mb-1">Alamat</h4>
                  <p className="text-gray-400">{CLINIC_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-accent-rose" />
                <div>
                  <h4 className="font-medium text-white mb-1">Telepon / WhatsApp</h4>
                  <p className="text-gray-400">{CLINIC_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-accent-rose" />
                <div>
                  <h4 className="font-medium text-white mb-1">Email</h4>
                  <p className="text-gray-400">{CLINIC_INFO.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-accent-rose" />
                <div>
                  <h4 className="font-medium text-white mb-1">Jam Operasional</h4>
                  <p className="text-gray-400">{CLINIC_INFO.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 rounded-2xl overflow-hidden glass-card p-0 relative border-white/20">
               {/* Note: In a real environment, replace this iframe with real Google Maps Embed. Using placeholder for now to avoid invalid key error */}
               <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24009386379!2d106.74100412891151!3d-6.229746487532398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d30079f01%3A0x2e74f2341fff266d!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lumière Clinic Location"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-8 md:p-10 border-accent-rose/20">
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Jadwalkan Konsultasi</h3>
              <p className="text-gray-400 mb-8">Isi form di bawah ini dan kami akan membalas via WhatsApp.</p>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama Lengkap *</label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-rose/50 transition-all"
                    placeholder="Contoh: Sarah Aulia"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-2">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Nomor WhatsApp *</label>
                  <input
                    {...register('phone')}
                    type="text"
                    id="phone"
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-rose/50 transition-all"
                    placeholder="Contoh: 081234567890"
                  />
                  {errors.phone && <p className="text-red-400 text-xs mt-2">{errors.phone.message}</p>}
                </div>

                <div>
                  <label htmlFor="treatment" className="block text-sm font-medium text-gray-300 mb-2">Minat Layanan *</label>
                  <select
                    {...register('treatment')}
                    id="treatment"
                    className="w-full bg-[#1a0533]/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-rose/50 transition-all appearance-none"
                  >
                    <option value="">-- Pilih Layanan --</option>
                    <option value="Konsultasi Umum">Konsultasi Umum (Gratis)</option>
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                  {errors.treatment && <p className="text-red-400 text-xs mt-2">{errors.treatment.message}</p>}
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">Preferensi Tanggal *</label>
                  <input
                    {...register('date')}
                    type="date"
                    id="date"
                    style={{ colorScheme: 'dark' }}
                    className="w-full bg-[#1a0533]/80 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent-rose/50 transition-all"
                  />
                  {errors.date && <p className="text-red-400 text-xs mt-2">{errors.date.message}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Pesan (Opsional)</label>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={3}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-rose/50 transition-all resize-none"
                    placeholder="Sampaikan kondisi kulit atau keluhan Anda..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={!isValid}
                  className="w-full bg-accent-rose hover:bg-accent-rose/90 disabled:opacity-50 disabled:cursor-not-allowed text-[#0a0a0f] font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(201,169,110,0.3)] hover:shadow-[0_0_30px_rgba(201,169,110,0.5)]"
                >
                  Kirim ke WhatsApp
                </button>
              </form>
            </GlassCard>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
