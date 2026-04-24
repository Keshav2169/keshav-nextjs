import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingButtons } from '@/components/layout/FloatingButtons';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { MobileWhatsAppBar } from '@/components/ui/MobileWhatsAppBar';
import { SITE_URL } from '@/data/site-data';

export const viewport: Viewport = {
  themeColor: '#0A192F',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Keshav Enterprises | Industrial Turbine Engineering — Shamli, UP',
    template: '%s | Keshav Enterprises',
  },
  description:
    'Precision turbine engineering, overhauling, reverse engineering, and OEM-compatible industrial spares — Keshav Enterprises, Shamli, UP, India. Steam turbines 5 kW to 27 MW.',
  keywords: [
    'turbine maintenance India',
    'steam turbine overhauling',
    'turbine reverse engineering',
    'industrial turbine spares',
    'lube oil filter elements',
    'expansion joints India',
    'Triveni turbine service',
    'BHEL turbine spares',
    'turbine erection Uttar Pradesh',
    'Shamli engineering',
    'turbine overhauling Shamli',
    'steam turbine spares manufacturer India',
  ],
  authors: [{ name: 'Keshav Enterprises', url: SITE_URL }],
  creator: 'Keshav Enterprises',
  publisher: 'Keshav Enterprises',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Keshav Enterprises',
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Keshav Enterprises — Industrial Turbine Engineering, Shamli UP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.webp'],
    title: 'Keshav Enterprises | Industrial Turbine Engineering',
    description: 'Precision turbine overhauling, reverse engineering & OEM-compatible spares. Shamli, UP.',
  },
  alternates: { canonical: SITE_URL },
  category: 'Industrial Engineering',
  other: {
    'geo.region': 'IN-UP',
    'geo.placename': 'Shamli, Uttar Pradesh',
    'geo.position': '29.4476;77.3003',
    ICBM: '29.4476, 77.3003',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white pb-14 sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-[100] font-bold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingButtons />
        <ScrollToTop />
        <MobileWhatsAppBar />
      </body>
    </html>
  );
}
