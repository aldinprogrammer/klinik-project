'use client';

import { useState, useEffect } from 'react';

export function CountdownTimer() {
  // Set target to end of today
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay.getTime() - now.getTime();
      
      let timeLeft = {
        hours: 0,
        minutes: 0,
        seconds: 0,
      };

      if (difference > 0) {
        timeLeft = {
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return timeLeft;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-4 text-center">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 min-w-[70px]">
        <div className="text-2xl font-serif text-accent-rose">{formatNumber(timeLeft.hours)}</div>
        <div className="text-xs text-gray-300 mt-1 uppercase tracking-wider">Jam</div>
      </div>
      <div className="text-xl font-bold text-white/50">:</div>
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 min-w-[70px]">
        <div className="text-2xl font-serif text-accent-rose">{formatNumber(timeLeft.minutes)}</div>
        <div className="text-xs text-gray-300 mt-1 uppercase tracking-wider">Menit</div>
      </div>
      <div className="text-xl font-bold text-white/50">:</div>
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 min-w-[70px]">
        <div className="text-2xl font-serif text-accent-rose">{formatNumber(timeLeft.seconds)}</div>
        <div className="text-xs text-gray-300 mt-1 uppercase tracking-wider">Detik</div>
      </div>
    </div>
  );
}
