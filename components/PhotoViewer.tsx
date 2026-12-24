'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { Photo as PhotoInfo } from '@/lib/memories';

const Photos = createContext<{ photos: PhotoInfo[]; open: (id: number) => void }>({ photos: [], open: () => {} });
export const usePhotos = () => useContext(Photos).photos;

export function Photo({ id, sizes, caption = false }: { id: number; sizes: string; caption?: boolean }) {
  const { photos, open } = useContext(Photos);
  const photo = photos.find(p => p.id === id)!;
  const src = `/photos/cat${id}`;
  const full = photo.wide ? 1600 : id === 14 ? 720 : 1200;
  return (
    <>
      <button type="button" className="photo" aria-label={`Enlarge: ${photo.title}`} onClick={() => open(id)}>
        <img
          src={`${src}-700.webp`}
          srcSet={`${src}-700.webp 700w, ${src}-1600.webp ${full}w`}
          sizes={sizes}
          width={photo.wide ? 1600 : 1200}
          height={photo.wide ? 1200 : 1600}
          alt={`Tharchaw — ${photo.title}`}
          loading="lazy"
        />
      </button>
      {caption && (
        <figcaption>
          <h3>{photo.title}</h3>
          <p>{photo.text}</p>
        </figcaption>
      )}
    </>
  );
}

export function PhotoViewer({ photos, children }: { photos: PhotoInfo[]; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  // showModal keeps focus inside, closes on Escape and returns focus afterwards.
  const open = useCallback((id: number) => {
    setIndex(photos.findIndex(p => p.id === id));
    dialog.current?.showModal();
  }, [photos]);
  const shared = useMemo(() => ({ photos, open }), [photos, open]);
  const step = (by: number) => setIndex(i => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    document.documentElement.style.overflow = index === null ? '' : 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [index]);

  const photo = index === null ? null : photos[index];
  return (
    <Photos value={shared}>
      {children}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        onTouchStart={e => {
          touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
        }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        {photo && (
          <>
            <div className="viewer-media">
              <img key={photo.id} src={`/photos/cat${photo.id}-1600.webp`} alt={`Tharchaw — ${photo.title}`} />
            </div>
            <div className="viewer-text" aria-live="polite">
              <h3>{photo.title}</h3>
              <p>{photo.text}</p>
              <p>{index! + 1} of {photos.length}</p>
            </div>
          </>
        )}
        <button type="button" className="viewer-close" aria-label="Close" onClick={() => dialog.current?.close()}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <button type="button" className="viewer-prev" aria-label="Previous photo" onClick={() => step(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button type="button" className="viewer-next" aria-label="Next photo" onClick={() => step(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
      </dialog>
    </Photos>
  );
}
