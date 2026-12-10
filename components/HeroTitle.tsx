'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '@/data/profile';

export function HeroTitle() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mt-5 max-w-3xl">
      <h1 className="hero-title font-display text-[clamp(2.45rem,4.5vw,4.15rem)] font-medium leading-[1.08] tracking-[-.05em] text-white">
        <span className="hero-title-line">
          <motion.span
            className="hero-title-reveal"
            initial={reducedMotion ? false : { opacity: 0, y: 28, clipPath: 'inset(100% 0 -0.24em 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 -0.24em 0)' }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            {profile.headline}
          </motion.span>
        </span>
      </h1>
      <p className="hero-subtitle mt-3 overflow-visible font-display text-lg tracking-[-.025em] text-signal sm:text-xl">
        <motion.span
          className="inline-block"
          initial={reducedMotion ? false : { opacity: 0, y: 18, clipPath: 'inset(100% 0 0 0)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 0.68, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.subheadline}
        </motion.span>
      </p>
    </div>
  );
}
