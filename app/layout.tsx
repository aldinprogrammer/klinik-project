import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });

export const metadata: Metadata = {
  title: 'Lumière Premium Clinic | Solusi Kecantikan Kulit & Anti-Aging',
  description: 'Klinik kecantikan premium di Indonesia dengan teknologi laser terkini, dokter bersertifikat, dan treatment personal untuk kulit sehat bercahaya.',
  keywords: 'klinik kecantikan, perawatan kulit, anti-aging, botox, filler, laser wajah, facial premium',
  openGraph: {
    title: 'Lumière Premium Clinic',
    description: 'Transformasi kecantikan dengan standar premium dan hasil nyata terukur.',
    url: 'https://lumiereclinic.com',
    siteName: 'Lumière Clinic',
    images: [{ url: '/images/og-image.webp', width: 1200, height: 630, alt: 'Lumière Clinic Hero' }],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumière Premium Clinic',
    description: 'Teknologi terkini untuk kecantikan Anda.',
    images: ['/images/og-image.webp'],
  },
  alternates: {
    canonical: 'https://lumiereclinic.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'Lumière Premium Clinic',
    image: 'https://lumiereclinic.com/images/og-image.webp',
    '@id': 'https://lumiereclinic.com',
    url: 'https://lumiereclinic.com',
    telephone: '+6281234567890',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Sudirman Kav. 50',
      addressLocality: 'Jakarta Selatan',
      postalCode: '12190',
      addressCountry: 'ID'
    },
  };

  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col relative" suppressHydrationWarning>
        {/* Custom cursor target area for desktop */}
        <div className="absolute inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true" />
        
        {children}
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
