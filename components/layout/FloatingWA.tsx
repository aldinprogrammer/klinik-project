'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sendGAEvent } from '@next/third-parties/google';
import { CLINIC_INFO, WA_MESSAGES } from '@/lib/constants';
import { generateWaLink } from '@/lib/waHelper';

const WAIsoLogo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M2.00032 11.9902C1.99614 13.7915 2.47053 15.5484 3.37626 17.0984L2.00195 22L7.04286 20.6727C8.54476 21.4939 10.2524 21.928 11.996 21.9286H12.0003C17.5181 21.9286 22.0125 17.4716 22.0153 11.9942C22.0163 9.33649 20.978 6.83754 19.0886 4.96025C17.1993 3.0829 14.6853 2.04752 12.0041 2.04631C6.48512 2.04631 1.99187 6.50293 1.98801 11.9806L2.00032 11.9902ZM7.01759 18.9157L6.8188 18.6015C5.97544 17.2687 5.51659 15.6946 5.52042 14.079C5.52358 10.5186 8.44195 7.62002 12.0305 7.62002C13.7663 7.6206 15.421 8.2938 16.6481 9.51336C17.8763 10.7329 18.5524 12.3789 18.5513 14.1039C18.548 17.6655 15.626 20.5636 12.0371 20.5636H12.0336C10.5183 20.5624 9.04301 20.1583 7.76569 19.3905L7.54519 19.2592L4.69806 20.0003L5.45233 17.2185L7.01759 18.9157ZM15.8624 13.9168C15.6517 13.8052 14.613 13.2721 14.4172 13.1979C14.2212 13.1238 14.0754 13.0863 13.9304 13.3087C13.7854 13.5303 13.3857 14.0048 13.2625 14.1524C13.14 14.2991 13.0135 14.3168 12.8021 14.2045C12.592.14.0945 11.8315 13.619 11.1396 12.7303C10.596 12.03 10.2223 11.8845 10.0772 11.6247C9.93208 11.3658 10.2223 11.3658 10.2974 11.2335C10.3708 11.1009 10.3341 10.9897 10.2974 10.9149C10.2608 10.84 9.87679 9.82428 9.71536 9.40051C9.5532 8.97593 9.38799 9.03056 9.25686 9.02058C9.13098 9.01168 8.98394 9.01018 8.8383 9.01018C8.69265 9.01018 8.45524 9.06644 8.24354 9.30396C8.03264 9.54078 7.43577 10.1264 7.43577 11.3216C7.43577 12.5159 8.26189 13.6738 8.37929 13.8345C8.4967 13.9959 10.021 16.536 12.5029 17.5103C14.4756 18.2856 14.9669 18.1328 15.5269 18.0622C16.087 17.9916 17.3197 17.3145 17.5753 16.5912C17.8309 15.8675 17.8309 15.2505 17.7552 15.1186C17.6795 14.9859 17.4851 14.9125 17.2737 14.8016L15.8624 13.9168Z" />
  </svg>
);

export function FloatingWA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Show WA button after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    sendGAEvent({ event: 'whatsapp_floating_click', value: WA_MESSAGES.general });
  };

  const href = generateWaLink(CLINIC_INFO.phone, WA_MESSAGES.general);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                className="bg-white text-[#0a0a0f] px-4 py-2 rounded-xl shadow-lg border border-white/20 select-none hidden md:block"
              >
                <p className="text-sm font-medium whitespace-nowrap">Chat dengan Kami</p>
              </motion.div>
            )}
          </AnimatePresence>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#1DA851] transition-colors focus:outline-none focus:ring-4 focus:ring-[#25D366]/50"
            aria-label="Contact us on WhatsApp"
          >
            {/* Pulse effect */}
            <span className="absolute w-full h-full rounded-full bg-[#25D366] opacity-75 animate-ping" />
            <motion.div
              animate={{ rotate: isHovered ? [0, -10, 10, -10, 0] : 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="relative z-10"
            >
              <WAIsoLogo />
            </motion.div>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
