'use client';
import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Photo, usePhotos } from './PhotoViewer';

// On a computer, scrolling down moves the film strip sideways.
// On phones, or with reduced motion, it is a strip you swipe.
export default function Nights({ ids }: { ids: number[] }) {
  const photos = usePhotos();
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const el = strip.current!;
    const film = matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)');
    const measure = () => setDistance(film.matches ? Math.max(0, el.scrollWidth - document.documentElement.clientWidth) : 0);
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);
    sizes.observe(document.documentElement);
    film.addEventListener('change', measure);
    return () => { sizes.disconnect(); film.removeEventListener('change', measure); };
  }, []);

  return (
    <section className="nights" ref={section} style={distance ? { height: `calc(100svh + ${distance}px)` } : undefined}>
      <div className="nights-view">
        <h2>Quiet nights together</h2>
        <motion.div className="strip" ref={strip} style={{ x }}>
          {ids.map(id => (
            <figure key={id} className={photos.find(p => p.id === id)?.wide ? 'card wide' : 'card'}>
              <Photo id={id} sizes="(max-width:900px) 100vw, 60vw" caption />
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
