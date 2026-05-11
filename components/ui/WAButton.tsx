'use client';

import { AnchorHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { generateWaLink } from '@/lib/waHelper';
import { CLINIC_INFO } from '@/lib/constants';
import { sendGAEvent } from '@next/third-parties/google';

interface WAButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  message: string;
  variant?: 'primary' | 'secondary' | 'glow';
}

export function WAButton({ message, variant = 'primary', className, children, ...props }: WAButtonProps) {
  const href = generateWaLink(CLINIC_INFO.phone, message);

  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300";
  
  const variants = {
    primary: "bg-[#25D366] hover:bg-[#128C7E] text-white shadow-lg",
    secondary: "bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20",
    glow: "bg-gradient-to-r from-accent-rose to-accent-violet text-white shadow-[0_0_20px_rgba(201,169,110,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:scale-105",
  };

  const handleClick = () => {
    sendGAEvent({ event: 'whatsapp_click', value: message });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(baseStyles, variants[variant], className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
