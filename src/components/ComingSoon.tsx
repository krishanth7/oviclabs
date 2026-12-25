'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const LAUNCH_TARGET_ISO = '2027-03-10T10:00:00+05:30';

interface CountdownTime {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getRemainingTime(): CountdownTime {
  const target = new Date(LAUNCH_TARGET_ISO).getTime();
  const diff = Math.max(0, target - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function AnimatedDigit({ value, reducedMotion }: { value: string; reducedMotion: boolean }) {
  if (reducedMotion) {
    return (
      <span className="inline-block w-[0.65em] text-center tabular-nums">
        {value}
      </span>
    );
  }

  return (
    <span className="relative inline-flex w-[0.65em] h-[1.15em] items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '60%', opacity: 0, filter: 'blur(2px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-60%', opacity: 0, filter: 'blur(2px)' }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="absolute inset-0 flex items-center justify-center will-change-transform"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TimeGroup({
  label,
  value,
  reducedMotion,
}: {
  label: string;
  value: string;
  reducedMotion: boolean;
}) {
  const digits = value.split('');
  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center text-2xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[-0.03em] text-[#111111]">
        {digits.map((digit, index) => (
          <AnimatedDigit key={index} value={digit} reducedMotion={reducedMotion} />
        ))}
      </div>
      <span className="mt-2.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-[#777777]">
        {label}
      </span>
    </div>
  );
}

function Separator({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.span
      animate={reducedMotion ? undefined : { opacity: [1, 0.25, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      className="text-xl sm:text-3xl font-light text-[#999999] pt-0.5 px-0.5 sm:px-1"
      aria-hidden="true"
    >
      :
    </motion.span>
  );
}

export default function ComingSoon() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [countdown, setCountdown] = useState<CountdownTime | null>(null);

  useEffect(() => {
    const initialTick = window.setTimeout(() => {
      setCountdown(getRemainingTime());
    }, 0);

    const interval = window.setInterval(() => {
      setCountdown(getRemainingTime());
    }, 1000);

    return () => {
      window.clearTimeout(initialTick);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div
      style={{ colorScheme: 'light' }}
      className="min-h-screen w-full bg-[#FFFFFF] text-[#111111] flex flex-col items-center justify-center px-6 py-16 overflow-hidden select-none"
    >
      <div className="w-full max-w-xl flex flex-col items-center text-center">
        {/* OVIC Labs Logo */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: EASE_OUT_EXPO }}
          className="w-56 sm:w-64 h-16 sm:h-20 overflow-hidden flex items-center justify-center will-change-transform"
        >
          <Image
            src="/logo.png"
            alt="OVIC Labs"
            width={500}
            height={500}
            priority
            unoptimized
            className="w-full h-auto mix-blend-multiply contrast-105 brightness-105"
          />
        </motion.div>

        {/* Precision Hairline Divider */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO }}
          className="mt-8 w-16 h-px bg-[#E5E5E5] origin-center will-change-transform"
          aria-hidden="true"
        />

        {/* Launching Soon */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4, ease: EASE_OUT_EXPO }}
          className="mt-7 text-xs sm:text-[13px] font-mono font-medium uppercase tracking-[0.34em] text-[#333333] pl-[0.34em]"
        >
          Launching Soon
        </motion.h1>

        {/* Animated Countdown to March 10, 10:00 AM IST */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE_OUT_EXPO }}
          aria-label="Launch countdown"
          className="mt-10 sm:mt-12 w-full max-w-md border-y border-[#E5E5E5] py-7 sm:py-8 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-start"
        >
          <TimeGroup
            label="Days"
            value={countdown ? countdown.days : '--'}
            reducedMotion={prefersReducedMotion}
          />
          <Separator reducedMotion={prefersReducedMotion} />
          <TimeGroup
            label="Hours"
            value={countdown ? countdown.hours : '--'}
            reducedMotion={prefersReducedMotion}
          />
          <Separator reducedMotion={prefersReducedMotion} />
          <TimeGroup
            label="Minutes"
            value={countdown ? countdown.minutes : '--'}
            reducedMotion={prefersReducedMotion}
          />
          <Separator reducedMotion={prefersReducedMotion} />
          <TimeGroup
            label="Seconds"
            value={countdown ? countdown.seconds : '--'}
            reducedMotion={prefersReducedMotion}
          />
        </motion.div>

        {/* Subtle Continuous Progress Sweep */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85, ease: 'easeOut' }}
          className="mt-8 relative w-28 h-px bg-[#EBEBEB] overflow-hidden"
          aria-hidden="true"
        >
          {!prefersReducedMotion && (
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: [0.45, 0, 0.55, 1],
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#111111]/60 will-change-transform"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
