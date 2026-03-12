import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Wafir — Penasihat Syariah, Semudah Chat',
  description:
    '65,5 juta UMKM Muslim Indonesia kini punya penasihat syariah sendiri. Advisory pembiayaan syariah, kalkulator ZISWAF, dan penilaian kesiapan — langsung dari chat.',
  keywords: ['wafir', 'syariah', 'UMKM', 'pembiayaan syariah', 'zakat', 'OJK', 'Bank Indonesia'],
  openGraph: {
    title: 'Wafir — Penasihat Syariah, Semudah Chat',
    description: 'Asisten keuangan syariah untuk pelaku UMKM Indonesia.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
