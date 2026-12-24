'use client';
import { motion, useReducedMotion } from 'motion/react';

// The colours were picked from his own photos.
const bands = ['#e0358b', '#ffb52e', '#c3d766', '#3fa9e0', '#b98be0'];

// The Rainbow Bridge. It draws itself when it comes into view.
export default function Rainbow() {
  const still = useReducedMotion();
  return (
    <svg className="rainbow" viewBox="0 0 1400 950" aria-hidden="true">
      {bands.map((color, i) => {
        const r = 670 - i * 54;
        return (
          <motion.path
            key={color}
            d={`M${700 - r} 950V700A${r} ${r} 0 0 1 ${700 + r} 700V950`}
            fill="none"
            stroke={color}
            strokeWidth={55}
            initial={still ? false : { pathLength: 0.25 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: i * 0.12, ease: [0.3, 0, 0.15, 1] }}
          />
        );
      })}
    </svg>
  );
}
