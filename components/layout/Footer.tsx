'use client';

import { NAV_LINKS, CLINIC_INFO } from '@/lib/constants';
import { Instagram, Youtube, ArrowUp } from 'lucide-react';

// Custom TikTok Icon
const TikTok = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-[#0a0a0f] border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      {/* Background abstract element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-rose/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-serif font-bold text-gradient-rose tracking-wider mb-6">
              LUMIÈRE
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-sm mb-8">
              Klinik kecantikan premium dengan teknologi terkini dan dokter spesialis
              bersertifikat untuk memancarkan kecantikan natural Anda.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-white/5 hover:bg-accent-rose/20 text-gray-300 hover:text-accent-rose rounded-full transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-accent-rose/20 text-gray-300 hover:text-accent-rose rounded-full transition-colors" aria-label="TikTok">
                <TikTok size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-accent-rose/20 text-gray-300 hover:text-accent-rose rounded-full transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-6">Tautan Langsung</h3>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-accent-rose transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li><a href="#" className="hover:text-accent-rose transition-colors">Kebijakan Privasi</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-6">Hubungi Kami</h3>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li>{CLINIC_INFO.address}</li>
              <li><a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-accent-rose">{CLINIC_INFO.phone}</a></li>
              <li><a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-accent-rose">{CLINIC_INFO.email}</a></li>
              <li className="mt-2 text-accent-rose/80">{CLINIC_INFO.workingHours}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Kembali ke Atas <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
