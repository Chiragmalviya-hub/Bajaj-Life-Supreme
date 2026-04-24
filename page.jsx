// app/page.jsx — Next.js 14+ App Router page
// Drop BajajLifeSupreme.jsx into app/components/ and import here.
// This file handles ALL the SEO metadata (Open Graph, Twitter cards, canonical, keywords).

import BajajLifeSupreme from './components/BajajLifeSupreme';

export const metadata = {
  title: 'Bajaj Life Supreme — Best ULIP Plan in India | Return of Charges + 7% Wealth Booster',
  description:
    'Bajaj Life Supreme is a Unit-Linked Insurance Plan (ULIP) with Return of Mortality Charges, 7% Guaranteed Wealth Booster, and yearly Loyalty Additions. Compare ULIP vs mutual funds, explore 28+ funds, whole-life cover. Start from ₹33/day.',
  keywords: [
    'best ULIP plan India',
    'ULIP with return of charges',
    'ULIP vs mutual funds',
    'Bajaj Life Supreme',
    'ULIP 2026',
    'unit linked insurance plan',
    'ULIP with 7% guaranteed booster',
    'whole life ULIP',
    'ULIP tax benefits 80C',
    'ROMC return of mortality charges',
  ],
  authors: [{ name: 'Bajaj Life Insurance Limited' }],
  category: 'Insurance · Investment',
  metadataBase: new URL('https://www.bajajlifeinsurance.com'),
  alternates: {
    canonical: '/bajaj-life-supreme',
    languages: {
      'en-IN': '/bajaj-life-supreme',
      'hi-IN': '/hi/bajaj-life-supreme',
      'mr-IN': '/mr/bajaj-life-supreme',
      'ta-IN': '/ta/bajaj-life-supreme',
      'te-IN': '/te/bajaj-life-supreme',
      'kn-IN': '/kn/bajaj-life-supreme',
      'ml-IN': '/ml/bajaj-life-supreme',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.bajajlifeinsurance.com/bajaj-life-supreme',
    siteName: 'Bajaj Life Insurance',
    title: 'Bajaj Life Supreme — The ULIP That Returns Your Charges',
    description:
      'Build a legacy. Grow your wealth. A ULIP with market-linked returns, whole-life cover, and guaranteed wealth boosters that refund premium allocation charges at 7% p.a.',
    images: [
      {
        url: '/og/bajaj-life-supreme.jpg',
        width: 1200,
        height: 630,
        alt: 'Bajaj Life Supreme ULIP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bajaj Life Supreme — Best ULIP in India',
    description:
      'ULIP with Return of Mortality Charges, 7% Wealth Booster, Loyalty Additions. Whole-life cover + market returns in one plan.',
    images: ['/og/bajaj-life-supreme.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your Google/Bing verification tokens here
    // google: 'xxxx',
  },
  other: {
    'format-detection': 'telephone=yes',
    // GEO — helps search engines geo-index
    'geo.region': 'IN',
    'geo.placename': 'India',
  },
};

export const viewport = {
  themeColor: '#0B5CAB',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function Page() {
  return <BajajLifeSupreme />;
}
