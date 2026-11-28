import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mateus Tomaz — Desenvolvedor Front-end',
  description: 'Desenvolvedor front-end. Crio sistemas web, dashboards em tempo real e interfaces responsivas com React, TypeScript e Node.js.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Mateus Tomaz — Desenvolvedor Front-end',
    description: 'Interfaces rápidas, feitas com React, TypeScript e Node.js.',
    images: ['/images/mateus.jpg'],
    locale: 'pt_BR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0B',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Geist, Geist Mono, VT323 (tela do notebook), Manrope e JetBrains Mono (projeto Evoluir) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500&family=VT323&family=Manrope:wght@400;500;600;800&family=JetBrains+Mono:wght@400&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
