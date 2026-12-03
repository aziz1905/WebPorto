import type { Metadata } from 'next';
import { Pixelify_Sans, Press_Start_2P } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const pixelify = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-pixelify',
});

const pressStart = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-press-start',
});

export const metadata: Metadata = {
  title: 'Muhamad Aziz Sukandar | Game Dev, Web Developer & Embedded Systems',
  description:
    'Portofolio Muhamad Aziz Sukandar — Mahasiswa Computer Science Universitas Cakrawala (GPA 3.84/4.00). Game Developer (Top 40 Gimersia), Front-End Web, & Robotics/IoT.',
  openGraph: {
    title: 'Muhamad Aziz Sukandar | Pixel Portfolio',
    description:
      'Game Developer (Rage Ribbit, Pawn Platoon, Tandur), Front-End Web & Embedded Systems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${pixelify.variable} ${pressStart.variable} scroll-smooth`}
    >
      <body className="bg-[#0e2d9c] text-white min-h-screen font-pixel tracking-wide antialiased selection:bg-[#ffc933] selection:text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
