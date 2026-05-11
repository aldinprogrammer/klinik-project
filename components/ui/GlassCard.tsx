import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  glowColor?: 'violet' | 'rose' | 'none';
}

export function GlassCard({ children, className, glowColor = 'none', ...props }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'glass-card backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6',
        glowColor === 'violet' && 'hover:glass-glow-violet transition-shadow duration-300',
        glowColor === 'rose' && 'hover:glass-glow-rose transition-shadow duration-300',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
