import type { Metadata } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import { business } from '@/config/business';
import './globals.css';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: { default: `${business.name} — ${business.tagline}`, template: `%s — ${business.name}` },
  description: business.description,
  openGraph: { title: business.name, description: business.description, type: 'website', locale: 'fr_FR' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { palette } = business;
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable}`}
      style={{
        ['--bg' as string]: palette.bg,
        ['--text' as string]: palette.text,
        ['--accent' as string]: palette.accent,
        ['--accent2' as string]: palette.accent2,
      }}
    >
      <body className="bg-[var(--bg)] font-sans text-[var(--text)] antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
