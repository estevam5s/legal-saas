import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://lexia.app'),
  title: {
    default: 'Lexia — Ecossistema Jurídico Completo',
    template: '%s | Lexia',
  },
  description:
    'Plataforma SaaS completa para escritórios de advocacia. Gestão de processos, assinaturas digitais, licitações, documentos e LGPD em um único ecossistema jurídico.',
  keywords: [
    'software jurídico',
    'gestão de processos',
    'escritório de advocacia',
    'assinatura digital',
    'licitações',
    'gestão documental',
    'LGPD',
    'SaaS jurídico',
  ],
  authors: [{ name: 'Lexia' }],
  creator: 'Lexia',
  publisher: 'Lexia',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://lexia.app',
    siteName: 'Lexia',
    title: 'Lexia — Ecossistema Jurídico Completo',
    description: 'Plataforma SaaS completa para escritórios de advocacia. Gestão de processos, assinaturas digitais, licitações, documentos e LGPD.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Lexia — Ecossistema Jurídico' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lexia — Ecossistema Jurídico Completo',
    description: 'Plataforma SaaS completa para escritórios de advocacia.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://lexia.app',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,300;0,400;1,300&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Lexia',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              description: 'Plataforma SaaS completa para escritórios de advocacia.',
              url: 'https://lexia.app',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}        <ChatwootLoader />
      </body>
    </html>
  );
}
