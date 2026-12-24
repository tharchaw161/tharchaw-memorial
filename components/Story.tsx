'use client';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { Photo } from './PhotoViewer';

function Word({ text, index, total, progress }: { text: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 0.06], [0.38, 1]);
  return <motion.span style={{ opacity }}>{text} </motion.span>;
}

// The words light up as you read down the page.
export default function Story({ story }: { story: string }) {
  const words = story.split(' ');
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
  return (
    <section className="band story" id="story">
      <div>
        <h2>Our story</h2>
        <p ref={ref}>{still ? story : words.map((w, i) => <Word key={i} text={w} index={i} total={words.length} progress={scrollYProgress} />)}</p>
      </div>
      <figure className="card">
        <Photo id={16} sizes="(max-width:760px) 100vw, 38vw" caption />
      </figure>
    </section>
  );
}
