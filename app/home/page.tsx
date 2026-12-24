import type { Metadata } from 'next';
import Candle from '@/components/Candle';
import Collage from '@/components/Collage';
import Guestbook from '@/components/Guestbook';
import Hero from '@/components/Hero';
import Nights from '@/components/Nights';
import { PhotoViewer } from '@/components/PhotoViewer';
import Rainbow from '@/components/Rainbow';
import Story from '@/components/Story';
import Theatre from '@/components/Theatre';
import { requireSession } from '@/lib/auth';
import { galleryColumns, letter, photos, story, studyNights, videos } from '@/lib/memories';

export const metadata: Metadata = { title: 'Tharchaw — Loving Memories' };

export default async function HomePage() {
  await requireSession();
  return (
    <PhotoViewer photos={photos}>
      <nav className="nav" aria-label="Sections">
        <a href="#story">Story</a>
        <a href="#photos">Photos</a>
        <a href="#videos">Videos</a>
        <a href="#candle">Candle</a>
        <a href="#guestbook">Guestbook</a>
      </nav>
      <Hero />
      <main>
        <Story story={story} />
        <Nights ids={studyNights} />

        <section className="letter" aria-label="A letter to Tharchaw">
          <img src="/photos/cat18-2400.webp" alt="Sample picture" loading="lazy" />
          <blockquote>{letter}</blockquote>
        </section>

        <section className="band photos" id="photos">
          <h2>Little moments, forever memories</h2>
          <Collage columns={galleryColumns} />
        </section>

        <Theatre videos={videos} />
        <Candle />
        <Guestbook />
      </main>
      <footer className="dawn">
        <Rainbow />
        <img src="/photos/cut-cat3.webp" alt="A cat sitting under the rainbow" loading="lazy" />
        <p>Loved always. Remembered forever.</p>
        <form action="/api/logout" method="post"><button type="submit">Sign out</button></form>
      </footer>
    </PhotoViewer>
  );
}
