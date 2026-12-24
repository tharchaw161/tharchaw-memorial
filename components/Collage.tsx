'use client';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Photo, usePhotos } from './PhotoViewer';

function Column({ ids, progress, drift }: { ids: number[]; progress: MotionValue<number>; drift: number }) {
  const photos = usePhotos();
  const y = useTransform(progress, [0, 1], [drift, -drift]);
  return (
    <motion.div className="column" style={{ y }}>
      {ids.map(id => (
        <figure key={id} className="card" style={{ '--r': photos.find(p => p.id === id)?.wide ? 4 / 3 : 3 / 4 } as React.CSSProperties}>
          <Photo id={id} sizes="(max-width:760px) 50vw, 24vw" caption />
        </figure>
      ))}
    </motion.div>
  );
}

// On a computer the columns drift past each other as you scroll.
export default function Collage({ columns }: { columns: number[][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [moving, setMoving] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  useEffect(() => {
    const query = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    const update = () => setMoving(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <div className="collage" ref={ref}>
      {columns.map((ids, i) => (
        <Column key={ids[0]} ids={ids} progress={scrollYProgress} drift={moving ? [20, 90, -10, 70][i] : 0} />
      ))}
    </div>
  );
}
