'use client';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Video } from '@/lib/memories';

// One big screen, with the five clips to choose from beside it.
// Still pictures are shown first; a video is only downloaded when it is played.
export default function Theatre({ videos }: { videos: Video[] }) {
  const screen = useRef<HTMLVideoElement>(null);
  const [id, setId] = useState(videos[0].id);
  const now = videos.find(v => v.id === id)!;
  const src = (n: number) => `/videos/cat${n}.mp4`;

  function choose(next: number) {
    // Switch the clip right away so play() runs inside the click, which phones require.
    flushSync(() => setId(next));
    void screen.current?.play().catch(() => {});
  }

  return (
    <section className="band theatre" id="videos">
      <h2>Tharchaw on video</h2>
      <div className="theatre-grid">
        <div>
          <video ref={screen} className="screen" src={src(id)} poster={`/photos/video${id}.webp`} controls playsInline preload="none" aria-label={now.title} />
          <div className="now" aria-live="polite">
            <h3>{now.title}</h3>
            <p>{now.text}</p>
          </div>
        </div>
        <ul>
          {videos.map(v => (
            <li key={v.id}>
              <button type="button" aria-pressed={v.id === id} onClick={() => choose(v.id)}>
                <img src={`/photos/video${v.id}-small.webp`} width={128} height={84} alt="" loading="lazy" />
                <span>{v.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
