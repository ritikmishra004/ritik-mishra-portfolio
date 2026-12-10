'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.25 });

  return <motion.div className="scroll-progress" style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }} aria-hidden="true" />;
}
