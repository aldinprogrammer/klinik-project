'use client';

import { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'motion/react';
import { useRef } from 'react';

interface NumberCounterProps {
  value: number;
  duration?: number;
}

export function NumberCounter({ value, duration = 2 }: NumberCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const maxFrames = Math.round(duration * 60);
      let frame = 0;

      const increment = () => {
        frame++;
        const progress = frame / maxFrames;
        // Ease out expo
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentCount = Math.round(end * easeOut);
        
        setCount(currentCount);

        if (frame < maxFrames) {
          requestAnimationFrame(increment);
        }
      };

      requestAnimationFrame(increment);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toLocaleString('id-ID')}</span>;
}
