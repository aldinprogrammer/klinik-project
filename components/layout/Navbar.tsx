'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, CLINIC_INFO } from '@/lib/constants';
import { WAButton } from '@/components/ui/WAButton';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active link based on scroll position
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let currentSection = sections[0];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            currentSection = section;
          }
        }
      }
      setActiveLink(`#${currentSection}`);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <a href="#home" className="text-2xl font-serif font-bold text-gradient-rose tracking-wider select-none">
          LUMIÈRE
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-300 hover:text-accent-rose relative ${
                    activeLink === link.href ? 'text-accent-rose' : 'text-gray-300'
                  }`}
                  onClick={() => setActiveLink(link.href)}
                >
                  {link.label}
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-rose"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <WAButton message="Halo, saya ingin konsultasi gratis." variant="glow" className="py-2.5 px-5 text-sm">
            Konsultasi Gratis
          </WAButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white hover:text-accent-rose"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-3/4 max-w-sm bg-[#0a0a0f]/95 backdrop-blur-2xl border-l border-white/10 p-8 flex flex-col pt-24 md:hidden z-40"
          >
            <ul className="flex flex-col gap-6 mb-8">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`text-lg transition-colors border-b border-white/5 pb-2 block ${
                      activeLink === link.href ? 'text-accent-rose' : 'text-gray-300'
                    }`}
                    onClick={() => {
                      setActiveLink(link.href);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <WAButton 
              message="Halo, saya ingin konsultasi gratis." 
              variant="glow" 
              className="w-full justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Konsultasi Gratis
            </WAButton>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
