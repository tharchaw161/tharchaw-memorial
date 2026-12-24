import type { Metadata, Viewport } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import './globals.css';

const display = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'WONK', 'opsz'], variable: '--display' });
const body = Outfit({ subsets: ['latin'], weight: ['300', '400', '600'], variable: '--body' });

export const metadata: Metadata = {
  title: 'Tharchaw — A Private Memory',
  description: 'Loving memories of Tharchaw, 2017–2025.',
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#141338', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
