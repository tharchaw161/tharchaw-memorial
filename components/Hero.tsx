'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Rainbow from './Rainbow';

// Dusk. Tharchaw rests behind his name, under the Rainbow Bridge.
// Sky, rainbow and cat move at different speeds, which gives the scene depth.
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const arc = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const cat = useTransform(scrollYProgress, [0, 1], [0, 110]);
  return (
    <header className="hero" ref={ref}>
      <div className="stars" />
      <motion.div className="hero-arc" style={still ? undefined : { y: arc }}><Rainbow /></motion.div>
      <div className="hero-scene">
        <motion.img
          style={still ? undefined : { y: cat }}
          src="/photos/cut-cat1.webp"
          alt="A cat resting under the rainbow"
          fetchPriority="high"
        />
        <div className="hero-ground">
          <h1>Tharchaw</h1>
          <p>Loving memories, 2017–2025</p>
        </div>
      </div>
    </header>
  );
}
