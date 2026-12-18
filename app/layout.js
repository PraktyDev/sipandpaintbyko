import './globals.css';
import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import { SITE } from '../lib/site';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

const title = 'Sip & Paint by KO | Paint nights in Abuja & Lagos';
export const metadata = {
  metadataBase: new URL(SITE),
  title,
  description: 'Sip-and-paint events in Abuja and Lagos. Paint on canvas with an art instructor, eat and drink at a great venue, and take your painting home.',
  openGraph: { title, description: 'Paint, sip, eat, laugh. Your canvas goes home with you.', type: 'website', locale: 'en_NG', siteName: 'Sip & Paint by KO' },
  // TODO: add a 1200x630 image named opengraph-image.jpg inside /app for social previews.
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#F3ECDD' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Sip & Paint by KO',
  description: 'Sip-and-paint experiences in Abuja and Lagos, Nigeria.',
  email: 'sipandpaintbyko@gmail.com',
  telephone: '+2348149772246',
  address: { '@type': 'PostalAddress', streetAddress: '1561 Ahmadu Bello Way, opposite Los Angeles Mall', addressLocality: 'Abuja', addressRegion: 'FCT', addressCountry: 'NG' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
